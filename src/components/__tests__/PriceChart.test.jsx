// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';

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

    expect(screen.getByText('Histórico de Precios')).toBeTruthy();
    expect(screen.getByText('$120.000')).toBeTruthy();
    expect(container.querySelector('svg')).toBeTruthy();
    expect(container.querySelectorAll('circle').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Promedio')).toBeTruthy();
  });
});
