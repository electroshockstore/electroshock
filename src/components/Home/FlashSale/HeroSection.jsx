import PropTypes from 'prop-types';
import TimerDigit from './TimerDigit';

/**
 * HeroSection — encabezado del Flash Sale mobile.
 *
 * Distribución (según la referencia): badge + título "OFERTAS / RELÁMPAGO"
 * arriba a la izquierda, timer abajo a la derecha con la etiqueta
 * "TERMINA EN" alineada al borde. Sin elementos de más.
 */
const HeroSection = ({ timeLeft }) => {
  return (
    <div className="relative overflow-hidden px-4 pt-7 pb-8">
      <div className="relative z-10 flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-8">
        {/* Izquierda: badge + título */}
        <div className="min-w-0 flex-1">
          {/* Badge */}
          <div
            className="mb-4 inline-flex items-center gap-2 bg-[#c8f519] px-3 py-1.5 landing-mono text-[9px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]"
            style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 0 100%)' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0e0e0e] motion-reduce:animate-none animate-pulse" />
            Ofertas relámpago
          </div>

          {/* Título */}
          <h2 className="font-black italic uppercase leading-[0.86] tracking-[-0.04em] text-[#0e0e0e]">
            <span className="block text-5xl sm:text-6xl">OFERTAS</span>
            <span className="flash-title-glow block text-5xl sm:text-6xl">RELÁMPAGO</span>
          </h2>
        </div>

        {/* Derecha: timer (alineado al borde) */}
        <div className="flex w-full shrink-0 flex-col items-end gap-3 md:w-auto">
          <div className="flex items-center gap-2 self-end">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8f519] ring-1 ring-[#0e0e0e]/30 motion-reduce:animate-none animate-pulse" />
            <span className="landing-mono text-[11px] font-black uppercase tracking-[0.28em] text-[#0e0e0e]">
              Termina en
            </span>
          </div>

          <div className="flex items-end gap-1.5 sm:gap-2">
            <TimerDigit value={timeLeft.days} label="Días" />
            <span className="mb-6 self-end text-xl font-black leading-none text-[#0e0e0e] sm:mb-7 sm:text-2xl">
              :
            </span>
            <TimerDigit value={timeLeft.hours} label="Hrs" />
            <span className="mb-6 self-end text-xl font-black leading-none text-[#0e0e0e] sm:mb-7 sm:text-2xl">
              :
            </span>
            <TimerDigit value={timeLeft.minutes} label="Min" />
            <span className="mb-6 self-end text-xl font-black leading-none text-[#0e0e0e] sm:mb-7 sm:text-2xl">
              :
            </span>
            <TimerDigit value={timeLeft.seconds} label="Seg" />
          </div>
        </div>
      </div>
    </div>
  );
};

HeroSection.propTypes = {
  timeLeft: PropTypes.shape({
    days: PropTypes.number.isRequired,
    hours: PropTypes.number.isRequired,
    minutes: PropTypes.number.isRequired,
    seconds: PropTypes.number.isRequired,
  }).isRequired,
};

export default HeroSection;
