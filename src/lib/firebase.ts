import type { Firestore } from 'firebase/firestore';
import type { DeviceType } from '../data/catalog';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || ''
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

/** Solo permite códigos alfanuméricos y guiones (evita rutas inválidas con "/" en Firestore). */
const TICKET_CODE_PATTERN = /^[A-Z0-9-]{3,24}$/;
const FIRESTORE_TIMEOUT_MS = 5000;
const LEAD_DEDUPE_WINDOW_MS = 15_000;

let cachedDb: Firestore | null = null;
let lastLeadFingerprint = '';
let lastLeadTimestamp = 0;

/** Carga Firebase bajo demanda para mantener el bundle inicial liviano. */
async function getFirestoreDb(): Promise<Firestore | null> {
  if (!isFirebaseConfigured) return null;
  if (cachedDb) return cachedDb;

  const [{ initializeApp, getApps, getApp }, { getFirestore }] = await Promise.all([
    import('firebase/app'),
    import('firebase/firestore')
  ]);

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  cachedDb = getFirestore(app);
  return cachedDb;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      }
    );
  });
}

function cleanText(value: string | undefined, maxLen: number): string {
  return (value ?? '').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

export interface PublicTicket {
  code: string;
  workshopName: string;
  deviceType: DeviceType;
  brand: string;
  model: string;
  status:
    | 'received'
    | 'diagnosing'
    | 'waiting_approval'
    | 'waiting_parts'
    | 'in_repair'
    | 'ready'
    | 'delivered'
    | 'cancelled';
  reportedIssue: string;
  diagnosis?: string;
  estimatedTotal: number;
  depositPaid: number;
  balance: number;
  currency: string;
  estimatedDelivery?: string;
  updatedAt: string;
}

export type TicketLookupResult =
  | { status: 'found'; ticket: PublicTicket }
  | { status: 'not_found' }
  | { status: 'whatsapp_fallback' };

export async function fetchPublicTicket(rawCode: string): Promise<TicketLookupResult> {
  const code = rawCode.trim().toUpperCase();
  if (!code || !TICKET_CODE_PATTERN.test(code)) {
    return { status: 'not_found' };
  }

  const db = await getFirestoreDb();
  if (!db) {
    return { status: 'whatsapp_fallback' };
  }

  const { doc, getDoc } = await import('firebase/firestore');
  const snap = await withTimeout(getDoc(doc(db, 'public_tickets', code)), FIRESTORE_TIMEOUT_MS);
  if (snap.exists()) {
    return { status: 'found', ticket: snap.data() as PublicTicket };
  }
  return { status: 'not_found' };
}

export async function submitPublicLead(lead: {
  deviceType: DeviceType;
  brand: string;
  model?: string;
  issue: string;
}): Promise<void> {
  if (!isFirebaseConfigured) return;

  const sanitized = {
    deviceType: lead.deviceType,
    brand: cleanText(lead.brand, 60) || 'No especificada',
    model: cleanText(lead.model, 80),
    issue: cleanText(lead.issue, 300),
    source: 'web',
    status: 'new'
  };

  if (!sanitized.issue) return;

  const now = Date.now();
  const fingerprint = `${sanitized.deviceType}|${sanitized.brand}|${sanitized.model}|${sanitized.issue}`;
  if (fingerprint === lastLeadFingerprint && now - lastLeadTimestamp < LEAD_DEDUPE_WINDOW_MS) {
    return;
  }
  lastLeadFingerprint = fingerprint;
  lastLeadTimestamp = now;

  try {
    const db = await getFirestoreDb();
    if (!db) return;
    const { addDoc, collection } = await import('firebase/firestore');
    await withTimeout(
      addDoc(collection(db, 'public_leads'), {
        ...sanitized,
        createdAt: new Date().toISOString()
      }),
      FIRESTORE_TIMEOUT_MS
    );
  } catch {
    // Nunca bloquear el envío a WhatsApp si falla la escritura opcional en Firestore
  }
}
