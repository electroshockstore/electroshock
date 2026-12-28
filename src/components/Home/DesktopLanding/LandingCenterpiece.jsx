import { useEffect, useRef } from 'react';
import { getAppScroller } from '../../../context/ScrollContext';
import HeroPicture from './HeroPicture';
import { computeHeroHandoff } from './centerpieceHandoff';

const FIST_ASPECT = 1264 / 843;
const DOCK_HEIGHT_PX = 280;
const DOCK_MIN_HEIGHT_PX = 120;
const DOCK_GAP_PADDING_PX = 20;
const VISIBLE_WIDTH_RATIO = 0.33;

const POS_SPRING = { stiffness: 90, damping: 22, mass: 0.8 };
const SCALE_SPRING = { stiffness: 110, damping: 22, mass: 1 };

const createSpring = (value) => ({ value, velocity: 0 });

const stepSpring = (spring, target, { stiffness, damping, mass }, seconds) => {
  const force = -stiffness * (spring.value - target) - damping * spring.velocity;
  spring.velocity += (force / mass) * seconds;
  spring.value += spring.velocity * seconds;
};

const isSettled = (spring, target) =>
  Math.abs(spring.value - target) < 0.05 && Math.abs(spring.velocity) < 0.5;

const getViewportWidth = () => document.documentElement.clientWidth;

const getBaseHeight = () =>
  Math.min(window.innerHeight * 1.16, getViewportWidth() * 0.64);

// Mobile: igual que desktop el brazo sube y se superpone a las palabras del
// titulo, y llena todo el stage: el rayo arranca apenas arriba del titulo y el
// humo llega hasta la tira de cards. El tag rojo queda en frente (z mayor).
const isMobileViewport = () => window.matchMedia?.('(max-width: 1023px)').matches;
const MOBILE_ARM_TOP_OFFSET = 0.04;
// .centerpiece-arm-img aplica transform: scale(1.08) en CSS.
const ARM_IMG_SCALE = 1.08;

const getMobileHeroTarget = (hero) => {
  const vw = getViewportWidth();
  const title = hero.querySelector('.hero-title');
  const stage = hero.querySelector('.m-hero-stage');
  if (title && stage) {
    const t = title.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    const span = s.bottom - t.top;
    if (span > 1) {
      const drawn = span / (1 - MOBILE_ARM_TOP_OFFSET);
      return {
        x: vw / 2,
        y: t.top - MOBILE_ARM_TOP_OFFSET * drawn + drawn / 2,
        scale: drawn / (ARM_IMG_SCALE * getBaseHeight()),
      };
    }
  }
  const anchor = stage ?? hero;
  const rect = anchor.getBoundingClientRect();
  return {
    x: vw / 2,
    y: rect.top + rect.height / 2,
    scale: 1,
  };
};

/**
 * Una sola imagen continua: mientras el hero queda fijado el brazo esta en su
 * centro; cuando ARMÁ Y RETIRÁ entra, el mismo brazo baja y se encoge hasta
 * el hueco entre las dos cards en vez de dejar una copia en el limbo.
 */
const readHeroHandoff = (sections, vh) => {
  // En mobile el brazo no viaja entre secciones: solo acompana al hero.
  if (isMobileViewport()) return null;
  const heroIndex = sections.findIndex((section) =>
    section.querySelector('[data-centerpiece-anchor]')
  );
  if (heroIndex < 0) return null;

  const hero = sections[heroIndex];
  const next = sections[heroIndex + 1];
  if (!next) return null;
  if (
    next.hasAttribute('data-solid-section') ||
    next.querySelector('[data-bolt-dock]')
  ) {
    return null;
  }

  const nextRect = next.getBoundingClientRect();
  const heroRect = (hero.querySelector('[data-centerpiece-anchor]') ?? hero)
    .getBoundingClientRect();
  const handoff = computeHeroHandoff({
    vh,
    heroTop: heroRect.top,
    heroHeight: heroRect.height,
    heroOffset: parseFloat(hero.dataset.centerpiece) || 0.5,
    nextTop: nextRect.top,
    nextHeight: nextRect.height,
    nextOffset: parseFloat(next.dataset.centerpiece) || 0.5,
  });
  if (!handoff) return null;

  return {
    x: getViewportWidth() / 2,
    y: handoff.y,
    scale: handoff.scale,
  };
};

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
  const enterRef = useRef(null);

  useEffect(() => {
    const enter = enterRef.current;
    if (!enter || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const hero = document.querySelector('[data-landing-sections] > section');
    if (!hero) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) enter.dataset.enter = entry.isIntersecting ? 'true' : 'false';
      },
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    const scroller = getAppScroller();
    if (!layer || !scroller) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const posX = createSpring(getViewportWidth() / 2);
    const posY = createSpring(window.innerHeight / 2);
    const scaleSpring = createSpring(1);
    let target = {
      x: getViewportWidth() / 2,
      y: window.innerHeight / 2,
      scale: 1,
    };
    let frame = 0;
    let lastFrame = 0;

    const render = () => {
      layer.style.transform = `translate3d(${posX.value}px, ${posY.value}px, 0) translate(-50%, -50%) scale(${scaleSpring.value})`;
    };

    const animate = (now) => {
      const seconds = lastFrame ? Math.min((now - lastFrame) / 1000, 1 / 30) : 1 / 60;
      lastFrame = now;
      stepSpring(posX, target.x, POS_SPRING, seconds);
      stepSpring(posY, target.y, POS_SPRING, seconds);
      stepSpring(scaleSpring, target.scale, SCALE_SPRING, seconds);
      render();

      if (
        isSettled(posX, target.x) &&
        isSettled(posY, target.y) &&
        isSettled(scaleSpring, target.scale)
      ) {
        frame = 0;
        lastFrame = 0;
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
      const fistRoot = layer.parentElement;

      // Mobile: el brazo solo acompana al hero (sube con su scroll); no viaja
      // a otras secciones como en desktop.
      if (isMobileViewport()) {
        const heroSection = sections.find((section) =>
          section.querySelector('[data-centerpiece-anchor]')
        );
        if (!heroSection) return;
        const heroRect = heroSection.getBoundingClientRect();
        const visible = heroRect.bottom > 0 && heroRect.top < vh;
        layer.style.opacity = visible ? '1' : '0';
        fistRoot.style.opacity = visible ? '1' : '0';
        if (!visible) return;
        target = getMobileHeroTarget(heroSection);
        start();
        return;
      }

      const viewCenter = vh / 2;

      let best = null;
      let bestDist = Infinity;
      let hideCenterpiece = false;
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.height < 2) return;

        if (
          section.hasAttribute('data-hide-centerpiece') &&
          rect.top < vh * 0.85 &&
          rect.bottom > vh * 0.15
        ) {
          hideCenterpiece = true;
        }

        const anchor = section.querySelector('[data-centerpiece-anchor]');
        const anchorRect = anchor ? anchor.getBoundingClientRect() : null;
        const centerRect = anchorRect && anchorRect.height > 1 ? anchorRect : rect;
        const offset = parseFloat(section.dataset.centerpiece) || 0.5;
        const center = centerRect.top + centerRect.height * offset;
        const dist = Math.abs(center - viewCenter);

        if (dist < bestDist) {
          bestDist = dist;
          best = { section, rect, centerRect, index, offset };
        }
      });

      layer.style.opacity = hideCenterpiece ? '0' : '1';
      if (!best) return;

      const handoff = readHeroHandoff(sections, vh);
      if (handoff) {
        fistRoot.style.opacity = '1';
        target = handoff;
        start();
        return;
      }

      // Dock explicito junto al titulo (ej. FlashSale): el rayo se ancla
      // ahi y acompaña a la seccion sin vagar por el centro del viewport.
      const boltDock = best.section.querySelector('[data-bolt-dock]');
      if (boltDock) {
        const boltRect = boltDock.getBoundingClientRect();
        if (boltRect.width > 0 && boltRect.height > 0) {
          fistRoot.style.opacity = '1';
          target = {
            x: boltRect.left + boltRect.width / 2,
            y: boltRect.top + boltRect.height / 2,
            scale: (boltRect.height * 1.7) / getBaseHeight(),
          };
          start();
          return;
        }
      }

      // En Mayorista (seccion solida sin bolt-dock) el rayo sigue viajando
      // con el scroll y se ancla justo a la derecha del titulo de la ficha,
      // donde sobra espacio, sin tapar el texto.
      if (best.section.hasAttribute('data-solid-section')) {
        const title = best.section.querySelector('.mayorista-product-title');
        const titleRect = title?.getBoundingClientRect();
        if (titleRect && titleRect.width > 0) {
          const vw = getViewportWidth();
          const fistHeight = Math.min(120, Math.max(84, vh * 0.13));
          const fistWidth = fistHeight * FIST_ASPECT;
          const frameMargin = Math.max(16, vw * 0.03);
          fistRoot.style.opacity = '1';
          layer.style.opacity = '1';
          target = {
            x: Math.min(
              titleRect.right + 14 + fistWidth / 2,
              Math.max(frameMargin + fistWidth / 2, vw - frameMargin - fistWidth / 2)
            ),
            y: titleRect.top + titleRect.height / 2,
            scale: fistHeight / getBaseHeight(),
          };
        } else {
          fistRoot.style.opacity = '0';
        }
        start();
        return;
      }
      fistRoot.style.opacity = '1';

      const dock = best.section.querySelector('[data-centerpiece-dock]');
      const dockRect = dock ? dock.getBoundingClientRect() : null;
      const hasDock = !!dockRect && dockRect.width > 0 && dockRect.height > 0;

      if (hasDock) {
        target = readDockTarget(dock, dockRect);
      } else {
        target = {
          x: getViewportWidth() / 2,
          y: best.centerRect.top + best.centerRect.height * best.offset,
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
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden motion-reduce:hidden"
      style={{ transition: 'opacity 300ms ease' }}
      aria-hidden="true"
    >
      <div
        ref={layerRef}
        className="absolute left-0 top-0"
        style={{ transform: 'translate(-50%, -50%) scale(1)' }}
      >
        <div ref={enterRef} className="centerpiece-arm-enter" data-enter="true">
          <div
            className="relative"
            style={{ aspectRatio: FIST_ASPECT, height: 'min(116vh, 64vw)' }}
          >
            <HeroPicture
              sizes="96vw"
              imgClassName="hero-fist-img centerpiece-arm-img h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingCenterpiece;
