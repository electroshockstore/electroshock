export const supportsViewTransition = () =>
  typeof document !== 'undefined' &&
  typeof document.startViewTransition === 'function';

export const shouldSkipViewTransition = () => {
  if (typeof window === 'undefined') return true;

  const reduceMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const html = document.documentElement;
  const perfLow =
    html.classList.contains('perf-low') || html.classList.contains('is-low-end');

  return reduceMotion || perfLow;
};

export const canUseViewTransition = () =>
  supportsViewTransition() && !shouldSkipViewTransition();

export const productImageTransitionName = (id) => `product-image-${id}`;

let resolveDetailMount = null;

export const awaitDetailMount = (timeoutMs = 700) => {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolveDetailMount = null;
      resolve();
    };
    resolveDetailMount = finish;
    setTimeout(finish, timeoutMs);
  });
};

export const notifyDetailMounted = () => {
  resolveDetailMount?.();
};
