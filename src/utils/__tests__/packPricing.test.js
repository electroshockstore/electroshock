import { describe, it, expect } from 'vitest';
import { getPackPricing } from '../packPricing';

describe('getPackPricing', () => {
  it('keeps the flash sale pricing for a single unit', () => {
    const pricing = getPackPricing({ price: 100000, discountPercentage: 10 });

    expect(pricing).toMatchObject({
      unitOriginal: 100000,
      unitDiscounted: 90000,
      originalPrice: 100000,
      discountedPrice: 90000,
      savings: 10000,
      packSize: 1,
    });
  });

  it('applies a fixed discount per unit across a 3-unit pack', () => {
    const pricing = getPackPricing({
      price: 45000,
      fixedDiscount: 5000,
      packSize: 3,
    });

    expect(pricing.unitDiscounted).toBe(40000);
    expect(pricing.originalPrice).toBe(135000);
    expect(pricing.discountedPrice).toBe(120000);
    expect(pricing.savings).toBe(15000);
    expect(pricing.packSize).toBe(3);
  });

  it('never returns a negative unit price', () => {
    const pricing = getPackPricing({ price: 3000, fixedDiscount: 5000 });

    expect(pricing.unitDiscounted).toBe(0);
    expect(pricing.discountedPrice).toBe(0);
  });
});
