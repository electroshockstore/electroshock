// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MobileHeader from '../index';

afterEach(cleanup);

describe('MobileHeader compactOnly (product detail)', () => {
  it('muestra solo el botón de categorías para poder volver, sin header de landing', () => {
    const onCategoryClick = vi.fn();
    render(<MobileHeader compactOnly onCategoryClick={onCategoryClick} />);

    const categoryButton = screen.getByRole('button', { name: /Todas las categorías/i });
    expect(categoryButton).toBeTruthy();
    expect(screen.queryByText(/Pago\s+seguro/i)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Buscar' })).toBeNull();
    expect(screen.queryByRole('button', { name: /Notificaciones/i })).toBeNull();

    fireEvent.click(categoryButton);
    expect(onCategoryClick).toHaveBeenCalledTimes(1);
  });
});
