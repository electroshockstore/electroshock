import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { flashSaleConfig } from '../src/data/flashSaleConfig.js';
import { mayoristaConfig } from '../src/data/mayoristaConfig.js';

const categoriesDir = join(process.cwd(), 'src', 'data', 'categories');
const files = readdirSync(categoriesDir).filter((file) => file.endsWith('.json'));

const allProducts = files.flatMap(
  (file) => JSON.parse(readFileSync(join(categoriesDir, file), 'utf8')).products
);

const byId = new Map(allProducts.map((product) => [product.id, product]));

const featuredIds = [
  ...new Set([
    ...flashSaleConfig.products.map((product) => product.id),
    ...mayoristaConfig.products.map((product) => product.id),
  ]),
];

const missing = featuredIds.filter((id) => !byId.has(id));
if (missing.length > 0) {
  console.error(` IDs inexistentes en flash sale / mayorista: ${missing.join(', ')}`);
  process.exit(1);
}

const projectFeatured = (product) => ({
  id: product.id,
  name: product.name,
  brand: product.brand,
  model: product.model,
  category: product.category,
  subtitle: product.subtitle,
  price: product.price,
  stock: product.stock,
  images: Array.isArray(product.images) ? product.images : [],
});

const featured = featuredIds.map((id) => projectFeatured(byId.get(id)));

const searchIndex = allProducts.map((product) => ({
  id: product.id,
  name: product.name,
  brand: product.brand,
  model: product.model,
  sku: product.sku,
  category: product.category,
  price: product.price,
  images: Array.isArray(product.images) && product.images[0] ? [product.images[0]] : [],
}));

const outDir = join(process.cwd(), 'public', 'data');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'featured-products.json'), JSON.stringify(featured));
writeFileSync(join(outDir, 'search-index.json'), JSON.stringify(searchIndex));
const summary = {
  products: allProducts.length,
  brands: new Set(allProducts.map((product) => product.brand?.trim().toLowerCase()).filter(Boolean)).size,
};
writeFileSync(join(outDir, 'catalog-summary.json'), JSON.stringify(summary));

console.log(` featured-products: ${featured.length} · search-index: ${searchIndex.length}`);
