import { memo, useState, useRef, useEffect } from 'react';
import MotionReveal from '../ui/MotionReveal';
import TextMotion from '../ui/TextMotion';
import EnergyRule from '../ui/EnergyRule';
import PickupPointCard from './PickupPointCard';

const PickupPointsGrid = memo(({ pickupPoints }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let cardWidth = 0;
    const measure = () => {
      const card = container.firstElementChild;
      cardWidth = card ? card.offsetWidth + (parseFloat(getComputedStyle(container).columnGap) || 0) : 0;
    };
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(container);
    window.addEventListener('resize', measure, { passive: true });
    const handleScroll = () => {
      if (!cardWidth) return;
      const index = Math.round(container.scrollLeft / cardWidth);
      setActiveIndex((current) => {
        const next = Math.max(0, Math.min(index, pickupPoints.length - 1));
        return next === current ? current : next;
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      container.removeEventListener('scroll', handleScroll);
    };
  }, [pickupPoints.length]);

  return (
    <div className="w-full">
      <MotionReveal animation="fade-in" duration={0.6}>
        <div className="text-left md:text-center mb-8 md:mb-12 px-4 md:px-0">
          <h2 className="mb-6 md:hidden font-black uppercase leading-[0.95] tracking-[-0.03em] text-[#0e0e0e] text-[2rem]">
            <TextMotion variant="words" when="view">Elegí el que te</TextMotion><br />{' '}
            <span className="inline-block bg-[#c8f519] px-2 py-0.5 shadow-[4px_4px_0_0_#0e0e0e]">
              <TextMotion variant="words" when="view" delay={70}>quede más cómodo</TextMotion>
            </span>
          </h2>
          <EnergyRule className="mx-auto mb-4 w-24 text-[#0e0e0e] md:hidden" />

          <div className="hidden md:block">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="hero-square" aria-hidden="true" />
              <span className="font-landing bg-[#0e0e0e] px-4 py-1.5 text-sm font-black uppercase tracking-[0.14em] text-[#c8f519] shadow-[4px_4px_0_0_rgba(14,14,14,0.25)]">
                Puntos de retiro
              </span>
              <span className="hero-square" aria-hidden="true" />
            </div>

            <h2 className="font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#0e0e0e] text-[clamp(2.3rem,4.2vw,3.6rem)] px-4">
              <TextMotion variant="words" when="view">Elegí el que te</TextMotion>{' '}
              <span className="inline-block bg-[#c8f519] px-2.5 py-0.5 shadow-[5px_5px_0_0_#0e0e0e]">
                <TextMotion variant="words" when="view" delay={70}>quede más cómodo</TextMotion>
              </span>
            </h2>
            <p className="font-landing mt-3 text-[12px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/50">
              {String(pickupPoints.length).padStart(2, '0')} · {pickupPoints.length} ubicaciones · Sin local físico
            </p>
            <EnergyRule className="mx-auto mt-4 w-32 text-[#0e0e0e]" />
          </div>
        </div>
      </MotionReveal>

      <MotionReveal animation="fade-in" duration={0.7} delay={0.2}>
        <div className="md:hidden">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-5 pl-5 pr-16 pb-2"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {pickupPoints.map((point) => (
              <div 
                key={point.id} 
                className="flex-shrink-0 w-[82vw] snap-start"
              >
                <PickupPointCard point={point} />
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {pickupPoints.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const container = scrollContainerRef.current;
                  if (container) {
                    const card = container.firstElementChild;
                    const cardWidth = card ? card.offsetWidth + (parseFloat(getComputedStyle(container).columnGap) || 0) : 0;
                    container.scrollTo({
                      left: index * cardWidth,
                      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 'instant' : 'smooth'
                    });
                  }
                }}
                className={`h-2 transition-all duration-[350ms] ${
                  index === activeIndex 
                    ? 'w-8 bg-[#0e0e0e]' 
                    : 'w-2 bg-[#0e0e0e]/25 hover:bg-[#0e0e0e]/40'
                }`}
                aria-label={`Ir al punto ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-8">
          {pickupPoints.map((point) => (
            <PickupPointCard key={point.id} point={point} />
          ))}
        </div>
      </MotionReveal>
    </div>
  );
});

PickupPointsGrid.displayName = 'PickupPointsGrid';

export default PickupPointsGrid;
