import { describe, it, expect } from 'vitest';
import {
  buildChartData,
  computePriceDomain,
  formatCompactPrice,
  getChartGeometry,
  pickLabelIndexes,
} from '../priceChartData';

const sample = [
  { formattedDate: '1 ene 2026', price: 100000 },
  { formattedDate: '15 ene 2026', price: 120000 },
  { formattedDate: '1 feb 2026', price: 110000 },
];

describe('buildChartData', () => {
  it('maps dates, prices and indexes', () => {
    const data = buildChartData(sample);
    expect(data).toHaveLength(3);
    expect(data[0]).toEqual({
      fecha: '1 ene',
      fechaCompleta: '1 ene 2026',
      precio: 100000,
      index: 0,
    });
  });

  it('duplicates a single point as "Actual"', () => {
    const data = buildChartData([sample[0]]);
    expect(data).toHaveLength(2);
    expect(data[1].fecha).toBe('Actual');
    expect(data[1].precio).toBe(sample[0].price);
  });
});

describe('computePriceDomain', () => {
  it('applies 10% padding rounded to thousands', () => {
    const { yMin, yMax, avgPrice } = computePriceDomain([100000, 120000, 110000]);
    expect(yMin).toBeLessThan(100000);
    expect(yMax).toBeGreaterThan(120000);
    expect(yMin % 1000).toBe(0);
    expect(yMax % 1000).toBe(0);
    expect(avgPrice).toBeCloseTo(110000);
  });

  it('falls back to 5% of price when min === max', () => {
    const { yMin, yMax } = computePriceDomain([50000, 50000]);
    expect(yMax - yMin).toBeGreaterThan(0);
  });
});

describe('getChartGeometry', () => {
  it('first point is top-left-ish and last is bottom-right-ish for rising series', () => {
    const domain = computePriceDomain(sample.map((s) => s.price));
    const geo = getChartGeometry(buildChartData(sample), domain);
    expect(geo.points).toHaveLength(3);
    expect(geo.points[0].y).toBeGreaterThan(geo.points[2].y);
    expect(geo.points[0].x).toBeLessThan(geo.points[2].x);
    expect(geo.linePath.startsWith('M')).toBe(true);
    expect(geo.areaPath.endsWith('Z')).toBe(true);
    expect(geo.yTicks).toHaveLength(5);
  });
});

describe('pickLabelIndexes', () => {
  it('shows all when count <= max', () => {
    expect(pickLabelIndexes(4, 6)).toEqual([0, 1, 2, 3]);
  });

  it('thins out evenly keeping first and last', () => {
    const indexes = pickLabelIndexes(30, 6);
    expect(indexes).toHaveLength(6);
    expect(indexes[0]).toBe(0);
    expect(indexes[indexes.length - 1]).toBe(29);
  });
});

describe('formatCompactPrice', () => {
  it('formats thousands and millions', () => {
    expect(formatCompactPrice(1500000)).toBe('$1.5M');
    expect(formatCompactPrice(250000)).toBe('$250k');
    expect(formatCompactPrice(999)).toBe('$999');
  });
});
