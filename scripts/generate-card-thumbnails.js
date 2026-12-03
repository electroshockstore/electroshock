import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Genera una variante liviana de la primera imagen de cada producto para las
// tarjetas del catalogo. Las tarjetas se renderizan a ~250-300 px, asi que
// servir el original de 1200 px cuesta ~5x mas bytes de los necesarios.
// Las variantes se consumen por convencion (`<nombre>_card.webp`); si falta
// alguna, el componente cae al original.

const CATEGORIES_DIR = path.join(process.cwd(), 'src', 'data', 'categories');
const PUBLIC_DIR = path.join(process.cwd(), 'public');
const CARD_WIDTH = 640;
const CARD_QUALITY = 80;

const categoryFiles = fs
  .readdirSync(CATEGORIES_DIR)
  .filter((file) => file.endsWith('.json'));

const seen = new Set();
let created = 0;
let skipped = 0;
let missing = 0;
let bytesIn = 0;
let bytesOut = 0;

for (const file of categoryFiles) {
  const { products = [] } = JSON.parse(
    fs.readFileSync(path.join(CATEGORIES_DIR, file), 'utf8')
  );

  for (const product of products) {
    const firstImage = Array.isArray(product.images) ? product.images[0] : null;
    if (typeof firstImage !== 'string' || !firstImage.startsWith('/images/')) continue;
    if (!/\.webp$/i.test(firstImage)) continue;

    const sourcePath = path.join(PUBLIC_DIR, firstImage);
    if (seen.has(sourcePath)) continue;
    seen.add(sourcePath);

    if (!fs.existsSync(sourcePath)) {
      missing += 1;
      console.warn(`  falta ${firstImage}`);
      continue;
    }

    const targetPath = sourcePath.replace(/\.webp$/i, '_card.webp');
    if (fs.existsSync(targetPath)) {
      skipped += 1;
      continue;
    }

    const input = fs.readFileSync(sourcePath);
    const output = await sharp(input)
      .resize({ width: CARD_WIDTH, withoutEnlargement: true })
      .webp({ quality: CARD_QUALITY, effort: 5 })
      .toBuffer();

    fs.writeFileSync(targetPath, output);
    created += 1;
    bytesIn += input.length;
    bytesOut += output.length;
  }
}

console.log(`tarjetas generadas: ${created} (omitidas: ${skipped}, faltantes: ${missing})`);
if (created > 0) {
  console.log(
    `peso: ${(bytesIn / 1024 / 1024).toFixed(1)} MB -> ${(bytesOut / 1024 / 1024).toFixed(1)} MB`
  );
}
