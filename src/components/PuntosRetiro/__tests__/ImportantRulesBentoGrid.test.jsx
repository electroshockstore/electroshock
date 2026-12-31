// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../ui/EnergyRule', () => ({
  default: () => <div data-testid="energy-rule" />,
}));

import ImportantRulesBentoGrid from '../ImportantRulesBentoGrid';
import { IMPORTANT_RULES } from '../constants';
import { PICKUP_RULES_DATA } from '../../../data/pickupPoints';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

class TestIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const renderRules = () => {
  vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
  const { container } = render(<ImportantRulesBentoGrid rules={IMPORTANT_RULES} />);
  return container.textContent.replace(/\s+/g, ' ');
};

describe('ImportantRulesBentoGrid', () => {
  it('reemplaza la regla de envíos por los puntos de retiro seguros', () => {
    const text = renderRules();

    expect(text).not.toMatch(/Hacemos\s*Envíos/i);
    expect(text).not.toMatch(/Domicilio/i);
    expect(text).not.toMatch(/Mercado\s*Libre/i);
    expect(text).toMatch(/Puntos seguros/);
    expect(text).toMatch(/2\s*Puntos\s*de retiro/);
    expect(text).toMatch(/Bingo BZ Cruce/);
    expect(text).toMatch(/Carrefour Varela/);
  });

  it('reemplaza el recargo por transferencias menores a $100.000 por el horario de retiro', () => {
    const text = renderRules();

    expect(text).not.toMatch(/Transferencias menores/i);
    expect(text).not.toMatch(/100\.000/);
    expect(text).not.toMatch(/Recargo/i);
    expect(text).not.toMatch(/Cargos extras/i);
    expect(text).toMatch(/Horario de retiro/);
    expect(text).toMatch(/9–21\s*hs/);
    expect(text).toMatch(/Lun a Dom · Coordiná con anticipación/);
  });

  it('mantiene las reglas de depósitos, pago inmediato y sin local físico', () => {
    const text = renderRules();

    expect(text).toMatch(/Sin Depósitos\s*Previos/);
    expect(text).toMatch(/Pago\s*Inmediato/);
    expect(text).toMatch(/Efectivo/);
    expect(text).toMatch(/Transferencia/);
    expect(text).toMatch(/Sin Local\s*físico/);
    expect(text).toMatch(/Pago previo para apertura/);
  });

  it('mantiene las condiciones estáticas alineadas con las tarjetas', () => {
    const text = PICKUP_RULES_DATA.map(
      (rule) => `${rule.title} ${rule.subtitle} ${rule.description}`
    ).join(' ');

    expect(text).not.toMatch(/Transferencias menores|Sin envíos|Recargo|Mercado\s*Libre/i);
    expect(text).toMatch(/Horario de retiro/);
    expect(text).toMatch(/Puntos seguros/);
  });
});
