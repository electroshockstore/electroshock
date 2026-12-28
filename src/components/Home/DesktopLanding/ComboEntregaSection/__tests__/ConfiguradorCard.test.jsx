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

  it('mantiene el contenido y la imagen en la tarjeta mobile', () => {
    const { container } = renderCard();
    const mobile = container.querySelector('[data-configurador-mobile]');

    expect(within(mobile).getByText('Configurador')).toBeTruthy();
    expect(within(mobile).getByRole('heading', { name: /armá tu\s*combo ideal/i })).toBeTruthy();
    expect(within(mobile).getByText('Pieza por pieza')).toBeTruthy();
    expect(within(mobile).getByText('Compatibilidad')).toBeTruthy();

    const image = within(mobile).getByRole('img', { name: /armá tu combo ideal/i });
    expect(image.getAttribute('src')).toBe('/images/arma_tu_pc.webp');
    expect(image.className).toContain('object-contain');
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
