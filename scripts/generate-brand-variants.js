import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const heroSource = 'public/herologo.webp';
const logoSource = 'public/logotipo_tiny.webp';
const heroDir = 'public/images/hero';
const brandDir = 'public/images/brand';

fs.mkdirSync(heroDir, { recursive: true });
fs.mkdirSync(brandDir, { recursive: true });

const hero = sharp(heroSource);
for (const width of [640, 960, 1264]) {
  const base = path.join(heroDir, `herologo-${width}`);
  await hero.clone().resize({ width }).webp({ quality: 72 }).toFile(`${base}.webp`);
  await hero.clone().resize({ width }).avif({ quality: 55 }).toFile(`${base}.avif`);
}

const logo = sharp(logoSource);
for (const width of [160, 320, 581]) {
  await logo.clone().resize({ width }).webp({ quality: 78 }).toFile(
    path.join(brandDir, `logotipo-${width}.webp`)
  );
}

console.log('✅ Variantes de marca generadas');
