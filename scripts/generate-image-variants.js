import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Genera variantes livianas de las imagenes de producto.
//
// - `_card.webp` (640 px): tarjetas del catalogo, que renderizan a ~250-300 px.
// - `_thumb.webp` (160 px): miniaturas de la galeria de detalle, que renderizan
//   a ~72 px. Sin esto, abrir un producto con 10 fotos descarga las 10 completas
//   solo para mostrar las miniaturas.
//
// Los componentes intentan la variante y caen al original si falta, asi que un
// producto nuevo sin correr este script sigue funcionando.

const CATEGORIES_DIR = path.join(process.cwd(), 'src', 'data', 'categories');
const PUBLIC_DIR = path.join(process.cwd(), 'public');

const CARD = { width: 640, quality: 80 };
const THUMB = { width: 160, quality: 80 };
const FORCE = process.argv.includes('--force');

const cardTargets = new Set();
const thumbTargets = new Set();

const files = fs.readdirSync(CATEGORIES_DIR).filter((f) => f.endsWith('.json'));

for (const file of files) {
  const { products = [] } = JSON.parse(
    fs.readFileSync(path.join(CATEGORIES_DIR, file), 'utf8')
  );

  for (const product of products) {
    const images = Array.isArray(product.images) ? product.images : [];
    images.forEach((reference, index) => {
      if (typeof reference !== 'string' || !reference.startsWith('/images/')) return;
      if (!/\.webp$/i.test(reference)) return;
      thumbTargets.add(reference);
      if (index === 0) cardTargets.add(reference);
    });
  }
}

const stats = { created: 0, skipped: 0, missing: 0, bytesIn: 0, bytesOut: 0 };

async function writeVariant(reference, suffix, { width, quality }) {
  const sourcePath = path.join(PUBLIC_DIR, reference);
  if (!fs.existsSync(sourcePath)) {
    stats.missing += 1;
    console.warn(`  falta ${reference}`);
    return;
  }

  const targetPath = sourcePath.replace(/\.webp$/i, `${suffix}.webp`);
  if (!FORCE && fs.existsSync(targetPath)) {
    stats.skipped += 1;
    return;
  }

  const input = fs.readFileSync(sourcePath);
  const output = await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toBuffer();

  fs.writeFileSync(targetPath, output);
  stats.created += 1;
  stats.bytesIn += input.length;
  stats.bytesOut += output.length;
}

for (const reference of cardTargets) await writeVariant(reference, '_card', CARD);
for (const reference of thumbTargets) await writeVariant(reference, '_thumb', THUMB);

console.log(
  `variantes: ${stats.created} creadas, ${stats.skipped} omitidas, ${stats.missing} faltantes`
);
if (stats.created > 0) {
  console.log(
    `peso generado: ${(stats.bytesIn / 1024 / 1024).toFixed(1)} MB -> ${(
      stats.bytesOut / 1024 / 1024
    ).toFixed(1)} MB`
  );
}
