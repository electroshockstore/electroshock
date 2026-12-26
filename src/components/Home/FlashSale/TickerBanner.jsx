import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const TickerBanner = ({ items = ['TIEMPO LIMITADO', 'STOCK LIMITADO', 'PRECIOS IRREPETIBLES'] }) => {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const bannerRef = useRef(null);
  useEffect(() => {
    if (!bannerRef.current || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(bannerRef.current);
    return () => observer.disconnect();
  }, []);
  const TickerItem = ({ text }) => (
    <span className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6">
      <span className="font-sans text-[11px] sm:text-xs font-black tracking-[0.2em] uppercase text-[#09090d]">
        {text}
      </span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#09090d" strokeWidth="2.5" className="opacity-30">
        <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
      </svg>
    </span>
  );

  return (
    <div ref={bannerRef} className="relative bg-cyber-lime py-3 sm:py-3.5 overflow-hidden flex border-y border-[#09090d]/10">
      <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-cyber-lime to-transparent pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-cyber-lime to-transparent pointer-events-none" />
      
      <div className="flex w-max animate-ticker hover:[animation-play-state:paused] cursor-default" style={{ animationPlayState: paused || !inView ? 'paused' : undefined }}>
        <div className="flex items-center w-max">
          {items.map((item, i) => <TickerItem key={`g1-${i}`} text={item} />)}
        </div>
        <div aria-hidden="true" className="flex items-center w-max">
          {items.map((item, i) => <TickerItem key={`g2-${i}`} text={item} />)}
        </div>
        <div aria-hidden="true" className="flex items-center w-max">
          {items.map((item, i) => <TickerItem key={`g3-${i}`} text={item} />)}
        </div>
        <div aria-hidden="true" className="flex items-center w-max">
          {items.map((item, i) => <TickerItem key={`g4-${i}`} text={item} />)}
        </div>
      </div>

      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reanudar texto en movimiento' : 'Pausar texto en movimiento'} aria-pressed={paused} className="absolute right-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-cyber-lime text-[#09090d] focus-visible:outline focus-visible:outline-2 motion-reduce:hidden">
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>

      <style>{`
        @keyframes ticker {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ticker { animation: none; }
        }
        .animate-ticker {
          animation: ticker 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

TickerBanner.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string),
};

export default TickerBanner;
