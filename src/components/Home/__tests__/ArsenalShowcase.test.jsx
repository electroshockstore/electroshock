// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ArsenalShowcase from '../ArsenalShowcase';

afterEach(() => cleanup());

const items = [
  {
    id: 1,
    name: 'Producto Uno',
    image: '/img1.webp',
    detailPath: '/categoria/cat/producto-uno',
    priceCurrent: '$100',
    badge: '-10% OFF',
  },
  {
    id: 2,
    name: 'Producto Dos',
    image: '/img2.webp',
    detailPath: '/categoria/cat/producto-dos',
    priceCurrent: '$200',
  },
  {
    id: 3,
    name: 'Producto Tres',
    image: '/img3.webp',
    detailPath: '/categoria/cat/producto-tres',
    priceCurrent: '$300',
  },
];

const renderShowcase = (variant = 'list') =>
  render(
    <MemoryRouter>
      <ArsenalShowcase variant={variant} title="Seccion" items={items} />
    </MemoryRouter>
  );

describe('ArsenalShowcase', () => {
  it('muestra el primer producto con su contador', () => {
    renderShowcase();
    expect(screen.getAllByText('Producto Uno').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/01 \/ 03/).length).toBeGreaterThan(0);
  });

  it('las flechas avanzan y retroceden con wrap', () => {
    renderShowcase();
    fireEvent.click(screen.getAllByLabelText('Producto siguiente')[0]);
    expect(screen.getAllByText('Producto Dos').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/02 \/ 03/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getAllByLabelText('Producto anterior')[1]);
    expect(screen.getAllByText('Producto Uno').length).toBeGreaterThan(0);
  });

  it('el thumb mobile selecciona el producto', () => {
    renderShowcase();
    const thumb = screen.getAllByRole('tab').find((t) => t.textContent.includes('Producto Tres'));
    fireEvent.click(thumb);
    expect(screen.getAllByText('Producto Tres').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/03 \/ 03/).length).toBeGreaterThan(0);
  });

  it('en spotlight las miniaturas cambian el producto destacado (sin navegar)', () => {
    renderShowcase('spotlight');
    const thumb = screen.getAllByLabelText('Destacar Producto Dos')[0];
    fireEvent.click(thumb);
    const pressed = screen
      .getAllByLabelText('Destacar Producto Dos')
      .some((b) => b.getAttribute('aria-pressed') === 'true');
    expect(pressed).toBe(true);
  });
});
