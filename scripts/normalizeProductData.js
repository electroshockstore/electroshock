import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FIELD_NORMALIZATIONS = {
  'capacidad': 'capacidadTotal',
  'Capacidad': 'capacidadTotal',
  'Capacidad total': 'capacidadTotal',
  'Capacidad Total': 'capacidadTotal',
  
  'MARCA': 'Marca',
  'brand': 'Marca',
  'Marca de la fuente': 'Marca',
  
  'iluminacionRGB': 'rgb',
  'Iluminación': 'rgb',
  'RGB': 'rgb',
  
  'tipoMemoria': 'tipoMemoriaRAM',
  'Tipo de memoria': 'tipoMemoriaRAM',
  'tipo': 'tipoMemoriaRAM',
  
  'Factor de forma': 'formato',
  'Formato': 'formato',
  'Tipo': 'formato',
  'factorDeForma': 'formato',
  
  'Potencia Continua': 'Potencia',
  
  'Certificación': 'Certificacion',
  
  'Conectividad': 'tipoConectividad',
  'tipoConectividad': 'tipoConectividad',
  'Tipo de conexión': 'tipoConectividad',
  'Tipo de conexiÃ³n': 'tipoConectividad',
  
  'compatibilidad': 'Compatibilidad'
};

const CATEGORIES = [
  'memorias',
  'procesadores',
  'motherboards',
  'fuentes',
  'teclados',
  'mouse',
  'auriculares',
  'joystick',
  'almacenamiento',
  'refrigeracion',
  'conectividad',
  'monitores',
  'placas_video',
  'gabinetes'
];

function processCategoryFile(categoryName) {
  const filePath = path.join(__dirname, '..', 'src', 'data', 'categories', `${categoryName}.json`);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  Archivo no encontrado: ${categoryName}.json`);
    return { processed: false, changes: 0 };
  }

  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContent);

    if (!data.products || !Array.isArray(data.products)) {
      console.log(`⚠️  Formato inválido en ${categoryName}.json`);
      return { processed: false, changes: 0 };
    }

    let changesCount = 0;
    
    const normalizedProducts = data.products.map(product => {
      const normalized = normalizeProductValues(product);
      
      if (JSON.stringify(product.specifications) !== JSON.stringify(normalized.specifications)) {
        changesCount++;
      }
      
      return normalized;
    });

    if (changesCount > 0) {
      const updatedData = {
        ...data,
        products: normalizedProducts
      };

      fs.writeFileSync(filePath, JSON.stringify(updatedData, null, 2), 'utf8');
      console.log(`✅ ${categoryName}.json - ${changesCount} productos normalizados`);
    } else {
      console.log(`✓  ${categoryName}.json - Sin cambios necesarios`);
    }

    return { processed: true, changes: changesCount };

  } catch (error) {
    console.error(`❌ Error procesando ${categoryName}.json:`, error.message);
    return { processed: false, changes: 0 };
  }
}

function main() {
  console.log('🔧 Iniciando normalización de datos de productos...\n');
  
  let totalProcessed = 0;
  let totalChanges = 0;
  let totalErrors = 0;

  CATEGORIES.forEach(category => {
    const result = processCategoryFile(category);
    
    if (result.processed) {
      totalProcessed++;
      totalChanges += result.changes;
    } else {
      totalErrors++;
    }
  });

  console.log('\n📊 Resumen:');
  console.log(`   Archivos procesados: ${totalProcessed}`);
  console.log(`   Productos normalizados: ${totalChanges}`);
  console.log(`   Errores: ${totalErrors}`);
  console.log('\n✨ Normalización completada!\n');
}

main();

function normalizeCapacityValue(value) {
  if (!value) return value;
  
  const valueStr = value.toString().trim();
  
  const match = valueStr.match(/^(\d+)\s*(GB|TB|gb|tb)$/i);
  
  if (match) {
    const num = match[1];
    const unit = match[2].toUpperCase();
    return `${num} ${unit}`;
  }
  
  return value;
}

function normalizeCertificationValue(value) {
  if (!value) return value;
  
  const valueStr = value.toString().toLowerCase().trim();
  
  if (valueStr.includes('gold')) return '80 Plus Gold';
  if (valueStr.includes('bronze')) return '80 Plus Bronze';
  if (valueStr.includes('white')) return '80 Plus White';
  if (valueStr.includes('silver')) return '80 Plus Silver';
  if (valueStr.includes('platinum')) return '80 Plus Platinum';
  if (valueStr.includes('titanium')) return '80 Plus Titanium';
  if (valueStr.includes('sin')) return 'Sin certificación';
  
  return value;
}

function normalizeConnectivityValue(value) {
  if (!value) return value;
  
  const valueStr = value.toString().toLowerCase().trim();
  
  const isWireless = valueStr.includes('inalámbrico') || 
                     valueStr.includes('wireless') || 
                     valueStr.includes('bluetooth') || 
                     valueStr.includes('2.4ghz') ||
                     valueStr.includes('2.4 ghz') ||
                     valueStr.includes('dongle') ||
                     valueStr.includes('triple modo') ||
                     valueStr.includes('3 modos');
  
  return isWireless ? 'Inalámbrico' : 'Alámbrico';
}

function normalizeArchitectureValue(value) {
  if (!value) return value;
  
  const valueStr = value.toString().toLowerCase().trim();
  
  if (valueStr.includes('mecánico') && valueStr.includes('inalámbrico')) return 'Mecánico';
  if (valueStr.includes('membrana') && valueStr.includes('inalámbrico')) return 'Membrana';
  if (valueStr.includes('mecánico')) return 'Mecánico';
  if (valueStr.includes('membrana')) return 'Membrana';
  
  return value;
}
function normalizeBrandValue(value) {
  if (!value) return value;
  
  const valueStr = value.toString().toLowerCase().trim();
  
  if (valueStr.includes('xpg') || valueStr === 'adata') return 'ADATA';
  if (valueStr.includes('giga-byte') || valueStr.includes('gigabyte')) return 'Gigabyte';
  if (valueStr.includes('playstation') || valueStr.includes('sony')) return 'Sony/PlayStation';
  if (valueStr.includes('microsoft') || valueStr.includes('xbox')) return 'Microsoft/Xbox';
  
  const brandMap = {
    'gigabyte': 'Gigabyte',
    'giga-byte technology': 'Gigabyte',
    'thermaltake': 'Thermaltake',
    'aureox': 'Aureox',
    'kingston': 'Kingston',
    'adata': 'ADATA',
    'xpg': 'ADATA',
    'logitech': 'Logitech',
    'razer': 'Razer',
    'redragon': 'Redragon',
    'hyperx': 'HyperX',
    'corsair': 'Corsair',
    'asus': 'ASUS',
    'msi': 'MSI',
    'asrock': 'ASRock',
    'amd': 'AMD',
    'intel': 'Intel',
    'nvidia': 'NVIDIA',
    'western digital': 'Western Digital',
    'wd': 'WD',
    'seagate': 'Seagate',
    'sandisk': 'SanDisk',
    'samsung': 'Samsung',
    'crucial': 'Crucial',
    'patriot': 'Patriot',
    'lexar': 'Lexar',
    'netac': 'Netac',
    'hiksemi': 'Hiksemi',
    'neo forza': 'Neo Forza',
    'neoforza': 'Neo Forza'
  };
  
  return brandMap[valueStr] || value.charAt(0).toUpperCase() + value.slice(1);
}

function normalizeProductValues(product) {
  if (!product.specifications) {
    return product;
  }

  const normalizedSpecs = {};
  
  Object.entries(product.specifications).forEach(([key, value]) => {
    const normalizedKey = FIELD_NORMALIZATIONS[key] || key;
    
    let normalizedValue = value;
    
    if (normalizedKey === 'capacidadTotal' || normalizedKey === 'Capacidad') {
      normalizedValue = normalizeCapacityValue(value);
    } else if (normalizedKey === 'Marca') {
      normalizedValue = normalizeBrandValue(value);
    } else if (normalizedKey === 'Certificacion') {
      normalizedValue = normalizeCertificationValue(value);
    } else if (normalizedKey === 'tipoConectividad') {
      normalizedValue = normalizeConnectivityValue(value);
    } else if (normalizedKey === 'Arquitectura') {
      normalizedValue = normalizeArchitectureValue(value);
    }
    
    normalizedSpecs[normalizedKey] = normalizedValue;
  });

  return {
    ...product,
    specifications: normalizedSpecs
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { normalizeCapacityValue, normalizeBrandValue, normalizeProductValues };
}
