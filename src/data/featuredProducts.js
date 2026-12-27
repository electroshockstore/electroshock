import { fetchWithCache } from '../utils/api/fetchWithRetry';

export const FEATURED_URL = '/data/featured-products.json';
export const FEATURED_TTL = 5 * 60 * 1000;

let featuredSnapshot = null;

export const loadFeaturedProducts = () =>
  fetchWithCache(FEATURED_URL, {}, { ttl: FEATURED_TTL }).then((data) => {
    featuredSnapshot = Array.isArray(data) ? data : [];
    return featuredSnapshot;
  });

/** Synchronous read for first-paint boot/preloaded cache. */
export const peekFeaturedProducts = () => featuredSnapshot;

export const resetFeaturedProductsCache = () => {
  featuredSnapshot = null;
};
