// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import MotionReveal from '../MotionReveal';
import TextMotion from '../TextMotion';

const root = { top: 0, left: 0, bottom: 800, right: 390, width: 390, height: 800 };

const entryFor = (target, opts = {}) => {
  const {
    height = 200, width = 390, visibleHeight = height, visibleWidth = width, intersecting = true,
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

const stubBelowFold = () => {
  const original = HTMLElement.prototype.getBoundingClientRect;
  HTMLElement.prototype.getBoundingClientRect = () => ({
    top: 2000, bottom: 2200, left: 0, right: 390, width: 390, height: 200, x: 0, y: 2000,
  });
  return () => { HTMLElement.prototype.getBoundingClientRect = original; };
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.documentElement.className = '';
  document.body.className = '';
});

describe('verifier: MotionReveal (S2)', () => {
  it('below-fold element waits for 90% visibility: 40% and 85% stay hidden, 90% enters', () => {
    const restoreMedia = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="slide-up">Tarjeta</MotionReveal>);
      const el = screen.getByText('Tarjeta');
      expect(el.dataset.phase).toBe('leave');

      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 80 })]));
      expect(el.dataset.phase).toBe('leave');
      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 170 })]));
      expect(el.dataset.phase).toBe('leave');
      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 180 })]));
      expect(el.dataset.phase).toBe('enter');
      expect(el.style.opacity).toBe('1');
      expect(el.style.transform).toBe('none');
    } finally {
      restoreRect();
      restoreMedia();
    }
  });

  it('tall element: requires covering 90% of viewport (700/720 boundary)', () => {
    const restoreMedia = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="slide-up">Bloque</MotionReveal>);
      const el = screen.getByText('Bloque');
      act(() => instances[0].callback([entryFor(el, { height: 2000, width: 390, visibleHeight: 700 })]));
      expect(el.dataset.phase).toBe('leave');
      act(() => instances[0].callback([entryFor(el, { height: 2000, width: 390, visibleHeight: 720 })]));
      expect(el.dataset.phase).toBe('enter');
    } finally {
      restoreRect();
      restoreMedia();
    }
  });

  it('one-shot reveal does not re-hide on exit after entering', () => {
    const restoreMedia = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="slide-up">Unica</MotionReveal>);
      const el = screen.getByText('Unica');
      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 200 })]));
      expect(el.dataset.phase).toBe('enter');
      expect(instances[0].unobserve).toHaveBeenCalledWith(el);
      act(() => instances[0].callback([{ target: el, isIntersecting: false }]));
      expect(el.dataset.phase).toBe('enter');
    } finally {
      restoreRect();
      restoreMedia();
    }
  });

  it('replay stays visible on partial exit and hides only when fully out', () => {
    const restoreMedia = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal replay animation="slide-up">Replay</MotionReveal>);
      const el = screen.getByText('Replay');
      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 180 })]));
      expect(el.dataset.phase).toBe('enter');

      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 80 })]));
      expect(el.dataset.phase).toBe('enter');
      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 1 })]));
      expect(el.dataset.phase).toBe('enter');

      act(() => instances[0].callback([{ target: el, isIntersecting: false }]));
      expect(el.dataset.phase).toBe('leave');

      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 170 })]));
      expect(el.dataset.phase).toBe('leave');
      act(() => instances[0].callback([entryFor(el, { height: 200, visibleHeight: 180 })]));
      expect(el.dataset.phase).toBe('enter');
    } finally {
      restoreRect();
      restoreMedia();
    }
  });

  it('disabled renders visible (phase enter, opacity 1) without observing, even below fold', () => {
    const restoreMedia = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal disabled animation="slide-up">Visible</MotionReveal>);
      const el = screen.getByText('Visible');
      expect(el.dataset.phase).toBe('enter');
      expect(el.style.opacity).toBe('1');
      expect(el.style.transform).toBe('none');
      expect(instances).toHaveLength(0);
    } finally {
      restoreRect();
      restoreMedia();
    }
  });

  it('reduced motion renders visible without observing', () => {
    const restoreMedia = stubMatchMedia(true);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="fade-in">Reducido</MotionReveal>);
      const el = screen.getByText('Reducido');
      expect(el.style.opacity).toBe('1');
      expect(el.style.transform).toBe('none');
      expect(instances).toHaveLength(0);
    } finally {
      restoreRect();
      restoreMedia();
    }
  });

  it('perf-low / is-low-end / reduce-animations render visible without observing', () => {
    for (const [where, cls] of [['html', 'perf-low'], ['html', 'is-low-end'], ['body', 'reduce-animations']]) {
      const restoreMedia = stubMatchMedia(false);
      const { MockIntersectionObserver, instances } = createObserverMock();
      vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
      const restoreRect = stubBelowFold();
      const host = where === 'html' ? document.documentElement : document.body;
      host.classList.add(cls);
      try {
        render(<MotionReveal animation="fade-in">Bajo</MotionReveal>);
        const el = screen.getByText('Bajo');
        expect(el.style.opacity).toBe('1');
        expect(instances).toHaveLength(0);
      } finally {
        restoreRect();
        restoreMedia();
        host.classList.remove(cls);
        cleanup();
      }
    }
  });

  it('missing IntersectionObserver renders visible', () => {
    const restoreMedia = stubMatchMedia(false);
    vi.stubGlobal('IntersectionObserver', undefined);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="fade-in">SinIO</MotionReveal>);
      const el = screen.getByText('SinIO');
      expect(el.style.opacity).toBe('1');
      expect(el.style.transform).toBe('none');
    } finally {
      restoreRect();
      restoreMedia();
    }
  });

  it('adds no scroll listeners while revealing', () => {
    const restoreMedia = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const restoreRect = stubBelowFold();
    const winAdd = vi.spyOn(window, 'addEventListener');
    const docAdd = vi.spyOn(document, 'addEventListener');
    try {
      render(<MotionReveal animation="slide-up" replay>SinScroll</MotionReveal>);
      const scrollCalls = [...winAdd.mock.calls, ...docAdd.mock.calls].filter(([type]) => String(type).includes('scroll'));
      expect(scrollCalls).toEqual([]);
      expect(instances).toHaveLength(1);
    } finally {
      restoreRect();
      restoreMedia();
    }
  });
});

describe('verifier: TextMotion when="view" (S2)', () => {
  it('stays pending at 40% and 85%, enters at 90%', () => {
    const restoreMedia = stubMatchMedia(false);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      render(<TextMotion when="view">Retiro</TextMotion>);
      const el = screen.getByText('Retiro');
      expect(el.dataset.textPending).toBe('true');
      expect(el.dataset.textEntered).toBeUndefined();
      expect(instances).toHaveLength(1);

      act(() => instances[0].callback([entryFor(el, { height: 100, width: 300, visibleHeight: 40, visibleWidth: 300 })]));
      expect(el.dataset.textPending).toBe('true');
      expect(el.dataset.textEntered).toBeUndefined();

      act(() => instances[0].callback([entryFor(el, { height: 100, width: 300, visibleHeight: 85, visibleWidth: 300 })]));
      expect(el.dataset.textPending).toBe('true');
      expect(el.dataset.textEntered).toBeUndefined();

      act(() => instances[0].callback([entryFor(el, { height: 100, width: 300, visibleHeight: 90, visibleWidth: 300 })]));
      expect(el.dataset.textEntered).toBe('true');
      expect(el.dataset.textPending).toBeUndefined();
    } finally {
      restoreMedia();
    }
  });

  it('reduced motion enters immediately without observing', () => {
    const restoreMedia = stubMatchMedia(true);
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    try {
      render(<TextMotion when="view">Quieto</TextMotion>);
      const el = screen.getByText('Quieto');
      expect(el.dataset.textEntered).toBe('true');
      expect(el.dataset.textPending).toBeUndefined();
      expect(instances).toHaveLength(0);
    } finally {
      restoreMedia();
    }
  });

  it('missing IntersectionObserver shows content immediately', () => {
    const restoreMedia = stubMatchMedia(false);
    vi.stubGlobal('IntersectionObserver', undefined);
    try {
      render(<TextMotion when="view">SinIO</TextMotion>);
      const el = screen.getByText('SinIO');
      expect(el.dataset.textEntered).toBe('true');
      expect(el.dataset.textPending).toBeUndefined();
    } finally {
      restoreMedia();
    }
  });
});
