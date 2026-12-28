export const PICKUP_POINTS_DATA = [
  {
    id: 1,
    name: 'Bingo BZ Cruce (Puerta)',
    address: 'Cruce Florencio Varela, Provincia de Buenos Aires',
    schedule: 'Coordinar',
    days: 'Todos los días',
    weekendSchedule: 'Solo compras mayores a $100.000',
    mapUrl: 'https://maps.app.goo.gl/ivNLJMo7kHxtdUJAA',
    coordinates: { lat: -34.77826, lon: -58.2633369 },
    image: '/images/puntos_retiro/bz_cruce.webp',
    color: 'from-purple-600 to-pink-500',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    id: 2,
    name: 'Carrefour (Patio Comidas)',
    address:
      'Av. Gral. José de San Martín 554. Florencio Varela, Provincia de Buenos Aires',
    schedule: 'Coordinar',
    days: 'Todos los días',
    weekendSchedule: 'Disponible',
    mapUrl: 'https://maps.app.goo.gl/kXdMaP1UVaRw5x767',
    coordinates: { lat: -34.7792778, lon: -58.2781982 },
    image: '/images/puntos_retiro/carrefour.webp',
    color: 'from-green-600 to-emerald-500',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
];

export const PICKUP_RULES_DATA = [
  {
    title: 'Sin depósitos previos',
    subtitle: 'Sin anticipos ni señas',
    description: 'No solicitamos pagos previos.',
  },
  {
    title: 'Pago inmediato',
    subtitle: 'Sin excepciones',
    description: 'El pago se realiza al momento del retiro.',
  },
  {
    title: 'Sin local físico',
    subtitle: 'Solo puntos de retiro',
    description:
      'Los productos se entregan sellados; para abrirlos se abona antes.',
  },
  {
    title: 'Recargo por transferencia',
    subtitle: 'Transferencias menores a $100.000',
    description: 'Se aplica un recargo del 10%.',
  },
  {
    title: 'Solo retiro',
    subtitle: 'Sin envíos ni MercadoLibre',
    description:
      'Coordinamos el retiro en puntos seguros de Florencio Varela.',
  },
];
