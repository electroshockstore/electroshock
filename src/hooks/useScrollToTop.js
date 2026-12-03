import { useEffect } from 'react';
import { getAppScroller } from '../context/ScrollContext';

export const useScrollToTop = (dependency = null, options = {}) => {
  const { behavior = 'instant', enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;
    
    if (dependency !== null && !dependency) return;

    const el = getAppScroller();
    if (el) {
      if (behavior === 'instant' || behavior === 'auto') {
        el.scrollTop = 0;
      } else {
        el.scrollTo({ top: 0, behavior });
      }
      return;
    }

    if (behavior === 'instant' || behavior === 'auto') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [dependency, behavior, enabled]);
};
