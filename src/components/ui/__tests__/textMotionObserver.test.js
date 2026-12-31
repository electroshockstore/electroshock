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

  it('solo entra con el elemento completamente visible y respeta bloques más altos que el viewport', async () => {
    const restore = stubMotionPreference(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const root = { top: 0, left: 0, bottom: 800, right: 390, width: 390, height: 800 };
    const entry = (element, height, visibleHeight) => ({
      target: element,
      isIntersecting: true,
      rootBounds: root,
      boundingClientRect: { top: 0, left: 0, right: 390, bottom: height, width: 390, height },
      intersectionRect: { top: 0, left: 0, right: 390, bottom: visibleHeight, width: 390, height: visibleHeight },
    });
    try {
      const { observeTextMotion } = await loadObserver();
      const short = document.createElement('span');
      const onShort = vi.fn();
      observeTextMotion(short, onShort);

      instances[0].callback([entry(short, 200, 120)]);
      expect(onShort).not.toHaveBeenCalled();
      instances[0].callback([entry(short, 200, 190)]);
      expect(onShort).toHaveBeenCalledTimes(1);

      const tall = document.createElement('div');
      const onTall = vi.fn();
      observeTextMotion(tall, onTall);

      instances[0].callback([entry(tall, 2000, 700)]);
      expect(onTall).not.toHaveBeenCalled();
      instances[0].callback([entry(tall, 2000, 730)]);
      expect(onTall).toHaveBeenCalledTimes(1);
    } finally {
      restore();
    }
  });

  it('con replay solo sale al desaparecer por completo y vuelve a entrar al reaparecer', async () => {
    const restore = stubMotionPreference(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const root = { top: 0, left: 0, bottom: 800, right: 390, width: 390, height: 800 };
    const entry = (element, visibleHeight) => ({
      target: element,
      isIntersecting: true,
      rootBounds: root,
      boundingClientRect: { top: 0, left: 0, right: 390, bottom: 200, width: 390, height: 200 },
      intersectionRect: { top: 0, left: 0, right: 390, bottom: visibleHeight, width: 390, height: visibleHeight },
    });
    try {
      const { observeViewportEntry } = await loadObserver();
      const element = document.createElement('div');
      const onEnter = vi.fn();
      const onLeave = vi.fn();
      observeViewportEntry(element, { onEnter, onLeave });

      instances[0].callback([entry(element, 200)]);
      expect(onEnter).toHaveBeenCalledTimes(1);

      instances[0].callback([entry(element, 40)]);
      expect(onLeave).not.toHaveBeenCalled();

      instances[0].callback([{ target: element, isIntersecting: false }]);
      expect(onLeave).toHaveBeenCalledTimes(1);

      instances[0].callback([entry(element, 200)]);
      expect(onEnter).toHaveBeenCalledTimes(2);
    } finally {
      restore();
    }
  });
});
