import { memo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CalendarClock, Calendar, ChevronRight } from 'lucide-react';
import LocationMap from '../PuntosRetiro/PickupPointCard/LocationMap';
import { getWeekendNote } from '../../utils/pickupSchedule';

const PickupPointOption = memo(({ point, index, isSelected, onSelect }) => {
  const label = String(point.id).padStart(2, '0');
  const weekendNote = getWeekendNote(point.days, point.weekendSchedule);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.06, 0.24), duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`pr-light group relative flex w-full flex-col overflow-hidden border-[3px] border-[#0e0e0e] transition-all duration-200 ${
        isSelected
          ? 'translate-x-[3px] translate-y-[3px] bg-white shadow-[3px_3px_0_0_#c8f519]'
          : 'bg-[#f6f6f6] shadow-[6px_6px_0_0_#0e0e0e] hover:bg-white'
      }`}
    >
      {isSelected && (
        <span className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1.5 bg-[#c8f519]" aria-hidden="true" />
      )}

      <div className="relative h-24 flex-shrink-0 overflow-hidden border-b-[3px] border-[#0e0e0e]">
        <img
          src={point.image}
          alt={point.name}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,5,8,0.95)_0%,rgba(5,5,8,0.6)_45%,rgba(0,0,0,0.1)_100%)]"
        />

        <span className="absolute left-3 top-2 z-10 inline-flex items-center gap-1.5 border border-[#0e0e0e] bg-[#0e0e0e] px-2 py-0.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#c8f519]" />
          <span className="font-landing text-[9px] font-black uppercase tracking-[0.12em] text-white">
            Punto {point.id}
          </span>
        </span>

        {isSelected ? (
          <span className="absolute right-3 top-2 z-10 border border-[#0e0e0e] bg-[#c8f519] px-2 py-0.5 font-landing text-[9px] font-black uppercase tracking-[0.08em] text-[#0e0e0e]">
            ✓ Elegido
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="landing-pixel absolute right-3 top-0 text-3xl leading-none text-white/30"
          >
            {label}
          </span>
        )}

        <div className="absolute inset-x-3 bottom-2 z-10">
          <div className="mb-0.5 flex items-center gap-2">
            <span className="h-[3px] w-7 bg-[#c8f519]" aria-hidden="true" />
            <span className="font-landing text-[9px] font-black uppercase tracking-[0.18em] text-[#c8f519] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              FV—{label} · Zona Sur
            </span>
          </div>
          <h4 className="ppc-title font-display text-xl font-extrabold uppercase leading-[0.95] tracking-[-0.5px] text-white sm:text-2xl">
            {point.name}
          </h4>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-3">
        <div className="flex items-start gap-2 border-2 border-[#0e0e0e] bg-white px-2.5 py-1.5 shadow-[3px_3px_0_0_#0e0e0e]">
          <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#0e0e0e]" strokeWidth={2.5} aria-hidden="true" />
          <p className="font-landing text-[11px] font-bold leading-snug text-[#0a1024]">{point.address}</p>
        </div>

        <div className="schedule-item-fluid pickup-modal-info">
          <div className="flex items-start gap-2.5">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] shadow-[2px_2px_0_0_rgba(14,14,14,0.3)]">
              <CalendarClock className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">
                Días y horario
              </p>
              <p className="text-[13px] font-extrabold leading-snug text-[#0e0e0e] sm:text-sm">
                {point.days} · {point.schedule}
              </p>
            </div>
          </div>
        </div>

        {weekendNote && (
          <div className={`weekend-block-fluid ${weekendNote === 'NO' ? 'weekend-closed' : 'weekend-open'}`}>
            <div className="flex items-start gap-2.5 p-2">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e]">
                <Calendar className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">
                  Fines de semana
                </p>
                <p className={`text-[13px] font-extrabold leading-snug sm:text-sm ${weekendNote === 'NO' ? 'text-[#e11d48]' : 'text-[#0e0e0e]'}`}>
                  {weekendNote}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="relative z-20">
          <LocationMap
            map={point.map}
            name={point.name}
            mapUrl={point.mapUrl}
            compact
            markerAligned
            aspectClassName="aspect-[5/2] lg:aspect-[7/2]"
          />
        </div>
      </div>

      <div
        className={`mt-auto flex items-center justify-between gap-2 border-t-[3px] border-[#0e0e0e] px-3 py-2 sm:px-4 ${
          isSelected ? 'bg-[#c8f519]' : 'bg-[#0e0e0e]'
        }`}
      >
        <span
          className={`font-landing text-[10px] font-black uppercase tracking-[0.14em] sm:text-[11px] ${
            isSelected ? 'text-[#0e0e0e]' : 'text-[#f6f6f6]'
          }`}
        >
          {isSelected ? 'Punto seleccionado' : 'Elegir este punto'}
        </span>
        <ChevronRight
          className={`h-4 w-4 ${isSelected ? 'text-[#0e0e0e]' : 'text-[#c8f519]'}`}
          strokeWidth={3}
          aria-hidden="true"
        />
      </div>

      <button
        type="button"
        onClick={() => onSelect(point)}
        aria-label={isSelected ? `${point.name} seleccionado` : `Elegir ${point.name}`}
        className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#c8f519]"
      />
    </motion.article>
  );
});

PickupPointOption.displayName = 'PickupPointOption';

export default PickupPointOption;
