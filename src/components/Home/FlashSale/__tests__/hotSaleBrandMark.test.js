// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const hotSale = read('../HotSaleSection.jsx');
const css = read('../hotSaleSection.css');

describe('Marca ElectroShock en el título de Ofertas Relámpago', () => {
  it('integra el puño real al lockup de título sin patrón de fondo', () => {
    expect(hotSale).toContain('<BrandFist className="hot-sale-title-mark" />');
    expect(hotSale).not.toContain('es-brand-pattern');
    expect(css).not.toContain('hot-sale-pattern');
    expect(css).toMatch(/\.hot-sale-title-row\s*\{[^}]*display:\s*flex/);
    expect(css).toMatch(/\.hot-sale-title-mark\s*\{[^}]*drop-shadow/);
    expect(css).toMatch(/\.hot-sale-title-mark\s*\{[^}]*rotate\(-?\d+deg\)/);
    expect(css).not.toMatch(/\.hot-sale-title-mark[^{]*\{[^}]*brightness\(0\)/);
    expect(css).not.toMatch(/\.hot-sale-title-mark[^{]*\{[^}]*animation:/);
    expect(css).not.toMatch(/\.hot-sale-title-mark[^{]*\{[^}]*border:/);
  });
});
