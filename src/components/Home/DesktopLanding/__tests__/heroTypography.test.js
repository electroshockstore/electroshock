// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  fileURLToPath(new URL('../../../../styles/index.css', import.meta.url)),
  'utf8'
);

describe('Hero: tipografía Orbitron y título plano', () => {
  it('declara Orbitron variable local y no usa Ramos', () => {
    expect(css).toMatch(/@font-face\s*\{[^}]*font-family:\s*'Orbitron'[^}]*\/fonts\/google\/orbitron-var\.woff2/);
    expect(css).not.toMatch(/ramosss/);
    expect(css).not.toMatch(/font-family:\s*'Ramos'/);
  });

  it('usa Anton en el título sin sombra ni contorno neón', () => {
    const titleRule = css.match(/\.hero-title\.hero-title-tech\s*\{[^}]*\}/)?.[0] ?? '';
    expect(titleRule).toMatch(/font-family:\s*'Anton'/);
    expect(titleRule).not.toMatch(/Orbitron/);
    expect(titleRule).toMatch(/font-weight:\s*400/);
    expect(titleRule).not.toMatch(/font-synthesis/);
    expect(titleRule).toMatch(/text-shadow:\s*none/);
  });

  it('hace entrar ELECTROSHOCK en el viewport con Anton', () => {
    // Anton: ELECTRO = 3.053em, SHOCK = 2.393em (hmtx del archivo local).
    // Desktop (fila): factor 0.2 sobre (100vw - 144px) ≈ 97% del ancho disponible.
    expect(css).toContain('calc((100vw - 144px) * 0.2)');
    expect(css).toContain('36vh');
    expect(css).not.toContain('0.105');
    // Mobile/columna: palabras estiradas tipo brutalismo (31vw × 3.053em, 39vw × 2.393em)
    // con el mismo tracking y scaleY(1.22) que desktop.
    expect(css).toContain('font-size: min(29vw, 20vh)');
    expect(css).toContain('font-size: min(37vw, 27vh)');
    expect(css).toContain('font-size: 31vw;');
    expect(css).toContain('font-size: 39vw;');
    expect(css).not.toContain('font-size: min(16vw, 20vh)');
    expect(css).not.toContain('font-size: 16vw;');
  });

  it('mantiene el título en horizontal en desktop', () => {
    expect(css).toMatch(
      /@media \(min-width: 1024px\)\s*\{\s*\.hero-title\.hero-title-tech\s*\{[^}]*flex-direction:\s*row/
    );
  });
});
