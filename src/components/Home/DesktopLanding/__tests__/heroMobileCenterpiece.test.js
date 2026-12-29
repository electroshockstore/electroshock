// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const css = read('../../../../styles/index.css');
const mobile = read('../../MobileHomeExperience.jsx');
const hero = read('../ShowcaseHero.jsx');
const artwork = read('../MobileHeroArtwork.jsx');
const desktop = read('../LandingCenterpiece.jsx');

describe('Brazo del hero móvil', () => {
  it('se monta dentro del hero sin el controlador fijo de escritorio', () => {
    expect(mobile).not.toContain('LandingCenterpiece');
    expect(hero).toContain('{!isDesktop && <MobileHeroArtwork />}');
    expect(artwork).toContain('absolute inset-x-0 z-[5] overflow-hidden');
    expect(hero.indexOf('<MobileHeroArtwork />')).toBeGreaterThan(hero.indexOf('className="hero-steps-pin"'));
    expect(desktop).toContain('fixed inset-0');
  });

  it('mide el título al montar y al cambiar el tamaño sin escuchar scroll', () => {
    expect(artwork).toContain("querySelector('.hero-title')");
    expect(artwork).toContain("closest('.hero-runway')");
    expect(artwork).toContain('ResizeObserver');
    expect(artwork).not.toMatch(/addEventListener\(['"]scroll|requestAnimationFrame/);
    expect(css).toMatch(/\.mobile-hero-art\s*\{[^}]*aspect-ratio:\s*1264 \/ 843/);
  });

  it('deja la base de nubes por debajo de las tarjetas móviles sin bloquear el carrusel', () => {
    expect(artwork).toContain('window.innerWidth * 0.18');
    expect(artwork).toContain('pointer-events-none');
    expect(artwork).toContain('z-[5]');
    expect(hero).toMatch(/m-carousel relative z-10/);
    expect(hero).toContain('lg:overflow-hidden');
  });

  it('conserva la entrada y respeta movimiento reducido', () => {
    expect(css).toMatch(
      /@media \(max-width: 1023px\) and \(prefers-reduced-motion: no-preference\)\s*\{\s*\.mobile-hero-art__entrance\s*\{[^}]*animation:\s*hero-arm-enter/
    );
    expect(hero).toMatch(/hero-tag-footer[^"]*z-\[45\][^"]*lg:z-10/);
    expect(hero).toContain("calc(12vw - 17px)");
    expect(read('../HeroTag.css')).toMatch(/\.unmask-tag\.unmask-tag--hero\s*\{[^}]*font-size:\s*clamp\(5\.2px, 1\.6vw, 7\.5px\)/);
  });

  it('centra la primera y última tarjeta del carrusel con peek simétrico', () => {
    // 78vw card + 11vw inline padding on each side: the active card centres
    // with a 43px inset at 390px and neighbours peek ~31px (minus the gap),
    // while scroll-padding keeps the snap target reachable at both ends.
    expect(css).toMatch(/\.m-carousel\s*\{[^}]*padding-inline:\s*11vw/);
    expect(css).toMatch(/\.m-carousel\s*\{[^}]*scroll-padding-inline:\s*11vw/);
    expect(css).toMatch(/\.m-carousel\s*\{[^}]*overscroll-behavior-x:\s*contain/);
    expect(hero).toContain('w-[78vw]');
    // Safari drops container padding-right from horizontal scroll width:
    // a trailing flex spacer keeps the last snap centre reachable.
    expect(hero).toContain('m-carousel-end');
    expect(css).toMatch(/\.m-carousel-end\s*\{[^}]*width:\s*11vw/);
  });

  it('mantiene la composición móvil del título y el contenido de escritorio', () => {
    expect(css).toMatch(
      /@media \(max-width: 1023px\)\s*\{[\s\S]*?\.hero-title\.hero-title-tech\s*\{[^}]*align-items:\s*center/
    );
    expect(hero).toMatch(/hero-info-row[^"]*hidden[^"]*lg:grid/);
    expect(hero).toMatch(/hero-copy[^"]*hidden[^"]*lg:flex/);
  });
});
