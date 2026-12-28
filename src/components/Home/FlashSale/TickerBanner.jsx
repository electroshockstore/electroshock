import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import './ticker.css';

const DEFAULT_ITEMS = ['TIEMPO LIMITADO', 'STOCK LIMITADO', 'PRECIOS IRREPETIBLES'];
const TRACK_COPIES = [0, 1, 2, 3, 4, 5, 6, 7];
const CHIP_CUT = '[clip-path:polygon(6px_0,100%_0,100%_calc(100%_-_6px),calc(100%_-_6px)_100%,0_100%,0_6px)]';

const formatIndex = (index) => String(index + 1).padStart(2, '0');

const TickerItem = ({ text, index }) => (
  <span className="inline-flex items-center gap-2 whitespace-nowrap px-3.5 py-2.5 sm:gap-2.5 sm:px-5 sm:py-3">
    <span
      aria-hidden="true"
      className={`landing-pixel inline-flex items-center bg-[#0e0e0e] px-1.5 py-1 text-[9px] leading-none text-[#c8f519] sm:text-[10px] ${CHIP_CUT}`}
    >
      {formatIndex(index)}
    </span>
    <span className="font-landing text-[11px] font-black uppercase leading-none tracking-[0.16em] text-[#0e0e0e] sm:text-xs">
      {text}
    </span>
    <span aria-hidden="true" className="ml-1 flex items-center gap-1">
      <span className="h-3 w-px bg-[#0e0e0e]" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#0e0e0e]" />
    </span>
  </span>
);

TickerItem.propTypes = {
  text: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
};

const TickerBanner = ({ items = DEFAULT_ITEMS }) => {
  const [inView, setInView] = useState(true);
  const bannerRef = useRef(null);

  useEffect(() => {
    const node = bannerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={bannerRef}
      className="ticker relative flex overflow-hidden border-y border-[#0e0e0e]/10 bg-[#c8f519]"
    >
      <span aria-hidden="true" className="hero-scan pointer-events-none absolute inset-0" />

      <div
        className="ticker-track relative flex w-max cursor-default"
        style={{ animationPlayState: inView ? undefined : 'paused' }}
      >
        {TRACK_COPIES.map((copy) => (
          <div
            key={copy}
            className="flex w-max items-center"
            aria-hidden={copy > 0 || undefined}
          >
            {items.map((item, index) => (
              <TickerItem key={`${copy}-${index}`} text={item} index={index} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

TickerBanner.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string),
};

export default TickerBanner;
