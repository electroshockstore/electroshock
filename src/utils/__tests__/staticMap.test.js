import { describe, it, expect } from 'vitest';
import { buildStaticMap } from '../staticMap';

describe('buildStaticMap', () => {
  it('devuelve una grilla 2x2 de tiles y un marcador centrado para BZ Cruce', () => {
    const map = buildStaticMap(-34.77826, -58.2633369);

    expect(map.zoom).toBe(16);
    expect(map.tiles).toEqual([
      'https://tile.openstreetmap.org/16/22160/39527.png',
      'https://tile.openstreetmap.org/16/22161/39527.png',
      'https://tile.openstreetmap.org/16/22160/39528.png',
      'https://tile.openstreetmap.org/16/22161/39528.png',
    ]);
    expect(map.marker).toEqual({ x: '74.16%', y: '56.03%' });
  });

  it('mantiene el marcador dentro del 25%-75% para cualquier coordenada', () => {
    const map = buildStaticMap(-34.7792778, -58.2781982);

    expect(map.tiles).toHaveLength(4);
    for (const axis of ['x', 'y']) {
      const value = Number.parseFloat(map.marker[axis]);
      expect(value).toBeGreaterThanOrEqual(25);
      expect(value).toBeLessThanOrEqual(75);
    }
  });
});
