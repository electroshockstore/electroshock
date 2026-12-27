import { memo, useCallback, useRef } from 'react';
import { Zap, Truck } from 'lucide-react';
import { trackSelectItem } from '../../../utils/analytics';
import { canUseViewTransition, productImageTransitionName } from '../../../utils/viewTransition';
import { productPath } from '../../../seo/paths';
import StockBadge from '../shared/StockBadge';
import ProductImage from './ProductImage';
import RatingStars from './RatingStars';
import SpecIcons from './SpecIcons';
import { normalizeRGB } from '../../../utils/filterNormalizers';
import { useRevealOnScroll } from '../../../hooks/useRevealOnScroll';


const CUT_OUTER =
  '[clip-path:polygon(18px_0,calc(100%_-_18px)_0,100%_18px,100%_calc(100%_-_18px),calc(100%_-_18px)_100%,18px_100%,0_calc(100%_-_18px),0_18px)]';
const CUT_INNER =
  '[clip-path:polygon(16.5px_0,calc(100%_-_16.5px)_0,100%_16.5px,100%_calc(100%_-_16.5px),calc(100%_-_16.5px)_100%,16.5px_100%,0_calc(100%_-_16.5px),0_16.5px)]';
const CUT_TAG =
  '[clip-path:polygon(6px_0,100%_0,100%_calc(100%_-_6px),calc(100%_-_6px)_100%,0_100%,0_6px)]';

const LIME = 'bg-[#DFFF1F]';

const ProductCard = memo(({ product, viewMode, onClick, index = 0, listName = 'Product List', isFeatured = false, animateIn = true }) => {
  const { images, isUsed = false, ddrType, certType, name, brand, price, stock } = product;
  const productImage = images[0];
  const isDDR5 = ddrType === 'DDR5';
  const isDDR4 = ddrType === 'DDR4';

  const rgbSpec =
    product.specifications?.rgb ?? product.specifications?.RGB ?? product.rgb ?? null;
  const hasRGB = rgbSpec ? normalizeRGB(rgbSpec) === 'RGB' : false;

  const discountPercentage = Number(product.discountPercentage) || 0;
  const derivedOldPrice =
    discountPercentage > 0 && discountPercentage < 100
      ? Math.round(price / (1 - discountPercentage / 100))
      : 0;
  const oldPrice = Math.max(Number(product.oldPrice) || 0, derivedOldPrice) || null;
  const hasDiscount = typeof oldPrice === 'number' && oldPrice > price;

  const [revealRef, revealed] = useRevealOnScroll(Math.min(index * 45, 360), animateIn);
  const revealClass = animateIn
    ? `product-card-reveal ${revealed ? 'scroll-revealed' : ''}`
    : '';
  const imageRef = useRef(null);

  const prefetchDetail = useCallback(() => {
    import('../../../pages/ProductDetailPage');
  }, []);

  const handleClick = useCallback(() => {
    if (canUseViewTransition() && imageRef.current) {
      imageRef.current.style.viewTransitionName = productImageTransitionName(product.id);
    }
    trackSelectItem(product, index, listName);
    onClick(product);
  }, [onClick, product, index, listName]);

  const handleAnchorClick = useCallback((event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    handleClick();
  }, [handleClick]);

  const href = productPath(product);

  const imageLoading = index < 4 ? "eager" : "lazy";
  const imageFetchPriority = index === 0 ? "high" : "auto";

  const shippingLabel = product.shippingLabel || null;


  const topBadge = (() => {
    if (isFeatured) {
      return { text: hasDiscount ? 'Oferta' : 'Más vendido', variant: 'lime' };
    }
    if (hasDiscount) return { text: 'Oferta', variant: 'lime' };
    if (!isUsed) return { text: 'Disponible', variant: 'outline' };
    return null;
  })();

  if (viewMode === 'list') {
    return (
      <div className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.08)] hover:drop-shadow-[0_8px_18px_rgba(15,23,42,0.12)] transition-[filter] duration-200">
        <a
          ref={revealRef}
          href={href}
          onClick={handleAnchorClick}
          onPointerEnter={prefetchDetail}
          onPointerDown={prefetchDetail}
          aria-label={`Ver ${name}`}
          className={`${revealClass} product-card group relative block p-[1.5px]
                     bg-gray-200 hover:bg-violet-300/70 ${CUT_OUTER}
                     transition-colors duration-200 cursor-pointer`}
        >
          <div className={`bg-white ${CUT_INNER} p-3 sm:p-4 flex gap-3 sm:gap-5 items-center`}>
            <div className="w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0 bg-white border border-dashed border-gray-200 p-2 relative overflow-hidden">
              <img
                ref={imageRef}
                src={productImage}
                alt={name}
                className="w-full h-full object-contain"
                loading={imageLoading}
                fetchPriority={imageFetchPriority}
                decoding="async"
              />
            </div>

            <div className="flex-1 min-w-0 flex items-center justify-between gap-3 sm:gap-6">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <p className="font-mono text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-[0.14em] flex-shrink-0">
                    {brand}
                  </p>
                  {isDDR5 && (
                    <span className={`px-2 py-0.5 bg-black text-[#DFFF1F] font-mono text-[10px] font-bold uppercase tracking-wide ${CUT_TAG}`}>
                      DDR5
                    </span>
                  )}
                  {isDDR4 && (
                    <span className={`px-2 py-0.5 bg-black text-gray-300 font-mono text-[10px] font-bold uppercase tracking-wide ${CUT_TAG}`}>
                      DDR4
                    </span>
                  )}
                  {certType && (
                    <span className={`px-2 py-0.5 ${LIME} text-black font-mono text-[10px] font-bold uppercase tracking-wide ${CUT_TAG}`}>
                      {certType.replace(/_/g, ' ')}
                    </span>
                  )}
                </div>
                <h3 className="font-mono font-extrabold uppercase text-sm sm:text-lg !leading-[1.1] text-black line-clamp-2">
                  {name}
                </h3>
              </div>

              <div className="hidden sm:block flex-shrink-0">
                <StockBadge stock={stock} isUsed={isUsed} />
              </div>

              <div className="flex-shrink-0 text-right">
                {hasDiscount && (
                  <p className="font-mono text-xs sm:text-sm text-gray-400 line-through tabular-nums font-bold">
                    $ {oldPrice.toLocaleString('es-AR')}
                  </p>
                )}
                <p className="font-mono text-2xl sm:text-4xl font-black text-black tabular-nums tracking-tight leading-none">
                  ${price.toLocaleString('es-AR')}
                </p>
                <p className="mt-1 font-mono text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-[0.14em]">Precio contado</p>
              </div>
            </div>
          </div>
        </a>
      </div>
    );
  }

  return (
    <div
      className="h-full transition-[filter] duration-300
                 drop-shadow-[0_3px_8px_rgba(0,0,0,0.10)]
                 hover:drop-shadow-[0_14px_26px_rgba(109,40,217,0.22)]"
    >
      <a
        ref={revealRef}
        href={href}
        onClick={handleAnchorClick}
        onPointerEnter={prefetchDetail}
        onPointerDown={prefetchDetail}
        aria-label={`Ver ${name}`}
        className={`${revealClass} product-card group relative flex flex-col h-full
                   p-[2px] ${CUT_OUTER}
                   ${isFeatured
                     ? 'bg-gradient-to-br from-violet-400/80 via-violet-400/55 to-blue-400/50'
                     : 'bg-gray-200 hover:bg-violet-300/70'}
                   transition-colors duration-300 cursor-pointer
                   active:scale-[0.98] sm:active:scale-100`}
      >
        <div className={`product-card relative bg-white ${CUT_INNER} flex flex-col h-full overflow-hidden`}>
          <div className="product-card-accent absolute top-0 left-0 right-0 h-[3px] z-30 bg-[#DFFF1F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {isFeatured && (
            <>
              <div className="featured-glow-tl absolute top-0 left-0 w-16 h-16 pointer-events-none z-10" />
              <div className="featured-glow-br absolute bottom-0 right-0 w-20 h-20 pointer-events-none z-10" />
            </>
          )}

      
          <div className="relative aspect-square shrink-0 bg-white overflow-hidden">
      
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(rgba(17,24,39,0.10) 1px, transparent 1px)',
                backgroundSize: '14px 14px',
              }}
            />

            <div className="relative h-full w-full p-3 sm:p-5">
              <ProductImage ref={imageRef} src={productImage} alt={name} loading={imageLoading} fetchpriority={imageFetchPriority} />
            </div>

            {topBadge && (
              <span
                className={`${topBadge.variant === 'outline' ? 'product-card-status-outline' : 'inline-flex'} absolute top-1.5 left-1.5 sm:top-3 sm:left-3 z-40 items-center gap-1 sm:gap-1.5 rounded-full
                           px-1.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[9px] sm:text-xs font-black uppercase tracking-normal sm:tracking-wide
                           ${topBadge.variant === 'lime'
                             ? `${LIME} text-black border-2 border-black shadow-[2px_2px_0_0_#000]`
                             : 'bg-white text-gray-600 border border-gray-200'}`}
              >
                {topBadge.variant === 'lime' ? (
                  <Zap className="hidden sm:block h-3.5 w-3.5 text-black" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ) : (
                  <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-gray-400" aria-hidden="true" />
                )}
                {topBadge.text}
              </span>
            )}

         
            <div className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 z-40">
              <StockBadge stock={stock} isUsed={isUsed} />
            </div>
          </div>

      
          <div className="relative flex-1 px-3 pt-3 pb-3 sm:px-4 sm:pt-4 sm:pb-4 lg:px-5 flex flex-col">
        
            <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200" />

            <p className="font-mono text-[10px] sm:text-sm font-bold uppercase tracking-[0.16em] text-gray-500">
              {brand}
            </p>

            <h3 className="mt-1.5 font-mono text-sm sm:text-lg lg:text-xl font-black uppercase !leading-[1.1] tracking-tight text-black line-clamp-2 min-h-[2.2em]">
              {name}
            </h3>

            <div className="mt-2.5 mb-2.5 sm:mt-3 sm:mb-3 border-t border-dashed border-gray-200" />

            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
              <RatingStars />
              <div className="shrink-0">
                <SpecIcons hasRGB={hasRGB} certType={certType} ddrType={ddrType} />
              </div>
            </div>

            {shippingLabel && (
              <div className={`mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 sm:gap-2 border border-gray-200 bg-gray-50 px-2 py-1 sm:px-3 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-gray-600 ${CUT_TAG}`}>
                <Truck className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                {shippingLabel}
              </div>
            )}

            {/* Precio */}
            <div className="mt-auto pt-3">
              {hasDiscount && (
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-xs sm:text-base font-bold text-gray-400 line-through tabular-nums">
                    $ {oldPrice.toLocaleString('es-AR')}
                  </span>
                  {discountPercentage > 0 && (
                    <span className="border-2 border-black bg-[#DFFF1F] px-1.5 py-0.5 sm:px-2 font-mono text-[10px] sm:text-xs font-black uppercase text-black">
                      {Math.round(discountPercentage)}% off
                    </span>
                  )}
                </div>
              )}
              <p className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">
                Precio contado
              </p>
              <p className="product-card-price mt-0.5 font-mono font-black text-black tabular-nums tracking-tight leading-none">
                ${price.toLocaleString('es-AR')}
              </p>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.product.price === nextProps.product.price &&
    prevProps.product.oldPrice === nextProps.product.oldPrice &&
    prevProps.product.discountPercentage === nextProps.product.discountPercentage &&
    prevProps.product.stock === nextProps.product.stock &&
    prevProps.viewMode === nextProps.viewMode &&
    prevProps.index === nextProps.index &&
    prevProps.isFeatured === nextProps.isFeatured &&
    prevProps.animateIn === nextProps.animateIn
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;