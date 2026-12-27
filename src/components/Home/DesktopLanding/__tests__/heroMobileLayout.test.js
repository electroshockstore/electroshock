// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  fileURLToPath(new URL('../../../../styles/index.css', import.meta.url)),
  'utf8'
);

describe('Hero mobile: paridad Chrome Android / Safari iOS', () => {
  it('no decide el layout con media queries de alto (Safari usa el viewport grande y svh el chico)', () => {
    expect(css).not.toMatch(/@media[^{]*max-height/);
  });

  it('reserva la altura del arte en unidades de ancho para que el título escalado no se superponga', () => {
    expect(css).toMatch(/\.m-hero-art\s*\{[^}]*min-height:\s*104vw/);
  });
});
