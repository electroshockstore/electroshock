import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const brandUrls = {
  'ADATA': 'https://www.adata.com/ar/consumer/',
  'Lexar': 'https://www.lexar.com/product/',
  'Kingston': 'https://www.kingston.com/es/ssd/',
  'SanDisk': 'https://www.westerndigital.com/es-la/products/internal-drives/',
  'Patriot': 'https://viper.patriotmemory.com/products/',
  'Netac': 'https://www.netac.com/product/',
  'Western Digital': 'https://www.westerndigital.com/es-la/products/',
  'Seagate': 'https://www.seagate.com/la/es/products/',
  
  'AMD': 'https://www.amd.com/es/products/',
  'Intel': 'https://www.intel.la/content/www/xl/es/products/',
  
  'ASUS': 'https://www.asus.com/motherboards-components/',
  'MSI': 'https://www.msi.com/Motherboard/',
  'Gigabyte': 'https://www.gigabyte.com/Motherboard/',
  'ASRock': 'https://www.asrock.com/mb/',
  
  'Corsair': 'https://www.corsair.com/es/es/p/',
  'G.Skill': 'https://www.gskill.com/product/',
  'Team Group': 'https://www.teamgroupinc.com/en/product/',
  'Crucial': 'https://www.crucial.com/products/memory/',
  
  'NVIDIA': 'https://www.nvidia.com/es-la/geforce/graphics-cards/',
  'Zotac': 'https://www.zotac.com/product/graphics_card/',
  'PNY': 'https://www.pny.com/graphics-cards/',
  'Palit': 'https://www.palit.com/palit/vgapro.php',
  
  'EVGA': 'https://www.evga.com/products/product.aspx',
  'Thermaltake': 'https://www.thermaltake.com/products/',
  'Cooler Master': 'https://www.coolermaster.com/catalog/',
  'Seasonic': 'https://seasonic.com/product/',
  
  'Noctua': 'https://noctua.at/en/products/',
  'be quiet!': 'https://www.bequiet.com/en/products/',
  'Arctic': 'https://www.arctic.de/en/products/',
  'DeepCool': 'https://www.deepcool.com/products/',
  
  'Logitech': 'https://www.logitech.com/es-roam/products/',
  'Razer': 'https://www.razer.com/gaming/',
  'HyperX': 'https://www.hyperxgaming.com/latam/products/',
  'SteelSeries': 'https://steelseries.com/gaming/',
  'Redragon': 'https://www.redragonzone.com/products/',
  'Genius': 'https://www.geniusnet.com/product/',
  
  'Samsung': 'https://www.samsung.com/ar/monitors/',
  'LG': 'https://www.lg.com/ar/monitores/',
  'AOC': 'https://www.aoc.com/en/gaming-monitors/',
  'BenQ': 'https://www.benq.com/en-us/monitor/',
  'ViewSonic': 'https://www.viewsonic.com/latam/products/monitors/',
  
  'TP-Link': 'https://www.tp-link.com/ar/home-networking/',
  'D-Link': 'https://www.dlink.com/en/products/',
  'Netgear': 'https://www.netgear.com/home/wifi/',
  'Asus': 'https://www.asus.com/networking-iot-servers/',
};

function generateManufacturerUrl(brand) {
  const baseUrl = brandUrls[brand];
  if (!baseUrl) {
    console.warn(`⚠️  No hay URL base para la marca: ${brand}`);
    return null;
  }
  
  return baseUrl;
}

function processCategory(categoryFile) {
  const filePath = path.join(__dirname, '../src/data/categories', categoryFile);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  console.log(`\n📁 Procesando: ${categoryFile}`);
  
  const productRegex = /{\s*id:\s*\d+,\s*name:\s*"([^"]+)",\s*brand:\s*"([^"]+)",\s*model:\s*"([^"]+)",\s*category:\s*"([^"]+)",/g;
  
  let match;
  let updatedCount = 0;
  
  while ((match = productRegex.exec(content)) !== null) {
    const [fullMatch, name, brand, model, category] = match;
    const startIndex = match.index;
    
    const nextLines = content.substring(startIndex, startIndex + 500);
    if (nextLines.includes('manufacturerUrl:')) {
      continue;
    }
    
    if (name.toLowerCase().includes('usado') || name.toLowerCase().includes('usad@')) {
      console.log(`  ⏭️  Saltando producto usado: ${name}`);
      continue;
    }
    
    const url = generateManufacturerUrl(brand, model, category);
    if (!url) continue;
    
    const categoryLineEnd = content.indexOf(',', startIndex + fullMatch.length);
    if (categoryLineEnd === -1) continue;
    
    const before = content.substring(0, categoryLineEnd + 1);
    const after = content.substring(categoryLineEnd + 1);
    
    content = before + `\n    manufacturerUrl: "${url}",` + after;
    updatedCount++;
    
    console.log(`  ✅ Agregado URL para: ${name}`);
  }
  
  if (updatedCount > 0) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`✨ ${updatedCount} productos actualizados en ${categoryFile}`);
  } else {
    console.log(`ℹ️  No se encontraron productos para actualizar en ${categoryFile}`);
  }
}

const categoriesDir = path.join(__dirname, '../src/data/categories');
const categoryFiles = fs.readdirSync(categoriesDir).filter(f => f.endsWith('.js'));

console.log('🚀 Iniciando proceso de agregar URLs del fabricante...\n');

categoryFiles.forEach(processCategory);

console.log('\n✅ Proceso completado!');
