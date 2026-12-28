// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  fileURLToPath(new URL('../../../styles/index.css', import.meta.url)),
  'utf8'
);

describe('Low-tier CSS animation fallbacks', () => {
  it('detiene los bucles decorativos continuos bajo perf-low, is-low-end y reduce-animations', () => {
    const block = css.slice(css.indexOf('/* Low-tier devices: continuous decorative loops'));
    expect(block).toContain('.floating-button-fixed *');
    expect(block).toContain('.animate-border-rotate');
    expect(block).toContain('.notification-badge');
    expect(block).toContain('.pic-stock-dot');
    expect(block).toContain('.flash-title-glow');
    expect(block).toContain('.ppc-cta)::before');
    expect(block).toContain('.flash-shine)::after');
    expect(block).toMatch(/animation:none!important/);
  });

  it('libera la capa compositada del borde animado en dispositivos de gama baja', () => {
    expect(css).toMatch(
      /:is\(\.perf-low,\.is-low-end,\.reduce-animations\)\s+\.animate-border-rotate::before\{will-change:auto\}/
    );
  });
});
