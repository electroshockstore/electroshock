import { memo } from 'react';
import { Calendar, Clock } from 'lucide-react';

const ScheduleGrid = memo(({ days, schedule, weekendSchedule }) => {
  return (
    <div className="schedule-block-premium-fluid space-y-3">
      {/* Bloques flotantes */}
      <div className="flex flex-wrap gap-2.5">
        {/* Días */}
        <div className="schedule-item-fluid flex-1 min-w-[140px]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] shadow-[2px_2px_0_0_rgba(14,14,14,0.3)]">
              <Calendar className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">Días</p>
              <p className="truncate text-sm font-extrabold leading-tight text-[#0e0e0e]">{days}</p>
            </div>
          </div>
        </div>

        {/* Horario */}
        <div className="schedule-item-fluid flex-1 min-w-[120px]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] shadow-[2px_2px_0_0_rgba(14,14,14,0.3)]">
              <Clock className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">Horario</p>
              <p className="truncate text-sm font-extrabold leading-tight text-[#0e0e0e]">{schedule}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Fines de semana */}
      {weekendSchedule && (
        <div className={`weekend-block-fluid ${weekendSchedule === 'NO' ? 'weekend-closed' : 'weekend-open'}`}>
          <div className="flex items-center gap-3 p-3.5">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e]">
              <Calendar className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">Fines de Semana</p>
              <p className={`text-sm font-extrabold ${weekendSchedule === 'NO' ? 'text-[#e11d48]' : 'text-[#0e0e0e]'}`}>
                {weekendSchedule}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

ScheduleGrid.displayName = 'ScheduleGrid';

export default ScheduleGrid;
