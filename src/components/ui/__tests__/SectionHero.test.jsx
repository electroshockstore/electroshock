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
});
