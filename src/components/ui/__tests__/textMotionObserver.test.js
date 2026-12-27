// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

const createObserverMock = () => {
  const instances = [];
  const MockIntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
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

const stubMotionPreference = (reduced) => {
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
});

describe('textMotionObserver', () => {
  it('comparte una sola instancia y se desconecta cuando no quedan pendientes', async () => {
    const restore = stubMotionPreference(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      const { observeTextMotion } = await loadObserver();
      const first = document.createElement('span');
      const second = document.createElement('span');
      const onFirst = vi.fn();
      const onSecond = vi.fn();

      observeTextMotion(first, onFirst);
      observeTextMotion(second, onSecond);

      expect(instances).toHaveLength(1);
      expect(instances[0].observe).toHaveBeenCalledTimes(2);

      instances[0].callback([{ target: first, isIntersecting: true }]);
      expect(onFirst).toHaveBeenCalledTimes(1);
      expect(onSecond).not.toHaveBeenCalled();
      expect(instances[0].disconnect).not.toHaveBeenCalled();

      instances[0].callback([{ target: second, isIntersecting: true }]);
      expect(onSecond).toHaveBeenCalledTimes(1);
      expect(instances[0].unobserve).toHaveBeenCalledWith(first);
      expect(instances[0].unobserve).toHaveBeenCalledWith(second);
      expect(instances[0].disconnect).toHaveBeenCalledTimes(1);

      const third = document.createElement('span');
      observeTextMotion(third, vi.fn());
      expect(instances).toHaveLength(2);
    } finally {
      restore();
    }
  });

  it('limpia listeners y desconecta al cancelar antes de intersectar', async () => {
    const restore = stubMotionPreference(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      const { observeTextMotion } = await loadObserver();
      const element = document.createElement('span');
      const onEnter = vi.fn();
      const stop = observeTextMotion(element, onEnter);
      stop();

      expect(instances[0].unobserve).toHaveBeenCalledWith(element);
      expect(instances[0].disconnect).toHaveBeenCalledTimes(1);

      instances[0].callback([{ target: element, isIntersecting: true }]);
      expect(onEnter).not.toHaveBeenCalled();
    } finally {
      restore();
    }
  });

  it('no observa y entra directo con movimiento reducido', async () => {
    const restore = stubMotionPreference(true);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      const { observeTextMotion } = await loadObserver();
      const onEnter = vi.fn();
      const stop = observeTextMotion(document.createElement('span'), onEnter);
      expect(onEnter).toHaveBeenCalledTimes(1);
      expect(instances).toHaveLength(0);
      expect(stop()).toBeUndefined();
    } finally {
      restore();
    }
  });

  it('entra directo sin IntersectionObserver', async () => {
    const restore = stubMotionPreference(false);
    vi.stubGlobal('IntersectionObserver', undefined);
    try {
      const { observeTextMotion } = await loadObserver();
      const onEnter = vi.fn();
      observeTextMotion(document.createElement('span'), onEnter);
      expect(onEnter).toHaveBeenCalledTimes(1);
    } finally {
      restore();
    }
  });

  it('tolera la ausencia de matchMedia', async () => {
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.stubGlobal('matchMedia', undefined);
    try {
      const { observeTextMotion } = await loadObserver();
      expect(() => observeTextMotion(document.createElement('span'), vi.fn())).not.toThrow();
      expect(instances).toHaveLength(1);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
