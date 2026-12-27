// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { cwd } from 'node:process';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../../ui/WhatsAppButton', () => ({ default: () => <div data-testid="whatsapp-cta" /> }));
vi.mock('../../../ui/ShareButton', () => ({ default: () => <div data-testid="share-cta" /> }));
vi.mock('../../../ui/TextMotion', () => ({
  default: ({ children }) => <span>{children}</span>,
}));

import ProductInfoCard from '../ProductInfoCard';

afterEach(cleanup);

const renderCard = () =>
  render(
    <ProductInfoCard
      name="XPG Spectrix S20G"
      brand="ADATA"
      model="XPG SPECTRIX S20G"
      description="SSD NVMe"
      price={180000}
      product={{ id: 1, manufacturerUrl: 'https://example.com' }}
      ctasRef={{ current: null }}
    />
  );

describe('ProductInfoCard mobile', () => {
  it('muestra "Web" en mobile y conserva "oficial" solo desde sm', () => {
    renderCard();

    const link = screen.getByRole('link', { name: /web oficial/i });
    const oficial = screen.getByText(/oficial/i);
    expect(link.textContent.replace(/\s+/g, ' ').trim()).toBe('Web oficial');
    expect(oficial.className).toContain('hidden');
    expect(oficial.className).toContain('sm:inline');
  });

  it('oculta la fila de confianza en mobile y la mantiene en desktop con etiquetas accesibles', () => {
    const { container } = renderCard();

    const items = container.querySelectorAll('.pic-trust-item');
    expect(items).toHaveLength(3);

    items.forEach((item) => {
      const icon = item.querySelector('svg');
      expect(icon).toBeTruthy();
      expect(icon.getAttribute('aria-hidden')).toBe('true');
      expect(item.querySelector('span')).toBeTruthy();
    });

    expect(screen.getByText('Puntos Retiro')).toBeTruthy();
    expect(screen.getByText('Efectivo o transferencia')).toBeTruthy();
    expect(screen.getByText('WhatsApp')).toBeTruthy();

    const css = readFileSync(cwd() + '/src/styles/index.css', 'utf8');
    expect(css).toMatch(/\.pic-trust\s*\{\s*display:\s*none;/);
  });
});
