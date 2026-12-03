import { useState } from 'react';
import PropTypes from 'prop-types';
import { Check } from 'lucide-react';
import { formatPrice } from '../../../utils/formatPrice';
import FlashSaleWhatsAppButton from './FlashSaleWhatsAppButton';

/**
 * Bloque de precios — jerarquía del Flash Sale:
 *   · precio viejo (tachado)  → ROJO
 *   · descuento + ahorro      → VERDE
 *   · precio final            → tinta (protagonista)
 */
const PriceBlock = ({ originalPrice, discountedPrice, savings, compact = false, unitLabel = null }) => (
  <div className={`flex flex-col gap-1 ${compact ? '' : 'mt-auto'}`}>
    <div className="flex items-center justify-between gap-1.5">
      <span className="font-landing text-[10px] font-bold text-[#dc2626] line-through decoration-[#dc2626] decoration-2">
        {formatPrice(originalPrice)}
      </span>
      <span className="border border-[#0e0e0e] bg-[#16a34a] font-landing text-[9px] font-black px-1.5 py-0.5 text-white tracking-tight">
        − {formatPrice(savings)}
      </span>
    </div>

    <span className={`font-landing font-black text-[#0e0e0e] tracking-tight leading-none ${compact ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
      {formatPrice(discountedPrice)}
    </span>

    {unitLabel && (
      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.02em] text-[#6f6f6f]">
        {unitLabel}
      </span>
    )}

    <div className="flex items-center gap-1">
      <Check className="h-3 w-3 shrink-0 text-[#16a34a]" strokeWidth={3} />
      <span className="font-landing text-[9px] font-bold tracking-wide text-[#16a34a]">
        Ahorrás {formatPrice(savings)}
      </span>
    </div>
  </div>
);

PriceBlock.propTypes = {
  originalPrice: PropTypes.number.isRequired,
  discountedPrice: PropTypes.number.isRequired,
  savings: PropTypes.number.isRequired,
  compact: PropTypes.bool,
  unitLabel: PropTypes.string,
};

const MediaBadges = ({
  discountPercentage,
  fixedDiscount = null,
  packSize = 1,
  product,
  isLowStock,
}) => (
  <>
    <span className="absolute right-2 top-2 z-10 border border-[#0e0e0e] bg-[#0e0e0e] px-2 py-0.5">
      <span className="flash-shine block font-landing text-xs font-black tracking-tight text-[#c8f519]">
        {fixedDiscount != null
          ? `-${formatPrice(fixedDiscount)}`
          : `-${discountPercentage}%`}
      </span>
    </span>

    {packSize > 1 ? (
      <span className="absolute left-2 top-2 z-10 flex items-center gap-1 border border-[#0e0e0e] bg-[#c8f519] font-landing text-[9px] font-black px-2 py-0.5 uppercase tracking-wide text-[#0e0e0e]">
        Pack x{packSize}
      </span>
    ) : (
      isLowStock && (
        <span className="absolute left-2 top-2 z-10 flex items-center gap-1 border border-[#0e0e0e] bg-[#c8f519] font-landing text-[9px] font-black px-2 py-0.5 uppercase tracking-wide text-[#0e0e0e]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0e0e0e] motion-reduce:animate-none animate-pulse" />
          ¡{product.stock}!
        </span>
      )
    )}
  </>
);

MediaBadges.propTypes = {
  discountPercentage: PropTypes.number,
  fixedDiscount: PropTypes.number,
  packSize: PropTypes.number,
  product: PropTypes.shape({ stock: PropTypes.number }),
  isLowStock: PropTypes.bool.isRequired,
};

/**
 * FlashSaleProduct — card brutalista clara del Flash Sale.
 * `horizontal` = variante ancha: imagen vertical a altura completa a la
 * izquierda, resto de la info (nombre, precios, CTA) al costado.
 */
const FlashSaleProduct = ({
  product,
  index,
  discountPercentage,
  originalPrice,
  discountedPrice,
  savings,
  isLowStock,
  horizontal = false,
  packSize = 1,
  fixedDiscount = null,
  unitPriceLabel = null,
}) => {
  const [hovered, setHovered] = useState(false);

  const cardBase = `
    group relative flex overflow-hidden cursor-pointer
    border-[3px] border-[#0e0e0e] bg-[#f6f6f6]
    transition-all duration-200
    ${hovered ? 'translate-x-[3px] translate-y-[3px] shadow-[3px_3px_0_0_#c8f519]' : 'shadow-[6px_6px_0_0_#0e0e0e]'}
  `;

  if (horizontal) {
    return (
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`${cardBase} min-h-[200px] flex-row`}
      >
        {/* Imagen vertical a altura completa */}
        <div className="relative w-36 shrink-0 self-stretch overflow-hidden border-r-[3px] border-[#0e0e0e] bg-white sm:w-44">
          <img
            src={product.images?.[0] || ''}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-500 ease-out ${hovered ? 'scale-105' : 'scale-100'}`}
            loading="lazy"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <MediaBadges
            discountPercentage={discountPercentage}
            fixedDiscount={fixedDiscount}
            packSize={packSize}
            product={product}
            isLowStock={isLowStock}
          />
        </div>

        {/* Info al costado */}
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3.5">
          <h3 className="font-landing text-[11px] font-black uppercase leading-tight tracking-wide text-[#0e0e0e] line-clamp-2">
            {product.name}
          </h3>

          <PriceBlock
            originalPrice={originalPrice}
            discountedPrice={discountedPrice}
            savings={savings}
            unitLabel={unitPriceLabel}
          />

          <div className="mt-auto pt-1">
            <FlashSaleWhatsAppButton
              product={product}
              discountPercentage={discountPercentage}
              packSize={packSize}
              fixedDiscount={fixedDiscount}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`${cardBase} flex-col`}
    >
      {/* Imagen */}
      <div className="relative border-b-[3px] border-[#0e0e0e] bg-white">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.images?.[0] || ''}
            alt={product.name}
            className={`h-full w-full object-contain p-3 transition-transform duration-500 ease-out ${hovered ? 'scale-105' : 'scale-100'}`}
            loading="lazy"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        <MediaBadges
          discountPercentage={discountPercentage}
          fixedDiscount={fixedDiscount}
          packSize={packSize}
          product={product}
          isLowStock={isLowStock}
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-2.5">
        <h3 className="font-landing text-[10px] font-black uppercase leading-tight tracking-wide text-[#0e0e0e] line-clamp-2">
          {product.name}
        </h3>

        <PriceBlock
          originalPrice={originalPrice}
          discountedPrice={discountedPrice}
          savings={savings}
          unitLabel={unitPriceLabel}
        />

        <div className="mt-1 h-px w-full bg-[#0e0e0e]/10" />

        <FlashSaleWhatsAppButton
          product={product}
          discountPercentage={discountPercentage}
          packSize={packSize}
          fixedDiscount={fixedDiscount}
        />
      </div>
    </div>
  );
};

FlashSaleProduct.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
    stock: PropTypes.number,
  }).isRequired,
  index: PropTypes.number.isRequired,
  discountPercentage: PropTypes.number.isRequired,
  originalPrice: PropTypes.number.isRequired,
  discountedPrice: PropTypes.number.isRequired,
  savings: PropTypes.number.isRequired,
  isLowStock: PropTypes.bool.isRequired,
  horizontal: PropTypes.bool,
  packSize: PropTypes.number,
  fixedDiscount: PropTypes.number,
  unitPriceLabel: PropTypes.string,
};

export default FlashSaleProduct;
