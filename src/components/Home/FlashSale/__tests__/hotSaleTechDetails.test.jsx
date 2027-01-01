// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import HotSaleSection from '../HotSaleSection';

vi.mock('../FlashSaleWhatsAppButton', () => ({
  default: ({ label }) => <button type="button">{label}</button>,
}));

const PRODUCTS = [
  {
    id: 1,
    name: 'Teclado Test',
    brand: 'Marca',
    price: 10000,
    discountPercentage: 10,
    stock: 12,
    images: ['/x.webp'],
    category: 'Teclados',
  },
  {
    id: 2,
    name: 'Mouse Test',
    brand: 'Marca',
    price: 20000,
    discountPercentage: 25,
    stock: 3,
    images: ['/y.webp'],
    category: 'Mouses',
  },
];

const renderSection = () =>
  render(<HotSaleSection targetMs={Date.now() + 600000} durationMs={600000} products={PRODUCTS} />);

afterEach(() => cleanup());

describe('HotSaleSection mobile tech details', () => {
  it('no tapa ni satura las letras del escenario: sin HUD superior ni pedestal', () => {
    const { container } = renderSection();
    expect(screen.queryByText('Oferta activa')).toBeNull();
    expect(screen.queryByText(/Pieza 0\d\/0\d/)).toBeNull();
    expect(container.querySelector('img[src*="pedestal.avif"]')).toBeNull();
    expect(container.querySelector('.hero-scan')).toBeTruthy();
    expect(screen.getByText('Ref ES-0001')).toBeTruthy();
  });

  it('muestra el countdown compacto con el porcentaje dentro de la barra', () => {
    const { container } = renderSection();
    expect(screen.queryByText('Termina en')).toBeNull();
    expect(screen.queryByText('Tiempo restante')).toBeNull();
    expect(screen.getByText('días').className).toContain('sr-only');
    expect(container.querySelector('[data-flash-percent]')).toBeTruthy();
  });

  it('integra la marca ElectroShock al título (puño junto al bloque relámpago)', () => {
    const { container } = renderSection();
    const mark = container.querySelector('.hot-sale-heading .hot-sale-title-mark');
    const img = mark?.querySelector('img');
    expect(mark).toBeTruthy();
    expect(mark.tagName).toBe('PICTURE');
    expect(img?.getAttribute('src')).toBe('/images/hero/herologo-640.webp');
    expect(img?.getAttribute('aria-hidden')).toBe('true');
    expect(img?.getAttribute('alt')).toBe('');
  });

  it('muestra la grilla de specs y actualiza código y pieza al cambiar de producto', () => {
    renderSection();
    expect(screen.getByText('Marca')).toBeTruthy();
    expect(screen.getByText('10% OFF')).toBeTruthy();
    expect(screen.getByText('12 u.')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Destacar Mouse Test' }));

    expect(screen.getByText('Ref ES-0002')).toBeTruthy();
    expect(screen.getByText('25% OFF')).toBeTruthy();
    expect(screen.getByText('¡Últimas 3!')).toBeTruthy();
  });
});
