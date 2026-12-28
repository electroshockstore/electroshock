// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import ProductInfo from '../ProductInfo';

afterEach(() => cleanup());

const item = {
  id: 207,
  name: 'Kingston A400 960GB - SSD SATA III 2.5"',
  priceCurrent: '$ 230.000',
  priceOriginal: '$ 250.000',
  savingsLabel: 'Ahorrás $ 20.000',
  stockLabel: '12 u.',
  cta: null,
};

const product = {
  brand: 'Kingston',
  price: 250000,
  discountPercentage: 8,
  fixedDiscount: null,
};

describe('ProductInfo', () => {
  it('muestra el código de referencia, barcode y datos técnicos', () => {
    const { container } = render(<ProductInfo item={item} product={product} />);

    expect(screen.getByText(/ES-0207/)).toBeTruthy();
    expect(screen.getByText(/Marca/)).toBeTruthy();
    expect(screen.getByText(/Descuento/)).toBeTruthy();
    expect(screen.getByText(/Stock/)).toBeTruthy();
    expect(screen.getByText('Kingston')).toBeTruthy();
    expect(screen.getByText('8% OFF')).toBeTruthy();
    expect(container.querySelector('[style*="repeating-linear-gradient"]')).toBeTruthy();
  });

  it('muestra el ahorro en un badge técnico', () => {
    render(<ProductInfo item={item} product={product} />);

    const savings = screen.getByText('Ahorrás $ 20.000');
    expect(savings.className).toContain('font-landing');
    expect(savings.className).toContain('bg-[#c8f519]');
  });
});
