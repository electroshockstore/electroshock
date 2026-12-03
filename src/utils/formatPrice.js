const arNumberFormat = new Intl.NumberFormat('es-AR');

export const formatPrice = (value) => `$ ${arNumberFormat.format(Math.round(value))}`;

export const formatPriceNumber = (value) => arNumberFormat.format(value);
