import { saleConditions } from './saleConditions.js';
import { PICKUP_POINTS_DATA, PICKUP_RULES_DATA } from './pickupPoints.js';
import { SHIPPING_CARRIERS, SHIPPING_NOTES } from './shipping.js';

const pickupNames = PICKUP_POINTS_DATA.map((point) => point.name).join(' y ');
const carrierNames = SHIPPING_CARRIERS.map((carrier) => carrier.name).join(' o ');

const findSection = (title) =>
  saleConditions.sections.find((section) => section.title === title);
const findPickupRule = (title) =>
  PICKUP_RULES_DATA.find((rule) => rule.title === title);
const carrierRule = (carrier, label) =>
  carrier.rules.find(([ruleLabel]) => ruleLabel === label)?.[1];

const shippingNotes = SHIPPING_NOTES;
const noLocal = findSection('NO TENGO LOCAL, SOY PARTICULAR');
const noPermute = findSection('NO PERMUTO');
const pickupSchedule = findPickupRule('Horario de retiro');
const pickupPayment = findPickupRule('Pago inmediato');
const noDeposits = findPickupRule('Sin depósitos previos');

const deliveryTimes = SHIPPING_CARRIERS.map(
  (carrier) => `${carrier.name}: ${carrierRule(carrier, 'Tiempo de entrega')}`
).join('; ');

const shippingWeights = SHIPPING_CARRIERS.map(
  (carrier) =>
    `${carrier.name}: ${carrierRule(carrier, 'Peso máximo')} (${carrierRule(carrier, 'Entrega')})`
).join('; ');

export const conditionsFaq = [
  {
    question: '¿Hacen envíos a todo el país?',
    answer: `Sí. ${shippingNotes.heading} por ${carrierNames}, con seguimiento online. ${shippingNotes.advancePayment} ${shippingNotes.minimum}.`,
  },
  {
    question: '¿Cuánto tarda un envío?',
    answer: `${deliveryTimes}. El seguimiento es online con Track & Trace.`,
  },
  {
    question: '¿Qué peso y entrega tiene cada transportista?',
    answer: `${shippingWeights}.`,
  },
  {
    question: '¿Puedo retirar en persona?',
    answer: `Sí. El retiro presencial se coordina en ${pickupNames}, Florencio Varela. No tenemos local físico: la entrega es en puntos seguros.`,
  },
  {
    question: '¿Cuándo puedo retirar?',
    answer: `${pickupSchedule?.subtitle ?? 'Lun a Dom · 9 a 21 hs'}. ${pickupSchedule?.description ?? 'Coordinamos el retiro con anticipación.'}`,
  },
  {
    question: '¿Con cuánta anticipación tengo que avisar?',
    answer: `${saleConditions.delivery.text}`,
  },
  {
    question: '¿Cómo pacto la entrega o el retiro?',
    answer: 'Escribinos por WhatsApp oficial: coordinamos el punto de retiro, pactamos la entrega o cotizamos el envío. Avisá un día antes para que los productos estén listos.',
  },
  {
    question: '¿Qué medios de pago aceptan?',
    answer: `En retiro: efectivo o transferencia inmediata. ${pickupPayment?.description ?? 'El pago se realiza al momento del retiro.'} ${noDeposits?.description ?? 'No solicitamos pagos previos.'} En envíos: pagos por adelantado.`,
  },
  {
    question: '¿Aceptan permuta?',
    answer: `No. ${noPermute?.title === 'NO PERMUTO' ? 'Solo venta' : noPermute?.title}: no se aceptan permutas.`,
  },
  {
    question: '¿Hacen factura o dan garantía?',
    answer: `No tenemos local físico y soy particular. ${noLocal?.text ?? 'No hago facturas ni tengo garantía escrita.'} Los productos se entregan sellados; si se quiere abrir un producto, se paga antes.`,
  },
  {
    question: '¿Puedo abrir el producto antes de pagar?',
    answer: 'Los productos se entregan sellados de fábrica. Si querés abrir un producto, se abona antes.',
  },
  {
    question: '¿Viajan a otro lado o hacen entregas fuera de los puntos?',
    answer: `No. Las entregas presenciales son solo en los puntos seguros de Florencio Varela: ${pickupNames}. No se viaja a otro lado.`,
  },
];

export default conditionsFaq;
