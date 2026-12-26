import { describe, it, expect, beforeEach } from 'vitest';
import {
  loadCategoryProducts,
  loadAllProducts,
  clearCatalogCache,
} from '../catalogRepository';

describe('catalogRepository', () => {
  beforeEach(() => clearCatalogCache());

  it('loads a single category with compatibility extended', async () => {
    const products = await loadCategoryProducts('Fuentes');
    expect(products.length).toBeGreaterThan(0);
    expect(products.every((p) => p.category === 'Fuentes')).toBe(true);
    expect(products[0]).toHaveProperty('compatibility');
  });

  it('returns [] for an unknown category', async () => {
    await expect(loadCategoryProducts('NoExiste')).resolves.toEqual([]);
  });

  it('loadAllProducts returns every category without duplicates by id+category', async () => {
    const all = await loadAllProducts();
    expect(all.length).toBeGreaterThan(100);
    const keys = all.map((p) => `${p.id}|${p.category}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
