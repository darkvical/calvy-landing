/**
 * Fuente única de contenido y contacto del sitio.
 * Para cambiar una ilustración por una foto real, reemplaza el import correspondiente.
 */
import activacion from '../assets/ilustraciones/activacion.svg';
import bienvenida from '../assets/ilustraciones/bienvenida.svg';
import equipo from '../assets/ilustraciones/equipo.svg';
import eventos from '../assets/ilustraciones/eventos.svg';
import kit from '../assets/ilustraciones/kit.svg';
import polo from '../assets/ilustraciones/polo.svg';
import pop from '../assets/ilustraciones/pop.svg';
import promocionales from '../assets/ilustraciones/promocionales.svg';
import regalos from '../assets/ilustraciones/regalos.svg';
import sampling from '../assets/ilustraciones/sampling.svg';
import stand from '../assets/ilustraciones/stand.svg';
import textiles from '../assets/ilustraciones/textiles.svg';
import iconoPlaneo from '../assets/apps/planeo.png';
import iconoLuquitas from '../assets/apps/luquitas.png';

export const ilustraciones = {
  activacion,
  bienvenida,
  equipo,
  eventos,
  kit,
  polo,
  pop,
  promocionales,
  regalos,
  sampling,
  stand,
  textiles,
};

export type Ilustracion = keyof typeof ilustraciones;

export const SITIO = {
  nombre: 'Calvy',
  url: 'https://calvy.pe',
  titulo: 'Calvy · Merchandising corporativo y BTL en Lima',
  descripcion:
    'Diseñamos, producimos y entregamos regalos corporativos, kits de bienvenida y activaciones de marca para empresas en Lima.',
  frase: 'Merch y activaciones BTL para empresas, de la idea a la entrega.',
  ciudad: 'Lima',
  pais: 'Perú',
};

export const CONTACTO = {
  correo: 'contacto@calvy.pe',
  whatsapp: '51980026335',
  whatsappVisible: '+51 980 026 335',
  telefonoE164: '+51980026335',
  ubicacion: 'Lima, Perú',
};

/**
 * Apps propias de Calvy (vitrina: gratuitas y abiertas). La franja "Herramientas propias"
 * y el pie recorren esta lista; para sumar una app, agrégala aquí con su ícono de 192 px.
 * Las descripciones vienen del manifest de cada app.
 */
export const APPS = [
  {
    id: 'planeo',
    nombre: 'Planeo',
    descripcion: 'Organiza las actividades del día con tu equipo.',
    url: 'https://planeo.calvy.pe',
    icono: iconoPlaneo,
  },
  {
    id: 'luquitas',
    nombre: 'Luquitas',
    descripcion: 'Tus cuentas, topes de gasto y metas de ahorro.',
    url: 'https://finanzas.calvy.pe',
    icono: iconoLuquitas,
  },
] as const;

export const MENSAJES = {
  general: 'Hola, quiero cotizar con Calvy',
  merch: 'Hola, quiero cotizar merch corporativo',
  btl: 'Hola, quiero cotizar una activación BTL',
};

export function waLink(mensaje: string = MENSAJES.general): string {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const NAV = [
  { href: '#servicios', texto: 'Servicios' },
  { href: '#trabajos', texto: 'Trabajos' },
  { href: '#proceso', texto: 'Cómo trabajamos' },
  { href: '#nosotros', texto: 'Nosotros' },
];

export type Linea = { titulo: string; detalle: string; img: Ilustracion };

export const SERVICIOS: {
  id: 'merch' | 'btl';
  titulo: string;
  intro: string;
  color: string;
  cta: string;
  mensaje: string;
  lineas: Linea[];
}[] = [
  {
    id: 'merch',
    titulo: 'Merch corporativo',
    intro: 'Productos con tu marca que la gente sí usa: los diseñamos, producimos y entregamos.',
    color: 'var(--amarillo)',
    cta: 'Cotizar merch por WhatsApp →',
    mensaje: MENSAJES.merch,
    lineas: [
      { titulo: 'Regalos corporativos', detalle: 'Kits de fin de año, regalos para clientes clave, canastas de marca', img: 'regalos' },
      { titulo: 'Kits de bienvenida', detalle: 'Polo, taza, libreta y tomatodo para cada nuevo colaborador', img: 'bienvenida' },
      { titulo: 'Merch para eventos', detalle: 'Ferias, congresos y lanzamientos', img: 'eventos' },
      { titulo: 'Textiles', detalle: 'Polos, casacas y gorras con bordado o estampado', img: 'textiles' },
      { titulo: 'Artículos promocionales', detalle: 'Tomatodos, lapiceros, USB y tecnología', img: 'promocionales' },
    ],
  },
  {
    id: 'btl',
    titulo: 'BTL y activaciones',
    intro: 'Experiencias de marca donde está tu público, con producción, personal y montaje.',
    color: 'var(--verde)',
    cta: 'Cotizar BTL por WhatsApp →',
    mensaje: MENSAJES.btl,
    lineas: [
      { titulo: 'Activaciones de marca', detalle: 'Punto de venta, centros comerciales y universidades', img: 'activacion' },
      { titulo: 'Sampling', detalle: 'Degustaciones y entrega de muestras con impulsadoras', img: 'sampling' },
      { titulo: 'Stands y ferias', detalle: 'Diseño, producción, montaje y desmontaje', img: 'stand' },
      { titulo: 'Material POP', detalle: 'Exhibidores, banners, displays y señalética', img: 'pop' },
    ],
  },
];

export type FormaTipo = 'cuarto' | 'circulo' | 'cuadrado' | 'media';

export const TRANSVERSALES: { titulo: string; detalle: string; forma: FormaTipo; color: string }[] = [
  { titulo: 'Diseño', detalle: 'Adaptamos tu marca a cada producto', forma: 'cuarto', color: 'var(--marino)' },
  { titulo: 'Muestra previa', detalle: 'Apruebas una muestra antes de producir', forma: 'circulo', color: 'var(--coral)' },
  { titulo: 'Logística', detalle: 'Entregamos en Lima; envíos a provincias a coordinar', forma: 'cuadrado', color: 'var(--amarillo)' },
  { titulo: 'Seguimiento', detalle: 'Sabes en qué etapa está tu pedido', forma: 'media', color: 'var(--verde)' },
];

export type ItemGaleria = {
  tipo: 'merch' | 'btl';
  titulo: string;
  detalle: string;
  img: Ilustracion;
  alt: string;
};

export const GALERIA: ItemGaleria[] = [
  {
    tipo: 'merch',
    titulo: 'Kits de bienvenida',
    detalle: 'Bolsa, libreta, taza y tomatodo con tu marca, armados y listos para entregar a cada nuevo colaborador.',
    img: 'bienvenida',
    alt: 'Ilustración de un kit de bienvenida: bolsa, libreta, taza y tomatodo con logo',
  },
  {
    tipo: 'btl',
    titulo: 'Activaciones en centros comerciales',
    detalle: 'Montaje, personal y material para que tu público interactúe con la marca.',
    img: 'activacion',
    alt: 'Ilustración de una activación de marca con personas frente a un módulo',
  },
  {
    tipo: 'merch',
    titulo: 'Regalos de fin de año',
    detalle: 'Regalos para clientes clave y colaboradores, con empaque de marca.',
    img: 'regalos',
    alt: 'Ilustración de cajas de regalo de marca',
  },
  {
    tipo: 'btl',
    titulo: 'Stands para ferias',
    detalle: 'Diseño, producción, montaje y desmontaje de tu stand.',
    img: 'stand',
    alt: 'Ilustración de un stand de feria con pantalla y mostrador',
  },
  {
    tipo: 'merch',
    titulo: 'Polos y casacas bordados',
    detalle: 'Uniformes y prendas de campaña con bordado o estampado, en todas las tallas.',
    img: 'textiles',
    alt: 'Ilustración de prendas dobladas y una gorra con logo bordado',
  },
  {
    tipo: 'btl',
    titulo: 'Sampling en punto de venta',
    detalle: 'Degustaciones y entrega de muestras con impulsadoras y material POP.',
    img: 'sampling',
    alt: 'Ilustración de una impulsadora entregando muestras en un módulo',
  },
];

export const PASOS: { titulo: string; detalle: string; forma: FormaTipo; color: string; numColor: string }[] = [
  { titulo: 'Brief', detalle: 'Nos cuentas qué necesitas, para quién y para cuándo.', forma: 'circulo', color: 'var(--coral)', numColor: 'var(--marino)' },
  { titulo: 'Propuesta', detalle: 'Te enviamos cotización y propuesta de diseño.', forma: 'cuadrado', color: 'var(--amarillo)', numColor: 'var(--marino)' },
  { titulo: 'Muestra', detalle: 'Apruebas una muestra o prototipo antes de producir.', forma: 'cuarto', color: 'var(--blanco)', numColor: 'var(--marino)' },
  { titulo: 'Producción', detalle: 'Te avisamos el avance en cada etapa.', forma: 'media', color: 'var(--verde)', numColor: 'var(--marino)' },
  { titulo: 'Entrega', detalle: 'En tu oficina, en el evento o a cada colaborador.', forma: 'circulo', color: 'var(--blanco)', numColor: 'var(--marino)' },
];

export const NOSOTROS = [
  'Calvy es una empresa peruana de merchandising corporativo y activaciones BTL. Ayudamos a equipos de marketing y recursos humanos a que su marca llegue bien hecha, y a tiempo, a las manos de su público.',
  'Nos encargamos de todo el camino: adaptamos tu marca a cada producto, te mostramos una muestra antes de producir y te decimos en qué etapa está tu pedido hasta que lo recibes.',
];
