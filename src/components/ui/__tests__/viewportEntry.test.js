// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

const root = { top: 0, left: 0, bottom: 800, right: 390, width: 390, height: 800 };

const entryFor = (target, opts = {}) => {
  const {
    height = 200, width = 300, visibleHeight = height, visibleWidth = width, intersecting = true,
  } = opts;
  return {
    target,
    isIntersecting: intersecting,
    rootBounds: root,
    boundingClientRect: { top: 0, left: 0, right: width, bottom: height, width, height },
    intersectionRect: {
      top: 0, left: 0, right: visibleWidth, bottom: visibleHeight, width: visibleWidth, height: visibleHeight,
    },
  };
};

const createObserverMock = () => {
  const instances = [];
  const MockIntersectionObserver = class {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.observe = vi.fn();
      this.unobserve = vi.fn();
      this.disconnect = vi.fn();
      instances.push(this);
    }
  };
  return { MockIntersectionObserver, instances };
};

const loadObserver = async () => {
  vi.resetModules();
  return import('../textMotionObserver');
};

const stubMatchMedia = (reduced = false) => {
  const original = window.matchMedia;
  window.matchMedia = vi.fn((query) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  return () => { window.matchMedia = original; };
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.documentElement.className = '';
  document.body.className = '';
});

describe('verifier: full-entry observer rule (S2)', () => {
  it('short element: 40% and 85% do not count, 90% and 100% do', async () => {
    const { hasFullyEnteredViewport } = await loadObserver();
    const el = document.createElement('div');
    expect(hasFullyEnteredViewport(entryFor(el, { height: 200, visibleHeight: 80 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 200, visibleHeight: 170 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 200, visibleHeight: 180 }))).toBe(true);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 200, visibleHeight: 200 }))).toBe(true);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 200, visibleHeight: 200, intersecting: false }))).toBe(false);
    expect(hasFullyEnteredViewport(null)).toBe(false);
  });

  it('tall element (2000px in 800px viewport): requires >= 90% of viewport covered', async () => {
    const { hasFullyEnteredViewport } = await loadObserver();
    const el = document.createElement('div');
    expect(hasFullyEnteredViewport(entryFor(el, { height: 2000, width: 390, visibleHeight: 320 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 2000, width: 390, visibleHeight: 700 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 2000, width: 390, visibleHeight: 718 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 2000, width: 390, visibleHeight: 720 }))).toBe(true);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 2000, width: 390, visibleHeight: 800 }))).toBe(true);
  });

  it('very tall element and element equal to viewport height', async () => {
    const { hasFullyEnteredViewport } = await loadObserver();
    const el = document.createElement('div');
    expect(hasFullyEnteredViewport(entryFor(el, { height: 8000, width: 390, visibleHeight: 700 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 8000, width: 390, visibleHeight: 720 }))).toBe(true);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 800, width: 390, visibleHeight: 710 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 800, width: 390, visibleHeight: 720 }))).toBe(true);
  });

  it('element wider than viewport requires 90% of viewport width visible', async () => {
    const { hasFullyEnteredViewport } = await loadObserver();
    const el = document.createElement('div');
    expect(hasFullyEnteredViewport(entryFor(el, { height: 100, width: 900, visibleHeight: 100, visibleWidth: 300 }))).toBe(false);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 100, width: 900, visibleHeight: 100, visibleWidth: 351 }))).toBe(true);
    expect(hasFullyEnteredViewport(entryFor(el, { height: 100, width: 900, visibleHeight: 100, visibleWidth: 390 }))).toBe(true);
  });

  it('zero-area intersection never counts as entered', async () => {
    const { hasFullyEnteredViewport } = await loadObserver();
    const el = document.createElement('div');
    expect(hasFullyEnteredViewport(entryFor(el, { height: 200, visibleHeight: 0 }))).toBe(false);
  });

  it('hasExitedViewport is true only when fully out', async () => {
    const { hasExitedViewport } = await loadObserver();
    const el = document.createElement('div');
    expect(hasExitedViewport({ target: el, isIntersecting: false })).toBe(true);
    expect(hasExitedViewport(entryFor(el, { height: 200, visibleHeight: 40 }))).toBe(false);
    expect(hasExitedViewport(entryFor(el, { height: 200, visibleHeight: 1 }))).toBe(false);
    expect(hasExitedViewport(entryFor(el, { height: 200, visibleHeight: 0 }))).toBe(true);
    expect(hasExitedViewport(null)).toBe(true);
  });

  it('observeViewportEntry one-shot: waits for 90%, fires once, unobserves and disconnects', async () => {
    const restore = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      const { observeViewportEntry } = await loadObserver();
      const el = document.createElement('span');
      const onEnter = vi.fn();
      observeViewportEntry(el, { onEnter });
      expect(instances).toHaveLength(1);
      const threshold = instances[0].options?.threshold;
      expect(Array.isArray(threshold)).toBe(true);
      expect(threshold).toContain(0.9);
      expect(threshold[0]).toBe(0);
      expect(threshold[threshold.length - 1]).toBe(1);

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 80 })]);
      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 170 })]);
      expect(onEnter).not.toHaveBeenCalled();

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 180 })]);
      expect(onEnter).toHaveBeenCalledTimes(1);
      expect(instances[0].unobserve).toHaveBeenCalledWith(el);
      expect(instances[0].disconnect).toHaveBeenCalledTimes(1);

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 200 })]);
      expect(onEnter).toHaveBeenCalledTimes(1);
    } finally {
      restore();
    }
  });

  it('observeViewportEntry replay: hides only on complete exit and re-enters after full re-entry', async () => {
    const restore = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      const { observeViewportEntry } = await loadObserver();
      const el = document.createElement('div');
      const onEnter = vi.fn();
      const onLeave = vi.fn();
      observeViewportEntry(el, { onEnter, onLeave });

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 100 })]);
      expect(onEnter).not.toHaveBeenCalled();

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 180 })]);
      expect(onEnter).toHaveBeenCalledTimes(1);

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 80 })]);
      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 1 })]);
      expect(onLeave).not.toHaveBeenCalled();

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 180 })]);
      expect(onEnter).toHaveBeenCalledTimes(1);

      instances[0].callback([{ target: el, isIntersecting: false }]);
      expect(onLeave).toHaveBeenCalledTimes(1);

      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 90 })]);
      expect(onEnter).toHaveBeenCalledTimes(1);
      instances[0].callback([entryFor(el, { height: 200, visibleHeight: 180 })]);
      expect(onEnter).toHaveBeenCalledTimes(2);
    } finally {
      restore();
    }
  });

  it('shares one observer and cleans up on unsubscribe', async () => {
    const restore = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      const { observeTextMotion } = await loadObserver();
      const a = document.createElement('span');
      const b = document.createElement('span');
      const stopA = observeTextMotion(a, vi.fn());
      const stopB = observeTextMotion(b, vi.fn());
      expect(instances).toHaveLength(1);
      stopA();
      expect(instances[0].unobserve).toHaveBeenCalledWith(a);
      expect(instances[0].disconnect).not.toHaveBeenCalled();
      stopB();
      expect(instances[0].disconnect).toHaveBeenCalledTimes(1);
    } finally {
      restore();
    }
  });

  it('reduced motion and low-end classes call onEnter directly without observing', async () => {
    const cases = [
      () => { const r = stubMatchMedia(true); return r; },
      () => { document.documentElement.classList.add('perf-low'); return () => {}; },
      () => { document.documentElement.classList.add('is-low-end'); return () => {}; },
      () => { document.body.classList.add('reduce-animations'); return () => {}; },
    ];
    for (const setUp of cases) {
      const restore = setUp();
      const { MockIntersectionObserver, instances } = createObserverMock();
      vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
      try {
        const { observeTextMotion, canObserveTextMotion } = await loadObserver();
        expect(canObserveTextMotion()).toBe(false);
        const onEnter = vi.fn();
        observeTextMotion(document.createElement('span'), onEnter);
        expect(onEnter).toHaveBeenCalledTimes(1);
        expect(instances).toHaveLength(0);
      } finally {
        restore();
        vi.unstubAllGlobals();
        document.documentElement.className = '';
        document.body.className = '';
      }
    }
  });

  it('missing IntersectionObserver calls onEnter directly', async () => {
    const restore = stubMatchMedia(false);
    vi.stubGlobal('IntersectionObserver', undefined);
    try {
      const { observeTextMotion, observeViewportEntry } = await loadObserver();
      const onEnter = vi.fn();
      observeTextMotion(document.createElement('span'), onEnter);
      expect(onEnter).toHaveBeenCalledTimes(1);
      const onEnter2 = vi.fn();
      const stop = observeViewportEntry(document.createElement('div'), { onEnter: onEnter2 });
      expect(onEnter2).toHaveBeenCalledTimes(1);
      expect(typeof stop).toBe('function');
      expect(() => stop()).not.toThrow();
    } finally {
      restore();
    }
  });

  it('adds no scroll listeners while observing', async () => {
    const restore = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const winAdd = vi.spyOn(window, 'addEventListener');
    const docAdd = vi.spyOn(document, 'addEventListener');
    try {
      const { observeTextMotion, observeViewportEntry } = await loadObserver();
      const el = document.createElement('div');
      observeTextMotion(el, vi.fn());
      observeViewportEntry(document.createElement('div'), { onEnter: vi.fn(), onLeave: vi.fn() });
      const scrollCalls = [...winAdd.mock.calls, ...docAdd.mock.calls].filter(([type]) => String(type).includes('scroll'));
      expect(scrollCalls).toEqual([]);
      expect(instances).toHaveLength(1);
    } finally {
      restore();
    }
  });
});

