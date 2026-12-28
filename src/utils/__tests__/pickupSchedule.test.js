import { describe, it, expect } from 'vitest';
import { getWeekendNote } from '../pickupSchedule';

describe('getWeekendNote', () => {
  it('oculta "Disponible" cuando ya dice Todos los días', () => {
    expect(getWeekendNote('Todos los días', 'Disponible')).toBeNull();
    expect(getWeekendNote('Todos los dias', 'disponible')).toBeNull();
  });

  it('conserva excepciones como el mínimo de compra o cerrado', () => {
    expect(getWeekendNote('Todos los días', 'Solo compras mayores a $100.000')).toBe(
      'Solo compras mayores a $100.000'
    );
    expect(getWeekendNote('Lunes a Viernes', 'Disponible')).toBe('Disponible');
    expect(getWeekendNote('Todos los días', 'NO')).toBe('NO');
  });

  it('devuelve null si no hay dato', () => {
    expect(getWeekendNote('Todos los días', '')).toBeNull();
    expect(getWeekendNote('Todos los días', null)).toBeNull();
  });
});
