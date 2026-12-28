// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import CompactProductCard from '../CompactProductCard';

afterEach(cleanup);

const product = {
  id: 1,
  name: 'SSD Test 1TB',
  brand: 'TestBrand',
  images: ['/images/test.webp'],
  price: 100000,
  stock: 5,
};

describe('CompactProductCard', () => {
  it('carga la imagen de la tarjeta en diferido y sin bloquear el hilo', () => {
    const { container } = render(
      <CompactProductCard
        product={product}
        compatibilityResult={{ status: 'green', reasons: [] }}
        isSelected={false}
        onClick={() => {}}
        onAddToBuild={() => {}}
      />
    );
    const image = container.querySelector('img');
    expect(image).toBeTruthy();
    expect(image.getAttribute('loading')).toBe('lazy');
    expect(image.getAttribute('decoding')).toBe('async');
  });
});
