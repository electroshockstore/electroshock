import { CATALOG_CATEGORIES } from '../constants/catalogCategories';
import { extendProductsWithCompatibility } from './compatibility/index.js';

/**
 * Carga perezosa por categoria: cada JSON de categoria es un chunk propio
 * (import.meta.glob) que se paga solo si la ruta lo necesita, en vez del
 * chunk completo de datos. Los resultados se cachean por categoria.
 */
const FILE_BY_CATEGORY = {
  Procesadores: 'procesadores',
  Motherboards: 'motherboards',
  'Memorias RAM': 'memorias',
  Almacenamiento: 'almacenamiento',
  Fuentes: 'fuentes',
  Refrigeración: 'refrigeracion',
  Teclados: 'teclados',
  Mouse: 'mouse',
  Auriculares: 'auriculares',
  Joystick: 'joystick',
  Conectividad: 'conectividad',
  Monitores: 'monitores',
  Portátiles: 'portatiles',
  'Placas de Video': 'placas_video',
};

const categoryModules = import.meta.glob('./categories/*.json');

const loaderByCategory = new Map(
  Object.entries(FILE_BY_CATEGORY).map(([category, file]) => {
    const key = Object.keys(categoryModules).find((path) => path.endsWith(`/${file}.json`));
    return [category, key ? categoryModules[key] : null];
  })
);

const cache = new Map();

export const loadCategoryProducts = (category) => {
  if (!cache.has(category)) {
    const loader = loaderByCategory.get(category);
    const promise = loader
      ? loader().then((mod) =>
          extendProductsWithCompatibility(mod.default?.products ?? mod.products ?? [])
        )
      : Promise.resolve([]);
    cache.set(category, promise);
  }
  return cache.get(category);
};

export const loadAllProducts = () =>
  Promise.all(CATALOG_CATEGORIES.map((category) => loadCategoryProducts(category))).then(
    (groups) => groups.flat()
  );

/** Solo para tests: descarta el cache de categorias cargadas. */
export const clearCatalogCache = () => cache.clear();
