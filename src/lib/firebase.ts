import { initializeApp, getApps, getApp } from 'firebase/app';
import { addDoc, collection, doc, getDoc, getFirestore, type Firestore } from 'firebase/firestore';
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

let db: Firestore | null = null;
if (isFirebaseConfigured) {
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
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

const DEMO_TICKETS: Record<string, PublicTicket> = {
  'JRT-1001': {
    code: 'JRT-1001',
    workshopName: 'Jr Tech Solutions',
    deviceType: 'phone',
    brand: 'Samsung',
    model: 'Galaxy A54 5G',
    status: 'ready',
    reportedIssue: 'Pantalla quebrada tras caída, sin imagen.',
    diagnosis: 'Módulo OLED instalado. Listo para probarlo juntos al momento de retirar.',
    estimatedTotal: 700,
    depositPaid: 200,
    balance: 500,
    currency: 'Bs',
    warrantyDays: 0,
    estimatedDelivery: 'Hoy',
    updatedAt: new Date().toISOString()
  },
  'JRT-1002': {
    code: 'JRT-1002',
    workshopName: 'Jr Tech Solutions',
    deviceType: 'computer',
    brand: 'HP',
    model: 'Pavilion 15-eg',
    status: 'in_repair',
    reportedIssue: 'Muy lenta y se calienta al trabajar.',
    diagnosis: 'Limpieza interna, cambio de pasta térmica e instalación de SSD NVMe 500GB.',
    estimatedTotal: 700,
    depositPaid: 300,
    balance: 400,
    currency: 'Bs',
    warrantyDays: 0,
    estimatedDelivery: 'Mañana',
    updatedAt: new Date().toISOString()
  },
  'JRT-1003': {
    code: 'JRT-1003',
    workshopName: 'Jr Tech Solutions',
    deviceType: 'tablet',
    brand: 'Apple',
    model: 'iPad 9na Gen 10.2"',
    status: 'waiting_approval',
    reportedIssue: 'Vidrio táctil estrellado en la esquina inferior.',
    diagnosis: 'LCD intacto. Solo requiere reemplazo de glass táctil.',
    estimatedTotal: 500,
    depositPaid: 0,
    balance: 500,
    currency: 'Bs',
    warrantyDays: 0,
    estimatedDelivery: '48 horas tras aprobación',
    updatedAt: new Date().toISOString()
  },
  'JRT-1004': {
    code: 'JRT-1004',
    workshopName: 'Jr Tech Solutions',
    deviceType: 'software',
    brand: 'Windows 11',
    model: 'Asus VivoBook 15',
    status: 'delivered',
    reportedIssue: 'Sistema lento, virus y necesidad de respaldo + Office.',
    diagnosis: 'Respaldo completo, formateo limpio, drivers oficiales y optimización finalizada.',
    estimatedTotal: 160,
    depositPaid: 160,
    balance: 0,
    currency: 'Bs',
    warrantyDays: 0,
    estimatedDelivery: 'Entregado',
    updatedAt: new Date().toISOString()
  }
};

export async function fetchPublicTicket(
  rawCode: string
): Promise<{ ticket: PublicTicket | null; isDemoFallback: boolean }> {
  const code = rawCode.trim().toUpperCase();
  if (!code) return { ticket: null, isDemoFallback: false };

  if (db) {
    const snap = await getDoc(doc(db, 'public_tickets', code));
    if (snap.exists()) {
      return { ticket: snap.data() as PublicTicket, isDemoFallback: false };
    }
    return { ticket: null, isDemoFallback: false };
  }

  return { ticket: DEMO_TICKETS[code] || null, isDemoFallback: true };
}

export async function submitPublicLead(lead: {
  deviceType: DeviceType;
  brand: string;
  model?: string;
  issue: string;
  estimatedRange?: string;
  clientName?: string;
  clientPhone?: string;
}): Promise<void> {
  if (!db) return;
  try {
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
