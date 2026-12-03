import fs from 'node:fs';
import path from 'node:path';

// Detecta imagenes de public/ sin referencias, con dos verificaciones:
//  1. el nombre no aparece en ningun archivo de texto del repo (incluye %20);
//  2. el nombre no aparece en el build compilado de dist/ (prueba empirica de
//     que la app no lo resuelve hoy).
// Si aparece en cualquiera de las dos, se conserva.

const IMAGE_ROOT = 'public';
const IMAGE_EXT = /\.(webp|png|jpe?g|gif|svg|avif)$/i;
const EXCLUDE_DIRS = new Set(['node_modules', 'dist', '.git', '.gh-pages-deploy', '.playwright-mcp']);
const TEXT_EXT = /\.(js|jsx|ts|tsx|mjs|cjs|json|css|scss|html|htm|md|txt|webmanifest|yml|yaml)$/i;

const textChunks = [];
function walkText(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) continue;
      walkText(path.join(dir, entry.name));
      continue;
    }
    if (TEXT_EXT.test(entry.name)) textChunks.push(fs.readFileSync(path.join(dir, entry.name), 'utf8'));
  }
}
walkText('.');
const corpus = textChunks.join('\n').toLowerCase();

// Build compilado: refleja exactamente lo que la app resuelve hoy.
const distChunks = [];
if (fs.existsSync('dist')) {
  const walkDist = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkDist(full);
      else if (/\.(js|css|html|json|webmanifest)$/i.test(entry.name)) distChunks.push(fs.readFileSync(full, 'utf8'));
    }
  };
  walkDist('dist');
}
const distCorpus = distChunks.join('\n').toLowerCase();

const images = [];
function walkImages(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkImages(full);
    else if (IMAGE_EXT.test(entry.name)) images.push({ full, name: entry.name, size: fs.statSync(full).size });
  }
}
walkImages(IMAGE_ROOT);

const baseName = (name) => name.replace(/(_card|_thumb)(\.[a-z]+)$/i, '$2');
const variantsOf = (name) => [name, baseName(name), encodeURI(name), encodeURI(baseName(name))].map((v) => v.toLowerCase());

const referenced = [];
const orphans = [];
const rescuedByDist = [];

for (const image of images) {
  const candidates = variantsOf(image.name);
  if (candidates.some((candidate) => corpus.includes(candidate))) {
    referenced.push(image);
    continue;
  }
  if (distCorpus.includes(candidates[0])) {
    rescuedByDist.push(image);
    continue;
  }
  orphans.push(image);
}

const sum = (list) => list.reduce((total, item) => total + item.size, 0);
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2);

console.log(`imagenes: ${images.length}`);
console.log(`  referenciadas: ${referenced.length}`);
console.log(`  rescatadas por dist (usadas en runtime pero no en texto): ${rescuedByDist.length}`);
console.log(`  huerfanas: ${orphans.length}  (${mb(sum(orphans))} MB)`);
for (const item of rescuedByDist) console.log(`    RESCATE ${item.full}`);

const isHeroOrDesign = (full) =>
  /images[\\/](hero|category_grid|category_filter)[\\/]/i.test(full) ||
  /images[\\/][^\\/]+\.(png|jpg|jpeg|webp)$/i.test(full);

const design = orphans.filter((orphan) => isHeroOrDesign(orphan.full));
const product = orphans.filter((orphan) => !isHeroOrDesign(orphan.full));

console.log(`\n  -> assets de diseno/huerfanos en raiz de images: ${design.length} (${mb(sum(design))} MB)`);
for (const item of [...design].sort((a, b) => b.size - a.size).slice(0, 12)) {
  console.log(`     ${(item.size / 1024).toFixed(0).padStart(5)} kB  ${item.full}`);
}
console.log(`  -> fotos de producto: ${product.length} (${mb(sum(product))} MB)`);

fs.writeFileSync(
  'C:/Users/main_root/AppData/Local/Temp/opencode/orphans.txt',
  orphans.map((orphan) => orphan.full.replace(/\\/g, '/')).join('\n')
);
console.log(`\nlista de borrado -> C:/Users/main_root/AppData/Local/Temp/opencode/orphans.txt`);
