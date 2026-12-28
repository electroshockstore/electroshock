// @vitest-environment jsdom
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../../ui/Portal', () => ({ default: ({ children }) => <>{children}</> }));
vi.mock('../../../../hooks/useDevice', () => ({ useIsIOS: () => false }));

import ProductImageSection from '../ProductImageSection';

afterEach(cleanup);

const images = ['/images/a.webp', '/images/b.webp', '/images/c.webp'];

const renderSection = () =>
  render(
    <ProductImageSection
      images={images}
      name="Producto"
      stock={3}
      stockStatus={{ badgeColor: 'bg-emerald-500' }}
      productId="p1"
    />
  );

describe('ProductImageSection gallery', () => {
  it('mantiene las imágenes montadas y mueve la clase active sin remontar', () => {
    const { container, getByLabelText } = renderSection();

    const initial = [...container.querySelectorAll('.pis-img')];
    expect(initial).toHaveLength(3);
    expect(initial[0].className).toContain('active');
    expect(initial[0].className).toContain('initial');
    expect(initial[0].getAttribute('src')).toBe(images[0]);
    expect(initial[1].hasAttribute('src')).toBe(false);
    expect(initial[2].hasAttribute('src')).toBe(false);

    fireEvent.click(getByLabelText('Ver imagen 2'));

    const after = [...container.querySelectorAll('.pis-img')];
    expect(after).toHaveLength(3);
    expect(after[0]).toBe(initial[0]);
    expect(after[1].className).toContain('active');
    expect(after[1].className).not.toContain('initial');
    expect(after[0].className).not.toContain('active');
  });

  it('muestra la imagen activa solo cuando terminó de cargar', () => {
    const { container, getByLabelText } = renderSection();
    const imagesEls = [...container.querySelectorAll('.pis-img')];

    expect(imagesEls[0].className).not.toContain('loaded');

    fireEvent.load(imagesEls[0]);
    expect(imagesEls[0].className).toContain('loaded');

    fireEvent.click(getByLabelText('Ver imagen 2'));
    const imgs = [...container.querySelectorAll('.pis-img')];
    expect(imgs[1].className).toContain('active');
    expect(imgs[1].className).not.toContain('loaded');
    expect(imgs[0].className).toContain('previous');
    fireEvent.load(imgs[1]);
    expect(imgs[0].className).not.toContain('previous');
    expect(imgs[1].className).toContain('loaded');
  });

  it('reutiliza el StockBadge compartido del catálogo con cantidad y estado', () => {
    const { container } = renderSection();
    const badge = container.querySelector('.product-card-stock-inner');

    expect(badge).toBeTruthy();
    expect(container.querySelector('.pis-stock-badge')).toBeNull();
    expect(badge.closest('.stock-badge-expanded')).toBeTruthy();
    expect(badge.textContent).toContain('3');
    expect(badge.textContent).toContain('Unid.');
  });

  it('muestra cantidad y posición dentro de la píldora de puntos en mobile', () => {
    const { container, getByLabelText } = renderSection();
    const dots = container.querySelector('.pis-dots');

    expect(dots.textContent.replace(/\s+/g, ' ').trim()).toBe('1 / 3');

    fireEvent.click(getByLabelText('Ir a imagen 3'));
    expect(dots.textContent.replace(/\s+/g, ' ').trim()).toBe('3 / 3');
  });
});
