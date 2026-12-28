// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../ui/TextMotion', () => ({
  default: ({ children }) => <span>{children}</span>,
}));
vi.mock('../../ui/MotionReveal', () => ({
  default: ({ children }) => <div>{children}</div>,
}));
vi.mock('../../ui/EnergyRule', () => ({
  default: () => <div data-testid="energy-rule" />,
}));

import PickupPointsGrid from '../PickupPointsGrid';
import { PICKUP_POINTS } from '../constants';
import { buildStaticMap } from '../../../utils/staticMap';

afterEach(cleanup);

const renderGrid = () => render(<PickupPointsGrid pickupPoints={PICKUP_POINTS} />);

describe('PickupPointsGrid', () => {
  it('usa una grilla de dos columnas para dos ubicaciones y muestra el contador real', () => {
    const { container } = renderGrid();

    const grid = container.querySelector('.md\\:grid');
    expect(grid).toBeTruthy();
    expect(grid.className).toContain('md:grid-cols-2');
    expect(grid.className).not.toContain('xl:grid-cols-3');
    expect(screen.getByText(/02 · 2 ubicaciones · Sin local físico/i)).toBeTruthy();
  });

  it('no trunca direcciones ni horarios en mobile', () => {
    const { container } = renderGrid();

    expect(container.querySelector('.truncate')).toBeNull();
    expect(screen.getAllByText('Todos los días').length).toBeGreaterThan(0);
    for (const point of PICKUP_POINTS) {
      expect(screen.getAllByText(point.address).length).toBeGreaterThan(0);
    }
  });

  it('renderiza un fragmento de mapa enlazado a Maps por cada punto', () => {
    const { container } = renderGrid();

    const frames = container.querySelectorAll('.location-map-frame');
    expect(frames).toHaveLength(4);

    const desktopGrid = container.querySelector('.md\\:grid');
    const desktopFrames = within(desktopGrid).getAllByRole('link', {
      name: /abrir ubicación de /i,
    });
    expect(desktopFrames).toHaveLength(2);

    PICKUP_POINTS.forEach((point, index) => {
      const link = desktopFrames[index];
      expect(link.getAttribute('href')).toBe(point.mapUrl);
      expect(link.getAttribute('aria-label')).toContain(point.name);

      const tiles = link.querySelectorAll('.location-map-tile');
      expect(tiles).toHaveLength(4);
      expect(link.textContent).toContain('Ver en Maps');

      const marker = link.querySelector('.location-map-marker');
      const expected = buildStaticMap(point.coordinates.lat, point.coordinates.lon);
      expect(marker.style.left).toBe(expected.marker.x);
      expect(marker.style.top).toBe(expected.marker.y);
    });

    expect(container.textContent).toContain('© OpenStreetMap');
  });
});
