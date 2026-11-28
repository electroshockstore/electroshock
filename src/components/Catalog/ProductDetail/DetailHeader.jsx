import { ArrowLeft, X } from 'lucide-react';
import Breadcrumb from './Breadcrumb';

const brutalButton =
  'flex h-10 w-10 flex-shrink-0 items-center justify-center border-2 border-slate-900 bg-white text-slate-900 ' +
  'shadow-[3px_3px_0_0_#0f172a] transition-all duration-150 ' +
  'hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#0f172a] ' +
  'active:translate-x-[3px] active:translate-y-[3px] active:shadow-none ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2';

const DetailHeader = ({ onClose, isPage = false, product }) => {
  return (
    <div
      className={
        isPage
          ? ''
          : 'sticky top-0 z-50 border-b-2 border-slate-900 bg-white/90 backdrop-blur-xl'
      }
    >
      <div className="flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <button
          onClick={onClose}
          aria-label="Volver atrás"
          title="Volver atrás"
          className={brutalButton}
        >
          <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={2.5} />
        </button>

        {product && (
          <div className="min-w-0 flex-1">
            <Breadcrumb category={product.category} productName={product.name} />
          </div>
        )}

        {!isPage && (
          <button
            onClick={onClose}
            aria-label="Cerrar"
            title="Cerrar"
            className={brutalButton}
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2.5} />
          </button>
        )}
      </div>
    </div>
  );
};

export default DetailHeader;