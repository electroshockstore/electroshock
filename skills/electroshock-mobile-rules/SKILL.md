---
name: electroshock-mobile-rules
description: "Trigger: mobile, Android, Safari iOS, header, topbar, scroll, modal, overlay, hero mobile, ProductDetail mobile. Aplica las reglas de paridad y comportamiento mobile de ElectroShock."
license: Apache-2.0
metadata:
  author: "electroshock"
  version: "1.0"
---

# ElectroShock Mobile Rules

## Activation Contract

Load before any change to mobile layout, header/topbar, scroll behavior, modals/overlays, hero mobile, catalog hero, or ProductDetail mobile. Also load when writing tests or docs for those areas. Read `docs/mobile-parity.md` and `docs/mobile-appbar.md` first.

## Hard Rules

- **Parity Android Chrome / Safari iOS:** every mobile behavior must work and look the same in both engines. Never add OS/user-agent branches to fix overlays, transitions or headers. If a browser differs, resolve it with standard CSS/JS that works on both, and verify both.
- **Flujo fluido entre secciones (sin huecos):** las secciones mobile se apilan pegadas, sin bandas vacías ni fondo claro asomando entre ellas. Ningún wrapper de sección puede reservar padding/margen inferior de cola (`pb-4`, `pb-24`, etc.): el bloque full-bleed toca la sección siguiente. `ComboEntregaSection` en mobile usa `pb-0` para que Armá tu PC toque Envíos; el caso está cubierto por `src/components/Home/__tests__/mobileSectionFlow*.test.*` y documentado en `docs/mobile-parity.md`.
- **No `@media (max-height)` for mobile layout:** Safari evaluates height media queries against the large viewport while `dvh`/`svh` use the small one, so the same device enters different layout branches. Size by width/container and reserve height in width units (for example `.m-hero-art { min-height: 104vw }` under 639 px). Hero has no compact-height variant; `heroMobileLayout.test.js` guards it.
- **Overlays/modals:** scrim uses solid/`rgba` (no `backdrop-filter`/`backdrop-blur` on layers whose opacity or transform animates; Chromium Android flashes white). For any remaining modal use `overscroll-contain`, backdrop `touch-none`, Escape close, `dvh` height fallback and reduced-motion. **Condiciones de venta** no es modal: es la ruta dedicada `/condiciones-de-venta` (viewport completo y scroll vertical en mobile y desktop), alcanzada vía `useConditionsEntry` desde header, rail y menú flotante, reutilizando las secciones de Puntos de Retiro y Envíos (`ImportantRulesBentoGrid`, `PickupPointsGrid`, `AdditionalInfoSection`, `EnviosSection` + `src/data/shipping.js`, `conditionsFaq.js`, `saleConditions.js`).
- **Mobile header surfaces:** keep the original project gray `#e4e4e4` with lines `#9e9e9e` and the real `ChamferedBar` `clip-path` cut; never remove the cut effect and never turn it into a flat white/cream block. Desktop `CatalogNav` keeps its own cream `ChamferedBar`. On catalog/search mobile (`/categoria/:slug`, `/buscar`, `/catalogo`) the expanded header shell paints `#f6f6f6` behind the cut (`data-mobile-surface="catalog"` only while `data-mobile-compact="false"`) and `.catalog-bg` uses `#f6f6f6` under 639 px, so the cut reveals neutral surface instead of the animated gradient.
- **Mobile header scroll state machine (`useCollapseOnScroll`):**
  - Never show the compact bar while scrolling. While there is scroll activity keep the current header (expanded if `y < headerRef.offsetHeight`, hidden if `y >= headerRef.offsetHeight`); hide with `transform` only (expanded `-110%`, compact `-84px`), never animate height and never hide before the content covers the header height (avoids empty bands).
  - When scroll stops (~1.2 s idle) reveal once in the final state: compact if `y > threshold` (140), expanded if back near top.
  - Do not toggle visibility by scroll-direction micro-changes (causes flicker). Keep hysteresis 8 px. Starting from compact, scrolling hides compact and idle reveals compact.
  - Home/catalog keep this behavior; product detail uses `compactOnly` + `forceCollapsed` + `useScrollActivity` with the same hide-on-scroll / show-when-idle rule.
- **Mobile product detail header:** no expanded landing header (no logo/search/bell/badges). Render only `CategoryButton compact` (`MobileHeader` `compactOnly`, full width, `pointer-events-auto`) inside the compact gray chamfered backdrop (76 px). The header is `position: fixed` overlay on mobile; the detail card starts at y=0 with `pt-[76px] sm:pt-0` so the chamfer reveals the card's `#f9fafb` surface and never a same-color band. `ProductDetailPage` has no top padding on mobile. Pill opens the category modal; desktop still renders `CatalogNav` (104 px).
- **Catalog SectionHero:** the violet count badge lives in the top row next to the eyebrow (`data-section-hero-top`); the title has its own row; eyebrow is `Catálogo` / `Búsqueda` without repeating the count. Tests in `src/components/ui/__tests__/SectionHero.test.jsx`.
- **ProductDetail mobile info card:** the official-site badge shows `Web` on mobile and `Web oficial` from `sm` up (`hidden sm:inline` + `aria-label`); badges stay on one row with compact padding and model ellipsis under 639 px; the trust row (`Puntos Retiro / Efectivo o transferencia / WhatsApp`) is hidden on mobile (`display: none`) and visible on desktop. Tests in `ProductDetail/__tests__/ProductInfoCard.test.jsx`.
- **PriceChart / motion:** CSS-only line/area/points animation, `pathLength=1`, paused until the chart is actually visible (`IntersectionObserver`, `data-inview`), no scroll listeners; reduced motion and `.perf-low`/`.is-low-end`/`.reduce-animations` disable it. See `electroshock-motion-rules` skill.
- **Verification mandatory:** update/add Vitest tests next to the code; `npm run verify` and `npm run build` before closing. For visual/scroll behavior, verify mobile 390 px in preview/Playwright (header positions, transforms, backgrounds, `elementFromPoint` corners, scroll/idle states). Document rule changes in `docs/mobile-parity.md` or `docs/mobile-appbar.md`.

## Decision Gates

| Need | Action |
| --- | --- |
| Header change on home/catalog/search | Update `useCollapseOnScroll` + `Header/index.jsx` + `mobileHeader.css`; keep gray `ChamferedBar`, neutral catalog backing, no compact during scroll; verify states 0/150/230/idle/up |
| Header change on product detail | Keep `compactOnly` fixed 76 px overlay + card `pt-[76px]`; hide while scrolling, show on idle; no white app bar with logo/search |
| Modal/overlay mobile | Solid scrim, `dvh` fallback, `overscroll-contain`, `touch-none`, shared component, reduced motion |
| Hero mobile | No `max-height` query; width-based sizing + reserved `vw` height; run `heroMobileLayout.test.js` |
| Catalog loading/detail layout | Check `.catalog-bg` mobile `#f6f6f6`; SectionHero count in top row; ProductInfoCard mobile rules |
| Animation/motion | Load `electroshock-motion-rules`; transform/opacity only; disable on low-end/reduced motion |

## Execution Steps

1. Read `docs/mobile-parity.md`, `docs/mobile-appbar.md` and the relevant skill/files.
2. Change shared logic/CSS/components with the existing helpers (`useCollapseOnScroll`, `useScrollActivity`, `ChamferedBar`, `CategoryButton`, `MobileHeader compactOnly`); do not duplicate behavior per page.
3. Add or update the regression test for the rule or CSS invariant.
4. Run `npm run lint`, `npm test` / `npm run verify` and `npm run build`.
5. Verify in Playwright preview at 390 px (and desktop 1280 px to ensure no regression); report observed measurements.
6. Update the matching doc when a rule changes.

## Output Contract

Return changed files, observed mobile behavior (measured scroll positions/states/colors), tests run with results, and any remaining limitation. Never claim a mobile fix without checking both engines' shared CSS path and the regression tests.

## References

- `../../docs/mobile-parity.md`
- `../../docs/mobile-appbar.md`
- `../../src/components/layout/Header/index.jsx`
- `../../src/components/layout/Header/MobileHeader/useCollapseOnScroll.js`
- `../../src/components/layout/Header/MobileHeader/mobileHeader.css`
- `../../src/components/layout/Header/shared/ChamferedBar.jsx`
- `../../src/pages/CondicionesVenta.jsx`
- `../../src/components/Catalog/ProductDetail/ProductInfoCard.jsx`
- `../../src/components/PriceChart.jsx`, `../../src/components/priceChart.css`
- Tests: `src/components/layout/Header/`, `src/components/Catalog/ProductDetail/__tests__/`, `src/components/Home/DesktopLanding/__tests__/heroMobileLayout.test.js`, `src/pages/__tests__/CondicionesVenta.test.jsx`, `src/components/ui/__tests__/SectionHero.test.jsx`, `src/components/__tests__/PriceChart.test.jsx`
