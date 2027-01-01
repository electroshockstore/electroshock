import { Clock, MapPin } from 'lucide-react';
import { saleConditions } from '../../data/saleConditions';
import { PICKUP_POINTS_DATA } from '../../data/pickupPoints';
import { getWeekendNote } from '../../utils/pickupSchedule';

const PickupPoints = () => (
  <ul className="mt-4 space-y-3 border-l-2 border-black/10 pl-3">
    {PICKUP_POINTS_DATA.map((point) => {
      const weekendNote = getWeekendNote(point.days, point.weekendSchedule);
      return (
        <li
          key={point.id}
          className="border-2 border-[#0e0e0e] bg-white p-4 shadow-[3px_3px_0_0_rgba(14,14,14,0.3)]"
        >
          <div className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0e0e0e]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-landing text-xs font-black uppercase leading-tight tracking-[0.08em] text-[#0e0e0e]">
                {point.name}
              </p>
              <p className="mt-1 text-sm leading-snug text-gray-600">{point.address}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1.5 border border-black/10 bg-[#f6f6f6] px-2 py-1 font-landing text-[10px] font-black uppercase tracking-[0.08em] text-[#0e0e0e]">
                  <Clock className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                  {point.days} · {point.schedule}
                </span>
                {weekendNote && (
                  <span className="inline-flex items-center border border-black/10 bg-[#f6f6f6] px-2 py-1 font-landing text-[10px] font-black uppercase tracking-[0.08em] text-[#0e0e0e]">
                    Fin de semana: {weekendNote}
                  </span>
                )}
              </div>
            </div>
          </div>
        </li>
      );
    })}
  </ul>
);

const ConditionsList = () => (
  <ol className="mt-8 space-y-3">
    {saleConditions.sections.map((section, index) => (
      <li
        key={section.title}
        className="flex gap-4 border-2 border-[#0e0e0e] bg-[#f6f6f6] px-4 py-4 shadow-[8px_8px_0_0_rgba(14,14,14,0.3)] sm:gap-6 sm:px-6"
      >
        <span
          aria-hidden="true"
          className="w-8 shrink-0 font-landing text-xs font-black tracking-[0.1em] text-[#0e0e0e]/60 sm:w-12 sm:text-sm"
        >
          {String(index + 1).padStart(2, '0')} /
        </span>
        <div className="min-w-0">
          <h3 className="font-sans text-lg font-black uppercase leading-tight tracking-tight text-[#0e0e0e] sm:text-xl">
            {section.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-600 sm:text-base">
            {section.text}
          </p>
          {section.points && <PickupPoints />}
        </div>
      </li>
    ))}
  </ol>
);

export default ConditionsList;
