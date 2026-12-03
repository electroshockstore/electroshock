import { useCallback } from 'react';
import { canUseViewTransition } from '../utils/viewTransition';

export const useViewTransition = () => {
  const startTransition = useCallback((callback, options = {}) => {
    const { scrollToTop = false, skipTransition = false } = options;

    if (skipTransition || !canUseViewTransition()) {
      const result = callback();
      if (scrollToTop) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      return result;
    }

    const transition = document.startViewTransition(() => callback());

    if (scrollToTop) {
      transition.updateCallbackDone.then(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }

    return transition;
  }, []);

  return { startTransition };
};

export const useNavigateWithTransition = () => {
  const { startTransition } = useViewTransition();

  const navigateWithTransition = useCallback((navigateFunction) => {
    startTransition(() => {
      navigateFunction();
    }, { scrollToTop: true });
  }, [startTransition]);

  return navigateWithTransition;
};
