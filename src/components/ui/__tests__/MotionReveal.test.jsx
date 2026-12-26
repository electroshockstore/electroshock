// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, render, screen, cleanup, waitFor } from '@testing-library/react';
import MotionReveal from '../MotionReveal';

afterEach(() => cleanup());

describe('MotionReveal', () => {
  it('permite salir y volver a entrar cuando replay está activo', () => {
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
      act(() => notify([{ target: element, isIntersecting: false }]));
      expect(element.dataset.phase).toBe('leave');
      act(() => notify([{ target: element, isIntersecting: true }]));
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
});
