const REVEAL_EASING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
const REVEAL_DURATION = 560;

const canAnimate =
  typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';

const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ||
    document.documentElement.classList.contains('perf-low') ||
    document.documentElement.classList.contains('is-low-end') ||
    document.body.classList.contains('reduce-animations');
};

const reveal = (element) => {
  element.classList.add('scroll-revealed');

  if (!canAnimate || prefersReducedMotion()) return;

  const delay = Number(element.dataset.revealDelay) || 0;

  element.animate(
    [
      { opacity: 0, transform: 'translateY(28px) scale(0.96)' },
      { opacity: 1, transform: 'translateY(0) scale(1)' }
    ],
    {
      duration: REVEAL_DURATION,
      easing: REVEAL_EASING,
      delay,
      fill: 'backwards'
    }
  );
};

let observer = null;

const revealCallbacks = new Map();
const observedElements = new WeakSet();

if (typeof IntersectionObserver !== 'undefined') {
  observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        const first = !observedElements.has(entry.target);
        observedElements.add(entry.target);
        if (!entry.isIntersecting) continue;
        // Initial viewport content should paint immediately.
        if (first) {
          entry.target.classList.add('scroll-revealed');
        } else {
          reveal(entry.target);
        }
        const cb = revealCallbacks.get(entry.target);
        revealCallbacks.delete(entry.target);
        try {
          cb?.();
        } catch {
        }
        obs.unobserve(entry.target);
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
}

export const observeReveal = (element, onReveal) => {
  if (!element) return;

  if (element.classList.contains('scroll-revealed')) {
    try {
      onReveal?.();
    } catch {
    }
    return;
  }

  if (!observer || prefersReducedMotion()) {
    element.classList.add('scroll-revealed');
    try {
      onReveal?.();
    } catch {
    }
    return;
  }

  if (onReveal) revealCallbacks.set(element, onReveal);
  observer.observe(element);
};

export const unobserveReveal = (element) => {
  if (!element) return;
  revealCallbacks.delete(element);
  if (observer) observer.unobserve(element);
};
