import { useEffect, useState } from 'react';
import { getAppScroller } from '../context/ScrollContext';

export const useScrollActivity = (threshold = 0, idleMs = 1200) => {
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const scroller = getAppScroller() || window;
    let timer;
    const onScroll = () => {
      const top = scroller === window ? window.scrollY : scroller.scrollTop;
      clearTimeout(timer);
      setScrolling(top > threshold);
      if (top > threshold) timer = setTimeout(() => setScrolling(false), idleMs);
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
    };
  }, [threshold, idleMs]);

  return scrolling;
};
