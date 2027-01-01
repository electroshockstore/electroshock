import {
  BUILDER_PATH,
  BUILDER_TITLE,
  CONDITIONS_DESCRIPTION,
  CONDITIONS_PATH,
  CONDITIONS_TITLE,
  DEFAULT_IMAGE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  PICKUP_DESCRIPTION,
  PICKUP_PATH,
  PICKUP_TITLE,
  SEARCH_PATH,
  SEARCH_TITLE,
  clampText,
  getCategoryIntro,
} from './site.js';
import { categoryPath, productPath } from './paths.js';

const formatPrice = (price) => {
  const value = Number(price);
  return Number.isFinite(value) && value > 0
    ? `$${value.toLocaleString('es-AR')}`
    : 'Consultar precio';
};

const stockLabel = (stock) =>
  Number(stock) > 0 ? 'Stock disponible' : 'Sin stock';

const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large';

export const homeMetadata = () => ({
  title: HOME_TITLE,
  description: clampText(HOME_DESCRIPTION),
  canonicalPath: '/',
  robots: DEFAULT_ROBOTS,
  image: DEFAULT_IMAGE,
  imageAlt: 'ElectroShock · Componentes de PC en Zona Sur',
  type: 'website',
  twitterCard: 'summary_large_image',
});

export const categoryMetadata = (category, productCount = 0) => {
  const intro = getCategoryIntro(category);
  const countText =
    productCount === 1 ? '1 producto' : `${productCount} productos`;
  const base = intro || `Catálogo de ${String(category).toLowerCase()} en ElectroShock.`;
  const withCount = `${base} ${countText} con precio y stock actualizados.`;
  const description =
    withCount.length <= 160
      ? withCount
      : base.length <= 160
        ? base
        : clampText(base);

  return {
    title: `${category} | ElectroShock Zona Sur`,
    description,
    canonicalPath: categoryPath(category),
    robots: DEFAULT_ROBOTS,
    image: DEFAULT_IMAGE,
    imageAlt: `${category} en ElectroShock`,
    type: 'website',
    twitterCard: 'summary_large_image',
  };
};

export const productMetadata = (product) => {
  if (!product) {
    return {
      title: 'Producto no encontrado | ElectroShock',
      description: 'El producto que buscás no está disponible en el catálogo.',
      canonicalPath: '/',
      robots: 'noindex, follow',
      image: DEFAULT_IMAGE,
      imageAlt: 'ElectroShock',
      type: 'website',
      twitterCard: 'summary',
    };
  }

  const base =
    product.description?.trim() ||
    `${product.name} de ${product.brand} disponible en ElectroShock.`;
  const condition = product.isUsed ? ' Producto usado.' : '';
  const summary =
    base.length <= 120 ? base : `${product.name} de ${product.brand}.`;
  const core = `${summary} ${formatPrice(product.price)}. ${stockLabel(product.stock)}.`;
  const withDelivery = `${core}${condition} Solo retiro.`;
  const description = clampText(withDelivery, 160);

  return {
    title: `${product.name} | ElectroShock`,
    description,
    canonicalPath: productPath(product),
    robots: DEFAULT_ROBOTS,
    image: product.images?.[0] || DEFAULT_IMAGE,
    imageAlt: product.name,
    type: 'product',
    twitterCard: 'summary_large_image',
  };
};

export const pickupMetadata = () => ({
  title: PICKUP_TITLE,
  description: clampText(PICKUP_DESCRIPTION),
  canonicalPath: PICKUP_PATH,
  robots: DEFAULT_ROBOTS,
  image: DEFAULT_IMAGE,
  imageAlt: 'Puntos de retiro ElectroShock',
  type: 'website',
  twitterCard: 'summary_large_image',
});

export const conditionsMetadata = () => ({
  title: CONDITIONS_TITLE,
  description: clampText(CONDITIONS_DESCRIPTION),
  canonicalPath: CONDITIONS_PATH,
  robots: DEFAULT_ROBOTS,
  image: DEFAULT_IMAGE,
  imageAlt: 'Condiciones de venta ElectroShock',
  type: 'website',
  twitterCard: 'summary_large_image',
});

export const searchMetadata = () => ({
  title: SEARCH_TITLE,
  description: 'Buscá productos en el catálogo de ElectroShock.',
  canonicalPath: SEARCH_PATH,
  robots: 'noindex, follow',
  image: DEFAULT_IMAGE,
  imageAlt: 'ElectroShock',
  type: 'website',
  twitterCard: 'summary',
});

export const builderMetadata = () => ({
  title: BUILDER_TITLE,
  description: 'Configurá tu PC con componentes compatibles del catálogo.',
  canonicalPath: BUILDER_PATH,
  robots: 'noindex, follow',
  image: DEFAULT_IMAGE,
  imageAlt: 'Armá tu PC en ElectroShock',
  type: 'website',
  twitterCard: 'summary',
});
