// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HeroDesignTag from '../HeroDesignTag';

afterEach(cleanup);

const renderTag = (variante = 'arriba') => render(
  <MemoryRouter>
    <HeroDesignTag variante={variante} />
  </MemoryRouter>
);

describe('HeroDesignTag', () => {
  it('variante arriba: pestaña «Catálogo de», accesos útiles y «tecnología»', () => {
    renderTag('arriba');

    expect(screen.getByText('Catálogo de')).toBeTruthy();
    expect(screen.getByText('tecnología')).toBeTruthy();

    const configurador = screen.getByRole('link', { name: '01 / ARMÁ TU PC' });
    const retiro = screen.getByRole('link', { name: '02 / RETIRÁ' });
    expect(configurador.getAttribute('href')).toBe('/armatupc');
    expect(retiro.getAttribute('href')).toBe('/puntos-de-retiro');
    expect(screen.queryByText(/PROCESADORES|MONITORES|CPU|RAM/)).toBeNull();
  });

  it('suma marcas de medición a las guías sin puntos amarillos', () => {
    const { container } = renderTag('arriba');

    expect(container.querySelectorAll('.hero-guide-ticks')).toHaveLength(2);
    expect(container.querySelectorAll('span[class*="bg-[#c8f519]"]')).toHaveLength(0);
  });

  it('sin variante arriba: pestaña y «tecnología» sin guías superiores', () => {
    const { container } = renderTag('base');

    expect(screen.getByText('Catálogo de')).toBeTruthy();
    expect(screen.getByText('tecnología')).toBeTruthy();
    expect(container.querySelectorAll('.hero-guide-ticks')).toHaveLength(0);
    expect(screen.queryByRole('link', { name: '01 / ARMÁ TU PC' })).toBeNull();
    expect(screen.queryByRole('link', { name: '02 / RETIRÁ' })).toBeNull();
  });
});
