import { generateSKU, getSlugFromCategory } from './slugify';
import { DELIVERY_NOTE, SITE_URL } from '../seo/site';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildProductSchema,
} from '../seo/schema';

export { SITE_URL } from '../seo/site';

export const updateMetaTags = ({
  title,
  description,
  keywords,
  image,
  imageAlt,
  url,
  type = 'website',
  robots,
  twitterCard,
}) => {
  if (title) {
    document.title = title;
    updateMetaTag('og:title', title);
    updateMetaTag('twitter:title', title);
  }

  if (description) {
    updateMetaTag('description', description);
    updateMetaTag('og:description', description);
    updateMetaTag('twitter:description', description);
  }

  if (keywords) {
    updateMetaTag('keywords', keywords);
  }

  if (image) {
    const fullImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;
    updateMetaTag('og:image', fullImageUrl);
    updateMetaTag('twitter:image', fullImageUrl);
    if (imageAlt) {
      updateMetaTag('og:image:alt', imageAlt);
      updateMetaTag('twitter:image:alt', imageAlt);
    }
  }

  if (url) {
    const fullUrl = url.startsWith('http') ? url : `${SITE_URL}${url}`;
    updateMetaTag('og:url', fullUrl);
    updateMetaTag('twitter:url', fullUrl);
    updateLinkTag('canonical', fullUrl);
  }

  updateMetaTag('og:type', type === 'product' ? 'website' : type);

  if (twitterCard) {
    updateMetaTag('twitter:card', twitterCard);
  } else if (type === 'product') {
    updateMetaTag('twitter:card', 'summary_large_image');
  }

  if (robots) {
    updateMetaTag('robots', robots);
  }
};

const updateMetaTag = (name, content) => {
  if (name.startsWith('twitter:')) {
    const legacy = document.querySelector(`meta[property="${name}"]`);
    if (legacy) legacy.remove();
  }
  const attribute = name.startsWith('og:') ? 'property' : 'name';

  let element = document.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

const updateLinkTag = (rel, href) => {
  let element = document.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
};

export const generateProductSchema = (product, canonicalUrl) =>
  buildProductSchema(product, canonicalUrl);

export const generateOrganizationSchema = () => buildOrganizationSchema();

export const generateBreadcrumbSchema = (items) => buildBreadcrumbSchema(items);

export const insertStructuredData = (schema, id = 'structured-data') => {
  let script = document.getElementById(id);

  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(schema);
};

export const generateProductKeywords = (product) => {
  const keywords = [
    product.name,
    product.brand,
    product.model,
    product.category,
    'ElectroShock',
    'componentes pc',
    'hardware',
    'tecnología',
    'Florencio Varela',
    'Zona Sur',
    'Buenos Aires',
  ];

  if (product.specifications) {
    const specs = product.specifications;
    if (specs.socket) keywords.push(specs.socket);
    if (specs.memoriaRAM) keywords.push(specs.memoriaRAM);
    if (specs.nucleos) keywords.push(`${specs.nucleos} núcleos`);
  }

  return keywords.filter(Boolean).join(', ');
};

export const generateProductDescription = (product = {}) => {
  const baseDesc = product.description || [product.name, product.brand].filter(Boolean).join(' - ');
  const priceValue = product.price == null ? null : Number(product.price);
  const price = Number.isFinite(priceValue) ? `$${priceValue.toLocaleString('es-AR')}` : 'Consultar';
  const stock = product.stock > 0 ? 'Disponible' : 'Sin stock';

  return `${baseDesc}. Precio: ${price}. ${stock} en ElectroShock. ${DELIVERY_NOTE}`;
};

export { generateSKU, getSlugFromCategory };
