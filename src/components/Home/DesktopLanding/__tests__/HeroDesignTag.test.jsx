// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HeroDesignTag, { HeroArmCallouts } from '../HeroDesignTag';

afterEach(cleanup);

const renderTag = (variante = 'arriba') => render(
  <MemoryRouter>
    <HeroDesignTag variante={variante} />
  </MemoryRouter>
);

describe('HeroDesignTag', () => {
  it('variante arriba: pestaña y «tecnología» sin guías de ticks ni tags duplicados', () => {
    const { container } = renderTag('arriba');

    expect(screen.getByText('Catálogo de')).toBeTruthy();
    expect(screen.getByText('tecnología')).toBeTruthy();
    expect(container.querySelectorAll('.hero-guide-ticks')).toHaveLength(0);
    expect(screen.queryByRole('link', { name: '01 / ARMÁ TU PC' })).toBeNull();
    expect(screen.queryByRole('link', { name: '02 / RETIRÁ' })).toBeNull();
    expect(screen.queryByText('03 / ZONA SUR · BS. AS.')).toBeNull();
    expect(screen.queryByText('04 / NO TENEMOS LOCAL')).toBeNull();
  });

  it('variante mobile: pestaña y «tecnología»; los tags viven en el HUD', () => {
    const { container } = renderTag('mobile');

    expect(screen.getByText('Catálogo de')).toBeTruthy();
    expect(screen.getByText('tecnología')).toBeTruthy();
    expect(container.querySelectorAll('.hero-guide-ticks')).toHaveLength(0);
    expect(screen.queryByRole('link', { name: '01 / ARMÁ TU PC' })).toBeNull();
    expect(screen.queryByRole('link', { name: '02 / RETIRÁ' })).toBeNull();
  });

  it('HeroArmCallouts: cuatro nodos HUD uniformes con líneas en codo y corchetes abiertos', () => {
    const { container } = render(
      <MemoryRouter>
        <HeroArmCallouts />
      </MemoryRouter>
    );

    const callouts = container.querySelector('.hero-arm-callouts');
    expect(callouts).toBeTruthy();
    expect(callouts.className).toContain('pointer-events-none');
    expect(callouts.className).toContain('absolute inset-0');
    expect(callouts.className).toContain('z-20');
    expect(callouts.className).not.toContain('hidden');

    const configurador = screen.getByRole('link', { name: '01 / ARMÁ TU PC' });
    const retiro = screen.getByRole('link', { name: '02 / RETIRÁ' });
    expect(configurador.getAttribute('href')).toBe('/armatupc');
    expect(retiro.getAttribute('href')).toBe('/puntos-de-retiro');
    expect(callouts.contains(configurador)).toBe(true);
    expect(callouts.contains(retiro)).toBe(true);

    const zona = screen.getByText('03 / ZONA SUR · BS. AS.');
    const local = screen.getByText('04 / NO TENEMOS LOCAL');
    expect(zona.closest('a')).toBeNull();
    expect(local.closest('a')).toBeNull();
    expect(callouts.contains(zona)).toBe(true);
    expect(callouts.contains(local)).toBe(true);

    expect(callouts.querySelectorAll('.hero-guide-ticks')).toHaveLength(0);
    expect(callouts.querySelectorAll('svg')).toHaveLength(1);

    const leaders = callouts.querySelectorAll('.hero-hud-leader');
    expect(leaders).toHaveLength(4);
    leaders.forEach((leader) => {
      expect(leader.getAttribute('d')).toMatch(/^M [\d.-]+ [\d.-]+ H [\d.-]+ V [\d.-]+$/);
    });

    const brackets = callouts.querySelectorAll('.hero-hud-bracket');
    expect(brackets).toHaveLength(4);
    brackets.forEach((bracket) => {
      const d = bracket.getAttribute('d') ?? '';
      expect(d.match(/M/g) ?? []).toHaveLength(4);
      expect(d).not.toContain('Z');
    });

    expect(callouts.querySelectorAll('[data-hud-node]')).toHaveLength(4);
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
