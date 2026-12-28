// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SideRails from '../SideRails';

afterEach(cleanup);

const renderRails = (props = {}) => render(
  <MemoryRouter>
    <SideRails {...props} />
  </MemoryRouter>
);

describe('SideRails', () => {
  it('completa los rieles con metadata técnica decorativa', () => {
    const { container } = renderRails();

    const metas = container.querySelectorAll('.landing-rail-meta');
    expect(metas).toHaveLength(2);
    metas.forEach((meta) => {
      expect(meta.getAttribute('aria-hidden')).toBe('true');
    });

    expect(container.querySelector('.landing-rail-ticks')).toBeTruthy();
    expect(container.querySelector('.landing-rail-barcode')).toBeTruthy();
    const labels = Array.from(container.querySelectorAll('.landing-rail-label'))
      .map((node) => node.textContent);
    expect(labels).toEqual([
      'Catálogo virtual',
      'ElectroShock',
      'Todos los derechos reservados',
    ]);
  });

  it('numera los accesos del riel derecho del 01 al 04 sin cambiar las acciones', () => {
    const onCategoryClick = vi.fn();
    const onBuilder = vi.fn();
    const onConditionsClick = vi.fn();
    const { container } = renderRails({ onCategoryClick, onBuilder, onConditionsClick });

    const rightRail = container.querySelectorAll('aside')[1];
    const indexes = Array.from(rightRail.querySelectorAll('.landing-rail-index'))
      .map((node) => node.textContent);

    expect(indexes).toEqual(['01', '02', '03', '04']);

    fireEvent.click(screen.getByRole('button', { name: 'Armá tu PC' }));
    expect(onBuilder).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Condiciones' }));
    expect(onConditionsClick).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Ver catálogo' }));
    expect(onCategoryClick).toHaveBeenCalledWith('Procesadores');
  });
});
