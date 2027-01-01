// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) => readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const mobileHome = read('../MobileHomeExperience.jsx');
const mayoristaCss = read('../DesktopLanding/MayoristaShowcase.css');
const routeBoot = read('../../../boot/routeBoot.js');
const hotSale = read('../FlashSale/HotSaleSection.jsx');
const combo = read('../DesktopLanding/ComboEntregaSection/index.jsx');
const mayorista = read('../DesktopLanding/MayoristaSection.jsx');
const footer = read('../../layout/Footer.jsx');
const motionReveal = read('../../ui/MotionReveal.jsx');
const observer = read('../../ui/textMotionObserver.js');
const mobileParity = read('../../../../docs/mobile-parity.md');
const motionPlan = read('../../../../docs/motion-plan.md');
const homeMotion = read('../../../../docs/home-motion.md');
const skill = read('../../../../skills/electroshock-motion-rules/SKILL.md');
const agents = read('../../../../AGENTS.md');
const mobileSkill = read('../../../../skills/electroshock-mobile-rules/SKILL.md');

describe('verifier: S1/S4 static invariants', () => {
  it('mobile below-fold fallback reserves no height and boot preloads the chunk on mobile', () => {
    expect(mobileHome).not.toContain('min-h-[60vh]');
    expect(mobileHome).toContain('<Suspense fallback={null}>');
    expect(mobileHome).toContain("import('./MobileHomeBelowFold')");
    expect(routeBoot).toContain("import('../components/Home/MobileHomeExperience')");
    expect(routeBoot).toContain("import('../components/Home/MobileHomeBelowFold')");
  });

  it('HotSale no longer reserves pb-24 and ComboEntrega mobile reserves no bottom tail', () => {
    expect(hotSale).not.toContain('pb-24');
    expect(hotSale).toContain('pb-2');
    expect(combo).not.toMatch(/\bpb-4\b/);
    expect(combo).toContain('pb-0'); expect(combo).toContain('lg:py-10');
  });

  it('Mayorista mobile CSS has no 7rem bottom padding and no max-height media query', () => {
    expect(mayoristaCss).not.toMatch(/padding-bottom:\s*7rem/);
    expect(mayoristaCss).not.toMatch(/@media[^{]*max-height/);
  });

  it('S3: big wrappers use disabled={!isDesktop} and inner desktop reveal remains', () => {
    expect(combo).toContain('disabled={!isDesktop}');
    expect(mayorista).toContain('disabled={!isDesktop}');
    expect(footer).toContain('disabled={!isDesktop}');
    expect(combo).toContain('replay');
    expect(footer).toContain('MotionReveal');
  });

  it('no user-agent branches or scroll listeners in changed source', () => {
    const sources = [mobileHome, mayoristaCss, routeBoot, hotSale, combo, mayorista, footer, motionReveal, observer];
    for (const source of sources) {
      expect(source).not.toMatch(/userAgent/);
      expect(source).not.toMatch(/addEventListener\(\s*['"]scroll['"]/);
    }
  });

  it('S4 docs describe full-entry rule and gap-free mobile sections', () => {
    expect(mobileParity).toContain('90%');
    expect(mobileParity).toContain('Suspense fallback={null}');
    expect(mobileParity).toContain('MobileHomeBelowFold');
    expect(mobileParity).toContain('pb-24');
    expect(motionPlan).toContain('90%');
    expect(motionPlan).toContain('entrada completa');
    expect(motionPlan).toContain('MobileHomeBelowFold');
    expect(motionPlan).toContain('disabled');
    expect(homeMotion).toContain('90%');
    expect(homeMotion).toContain('MobileHomeBelowFold');
    expect(homeMotion).toContain('pb-24');
    expect(homeMotion).toContain('disabled');
    expect(skill).toContain('90%');
    expect(skill).toContain('disabled');
    expect(skill).toContain('replay');
  });

  it('regla fluida: prohibido dejar bandas vacías entre secciones mobile', () => {
    expect(mobileParity).toContain('Regla fluida');
    expect(mobileParity).toContain('ComboEntregaSection');
    expect(mobileParity).toContain('pb-0');
    expect(motionPlan).toContain('pb-0');
    expect(homeMotion).toContain('pb-0');
    expect(agents).toContain('Mobile home flow must be fluid');
    expect(mobileSkill).toContain('Flujo fluido entre secciones');
  });
});
