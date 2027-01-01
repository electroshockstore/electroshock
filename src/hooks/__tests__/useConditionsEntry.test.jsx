// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import useConditionsEntry from '../useConditionsEntry';

const Harness = () => {
  const open = useConditionsEntry();
  const location = useLocation();

  return (
    <>
      <button type="button" onClick={open}>
        Condiciones
      </button>
      <span data-testid="path">{location.pathname}</span>
    </>
  );
};

afterEach(cleanup);

describe('useConditionsEntry', () => {
  it('navega siempre a la ruta dedicada de condiciones', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Harness />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Condiciones' }));

    expect(screen.getByTestId('path').textContent).toBe('/condiciones-de-venta');
  });
});
