// One observer for viewport entries, including inside the app's scroll container.
const listeners = new Map();
let observer;

// An element counts as entered only when the part that can fit on screen is
// (almost) fully visible: blocks shorter than the viewport must be fully on
// screen and blocks taller than the viewport must fill it. The 10% tolerance
// keeps a fast mobile fling from skipping the reveal and leaving content hidden.
export const VIEWPORT_ENTRY_RATIO = 0.9;

// 2% steps keep the entry window reachable for elements up to 5x the viewport
// height without firing handlers on every scroll frame.
const OBSERVER_THRESHOLDS = Array.from({ length: 51 }, (_, index) => index / 50);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true ||
    document.documentElement.classList.contains('perf-low') ||
    document.documentElement.classList.contains('is-low-end') ||
    document.body.classList.contains('reduce-animations'));

export const canObserveTextMotion = () =>
  typeof IntersectionObserver !== 'undefined' && !prefersReducedMotion();

const hasArea = (rect) => Boolean(rect) && rect.width > 0 && rect.height > 0;

export const hasFullyEnteredViewport = (entry) => {
  if (!entry) return false;
  if (entry.isIntersecting === false) return false;
  const root = entry.rootBounds;
  const rect = entry.boundingClientRect;
  const visible = entry.intersectionRect;
  if (!root || !rect || !visible || !hasArea(root)) {
    return entry.isIntersecting !== false;
  }
  const requiredWidth = Math.min(rect.width || 0, root.width) * VIEWPORT_ENTRY_RATIO;
  const requiredHeight = Math.min(rect.height || 0, root.height) * VIEWPORT_ENTRY_RATIO;
  return visible.width + 1 >= requiredWidth && visible.height + 1 >= requiredHeight;
};

export const hasExitedViewport = (entry) => {
  if (!entry) return true;
  if (entry.isIntersecting === false) return true;
  return !hasArea(entry.intersectionRect);
};

const release = (element) => {
  listeners.delete(element);
  observer?.unobserve(element);
  if (!listeners.size) {
    observer?.disconnect();
    observer = undefined;
  }
};

const notify = (entries) => {
  for (const entry of entries) {
    const listener = listeners.get(entry.target);
    if (!listener) continue;

    if (hasFullyEnteredViewport(entry)) {
      if (listener.entered) continue;
      listener.entered = true;
      if (listener.oneShot) {
        release(entry.target);
        listener.onEnter?.();
        continue;
      }
      listener.onEnter?.();
      continue;
    }

    if (!listener.oneShot && listener.entered && hasExitedViewport(entry)) {
      listener.entered = false;
      listener.onLeave?.();
    }
  }
};

/**
 * Observes an element until it has fully entered the viewport.
 * With `onLeave`, the element is re-armed only after it has left the viewport
 * completely, so it never fades out while still on screen.
 */
export const observeViewportEntry = (element, { onEnter, onLeave } = {}) => {
  if (!canObserveTextMotion()) {
    onEnter?.();
    return () => {};
  }

  if (!observer) {
    observer = new IntersectionObserver(notify, { threshold: OBSERVER_THRESHOLDS });
  }

  listeners.set(element, {
    onEnter,
    onLeave,
    entered: false,
    oneShot: !onLeave,
  });
  observer.observe(element);

  return () => release(element);
};

export const observeTextMotion = (element, onEnter) => {
  if (!canObserveTextMotion()) {
    onEnter();
    return () => {};
  }
  return observeViewportEntry(element, { onEnter });
};
