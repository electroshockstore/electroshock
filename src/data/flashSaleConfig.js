
const FLASH_SALE_VERSION = 1;

// Función para obtener o crear la fecha de finalización
const getTargetDate = () => {
  const STORAGE_KEY = `flash_sale_target_v${FLASH_SALE_VERSION}`;
  const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000; // 3 días en milisegundos
  
  // Intentar obtener fecha guardada
  const stored = localStorage.getItem(STORAGE_KEY);
  
  if (stored) {
    const storedDate = new Date(stored);
    // Verificar si la fecha guardada aún es válida (no ha expirado)
    if (storedDate.getTime() > Date.now()) {
      return storedDate.toISOString();
    }
  }
  
  // Si no hay fecha guardada o ya expiró, crear una nueva
  const now = new Date();
  const targetDate = new Date(now.getTime() + THREE_DAYS_MS);
  
  // Guardar en localStorage
  try {
    localStorage.setItem(STORAGE_KEY, targetDate.toISOString());
  } catch (e) {
    console.warn('No se pudo guardar la fecha de flash sale en localStorage:', e);
  }
  
  return targetDate.toISOString();
};

export const flashSaleConfig = {
  // Fecha de finalización (persistente en localStorage)
  targetDate: getTargetDate(),
  
  // Productos en oferta con sus descuentos individuales y stock
  products: [
    { id: 228, discountPercentage: 5, stock: 1 },  // ssd netac  960- 5 unidades
    { id: 704, discountPercentage: 10, stock: 10 },  // Producto 704 - 10% OFF - 5 unidades
    { id: 806, discountPercentage: 16.50, stock: 2 }   // Producto 414 - 10% OFF - 2 unidades
  ],
  
  // Habilitar/deshabilitar la oferta flash
  enabled: true
};