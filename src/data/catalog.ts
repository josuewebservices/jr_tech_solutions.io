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
    { id: 'screen', label: 'Pantalla, teclado o bisagras', priceRange: 'Bs 320 – 950', turnaround: '24 horas' },
    { id: 'ram', label: 'Ampliación de memoria RAM', priceRange: 'Bs 180 – 420', turnaround: '1 hora' },
    { id: 'battery', label: 'Batería o cargador / jack de carga', priceRange: 'Bs 150 – 450', turnaround: '2 a 24 horas' },
    { id: 'board', label: 'No enciende / Revisión de placa', priceRange: 'Diagnóstico previo', turnaround: '24 a 72 horas' }
  ],
  software: [
    { id: 'windows', label: 'Formateo + Windows 10/11 y programas', priceRange: 'Bs 100 – 180', turnaround: '2 a 4 horas' },
    { id: 'virus', label: 'Eliminación de virus y optimización', priceRange: 'Bs 80 – 160', turnaround: '1 a 3 horas' },
    { id: 'backup', label: 'Respaldo y recuperación de datos', priceRange: 'Bs 100 – 280', turnaround: '2 a 24 horas' },
    { id: 'mobile_sw', label: 'Software de celular / flasheo', priceRange: 'Bs 80 – 220', turnaround: '1 a 3 horas' },
    { id: 'pro_apps', label: 'Instalación de programas técnicos/diseño', priceRange: 'Bs 80 – 200', turnaround: '1 a 2 horas' },
    { id: 'custom_sys', label: 'Asesoría / Sistema web a medida', priceRange: 'Cotización directa', turnaround: 'Según alcance' }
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
      desc: 'Pantallas OLED e Incell seleccionadas. Las probamos al 100% contigo antes de entregar tu equipo.',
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
      title: 'Cámaras, Audio y Sensores',
      desc: 'Solución a parlantes bajos, micrófonos dañados, cámaras borrosas y botones físicos.',
      time: '1–3 horas',
      priceHint: 'Desde Bs 140'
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
      title: 'Cambio de Batería',
      desc: 'Ideal para tablets de estudio, dibujo o trabajo que ya no retienen carga.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 200'
    },
    {
      title: 'Puertos Tipo-C y Micro USB',
      desc: 'Soldadura reforzada para que vuelva a cargar firme y sin falso contacto.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 130'
    },
    {
      title: 'Botones y Restauración',
      desc: 'Reparación de encendido/volumen, limpieza de sistema y puesta a punto.',
      time: '2 hrs',
      priceHint: 'Desde Bs 100'
    }
  ],
  computer: [
    {
      title: 'Aceleración con SSD NVMe y RAM',
      desc: 'Haz que tu laptop o PC encienda en segundos y trabaje fluida sin comprar un equipo nuevo.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 180'
    },
    {
      title: 'Mantenimiento Térmico Profundo',
      desc: 'Limpieza interna de ventiladores y pasta térmica de alto rendimiento contra el calor.',
      time: '2–3 hrs',
      priceHint: 'Desde Bs 120'
    },
    {
      title: 'Pantallas, Teclados y Bisagras',
      desc: 'Reemplazo estético y funcional para laptops HP, Lenovo, Dell, Asus, Acer y MacBook.',
      time: '24 hrs',
      priceHint: 'Desde Bs 320'
    },
    {
      title: 'Diagnóstico de Placa y Carga',
      desc: 'Revisión de laptops que no encienden, jacks de carga flojos o baterías agotadas.',
      time: '24–72 hrs',
      priceHint: 'Previa revisión'
    }
  ],
  software: [
    {
      title: 'Windows 10/11, macOS y Drivers',
      desc: 'Instalación limpia, optimizada, controladores oficiales, Office y programas esenciales.',
      time: '2–4 hrs',
      priceHint: 'Desde Bs 100'
    },
    {
      title: 'Virus, Lentitud y Optimización',
      desc: 'Limpieza profunda de malware, procesos pesados y configuración para máximo rendimiento.',
      time: '1–3 hrs',
      priceHint: 'Desde Bs 80'
    },
    {
      title: 'Respaldo y Recuperación de Datos',
      desc: 'Migración segura de tus documentos, fotos y archivos al cambiar disco o formatear.',
      time: '2–24 hrs',
      priceHint: 'Desde Bs 100'
    },
    {
      title: 'Software Móvil y Sistemas Web',
      desc: 'Flasheo/restauración de celulares, apps técnicas y desarrollo de sistemas a medida.',
      time: 'A coordinar',
      priceHint: 'Cotizar'
    }
  ]
};

export const REVIEWS = [
  {
    name: 'Marcelo Q.',
    device: 'Samsung Galaxy A54',
    text: 'Me cambiaron la pantalla el mismo día. Antes de pagar probamos brillo, táctil, cámaras y señal juntos. Todo súper claro.'
  },
  {
    name: 'Andrea M.',
    device: 'Laptop HP Pavilion',
    text: 'Mi laptop tardaba minutos en prender. Le instalaron SSD, mantenimiento térmico y Windows 11 optimizado. Quedó volando.'
  },
  {
    name: 'Diego F.',
    device: 'iPad 9na Gen',
    text: 'Muy transparentes desde el primer mensaje en WhatsApp. Pude ver el avance desde el link del QR y retirar sin sorpresas.'
  },
  {
    name: 'Valeria R.',
    device: 'Software / Laptop Lenovo',
    text: 'Me ayudaron a recuperar mis archivos, quitar virus y dejar todos los programas de estudio listos. Recomendados al 100%.'
  }
];

export const FAQS = [
  {
    q: '¿Cómo funciona la entrega y prueba del equipo? (Política de repuestos)',
    a: 'Los repuestos se adquieren en importadora; una vez instalados se retiran sus sellos de seguridad de fábrica, por lo que no cuentan con garantía posterior al retiro. Por eso, al entregarte tu equipo lo probamos contigo al 100% (pantalla, táctil, carga, audio, cámaras y funcionamiento general) para que te lo lleves verificado y a tu total conformidad.'
  },
  {
    q: '¿Solo reparan hardware o también ven laptops y sistemas?',
    a: 'Trabajamos ambos mundos: reparación física de celulares, tablets, laptops y PC, y también área de sistemas y software (formateo, Windows/macOS, eliminación de virus, respaldo de datos, software de celulares y soluciones a medida).'
  },
  {
    q: '¿El presupuesto tiene algún costo?',
    a: 'Te damos una estimación inicial gratis por WhatsApp. Si el equipo requiere desarme para revisar placa madre o fallas complejas, te confirmamos el costo exacto antes de avanzar.'
  },
  {
    q: '¿Cuál es su horario de atención?',
    a: 'Nuestros horarios actualizados están siempre disponibles en nuestro perfil de WhatsApp Business (+591 68077995). Escríbenos directo para coordinar tu entrega o recojo.'
  },
  {
    q: '¿Cómo funciona el rastreo de mi equipo?',
    a: 'Al ingresar tu equipo te damos un ticket con tu código único (ej: JRT-1001) y un código QR. Lo colocas en "Rastrear Equipo" y ves el estado real y el saldo.'
  },
  {
    q: '¿Mis fotos y archivos están seguros?',
    a: 'Sí. Respetamos tu privacidad al 100%. En reparaciones de hardware no borramos tu información, y si se requiere formateo o trabajo de sistema te avisamos antes para respaldar tus datos.'
  }
];
