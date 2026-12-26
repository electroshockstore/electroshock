// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useScrollActivity } from '../useScrollActivity';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

describe('useScrollActivity', () => {
  it('espera a que termine el desplazamiento antes de mostrar los controles', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useScrollActivity(100, 1200));
    const scroll = (y) => {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
      window.dispatchEvent(new Event('scroll'));
    };
    act(() => scroll(150));
    expect(result.current).toBe(true);
    act(() => vi.advanceTimersByTime(1000));
    act(() => scroll(200));
    act(() => vi.advanceTimersByTime(1199));
    expect(result.current).toBe(true);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(false);
    act(() => scroll(50));
    expect(result.current).toBe(false);
  });
});
