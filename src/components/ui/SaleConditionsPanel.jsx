import { Clock, MapPin, ShieldAlert, X } from 'lucide-react';
import { saleConditions } from '../../data/saleConditions';
import { PICKUP_POINTS_DATA } from '../../data/pickupPoints';
import { getWeekendNote } from '../../utils/pickupSchedule';

const DISPLAY_FONT = "'Outfit','DM Sans',sans-serif";

const PickupPoints = () => (
  <div className="mt-3 space-y-2">
    {PICKUP_POINTS_DATA.map((point) => (
      <div key={point.id} className="rounded-xl bg-black/40 p-3 ring-1 ring-white/10">
        <div className="flex items-center gap-2">
          <MapPin size={14} strokeWidth={2.5} className="shrink-0 text-[#DFFF1F]" aria-hidden="true" />
          <p className="text-xs font-black uppercase leading-tight tracking-wide text-white">
            {point.name}
          </p>
        </div>
        <p className="mt-1 pl-[22px] text-[11px] leading-snug text-gray-400">{point.address}</p>
        <div className="mt-2 flex flex-wrap gap-1.5 pl-[22px]">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-gray-200">
            <Clock size={10} strokeWidth={2.5} aria-hidden="true" />
            {point.days} · {point.schedule}
          </span>
          {getWeekendNote(point.days, point.weekendSchedule) && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-gray-200">
              Fin de semana: {getWeekendNote(point.days, point.weekendSchedule)}
            </span>
          )}
        </div>
      </div>
    ))}
  </div>
);

const SaleConditionsPanel = ({ onClose }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sale-conditions-title"
      className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-[#0b0b0f] text-white shadow-2xl ring-1 ring-white/10 supports-[height:100dvh]:max-h-[92dvh]"
      onClick={(event) => event.stopPropagation()}
    >
      <div aria-hidden="true" className="h-1.5 shrink-0 bg-gradient-to-r from-[#DFFF1F] via-[#c8f519] to-[#8b5cf6]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top_left,rgba(223,255,31,0.14),transparent_62%)]"
      />

      <div className="relative flex items-start gap-3 px-5 pb-4 pt-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#DFFF1F] text-[#0e0e0e]">
          <ShieldAlert size={22} strokeWidth={2.5} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#DFFF1F]">
            {saleConditions.eyebrow}
          </p>
          <h2
            id="sale-conditions-title"
            className="text-2xl font-black uppercase leading-[1.05] tracking-tight"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Condiciones de venta
          </h2>
          <p className="mt-1 text-sm text-gray-400">{saleConditions.intro}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar condiciones de venta"
          className="shrink-0 rounded-full bg-white/5 p-2 text-gray-300 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={18} strokeWidth={2.5} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-5 pb-4">
        {saleConditions.sections.map((section, index) => (
          <article
            key={section.title}
            className="rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[11px] font-black leading-none text-[#DFFF1F]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-sm font-black uppercase leading-tight tracking-wide text-white">
                {section.title}
              </h3>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-300">{section.text}</p>
            {section.title.toLowerCase() === 'retiro' && <PickupPoints />}
          </article>
        ))}
      </div>

      <div className="relative shrink-0 bg-white/[0.03] px-5 py-4">
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-full bg-[#DFFF1F] px-4 py-3 text-sm font-black uppercase tracking-wide text-[#0e0e0e] transition-transform duration-150 active:scale-[0.98]"
        >
          Entendido
        </button>
      </div>
    </div>
  );
};

export default SaleConditionsPanel;
