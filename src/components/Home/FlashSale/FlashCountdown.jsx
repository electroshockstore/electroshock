import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Zap } from 'lucide-react';
import './flashCountdown.css';

const pad = (n) => String(n).padStart(2, '0');
const BAR_SEGMENTS = 24;

const FlipTile = ({ value, label, isSeconds = false, isSm = false, hideLabel = false }) => {
  const formatted = pad(value);
  const prevRef = useRef(formatted);
  const [flipKey, setFlipKey] = useState(0);
  const [displayPair, setDisplayPair] = useState({ prev: formatted, curr: formatted });

  useEffect(() => {
    if (prevRef.current === formatted) return;
    const prev = prevRef.current;
    prevRef.current = formatted;
    setDisplayPair({ prev, curr: formatted });
    setFlipKey((k) => k + 1);
  }, [formatted]);

  const surfaceClass = isSeconds
    ? 'bg-[#c8f519] text-[#0e0e0e]'
    : 'bg-[#0e0e0e] text-[#c8f519]';

  const cardHeight = isSm ? 'h-[68px]' : 'h-16';
  const numSize = isSm ? 'text-[28px]' : 'text-[30px]';

  const renderHalf = (text, half) => (
    <div
      className={`relative flex h-1/2 w-full overflow-hidden ${surfaceClass} ${
        half === 'top' ? 'items-end' : 'items-start'
      }`}
    >
      <span
        className={`flash-tile__digit w-full text-center font-landing font-black leading-none tracking-[-0.04em] tabular-nums ${numSize} ${
          isSeconds ? 'flash-tile__digit--seconds' : ''
        } ${half === 'top' ? 'translate-y-1/2' : '-translate-y-1/2'}`}
      >
        {text}
      </span>
      {half === 'top' && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1px] ${
            isSeconds ? 'bg-black/20' : 'bg-white/15'
          }`}
        />
      )}
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      <div
        className={`flash-tile__box relative w-full ${cardHeight} ${
          isSeconds ? 'flash-tile__box--seconds' : ''
        }`}
      >
        <div className="relative flex h-full w-full flex-col overflow-hidden [perspective:520px]">
          {/* Base estática: mitad superior nueva + mitad inferior anterior */}
          <div className="relative flex h-full w-full flex-col overflow-hidden">
            {renderHalf(displayPair.curr, 'top')}
            {renderHalf(displayPair.curr, 'bottom')}
          </div>

          {/* Solapa superior que cae de 0deg a -90deg */}
          {flipKey > 0 && (
            <div
              key={`top-${flipKey}`}
              aria-hidden="true"
              className="flip-top-leaf pointer-events-none absolute inset-x-0 top-0 h-1/2 origin-bottom [backface-visibility:hidden]"
            >
              {renderHalf(displayPair.prev, 'top')}
            </div>
          )}

          {/* Solapa inferior que se abre de 90deg a 0deg */}
          {flipKey > 0 && (
            <div
              key={`bot-${flipKey}`}
              aria-hidden="true"
              className="flip-bottom-leaf pointer-events-none absolute inset-x-0 bottom-0 h-1/2 origin-top [backface-visibility:hidden]"
            >
              {renderHalf(displayPair.curr, 'bottom')}
            </div>
          )}
        </div>

        {/* Trama y acentos técnicos sobre las esquinas que quedan rectas */}
        <span aria-hidden="true" className="flash-tile__hatch pointer-events-none absolute inset-0 z-10" />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-[3px] top-[3px] z-20 h-1.5 w-1.5 ${
            isSeconds ? 'bg-[#0e0e0e]' : 'bg-[#c8f519]'
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[3px] left-[3px] z-20 h-1.5 w-1.5 ${
            isSeconds ? 'bg-[#0e0e0e]' : 'bg-[#c8f519]/75'
          }`}
        />
      </div>

      <span
        className={
          hideLabel
            ? 'sr-only'
            : `mt-1.5 font-landing font-black uppercase tracking-[0.18em] ${
                isSm ? 'text-[9px]' : 'text-[10px]'
              } ${isSeconds ? 'text-[#0e0e0e]' : 'text-[#0e0e0e]/60'}`
        }
      >
        {label}
      </span>
    </div>
  );
};

FlipTile.propTypes = {
  value: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  isSeconds: PropTypes.bool,
  isSm: PropTypes.bool,
  hideLabel: PropTypes.bool,
};

const FlashCountdown = ({ timeLeft, size = 'md', showLabel = false, fluid = false, hideLabels = false }) => {
  const isSm = size === 'sm';
  const units = [
    ['días', timeLeft.days],
    ['horas', timeLeft.hours],
    ['min', timeLeft.minutes],
    ['seg', timeLeft.seconds],
  ];

  const progress = Math.max(0, Math.min(100, (timeLeft.minuteRatio ?? timeLeft.remainingRatio ?? 0) * 100));
  const percent = Math.round(progress);
  const activeSegments = Math.round((progress / 100) * BAR_SEGMENTS);
  // Mobile (compact): sin rótulos ni textos extra; el porcentaje va dentro de la barra.
  const inlinePercent = hideLabels || isSm;

  return (
    <div className={fluid ? 'w-full' : isSm ? 'w-[310px] max-w-full' : 'w-full max-w-[390px]'}>
      {!hideLabels && (!isSm || showLabel) && (
        <p className={`mb-2 flex items-center gap-2 font-landing font-black uppercase tracking-[0.18em] text-[#0e0e0e]/70 ${isSm ? 'text-[10px]' : 'text-[11px]'}`}>
          <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#0e0e0e]" />
          <span>Termina en</span>
          <span aria-hidden="true" className="h-px flex-1 bg-black/20" />
        </p>
      )}

      <div
        role="timer"
        aria-label="Tiempo restante de la oferta"
        className={`grid grid-cols-4 ${isSm ? 'gap-2' : 'gap-2.5'}`}
      >
        {units.map(([label, value]) => (
          <FlipTile
            key={label}
            label={label}
            value={value}
            isSeconds={label === 'seg'}
            isSm={isSm}
            hideLabel={hideLabels}
          />
        ))}
      </div>

      <div className="mt-2">
        {!hideLabels && (
          <div className="mb-2 flex items-center justify-between gap-2 font-landing text-[10px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#0e0e0e]" />
              Tiempo restante
            </span>
            <span className="inline-flex items-center gap-1 border-2 border-[#0e0e0e] bg-[#c8f519] px-1.5 py-0.5 leading-none tracking-[0.08em] text-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e]">
              <Zap size={9} fill="currentColor" strokeWidth={2.5} aria-hidden="true" />
              <span className="tabular-nums">{percent}%</span>
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className={`flex w-full items-stretch gap-[2px] border-2 border-[#0e0e0e] bg-[#0e0e0e] p-[2px] ${
            inlinePercent ? 'h-5' : 'h-4'
          }`}
        >
          <div className="flex min-w-0 flex-1 items-stretch gap-[2px]">
            {Array.from({ length: BAR_SEGMENTS }, (_, index) => {
              const active = index < activeSegments;
              const isHead = active && index === activeSegments - 1;
              return (
                <span
                  key={index}
                  data-bar-segment
                  data-active={active ? 'true' : 'false'}
                  className={`min-w-0 flex-1 transition-colors duration-300 motion-reduce:transition-none perf-low:transition-none ${
                    active
                      ? `bg-[#c8f519]${isHead ? ' shadow-[0_0_8px_rgba(200,245,25,0.65)]' : ''}`
                      : 'bg-white/[0.12]'
                  }`}
                />
              );
            })}
          </div>
          {inlinePercent && (
            <span
              data-flash-percent
              className="flex shrink-0 items-center gap-1 bg-[#c8f519] px-1.5 font-landing text-[10px] font-black leading-none tracking-[0.04em] text-[#0e0e0e] tabular-nums"
            >
              <Zap size={9} fill="currentColor" strokeWidth={2.5} />
              {percent}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

FlashCountdown.propTypes = {
  timeLeft: PropTypes.shape({
    days: PropTypes.number.isRequired,
    hours: PropTypes.number.isRequired,
    minutes: PropTypes.number.isRequired,
    seconds: PropTypes.number.isRequired,
    remainingRatio: PropTypes.number,
    minuteRatio: PropTypes.number,
  }).isRequired,
  size: PropTypes.oneOf(['md', 'sm']),
  showLabel: PropTypes.bool,
  fluid: PropTypes.bool,
  hideLabels: PropTypes.bool,
};

export default FlashCountdown;
