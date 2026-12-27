// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, render, screen, cleanup } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { cwd } from 'node:process';

vi.mock('../../hooks/usePriceHistory', () => ({
  usePriceHistory: () => ({
    history: {
      data: [
        { formattedDate: '1 ene 2026', price: 100000 },
        { formattedDate: '15 ene 2026', price: 120000 },
      ],
      priceChange: 20000,
    },
    loading: false,
    error: null,
  }),
}));

import { PriceChart } from '../PriceChart';

afterEach(() => cleanup());

describe('PriceChart (SVG)', () => {
  it('renderiza el titulo, el precio actual y los puntos de la serie', () => {
    const { container } = render(<PriceChart productId={42} />);

    expect(screen.getByText(/rico de Precios/)).toBeTruthy();
    expect(screen.getByText('$120.000')).toBeTruthy();
    expect(container.querySelector('svg')).toBeTruthy();
    expect(container.querySelectorAll('circle').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Promedio')).toBeTruthy();
  });

  it('anima la entrada del gráfico con clases CSS y escalonado acotado', () => {
    const { container } = render(<PriceChart productId={42} />);

    const line = container.querySelector('path.price-chart-line');
    expect(line).toBeTruthy();
    expect(line.getAttribute('pathLength')).toBe('1');
    expect(container.querySelector('path.price-chart-area')).toBeTruthy();

    const points = container.querySelectorAll('circle.price-chart-point');
    expect(points.length).toBeGreaterThanOrEqual(2);
    expect(points[0].style.getPropertyValue('--point-delay')).toBe('0ms');
    expect(points[1].style.getPropertyValue('--point-delay')).toBe('140ms');
  });

  it('espera a que el gráfico entre en viewport antes de iniciar la animación', () => {
    const callbacks = [];
    class TestObserver {
      constructor(callback) {
        callbacks.push(callback);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    const notify = (entry) => {
      callbacks.forEach((callback) => callback([entry]));
    };
    vi.stubGlobal('IntersectionObserver', TestObserver);
    try {
      const { container } = render(<PriceChart productId={42} />);
      const root = container.querySelector('.price-chart');
      expect(root).toBeTruthy();
      expect(root.getAttribute('data-inview')).toBeNull();

      act(() => notify({ target: root, isIntersecting: true, intersectionRatio: 0.5, rootBounds: { height: 800 }, boundingClientRect: { height: 400 } }));
      expect(root.getAttribute('data-inview')).toBeNull();

      act(() => notify({ target: root, isIntersecting: true, intersectionRatio: 1, rootBounds: { height: 800 }, boundingClientRect: { height: 400 } }));
      expect(root.getAttribute('data-inview')).toBe('true');
    } finally {
      cleanup();
      vi.unstubAllGlobals();
    }
  });

  it('desactiva la animación con movimiento reducido y equipos de gama baja', () => {
    const css = readFileSync(cwd() + '/src/components/priceChart.css', 'utf8');
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce/);
    expect(css).toMatch(/animation-play-state:\s*paused/);
    expect(css).toMatch(/\.price-chart\[data-inview='true'\]/);
    expect(css).toMatch(/\.perf-low\s+\.price-chart-line/);
    expect(css).toMatch(/\.is-low-end\s+\.price-chart-line/);
  });
});
