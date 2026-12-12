import { useEffect, useRef } from 'react';
import { getAppScroller } from '../../../context/ScrollContext';

const FIST_ASPECT = 1264 / 843;
const DOCK_HEIGHT_PX = 280;
const DOCK_MIN_HEIGHT_PX = 120;
const DOCK_GAP_PADDING_PX = 20;
const VISIBLE_WIDTH_RATIO = 0.33;

const POS_SPRING = { stiffness: 90, damping: 22, mass: 0.8 };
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

const getViewportWidth = () => document.documentElement.clientWidth;

const getBaseHeight = () =>
  Math.min(window.innerHeight * 1.16, getViewportWidth() * 0.64);

const readDockTarget = (dock, dockRect) => {
  const blocks = dock.parentElement
    ? Array.from(dock.parentElement.children).filter((el) => el !== dock)
    : [];

  const leftEdge = blocks.length
    ? blocks[0].getBoundingClientRect().right
    : dockRect.left;
  const rightEdge = blocks.length
    ? blocks[blocks.length - 1].getBoundingClientRect().left
    : dockRect.left;

  const gap = rightEdge - leftEdge;
  const height = Math.min(
    DOCK_HEIGHT_PX,
    Math.max(
      DOCK_MIN_HEIGHT_PX,
      (gap - DOCK_GAP_PADDING_PX) / VISIBLE_WIDTH_RATIO
    )
  );

  return {
    x: gap > 0 ? leftEdge + gap / 2 : dockRect.left,
    y: dockRect.top + dockRect.height / 2,
    scale: height / getBaseHeight(),
  };
};

const LandingCenterpiece = () => {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    const scroller = getAppScroller();
    if (!layer || !scroller) return;

    const posX = createSpring(getViewportWidth() / 2);
    const posY = createSpring(window.innerHeight / 2);
    const scaleSpring = createSpring(1);
    let target = {
      x: getViewportWidth() / 2,
      y: window.innerHeight / 2,
      scale: 1,
    };
    let frame = 0;

    const render = () => {
      layer.style.left = `${posX.value}px`;
      layer.style.top = `${posY.value}px`;
      layer.style.transform = `translate(-50%, -50%) scale(${scaleSpring.value})`;
    };

    const animate = () => {
      stepSpring(posX, target.x, POS_SPRING);
      stepSpring(posY, target.y, POS_SPRING);
      stepSpring(scaleSpring, target.scale, SCALE_SPRING);
      render();

      if (
        isSettled(posX, target.x) &&
        isSettled(posY, target.y) &&
        isSettled(scaleSpring, target.scale)
      ) {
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
          best = { section, rect, index, offset };
        }
      });

      if (!best) return;

      const dock = best.section.querySelector('[data-centerpiece-dock]');
      const dockRect = dock ? dock.getBoundingClientRect() : null;
      const hasDock = !!dockRect && dockRect.width > 0 && dockRect.height > 0;

      if (hasDock) {
        target = readDockTarget(dock, dockRect);
      } else {
        target = {
          x: getViewportWidth() / 2,
          y: best.rect.top + best.rect.height * best.offset,
          scale: best.index === 0 ? 1 : 0.5,
        };
      }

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
