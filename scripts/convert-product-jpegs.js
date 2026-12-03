import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Convierte a WebP las imagenes de producto que quedaron en JPEG y reescribe
// las rutas en los JSON por reemplazo de texto (no re-serializa el JSON, para
// no reformatear archivos completos ni perder el diff).

const CATEGORIES_DIR = path.join(process.cwd(), 'src', 'data', 'categories');
const PUBLIC_DIR = path.join(process.cwd(), 'public');
const QUALITY = 82;

const files = fs.readdirSync(CATEGORIES_DIR).filter((f) => f.endsWith('.json'));
let converted = 0;
let bytesIn = 0;
let bytesOut = 0;

for (const file of files) {
  const fullPath = path.join(CATEGORIES_DIR, file);
  let text = fs.readFileSync(fullPath, 'utf8');
  const matches = [...text.matchAll(/\/images\/[^"']+?\.(?:jpe?g)/g)].map((m) => m[0]);
  const unique = [...new Set(matches)];

  for (const reference of unique) {
    const sourcePath = path.join(PUBLIC_DIR, reference);
    const targetReference = reference.replace(/\.(jpe?g)$/i, '.webp');
    const targetPath = path.join(PUBLIC_DIR, targetReference);

    if (!fs.existsSync(sourcePath)) {
      console.warn(`  falta ${reference}`);
      continue;
    }

    if (!fs.existsSync(targetPath)) {
      const input = fs.readFileSync(sourcePath);
      const output = await sharp(input)
        .webp({ quality: QUALITY, effort: 6 })
        .toBuffer();
      fs.writeFileSync(targetPath, output);
      converted += 1;
      bytesIn += input.length;
      bytesOut += output.length;
    }

    text = text.split(reference).join(targetReference);
    console.log(`  ${reference} -> ${targetReference}`);
  }

  fs.writeFileSync(fullPath, text);
}

console.log(
  `convertidas: ${converted}  ${(bytesIn / 1024).toFixed(0)} kB -> ${(bytesOut / 1024).toFixed(0)} kB`
);
