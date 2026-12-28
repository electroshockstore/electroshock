import { memo } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { getWeekendNote } from '../../utils/pickupSchedule';

const ScheduleGrid = memo(({ days, schedule, weekendSchedule }) => {
  const weekendNote = getWeekendNote(days, weekendSchedule);

  return (
    <div className="schedule-block-premium-fluid space-y-2.5">
      <div className="grid grid-cols-2 gap-2.5">
        <div className="schedule-item-fluid min-w-0">
          <div className="mb-2 flex h-8 w-8 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] shadow-[2px_2px_0_0_rgba(14,14,14,0.3)]">
            <Calendar className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} aria-hidden="true" />
          </div>
          <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">Días</p>
          <p className="text-[13px] font-extrabold leading-snug text-[#0e0e0e] sm:text-sm">{days}</p>
        </div>

        <div className="schedule-item-fluid min-w-0">
          <div className="mb-2 flex h-8 w-8 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e] shadow-[2px_2px_0_0_rgba(14,14,14,0.3)]">
            <Clock className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} aria-hidden="true" />
          </div>
          <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">Horario</p>
          <p className="text-[13px] font-extrabold leading-snug text-[#0e0e0e] sm:text-sm">{schedule}</p>
        </div>
      </div>

      {weekendNote && (
        <div className={`weekend-block-fluid ${weekendNote === 'NO' ? 'weekend-closed' : 'weekend-open'}`}>
          <div className="flex items-start gap-3 p-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center border border-[#0e0e0e] bg-[#0e0e0e]">
              <Calendar className="h-4 w-4 text-[#c8f519]" strokeWidth={2.5} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-landing mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/50">Fines de Semana</p>
              <p className={`text-[13px] font-extrabold leading-snug sm:text-sm ${weekendNote === 'NO' ? 'text-[#e11d48]' : 'text-[#0e0e0e]'}`}>
                {weekendNote}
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
