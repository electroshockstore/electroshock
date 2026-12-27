// Single cold-start gate: content visible in the first viewport paints final
// state; entrance motion is reserved for scroll reveals and client navigation.
let bootPhase = true;

export const isBootPhase = () => bootPhase;

export const markFirstPaintComplete = () => {
  bootPhase = false;
};

export const isInInitialViewport = (element) => {
  if (!element || typeof window === 'undefined') return false;
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement?.clientHeight || 0;
  return rect.top < viewportHeight && rect.bottom > 0;
};

export const resetFirstPaintForTests = () => {
  bootPhase = true;
};
