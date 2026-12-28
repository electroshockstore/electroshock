import { memo } from 'react';
import { Navigation } from 'lucide-react';
import { OSM_ATTRIBUTION_URL } from '../../../utils/staticMap';

const LocationMap = memo(({
  map,
  name,
  mapUrl,
  compact = false,
  markerAligned = false,
  aspectClassName = 'aspect-[16/10]',
}) => {
  const attribution = (
    <a
      href={OSM_ATTRIBUTION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={
        compact
          ? 'absolute bottom-1.5 right-1.5 z-10 border border-[#0e0e0e]/20 bg-white/90 px-1 py-0.5 font-landing text-[8px] font-bold uppercase leading-none tracking-[0.04em] text-[#0e0e0e]/70 shadow-[1px_1px_0_0_rgba(14,14,14,0.25)] underline-offset-2 transition-colors duration-150 hover:text-[#0e0e0e] hover:underline'
          : 'font-landing text-[9px] font-bold uppercase tracking-[0.06em] text-[#0e0e0e]/35 underline-offset-2 transition-colors duration-150 hover:text-[#0e0e0e]/70 hover:underline'
      }
    >
      © OpenStreetMap
    </a>
  );

  return (
    <div className="location-map relative flex flex-col">
      {!compact && (
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-landing flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
            <span aria-hidden="true" className="h-2 w-2 bg-[#c8f519] ring-1 ring-[#0e0e0e]" />
            Ubicación
          </span>
          {attribution}
        </div>
      )}

      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ubicación de ${name} en Google Maps`}
        className={`location-map-frame group/map relative block overflow-hidden border-2 border-[#0e0e0e] bg-[#d8d8d8] shadow-[4px_4px_0_0_#0e0e0e] transition-transform duration-150 ease-out hover:translate-x-[1px] hover:translate-y-[1px] ${aspectClassName}`}
      >
        <div
          aria-hidden="true"
          className={`location-map-mosaic pointer-events-none absolute left-1/2 top-1/2 grid aspect-square w-full -translate-x-1/2 grid-cols-2 grid-rows-2 ${
            markerAligned ? '' : '-translate-y-1/2'
          }`}
          style={markerAligned ? { transform: `translate(-50%, -${map.marker.y})` } : undefined}
        >
          {map.tiles.map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              draggable="false"
              className="location-map-tile h-full w-full object-cover"
            />
          ))}
          <span
            className="location-map-marker absolute z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2"
            style={{ left: map.marker.x, top: map.marker.y }}
          >
            <span aria-hidden="true" className="location-map-ring absolute inset-[-6px] border border-[#0e0e0e]/45" />
            <span aria-hidden="true" className="location-map-pin absolute inset-0 rotate-45 border-2 border-[#0e0e0e] bg-[#c8f519] shadow-[2px_2px_0_0_rgba(14,14,14,0.4)]" />
          </span>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#c8f519] opacity-0 transition-opacity duration-200 group-hover/map:opacity-100"
        />

        <span
          className={`font-landing pointer-events-none absolute inline-flex items-center border border-[#0e0e0e] bg-white/95 font-black uppercase text-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e] ${
            compact
              ? 'bottom-1.5 left-1.5 gap-1 px-1.5 py-0.5 text-[8px] tracking-[0.08em]'
              : 'bottom-2 left-2 gap-1.5 px-2 py-1 text-[9px] tracking-[0.14em]'
          }`}
        >
          <Navigation className={compact ? 'h-2.5 w-2.5' : 'h-3 w-3'} strokeWidth={2.75} aria-hidden="true" />
          Ver en Maps
        </span>
      </a>

      {compact && attribution}
    </div>
  );
});

LocationMap.displayName = 'LocationMap';

export default LocationMap;
