// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../components/ui/MotionReveal', () => ({
  default: ({ children }) => <div>{children}</div>,
}));
vi.mock('../../components/ui/TextMotion', () => ({
  default: ({ children }) => <span>{children}</span>,
}));
vi.mock('../../components/ui/EnergyRule', () => ({
  default: () => <div data-testid="energy-rule" />,
}));

import { FilterProvider } from '../../context/FilterContext';
import CondicionesVenta from '../CondicionesVenta';
import { saleConditions } from '../../data/saleConditions';
import { conditionsFaq } from '../../data/conditionsFaq';
import { PICKUP_POINTS_DATA } from '../../data/pickupPoints';
import { SHIPPING_CARRIERS } from '../../data/shipping';

const originalScrollTo = window.scrollTo;
const originalIntersectionObserver = globalThis.IntersectionObserver;

class TestIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  window.scrollTo = vi.fn();
  vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
});

afterEach(() => {
  cleanup();
  window.scrollTo = originalScrollTo;
  vi.unstubAllGlobals();
  if (originalIntersectionObserver) {
    globalThis.IntersectionObserver = originalIntersectionObserver;
  }
});

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/condiciones-de-venta']}>
      <FilterProvider>
        <CondicionesVenta />
      </FilterProvider>
    </MemoryRouter>
  );

describe('CondicionesVenta page', () => {
  it('muestra el hero, las condiciones generales numeradas y los accesos', () => {
    const { container } = renderPage();

    expect(screen.getByRole('heading', { level: 2, name: /Condiciones de venta/i })).toBeTruthy();
    expect(screen.getByText(saleConditions.intro)).toBeTruthy();

    const rows = container.querySelectorAll('ol.mt-8 > li');
    expect(rows).toHaveLength(saleConditions.sections.length);
    expect(rows[0].textContent).toContain('01 /');
    expect(rows[0].textContent).toContain('NO PERMUTO');

    const pickupLink = screen.getAllByRole('link', { name: /Ver puntos de retiro/i })[0];
    expect(pickupLink.getAttribute('href')).toBe('/puntos-de-retiro');
    expect(
      screen.getAllByRole('link', { name: /Consultar por WhatsApp/i })[0].getAttribute('href')
    ).toContain('wa.me');
  });

  it('reutiliza las reglas y cards de retiro de Puntos de Retiro', () => {
    const { container } = renderPage();
    const text = container.textContent.replace(/\s+/g, ' ');

    expect(text).toMatch(/Sin Depósitos/i);
    expect(text).toMatch(/Pago\s*Inmediato/i);
    expect(text).toMatch(/Horario de retiro/i);
    expect(text).toMatch(/Sin Local\s*físico/i);

    for (const point of PICKUP_POINTS_DATA) {
      expect(screen.getAllByText(point.name).length).toBeGreaterThan(0);
      expect(screen.getAllByText(point.address).length).toBeGreaterThan(0);
    }
    expect(screen.getByRole('heading', { level: 3, name: /Importante sobre/i })).toBeTruthy();
  });

  it('reutiliza la sección de envíos con los transportistas y sus reglas', () => {
    const { container } = renderPage();

    expect(screen.getByRole('heading', { level: 2, name: 'Envíos a todo el país' })).toBeTruthy();
    expect(container.querySelector('.envios-poster')).toBeTruthy();
    expect(screen.getByText('PAGOS POR ADELANTADO.')).toBeTruthy();
    expect(screen.getByText('Solo compras mayores a $50.000')).toBeTruthy();

    for (const carrier of SHIPPING_CARRIERS) {
      expect(screen.getAllByText(carrier.name).length).toBeGreaterThan(0);
    }
  });

  it('destaca el pactar entrega con aviso de un día antes', () => {
    renderPage();

    expect(screen.getByRole('heading', { level: 2, name: saleConditions.delivery.title })).toBeTruthy();
    expect(screen.getAllByText(saleConditions.delivery.text).length).toBeGreaterThan(0);
  });

  it('lista las preguntas frecuentes y expande la respuesta al tocar', () => {
    renderPage();

    expect(screen.getByRole('heading', { level: 2, name: 'Preguntas frecuentes' })).toBeTruthy();
    const first = conditionsFaq[0];
    const button = screen
      .getAllByRole('button')
      .find((node) => node.textContent.includes(first.question));

    expect(button).toBeTruthy();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByText(first.answer)).toBeNull();

    fireEvent.click(button);

    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText(first.answer)).toBeTruthy();
  });

  it('mantiene el HTML de la FAQ completo para los datos de envíos y retiros', () => {
    renderPage();

    const questions = conditionsFaq.map((item) => item.question);
    for (const question of questions) {
      expect(screen.getAllByText(question).length).toBeGreaterThan(0);
    }
  });
});
