// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, waitFor } from '@testing-library/react';
import MotionReveal from '../MotionReveal';

afterEach(() => cleanup());

describe('MotionReveal', () => {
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
