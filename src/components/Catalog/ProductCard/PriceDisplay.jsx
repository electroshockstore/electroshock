import { formatPriceNumber } from '../../../utils/formatPrice';

const PriceDisplay = ({ price, oldPrice }) => {
  const hasDiscount = typeof oldPrice === 'number' && oldPrice > price;
  const discountPercent = hasDiscount ? Math.round((1 - price / oldPrice) * 100) : 0;

  return (
    <div className="flex flex-col gap-0.5">
      {hasDiscount && (
        <span className="text-sm font-medium text-gray-400 line-through tabular-nums leading-tight">
          $ {formatPriceNumber(oldPrice)}
        </span>
      )}

      <div className="flex items-end justify-between gap-2">
        <div className="flex items-baseline gap-0.5">
          <span className="text-sm sm:text-base font-black text-gray-500 select-none">$</span>
          <span className="tnum text-2xl sm:text-3xl font-black leading-none tracking-tight text-gray-900">
            {formatPriceNumber(price)}
          </span>
        </div>

        {discountPercent > 0 && (
          <span className="shrink-0 mb-0.5 rounded border border-emerald-500/60 bg-emerald-50 px-1.5 py-1
                           text-[9px] sm:text-[11px] font-black text-emerald-700">
            -{discountPercent}% OFF
          </span>
        )}
      </div>
    </div>
  );
};

export default PriceDisplay;
