import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { validateProducts } from '../src/utils/validators/productValidator.js';

const categoriesDir = join(process.cwd(), 'src', 'data', 'categories');
const files = readdirSync(categoriesDir).filter((file) => file.endsWith('.json'));

const ids = new Map();
const skus = new Map();
let total = 0;

for (const file of files) {
  const products = JSON.parse(readFileSync(join(categoriesDir, file), 'utf8')).products;

  validateProducts(products);
  total += products.length;

  for (const product of products) {
    if (ids.has(product.id)) {
      throw new Error(`ID duplicado ${product.id} en ${file} y ${ids.get(product.id)}`);
    }
    ids.set(product.id, file);

    if (product.sku) {
      if (skus.has(product.sku)) {
        throw new Error(`SKU duplicado ${product.sku} en ${file} y ${skus.get(product.sku)}`);
      }
      skus.set(product.sku, file);
    }
  }
}

console.log(`✅ Catálogo válido: ${files.length} categorías, ${total} productos`);
