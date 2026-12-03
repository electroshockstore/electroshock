import { useState, useEffect } from 'react';
import { getAppScroller } from '../context/ScrollContext';

export const useScrollEffect = (threshold = 20) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const readScrollTop = () => {
      const el = getAppScroller();
      return el ? el.scrollTop : window.scrollY;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(readScrollTop() > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();

    const el = getAppScroller();
    if (el) {
      el.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      if (el) {
        el.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  return isScrolled;
};
