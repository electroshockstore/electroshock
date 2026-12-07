import { generateSKU, getSlugFromCategory } from '../utils/slugify.js';

export { getSlugFromCategory };

export const categoryPath = (category) =>
  `/categoria/${getSlugFromCategory(category)}`;

export const productPath = (product) => {
  const slug = getSlugFromCategory(product.category);
  const sku = generateSKU(product.name, product.brand);
  return `/categoria/${slug}/${sku}`;
};

export const absoluteUrl = (path, siteUrl) => {
  const base = siteUrl || 'https://www.electroshock.com.ar';
  if (!path || path === '/') return `${base}/`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};
