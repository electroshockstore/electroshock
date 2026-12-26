import { useEffect, useRef } from 'react';
import CircuitPattern from './CircuitPattern';
import LandingCenterpiece from './LandingCenterpiece';
import LandingNav from './LandingNav';
import SideRails from './SideRails';

const CIRCUIT_SCALE = 1.0;
const CIRCUIT_BASE_OPACITY = 0.13;
const CIRCUIT_ENERGY_OPACITY = 0.32;

/**
 * El circuito de fondo se desvanece a medida que las secciones solidas
 * (Relampago/Mayorista, marcadas con data-solid-section) entran en
 * pantalla, hasta desaparecer: ahi manda el fondo blanco de la seccion.
 * Opacidad via estilo directo al DOM (sin re-renders) + MutationObserver
 * porque el below-fold es lazy y las secciones aparecen despues del mount.
 */
const useCircuitFade = (containerRef, backdropRef) => {
  useEffect(() => {
    const container = containerRef.current;
    const backdrop = backdropRef.current;
    if (!container || !backdrop || typeof IntersectionObserver === 'undefined') return undefined;

    const observed = new Set();
    const thresholds = Array.from({ length: 11 }, (_, i) => i / 10);
    const progressByTarget = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const rect = entry.boundingClientRect;
          const vh = window.innerHeight || 1;
          const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.55)));
          progressByTarget.set(entry.target, progress);
        }
        // Manda la seccion ya entranda: el maximo progreso entre todas
        // (si no, la seccion que apenas asoma pisa el fade de la anterior).
        const progress = Math.max(0, ...progressByTarget.values());
        backdrop.style.opacity = String(1 - progress);
      },
      { threshold: thresholds }
    );

    const watch = () => {
      container.querySelectorAll('[data-solid-section]').forEach((target) => {
        if (!observed.has(target)) {
          observed.add(target);
          observer.observe(target);
        }
      });
    };

    watch();
    const mutation = new MutationObserver(watch);
    mutation.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [containerRef, backdropRef]);
};

const LandingLayout = ({
  onCategoryClick,
  onBuilder,
  onConditionsClick,
  children,
}) => {
  const containerRef = useRef(null);
  const backdropRef = useRef(null);
  useCircuitFade(containerRef, backdropRef);

  return (
    <div ref={containerRef} className="landing-root relative overflow-x-clip">
      <div
        ref={backdropRef}
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-150 ease-linear will-change-[opacity]"
        aria-hidden="true"
      >
        <CircuitPattern
          id="es-circuit-desktop"
          className="block h-full w-full"
          scale={CIRCUIT_SCALE}
          baseOpacity={CIRCUIT_BASE_OPACITY}
          energyOpacity={CIRCUIT_ENERGY_OPACITY}
        />
      </div>

      <LandingCenterpiece />

      <LandingNav onCategoryChange={onCategoryClick} />

      <SideRails
        onCategoryClick={onCategoryClick}
        onBuilder={onBuilder}
        onConditionsClick={onConditionsClick}
      />

      <div className="relative" data-landing-sections>{children}</div>
    </div>
  );
};

export default LandingLayout;
