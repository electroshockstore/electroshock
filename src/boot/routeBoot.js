import { loadAllProducts, loadCategoryProducts } from '../data/catalogRepository';
import { loadFeaturedProducts } from '../data/featuredProducts';
import { resolveRouteProduct } from '../data/productLookup';
import { getCategoryFromSlug } from '../utils/slugify';

const BOOT_TIMEOUT_MS = 2000;

const preloadModule = (importer) =>
  importer().catch(() => {});

const preloadHomeExperience = () => {
  const isDesktop =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(min-width: 1024px)').matches;

  if (isDesktop) return preloadModule(() => import('../components/Home/DesktopLanding'));

  // Mobile home renders the below-fold sections directly after the hero:
  // preload both chunks so the first paint never leaves an empty gap.
  return Promise.all([
    preloadModule(() => import('../components/Home/MobileHomeExperience')),
    preloadModule(() => import('../components/Home/MobileHomeBelowFold')),
  ]);
};

const stateProductIdOf = () =>
  typeof window !== 'undefined' ? window.history?.state?.usr?.productId : undefined;

/**
 * Collects the critical code/data needed by the initial route so the first
 * React render already has the real screen (no skeleton -> content swap).
 */
export const initialRouteTasks = (pathname = '') => {
  const segments = String(pathname)
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    });

  if (segments.length === 0) {
    return [preloadHomeExperience(), loadFeaturedProducts().catch(() => {})];
  }

  const [first, second, third] = segments;

  if (first === 'categoria' && second) {
    const category = getCategoryFromSlug(second);

    if (third) {
      return [
        preloadModule(() => import('../pages/ProductDetailPage')),
        resolveRouteProduct({
          productSku: third,
          categorySlug: second,
          stateProductId: stateProductIdOf(),
        }).catch(() => {}),
      ];
    }

    return [
      preloadModule(() => import('../pages/Catalog')),
      category ? loadCategoryProducts(category).catch(() => {}) : Promise.resolve(),
    ];
  }

  if (first === 'buscar') {
    return [
      preloadModule(() => import('../pages/Catalog')),
      loadAllProducts().catch(() => {}),
    ];
  }

  if (first === 'producto' && second) {
    return [
      preloadModule(() => import('../pages/ProductDetailPage')),
      resolveRouteProduct({ id: second }).catch(() => {}),
    ];
  }

  if (first === 'puntos-de-retiro') {
    return [preloadModule(() => import('../pages/PuntosRetiro'))];
  }

  if (first === 'condiciones-de-venta') {
    return [preloadModule(() => import('../pages/CondicionesVenta'))];
  }

  if (first === 'armatupc' || first === 'pc-builder') {
    return [preloadModule(() => import('../pages/PCBuilder'))];
  }

  return [];
};

export const bootInitialRoute = () => {
  if (typeof window === 'undefined') return Promise.resolve();

  const tasks = initialRouteTasks(window.location.pathname);
  if (!tasks.length) return Promise.resolve();

  const timeout = new Promise((resolve) => {
    setTimeout(resolve, BOOT_TIMEOUT_MS);
  });

  return Promise.race([Promise.allSettled(tasks), timeout]).catch(() => {});
};
