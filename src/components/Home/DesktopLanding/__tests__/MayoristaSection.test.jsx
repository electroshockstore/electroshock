// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MayoristaSection from '../MayoristaSection';

const { useMayoristaProducts } = vi.hoisted(() => ({ useMayoristaProducts: vi.fn() }));

vi.mock('../../../../hooks/useMayoristaProducts', () => ({ useMayoristaProducts }));
vi.mock('../../FlashSale/FlashSaleWhatsAppButton', () => ({ default: ({ label }) => <button>{label}</button> }));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('MayoristaSection', () => {
  it('muestra el banner con la cantidad configurada junto al escaparate', () => {
    useMayoristaProducts.mockReturnValue({
      config: { enabled: true, packSize: 4 },
      products: [{ id: 1, name: 'Teclado', brand: 'Marca', price: 10000, fixedDiscount: 1000, stock: 12 }],
    });
    render(<MemoryRouter><MayoristaSection /></MemoryRouter>);
    expect(screen.getAllByText('VENTA MAYORISTA').length).toBeGreaterThan(0);
    expect(screen.getAllByText('PACK X4').length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'Mayorista' })).toBeTruthy();
    expect(screen.getByText('12 unidades').className).toBe('mayorista-mobile-label');
    expect(screen.getByText('Ahorrás $ 4.000').closest('div').className).toBe('mayorista-discount-stat');
    expect(screen.getByText('$ 4.000').className).toBe('mayorista-mobile-label');
    expect(screen.getByText(/c\/u/).className).toBe('mayorista-mobile-label');
    expect(screen.getByText('Lo quiero').className).toBe('mayorista-mobile-label');
  });

  it('omite la sección y el banner cuando está deshabilitada', () => {
    useMayoristaProducts.mockReturnValue({ config: { enabled: false, packSize: 3 }, products: [] });
    const { container } = render(<MemoryRouter><MayoristaSection /></MemoryRouter>);
    expect(container.firstChild).toBeNull();
  });
});
