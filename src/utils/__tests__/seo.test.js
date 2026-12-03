import { describe, it, expect } from 'vitest';
import { generateProductDescription, generateProductKeywords } from '../seo';

describe('generateProductDescription', () => {
  it('does not throw and reports "Consultar" when price is null', () => {
    const text = generateProductDescription({ name: 'Teclado', brand: 'Redragon', price: null, stock: 1 });

    expect(text).toContain('Precio: Consultar');
    expect(text).not.toContain('null');
  });

  it('formats a numeric price with argentine grouping', () => {
    const text = generateProductDescription({ name: 'Mouse', price: 1250000, stock: 2 });

    expect(text).toContain('$1.250.000');
    expect(text).toContain('Disponible');
  });

  it('does not throw with a missing product or missing brand', () => {
    expect(() => generateProductDescription()).not.toThrow();
    expect(() => generateProductDescription({ name: 'Solo nombre' })).not.toThrow();
  });
});

describe('generateProductKeywords', () => {
  it('omits undefined fields instead of printing them', () => {
    const keywords = generateProductKeywords({ name: 'Placa' });

    expect(keywords).not.toContain('undefined');
    expect(keywords).toContain('Placa');
  });
});
