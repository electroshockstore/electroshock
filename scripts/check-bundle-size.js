import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

/**
 * Budget de bundle: falla el build si un chunk o el total JS/CSS gzipado
 * supera el presupuesto. Correr despues de `vite build` (dist/ actualizado).
 * Ajustar los techos solo con medicion nueva, nunca para "QUE PASE".
 */
const MAX_CHUNK_GZ_KB = 64;
const MAX_JS_TOTAL_GZ_KB = 320;
const MAX_CSS_TOTAL_GZ_KB = 45;

const assetsDir = join(process.cwd(), 'dist', 'assets');

let files;
try {
  files = readdirSync(assetsDir);
} catch {
  console.error(' check-bundle-size: no existe dist/assets. Correr el build primero.');
  process.exit(1);
}

const toKb = (bytes) => Math.round((bytes / 1024) * 10) / 10;

let jsTotal = 0;
let cssTotal = 0;
const violations = [];
const rows = [];

for (const file of files) {
  const path = join(assetsDir, file);
  if (!statSync(path).isFile()) continue;
  const isJs = file.endsWith('.js');
  const isCss = file.endsWith('.css');
  if (!isJs && !isCss) continue;

  const gzKb = toKb(gzipSync(readFileSync(path)).length);
  rows.push({ file, gzKb });
  if (isJs) {
    jsTotal += gzKb;
    if (gzKb > MAX_CHUNK_GZ_KB) {
      violations.push(`${file}: ${gzKb} KB gz > max chunk ${MAX_CHUNK_GZ_KB} KB`);
    }
  } else {
    cssTotal += gzKb;
  }
}

rows.sort((a, b) => b.gzKb - a.gzKb);
console.log(' Bundle gzip (top 8):');
for (const row of rows.slice(0, 8)) console.log(`   ${row.gzKb} KB  ${row.file}`);
console.log(` JS total: ${toKb(jsTotal * 1024)} KB gz (budget ${MAX_JS_TOTAL_GZ_KB} KB)`);
console.log(` CSS total: ${toKb(cssTotal * 1024)} KB gz (budget ${MAX_CSS_TOTAL_GZ_KB} KB)`);

if (jsTotal > MAX_JS_TOTAL_GZ_KB) {
  violations.push(`JS total ${toKb(jsTotal * 1024)} KB gz > budget ${MAX_JS_TOTAL_GZ_KB} KB`);
}
if (cssTotal > MAX_CSS_TOTAL_GZ_KB) {
  violations.push(`CSS total ${toKb(cssTotal * 1024)} KB gz > budget ${MAX_CSS_TOTAL_GZ_KB} KB`);
}

if (violations.length > 0) {
  console.error(' Bundle budget EXCEDIDO:');
  for (const violation of violations) console.error(`   - ${violation}`);
  process.exit(1);
}

console.log(' Bundle dentro del presupuesto.');
