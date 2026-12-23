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
        sublabel: today.openMinutes === null ? 'Martes cerrado' : `Horario de hoy finalizado`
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
  /** Precio calibrado al mercado de El Alto / La Paz: mano de obra con piso claro, repuestos según modelo */
  priceHint: string;
}

export const ISSUES_BY_DEVICE: Record<DeviceType, IssueOption[]> = {
  phone: [
    { id: 'screen', label: 'Cambio de pantalla / display', turnaround: '2–4 h', priceHint: 'Según modelo' },
    { id: 'battery', label: 'Batería descargada o hinchada', turnaround: '1–2 h', priceHint: 'Según modelo' },
    { id: 'charging', label: 'No carga / Pin de carga', turnaround: '1–3 h', priceHint: 'Desde Bs 50' },
    { id: 'water', label: 'Equipo mojado / No enciende', turnaround: '24–48 h', priceHint: 'Diagnóstico previo' },
    { id: 'software', label: 'Software / Flasheo / Muy lento', turnaround: '1–2 h', priceHint: 'Desde Bs 40' },
    { id: 'camera', label: 'Cámara, audio o micrófono', turnaround: '2–4 h', priceHint: 'Según modelo' }
  ],
  computer: [
    { id: 'maintenance', label: 'Limpieza + pasta térmica', turnaround: '2–3 h', priceHint: 'Desde Bs 60' },
    { id: 'ssd', label: 'Upgrade a SSD + migración', turnaround: '2–4 h', priceHint: 'Desde Bs 50 + disco' },
    { id: 'ram', label: 'Ampliación de memoria RAM', turnaround: '1 h', priceHint: 'Desde Bs 40 + RAM' },
    { id: 'screen', label: 'Pantalla, teclado o bisagras', turnaround: '24 h', priceHint: 'Según modelo' },
    { id: 'battery', label: 'Batería o jack de carga', turnaround: '2–24 h', priceHint: 'Según modelo' },
    { id: 'board', label: 'No enciende / Revisión placa', turnaround: '24–72 h', priceHint: 'Diagnóstico previo' }
  ],
  tablet: [
    { id: 'touch', label: 'Glass táctil o display roto', turnaround: '24 h', priceHint: 'Según modelo' },
    { id: 'battery', label: 'Cambio de batería', turnaround: '2–4 h', priceHint: 'Según modelo' },
    { id: 'charging', label: 'Puerto de carga dañado', turnaround: '2–4 h', priceHint: 'Desde Bs 60' },
    { id: 'software', label: 'Restauración / Muy lenta', turnaround: '1–2 h', priceHint: 'Desde Bs 40' },
    { id: 'power', label: 'No enciende / Botones', turnaround: '24–48 h', priceHint: 'Diagnóstico previo' }
  ],
  software: [
    { id: 'windows', label: 'Formateo + Windows 10/11 y apps', turnaround: '2–4 h', priceHint: 'Desde Bs 50' },
    { id: 'virus', label: 'Eliminación de virus y optimización', turnaround: '1–2 h', priceHint: 'Desde Bs 40' },
    { id: 'backup', label: 'Respaldo y recuperación de datos', turnaround: '2–24 h', priceHint: 'Desde Bs 40' },
    { id: 'pro_apps', label: 'Programas técnicos / diseño / Office', turnaround: '1–2 h', priceHint: 'Desde Bs 40' },
    { id: 'mobile_sw', label: 'Software de celular / restauración', turnaround: '1–3 h', priceHint: 'Desde Bs 40' },
    { id: 'custom_sys', label: 'Sistema web / solución a medida', turnaround: 'Según alcance', priceHint: 'A cotizar' }
  ]
};

export interface ServiceItem {
  title: string;
  issueMatch: string;
  desc: string;
  time: string;
  price: string;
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
    captionTitle: 'Repuestos al precio real del día',
    captionDesc:
      'Pantallas OLED e Incell seleccionadas, baterías y microsoldadura. Probamos táctil, brillo, cámaras y carga contigo antes de entregar.',
    items: [
      {
        title: 'Cambio de pantallas y módulos',
        issueMatch: 'Cambio de pantalla / display',
        desc: 'Calidades OLED e Incell. Sellado limpio y verificación de color y táctil en vivo.',
        time: '2–4 h',
        price: 'Según modelo'
      },
      {
        title: 'Pines y flex de carga',
        issueMatch: 'No carga / Pin de carga',
        desc: 'Adiós a cables flojos o carga intermitente en puertos Tipo-C, Lightning y Micro USB.',
        time: '1–3 h',
        price: 'Desde Bs 50'
      },
      {
        title: 'Baterías, cámaras y audio',
        issueMatch: 'Batería descargada o hinchada',
        desc: 'Reemplazo seguro de baterías infladas, parlantes bajos, micrófonos y módulos de cámara.',
        time: '1–3 h',
        price: 'Según modelo'
      },
      {
        title: 'Daño por agua y microelectrónica',
        issueMatch: 'Equipo mojado / No enciende',
        desc: 'Limpieza ultrasónica y diagnóstico en placa madre para recuperar equipos apagados.',
        time: '24–48 h',
        price: 'Diagnóstico previo'
      }
    ]
  },
  {
    id: 'computer',
    label: 'Laptops & PC',
    image: laptopServiceImg,
    imageAlt: 'Interior de laptop moderna con mantenimiento térmico e instalación de SSD NVMe',
    captionTitle: 'Devuelve la velocidad sin comprar equipo nuevo',
    captionDesc:
      'Mantenimiento térmico profesional, upgrades de SSD NVMe y RAM, pantallas y reparación de bisagras para HP, Lenovo, Dell, Asus, Acer y MacBook.',
    items: [
      {
        title: 'Mantenimiento térmico profundo',
        issueMatch: 'Limpieza + pasta térmica',
        desc: 'Limpieza de ventiladores, disipadores y pasta térmica de alto rendimiento contra el calor.',
        time: '2–3 h',
        price: 'Desde Bs 60'
      },
      {
        title: 'Aceleración con SSD NVMe y RAM',
        issueMatch: 'Upgrade a SSD + migración',
        desc: 'Instalación de disco sólido + migración de tu sistema y archivos para encender en segundos.',
        time: '2–4 h',
        price: 'Desde Bs 50 + pieza'
      },
      {
        title: 'Pantallas, teclados y bisagras',
        issueMatch: 'Pantalla, teclado o bisagras',
        desc: 'Reemplazo limpio y reconstrucción estructural de carcasas o bisagras rotas.',
        time: '24 h',
        price: 'Según modelo'
      },
      {
        title: 'Revisión de placa y carga',
        issueMatch: 'No enciende / Revisión placa',
        desc: 'Diagnóstico de laptops que no encienden, jacks de carga flojos y baterías agotadas.',
        time: '24–72 h',
        price: 'Diagnóstico previo'
      }
    ]
  },
  {
    id: 'tablet',
    label: 'Tablets / iPad',
    image: mobileServiceImg,
    imageAlt: 'Reparación de pantalla y conectores en dispositivos móviles y tablets',
    captionTitle: 'Cuidado preciso para estudio y trabajo',
    captionDesc:
      'Atendemos iPad, Samsung Galaxy Tab, Lenovo y Xiaomi Pad con sellado prolijo y control de carga.',
    items: [
      {
        title: 'Glass táctil y display',
        issueMatch: 'Glass táctil o display roto',
        desc: 'Cambio de vidrio táctil o módulo completo para iPad y tablets Android.',
        time: '24 h',
        price: 'Según modelo'
      },
      {
        title: 'Puerto de carga reforzado',
        issueMatch: 'Puerto de carga dañado',
        desc: 'Soldadura firme en puertos Tipo-C y Micro USB para evitar falsos contactos.',
        time: '2–4 h',
        price: 'Desde Bs 60'
      },
      {
        title: 'Cambio de batería',
        issueMatch: 'Cambio de batería',
        desc: 'Recupera autonomía real en tablets que se apagan rápido o no retienen carga.',
        time: '2–4 h',
        price: 'Según modelo'
      },
      {
        title: 'Restauración y botones',
        issueMatch: 'Restauración / Muy lenta',
        desc: 'Reparación de botones de encendido/volumen y puesta a punto de sistema.',
        time: '1–2 h',
        price: 'Desde Bs 40'
      }
    ]
  },
  {
    id: 'software',
    label: 'Sistemas',
    image: laptopServiceImg,
    imageAlt: 'Optimización de hardware y software en laptop técnica',
    captionTitle: 'Software limpio, rápido y sin pérdida de datos',
    captionDesc:
      'Instalaciones limpias de Windows/macOS, eliminación de malware, respaldo de documentos y soluciones web a medida.',
    items: [
      {
        title: 'Formateo + Windows 10/11 y drivers',
        issueMatch: 'Formateo + Windows 10/11 y apps',
        desc: 'Instalación limpia, controladores oficiales, Office y utilidades esenciales listas para trabajar.',
        time: '2–4 h',
        price: 'Desde Bs 50'
      },
      {
        title: 'Eliminación de virus y optimización',
        issueMatch: 'Eliminación de virus y optimización',
        desc: 'Limpieza profunda de malware, procesos lentos y arranque optimizado sin borrar tus fotos.',
        time: '1–2 h',
        price: 'Desde Bs 40'
      },
      {
        title: 'Respaldo y recuperación de datos',
        issueMatch: 'Respaldo y recuperación de datos',
        desc: 'Copia segura de documentos, fotos y proyectos antes de formatear o cambiar de disco.',
        time: '2–24 h',
        price: 'Desde Bs 40'
      },
      {
        title: 'Software móvil y sistemas web',
        issueMatch: 'Sistema web / solución a medida',
        desc: 'Restauración/flasheo de celulares, programas técnicos y desarrollo de sistemas a medida.',
        time: 'A coordinar',
        price: 'Desde Bs 40'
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
    q: '¿Por qué unos servicios muestran precio "Desde Bs" y otros dicen "Según modelo"?',
    a: 'Los trabajos de mano de obra y software (formateo desde Bs 50, optimización desde Bs 40, mantenimiento térmico desde Bs 60) tienen tarifas estables. En pantallas, baterías o placas, el costo varía según tu modelo exacto y el precio del día en importadora; por eso te confirmamos el monto exacto por WhatsApp antes de tocar tu equipo.'
  },
  {
    q: '¿Cómo funciona la prueba al entregar y la política de repuestos?',
    a: 'Al instalar un repuesto de importadora se retiran sus sellos de fábrica, por lo que no aplica garantía posterior al retiro. Para tu tranquilidad, probamos cada función contigo en persona al entregar (pantalla, táctil, brillo, carga, audio, cámaras y sensores) hasta que salgas 100% conforme.'
  },
  {
    q: '¿Dónde atienden en El Alto y cómo entrego mi equipo?',
    a: 'Atendemos en El Alto, La Paz. Escríbenos por WhatsApp dentro de nuestros horarios de atención para enviarte la ubicación exacta y coordinar recepción rápida sin esperas.'
  },
  {
    q: '¿Se borran mis fotos o archivos al reparar?',
    a: 'No. En reparaciones de hardware (pantallas, baterías, pines, limpieza térmica) no tocamos tu información. Si el trabajo requiere formatear o cambiar disco, te avisamos antes para respaldar tus datos.'
  },
  {
    q: '¿Cómo rastreo mi equipo mientras está en taller?',
    a: 'Al dejar tu equipo recibes un ticket con tu código único (ej. JRT-1001) y un código QR. Solo toca "Rastrear orden" arriba o escanea el QR para consultar el avance y saldo.'
  }
];
