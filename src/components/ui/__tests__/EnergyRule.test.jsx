// @vitest-environment jsdom
import { act, cleanup, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { cwd } from 'node:process';
import { afterEach, describe, expect, it, vi } from 'vitest';
import EnergyRule from '../EnergyRule';
import {
  markFirstPaintComplete,
  resetFirstPaintForTests,
} from '../../../utils/firstPaint';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('EnergyRule', () => {
  it('no anima contenido visible durante el boot (solo deja el riel)', () => {
    resetFirstPaintForTests();
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = () => ({
      top: 40, bottom: 42, left: 0, right: 200, width: 200, height: 2, x: 0, y: 40,
    });
    try {
      const { container } = render(<EnergyRule />);
      expect(container.querySelector('.energy-rule__rail')).toBeTruthy();
      expect(container.querySelector('.energy-line')).toBeNull();
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
    }
  });

  it('se energiza una sola vez al entrar en viewport', () => {
    resetFirstPaintForTests();
    markFirstPaintComplete();
    let notify;
    class TestObserver {
      constructor(callback) {
        notify = callback;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);

    const { container } = render(<EnergyRule />);
    const rule = container.querySelector('.energy-rule');
    expect(container.querySelector('.energy-line')).toBeNull();

    act(() => notify([{ target: rule, isIntersecting: true }]));
    const line = container.querySelector('.energy-line');
    expect(line).toBeTruthy();
    expect(line.dataset.once).toBe('true');
  });

  it('oculta el flujo con movimiento reducido y gama baja', () => {
    const css = readFileSync(cwd() + '/src/components/ui/energyRule.css', 'utf8');
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce/);
    expect(css).toMatch(/\.energy-rule\s+\.energy-line/);
  });
});
