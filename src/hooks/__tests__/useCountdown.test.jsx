// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useCountdown } from '../useCountdown';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('useCountdown', () => {
  it('pausa en segundo plano y recalcula al volver', () => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
    const { result, unmount } = renderHook(() => useCountdown(10000, 10000));
    expect(vi.getTimerCount()).toBe(1);
    act(() => {
      hidden.mockReturnValue(true);
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(vi.getTimerCount()).toBe(0);
    act(() => vi.advanceTimersByTime(12000));
    act(() => {
      hidden.mockReturnValue(false);
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(result.current.expired).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
    unmount();
    hidden.mockRestore();
  });

  it('reduce la proporción restante al cruzar un minuto y llega a cero', () => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
    const { result } = renderHook(() => useCountdown(61000, 120000));
    expect(result.current.remainingRatio).toBeCloseTo(61000 / 120000);
    expect(result.current.minuteRatio).toBe(1);
    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.seconds).toBe(59);
    expect(result.current.remainingRatio).toBeLessThan(61000 / 120000);
    expect(result.current.minuteRatio).toBe(0.5);
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.minuteRatio).toBe(0.5);
    act(() => vi.advanceTimersByTime(58000));
    expect(result.current.remainingRatio).toBe(0);
    expect(result.current.expired).toBe(true);
  });
});
