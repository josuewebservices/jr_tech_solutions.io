export type DeviceType = 'phone' | 'tablet' | 'computer';

export const BUSINESS = {
  name: 'Jr Tech Solutions',
  tagline: 'Servicio Técnico Especializado',
  whatsappDisplay: '+591 68077995',
  whatsappDigits: '59168077995',
  currency: 'Bs',
  hours: 'Lun a Sáb · 09:00 – 19:30',
  location: 'Bolivia — Atención directa en taller y coordinación por WhatsApp'
};

export function waLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const BRANDS_BY_DEVICE: Record<DeviceType, string[]> = {
  phone: ['Samsung', 'Apple iPhone', 'Xiaomi / Redmi', 'Motorola', 'Huawei', 'Realme / Oppo', 'Otra'],
  tablet: ['Apple iPad', 'Samsung Tab', 'Lenovo', 'Xiaomi Pad', 'Huawei', 'Otra'],
  computer: ['HP', 'Lenovo', 'Dell', 'Asus', 'Acer', 'Apple MacBook', 'PC Escritorio']
};

export interface IssueOption {
  id: string;
  label: string;
  priceRange: string;
  turnaround: string;
}

export const ISSUES_BY_DEVICE: Record<DeviceType, IssueOption[]> = {
  phone: [
    { id: 'screen', label: 'Cambio de pantalla / display', priceRange: 'Bs 260 – 850', turnaround: '2 a 4 horas' },
    { id: 'battery', label: 'Batería descargada o hinchada', priceRange: 'Bs 160 – 380', turnaround: '1 a 2 horas' },
    { id: 'charging', label: 'No carga / Pin de carga', priceRange: 'Bs 110 – 220', turnaround: '1 a 3 horas' },
    { id: 'water', label: 'Equipo mojado / No enciende', priceRange: 'Diagnóstico previo', turnaround: '24 a 48 horas' },
    { id: 'software', label: 'Software / Actualización / Lento', priceRange: 'Bs 80 – 180', turnaround: '1 a 2 horas' },
    { id: 'camera', label: 'Cámara, audio o micrófono', priceRange: 'Bs 140 – 350', turnaround: '2 a 4 horas' }
  ],
  tablet: [
    { id: 'touch', label: 'Glass táctil o pantalla rota', priceRange: 'Bs 280 – 780', turnaround: '24 horas' },
    { id: 'battery', label: 'Cambio de batería', priceRange: 'Bs 200 – 450', turnaround: '2 a 4 horas' },
    { id: 'charging', label: 'Reparación puerto de carga', priceRange: 'Bs 130 – 260', turnaround: '2 a 4 horas' },
    { id: 'software', label: 'Restauración / Muy lenta', priceRange: 'Bs 100 – 200', turnaround: '2 horas' },
    { id: 'power', label: 'No enciende / Botones dañados', priceRange: 'Diagnóstico previo', turnaround: '24 a 48 horas' }
  ],
  computer: [
    { id: 'ssd', label: 'Mejora a SSD + Sistema rápido', priceRange: 'Bs 320 – 680', turnaround: '2 a 5 horas' },
    { id: 'maintenance', label: 'Limpieza + pasta térmica', priceRange: 'Bs 120 – 220', turnaround: '2 a 3 horas' },
    { id: 'format', label: 'Formateo, Windows y programas', priceRange: 'Bs 100 – 180', turnaround: '2 a 4 horas' },
    { id: 'screen', label: 'Cambio de pantalla o teclado', priceRange: 'Bs 320 – 950', turnaround: '24 horas' },
    { id: 'ram', label: 'Ampliación de memoria RAM', priceRange: 'Bs 180 – 420', turnaround: '1 hora' },
    { id: 'board', label: 'No enciende / Revisión de placa', priceRange: 'Diagnóstico previo', turnaround: '24 a 72 horas' }
  ]
};

export interface ServiceCard {
  title: string;
  desc: string;
  time: string;
  priceHint: string;
}

export const SERVICES_TABBED: Record<DeviceType, ServiceCard[]> = {
  phone: [
    {
      title: 'Cambio de Pantallas y Módulos',
      desc: 'Pantallas OLED e Incell de alta calidad con prueba de brillo, color y táctil frente a ti.',
      time: 'Mismo día',
      priceHint: 'Desde Bs 260'
    },
    {
      title: 'Baterías y Pines de Carga',
      desc: 'Recupera la duración de tu batería y olvídate de cables flojos o carga intermitente.',
      time: '1–2 horas',
      priceHint: 'Desde Bs 110'
    },
    {
      title: 'Microelectrónica y Daño por Agua',
      desc: 'Diagnóstico en placa madre, limpieza ultrasónica y recuperación de equipos apagados.',
      time: '24–48 hrs',
      priceHint: 'Previa revisión'
    },
    {
      title: 'Software, Cámaras y Audio',
      desc: 'Solución a bloqueos, lentitud, parlantes bajos, micrófonos y cámaras borrosas.',
      time: '1–3 horas',
      priceHint: 'Desde Bs 80'
    }
  ],
  tablet: [
    {
      title: 'Glass Táctil y Display iPad / Android',
      desc: 'Reemplazo preciso y sellado limpio para iPad, Samsung Galaxy Tab y Lenovo.',
      time: '24 hrs',
      priceHint: 'Desde Bs 280'
    },
    {
      title: 'Cambio de Batería de Larga Duración',
      desc: 'Ideal para tablets de estudio, dibujo o trabajo que se apagan rápido.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 200'
    },
    {
      title: 'Puertos Tipo-C y Micro USB',
      desc: 'Soldadura reforzada para que vuelva a cargar rápido y sin falso contacto.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 130'
    },
    {
      title: 'Optimización y Respaldo',
      desc: 'Limpieza de sistema, restauración segura y configuración de cuentas.',
      time: '2 hrs',
      priceHint: 'Desde Bs 100'
    }
  ],
  computer: [
    {
      title: 'Aceleración con SSD NVMe y RAM',
      desc: 'Haz que tu laptop o PC encienda en segundos y trabaje fluida sin cambiar de equipo.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 180'
    },
    {
      title: 'Mantenimiento Térmico Profundo',
      desc: 'Limpieza de ventiladores y pasta térmica de alto rendimiento para evitar sobrecalentamiento.',
      time: '2–3 hrs',
      priceHint: 'Desde Bs 120'
    },
    {
      title: 'Formateo, Windows y Respaldo',
      desc: 'Instalación limpia de Windows 10/11, controladores oficiales y respaldo de tus archivos.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 100'
    },
    {
      title: 'Pantallas, Teclados y Bisagras',
      desc: 'Reemplazo estético y funcional para laptops HP, Lenovo, Dell, Asus, Acer y MacBook.',
      time: '24 hrs',
      priceHint: 'Desde Bs 320'
    }
  ]
};

export const REVIEWS = [
  {
    name: 'Marcelo Q.',
    device: 'Samsung Galaxy A54',
    text: 'Me cambiaron la pantalla el mismo día y pude ver el avance desde el link del código QR. Excelente atención por WhatsApp.'
  },
  {
    name: 'Andrea M.',
    device: 'Laptop HP Pavilion',
    text: 'Mi laptop tardaba minutos en prender. Le pusieron SSD y mantenimiento térmico y quedó volando. Precio súper justo.'
  },
  {
    name: 'Diego F.',
    device: 'iPad 9na Gen',
    text: 'Cuidaron muchísimo los detalles y me dieron garantía escrita. Súper transparentes desde el primer mensaje.'
  },
  {
    name: 'Valeria R.',
    device: 'Xiaomi Redmi Note 12',
    text: 'No cargaba nada y en menos de dos horas lo dejaron como nuevo. Recomendados al 100%.'
  }
];

export const FAQS = [
  {
    q: '¿El presupuesto tiene algún costo?',
    a: 'Te damos una estimación inicial totalmente gratis por WhatsApp. Si el equipo requiere desarme para revisar placa madre, te confirmamos el costo exacto antes de reparar.'
  },
  {
    q: '¿Las reparaciones tienen garantía?',
    a: 'Sí. Todos nuestros trabajos incluyen garantía escrita de 30 a 90 días según el tipo de repuesto y servicio realizado (no cubre golpes ni humedad posterior).'
  },
  {
    q: '¿Cuánto tiempo tarda una reparación?',
    a: 'Cambios de pantalla, batería, pin de carga, formateos y SSD suelen estar listos el mismo día (1 a 5 horas). Trabajos de placa o repuestos especiales toman entre 24 y 48 horas.'
  },
  {
    q: '¿Mis fotos y archivos están seguros?',
    a: 'Sí. Respetamos tu privacidad al 100%. En reparaciones de hardware no borramos información y si se requiere formateo te avisamos primero para respaldar tus datos.'
  },
  {
    q: '¿Cómo funciona el rastreo de mi equipo?',
    a: 'Al dejar tu equipo te entregamos un ticket con tu código único (ej: JRT-1001) y un código QR. Lo ingresas arriba en "Rastrear Equipo" y ves el estado real y el saldo.'
  },
  {
    q: '¿Qué métodos de pago aceptan?',
    a: 'Aceptamos efectivo, QR bancario inmediato y transferencias.'
  }
];
