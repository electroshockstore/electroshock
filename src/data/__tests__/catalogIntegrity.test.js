import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateProducts } from '../../utils/validators/productValidator';
import { flashSaleConfig } from '../flashSaleConfig';
import { mayoristaConfig } from '../mayoristaConfig';

const categoriesDir = fileURLToPath(new URL('../categories', import.meta.url));
const categoryFiles = readdirSync(categoriesDir).filter((file) => file.endsWith('.json'));

const categories = categoryFiles.map((file) => ({
  file,
  products: JSON.parse(readFileSync(join(categoriesDir, file), 'utf8')).products,
}));

const allProducts = categories.flatMap((category) => category.products);
const countBy = (values) =>
  values.reduce((acc, value) => {
    acc.set(value, (acc.get(value) || 0) + 1);
    return acc;
  }, new Map());
const duplicates = (counts) => [...counts].filter(([, count]) => count > 1).map(([value]) => value);

describe('catalog integrity', () => {
  it('has the 14 category files', () => {
    expect(categoryFiles.length).toBe(14);
  });

  it('validates every product of every category', () => {
    for (const category of categories) {
      expect(() => validateProducts(category.products), category.file).not.toThrow();
    }
  });

  it('has unique product ids', () => {
    const ids = countBy(allProducts.map((product) => product.id));

    expect(duplicates(ids)).toEqual([]);
  });

  it('has unique SKUs among the products that define one', () => {
    const skus = countBy(
      allProducts
        .map((product) => product.sku)
        .filter((sku) => typeof sku === 'string' && sku.trim() !== '')
    );

    expect(duplicates(skus)).toEqual([]);
  });

  it('references real products from flash sale and mayorista configs', () => {
    const ids = new Set(allProducts.map((product) => product.id));

    for (const { id } of flashSaleConfig.products) {
      expect(ids.has(id), `flash sale id ${id}`).toBe(true);
    }

    for (const { id } of mayoristaConfig.products) {
      expect(ids.has(id), `mayorista id ${id}`).toBe(true);
    }
  });
});
