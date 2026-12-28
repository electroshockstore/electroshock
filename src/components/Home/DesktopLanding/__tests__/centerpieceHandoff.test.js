// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { computeHeroHandoff, HANDOFF_NAV_OFFSET } from '../centerpieceHandoff';

const base = {
  vh: 900,
  heroTop: 104,
  heroHeight: 796,
  heroOffset: 0.46,
  nextTop: 900,
  nextHeight: 942,
  nextOffset: 0.58,
};

describe('computeHeroHandoff', () => {
  it('no interviene mientras la seccion siguiente todavia no entra', () => {
    expect(computeHeroHandoff({ ...base, nextTop: base.vh })).toBeNull();
    expect(computeHeroHandoff({ ...base, nextTop: base.vh + 300 })).toBeNull();
  });

  it('no interviene cuando la seccion siguiente ya ocupa su lugar bajo el header', () => {
    expect(computeHeroHandoff({ ...base, nextTop: HANDOFF_NAV_OFFSET })).toBeNull();
    expect(computeHeroHandoff({ ...base, nextTop: 40 })).toBeNull();
  });

  it('no interviene cuando el hero ya salio por arriba', () => {
    expect(
      computeHeroHandoff({ ...base, heroTop: 104 - 800, heroHeight: 796 })
    ).toBeNull();
  });

  it('al empezar la transicion queda en la posicion del hero y escala 1', () => {
    const handoff = computeHeroHandoff({ ...base, nextTop: base.vh - 0.01, heroTop: -0.01 });
    expect(handoff.y).toBeCloseTo(-0.01 + 796 * 0.46, 1);
    expect(handoff.scale).toBeGreaterThan(0.99);
  });

  it('en el punto medio se desliza hacia abajo y encoge mas rapido', () => {
    const heroTop = -294;
    const nextTop = 502;
    const handoff = computeHeroHandoff({ ...base, heroTop, nextTop });
    const heroY = heroTop + 796 * 0.46;
    const nextY = nextTop + 942 * 0.58;
    expect(handoff.t).toBeCloseTo(0.5, 5);
    expect(handoff.y).toBeCloseTo((heroY + nextY) / 2, 5);
    expect(handoff.scale).toBeLessThan(0.7);
    expect(handoff.scale).toBeGreaterThan(0.5);
  });

  it('al alinearse la seccion siguiente cae exactamente en su dock (escala 0.5)', () => {
    const nextTop = HANDOFF_NAV_OFFSET + 0.01;
    const handoff = computeHeroHandoff({
      ...base,
      heroTop: -691,
      nextTop,
    });
    expect(handoff.y).toBeCloseTo(nextTop + 942 * 0.58, 1);
    expect(handoff.scale).toBeCloseTo(0.5, 2);
  });
});
