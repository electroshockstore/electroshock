// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import TickerBanner from '../TickerBanner';

const createObserverMock = () => {
  const instances = [];
  const MockIntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
      this.observe = vi.fn();
      this.disconnect = vi.fn();
      instances.push(this);
    }
  };
  return { MockIntersectionObserver, instances };
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('TickerBanner', () => {
  it('renderiza los items sin controles de pausa manual', () => {
    const { MockIntersectionObserver } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const { container, getAllByText } = render(<TickerBanner />);

    expect(getAllByText('TIEMPO LIMITADO').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('button')).toHaveLength(0);
    expect(container.querySelector('.ticker')).toBeTruthy();
    expect(container.querySelector('.ticker').className).toContain('bg-[#c8f519]');
    expect(container.querySelector('.landing-pixel')).toBeTruthy();
    expect(container.querySelector('.ticker-track')).toBeTruthy();
  });

  it('pausa la animación fuera del viewport y la reanuda al volver', () => {
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const { container } = render(<TickerBanner items={['STOCK LIMITADO']} />);
    const track = container.querySelector('.ticker-track');
    const observer = instances[0];

    expect(observer.observe).toHaveBeenCalledTimes(1);
    expect(track.style.animationPlayState).toBe('');

    act(() => observer.callback([{ isIntersecting: false }]));
    expect(track.style.animationPlayState).toBe('paused');

    act(() => observer.callback([{ isIntersecting: true }]));
    expect(track.style.animationPlayState).toBe('');
  });

  it('sigue visible sin IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const { container } = render(<TickerBanner items={['PACK X6']} />);

    expect(container.querySelector('.ticker-track').style.animationPlayState).toBe('');
    expect(container.textContent).toContain('PACK X6');
  });
});
