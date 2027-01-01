// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const css = read('../mobileConfigurador.css');
const component = read('../MobileConfiguradorCard.jsx');
const section = read('../index.jsx');
const puntos = read('../PuntosRetiroCard.jsx');

describe('Tapete de corte mobile (Armá tu PC a pantalla completa)', () => {
  it('dibuja el tapete negro con grilla verde antigua, regla y anillos en SVG', () => {
    expect(css).toMatch(/\.mc-mat\s*\{[^}]*#17563d/);
    expect(css).toMatch(/\.mc-mat__mat\s*\{/);
    expect(component).toMatch(/id="mc-mat-grid"[^>]*width="11" height="11"/);
    expect(component).toMatch(/id="mc-mat-grid-major"[^>]*width="55" height="55"/);
    expect(component).toContain('id="mc-mat-ticks-minor"');
    expect(component).toMatch(/RULER_MARKS\.map/);
    expect(component).toMatch(/MAT_RINGS\.map/);
    expect(css).toMatch(/\.mc-mat__angle\s*\{/);
  });

  it('ocupa todo el viewport con el copy a la izquierda y el collage a la derecha', () => {
    expect(css).toMatch(/\.mc-mat\s*\{[^}]*min-height:\s*calc\(100svh - 60px\)/);
    expect(css).toMatch(/\.mc-mat__art\s*\{[^}]*flex:\s*1/);
    expect(css).toMatch(/\.mc-mat__body\s*\{[^}]*width:\s*100%/);
    expect(css).toMatch(/\.mc-mat__collage\s*\{[^}]*left:\s*50%/);
    expect(component).toContain('src="/pc_build.webp"');
  });

  it('no decide el layout con media queries de alto (paridad Safari iOS)', () => {
    expect(css).not.toMatch(/max-height/);
  });

  it('libera la altura mínima de 520px solo en mobile', () => {
    expect(section).toMatch(/min-h-0 w-full motion-combo-card motion-combo-left lg:min-h-\[520px\]/);
  });

  it('oculta el encabezado «Cómo funciona / Armá y retirá» en mobile y da pantalla completa a la sección', () => {
    expect(section).toMatch(/min-h-\[calc\(100svh-60px\)\][^"]*lg:min-h-\[calc\(100vh-104px\)\]/);
    expect(section).toMatch(/relative hidden border-b[^"]*lg:block/);
    expect(section).not.toMatch(/mt-8 grid/);
    expect(section).toMatch(/gap-4 lg:mt-8 lg:grid-cols/);
  });

  it('integra la marca real ElectroShock al título y como patrón del tapete', () => {
    expect(component).toContain('<BrandFist className="mc-mat__title-mark" />');
    expect(component).toContain('es-brand-pattern mc-mat__pattern');
    expect(component).not.toContain('mc-mat__stamp');
    expect(css).toMatch(/\.mc-mat__title-row\s*\{[^}]*display:\s*flex/);
    expect(css).toMatch(/\.mc-mat__title-mark\s*\{[^}]*drop-shadow/);
    expect(css).toMatch(/\.mc-mat__title-mark\s*\{[^}]*rotate\(\d+deg\)/);
    expect(css).not.toMatch(/\.mc-mat__title-mark[^{]*\{[^}]*brightness\(0\)/);
    expect(css).toMatch(/\.mc-mat__pattern\s*\{[^}]*position:\s*absolute/);
    expect(css).toMatch(/\.mc-mat__pattern\s*\{[^}]*--es-pattern-size/);
    expect(css).not.toMatch(/\.mc-mat__title-mark[^{]*\{[^}]*animation:/);
  });

  it('anima con los primitivos existentes y respeta reduced motion / gama baja', () => {
    expect(component).toContain("from '../../../ui/TextMotion'");
    expect(component).toContain("from '../../../ui/MotionReveal'");
    expect(component).toMatch(/<TextMotion when="view" variant="words" delay=\{70\}/);
    expect(component).not.toMatch(/scroll-drift/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\)\s*\{\s*\.mc-mat__glow\s*\{\s*animation:\s*mc-mat-glow/);
    expect(css).toMatch(/\.perf-low \.mc-mat__glow,\s*\.is-low-end \.mc-mat__glow,\s*\.reduce-animations \.mc-mat__glow\s*\{\s*animation:\s*none/);
    expect(css).toMatch(/@keyframes mc-mat-glow\s*\{\s*from \{ transform: translateY\(2%\) scale\(0\.96\); opacity: 0\.85; \}\s*to \{ transform: translateY\(-2%\) scale\(1\.05\); opacity: 1; \}/);
  });

  it('elimina la card de Puntos de Retiro en mobile y la deja intacta para desktop', () => {
    expect(section).toMatch(/grid-cols-1 items-stretch gap-4 lg:mt-8 lg:grid-cols-\[/);
    expect(section).toMatch(/hidden min-h-\[520px\] w-full motion-combo-card motion-combo-right lg:block/);
    expect(puntos).not.toContain('MobilePuntosRetiroCard');
    expect(puntos).toMatch(/<ComboCard/);
  });
});
