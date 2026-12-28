// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useScrollActivity, useScrollThreshold } from '../useScrollActivity';
import { useScrollEffect } from '../useScrollEffect';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

describe('useScrollActivity', () => {
  it('comparte el listener y notifica solo al cruzar el umbral', () => {
    vi.useFakeTimers();
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const first = renderHook(() => useScrollActivity(0, 1200));
    const second = renderHook(() => useScrollActivity(100, 1200));
    expect(add.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(1);
    act(() => {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 50 });
      window.dispatchEvent(new Event('scroll'));
    });
    expect(first.result.current).toBe(true);
    expect(second.result.current).toBe(false);
    first.unmount();
    expect(remove.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(0);
    second.unmount();
    expect(remove.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(1);
  });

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

  it('useScrollThreshold lee la posición inicial y sigue activo cuando termina el scroll', () => {
    vi.useFakeTimers();
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 300 });
    const { result } = renderHook(() => useScrollThreshold(200, 1200));
    expect(result.current).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(result.current).toBe(true);

    act(() => {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 120 });
      window.dispatchEvent(new Event('scroll'));
    });
    expect(result.current).toBe(false);
  });

  it('comparte una sola suscripción de scroll entre actividad, umbral y useScrollEffect', () => {
    const add = vi.spyOn(window, 'addEventListener');
    const activity = renderHook(() => useScrollActivity(50, 1200));
    const threshold = renderHook(() => useScrollThreshold(200, 1200));
    const legacy = renderHook(() => useScrollEffect(20));
    expect(add.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(1);
    activity.unmount();
    threshold.unmount();
    legacy.unmount();
  });
});
