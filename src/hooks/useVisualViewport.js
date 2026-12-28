import { useEffect } from 'react';

export function useVisualViewport(
  elementRef, 
  bottomOffset = 24, 
  elementHeight = 56, 
  options = {},
  dependencies = []
) {
  const { side = 'left', sideOffset = 24 } = options;
  const dependenciesKey = Array.isArray(dependencies) ? dependencies.join('|') : '';
  
  useEffect(() => {
    const isAndroid = /Android/i.test(navigator.userAgent);
    if (!isAndroid || !window.visualViewport) return;

    const viewport = window.visualViewport;
    let frame = 0;
    const updatePosition = () => {
      if (!elementRef.current) return;
      
      const vv = viewport;
      
      const topPosition = vv.offsetTop + vv.height - elementHeight - bottomOffset;
      
      elementRef.current.style.top = `${topPosition}px`;
      elementRef.current.style.bottom = 'auto';
      
      if (side === 'right') {
        elementRef.current.style.right = `${sideOffset}px`;
        elementRef.current.style.left = 'auto';
      } else {
        elementRef.current.style.left = `${sideOffset}px`;
        elementRef.current.style.right = 'auto';
      }
    };

    const schedulePosition = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updatePosition();
      });
    };

    updatePosition();
    
    const timer = setTimeout(updatePosition, 100);

    viewport.addEventListener('resize', schedulePosition, { passive: true });
    viewport.addEventListener('scroll', schedulePosition, { passive: true });

    return () => {
      clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
      viewport.removeEventListener('resize', schedulePosition);
      viewport.removeEventListener('scroll', schedulePosition);
    };
  }, [elementRef, bottomOffset, elementHeight, side, sideOffset, dependenciesKey]);
}
