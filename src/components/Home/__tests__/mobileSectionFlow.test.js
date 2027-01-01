// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relative) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const mobileHome = read('../MobileHomeExperience.jsx');
const belowFold = read('../MobileHomeBelowFold.jsx');
const hotSale = read('../FlashSale/HotSaleSection.jsx');
const combo = read('../DesktopLanding/ComboEntregaSection/index.jsx');
const mayorista = read('../DesktopLanding/MayoristaSection.jsx');
const mayoristaCss = read('../DesktopLanding/MayoristaShowcase.css');
const footer = read('../../layout/Footer.jsx');
const routeBoot = read('../../../boot/routeBoot.js');
const motionReveal = read('../../ui/MotionReveal.jsx');
const observer = read('../../ui/textMotionObserver.js');

describe('Flujo mobile del home (sin huecos y entradas completas)', () => {
  it('no reserva un bloque vacío mientras carga el below-fold y lo precarga en el boot', () => {
    expect(mobileHome).not.toContain('min-h-[60vh]');
    expect(mobileHome).toContain('<Suspense fallback={null}>');
    expect(routeBoot).toContain("import('../components/Home/MobileHomeBelowFold')");
    expect(belowFold).toContain("import ComboEntregaSection from './DesktopLanding/ComboEntregaSection'");
  });

  it('HotSale no deja una banda vacía al final de la sección en mobile', () => {
    expect(hotSale).not.toContain('pb-24');
    expect(hotSale).toMatch(/shrink-0 px-1 pb-2/);
  });

  it('ComboEntregaSection no deja una banda vacía entre Armá tu PC y Envíos en mobile', () => {
    expect(combo).not.toMatch(/\bpb-4\b/);
    expect(combo).toContain('pb-0');
    expect(combo).toContain('lg:py-10');
    expect(combo).toMatch(/flex flex-1 flex-col pb-0/);
  });

  it('no oculta secciones enteras con MotionReveal bajo 1024px', () => {
    expect(combo).toContain('useIsDesktop');
    expect(combo).toContain('disabled={!isDesktop}');
    expect(mayorista).toContain('useIsDesktop');
    expect(mayorista).toContain('disabled={!isDesktop}');
    expect(footer).toContain('useIsDesktop');
    expect(footer).toContain('disabled={!isDesktop}');
    expect(mayoristaCss).not.toContain('padding-bottom: 7rem');
  });

  it('los primitivos esperan la entrada completa al viewport y no ocultan al salir parcialmente', () => {
    expect(observer).toContain('VIEWPORT_ENTRY_RATIO = 0.9');
    expect(observer).toContain('hasFullyEnteredViewport');
    expect(observer).not.toContain('threshold: 0.1');
    expect(motionReveal).not.toContain('threshold: 0.08');
    expect(motionReveal).toContain('disabled');
    expect(motionReveal).toContain('observeViewportEntry');
  });
});
