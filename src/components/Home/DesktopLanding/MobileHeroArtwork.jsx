import { useLayoutEffect, useRef } from 'react';
import HeroPicture from './HeroPicture';

// Measure only on layout changes. The artwork then scrolls with the hero.
const MobileHeroArtwork = () => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const artwork = ref.current;
    const runway = artwork?.closest('.hero-runway');
    const stage = runway?.querySelector('.m-hero-stage');
    const title = stage?.querySelector('.hero-title');
    if (!artwork || !runway || !stage || !title) return undefined;

    const measure = () => {
      const stageRect = stage.getBoundingClientRect();
      const titleRect = title.getBoundingClientRect();
      const runwayRect = runway.getBoundingClientRect();
      // Let the cloud base overlap the decorative top of the step cards.
      const overlap = Math.min(120, Math.max(56, window.innerWidth * 0.18));
      const span = stageRect.bottom - titleRect.top + overlap;
      if (span <= 0) return;
      const height = span / 0.96;
      artwork.style.setProperty('--hero-art-top', `${titleRect.top - runwayRect.top - height * 0.04}px`);
      artwork.style.setProperty('--hero-art-height', `${height}px`);
    };

    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(stage);
    observer?.observe(title);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div ref={ref} className="mobile-hero-art-layer pointer-events-none absolute inset-x-0 z-[5] overflow-hidden lg:hidden" aria-hidden="true">
      <div className="mobile-hero-art absolute">
        <div className="mobile-hero-art__entrance">
          <HeroPicture
            sizes="(max-width: 639px) 120vw, 62vw"
            imgClassName="hero-fist-img h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default MobileHeroArtwork;
