import { memo, useMemo } from 'react';
import { ShoppingCart } from 'lucide-react';

const getProductImage = (product) => {
  if (product.images && product.images.length > 0) return product.images[0];
  if (product.image) return product.image;
  return 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400';
};

const CompactProductCard = memo(({ product, compatibilityResult, isSelected, onClick, onAddToBuild }) => {
  const productImage = useMemo(() => getProductImage(product), [product]);
  const { status, reasons } = compatibilityResult || { status: 'neutral', reasons: [] };

  const statusConfig = {
    neutral: { badge: 'bg-gray-400', text: 'Sin validar', bg: 'bg-gray-50' },
    green: { badge: 'bg-[#0e0e0e]', text: 'Compatible', bg: 'bg-[#f6f6f6]' },
    yellow: { badge: 'bg-[#0e0e0e]', text: 'Advertencia', bg: 'bg-amber-50' },
    red: { badge: 'bg-[#e11d48]', text: 'Incompatible', bg: 'bg-red-50' }
  };
  const config = statusConfig[status] || statusConfig.neutral;

  return (
    <div
      onClick={() => onClick(product)}
      className={`
        group relative bg-white border-2 overflow-hidden
        transition-all duration-200 flex flex-col h-full cursor-pointer
        ${isSelected
          ? 'border-[#0e0e0e] shadow-[5px_5px_0_0_#0e0e0e]'
          : status === 'red'
            ? 'border-[#e11d48] shadow-[4px_4px_0_0_#0e0e0e]'
            : 'border-[#0e0e0e] shadow-[4px_4px_0_0_#0e0e0e] hover:shadow-[6px_6px_0_0_#c8f519] hover:-translate-y-0.5'
        }
      `}
    >
      {/* Status Badge */}
      <div className="absolute top-1 right-1 lg:top-2 lg:right-2 z-10">
        {isSelected ? (
          <div className="flex items-center gap-1 bg-[#c8f519] border border-[#0e0e0e] text-[#0e0e0e] text-[9px] lg:text-xs font-black uppercase lg:tracking-[0.06em] px-1.5 lg:px-2.5 py-0.5 lg:py-1">
            <svg className="w-2.5 h-2.5 lg:w-3 lg:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            <span className="hidden lg:inline">Seleccionado</span>
          </div>
        ) : status === 'green' ? (
          <div className={`${config.badge} text-white text-[9px] lg:text-xs font-black uppercase lg:tracking-[0.06em] px-1.5 lg:px-2.5 py-0.5 lg:py-1 flex items-center gap-0.5 lg:gap-1`}>
            <svg className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-[#c8f519]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="hidden lg:inline">Compatible</span>
          </div>
        ) : status === 'yellow' ? (
          <div className={`${config.badge} text-white text-[9px] lg:text-xs font-black uppercase lg:tracking-[0.06em] px-1.5 lg:px-2.5 py-0.5 lg:py-1 flex items-center gap-0.5 lg:gap-1`}>
            <svg className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-[#c8f519]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="hidden lg:inline">Advertencia</span>
          </div>
        ) : status === 'red' ? (
          <div className={`${config.badge} text-white text-[9px] lg:text-xs font-black uppercase lg:tracking-[0.06em] px-1.5 lg:px-2.5 py-0.5 lg:py-1 flex items-center gap-0.5 lg:gap-1`}>
            <svg className="w-2.5 h-2.5 lg:w-3 lg:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span className="hidden lg:inline">Incompatible</span>
          </div>
        ) : null}
      </div>

      {/* Product Image */}
      <div className="aspect-square bg-[#f6f6f6] border-b-2 border-[#0e0e0e] flex items-center justify-center p-1.5 lg:p-2 xl:p-3 overflow-hidden">
        <img 
          src={productImage} 
          alt={product.name}
          className="max-w-full max-h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="p-1.5 lg:p-2 xl:p-2.5 flex flex-col flex-1">
        {product.brand && (
          <p className="pcb-mono text-[8px] lg:text-[9px] xl:text-[10px] font-black text-[#0e0e0e]/50 mb-1 uppercase tracking-[0.12em] truncate">
            {product.brand}
          </p>
        )}

        <h3 className="font-bold text-[#0e0e0e] text-[10px] lg:text-[11px] xl:text-xs mb-1.5 line-clamp-2 leading-tight">
          {product.name}
        </h3>

        <div className="mb-2">
          <span className="pcb-pixel text-xs lg:text-sm xl:text-base font-black text-[#0e0e0e] block">
            ${product.price.toLocaleString('es-AR')}
          </span>

          {product.stock === 0 && (
            <span className="inline-block mt-1 text-[9px] lg:text-xs font-black uppercase text-[#e11d48] bg-red-50 border border-[#e11d48]/30 px-1.5 py-0.5">
              Sin stock
            </span>
          )}
          {product.stock > 0 && product.stock <= 3 && (
            <span className="inline-block mt-1 text-[9px] lg:text-xs font-black uppercase text-orange-700 bg-orange-50 border border-orange-300 px-1.5 py-0.5">
              ¡Últimas {product.stock}!
            </span>
          )}
        </div>

        {/* Compatibility Reasons */}
        {reasons.length > 0 && (status === 'red' || status === 'yellow') && (
          <div className={`${config.bg} p-1.5 lg:p-2 space-y-1 mb-2 border-2 ${status === 'red' ? 'border-[#e11d48]/40' : 'border-orange-300'}`}>
            {reasons.slice(0, 2).map((reason, idx) => (
              <div key={idx} className="text-[9px] lg:text-xs text-[#0e0e0e]/80 flex items-start gap-1">
                <span className={`flex-shrink-0 ${status === 'red' ? 'text-[#e11d48]' : 'text-orange-600'}`}>
                  {status === 'red' ? '✗' : '⚠'}
                </span>
                <span className="line-clamp-2 leading-tight">{reason}</span>
              </div>
            ))}
            {reasons.length > 2 && (
              <div className="text-[8px] lg:text-xs text-[#0e0e0e]/50 italic">
                +{reasons.length - 2} más...
              </div>
            )}
          </div>
        )}

        {/* Add to Build Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToBuild(product);
          }}
          disabled={isSelected}
          className={`
            w-full mt-auto py-1.5 lg:py-2.5 px-2 lg:px-4 font-black uppercase tracking-[0.06em] text-[10px] lg:text-sm transition-all duration-200 flex items-center justify-center gap-1 lg:gap-2 border-2
            ${isSelected
              ? 'bg-[#f6f6f6] text-[#0e0e0e]/50 cursor-not-allowed border-[#0e0e0e]/20'
              : status === 'red'
                ? 'bg-[#e11d48] text-white border-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e]'
                : 'bg-[#c8f519] text-[#0e0e0e] border-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e] hover:shadow-[2px_2px_0_0_#0e0e0e] hover:translate-x-[1px] hover:translate-y-[1px]'
            }
          `}
        >
          {isSelected ? (
            <>
              <svg className="w-3 h-3 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Agregado</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3 h-3 lg:w-4 lg:h-4" />
              <span>Agregar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
});

CompactProductCard.displayName = 'CompactProductCard';
export default CompactProductCard;
