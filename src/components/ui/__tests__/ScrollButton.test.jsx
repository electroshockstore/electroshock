// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ScrollButton from '../ScrollButton';

beforeEach(() => {
  vi.useFakeTimers();
  const root = document.createElement('div');
  root.id = 'portal-root';
  document.body.appendChild(root);
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

afterEach(() => {
  cleanup();
  document.getElementById('portal-root')?.remove();
  vi.useRealTimers();
  vi.restoreAllMocks();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

const scrollTo = (y) => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
  window.dispatchEvent(new Event('scroll'));
};

describe('ScrollButton', () => {
  it('aparece pasado el umbral, se oculta con scroll activo y vuelve al quedar quieto', () => {
    render(<ScrollButton />);
    const button = screen.getByRole('button', { name: 'Ir al inicio' });
    expect(button.tabIndex).toBe(-1);

    act(() => scrollTo(300));
    expect(button.tabIndex).toBe(-1);

    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(button.tabIndex).toBe(0);

    act(() => scrollTo(40));
    expect(button.tabIndex).toBe(-1);

    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(button.tabIndex).toBe(-1);
  });
});
