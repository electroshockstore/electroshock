import { describe, it, expect, beforeEach } from 'vitest';
import {
  clearCatalogCache,
  loadCategoryProducts,
  peekCategoryProducts,
} from '../catalogRepository';
import {
  clearProductRouteCache,
  peekRouteProduct,
  resolveRouteProduct,
} from '../productLookup';
import { generateSKU, getSlugFromCategory } from '../../utils/slugify';

describe('first-paint data cache', () => {
  beforeEach(() => {
    clearCatalogCache();
    clearProductRouteCache();
  });

  it('exposes resolved category products synchronously after loading', async () => {
    expect(peekCategoryProducts('Teclados')).toBeNull();
    const products = await loadCategoryProducts('Teclados');
    expect(peekCategoryProducts('Teclados')).toBe(products);
  });

  it('lets ProductDetail resolve the route synchronously after boot resolution', async () => {
    const products = await loadCategoryProducts('Teclados');
    const product = products[0];
    const categorySlug = getSlugFromCategory(product.category);
    const productSku = generateSKU(product.name, product.brand);
    const params = { productSku, categorySlug };

    expect(peekRouteProduct(params)).toBe(product);

    const resolved = await resolveRouteProduct(params);
    expect(peekRouteProduct(params)).toBe(resolved);
  });
});
