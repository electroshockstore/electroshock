import { generateSKU } from '../utils/slugify.js';
import {
  AREA_CITY,
  AREA_REGION,
  DEFAULT_IMAGE,
  INSTAGRAM_URL,
  SITE_NAME,
  SITE_URL,
  TELEPHONE,
  WHATSAPP_URL,
} from './site.js';
import { productPath } from './paths.js';

export const buildOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  description:
    'Catálogo de componentes de PC, periféricos y tecnología en Florencio Varela, Zona Sur. Venta online con retiro coordinado en puntos seguros, sin local físico ni envíos.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${DEFAULT_IMAGE}`,
  image: `${SITE_URL}${DEFAULT_IMAGE}`,
  telephone: TELEPHONE,
  areaServed: {
    '@type': 'City',
    name: AREA_CITY,
    address: {
      '@type': 'PostalAddress',
      addressLocality: AREA_CITY,
      addressRegion: AREA_REGION,
      addressCountry: 'AR',
    },
  },
  sameAs: [INSTAGRAM_URL, WHATSAPP_URL],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: TELEPHONE,
    contactType: 'customer service',
    availableLanguage: 'Spanish',
  },
});

export const buildProductSchema = (product, url) => {
  if (!product) return null;

  const canonicalUrl = url || `${SITE_URL}${productPath(product)}`;
  const images = Array.isArray(product.images)
    ? product.images
        .filter(Boolean)
        .map((img) => (img.startsWith('http') ? img : `${SITE_URL}${img}`))
    : [];

  const price = Number(product.price);
  const offer = {
    '@type': 'Offer',
    url: canonicalUrl,
    priceCurrency: 'ARS',
    availability:
      Number(product.stock) > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    itemCondition: product.isUsed
      ? 'https://schema.org/UsedCondition'
      : 'https://schema.org/NewCondition',
    seller: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };

  if (Number.isFinite(price) && price > 0) {
    offer.price = price;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    url: canonicalUrl,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    description: product.description || `${product.name} - ${product.brand}`,
    sku: generateSKU(product.name, product.brand),
    offers: offer,
  };

  if (product.model) schema.model = product.model;
  if (product.category) schema.category = product.category;
  if (images.length > 0) schema.image = images;

  return schema;
};

export const buildBreadcrumbSchema = (items = []) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const buildWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: 'es-AR',
  publisher: { '@id': `${SITE_URL}/#organization` },
});
