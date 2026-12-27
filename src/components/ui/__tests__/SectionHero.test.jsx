// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import SectionHero from '../SectionHero';

afterEach(() => {
  cleanup();
});

describe('SectionHero', () => {
  it('anima el título por defecto', () => {
    const { container } = render(<SectionHero as="h1" eyebrow="Catálogo" title="Periféricos" />);
    const heading = screen.getByRole('heading', { level: 1, name: 'Periféricos' });
    expect(heading.querySelector('.text-motion')).toBeTruthy();
    expect(container.querySelector('.text-motion').dataset.textEntered).toBe('true');
  });

  it('permite desactivar la animación para textos que cambian al escribir', () => {
    const { container } = render(
      <SectionHero as="h1" eyebrow="Búsqueda" title="teclado" animateTitle={false} />
    );
    expect(screen.getByRole('heading', { level: 1, name: 'teclado' })).toBeTruthy();
    expect(container.querySelector('.text-motion')).toBeNull();
  });

  it('ubica el contador violeta en la fila superior y no lo repite en el eyebrow', () => {
    render(
      <SectionHero
        as="h1"
        eyebrow="Catálogo"
        title="Almacenamiento"
        count="29"
        countLabel="PRODUCTOS"
      />
    );

    const heading = screen.getByRole('heading', { level: 1, name: 'Almacenamiento' });
    const labels = screen.getAllByText('PRODUCTOS');
    expect(labels).toHaveLength(1);

    const topRow = labels[0].closest('[data-section-hero-top]');
    expect(topRow).toBeTruthy();
    expect(topRow.contains(heading)).toBe(false);
    expect(topRow.textContent).toContain('Catálogo');
    expect(topRow.textContent).toContain('29');
  });
});
