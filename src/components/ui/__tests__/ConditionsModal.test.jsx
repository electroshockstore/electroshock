// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import ConditionsModal from '../ConditionsModal';

const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
  const portalRoot = document.createElement('div');
  portalRoot.id = 'portal-root';
  document.body.appendChild(portalRoot);
});

afterEach(() => {
  cleanup();
  document.getElementById('portal-root')?.remove();
  window.matchMedia = originalMatchMedia;
});

describe('ConditionsModal', () => {
  it('no usa backdrop-filter animado en el velo (paridad Chrome Android y Safari)', () => {
    render(<ConditionsModal isOpen onClose={() => {}} />);

    const dialog = screen.getByRole('dialog', { name: 'Condiciones de venta' });
    const backdrop = document.querySelector('[data-conditions-backdrop]');

    expect(dialog).toBeTruthy();
    expect(backdrop).toBeTruthy();
    expect(backdrop.className).not.toMatch(/backdrop-blur|backdrop-filter/);
    expect(backdrop.style.backdropFilter ?? '').toBe('');
    expect(backdrop.style.webkitBackdropFilter ?? '').toBe('');
    expect(document.querySelector('[class*="backdrop-blur"]')).toBeNull();
  });

  it('limita la altura con dvh y conserva el fallback vh para móviles', () => {
    render(<ConditionsModal isOpen onClose={() => {}} />);

    const dialog = screen.getByRole('dialog', { name: 'Condiciones de venta' });
    expect(dialog.className).toContain('max-h-[92vh]');
    expect(dialog.className).toContain('supports-[height:100dvh]:max-h-[92dvh]');
  });

  it('cierra al tocar el velo y con Escape, y no renderiza nada cerrado', () => {
    const onClose = vi.fn();
    const { rerender } = render(<ConditionsModal isOpen={false} onClose={onClose} />);
    expect(screen.queryByRole('dialog')).toBeNull();

    rerender(<ConditionsModal isOpen onClose={onClose} />);
    const backdrop = document.querySelector('[data-conditions-backdrop]');
    fireEvent.click(backdrop);
    fireEvent.keyDown(window, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
