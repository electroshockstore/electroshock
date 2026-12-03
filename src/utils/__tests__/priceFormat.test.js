import { describe, it, expect } from 'vitest';
import { formatPrice, formatPriceNumber } from '../formatPrice';

describe('formatPrice', () => {
  it('prefixes the argentine peso symbol and rounds to an integer', () => {
    expect(formatPrice(1234.6)).toBe('$ 1.235');
    expect(formatPrice(0)).toBe('$ 0');
    expect(formatPrice(999)).toBe('$ 999');
  });

  it('uses argentine thousands grouping', () => {
    expect(formatPrice(1250000)).toBe('$ 1.250.000');
  });
});

describe('formatPriceNumber', () => {
  it('formats without the currency symbol', () => {
    expect(formatPriceNumber(1250000)).toBe('1.250.000');
    expect(formatPriceNumber(0)).toBe('0');
  });

  it('keeps decimals intact', () => {
    expect(formatPriceNumber(1234.6)).toBe('1.234,6');
  });
});
