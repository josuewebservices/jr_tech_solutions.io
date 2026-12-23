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

let cachedDb: Firestore | null = null;

/** Carga Firebase bajo demanda para no inflar el bundle inicial cuando no se usa. */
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
  warrantyDays?: number;
  estimatedDelivery?: string;
  updatedAt: string;
}

export type TicketLookupResult =
  | { status: 'found'; ticket: PublicTicket }
  | { status: 'not_found' }
  | { status: 'whatsapp_fallback' };

export async function fetchPublicTicket(rawCode: string): Promise<TicketLookupResult> {
  const code = rawCode.trim().toUpperCase();
  if (!code) return { status: 'not_found' };

  const db = await getFirestoreDb();
  if (!db) {
    return { status: 'whatsapp_fallback' };
  }

  const { doc, getDoc } = await import('firebase/firestore');
  const snap = await getDoc(doc(db, 'public_tickets', code));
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
  estimatedRange?: string;
  clientName?: string;
}): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    const db = await getFirestoreDb();
    if (!db) return;
    const { addDoc, collection } = await import('firebase/firestore');
    await addDoc(collection(db, 'public_leads'), {
      ...lead,
      issue: lead.issue.slice(0, 500),
      status: 'new',
      createdAt: new Date().toISOString()
    });
  } catch {
    // Nunca bloquear el envío a WhatsApp si falla la escritura opcional en Firestore
  }
}
