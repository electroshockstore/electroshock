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

  it('al elegir una card llama a onSelectPoint con el punto elegido', () => {
    const onSelectPoint = vi.fn();
    renderModal({ onSelectPoint });

    fireEvent.click(screen.getByRole('button', { name: /elegir bingo bz cruce/i }));

    expect(onSelectPoint).toHaveBeenCalledTimes(1);
    expect(onSelectPoint.mock.calls[0][0].id).toBe(1);
  });
});
