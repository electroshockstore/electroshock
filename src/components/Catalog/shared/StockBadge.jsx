import { Check } from 'lucide-react';


const CUT_OUTER =
  '[clip-path:polygon(7px_0,100%_0,100%_calc(100%_-_7px),calc(100%_-_7px)_100%,0_100%,0_7px)]';
const CUT_INNER =
  '[clip-path:polygon(6px_0,100%_0,100%_calc(100%_-_6px),calc(100%_-_6px)_100%,0_100%,0_6px)]';

const StockBadge = ({ stock, isUsed, expanded = false }) => {
  if (isUsed) {
    return (
      <span className={`inline-block bg-amber-400 p-[1.5px] ${CUT_OUTER}`}>
        <span className={`inline-flex items-center gap-1 sm:gap-1.5 bg-black px-2 py-1 sm:px-3 sm:py-2 text-amber-400 ${CUT_INNER}`}>
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-amber-400" />
          <span className="font-mono text-[9px] sm:text-[11px] font-black uppercase tracking-[0.14em]">
            Usada
          </span>
        </span>
      </span>
    );
  }

  if (!stock || stock <= 0) {
    return (
      <span className={`inline-block bg-red-500 p-[1.5px] ${CUT_OUTER}`}>
        <span className={`inline-flex items-center gap-1 sm:gap-1.5 bg-black px-2 py-1 sm:px-3 sm:py-2 text-red-400 ${CUT_INNER}`}>
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-red-500" />
          <span className="font-mono text-[9px] sm:text-[11px] font-black uppercase tracking-[0.14em]">
            Sin stock
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-block bg-green-500 p-[1.5px] ${CUT_OUTER}${expanded ? ' stock-badge-expanded' : ''}`}>
      <span className={`product-card-stock-inner inline-flex items-center bg-black ${CUT_INNER}`}>
        <span className="product-card-stock-icon items-center justify-center bg-[#DFFF1F]">
          <Check className="h-4 w-4 text-black" strokeWidth={3.5} aria-hidden="true" />
        </span>

        <span className="flex flex-col leading-none">
          <span className="product-card-stock-value font-mono font-black tabular-nums text-[#DFFF1F]">
            {stock}
          </span>
          <span className="product-card-stock-label font-mono font-bold uppercase tracking-[0.14em] text-green-400">
            Unid.
          </span>
        </span>
      </span>
    </span>
  );
};

export default StockBadge;