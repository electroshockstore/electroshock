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

describe('Marca ElectroShock reutilizable (puño real + patrón)', () => {
  it('reutiliza el asset del hero con AVIF cacheado y fallback WebP, lazy y decorativa', () => {
    expect(component).toContain('type="image/avif"');
    expect(component).toContain('/images/hero/herologo-640.avif');
    expect(component).toContain('src="/images/hero/herologo-640.webp"');
    expect(component).toContain('loading="lazy"');
    expect(component).toContain('decoding="async"');
    expect(component).toContain('alt=""');
    expect(component).toContain('aria-hidden="true"');
  });

  it('define el patrón repetido con el mismo asset (image-set AVIF/WebP)', () => {
    expect(css).toMatch(/\.es-brand-pattern\s*\{[^}]*background-repeat:\s*repeat/);
    expect(css).toMatch(/\.es-brand-pattern\s*\{[^}]*image-set\(/);
    expect(css).toMatch(/\.es-brand-pattern\s*\{[^}]*herologo-640\.avif/);
    expect(css).toMatch(/\.es-brand-pattern\s*\{[^}]*herologo-640\.webp/);
  });

  it('Envios y Mayorista mobile usan la marca y el patrón sin tocar desktop', () => {
    expect(envios).toContain('<BrandFist className="envios-poster__brand" />');
    expect(envios).toContain('className="envios-poster__choose-head"');
    expect(envios).toContain('es-brand-pattern envios-poster__pattern');
    expect(enviosCss).toMatch(/\.envios-poster__choose-head\s*\{[^}]*justify-content:\s*space-between/);
    expect(enviosCss).toMatch(/\.envios-poster__brand\s*\{[^}]*width:\s*11cqw/);
    expect(enviosCss).toMatch(/\.envios-poster__pattern\s*\{[^}]*--es-pattern-size/);
    expect(mayorista).toContain('es-brand-pattern mayorista-pattern');
    expect(mayoristaInfo).toContain('<BrandFist className="mayorista-brand" />');
    expect(mayoristaCss).toMatch(/\.mayorista-brand\s*\{/);
    expect(mayoristaCss).toMatch(/@media \(min-width: 1024px\)\s*\{\s*\.mayorista-brand,\s*\.mayorista-pattern\s*\{\s*display:\s*none/);
  });
});
