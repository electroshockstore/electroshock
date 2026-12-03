import { formatPriceNumber } from '../../../utils/formatPrice';

const PriceDisplay = ({ price, category }) => {
  return (
    <div className="flex flex-col gap-0.5 sm:gap-1 min-h-[68px] sm:min-h-[88px]">
      <div className="relative flex items-center justify-between px-2 sm:px-4 py-1.5 sm:py-3 
                      bg-gray-50 rounded-lg sm:rounded-xl border border-gray-100 
                      hover:border-blue-200 transition-colors duration-300">
        
        <div className="flex flex-col items-start gap-0.5">
          <span className="text-[8px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
            Precio
          </span>
          <span className="text-[8px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 rounded bg-green-100 text-green-700 font-bold">
            CONTADO
          </span>
        </div>

        <div className="flex items-baseline gap-0.5">
          <span className="text-xs sm:text-lg text-green-500 font-medium select-none">$</span>
          <span className="tnum text-lg sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter leading-none">
            {formatPriceNumber(price)}
          </span>
        </div>
      </div>
      
      <div className="hidden sm:flex justify-end px-1 min-h-[16px]">
        {category && (
           <span className="text-[10px] text-gray-400 font-medium truncate">
             en {category}
           </span>
        )}
      </div>
    </div>
  );
};

export default PriceDisplay;