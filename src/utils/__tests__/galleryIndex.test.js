import { describe, it, expect } from 'vitest';
import { nextIndex, previousIndex, clampIndex, resolveGalleryImage } from '../galleryIndex';

describe('nextIndex / previousIndex', () => {
  it('no rompe con galeria vacia (nunca NaN ni modulo cero)', () => {
    expect(nextIndex(0, 0)).toBe(0);
    expect(nextIndex(4, 0)).toBe(0);
    expect(previousIndex(0, 0)).toBe(0);
    expect(Number.isNaN(nextIndex(0, 0))).toBe(false);
  });

  it('rotula circularmente con imagenes presentes', () => {
    expect(nextIndex(0, 3)).toBe(1);
    expect(nextIndex(2, 3)).toBe(0);
    expect(previousIndex(0, 3)).toBe(2);
    expect(previousIndex(1, 3)).toBe(0);
  });
});

describe('clampIndex', () => {
  it('resuelve indices fuera de rango al principio', () => {
    expect(clampIndex(5, 2)).toBe(0);
    expect(clampIndex(-1, 2)).toBe(0);
  });

  it('conserva indices validos', () => {
    expect(clampIndex(0, 2)).toBe(0);
    expect(clampIndex(1, 2)).toBe(1);
  });

  it('devuelve 0 con galeria vacia', () => {
    expect(clampIndex(0, 0)).toBe(0);
    expect(clampIndex(3, 0)).toBe(0);
  });
});

describe('resolveGalleryImage', () => {
  it('muestra la imagen siguiente aunque la anterior haya fallado', () => {
    const state = resolveGalleryImage(['a.webp', 'b.webp'], 1, new Set(['a.webp']));

    expect(state).toEqual({ src: 'b.webp', index: 1, showFallback: false });
  });

  it('muestra fallback cuando la imagen actual fallo', () => {
    const state = resolveGalleryImage(['a.webp', 'b.webp'], 0, new Set(['a.webp']));

    expect(state.showFallback).toBe(true);
    expect(state.src).toBe('a.webp');
  });

  it('muestra fallback sin imagen cuando la galeria esta vacia', () => {
    const state = resolveGalleryImage([], 0, new Set());

    expect(state).toEqual({ src: undefined, index: 0, showFallback: true });
  });

  it('cae al indice 0 cuando el producto nuevo tiene menos imagenes', () => {
    const state = resolveGalleryImage(['nueva.webp'], 4, new Set());

    expect(state).toEqual({ src: 'nueva.webp', index: 0, showFallback: false });
  });
});
