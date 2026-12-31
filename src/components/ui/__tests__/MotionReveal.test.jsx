// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, render, screen, cleanup, waitFor } from '@testing-library/react';
import MotionReveal from '../MotionReveal';

afterEach(() => cleanup());

const rootBox = { top: 0, left: 0, bottom: 800, right: 400, width: 400, height: 800 };

const entryFor = (element, visibleHeight, { height = 200, width = 300, intersecting = true } = {}) => ({
  target: element,
  isIntersecting: intersecting,
  rootBounds: rootBox,
  boundingClientRect: { top: 0, left: 0, bottom: height, right: width, width, height },
  intersectionRect: {
    top: 0, left: 0, right: width, bottom: visibleHeight, width, height: visibleHeight,
  },
});

const stubBelowFold = () => {
  const original = HTMLElement.prototype.getBoundingClientRect;
  HTMLElement.prototype.getBoundingClientRect = () => ({
    top: 2000, bottom: 2100, left: 0, right: 100, width: 100, height: 100, x: 0, y: 2000,
  });
  return () => { HTMLElement.prototype.getBoundingClientRect = original; };
};

describe('MotionReveal', () => {
  it('arma el estado pendiente antes de pintar si está fuera del viewport', () => {
    class TestObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="slide-up">Tarjeta</MotionReveal>);
      expect(screen.getByText('Tarjeta').dataset.phase).toBe('leave');
    } finally {
      restoreRect();
      cleanup();
      vi.unstubAllGlobals();
    }
  });

  it('revela solo cuando el elemento entró completo al viewport', () => {
    let notify;
    class TestObserver {
      constructor(callback) { notify = callback; }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="slide-up">Tarjeta</MotionReveal>);
      const element = screen.getByText('Tarjeta');
      expect(element.dataset.phase).toBe('leave');

      act(() => notify([entryFor(element, 120)]));
      expect(element.dataset.phase).toBe('leave');

      act(() => notify([entryFor(element, 190)]));
      expect(element.dataset.phase).toBe('enter');
    } finally {
      restoreRect();
      cleanup();
      vi.unstubAllGlobals();
    }
  });

  it('considera entrada completa cuando un bloque más alto que el viewport lo cubre', () => {
    let notify;
    class TestObserver {
      constructor(callback) { notify = callback; }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal animation="slide-up">Bloque</MotionReveal>);
      const element = screen.getByText('Bloque');

      act(() => notify([entryFor(element, 700, { height: 2000, width: 400 })]));
      expect(element.dataset.phase).toBe('leave');

      act(() => notify([entryFor(element, 730, { height: 2000, width: 400 })]));
      expect(element.dataset.phase).toBe('enter');
    } finally {
      restoreRect();
      cleanup();
      vi.unstubAllGlobals();
    }
  });

  it('permite salir y volver a entrar cuando replay está activo, solo al salir por completo', () => {
    let notify;
    class TestObserver {
      constructor(callback) { notify = callback; }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);
    try {
      render(<MotionReveal replay animation="slide-up">Tarjeta</MotionReveal>);
      const element = screen.getByText('Tarjeta');

      act(() => notify([entryFor(element, 200)]));
      expect(element.dataset.phase).toBe('enter');

      act(() => notify([entryFor(element, 40)]));
      expect(element.dataset.phase).toBe('enter');

      act(() => notify([{ target: element, isIntersecting: false }]));
      expect(element.dataset.phase).toBe('leave');

      act(() => notify([entryFor(element, 200)]));
      expect(element.dataset.phase).toBe('enter');
    } finally {
      cleanup();
      vi.unstubAllGlobals();
    }
  });

  it('sin IntersectionObserver queda visible (fallback)', async () => {
    render(
      <MotionReveal animation="slide-up" className="caja">
        Contenido
      </MotionReveal>
    );

    const el = screen.getByText('Contenido');
    expect(el.classList.contains('caja')).toBe(true);
    await waitFor(() => expect(el.style.opacity).toBe('1'));
    expect(el.style.transform).toBe('none');
  });

  it('con reduced-motion renderiza visible de entrada', () => {
    const original = window.matchMedia;
    window.matchMedia = (query) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    });
    try {
      render(<MotionReveal animation="scale">Animado</MotionReveal>);
      const el = screen.getByText('Animado');
      expect(el.style.opacity).toBe('1');
      expect(el.style.transition).toBe('');
    } finally {
      window.matchMedia = original;
    }
  });

  it('con disabled pinta visible sin observar', () => {
    const observe = vi.fn();
    class TestObserver {
      constructor() {}
      observe = observe;
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);
    const restoreRect = stubBelowFold();
    try {
      render(<MotionReveal disabled animation="slide-up">Visible</MotionReveal>);
      const el = screen.getByText('Visible');
      expect(el.dataset.phase).toBe('enter');
      expect(el.style.opacity).toBe('1');
      expect(observe).not.toHaveBeenCalled();
    } finally {
      restoreRect();
      cleanup();
      vi.unstubAllGlobals();
    }
  });
});
