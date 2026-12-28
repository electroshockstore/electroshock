// One observer for all text entrances, including inside the app's scroll container.
const listeners = new Map();
let observer;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true ||
    document.documentElement.classList.contains('perf-low') ||
    document.documentElement.classList.contains('is-low-end') ||
    document.body.classList.contains('reduce-animations'));

export const canObserveTextMotion = () =>
  typeof IntersectionObserver !== 'undefined' && !prefersReducedMotion();

export const observeTextMotion = (element, onEnter) => {
  if (!canObserveTextMotion()) {
    onEnter();
    return () => {};
  }

  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const callback = listeners.get(entry.target);
        listeners.delete(entry.target);
        observer?.unobserve(entry.target);
        callback?.();
      }
      if (!listeners.size) {
        observer?.disconnect();
        observer = undefined;
      }
    }, { threshold: 0.1 });
  }

  listeners.set(element, onEnter);
  observer.observe(element);
  return () => {
    listeners.delete(element);
    observer?.unobserve(element);
    if (!listeners.size) {
      observer?.disconnect();
      observer = undefined;
    }
  };
};
