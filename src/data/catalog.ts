import mobileServiceImg from '../assets/mobile-service.webp';
import laptopServiceImg from '../assets/laptop-service.webp';

export type DeviceType = 'phone' | 'computer' | 'tablet' | 'software';

export const BUSINESS = {
  name: 'Jr Tech Solutions',
  city: 'El Alto, La Paz',
  country: 'Bolivia',
  locationFull: 'El Alto, La Paz — Bolivia',
  whatsappDisplay: '+591 68077995',
  whatsappDigits: '59168077995',
  currency: 'Bs'
};

export function waLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Abre WhatsApp de forma segura incluso en navegadores in-app (Facebook, Instagram, TikTok, Safari iOS)
 * donde window.open(..., '_blank') suele ser bloqueado.
 */
export function openWhatsAppSafe(url: string): boolean {
  const popup = window.open(url, '_blank', 'noopener,noreferrer');
  if (!popup) {
    window.location.href = url;
    return false;
  }
  return true;
}

export interface DaySchedule {
  /** 0 = Domingo, 1 = Lunes, ..., 6 = Sábado */
  dayIndex: number;
  dayName: string;
  shortName: string;
  openMinutes: number | null;
  closeMinutes: number | null;
  label: string;
}

/** Horario oficial de atención (hora de Bolivia, UTC-4) */
export const WEEKLY_SCHEDULE: DaySchedule[] = [
  { dayIndex: 1, dayName: 'Lunes', shortName: 'Lun', openMinutes: 9 * 60, closeMinutes: 18 * 60, label: '09:00 – 18:00' },
  { dayIndex: 2, dayName: 'Martes', shortName: 'Mar', openMinutes: null, closeMinutes: null, label: 'Cerrado' },
  { dayIndex: 3, dayName: 'Miércoles', shortName: 'Mié', openMinutes: 9 * 60, closeMinutes: 18 * 60, label: '09:00 – 18:00' },
  { dayIndex: 4, dayName: 'Jueves', shortName: 'Jue', openMinutes: 9 * 60, closeMinutes: 17 * 60, label: '09:00 – 17:00' },
  { dayIndex: 5, dayName: 'Viernes', shortName: 'Vie', openMinutes: 9 * 60, closeMinutes: 16 * 60, label: '09:00 – 16:00' },
  { dayIndex: 6, dayName: 'Sábado', shortName: 'Sáb', openMinutes: 14 * 60, closeMinutes: 17 * 60, label: '14:00 – 17:00' },
  { dayIndex: 0, dayName: 'Domingo', shortName: 'Dom', openMinutes: 14 * 60, closeMinutes: 19 * 60, label: '14:00 – 19:00' }
];

function formatMinutes(total: number): string {
  const hh = String(Math.floor(total / 60)).padStart(2, '0');
  const mm = String(total % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export interface OpenStatus {
  isOpen: boolean;
  todayIndex: number;
  headline: string;
  sublabel: string;
}

export function getWorkshopOpenStatus(now: Date = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/La_Paz',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);

  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12') % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const nowMinutes = hour * 60 + minute;

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  };
  const todayIndex = weekdayMap[weekdayStr] ?? 1;
  const today = WEEKLY_SCHEDULE.find((d) => d.dayIndex === todayIndex)!;

  if (today.openMinutes !== null && today.closeMinutes !== null) {
    if (nowMinutes >= today.openMinutes && nowMinutes < today.closeMinutes) {
      return {
        isOpen: true,
        todayIndex,
        headline: `Abierto ahora · hasta las ${formatMinutes(today.closeMinutes)}`,
        sublabel: `Hoy ${today.dayName}: ${today.label}`
      };
    }
    if (nowMinutes < today.openMinutes) {
      return {
        isOpen: false,
        todayIndex,
        headline: `Abre hoy a las ${formatMinutes(today.openMinutes)}`,
        sublabel: `Hoy ${today.dayName}: ${today.label}`
      };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (todayIndex + offset) % 7;
    const nextDay = WEEKLY_SCHEDULE.find((d) => d.dayIndex === nextIdx);
    if (nextDay && nextDay.openMinutes !== null) {
      const when = offset === 1 ? 'mañana' : `el ${nextDay.dayName.toLowerCase()}`;
      return {
        isOpen: false,
        todayIndex,
        headline: `Cerrado · Abre ${when} ${formatMinutes(nextDay.openMinutes)}`,
        sublabel: today.openMinutes === null ? 'Martes cerrado' : 'Horario de hoy finalizado'
      };
    }
  }

  return {
    isOpen: false,
    todayIndex,
    headline: 'Consulta horarios por WhatsApp',
    sublabel: BUSINESS.locationFull
  };
}

export const DEVICE_LABELS: Record<DeviceType, string> = {
  phone: 'Celular',
  computer: 'Laptop / PC',
  tablet: 'Tablet / iPad',
  software: 'Sistemas'
};

export const BRANDS_BY_DEVICE: Record<DeviceType, string[]> = {
  phone: ['Samsung', 'Apple iPhone', 'Xiaomi / Redmi', 'Motorola', 'Huawei', 'Honor / Oppo', 'Otra'],
  computer: ['HP', 'Lenovo', 'Dell', 'Asus', 'Acer', 'MacBook', 'PC Escritorio'],
  tablet: ['Apple iPad', 'Samsung Tab', 'Lenovo', 'Xiaomi Pad', 'Huawei', 'Otra'],
  software: ['Windows 10 / 11', 'macOS', 'Android', 'iOS', 'Programas / Office', 'Web a medida']
};

export interface IssueOption {
  id: string;
  label: string;
  turnaround: string;
  /** Enfoque orientado a calidad y valor (sin precios ancla que frenen la consulta) */
  tag: string;
}

export const ISSUES_BY_DEVICE: Record<DeviceType, IssueOption[]> = {
  phone: [
    { id: 'screen', label: 'Cambio de pantalla / display', turnaround: '2–4 h', tag: 'OLED / Incell' },
    { id: 'battery', label: 'Batería descargada o hinchada', turnaround: '1–2 h', tag: 'Alta calidad' },
    { id: 'charging', label: 'No carga / Pin de carga', turnaround: '1–3 h', tag: 'Mismo día' },
    { id: 'water', label: 'Equipo mojado / No enciende', turnaround: '24–48 h', tag: 'Revisión técnica' },
    { id: 'software', label: 'Software / Flasheo / Muy lento', turnaround: '1–2 h', tag: 'Con orientación' },
    { id: 'camera', label: 'Cámara, audio o micrófono', turnaround: '2–4 h', tag: 'Prueba en vivo' }
  ],
  computer: [
    { id: 'maintenance', label: 'Limpieza + pasta térmica', turnaround: '2–3 h', tag: 'Alto rendimiento' },
    { id: 'ssd', label: 'Upgrade a SSD + migración', turnaround: '2–4 h', tag: 'Más velocidad' },
    { id: 'ram', label: 'Ampliación de memoria RAM', turnaround: '1 h', tag: 'Asesoría incluida' },
    { id: 'screen', label: 'Pantalla, teclado o bisagras', turnaround: '24 h', tag: 'Repuesto calidad' },
    { id: 'battery', label: 'Batería o jack de carga', turnaround: '2–24 h', tag: 'Según modelo' },
    { id: 'board', label: 'No enciende / Revisión placa', turnaround: '24–72 h', tag: 'Diagnóstico real' }
  ],
  tablet: [
    { id: 'touch', label: 'Glass táctil o display roto', turnaround: '24 h', tag: 'Sellado limpio' },
    { id: 'battery', label: 'Cambio de batería', turnaround: '2–4 h', tag: 'Alta calidad' },
    { id: 'charging', label: 'Puerto de carga dañado', turnaround: '2–4 h', tag: 'Reforzado' },
    { id: 'software', label: 'Restauración / Muy lenta', turnaround: '1–2 h', tag: 'Mismo día' },
    { id: 'power', label: 'No enciende / Botones', turnaround: '24–48 h', tag: 'Revisión técnica' }
  ],
  software: [
    { id: 'windows', label: 'Formateo + Windows 10/11 y apps', turnaround: '2–4 h', tag: 'Lista para usar' },
    { id: 'virus', label: 'Eliminación de virus y optimización', turnaround: '1–2 h', tag: 'Sin perder datos' },
    { id: 'backup', label: 'Respaldo y recuperación de datos', turnaround: '2–24 h', tag: 'Cuidado total' },
    { id: 'pro_apps', label: 'Programas técnicos / diseño / Office', turnaround: '1–2 h', tag: 'Configurado' },
    { id: 'mobile_sw', label: 'Software de celular / restauración', turnaround: '1–3 h', tag: 'Con orientación' },
    { id: 'custom_sys', label: 'Sistema web / solución a medida', turnaround: 'A coordinar', tag: 'Asesoría directa' }
  ]
};

export interface ServiceItem {
  title: string;
  issueMatch: string;
  desc: string;
  time: string;
  qualityNote: string;
}

export interface ServiceCategoryMeta {
  id: DeviceType;
  label: string;
  image: string;
  imageAlt: string;
  captionTitle: string;
  captionDesc: string;
  items: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    id: 'phone',
    label: 'Celulares',
    image: mobileServiceImg,
    imageAlt: 'Técnico alineando con precisión la pantalla de un smartphone en mesa antiestática',
    captionTitle: 'Repuestos de alta calidad y explicación real',
    captionDesc:
      'Te explicamos qué calidades existen para tu modelo (OLED, Incell, original o certificada) para que elijas con claridad. Probamos todo contigo al entregar.',
    items: [
      {
        title: 'Cambio de pantallas y módulos',
        issueMatch: 'Cambio de pantalla / display',
        desc: 'Trabajamos con pantallas seleccionadas de alta calidad. Sellado limpio y prueba de brillo, color y táctil en vivo.',
        time: '2–4 h',
        qualityNote: 'Calidad verificada'
      },
      {
        title: 'Pines y flex de carga',
        issueMatch: 'No carga / Pin de carga',
        desc: 'Solución definitiva a cables flojos o carga intermitente en puertos Tipo-C, Lightning y Micro USB.',
        time: '1–3 h',
        qualityNote: 'Mismo día'
      },
      {
        title: 'Baterías, cámaras y audio',
        issueMatch: 'Batería descargada o hinchada',
        desc: 'Cambio seguro de baterías agotadas o hinchadas, parlantes, micrófonos y cámaras, con orientación para cuidar su vida útil.',
        time: '1–3 h',
        qualityNote: 'Repuesto calidad'
      },
      {
        title: 'Daño por agua y microelectrónica',
        issueMatch: 'Equipo mojado / No enciende',
        desc: 'Limpieza ultrasónica y diagnóstico en placa madre para rescatar equipos apagados o mojados.',
        time: '24–48 h',
        qualityNote: 'Diagnóstico honesto'
      }
    ]
  },
  {
    id: 'computer',
    label: 'Laptops & PC',
    image: laptopServiceImg,
    imageAlt: 'Interior de laptop moderna con mantenimiento térmico e instalación de SSD NVMe',
    captionTitle: 'Mejor rendimiento y orientación honesta',
    captionDesc:
      'Evaluamos si conviene repotenciar tu laptop con SSD/RAM o hacer mantenimiento térmico, explicándote qué mejora notarás antes de invertir.',
    items: [
      {
        title: 'Mantenimiento térmico profundo',
        issueMatch: 'Limpieza + pasta térmica',
        desc: 'Limpieza interna completa de ventiladores y pasta térmica de alta conductividad para bajar temperaturas y ruido.',
        time: '2–3 h',
        qualityNote: 'Insumos pro'
      },
      {
        title: 'Aceleración con SSD NVMe y RAM',
        issueMatch: 'Upgrade a SSD + migración',
        desc: 'Te asesoramos qué disco y memoria soporta tu placa para que encienda en segundos sin comprar equipo nuevo.',
        time: '2–4 h',
        qualityNote: 'Asesoría incluida'
      },
      {
        title: 'Pantallas, teclados y bisagras',
        issueMatch: 'Pantalla, teclado o bisagras',
        desc: 'Reemplazo estético y funcional con repuestos de calidad para HP, Lenovo, Dell, Asus, Acer y MacBook.',
        time: '24 h',
        qualityNote: 'Calidad verificada'
      },
      {
        title: 'Revisión de placa y carga',
        issueMatch: 'No enciende / Revisión placa',
        desc: 'Diagnóstico claro en laptops que no encienden, conectores de carga dañados o baterías agotadas.',
        time: '24–72 h',
        qualityNote: 'Diagnóstico honesto'
      }
    ]
  },
  {
    id: 'tablet',
    label: 'Tablets / iPad',
    image: mobileServiceImg,
    imageAlt: 'Reparación de pantalla y conectores en dispositivos móviles y tablets',
    captionTitle: 'Precisión para tablets de estudio y trabajo',
    captionDesc:
      'Atendemos iPad, Samsung Galaxy Tab, Lenovo y Xiaomi Pad con repuestos confiables, sellado limpio y prueba completa frente a ti.',
    items: [
      {
        title: 'Glass táctil y display',
        issueMatch: 'Glass táctil o display roto',
        desc: 'Cambio preciso de vidrio táctil o pantalla completa manteniendo respuesta fluida al lápiz y al tacto.',
        time: '24 h',
        qualityNote: 'Calidad verificada'
      },
      {
        title: 'Puerto de carga reforzado',
        issueMatch: 'Puerto de carga dañado',
        desc: 'Reparación firme de puertos Tipo-C y Micro USB para evitar falsos contactos y cortes de carga.',
        time: '2–4 h',
        qualityNote: 'Soldadura firme'
      },
      {
        title: 'Cambio de batería',
        issueMatch: 'Cambio de batería',
        desc: 'Devuelve la autonomía a tablets de estudio, dibujo o trabajo que ya no aguantan la jornada.',
        time: '2–4 h',
        qualityNote: 'Alta calidad'
      },
      {
        title: 'Restauración y botones',
        issueMatch: 'Restauración / Muy lenta',
        desc: 'Reparación de botones físicos, limpieza de sistema y guía práctica para mantenerla ágil.',
        time: '1–2 h',
        qualityNote: 'Con orientación'
      }
    ]
  },
  {
    id: 'software',
    label: 'Sistemas',
    image: laptopServiceImg,
    imageAlt: 'Optimización de hardware y software en laptop técnica',
    captionTitle: 'Software limpio, seguro y explicado sin rodeos',
    captionDesc:
      'No solo instalamos programas: te orientamos sobre el estado de tu disco, seguridad y buenas prácticas para que tu equipo no vuelva a fallar.',
    items: [
      {
        title: 'Formateo + Windows 10/11 y drivers',
        issueMatch: 'Formateo + Windows 10/11 y apps',
        desc: 'Instalación limpia, controladores oficiales, Office y programas esenciales listos para trabajar desde el primer minuto.',
        time: '2–4 h',
        qualityNote: 'Listo para usar'
      },
      {
        title: 'Eliminación de virus y optimización',
        issueMatch: 'Eliminación de virus y optimización',
        desc: 'Limpieza profunda de malware y procesos pesados que frenan tu PC, cuidando tus archivos personales.',
        time: '1–2 h',
        qualityNote: 'Sin perder datos'
      },
      {
        title: 'Respaldo y recuperación de datos',
        issueMatch: 'Respaldo y recuperación de datos',
        desc: 'Migración segura de fotos, trabajos y documentos antes de formatear o cambiar de disco duro.',
        time: '2–24 h',
        qualityNote: 'Privacidad total'
      },
      {
        title: 'Software móvil y sistemas web',
        issueMatch: 'Sistema web / solución a medida',
        desc: 'Restauración de celulares, instalación de software técnico/diseño y desarrollo de sistemas web a medida.',
        time: 'A coordinar',
        qualityNote: 'Asesoría directa'
      }
    ]
  }
];

export const COMPATIBLE_BRANDS = [
  'Apple',
  'Samsung',
  'Xiaomi',
  'Motorola',
  'Huawei',
  'HP',
  'Lenovo',
  'Dell',
  'Asus',
  'Acer'
];

export const FAQS = [
  {
    q: '¿Qué calidad de repuestos utilizan?',
    a: 'Trabajamos únicamente con repuestos seleccionados de alta calidad. Antes de instalar nada, te explicamos qué opciones existen para tu modelo exacto y te recomendamos la que mejor balance ofrece entre durabilidad y presupuesto.'
  },
  {
    q: '¿Me orientan si no sé exactamente qué falla tiene mi equipo?',
    a: 'Sí. Muchas personas solo notan que su equipo calienta, está lento o dejó de cargar. Lo revisamos contigo, te explicamos en lenguaje sencillo qué ocurrió y te decimos con honestidad si conviene repararlo o repotenciarlo antes de gastar.'
  },
  {
    q: '¿Cómo funciona la cotización y la entrega en El Alto?',
    a: 'Nos escribes tu modelo por WhatsApp y te confirmamos el presupuesto exacto y tiempo estimado antes de empezar. Al retirar, probamos cada función contigo al 100% para que te vayas totalmente conforme.'
  },
  {
    q: '¿Se borran mis fotos o documentos al reparar?',
    a: 'No. En reparaciones físicas (pantallas, baterías, pines de carga, limpieza térmica) no tocamos tus datos. Si se requiere formateo o cambio de disco, te avisamos antes para hacer un respaldo seguro.'
  },
  {
    q: '¿Cómo puedo ver el avance mientras mi equipo está en taller?',
    a: 'Al ingresar tu equipo te entregamos un ticket con un código único (ej. JRT-1001) y un código QR. Solo toca "Rastrear orden" en la parte superior o escanea el QR para consultar el estado.'
  }
];
