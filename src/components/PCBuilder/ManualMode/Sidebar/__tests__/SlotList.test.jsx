// @vitest-environment jsdom
import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import SlotList from '../SlotList';

const originalRaf = window.requestAnimationFrame;
const originalCancelRaf = window.cancelAnimationFrame;

beforeEach(() => {
  window.requestAnimationFrame = (callback) => {
    callback(0);
    return 1;
  };
  window.cancelAnimationFrame = () => {};
});

afterEach(() => {
  cleanup();
  window.requestAnimationFrame = originalRaf;
  window.cancelAnimationFrame = originalCancelRaf;
  vi.restoreAllMocks();
});

describe('SlotList', () => {
  it('escucha el scroll de forma pasiva y muestra el indicador solo si queda contenido abajo', () => {
    const add = vi.spyOn(HTMLElement.prototype, 'addEventListener');
    const { container } = render(
      <SlotList
        selectedCategory="cpu"
        getComponent={() => null}
        onCategoryChange={() => {}}
        onRemove={() => {}}
      />
    );

    const scroller = container.querySelector('.sidebar-scroll');
    expect(scroller).toBeTruthy();

    const scrollRegistration = add.mock.calls.find(
      ([type], index) => type === 'scroll' && add.mock.contexts[index] === scroller
    );
    expect(scrollRegistration?.[2]).toMatchObject({ passive: true });

    Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 600 });
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 300 });
    Object.defineProperty(scroller, 'scrollTop', { configurable: true, writable: true, value: 0 });

    act(() => {
      scroller.dispatchEvent(new Event('scroll'));
    });
    expect(container.querySelector('.scroll-indicator')).toBeTruthy();

    scroller.scrollTop = 300;
    act(() => {
      scroller.dispatchEvent(new Event('scroll'));
    });
    expect(container.querySelector('.scroll-indicator')).toBeNull();
  });
});
