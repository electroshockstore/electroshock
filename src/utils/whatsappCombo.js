import { formatPrice } from './formatPrice';

const flattenComponents = (pcBuild) => {
  if (!pcBuild || typeof pcBuild !== 'object') return [];

  return Object.values(pcBuild).flatMap((value) => {
    if (Array.isArray(value)) return value.filter(Boolean);
    return value ? [value] : [];
  });
};

export const buildComboMessage = (pcBuild, totalPrice) => {
  const componentLines = flattenComponents(pcBuild).map((item) => `• ${item.name}`);

  return [
    '¡Hola! Quiero este combo de PC:',
    '',
    ...componentLines,
    '',
    `Total: ${formatPrice(totalPrice)}`,
    '',
    '¿Está disponible?',
  ].join('\n');
};

export const buildComboWhatsAppUrl = (pcBuild, totalPrice, phone) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(buildComboMessage(pcBuild, totalPrice))}`;
