export const SITE_URL = 'https://www.electroshock.com.ar';
export const SITE_NAME = 'ElectroShock';
export const DEFAULT_IMAGE = '/logotipo_tiny.webp';
export const TELEPHONE = '+54-11-2571-8382';
export const WHATSAPP_URL = 'https://wa.me/541125718382';
export const INSTAGRAM_URL = 'https://www.instagram.com/shock.store.ok/';

export const AREA_CITY = 'Florencio Varela';
export const AREA_REGION = 'Buenos Aires';
export const AREA_LABEL = 'Florencio Varela, Zona Sur, Buenos Aires';

export const PICKUP_PATH = '/puntos-de-retiro';
export const CONDITIONS_PATH = '/condiciones-de-venta';
export const BUILDER_PATH = '/armatupc';
export const SEARCH_PATH = '/buscar';

export const DELIVERY_NOTE =
  'Solo retiro coordinado en puntos seguros. Sin local físico y sin envíos.';
export const DELIVERY_SHORT = 'Solo retiro · Sin local físico';
export const NO_ADVANCE_PAYMENT = 'Sin anticipos ni señas';

export const HOME_TITLE =
  'ElectroShock | Componentes de PC y tecnología en Zona Sur';
export const HOME_DESCRIPTION =
  'Componentes de PC, periféricos y tecnología en Florencio Varela, Zona Sur. Precios y stock actualizados, con retiro coordinado en puntos seguros.';

export const PICKUP_TITLE = 'Puntos de retiro | ElectroShock Zona Sur';
export const PICKUP_DESCRIPTION =
  'Coordiná el retiro de tu compra en Bingo BZ Cruce o Carrefour de Florencio Varela. Sin local físico, sin envíos y sin anticipos.';
export const CONDITIONS_TITLE = 'Condiciones de venta | ElectroShock Zona Sur';
export const CONDITIONS_DESCRIPTION =
  'Condiciones de venta: retiro presencial en Florencio Varela, envíos a todo el país, pagos, aviso con un día de anticipación y preguntas frecuentes.';

export const SEARCH_TITLE = 'Búsqueda | ElectroShock';
export const BUILDER_TITLE = 'Armá tu PC | ElectroShock';

export const CATEGORY_CONTENT = {
  Procesadores:
    'Procesadores AMD e Intel para trabajo, estudio y gaming. Compará socket, núcleos y consumo; verificá la compatibilidad con tu motherboard.',
  Motherboards:
    'Motherboards Intel y AMD con distintos sockets y chipsets. Revisá el socket del procesador, el tipo de memoria y la cantidad de slots antes de comprar.',
  'Memorias RAM':
    'Memorias DDR3, DDR4 y DDR5 para actualizar o armar tu PC. Elegí por capacidad, generación y velocidad compatible con tu motherboard.',
  Almacenamiento:
    'Discos SSD, HDD y unidades externas para ampliar espacio o acelerar el arranque. Compará capacidad, interfaz y formato antes de decidir.',
  Fuentes:
    'Fuentes para PC con distintas potencias y conectores. Compará la certificación de eficiencia y el consumo requerido por tu configuración.',
  Refrigeración:
    'Coolers y kits de ventilación para mantener temperaturas estables. Revisá el socket y las medidas disponibles en tu gabinete.',
  Teclados:
    'Teclados mecánicos, membranas y combos para juego u oficina. Elegí el formato, el tipo de switch y la conexión que necesitás.',
  Mouse:
    'Mouse cableados e inalámbricos para gaming y trabajo. Compará sensor, DPI, peso y tipo de agarre.',
  Auriculares:
    'Auriculares con y sin micrófono para juego, música y reuniones. Revisá conexión, aislamiento y compatibilidad.',
  Joystick:
    'Controles para PC y consola con conexión cableada o inalámbrica. Verificá la plataforma compatible antes de comprar.',
  Conectividad:
    'Adaptadores, placas y accesorios de red para ampliar la conexión de tu equipo. Revisá interfaz y estándar de red.',
  Monitores:
    'Monitores para juego, diseño y productividad. Compará tamaño, resolución y tasa de refresco.',
  Portátiles:
    'Notebooks para estudio, trabajo y uso diario. Revisá procesador, memoria y almacenamiento incluidos.',
  'Placas de Video':
    'Tarjetas gráficas para jugar y acelerar tareas visuales. Verificá el consumo de la fuente y el espacio del gabinete.',
};

export const getCategoryIntro = (category) =>
  CATEGORY_CONTENT[category] || '';

export const clampText = (text, max = 160) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = (lastSpace > 40 ? cut.slice(0, lastSpace) : cut)
    .replace(/[.,;:!?…\s]+$/, '')
    .trim();
  return `${base}…`;
};
