import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

const DIGIT_FONT = "'Orbitron', 'Chakra Petch', ui-sans-serif, system-ui, sans-serif";

/**
 * TimerDigit — dígito del contador del Flash Sale (mobile).
 * Tile negro con glow lima (mismo lenguaje que el contador del landing).
 */
const TimerDigit = ({ value, label }) => {
  const fmt = String(value).padStart(2, '0');
  const [display, setDisplay] = useState(fmt);
  const [flipping, setFlipping] = useState(false);
  const prevRef = useRef(fmt);

  useEffect(() => {
    if (prevRef.current !== fmt) {
      setFlipping(true);
      const t = setTimeout(() => {
        setDisplay(fmt);
        setFlipping(false);
        prevRef.current = fmt;
      }, 120);
      return () => clearTimeout(t);
    }
  }, [fmt]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flash-timer-tile flex h-[56px] w-[46px] items-center justify-center sm:h-[68px] sm:w-[54px]">
        <span
          className={`relative z-10 font-black leading-none text-white tabular-nums text-[28px] sm:text-[34px] select-none transition-opacity duration-[120ms] ${
            flipping ? 'opacity-30' : 'opacity-100'
          }`}
          style={{
            fontFamily: DIGIT_FONT,
            textShadow: '0 0 12px rgba(200,245,25,0.45)',
          }}
        >
          {display}
        </span>
      </div>

      <span className="landing-mono text-[9px] font-black uppercase tracking-[0.22em] text-[#0e0e0e]">
        {label}
      </span>
    </div>
  );
};

TimerDigit.propTypes = {
  value: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
};

export default TimerDigit;
