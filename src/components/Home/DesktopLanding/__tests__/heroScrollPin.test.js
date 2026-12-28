// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  fileURLToPath(new URL('../../../../styles/index.css', import.meta.url)),
  'utf8'
);
const heroJsx = readFileSync(
  fileURLToPath(new URL('../ShowcaseHero.jsx', import.meta.url)),
  'utf8'
);
const centerpieceJsx = readFileSync(
  fileURLToPath(new URL('../LandingCenterpiece.jsx', import.meta.url)),
  'utf8'
);

const keyframeBlock = (name) => {
  const start = css.indexOf(`@keyframes ${name}`);
  if (start < 0) return '';
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    else if (css[i] === '}') {
      depth -= 1;
      if (depth === 0) return css.slice(start, i + 1);
    }
  }
  return '';
};

describe('Hero desktop: sin scroll extra, una sola imagen continua', () => {
  it('expone el scroller de la app como timeline nombrada', () => {
    expect(css).toMatch(/\.app-scroll\s*\{[^}]*scroll-timeline-name:\s*--app-scroll/);
  });

  it('el hero vuelve al flujo normal: sin pin ni runway que sume scroll', () => {
    expect(css).toMatch(/\.hero-runway\s*\{[^}]*height:\s*calc\(100vh - 104px\)/);
    expect(css).toMatch(/\.hero-sticky\s*\{[^}]*position:\s*relative[^}]*height:\s*100%/);
    expect(css).not.toContain('--hero-pin');
  });

  it('deja una sola imagen continua (sin brazo inline ni segunda imagen)', () => {
    expect(heroJsx).not.toContain('hero-arm');
    expect(css).not.toContain('.hero-arm');
    expect(centerpieceJsx).toContain('computeHeroHandoff');
    expect(centerpieceJsx).toContain('readHeroHandoff');
    expect(centerpieceJsx).not.toContain('variant="fist"');
    expect(heroJsx).toContain('data-centerpiece-anchor');
  });

  it('mantiene la tira de cards por encima del brazo sin tapar el patron', () => {
    expect(css).toMatch(/\.hero-steps-pin\s*\{[^}]*position:\s*relative[^}]*z-index:\s*30/);
    expect(heroJsx).toContain('hero-steps-pin');
    expect(heroJsx).toContain('hero-steps-space');
    expect(css).not.toContain('.hero-sticky::after');
    expect(heroJsx).not.toContain('hero-fog');
    expect(css).not.toContain('.hero-fog');
  });

  it('entra el brazo desde abajo con una animacion smooth al aparecer en viewport', () => {
    const enter = keyframeBlock('hero-arm-enter');
    expect(enter).toMatch(/from\s*\{[^}]*translate:\s*0 60vh[^}]*opacity:\s*0/);
    expect(enter).toMatch(/to\s*\{[^}]*translate:\s*0 0[^}]*opacity:\s*1/);
    expect(css).toMatch(
      /\.centerpiece-arm-enter\[data-enter='true'\]\s*\{[^}]*animation:\s*hero-arm-enter\s+\d+ms\s+cubic-bezier/
    );
    expect(centerpieceJsx).toContain('IntersectionObserver');
    expect(centerpieceJsx).toContain('data-enter');
  });

  it('sincroniza el fade con la salida del hero: nunca deja un hueco vacio arriba', () => {
    expect(css).toMatch(/--hero-fade:\s*calc\(100vh - 104px\)/);
    expect(css).toContain('animation-timeline: --app-scroll');
    expect(css).toContain('animation-range: 0 var(--hero-fade)');
    expect(css).not.toContain('animation-timeline: scroll(nearest');

    const stage = keyframeBlock('hero-stage-exit');
    expect(stage).toMatch(/from\s*\{[^}]*opacity:\s*1/);
    expect(stage).toMatch(/to\s*\{[^}]*opacity:\s*0/);

    const ui = keyframeBlock('hero-ui-exit');
    expect(ui).toMatch(/97%\s*\{[^}]*visibility:\s*visible/);
    expect(ui).toMatch(/100%\s*\{[^}]*visibility:\s*hidden/);

    // La tira de cards se desvanece junto con el resto de la UI del hero.
    expect(css).toMatch(
      /\.hero-info-row,\s*\.hero-hud,\s*\.hero-steps\s*\{[^}]*animation-name:\s*hero-ui-exit/
    );
  });

  it('difumina bordes con mask-image simple, escala 1.08 y drop-shadow', () => {
    const img = css.match(/\.centerpiece-arm-img\s*\{[^}]*\}/)?.[0] ?? '';
    expect(img).toMatch(/transform:\s*scale\(1\.08\)/);
    expect(img).toMatch(/mask-image:\s*linear-gradient\(to bottom, transparent 0%,\s*#000 6%/);
    expect(css).toMatch(/\.hero-fist-img\s*\{[^}]*filter:\s*drop-shadow/);
  });

  it('respeta prefers-reduced-motion en las animaciones del hero', () => {
    expect(css).toMatch(
      /@media \(min-width: 1024px\) and \(prefers-reduced-motion: no-preference\)\s*\{[\s\S]*?\.centerpiece-arm-enter\[data-enter='true'\]/
    );
    expect(heroJsx).toContain('hero-reduced-art');
  });

  it('usa solo transform/opacity/translate/scale/visibility en las animaciones', () => {
    const names = ['hero-arm-enter', 'hero-stage-exit', 'hero-ui-exit', 'hero-backdrop-exit'];
    for (const name of names) {
      const block = keyframeBlock(name);
      expect(block).not.toBe('');
      expect(block).not.toMatch(/\b(width|height|top|left|margin|filter)\s*:/);
    }
  });
});
