import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { getAppScroller } from '../../../context/ScrollContext';

const FIST_ASPECT = 1264 / 843;

const LandingCenterpiece = () => {
  const topMV = useMotionValue(0);
  const scaleMV = useMotionValue(1);

  const smoothTop = useSpring(topMV, {
    stiffness: 80,
    damping: 20,
    mass: 0.7,
  });
  const smoothScale = useSpring(scaleMV, {
    stiffness: 110,
    damping: 22,
  });

  const raf = useRef(0);

  useEffect(() => {
    const scroller = getAppScroller();
    if (!scroller) return;

    const update = () => {
      const sections = Array.from(
        scroller.querySelectorAll('[data-landing-sections] > section')
      );
      if (!sections.length) return;

      const vh = scroller.clientHeight;
      const viewCenter = vh / 2;

      let best = null;
      let bestDist = Infinity;
      sections.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        if (r.height < 2) return;

        const offset = parseFloat(s.dataset.centerpiece) || 0.5;
        const center = r.top + r.height * offset;
        const dist = Math.abs(center - viewCenter);

        if (dist < bestDist) {
          bestDist = dist;
          best = { center, index: i };
        }
      });

      if (!best) return;

      topMV.set(best.center);
      scaleMV.set(best.index === 0 ? 1 : 0.5);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, [topMV, scaleMV]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        className="absolute left-1/2"
        style={{ top: smoothTop, x: '-50%', y: '-50%', scale: smoothScale }}
      >
        <div
          className="relative"
          style={{ aspectRatio: FIST_ASPECT, height: 'min(116vh, 64vw)' }}
        >
          <picture className="contents">
            <source
              type="image/avif"
              srcSet="/images/hero/herologo-640.avif 640w, /images/hero/herologo-960.avif 960w, /images/hero/herologo-1264.avif 1264w"
              sizes="96vw"
            />
            <img
              src="/images/hero/herologo-960.webp"
              srcSet="/images/hero/herologo-640.webp 640w, /images/hero/herologo-960.webp 960w, /images/hero/herologo-1264.webp 1264w"
              sizes="96vw"
              alt=""
              draggable={false}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width="1264"
              height="843"
              className="hero-fist-img h-full w-full object-contain"
            />
          </picture>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingCenterpiece;
