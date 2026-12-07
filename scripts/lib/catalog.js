import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '../..');
export const CATEGORIES_DIR = path.join(ROOT, 'src', 'data', 'categories');

export const CATEGORY_FILES = [
  ['Procesadores', 'procesadores.json'],
  ['Motherboards', 'motherboards.json'],
  ['Memorias RAM', 'memorias.json'],
  ['Almacenamiento', 'almacenamiento.json'],
  ['Fuentes', 'fuentes.json'],
  ['Refrigeración', 'refrigeracion.json'],
  ['Teclados', 'teclados.json'],
  ['Mouse', 'mouse.json'],
  ['Auriculares', 'auriculares.json'],
  ['Joystick', 'joystick.json'],
  ['Conectividad', 'conectividad.json'],
  ['Monitores', 'monitores.json'],
  ['Portátiles', 'portatiles.json'],
  ['Placas de Video', 'placas_video.json'],
];

const readProducts = (file) => {
  const filePath = path.join(CATEGORIES_DIR, file);
  if (!fs.existsSync(filePath)) return [];
  const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const products = parsed?.products || parsed || [];
  return Array.isArray(products) ? products : [];
};

export const readCategories = () =>
  CATEGORY_FILES.map(([name, file]) => ({
    name,
    file,
    products: readProducts(file),
  }));

export const readAllProducts = () =>
  readCategories().flatMap((category) =>
    category.products.map((product) => ({ ...product, file: category.file }))
  );
