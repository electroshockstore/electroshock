import { useEffect, useRef } from 'react';
import { getAppScroller } from '../../../context/ScrollContext';

const FIST_ASPECT = 1264 / 843;

const TOP_SPRING = { stiffness: 80, damping: 20, mass: 0.7 };
const SCALE_SPRING = { stiffness: 110, damping: 22, mass: 1 };
const FRAME_SECONDS = 1 / 60;

const createSpring = (value) => ({ value, velocity: 0 });

const stepSpring = (spring, target, { stiffness, damping, mass }) => {
  const force = -stiffness * (spring.value - target) - damping * spring.velocity;
  spring.velocity += (force / mass) * FRAME_SECONDS;
  spring.value += spring.velocity * FRAME_SECONDS;
};

const isSettled = (spring, target) =>
  Math.abs(spring.value - target) < 0.05 && Math.abs(spring.velocity) < 0.5;

const LandingCenterpiece = () => {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    const scroller = getAppScroller();
    if (!layer || !scroller) return;

    const topSpring = createSpring(0);
    const scaleSpring = createSpring(1);
    let targetTop = 0;
    let targetScale = 1;
    let frame = 0;

    const render = () => {
      layer.style.top = `${topSpring.value}px`;
      layer.style.transform = `translate(-50%, -50%) scale(${scaleSpring.value})`;
    };

    const animate = () => {
      stepSpring(topSpring, targetTop, TOP_SPRING);
      stepSpring(scaleSpring, targetScale, SCALE_SPRING);
      render();

      if (isSettled(topSpring, targetTop) && isSettled(scaleSpring, targetScale)) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(animate);
    };

    const start = () => {
      if (frame) return;
      frame = requestAnimationFrame(animate);
    };

    const readTarget = () => {
      const sections = Array.from(
        scroller.querySelectorAll('[data-landing-sections] > section')
      );
      if (!sections.length) return;

      const vh = scroller.clientHeight;
      const viewCenter = vh / 2;

      let best = null;
      let bestDist = Infinity;
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.height < 2) return;

        const offset = parseFloat(section.dataset.centerpiece) || 0.5;
        const center = rect.top + rect.height * offset;
        const dist = Math.abs(center - viewCenter);

        if (dist < bestDist) {
          bestDist = dist;
          best = { center, index };
        }
      });

      if (!best) return;

      targetTop = best.center;
      targetScale = best.index === 0 ? 1 : 0.5;
      start();
    };

    let scrollFrame = 0;
    const onScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(readTarget);
    };

    const onResize = () => {
      readTarget();
      onScroll();
    };

    readTarget();
    render();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(scrollFrame);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={layerRef}
        className="absolute left-1/2 will-change-transform"
        style={{ top: 0, transform: 'translate(-50%, -50%) scale(1)' }}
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
      </div>
    </div>
  );
};

export default LandingCenterpiece;
