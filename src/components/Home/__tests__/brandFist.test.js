// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const component = read('../BrandFist.jsx');
const css = read('../brandMark.css');
const envios = read('../DesktopLanding/EnviosSection/index.jsx');
const enviosCss = read('../DesktopLanding/EnviosSection/enviosSection.css');
const mayorista = read('../DesktopLanding/MayoristaShowcase.jsx');
const mayoristaInfo = read('../DesktopLanding/MayoristaProductInfo.jsx');
const mayoristaCss = read('../DesktopLanding/MayoristaShowcase.css');

describe('Marca ElectroShock reutilizable (puño real)', () => {
  it('reutiliza el asset del hero con AVIF cacheado y fallback WebP, lazy y decorativa', () => {
    expect(component).toContain('type="image/avif"');
    expect(component).toContain('/images/hero/herologo-640.avif');
    expect(component).toContain('src="/images/hero/herologo-640.webp"');
    expect(component).toContain('loading="lazy"');
    expect(component).toContain('decoding="async"');
    expect(component).toContain('alt=""');
    expect(component).toContain('aria-hidden="true"');
  });

  it('no repite el logo como patrón de fondo', () => {
    expect(css).not.toContain('es-brand-pattern');
    expect(envios).not.toContain('es-brand-pattern');
    expect(mayorista).not.toContain('es-brand-pattern');
  });

  it('Envios y Mayorista mobile usan la marca sin tocar desktop', () => {
    expect(envios).toContain('<BrandFist className="envios-poster__brand" />');
    expect(envios).toContain('className="envios-poster__choose-head"');
    expect(enviosCss).toMatch(/\.envios-poster__choose-head\s*\{[^}]*justify-content:\s*space-between/);
    expect(enviosCss).toMatch(/\.envios-poster__brand\s*\{[^}]*width:\s*11cqw/);
    expect(mayoristaInfo).toContain('<BrandFist className="mayorista-brand" />');
    expect(mayoristaCss).toMatch(/\.mayorista-brand\s*\{/);
    expect(mayoristaCss).toMatch(/@media \(min-width: 1024px\)\s*\{\s*\.mayorista-brand\s*\{\s*display:\s*none/);
  });
});
