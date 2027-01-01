// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ConfiguradorCard from '../ConfiguradorCard';

afterEach(cleanup);

const renderCard = () => render(
  <MemoryRouter initialEntries={['/']}>
    <Routes>
      <Route path="/" element={<ConfiguradorCard />} />
      <Route path="/armatupc" element={<p>PC Builder</p>} />
    </Routes>
  </MemoryRouter>
);

describe('ConfiguradorCard', () => {
  it('separa la variante mobile de la desktop sin tocar la desktop', () => {
    const { container } = renderCard();
    const mobile = container.querySelector('[data-configurador-mobile]');

    expect(mobile).toBeTruthy();
    expect(mobile.parentElement.className).toContain('lg:hidden');

    const desktop = [...container.querySelectorAll('article')].find(
      (article) => !article.hasAttribute('data-configurador-mobile')
    );
    expect(desktop).toBeTruthy();
    expect(desktop.parentElement.className).toContain('hidden');
    expect(desktop.parentElement.className).toContain('lg:block');
  });

  it('mantiene el contenido y el collage retro en la tarjeta mobile', () => {
    const { container } = renderCard();
    const mobile = container.querySelector('[data-configurador-mobile]');

    expect(within(mobile).getByText('Configurador')).toBeTruthy();
    expect(within(mobile).getByRole('heading', { name: /armá tu\s*combo ideal/i })).toBeTruthy();
    expect(within(mobile).getByText('Pieza por pieza')).toBeTruthy();
    expect(within(mobile).getByText('Compatibilidad')).toBeTruthy();

    const image = within(mobile).getByRole('img', { name: /armá tu combo ideal/i });
    expect(image.getAttribute('src')).toBe('/pc_build.webp');
    expect(image.className).toContain('mc-mat__collage');
  });

  it('integra la marca ElectroShock al título como lockup (puño a la derecha de «Armá tu»)', () => {
    const { container } = renderCard();
    const mobile = container.querySelector('[data-configurador-mobile]');
    const title = mobile.querySelector('.mc-mat__title');
    const mark = title?.querySelector('.mc-mat__title-mark');
    const img = mark?.querySelector('img');

    expect(mobile.querySelector('.mc-mat__stamp')).toBeNull();
    expect(mark).toBeTruthy();
    expect(mark.tagName).toBe('PICTURE');
    expect(img?.getAttribute('src')).toBe('/images/hero/herologo-640.webp');
    expect(mark?.querySelector('source')?.getAttribute('srcset')).toBe('/images/hero/herologo-640.avif');
    expect(img?.getAttribute('alt')).toBe('');
    expect(img?.getAttribute('aria-hidden')).toBe('true');
    expect(title.querySelector('.mc-mat__title-row').contains(mark)).toBe(true);
  });

  it('monta el tapete verde antiguo en formato horizontal', () => {
    const { container } = renderCard();
    const mobile = container.querySelector('[data-configurador-mobile]');

    expect(mobile.className).toContain('mc-mat');
    const mat = mobile.querySelector('.mc-mat__mat');
    expect(mat).toBeTruthy();
    expect(mat.querySelector('#mc-mat-grid')).toBeTruthy();
    expect(mat.querySelector('#mc-mat-grid-major')).toBeTruthy();
    expect(mat.querySelectorAll('circle').length).toBeGreaterThan(4);
    expect(mobile.querySelector('.mc-mat__art')).toBeTruthy();
    expect(mobile.querySelector('.mc-mat__copy')).toBeTruthy();
  });

  it('expone un CTA de ancho completo que navega al configurador', () => {
    const { container } = renderCard();
    const mobile = container.querySelector('[data-configurador-mobile]');
    const cta = within(mobile).getByRole('button', { name: /empezar a elegir/i });

    expect(cta.className).toContain('w-full');

    fireEvent.click(cta);
    expect(screen.getByText('PC Builder')).toBeTruthy();
  });
});
