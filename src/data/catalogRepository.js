import { CATALOG_CATEGORIES } from '../constants/catalogCategories';
import { CATEGORY_FILES } from './categoryFiles';
import { extendProductsWithCompatibility } from './compatibility/index.js';

/**
 * Carga perezosa por categoria: cada JSON de categoria es un chunk propio
 * (import.meta.glob) que se paga solo si la ruta lo necesita, en vez del
 * chunk completo de datos. Los resultados se cachean por categoria.
 */
const categoryModules = import.meta.glob('./categories/*.json');

const loaderByCategory = new Map(
  Object.entries(CATEGORY_FILES).map(([category, file]) => {
    const key = Object.keys(categoryModules).find((path) => path.endsWith(`/${file}.json`));
    return [category, key ? categoryModules[key] : null];
  })
);

const pendingCache = new Map();
const resolvedCache = new Map();
let resolvedAll = null;

export const loadCategoryProducts = (category) => {
  if (!pendingCache.has(category)) {
    const loader = loaderByCategory.get(category);
    const promise = (loader
      ? loader().then((mod) =>
          extendProductsWithCompatibility(mod.default?.products ?? mod.products ?? [])
        )
      : Promise.resolve([])
    ).then((products) => {
      resolvedCache.set(category, products);
      return products;
    }).catch((error) => {
      // A failed dynamic import must not poison subsequent navigation.
      pendingCache.delete(category);
      throw error;
    });
    pendingCache.set(category, promise);
  }
  return pendingCache.get(category);
};

export const loadAllProducts = () =>
  Promise.all(CATALOG_CATEGORIES.map((category) => loadCategoryProducts(category))).then(
    (groups) => {
      resolvedAll = groups.flat();
      return resolvedAll;
    }
  );

/** Synchronous read for first-paint boot/preloaded cache. */
export const peekCategoryProducts = (category) => resolvedCache.get(category) ?? null;

/** Synchronous read for first-paint boot/preloaded cache. */
export const peekAllProducts = () => resolvedAll;

/** Solo para tests: descarta el cache de categorias cargadas. */
export const clearCatalogCache = () => {
  pendingCache.clear();
  resolvedCache.clear();
  resolvedAll = null;
};
