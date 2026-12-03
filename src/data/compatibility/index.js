import { cpuCompatibilityData } from './cpuCompatibility';
import { motherboardCompatibilityData } from './motherboardCompatibility';
import { ramCompatibilityData } from './ramCompatibility';
import { psuCompatibilityData } from './psuCompatibility';
import { coolerCompatibilityData } from './coolerCompatibility';

export function extendProductWithCompatibility(product) {
  if (!product || !product.id) return product;
  
  let compatibilityData = null;
  
  switch (product.category) {
    case 'Procesadores':
      compatibilityData = cpuCompatibilityData[product.id];
      break;
    case 'Motherboards':
      compatibilityData = motherboardCompatibilityData[product.id];
      break;
    case 'Memorias RAM':
      compatibilityData = ramCompatibilityData[product.id];
      break;
    case 'Fuentes':
      compatibilityData = psuCompatibilityData[product.id];
      break;
    case 'Refrigeración':
      compatibilityData = coolerCompatibilityData[product.id];
      break;
    default:
      compatibilityData = {
        uso_principal: ['General']
      };
  }
  
  const firstInt = (v) => {
    if (v == null) return null;
    const m = String(v).match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  };
  const specs = product.specifications ?? {};
  const fallbackCap = firstInt(specs.capacidadTotal ?? specs.Capacidad ?? specs.capacidad)
    ?? (() => {
      const m = String(product.name ?? '').match(/(\d+)\s*GB/i);
      return m ? parseInt(m[1], 10) : null;
    })();
  const nameSpeed = (() => {
    const m = String(product.name ?? '').match(/(\d+)\s*MH?z/i);
    return m ? parseInt(m[1], 10) : null;
  })();
  const fallbackSpeed = firstInt(specs.Velocidad ?? specs.velocidad ?? specs.Frecuencia ?? specs.VelocidadTransferencia)
    ?? nameSpeed;
  const fallback = {
    ...(product.ddrType ? { tipo: product.ddrType, memoriaRAM: product.ddrType } : {}),
    ...(product.specifications?.Socket ? { socket: product.specifications.Socket } : {}),
    ...(product.specifications?.tipoMemoriaRAM && !product.ddrType
      ? { tipo: product.specifications.tipoMemoriaRAM }
      : {}),
    ...(fallbackCap != null ? { capacidad_gb: fallbackCap } : {}),
    ...(fallbackSpeed != null ? { velocidad_mhz: fallbackSpeed } : {}),
    ...(product.specifications?.formato ? { formato: product.specifications.formato } : {}),
    uso_principal: ['General'],
  };
  return {
    ...product,
    compatibility: { ...fallback, ...(compatibilityData || {}) }
  };
}

export function extendProductsWithCompatibility(products) {
  if (!Array.isArray(products)) return [];
  return products.map(extendProductWithCompatibility);
}

export const compatibilityDataMaps = {
  cpu: cpuCompatibilityData,
  motherboard: motherboardCompatibilityData,
  ram: ramCompatibilityData,
  psu: psuCompatibilityData,
  cooler: coolerCompatibilityData
};

export {
  cpuCompatibilityData,
  motherboardCompatibilityData,
  ramCompatibilityData,
  psuCompatibilityData,
  coolerCompatibilityData
};
