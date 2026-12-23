export type DeviceType = 'phone' | 'tablet' | 'computer' | 'software';

export const BUSINESS = {
  name: 'Jr Tech Solutions',
  tagline: 'Hardware y Sistemas · Celulares, Tablets y Laptops',
  whatsappDisplay: '+591 68077995',
  whatsappDigits: '59168077995',
  currency: 'Bs',
  hours: 'Ver horarios en nuestro WhatsApp Business',
  location: 'Bolivia — Atención directa coordinada por WhatsApp'
};

export function waLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const DEVICE_LABELS: Record<DeviceType, string> = {
  phone: 'Celular',
  tablet: 'Tablet / iPad',
  computer: 'Laptop / PC',
  software: 'Sistemas / Software'
};

export const BRANDS_BY_DEVICE: Record<DeviceType, string[]> = {
  phone: ['Samsung', 'Apple iPhone', 'Xiaomi / Redmi', 'Motorola', 'Huawei', 'Realme / Oppo', 'Otra'],
  tablet: ['Apple iPad', 'Samsung Tab', 'Lenovo', 'Xiaomi Pad', 'Huawei', 'Otra'],
  computer: ['HP', 'Lenovo', 'Dell', 'Asus', 'Acer', 'Apple MacBook', 'PC Escritorio'],
  software: [
    'Windows 10 / 11',
    'macOS',
    'Android',
    'iOS / iPhone',
    'Office / Programas',
    'Sistema a medida'
  ]
};

export interface IssueOption {
  id: string;
  label: string;
  turnaround: string;
}

export const ISSUES_BY_DEVICE: Record<DeviceType, IssueOption[]> = {
  phone: [
    { id: 'screen', label: 'Cambio de pantalla / display', turnaround: '2 a 4 horas' },
    { id: 'battery', label: 'Batería descargada o hinchada', turnaround: '1 a 2 horas' },
    { id: 'charging', label: 'No carga / Pin de carga', turnaround: '1 a 3 horas' },
    { id: 'water', label: 'Equipo mojado / No enciende', turnaround: '24 a 48 horas' },
    { id: 'software', label: 'Software / Actualización / Lento', turnaround: '1 a 2 horas' },
    { id: 'camera', label: 'Cámara, audio o micrófono', turnaround: '2 a 4 horas' }
  ],
  tablet: [
    { id: 'touch', label: 'Glass táctil o pantalla rota', turnaround: '24 horas' },
    { id: 'battery', label: 'Cambio de batería', turnaround: '2 a 4 horas' },
    { id: 'charging', label: 'Reparación puerto de carga', turnaround: '2 a 4 horas' },
    { id: 'software', label: 'Restauración / Muy lenta', turnaround: '2 horas' },
    { id: 'power', label: 'No enciende / Botones dañados', turnaround: '24 a 48 horas' }
  ],
  computer: [
    { id: 'ssd', label: 'Mejora a SSD + Sistema rápido', turnaround: '2 a 5 horas' },
    { id: 'maintenance', label: 'Limpieza + pasta térmica', turnaround: '2 a 3 horas' },
    { id: 'screen', label: 'Pantalla, teclado o bisagras', turnaround: '24 horas' },
    { id: 'ram', label: 'Ampliación de memoria RAM', turnaround: '1 hora' },
    { id: 'battery', label: 'Batería o cargador / jack de carga', turnaround: '2 a 24 horas' },
    { id: 'board', label: 'No enciende / Revisión de placa', turnaround: '24 a 72 horas' }
  ],
  software: [
    { id: 'windows', label: 'Formateo + Windows 10/11 y programas', turnaround: '2 a 4 horas' },
    { id: 'virus', label: 'Eliminación de virus y optimización', turnaround: '1 a 3 horas' },
    { id: 'backup', label: 'Respaldo y recuperación de datos', turnaround: '2 a 24 horas' },
    { id: 'mobile_sw', label: 'Software de celular / flasheo', turnaround: '1 a 3 horas' },
    { id: 'pro_apps', label: 'Instalación de programas técnicos/diseño', turnaround: '1 a 2 horas' },
    { id: 'custom_sys', label: 'Asesoría / Sistema web a medida', turnaround: 'Según alcance' }
  ]
};

export interface ServiceCard {
  title: string;
  desc: string;
  time: string;
}

export const SERVICES_TABBED: Record<DeviceType, ServiceCard[]> = {
  phone: [
    {
      title: 'Cambio de Pantallas y Módulos',
      desc: 'Pantallas OLED e Incell seleccionadas. Probamos brillo, color y táctil al 100% contigo antes de entregar.',
      time: 'Mismo día'
    },
    {
      title: 'Baterías y Pines de Carga',
      desc: 'Recupera la duración de tu batería y olvídate de cables flojos o carga intermitente.',
      time: '1–2 horas'
    },
    {
      title: 'Microelectrónica y Daño por Agua',
      desc: 'Diagnóstico en placa madre, limpieza ultrasónica y recuperación de equipos apagados.',
      time: '24–48 hrs'
    },
    {
      title: 'Cámaras, Audio y Sensores',
      desc: 'Solución a parlantes bajos, micrófonos dañados, cámaras borrosas y botones físicos.',
      time: '1–3 horas'
    }
  ],
  tablet: [
    {
      title: 'Glass Táctil y Display iPad / Android',
      desc: 'Reemplazo preciso y sellado limpio para iPad, Samsung Galaxy Tab y Lenovo.',
      time: '24 hrs'
    },
    {
      title: 'Cambio de Batería',
      desc: 'Ideal para tablets de estudio, dibujo o trabajo que ya no retienen carga.',
      time: '2–4 hrs'
    },
    {
      title: 'Puertos Tipo-C y Micro USB',
      desc: 'Soldadura reforzada para que vuelva a cargar firme y sin falso contacto.',
      time: '2–4 hrs'
    },
    {
      title: 'Botones y Restauración',
      desc: 'Reparación de encendido/volumen, limpieza de sistema y puesta a punto.',
      time: '2 hrs'
    }
  ],
  computer: [
    {
      title: 'Aceleración con SSD NVMe y RAM',
      desc: 'Haz que tu laptop o PC encienda en segundos y trabaje fluida sin comprar un equipo nuevo.',
      time: '2–4 hrs'
    },
    {
      title: 'Mantenimiento Térmico Profundo',
      desc: 'Limpieza interna de ventiladores y pasta térmica de alto rendimiento contra el calor.',
      time: '2–3 hrs'
    },
    {
      title: 'Pantallas, Teclados y Bisagras',
      desc: 'Reemplazo estético y funcional para laptops HP, Lenovo, Dell, Asus, Acer y MacBook.',
      time: '24 hrs'
    },
    {
      title: 'Diagnóstico de Placa y Carga',
      desc: 'Revisión de laptops que no encienden, jacks de carga flojos o baterías agotadas.',
      time: '24–72 hrs'
    }
  ],
  software: [
    {
      title: 'Windows 10/11, macOS y Drivers',
      desc: 'Instalación limpia, optimizada, controladores oficiales, Office y programas esenciales.',
      time: '2–4 hrs'
    },
    {
      title: 'Virus, Lentitud y Optimización',
      desc: 'Limpieza profunda de malware, procesos pesados y configuración para máximo rendimiento.',
      time: '1–3 hrs'
    },
    {
      title: 'Respaldo y Recuperación de Datos',
      desc: 'Migración segura de tus documentos, fotos y archivos al cambiar disco o formatear.',
      time: '2–24 hrs'
    },
    {
      title: 'Software Móvil y Sistemas Web',
      desc: 'Flasheo/restauración de celulares, apps técnicas y desarrollo de sistemas a medida.',
      time: 'A coordinar'
    }
  ]
};

export const COMPATIBLE_BRANDS = [
  'Apple iPhone / iPad',
  'Samsung',
  'Xiaomi / Redmi',
  'Motorola',
  'Huawei',
  'HP',
  'Lenovo',
  'Dell',
  'Asus',
  'Acer',
  'Windows 10 / 11',
  'macOS'
];

export const FAQS = [
  {
    q: '¿Cómo funciona la entrega y prueba del equipo? (Política de repuestos)',
    a: 'Los repuestos se consiguen en importadora; al instalarlos se retiran sus sellos de seguridad de fábrica, por lo que no cuentan con garantía posterior al retiro. Por eso, al entregarte tu equipo lo probamos contigo al 100% (pantalla, táctil, carga, audio, cámaras y funcionamiento general) para que te lo lleves verificado y a tu total conformidad.'
  },
  {
    q: '¿Solo reparan hardware o también ven laptops y sistemas?',
    a: 'Atendemos ambos: reparación física de celulares, tablets, laptops y PC, y también sistemas/software (formateo, Windows/macOS, eliminación de virus, respaldo de datos, software de celulares y soluciones a medida).'
  },
  {
    q: '¿Por qué no publican precios fijos en la página?',
    a: 'Porque el costo exacto depende del modelo, la calidad del repuesto y el precio del día en importadora. Escríbenos tu modelo por WhatsApp y te respondemos el precio real y exacto antes de empezar cualquier trabajo.'
  },
  {
    q: '¿Cuál es su horario de atención?',
    a: 'Nuestros horarios actualizados están siempre disponibles en nuestro perfil de WhatsApp Business (+591 68077995). Escríbenos directo para coordinar tu entrega o recojo.'
  },
  {
    q: '¿Cómo funciona el rastreo de mi equipo?',
    a: 'Al ingresar tu equipo te damos un ticket con tu código único y un código QR. Lo ingresas en "Rastrear Equipo" o nos escribes con ese código para conocer el estado actual y saldo.'
  },
  {
    q: '¿Mis fotos y archivos están seguros?',
    a: 'Sí. Respetamos tu privacidad al 100%. En reparaciones de hardware no borramos tu información, y si se requiere formateo o trabajo de sistema te avisamos antes para respaldar tus datos.'
  }
];
