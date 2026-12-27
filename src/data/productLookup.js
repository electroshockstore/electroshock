import { fetchWithCache } from '../utils/api/fetchWithRetry';
import { generateSKU, getCategoryFromSlug } from '../utils/slugify';
import { loadCategoryProducts, peekCategoryProducts } from './catalogRepository';

const SEARCH_INDEX_URL = '/data/search-index.json';

const routeCache = new Map();

export const getProductRouteKey = ({ id, productSku, categorySlug, stateProductId } = {}) =>
  [id ?? '', productSku ?? '', categorySlug ?? '', stateProductId ?? ''].join('|');

const findByCategory = (category, productSku, stateProductId) => {
  if (!category || !productSku) return null;
  const products = peekCategoryProducts(category);
  if (!products) return null;

  if (stateProductId != null) {
    const byId = products.find((product) => product.id === stateProductId);
    if (byId) return byId;
  }

  return products.find((product) => generateSKU(product.name, product.brand) === productSku) ?? null;
};

const resolveFromCategory = async (category, productSku, stateProductId) => {
  if (!category || !productSku) return null;
  const products = await loadCategoryProducts(category);
  if (stateProductId != null) {
    const byId = products.find((product) => product.id === stateProductId);
    if (byId) return byId;
  }
  return products.find((product) => generateSKU(product.name, product.brand) === productSku) ?? null;
};

const resolveById = async (rawId) => {
  const parsed = parseInt(rawId, 10);
  if (Number.isNaN(parsed)) return null;

  const index = await fetchWithCache(SEARCH_INDEX_URL, {}, { ttl: 5 * 60 * 1000 });
  const entry = Array.isArray(index) ? index.find((item) => item.id === parsed) : null;
  if (!entry?.category) return null;

  const products = await loadCategoryProducts(entry.category);
  return products.find((product) => product.id === parsed) ?? null;
};

/**
 * Resolves a product route from the preloaded/lazy repository cache and memoizes
 * it for synchronous first paint. Shared by route boot and ProductDetailPage.
 */
export const resolveRouteProduct = async (params = {}) => {
  const { id, productSku, categorySlug, stateProductId } = params;
  const key = getProductRouteKey(params);

  let product = null;

  if (id) {
    product = await resolveById(id);
  }

  if (!product && productSku) {
    const category = categorySlug ? getCategoryFromSlug(categorySlug) : null;
    product = await resolveFromCategory(category, productSku, stateProductId);
  }

  if (product) routeCache.set(key, product);
  return product;
};

export const peekRouteProduct = (params = {}) => {
  const key = getProductRouteKey(params);
  if (routeCache.has(key)) return routeCache.get(key);

  const { productSku, categorySlug, stateProductId } = params;
  if (!productSku || !categorySlug) return null;

  const category = getCategoryFromSlug(categorySlug);
  const product = findByCategory(category, productSku, stateProductId);
  if (product) routeCache.set(key, product);
  return product ?? null;
};

export const clearProductRouteCache = () => routeCache.clear();
