import { useEffect, useRef, useState } from 'react';
import { getAppScroller } from '../../../../context/ScrollContext';

const HYSTERESIS = 8;
const IDLE_REVEAL_MS = 1200;

/**
 * Estado del header móvil de landing/catálogo:
 * - Durante el scroll activo no se muestra la barra compacta: el header
 *   completo permanece hasta que el contenido cubre su altura y recién ahí
 *   se oculta. Si se está cerca del tope (y < headerHeight) se muestra el
 *   completo para no dejar huecos.
 * - Al quedar quieto el scroll (IDLE_REVEAL_MS) aparece: compacto si se pasó
 *   el umbral, expandido si se volvió arriba. El colapso ocurre recién en la
 *   reaparición, evitando transiciones dobles durante el scroll.
 */
export const useCollapseOnScroll = (threshold = 140, topZone = 4, forceCollapsed = false, headerRef = null) => {
  const [state, setState] = useState({ collapsed: forceCollapsed, hidden: false });
  const lastY = useRef(0);
  const stateRef = useRef(state);

  useEffect(() => {
    if (forceCollapsed) return undefined;

    let el = getAppScroller();
    lastY.current = el ? el.scrollTop : window.scrollY;

    let ticking = false;
    let idleTimer = null;

    const commit = (next) => {
      const previous = stateRef.current;
      if (next.collapsed === previous.collapsed && next.hidden === previous.hidden) return;
      stateRef.current = next;
      setState(next);
    };

    const readY = () => (el ? el.scrollTop : window.scrollY);

    const update = (fromScroll = true) => {
      ticking = false;
      if (!el) {
        el = getAppScroller();
        if (el) {
          lastY.current = el.scrollTop;
          el.addEventListener('scroll', onScroll, { passive: true });
        }
      }

      const y = readY();
      const delta = y - lastY.current;
      const headerHeight = headerRef?.current?.offsetHeight || threshold + 76;
      const expandedUntil = Math.max(threshold, topZone);
      let collapsed = stateRef.current.collapsed;

      if (!fromScroll) {
        commit({ collapsed: y > expandedUntil, hidden: false });
        return;
      }

      if (Math.abs(delta) >= HYSTERESIS) {
        lastY.current = y;
      }

      clearTimeout(idleTimer);
      idleTimer = null;

      // Mientras hay scroll activo nunca se muestra la compacta.
      // - Si el contenido todavía no cubre la altura del header, se muestra
      //   el completo (sin huecos).
      // - Si ya la cubre, se oculta el header (completo si estaba expandido,
      //   compacto si ya estaba compacto).
      if (y < headerHeight) {
        collapsed = false;
        commit({ collapsed, hidden: false });
        return;
      }

      commit({ collapsed, hidden: true });

      idleTimer = setTimeout(() => {
        idleTimer = null;
        const currentY = readY();
        commit({ collapsed: currentY > expandedUntil, hidden: false });
      }, IDLE_REVEAL_MS);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => update(true));
    };

    update(false);
    if (el) el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => {
      clearTimeout(idleTimer);
      if (el) el.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, [threshold, topZone, forceCollapsed, headerRef]);

  if (forceCollapsed) return { collapsed: true, hidden: false };
  return state;
};

export default useCollapseOnScroll;
