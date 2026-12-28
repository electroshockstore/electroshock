// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ShowcaseHero from '../ShowcaseHero';

afterEach(cleanup);

const renderHero = () => render(
  <MemoryRouter>
    <ShowcaseHero />
  </MemoryRouter>
);

describe('ShowcaseHero', () => {
  it('mantiene el título y reemplaza los símbolos por etiquetas técnicas', () => {
    const { container } = renderHero();

    expect(container.querySelector('.hero-word-electro')?.textContent).toBe('ELECTRO');
    expect(container.querySelector('.hero-word-shock')?.textContent).toBe('SHOCK');
    expect(container.querySelectorAll('.unmask-tag').length).toBe(1);
    expect(container.textContent).not.toMatch(/[⚡★]/);
    expect(screen.getAllByText('Hardware · Periféricos · Gaming')).toHaveLength(1);
    expect(screen.queryAllByText('Catálogo virtual')).toHaveLength(0);
    expect(screen.getByText('Catálogo de')).toBeTruthy();
    expect(screen.queryAllByText('Catálogo virtual · Zona Sur, Buenos Aires')).toHaveLength(0);
  });

  it('ubica la HeroTag roja debajo de la E, separada como su footer', () => {
    const { container } = renderHero();

    const copy = container.querySelector('.hero-copy');
    const stage = container.querySelector('.m-hero-stage');
    const title = stage.querySelector('.hero-title');
    const footer = stage.querySelector('.hero-tag-footer');
    const tag = footer?.querySelector('.unmask-tag');

    expect(tag).toBeTruthy();
    expect(copy.querySelector('.unmask-tag')).toBeNull();
    expect(tag.textContent).toBe('Hardware · Periféricos · Gaming');
    expect(tag.className).toContain('unmask-tag--red');
    expect(title.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(footer.className).toMatch(/mt-/);
    // Desktop: el footer no consume altura de layout (lg:h-0) para que
    // justify-center del stage siga centrando solo el título; la
    // separación con las letras la da el lg:mt-8 del propio tag.
    expect(footer.className).toContain('lg:h-0');
    expect(tag.className).toContain('lg:mt-8');

    const design = copy.querySelector('.landing-pixel');
    expect(design).toBeTruthy();

    expect(copy.textContent).toContain('Catálogo de');
    expect(copy.textContent).toContain('tecnología');
    expect(container.querySelector('.hero-node-meta')).toBeNull();
    expect(container.textContent).not.toContain('Sistema en línea');
    expect(container.querySelector('.landing-hero-ticks')).toBeNull();
  });

  it('elimina el puntero, el cuadrado y suma la HeroTagCard', () => {
    const { container } = renderHero();

    expect(container.querySelector('.hero-tile')).toBeNull();
    expect(container.querySelector('.hero-square')).toBeNull();
    expect(container.querySelector('.hero-mark')).toBeNull();

    const card = container.querySelector('.hero-tag-card');
    expect(card).toBeTruthy();
    expect(card.getAttribute('aria-hidden')).toBe('true');
    expect(card.textContent).toMatch(/ElectroShock/i);
    expect(card.textContent).toMatch(/todos los derechos reservados/i);
    expect(card.textContent).toContain('®');
    expect(card.textContent).toMatch(/JLDEV STUDIO/i);
    const barcode = card.querySelector('.hero-tag-barcode');
    expect(barcode).toBeTruthy();
    expect(barcode.textContent).toContain('8 901247 2026');
    expect(card.className).toContain('hidden');
    expect(card.className).toContain('lg:flex');
  });

  it('oculta la tira de Categorías en mobile y la conserva en desktop', () => {
    renderHero();

    const bar = screen.getByText('Categorías:').parentElement;

    expect(bar.className).toContain('hidden');
    expect(bar.className).toContain('lg:flex');
  });

  it('muestra en mobile la tira deslizable de opciones del home', () => {
    const { container } = renderHero();
    const carousel = container.querySelector('.m-carousel');

    expect(carousel).toBeTruthy();
    expect(carousel.className).toContain('lg:hidden');
    expect(carousel.querySelectorAll('.snap-center')).toHaveLength(4);
    expect(carousel.textContent).toContain('Hacé tu pedido');
    expect(container.querySelector('.hero-steps').className).toContain('hidden');
  });

  it('reemplaza «Cómo funciona» por un índice tipográfico moderno', async () => {
    const { container } = renderHero();

    const index = container.querySelector('.hero-index');
    expect(index).toBeTruthy();
    expect(index.className).toContain('hidden');
    expect(index.className).toContain('lg:flex');
    expect(index.getAttribute('aria-hidden')).toBe('true');
    expect(index.textContent).not.toContain('Cómo funciona');
    expect(index.textContent).not.toContain('Armado');
    expect(index.textContent).toContain('Hardware');
    expect(index.textContent).toContain('Periféricos');
    expect(index.textContent).toContain('Gaming');
    expect(index.querySelectorAll('li')).toHaveLength(3);
    expect(index.querySelector('.font-sans')).toBeTruthy();
    expect(index.querySelector('.font-landing')).toBeNull();
    expect(index.querySelector('[class*="bg-[#c8f519]"]')).toBeTruthy();

    const frame = index.querySelector('.hero-index-detect');
    expect(frame).toBeTruthy();
    expect(frame.querySelector('.hero-index-detect-label')?.textContent).toMatch(/Detectado/i);

    const stats = await screen.findByText(/\d+ Productos/);
    expect(frame.contains(stats)).toBe(true);
    expect(frame.textContent).toMatch(/\d+ Categorías/);
    expect(frame.textContent).toMatch(/\d+ Marcas/);
  });

  it('renderiza el ancla del centerpiece y la tira de cards fuera del sticky', () => {
    const { container } = renderHero();

    const runway = container.querySelector('.hero-runway');
    const sticky = runway?.querySelector(':scope > .hero-sticky[data-centerpiece-anchor]');
    const stepsPin = runway?.querySelector(':scope > .hero-steps-pin');

    expect(runway).toBeTruthy();
    expect(runway.hasAttribute('data-centerpiece-inline')).toBe(false);
    expect(sticky).toBeTruthy();
    expect(sticky.querySelector('.hero-copy')).toBeTruthy();
    expect(sticky.querySelector('.hero-fog')).toBeNull();
    expect(stepsPin).toBeTruthy();
    expect(stepsPin.querySelector('.hero-steps')).toBeTruthy();
    expect(container.querySelector('.hero-arm')).toBeNull();
    expect(container.querySelector('.hero-reduced-art')).toBeTruthy();
    expect(container.querySelector('.hero-pin-progress')).toBeNull();
  });
});
