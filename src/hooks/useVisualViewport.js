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

    const updatePosition = () => {
      if (!elementRef.current) return;
      
      const vv = window.visualViewport;
      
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

    updatePosition();
    
    const timer = setTimeout(updatePosition, 100);

    window.visualViewport.addEventListener('resize', updatePosition);
    window.visualViewport.addEventListener('scroll', updatePosition);

    return () => {
      clearTimeout(timer);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', updatePosition);
        window.visualViewport.removeEventListener('scroll', updatePosition);
      }
    };
  }, [elementRef, bottomOffset, elementHeight, side, sideOffset, dependenciesKey]);
}
