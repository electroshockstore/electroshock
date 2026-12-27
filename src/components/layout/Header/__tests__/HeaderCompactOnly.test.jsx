// @vitest-environment jsdom
import { act, cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../DesktopHeader', () => ({ default: () => <div data-testid="desktop-header" /> }));
vi.mock('../MobileHeader/MobileHeaderWrapper', () => ({
  default: ({ compactOnly }) => <div data-testid="mobile-header" data-compact-only={String(Boolean(compactOnly))} />,
}));
vi.mock('../../../ui/ConditionsModal', () => ({ default: () => null }));

import Header from '../index';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

const renderHeader = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Header onGoHome={() => {}} />
    </MemoryRouter>
  );

describe('Header mobile en ficha de producto', () => {
  it('renderiza solo la barra compacta fija con recorte del gris original del proyecto (sin backdrop expandido)', () => {
    const { container } = renderHeader('/categoria/memorias-ram/modulo-ram');

    expect(container.querySelector('[data-testid="mobile-header"]').dataset.compactOnly).toBe('true');
    expect(container.querySelector('.mobile-header-backdrop')).toBeNull();
    const compactBackdrop = container.querySelector('.mobile-header-compact-backdrop');
    expect(compactBackdrop).toBeTruthy();
    expect(compactBackdrop.querySelector('[style*="clip-path"]')).toBeTruthy();
    expect(compactBackdrop.querySelector('[class*="e4e4e4"]')).toBeTruthy();
    expect(container.querySelector('header').classList.contains('mobile-header-compact-only')).toBe(true);
  });

  it('en catálogo mantiene la cabecera de landing con recorte gris original sobre superficie neutra mobile', () => {
    const { container } = renderHeader('/categoria/memorias-ram');

    expect(container.querySelector('[data-testid="mobile-header"]').dataset.compactOnly).toBe('false');
    const backdrop = container.querySelector('.mobile-header-backdrop');
    const compactBackdrop = container.querySelector('.mobile-header-compact-backdrop');
    expect(backdrop).toBeTruthy();
    expect(compactBackdrop).toBeTruthy();
    expect(backdrop.querySelector('[style*="clip-path"]')).toBeTruthy();
    expect(compactBackdrop.querySelector('[style*="clip-path"]')).toBeTruthy();
    expect(backdrop.querySelector('[class*="e4e4e4"]')).toBeTruthy();
    expect(container.querySelector('header').dataset.mobileSurface).toBe('catalog');
  });

  it('en ficha oculta el header mientras scrollea y lo muestra al quedar quieto', () => {
    vi.useFakeTimers();
    const { container } = renderHeader('/categoria/memorias-ram/modulo-ram');
    const header = container.querySelector('header');
    expect(header.getAttribute('data-mobile-scrolling')).toBeNull();

    act(() => {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 200 });
      window.dispatchEvent(new Event('scroll'));
    });
    expect(header.getAttribute('data-mobile-scrolling')).toBe('true');

    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(header.getAttribute('data-mobile-scrolling')).toBeNull();
  });
});
