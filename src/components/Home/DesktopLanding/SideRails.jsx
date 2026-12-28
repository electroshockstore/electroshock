import { useNavigate } from 'react-router-dom';
import {
  Asterisk,
  FileText,
  Grid3X3,
  MapPin,
  Wrench,
} from 'lucide-react';

const RAIL = [
  { label: 'Catálogo', icon: Grid3X3, category: 'Procesadores' },
  { label: 'Armá tu PC', icon: Wrench, builder: true },
  { label: 'Puntos de Retiro', icon: MapPin, route: '/puntos-de-retiro' },
  { label: 'Condiciones', icon: FileText, conditions: true },
];

const cellBase =
  'relative flex h-[64px] w-[64px] shrink-0 items-center justify-center bg-[#f6f6f6] text-[#0e0e0e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519]';

const railIndexClass =
  'landing-rail-index font-landing pointer-events-none absolute left-1.5 top-1.5 text-[8px] font-black leading-none tracking-[0.1em] text-[#9e9e9e] transition-colors duration-150 group-hover:text-[#c8f519]';

const railCodeClass =
  'font-landing text-[8px] font-black uppercase leading-none tracking-[0.18em] text-[#0e0e0e]/45';

const railLabelClass =
  'landing-rail-label font-landing text-[10px] font-black uppercase tracking-[0.22em] text-[#0e0e0e]/65';

const SideRails = ({
  onCategoryClick,
  onBuilder,
  onConditionsClick,
}) => {
  const navigate = useNavigate();

  return (
    <>
      <aside
        className="absolute inset-y-0 left-0 z-20 w-[72px] border-r border-[#9e9e9e]"
        aria-label="Barra lateral izquierda"
      >
        <div className="sticky top-[122px] mt-[30px] flex h-[calc(100vh-152px)] flex-col items-end justify-between">
          <button
            type="button"
            onClick={() => onCategoryClick?.('Procesadores')}
            className={`${cellBase} group -mr-px border border-[#9e9e9e]`}
            aria-label="Ver catálogo"
            title="Ver catálogo"
          >
            <span className={railIndexClass} aria-hidden="true">01</span>
            <Asterisk
              className="h-[27px] w-[27px]"
              strokeWidth={2.25}
            />
          </button>

          <div className="landing-rail-meta mb-6 flex w-full flex-col items-center gap-3" aria-hidden="true">
            <span className={railCodeClass}>ES·01</span>
            <span className="landing-rail-ticks" />
            <span className={railLabelClass}>Catálogo virtual</span>
          </div>
        </div>
      </aside>

      <aside
        className="absolute inset-y-0 right-0 z-20 w-[72px] border-l border-[#9e9e9e]"
        aria-label="Barra lateral derecha"
      >
        <div className="sticky top-[122px] mt-[30px] flex h-[calc(100vh-152px)] flex-col items-start justify-between">
          <div className="-ml-px flex w-[64px] flex-col border border-[#9e9e9e] bg-[#f6f6f6]">
            {RAIL.map(
              ({ label, icon: Icon, category, builder, route, conditions }, index) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (builder) {
                      onBuilder?.();
                    } else if (route) {
                      navigate(route);
                    } else if (conditions) {
                      onConditionsClick?.();
                    } else {
                      onCategoryClick?.(category);
                    }
                  }}
                  className="group relative flex h-[64px] w-full items-center justify-center border-b border-[#9e9e9e] last:border-b-0 text-[#0e0e0e] transition-colors duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8f519]"
                  aria-label={label}
                  title={label}
                >
                  <span className={railIndexClass} aria-hidden="true">0{index + 1}</span>
                  <Icon
                    className="h-[27px] w-[27px]"
                    strokeWidth={2.25}
                  />
                </button>
              ),
            )}
          </div>

          <div className="landing-rail-meta mb-6 flex w-full flex-col items-center gap-2" aria-hidden="true">
            <span className="landing-rail-barcode" />
            <span className="flex items-start gap-1.5">
              <span className="landing-rail-label font-landing text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/75">
                ElectroShock
              </span>
              <span className="landing-rail-label font-landing text-[8px] font-black uppercase tracking-[0.12em] text-[#0e0e0e]/50">
                Todos los derechos reservados
              </span>
            </span>
            <span className={railCodeClass}>ES·02</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SideRails;
