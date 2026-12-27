// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCollapseOnScroll } from '../useCollapseOnScroll';

const originalRaf = window.requestAnimationFrame;

const scroll = (y) => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
  window.dispatchEvent(new Event('scroll'));
};

beforeEach(() => {
  window.requestAnimationFrame = (callback) => {
    callback(0);
    return 1;
  };
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  window.requestAnimationFrame = originalRaf;
});

describe('useCollapseOnScroll', () => {
  it('mientras scrollea no muestra la compacta: oculta el completo solo cuando el contenido cubre su altura', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { result } = renderHook(() => useCollapseOnScroll(140, 4, false));

    act(() => scroll(20));
    expect(result.current).toEqual({ collapsed: false, hidden: false });

    act(() => scroll(150));
    expect(result.current).toEqual({ collapsed: false, hidden: false });

    act(() => scroll(230));
    expect(result.current).toEqual({ collapsed: false, hidden: true });
  });

  it('al quedar quieto muestra la compacta si scrolleó, o la completa si volvió arriba', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { result } = renderHook(() => useCollapseOnScroll(140, 4, false));

    act(() => scroll(230));
    expect(result.current).toEqual({ collapsed: false, hidden: true });

    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(result.current).toEqual({ collapsed: true, hidden: false });

    act(() => scroll(120));
    expect(result.current).toEqual({ collapsed: false, hidden: false });
  });

  it('mientras hay scroll activo queda oculto aunque cambie de dirección', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { result } = renderHook(() => useCollapseOnScroll(140, 4, false));

    act(() => scroll(240));
    expect(result.current).toEqual({ collapsed: false, hidden: true });

    act(() => scroll(300));
    expect(result.current.hidden).toBe(true);

    act(() => scroll(250));
    expect(result.current.hidden).toBe(true);
  });

  it('si vuelve cerca del tope durante el scroll muestra el header completo sin huecos', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { result } = renderHook(() => useCollapseOnScroll(140, 4, false));

    act(() => scroll(240));
    expect(result.current).toEqual({ collapsed: false, hidden: true });

    act(() => scroll(210));
    expect(result.current).toEqual({ collapsed: false, hidden: false });

    act(() => scroll(130));
    expect(result.current).toEqual({ collapsed: false, hidden: false });
  });

  it('no oculta ni colapsa cuando forceCollapsed está activo', () => {
    const { result } = renderHook(() => useCollapseOnScroll(140, 4, true));

    act(() => scroll(300));
    expect(result.current).toEqual({ collapsed: true, hidden: false });
  });
});
