// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { FilterProvider, useFilter, useFilterActions } from '../FilterContext';

afterEach(() => cleanup());

const ActionsProbe = () => {
  const { setSearchQuery } = useFilterActions();
  ActionsProbe.renders += 1;
  return <button onClick={() => setSearchQuery('hola')}>setear busqueda</button>;
};
ActionsProbe.renders = 0;

const StateProbe = () => {
  const { searchQuery } = useFilter();
  StateProbe.renders += 1;
  return <span>{searchQuery || 'sin busqueda'}</span>;
};
StateProbe.renders = 0;

describe('FilterContext actions separadas del estado', () => {
  it('un consumidor de acciones no re-renderiza cuando cambia el estado', () => {
    render(
      <FilterProvider>
        <ActionsProbe />
        <StateProbe />
      </FilterProvider>
    );

    const actionsRendersBefore = ActionsProbe.renders;
    const stateRendersBefore = StateProbe.renders;

    fireEvent.click(screen.getByText('setear busqueda'));

    expect(screen.getByText('hola')).toBeTruthy();
    expect(StateProbe.renders).toBeGreaterThan(stateRendersBefore);
    expect(ActionsProbe.renders).toBe(actionsRendersBefore);
  });

  it('useFilterActions tira error fuera del provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<ActionsProbe />)).toThrow('FilterProvider');
    spy.mockRestore();
  });
});
