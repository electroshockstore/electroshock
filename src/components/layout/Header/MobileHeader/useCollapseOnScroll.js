import { useCallback, useEffect, useRef, useState } from 'react';
import { getAppScroller } from '../../../../context/ScrollContext';

/**
 * Colapsa el header mobile al scrollear hacia abajo.
 *
 * IMPORTANTE (performance): el header es `sticky top-0` y colapsar cambia su
 * alto de flujo (reclama espacio) → el navegador recalcula layout. Por eso
 * colapsar/expandir es caro (animar `height` es "Tier D" según la guía de
 * Motion: layout + repaint por frame). Para que esto no laggee en equipos
 * lentos, el estado cambia lo MENOS posible:
 *   - Se colapsa al bajar (una sola vez), pasando el `threshold`.
 *   - Se restaura ÚNICAMENTE al volver al tope (`scrollTop <= topZone`).
 *     Subir un poco NO lo re-expande (antes lo hacía y generaba un loop
 *     colapsar/expandir con micro-scroll que tildaba la UI).
 *
 * @param {number} threshold - px de scroll a partir de los cuales colapsa
 * @param {number} topZone - px desde el tope que se consideran "arriba de todo"
 * @param {boolean} forceCollapsed - si es true, queda siempre contraído
 *   (para pantallas que necesitan el espacio, ej. PC Builder)
 * @returns {boolean} collapsed
 */
export const useCollapseOnScroll = (threshold = 140, topZone = 4, forceCollapsed = false) => {
  const [collapsed, setCollapsed] = useState(forceCollapsed);
  const lastY = useRef(0);
  const collapsedRef = useRef(forceCollapsed);
  const lockUntil = useRef(0);

  // Cambia el estado ignorando los eventos de scroll auto-inducidos por el
  // propio cambio de layout (al colapsar, el header se achica y el navegador
  // puede recortar scrollTop, lo que se leería como "subir" y re-dispararía).
  const setCollapsedSafe = useCallback((value) => {
    if (collapsedRef.current === value) return;
    collapsedRef.current = value;
    lockUntil.current = performance.now() + 350;
    setCollapsed(value);
  }, []);

  useEffect(() => {
    // Contraído forzado: no escucha scroll, siempre compacto.
    if (forceCollapsed) return;

    let el = getAppScroller();
    lastY.current = el ? el.scrollTop : window.scrollY;

    let ticking = false;
    const HYST = 8; // px de desplazamiento acumulado para reconocer la dirección

    const update = () => {
      ticking = false;
      // Re-resolver una sola vez por si el scroller montó después del efecto
      if (!el) {
        el = getAppScroller();
        if (el) {
          lastY.current = el.scrollTop;
          el.addEventListener('scroll', onScroll, { passive: true });
        }
      }

      const y = el ? el.scrollTop : window.scrollY;
      const prev = lastY.current;

      // Lockout: ignorar lecturas justo después de colapsar/expandir
      if (performance.now() < lockUntil.current) {
        lastY.current = y;
        return;
      }

      if (y <= topZone) {
        lastY.current = y;
        setCollapsedSafe(false); // volvió al tope: restaurar completo
      } else if (y > prev + HYST) {
        lastY.current = y;
        if (y > threshold) setCollapsedSafe(true); // bajando lejos del tope
      } else if (y < prev - HYST) {
        lastY.current = y; // subiendo: NO expandir (solo en el tope)
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    if (el) el.addEventListener('scroll', onScroll, { passive: true });
    // Respaldo: window en capture también recibe los scrolls del container
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => {
      if (el) el.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, [threshold, topZone, setCollapsedSafe, forceCollapsed]);

  return collapsed;
};

export default useCollapseOnScroll;
