import { useNavigate } from 'react-router-dom';
import { FileText, MapPin, Home } from 'lucide-react';
import BrandLockup from '../shared/BrandLockup';
import ChamferedBar from '../shared/ChamferedBar';
import SearchBar from '../SearchBar';

const ACTION_BTN =
  'group flex items-center gap-2 border border-[#0e0e0e] bg-[#f6f6f6] px-3 py-2 shadow-[3px_3px_0_0_#0e0e0e] transition-all duration-150 hover:-translate-y-px hover:bg-[#0e0e0e] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none';

const ACTION_LABEL =
  'font-landing text-[11px] font-black uppercase tracking-[0.1em] text-[#0e0e0e] transition-colors group-hover:text-[#c8f519]';

const CatalogNav = ({ onConditionsClick }) => {
  const navigate = useNavigate();

  return (
    <ChamferedBar chamfer={28} className="relative h-[104px]">
      <div className="relative flex h-full items-center gap-5 px-6">
        <BrandLockup onClick={() => navigate('/')} className="h-full shrink-0 pr-1 hover:scale-[1.03]" />

        <span className="my-3 w-px shrink-0 self-stretch bg-[#9e9e9e]" aria-hidden="true" />

        <div className="min-w-0 flex-1">
          <SearchBar tone="brutalist" />
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button type="button" onClick={onConditionsClick} className={ACTION_BTN}>
            <FileText className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[#c8f519]" strokeWidth={2.75} />
            <span className={ACTION_LABEL}>Condiciones</span>
          </button>
          <button type="button" onClick={() => navigate('/puntos-de-retiro')} className={ACTION_BTN}>
            <MapPin className="h-4 w-4 text-[#0e0e0e] transition-colors group-hover:text-[#c8f519]" strokeWidth={2.75} />
            <span className={ACTION_LABEL}>Puntos de Retiro</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`${ACTION_BTN} bg-[#c8f519]`}
            aria-label="Volver al inicio"
          >
            <Home className="h-4 w-4 text-[#0e0e0e]" strokeWidth={2.75} />
            <span className="font-landing text-[11px] font-black uppercase tracking-[0.1em] text-[#0e0e0e]">
              Inicio
            </span>
          </button>
        </div>
      </div>
    </ChamferedBar>
  );
};

export default CatalogNav;
