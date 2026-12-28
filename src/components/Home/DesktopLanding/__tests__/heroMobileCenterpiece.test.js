// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const css = read('../../../../styles/index.css');
const mobileExperience = read('../../MobileHomeExperience.jsx');
const mobileBelowFold = read('../../MobileHomeBelowFold.jsx');
const centerpiece = read('../LandingCenterpiece.jsx');

describe('Hero mobile: brazo con la animacion de desktop', () => {
  it('monta la capa del brazo y expone las secciones directas para la animacion', () => {
    expect(mobileExperience).toContain("import LandingCenterpiece from './DesktopLanding/LandingCenterpiece'");
    expect(mobileExperience).toContain('<LandingCenterpiece />');
    expect(mobileExperience).toContain('data-landing-sections');
    expect(mobileBelowFold).not.toMatch(/<div/);
  });

  it('anima la entrada del brazo tambien por debajo de desktop', () => {
    expect(css).toMatch(
      /@media \(max-width: 1023px\) and \(prefers-reduced-motion: no-preference\)\s*\{\s*\.centerpiece-arm-enter\[data-enter='true'\]\s*\{[^}]*animation:\s*hero-arm-enter/
    );
  });

  it('superpone el brazo a las letras como desktop y llena todo el stage', () => {
    const hero = read('../ShowcaseHero.jsx');
    expect(centerpiece).toContain("window.matchMedia?.('(max-width: 1023px)')");
    expect(centerpiece).toContain('MOBILE_ARM_TOP_OFFSET');
    expect(centerpiece).toContain("querySelector('.hero-title')");
    expect(centerpiece).toContain("querySelector('.m-hero-stage')");
    // Mismo frente que desktop (z-[15]) para superponerse a las palabras.
    expect(centerpiece).toContain('pointer-events-none fixed inset-0 z-[15] overflow-hidden');
    expect(centerpiece).not.toContain('z-[2]');
    // Espaciador flexible debajo del tag: el brazo llena el stage.
    expect(hero).toContain('hero-fist-space');
    expect(hero).toMatch(/hero-fist-space[^"]*flex-1[^"]*lg:hidden/);
    // Tag rojo chico debajo de SHOCK y por encima del brazo en mobile.
    expect(hero).toContain('unmask-tag--hero');
    expect(hero).toMatch(/hero-tag-footer[^"]*z-20[^"]*lg:z-10/);
    const heroTagCss = read('../HeroTag.css');
    expect(heroTagCss).toMatch(/\.unmask-tag\.unmask-tag--hero\s*\{[^}]*font-size:\s*9px/);
  });

  it('en mobile el brazo no viaja a otras secciones al scrollear', () => {
    expect(centerpiece).toContain('if (isMobileViewport()) return null;');
    expect(centerpiece).toMatch(/if \(isMobileViewport\(\)\) \{[\s\S]*heroSection[\s\S]*getMobileHeroTarget\(heroSection\)/);
  });

  it('elimina HeroDesignTag del hero mobile (solo desktop)', () => {
    const hero = read('../ShowcaseHero.jsx');
    expect(hero).toMatch(/hero-info-row[^"]*hidden[^"]*lg:grid/);
    expect(hero).toMatch(/hero-copy[^"]*hidden[^"]*lg:flex/);
  });

  it('parte el titulo del hero en dos bloques centrados en mobile', () => {
    expect(css).toMatch(
      /@media \(max-width: 1023px\)\s*\{[\s\S]*?\.hero-title\.hero-title-tech\s*\{[^}]*align-items:\s*center/
    );
  });
});
