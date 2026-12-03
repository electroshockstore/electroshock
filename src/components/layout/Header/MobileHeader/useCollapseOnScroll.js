import { useCallback, useEffect, useRef, useState } from 'react';
import { getAppScroller } from '../../../../context/ScrollContext';

export const useCollapseOnScroll = (threshold = 140, topZone = 4, forceCollapsed = false) => {
  const [collapsed, setCollapsed] = useState(forceCollapsed);
  const lastY = useRef(0);
  const collapsedRef = useRef(forceCollapsed);
  const lockUntil = useRef(0);

  const setCollapsedSafe = useCallback((value) => {
    if (collapsedRef.current === value) return;
    collapsedRef.current = value;
    lockUntil.current = performance.now() + 350;
    setCollapsed(value);
  }, []);

  useEffect(() => {
    if (forceCollapsed) return;

    let el = getAppScroller();
    lastY.current = el ? el.scrollTop : window.scrollY;

    let ticking = false;
    const HYST = 8;

    const update = () => {
      ticking = false;
      if (!el) {
        el = getAppScroller();
        if (el) {
          lastY.current = el.scrollTop;
          el.addEventListener('scroll', onScroll, { passive: true });
        }
      }

      const y = el ? el.scrollTop : window.scrollY;
      const prev = lastY.current;

      if (performance.now() < lockUntil.current) {
        lastY.current = y;
        return;
      }

      if (y <= topZone) {
        lastY.current = y;
        setCollapsedSafe(false);
      } else if (y > prev + HYST) {
        lastY.current = y;
        if (y > threshold) setCollapsedSafe(true);
      } else if (y < prev - HYST) {
        lastY.current = y;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    if (el) el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => {
      if (el) el.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, [threshold, topZone, setCollapsedSafe, forceCollapsed]);

  return collapsed;
};

export default useCollapseOnScroll;
