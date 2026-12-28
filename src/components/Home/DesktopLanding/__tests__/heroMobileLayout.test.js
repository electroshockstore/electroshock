// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  fileURLToPath(new URL('../../../../styles/index.css', import.meta.url)),
  'utf8'
);
const hero = readFileSync(
  fileURLToPath(new URL('../ShowcaseHero.jsx', import.meta.url)),
  'utf8'
);

describe('Hero mobile: paridad Chrome Android / Safari iOS', () => {
  it('no decide el layout con media queries de alto (Safari usa el viewport grande y svh el chico)', () => {
    expect(css).not.toMatch(/@media[^{]*max-height/);
  });

  it('dimensiona el hero y el título por ancho sin forzar un viewport completo', () => {
    expect(hero).not.toContain('min-h-[calc(100svh-60px)]');
    expect(css).toMatch(/\.m-hero-stage\s*\{[^}]*min-height:\s*clamp\(420px, 150vw, 760px\)/);
    expect(css).toMatch(/\.hero-title\.hero-title-tech \.hero-word-electro\s*\{[^}]*font-size:\s*31vw/);
    expect(css).toMatch(/\.hero-title\.hero-title-tech \.hero-word-shock\s*\{[^}]*font-size:\s*39vw/);
  });
});
