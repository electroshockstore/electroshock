// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../../layout/Footer';
import ComboEntregaSection from '../DesktopLanding/ComboEntregaSection';
import HotSaleSection from '../FlashSale/HotSaleSection';
import MayoristaSection from '../DesktopLanding/MayoristaSection';

const { useMayoristaProducts } = vi.hoisted(() => ({ useMayoristaProducts: vi.fn() }));
vi.mock('../../../hooks/useMayoristaProducts', () => ({
  useMayoristaProducts,
  default: useMayoristaProducts,
}));
vi.mock('../FlashSale/FlashSaleWhatsAppButton', () => ({
  default: ({ label }) => <button type="button">{label}</button>,
}));

const createObserverMock = () => {
  const instances = [];
  const MockIntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
      this.observe = vi.fn();
      this.unobserve = vi.fn();
      this.disconnect = vi.fn();
      instances.push(this);
    }
  };
  return { MockIntersectionObserver, instances };
};

const observedElements = (instances) =>
  instances.flatMap((instance) => instance.observe.mock.calls.map(([element]) => element));

const stubViewport = (desktop) => {
  const original = window.matchMedia;
  window.matchMedia = vi.fn((query) => ({
    matches: query.includes('min-width: 1024px') ? desktop : false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  return () => { window.matchMedia = original; };
};

const stubBelowFold = () => {
  const original = HTMLElement.prototype.getBoundingClientRect;
  HTMLElement.prototype.getBoundingClientRect = () => ({
    top: 2000, bottom: 2200, left: 0, right: 390, width: 390, height: 200, x: 0, y: 2000,
  });
  return () => { HTMLElement.prototype.getBoundingClientRect = original; };
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  useMayoristaProducts.mockReset();
});

describe('verifier: mobile section wiring (S1/S3)', () => {
  it('Footer: mobile wrapper is visible and not observed; desktop wrapper keeps reveal', () => {
    const { MockIntersectionObserver, instances } = createObserverMock();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    let restoreViewport = stubViewport(false);
    let restoreRect = stubBelowFold();
    try {
      const { container } = render(<MemoryRouter><Footer /></MemoryRouter>);
      const grid = container.querySelector('.motion-reveal.grid');
      expect(grid).toBeTruthy();
      expect(grid.dataset.phase).toBe('enter');
      expect(grid.style.opacity).toBe('1');
      expect(observedElements(instances)).not.toContain(grid);
      const innerText = observedElements(instances).filter((el) => el.hasAttribute('data-text-motion'));
      expect(innerText.length).toBeGreaterThan(0);
    } finally {
      restoreRect();
      restoreViewport();
      cleanup();
      vi.unstubAllGlobals();
    }

    const desktop = createObserverMock();
    vi.stubGlobal('IntersectionObserver', desktop.MockIntersectionObserver);
    restoreViewport = stubViewport(true);
    restoreRect = stubBelowFold();
    try {
      const { container } = render(<MemoryRouter><Footer /></MemoryRouter>);
      const grid = container.querySelector('.motion-reveal.grid');
      expect(grid.dataset.phase).toBe('leave');
      expect(observedElements(desktop.instances)).toContain(grid);
    } finally {
      restoreRect();
      restoreViewport();
    }
  });

  it('ComboEntregaSection: mobile configurador wrapper is disabled/visible; desktop keeps reveal', () => {
    const mobile = createObserverMock();
    vi.stubGlobal('IntersectionObserver', mobile.MockIntersectionObserver);
    let restoreViewport = stubViewport(false);
    let restoreRect = stubBelowFold();
    try {
      const { container } = render(<MemoryRouter><ComboEntregaSection /></MemoryRouter>);
      const card = container.querySelector('.motion-combo-card.motion-combo-left');
      expect(card).toBeTruthy();
      expect(card.dataset.phase).toBe('enter');
      expect(card.style.opacity).toBe('1');
      expect(observedElements(mobile.instances)).not.toContain(card);
      const innerText = observedElements(mobile.instances).filter((el) => el.hasAttribute('data-text-motion'));
      expect(innerText.length).toBeGreaterThan(0);
    } finally {
      restoreRect();
      restoreViewport();
      cleanup();
      vi.unstubAllGlobals();
    }

    const desktop = createObserverMock();
    vi.stubGlobal('IntersectionObserver', desktop.MockIntersectionObserver);
    restoreViewport = stubViewport(true);
    restoreRect = stubBelowFold();
    try {
      const { container } = render(<MemoryRouter><ComboEntregaSection /></MemoryRouter>);
      const card = container.querySelector('.motion-combo-card.motion-combo-left');
      expect(card.dataset.phase).toBe('leave');
      expect(observedElements(desktop.instances)).toContain(card);
    } finally {
      restoreRect();
      restoreViewport();
    }
  });

  it('MayoristaSection: mobile showcase wrapper is disabled/visible; desktop keeps reveal', () => {
    useMayoristaProducts.mockReturnValue({
      config: { enabled: true, packSize: 4 },
      products: [{ id: 1, name: 'Teclado', brand: 'Marca', price: 10000, fixedDiscount: 1000, stock: 12 }],
    });

    const mobile = createObserverMock();
    vi.stubGlobal('IntersectionObserver', mobile.MockIntersectionObserver);
    let restoreViewport = stubViewport(false);
    let restoreRect = stubBelowFold();
    try {
      const { container } = render(<MemoryRouter><MayoristaSection /></MemoryRouter>);
      const wrapper = container.querySelector('.mayorista-showcase-reveal');
      expect(wrapper).toBeTruthy();
      expect(wrapper.dataset.phase).toBe('enter');
      expect(wrapper.style.opacity).toBe('1');
      expect(observedElements(mobile.instances)).not.toContain(wrapper);
    } finally {
      restoreRect();
      restoreViewport();
      cleanup();
      vi.unstubAllGlobals();
    }

    const desktop = createObserverMock();
    vi.stubGlobal('IntersectionObserver', desktop.MockIntersectionObserver);
    restoreViewport = stubViewport(true);
    restoreRect = stubBelowFold();
    try {
      const { container } = render(<MemoryRouter><MayoristaSection /></MemoryRouter>);
      const wrapper = container.querySelector('.mayorista-showcase-reveal');
      expect(wrapper.dataset.phase).toBe('leave');
      expect(observedElements(desktop.instances)).toContain(wrapper);
    } finally {
      restoreRect();
      restoreViewport();
    }
  });

  it('HotSaleSection has no pb-24 tail band and keeps normal pb-2 padding', () => {
    const restoreViewport = stubViewport(false);
    try {
      const { container } = render(
        <HotSaleSection
          targetMs={Date.now() + 600000}
          durationMs={600000}
          products={[{
            id: 1, name: 'Teclado Test', brand: 'Marca', price: 10000,
            discountPercentage: 10, stock: 12, images: ['/x.webp'], category: 'Teclados',
          }]}
        />
      );
      const group = container.querySelector('[role="group"]');
      expect(group).toBeTruthy();
      const strip = group.parentElement;
      expect(strip.className).not.toContain('pb-24');
      expect(strip.className).toMatch(/\bpb-2\b/);
    } finally {
      restoreViewport();
    }
  });

  it('ComboEntregaSection mobile wrapper is flush: no bottom padding tail before Envíos', () => {
    const restoreViewport = stubViewport(false);
    const restoreRect = stubBelowFold();
    try {
      const { container } = render(<MemoryRouter><ComboEntregaSection /></MemoryRouter>);
      const card = container.querySelector('[data-configurador-mobile]');
      expect(card).toBeTruthy();
      const wrapper = card.closest('.mx-4');
      expect(wrapper).toBeTruthy();
      expect(wrapper.className).not.toMatch(/(?:^|\s)pb-(?:[1-9]\d*|px)(?:\s|$)/);
      expect(wrapper.className).toMatch(/\bpb-0\b/);
      expect(wrapper.className).toContain('lg:py-10');
    } finally {
      restoreRect();
      restoreViewport();
    }
  });
});

