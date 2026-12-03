/**
 * Configuración de la sección Mayorista.
 *
 * Cada card vende un pack de `packSize` unidades iguales. El descuento es
 * por unidad, no por pack: $5.000 off en cada producto del pack.
 */
export const mayoristaConfig = {
  enabled: true,

  // Unidades iguales que incluye cada compra mayorista.
  packSize: 3,

  // Productos incluidos en la promoción mayorista.
  products: [
    { id: 708, discountAmount: 5000 }, // Redragon Kumara K552 - Mecánico TKL RGB
    { id: 911, discountAmount: 5000 }, // Cámara Interior Ezviz H6C Pro 1080p
    { id: 1103, discountAmount: 5000 }, // Sony DualSense DualShock 4 V2 PS4
    { id: 500, discountAmount: 5000 }, // Logitech G305 Inalámbrico varios colores
    { id: 508, discountAmount: 5000 }, // Razer DeathAdder V2 Mini
    { id: 99, discountAmount: 5000 }, // XPG Pylon 750W 80 Plus Bronze
  ],
};

export default mayoristaConfig;
