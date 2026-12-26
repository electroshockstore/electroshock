import { formatPrice } from '../../../utils/formatPrice';
import { getPackPricing } from '../../../utils/packPricing';
import { generateSKU, getSlugFromCategory } from '../../../utils/slugify';
import FlashSaleWhatsAppButton from './FlashSaleWhatsAppButton';

const formatPct = (pct) => `${String(pct).replace('.', ',')}%`;

// Imagenes sin fondo para el showcase (public/images/ofertas_design),
// por id de producto. Reemplazan la foto de catalogo solo en esta seccion.
const SHOWCASE_IMAGES = {
  207: '/images/ofertas_design/kingston960_mayorista.webp',
  1103: '/images/ofertas_design/joyst_ps4_v2_mayorista.png',
  806: '/images/ofertas_design/pandora_mayorista.png',
};

/**
 * Normaliza productos flash-sale al shape de ArsenalShowcase.
 * Las specs salen de los campos del featured-products.json
 * (category, brand, stock, subtitle).
 */
export const buildFlashShowcaseItems = (products = []) =>
  products.map((product) => {
    const { originalPrice, discountedPrice, savings } = getPackPricing({
      price: product.price,
      discountPercentage: product.discountPercentage ?? 0,
      fixedDiscount: product.fixedDiscount ?? null,
    });

    const detailPath = product.category
      ? `/categoria/${getSlugFromCategory(product.category)}/${generateSKU(product.name, product.brand)}`
      : undefined;

    const isLowStock = product.stock != null && product.stock <= 5;

    const specs = [
      product.brand && { label: 'Marca', value: product.brand },
      (product.fixedDiscount != null || product.discountPercentage) && {
        label: 'Descuento',
        value: savings > 0 ? `Ahorrás ${formatPrice(savings)}` : `${formatPct(product.discountPercentage)} OFF`,
      },
      product.stock != null && {
        label: 'Stock',
        value: isLowStock ? `¡Últimas ${product.stock}!` : `${product.stock} u.`,
      },
    ].filter(Boolean);

    return {
      id: product.id,
      name: product.name,
      image: SHOWCASE_IMAGES[product.id] || product.images?.[0] || '',
      imageShadow: Boolean(SHOWCASE_IMAGES[product.id]),
      detailPath,
      catalogPath: product.category
        ? `/categoria/${getSlugFromCategory(product.category)}`
        : undefined,
      tabLabel: product.name.split(/\s+/).slice(0, 2).join(' '),
      subtitle: product.subtitle || undefined,
      priceCurrent: formatPrice(discountedPrice),
      priceOriginal: savings > 0 ? formatPrice(originalPrice) : undefined,
      savingsLabel: savings > 0 ? `Ahorrás ${formatPrice(savings)}` : undefined,
      stockLabel:
        product.stock != null
          ? isLowStock
            ? `¡Últimas ${product.stock}!`
            : `${product.stock} u.`
          : undefined,
      badge:
        product.fixedDiscount != null
          ? `-${formatPrice(product.fixedDiscount)}`
          : product.discountPercentage
            ? `-${formatPct(product.discountPercentage)} OFF`
            : undefined,
      ghost: (product.brand || 'OFERTA').toUpperCase().split(' ')[0],
      specs,
      cta: (
        <FlashSaleWhatsAppButton
          product={product}
          discountPercentage={product.discountPercentage ?? 0}
          fixedDiscount={product.fixedDiscount ?? null}
          label="Lo quiero"
          darkPill
        />
      ),
    };
  });
