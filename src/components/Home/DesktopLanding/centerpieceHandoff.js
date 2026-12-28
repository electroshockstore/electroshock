export const HANDOFF_NAV_OFFSET = 104;

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Mezcla entre la posicion del brazo en el hero fijado y la de la seccion
 * siguiente (dock centrado, escala 0.5) mientras esa seccion entra al
 * viewport. Es una sola imagen continua que baja y se encoge hasta el hueco
 * entre las cards de ARMÁ Y RETIRÁ. Devuelve null fuera de esa transicion.
 */
export const computeHeroHandoff = ({
  vh,
  heroTop,
  heroHeight,
  heroOffset,
  nextTop,
  nextHeight,
  nextOffset,
  navOffset = HANDOFF_NAV_OFFSET,
  heroY: heroYOverride,
  heroScale = 1,
}) => {
  if (nextHeight < 2) return null;
  if (nextTop >= vh || nextTop <= navOffset) return null;
  if (heroTop + heroHeight <= navOffset) return null;

  const t = clamp01((vh - nextTop) / (vh - navOffset));
  const heroY = heroYOverride ?? heroTop + heroHeight * heroOffset;
  const nextY = nextTop + nextHeight * nextOffset;

  return {
    t,
    y: heroY + (nextY - heroY) * t,
    scale: heroScale + (0.5 - heroScale) * easeOutCubic(t),
  };
};
