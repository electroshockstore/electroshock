import { memo } from 'react';
import { MessageCircle } from 'lucide-react';
import SecurityFeatures from '../SecurityFeatures';
import ScheduleGrid from '../ScheduleGrid';
import CardBackground from './CardBackground';
import PointBadge from './PointBadge';
import CardImage from './CardImage';
import LocationInfo from './LocationInfo';
import LocationMap from './LocationMap';
import MapButton from './MapButton';

const waLink = (pointName) =>
  `https://wa.me/541125718382?text=${encodeURIComponent(`Hola, quiero coordinar el retiro en ${pointName}`)}`;

const PickupPointCard = memo(({ point }) => {
  return (
    <div className="h-full font-sans pickup-card-wrapper">
<div className="pickup-card-premium group relative h-full flex flex-col overflow-hidden transition-all duration-[350ms] ease-emphasized">

        <CardBackground pointId={point.id} />

        <div className="relative flex-shrink-0">
          <CardImage image={point.image} name={point.name} index={point.id} />
          <PointBadge pointId={point.id} />
          <LocationInfo name={point.name} address={point.address} index={point.id} />
        </div>

        <div className="relative flex-1 flex flex-col gap-3 p-4 lg:gap-4 lg:p-5">

          <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-5">
            <div className="flex flex-col gap-3 lg:gap-4">
              <SecurityFeatures security={point.security} />

              <ScheduleGrid
                days={point.days}
                schedule={point.schedule}
                weekendSchedule={point.weekendSchedule}
              />
            </div>

            <LocationMap map={point.map} name={point.name} mapUrl={point.mapUrl} />
          </div>

          <div className="flex-1 min-h-[4px]" />

          <div
            aria-hidden="true"
            className="hidden border-t-2 border-dashed border-[#0e0e0e]/20 lg:block"
          />

          <div className="flex flex-col gap-2.5 xl:grid xl:grid-cols-2 xl:gap-4">
            <MapButton mapUrl={point.mapUrl} />

            <a
              href={waLink(point.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-landing group/wa flex items-center justify-center gap-2 border-2 border-[#0e0e0e] bg-transparent px-3 py-3.5 text-[10px] font-black uppercase tracking-[0.1em] text-[#0e0e0e] transition-all duration-150 hover:bg-[#0e0e0e] hover:text-[#c8f519] sm:py-4 sm:text-[11px] sm:tracking-[0.14em]"
            >
              <MessageCircle className="h-4 w-4 flex-shrink-0 transition-transform duration-200 group-hover/wa:-rotate-12" strokeWidth={2.5} aria-hidden="true" />
              Coordinar por WhatsApp
            </a>
          </div>

        </div>
      </div>
    </div>
  );
});

PickupPointCard.displayName = 'PickupPointCard';

export default PickupPointCard;
