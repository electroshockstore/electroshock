// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import PickupPointModal from '../PickupPointModal';
import { PICKUP_POINTS } from '../../PuntosRetiro/constants';

const originalMatchMedia = window.matchMedia;
let desktop = false;

beforeEach(() => {
  desktop = false;
  window.matchMedia = (query) => ({
    matches: desktop && query.includes('min-width: 1024px'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const portalRoot = document.createElement('div');
  portalRoot.id = 'portal-root';
  document.body.appendChild(portalRoot);
});

afterEach(() => {
  cleanup();
  document.getElementById('portal-root')?.remove();
  window.matchMedia = originalMatchMedia;
  vi.restoreAllMocks();
});

const renderModal = (props = {}) =>
  render(
    <PickupPointModal
      isOpen
      onClose={() => {}}
      onSelectPoint={() => {}}
      selectedPoint={null}
      subtitle="XPG Spectrix S20G 500GB RGB M.2 NVMe"
      {...props}
    />
  );

describe('PickupPointModal', () => {
  it('en mobile usa bottom sheet alto, carrusel lateral y cards completas sin truncar', () => {
    renderModal();

    expect(screen.getByRole('dialog', { name: 'Puntos de retiro' })).toBeTruthy();
    const sheet = document.querySelector('[class*="max-h-[96dvh]"]');
    expect(sheet).toBeTruthy();

    const container = document.getElementById('portal-root');

    expect(container.querySelector('.truncate')).toBeNull();
    expect(container.querySelector('.line-clamp-1')).toBeNull();

    const track = container.querySelector('.snap-x');
    expect(track).toBeTruthy();
    expect(track.className).toContain('overflow-x-auto');
    expect(track.children).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: /ir al punto/i })).toHaveLength(2);

    expect(screen.getAllByText('Todos los días · Coordinar')).toHaveLength(2);
    expect(screen.getByText('Solo compras mayores a $100.000')).toBeTruthy();
    expect(screen.queryByText('Disponible')).toBeNull();
    expect(screen.queryByText(/revisás y pagás/i)).toBeNull();

    for (const point of PICKUP_POINTS) {
      expect(screen.getAllByText(point.address).length).toBeGreaterThan(0);
    }

    expect(container.querySelectorAll('.location-map-frame')).toHaveLength(2);
    expect(container.querySelectorAll('.location-map-tile')).toHaveLength(8);
  });

  it('en desktop abre en dos columnas con modal amplio', () => {
    desktop = true;
    renderModal();

    const dialog = screen.getByRole('dialog', { name: 'Puntos de retiro' });
    expect(dialog.className).toContain('max-w-5xl');

    const list = dialog.querySelector('.lg\\:grid-cols-2');
    expect(list).toBeTruthy();
    expect(list.querySelectorAll('article')).toHaveLength(2);
  });

  it('actualiza el punto activo al scrollear el carrusel en rAF con listener pasivo', () => {
    const originalRaf = window.requestAnimationFrame;
    const originalCancelRaf = window.cancelAnimationFrame;
    window.requestAnimationFrame = (callback) => {
      callback(0);
      return 1;
    };
    window.cancelAnimationFrame = () => {};
    try {
      const add = vi.spyOn(HTMLElement.prototype, 'addEventListener');
      renderModal();

      const container = document.getElementById('portal-root');
      const track = container.querySelector('.snap-x');
      expect([...track.children].every((card) => card.offsetLeft === 0)).toBe(true);

      [...track.children].forEach((card, index) => {
        Object.defineProperty(card, 'offsetLeft', { configurable: true, value: index * 200 });
      });
      Object.defineProperty(track, 'scrollLeft', { configurable: true, writable: true, value: 0 });

      const scrollCall = add.mock.calls.find(
        ([type], index) => type === 'scroll' && add.mock.contexts[index] === track
      );
      expect(scrollCall?.[2]).toMatchObject({ passive: true });

      const dots = screen.getAllByRole('button', { name: /^ir al punto \d+$/i });
      expect(dots[0].className).toContain('w-8');

      track.scrollLeft = 200;
      fireEvent.scroll(track);
      expect(screen.getAllByRole('button', { name: /^ir al punto \d+$/i })[1].className).toContain('w-8');
    } finally {
      window.requestAnimationFrame = originalRaf;
      window.cancelAnimationFrame = originalCancelRaf;
    }
  });

  it('al elegir una card llama a onSelectPoint con el punto elegido', () => {
    const onSelectPoint = vi.fn();
    renderModal({ onSelectPoint });

    fireEvent.click(screen.getByRole('button', { name: /elegir bingo bz cruce/i }));

    expect(onSelectPoint).toHaveBeenCalledTimes(1);
    expect(onSelectPoint.mock.calls[0][0].id).toBe(1);
  });
});
