// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MayoristaShowcase from '../MayoristaShowcase';

afterEach(cleanup);

const items = [
  {
    id: 1,
    name: 'Teclado',
    image: '/images/ofertas_design/teclado.webp',
    fallbackImage: '/images/catalogo/teclado.webp',
    detailPath: '/producto/1',
    priceCurrent: '$ 300',
    unitPrice: '$ 100',
    cta: <button>Quiero el pack</button>,
  },
  {
    id: 2,
    name: 'Mouse',
    image: '/images/ofertas_design/mouse.webp',
    detailPath: '/producto/2',
    priceCurrent: '$ 600',
    unitPrice: '$ 200',
  },
];

const renderShowcase = (entries = items) => render(
  <MemoryRouter>
    <MayoristaShowcase items={entries} packSize={3} />
  </MemoryRouter>
);

describe('MayoristaShowcase', () => {
  it('muestra el producto, el precio del pack y el enlace sin botón de zoom', () => {
    renderShowcase();
    expect(screen.getByRole('heading', { name: 'Teclado' })).toBeTruthy();
    expect(screen.getByText('$ 300', { exact: false })).toBeTruthy();
    expect(screen.getByText('x3 unidades')).toBeTruthy();
    expect(screen.getByText('$ 100 por unidad')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Teclado' }).getAttribute('href')).toBe('/producto/1');
    expect(screen.queryByRole('button', { name: /zoom/i })).toBeNull();
  });

  it('selecciona desde la lista sin mostrar botones de flecha', () => {
    renderShowcase();
    fireEvent.click(screen.getByRole('button', { name: 'Mouse' }));
    expect(screen.getByRole('button', { name: 'Mouse' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { name: 'Mouse' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Producto siguiente' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Producto anterior' })).toBeNull();
  });

  it('permite recorrer la lista con el teclado', () => {
    renderShowcase();
    const first = screen.getByRole('button', { name: 'Teclado' });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Mouse' }));
    expect(screen.getByRole('heading', { name: 'Mouse' })).toBeTruthy();
    fireEvent.keyDown(document.activeElement, { key: 'Home' });
    expect(screen.getByRole('heading', { name: 'Teclado' })).toBeTruthy();
  });

  it('usa la imagen de catálogo si falla la imagen de presentación', () => {
    renderShowcase();
    const image = screen.getByRole('img', { name: 'Teclado' });
    fireEvent.error(image);
    expect(image.getAttribute('src')).toBe('/images/catalogo/teclado.webp');
  });

  it('muestra la marca y el modelo en la información inferior', () => {
    renderShowcase([{ ...items[0], brand: 'Marca', model: 'Modelo K552' }]);
    expect(screen.getByRole('heading', { name: 'Marca' })).toBeTruthy();
    expect(screen.getByText('Modelo K552')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Mayorista' })).toBeTruthy();
  });

  it('cambia de producto al deslizar horizontalmente el escenario', () => {
    const { container } = renderShowcase();
    const scene = container.querySelector('.mayorista-scene');
    fireEvent.touchStart(scene, { touches: [{ clientX: 200, clientY: 100 }] });
    fireEvent.touchEnd(scene, { changedTouches: [{ clientX: 100, clientY: 105 }] });
    expect(screen.getByRole('heading', { name: 'Mouse' })).toBeTruthy();
  });

  it('reutiliza el diseño desktop: contador visible, sin dots ni íconos inventados', () => {
    const { container } = renderShowcase();
    expect(screen.getByText('01 / 02')).toBeTruthy();
    expect(container.querySelector('.mayorista-dot')).toBeNull();
    expect(container.querySelector('.mayorista-title-zap')).toBeNull();
    expect(container.querySelector('.mayorista-unit-price svg')).toBeNull();
    expect(screen.getByText('$ 100 por unidad')).toBeTruthy();
  });

  it('suma datos tech: referencia, barcode, código en el picker y etiqueta de precio', () => {
    const { container } = renderShowcase();
    expect(screen.getByText(/REF ES-0001/)).toBeTruthy();
    expect(screen.getByText('Precio del pack')).toBeTruthy();
    expect(container.querySelector('[style*="repeating-linear-gradient"]')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Teclado' }).textContent).toContain('01');
  });

  it('omite la navegación cuando hay un solo producto y tolera una lista vacía', () => {
    const { rerender } = renderShowcase([items[0]]);
    expect(screen.queryByRole('button', { name: 'Producto siguiente' })).toBeNull();
    rerender(<MemoryRouter><MayoristaShowcase items={[]} packSize={3} /></MemoryRouter>);
    expect(screen.queryByRole('heading', { name: 'Teclado' })).toBeNull();
  });
});
