---
name: electroshock-motion-rules
description: "Trigger: animaciones, TextMotion, MotionReveal, galería, PriceChart, reduced motion, rendimiento mobile. Aplica las reglas de movimiento de ElectroShock."
license: Apache-2.0
metadata:
  author: "electroshock"
  version: "1.0"
---

# ElectroShock Motion Rules

## Activation Contract

Load before adding or changing animations, reveals, text entrances, gallery transitions, PriceChart, view transitions, or any motion affecting mobile performance.

## Hard Rules

- Reuse existing primitives only: `TextMotion` (`rise`, `mark`, `words`; `when="mount"|"view"`; `delay` ms capped at 180) and `MotionReveal` (`animation`, `duration`/`delay` seconds, one-shot; `replay` only when needed; `disabled` to keep a block visible). No new animation library. Reveals trigger only on full viewport entry (`observeViewportEntry`: >=90% visible, or >=90% of the viewport covered when taller) and `replay` hides only after leaving completely; on mobile (<1024px) never hide a whole section behind `MotionReveal`.
- Animate only `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin`, `background-position`, or permanent `will-change`. No per-frame timers or scroll listeners.
- One source of truth per effect: never combine `TextMotion` with `motion-word` or stack `MotionReveal` on the same node. `MotionReveal` above the fold does not animate by design (it starts visible to avoid flicker).
- Respect `prefers-reduced-motion`; low-end tiers `.perf-low`/`.is-low-end` must disable or keep animations static. Content stays visible without JS or `IntersectionObserver`.
- First paint contract (cold load/refresh): never animate above-the-fold content from hidden/pending state on initial load. `src/utils/firstPaint.js` marks the boot phase until the real route content paints; `TextMotion` sets `data-text-skip` for mount/above-fold instances during boot (CSS disables entrance), the initial gallery image uses `.pis-img.initial` (no fade). Keep scroll reveals (`MotionReveal` below fold, `when="view"` below fold) and SPA navigation animations; do not gate those.
- No `backdrop-filter`/`backdrop-blur` on layers whose opacity or transform is animated (mobile parity).
- Mobile header scroll motion: hide with `transform` only (expanded `-110%`, compact `-84px`, 260 ms compositor transition), no height animation, no direction toggling, no compact bar during active scroll; reveal once when scroll is idle (~1.2 s). Product detail uses a fixed 76 px overlay with the card at `pt-[76px]`; see `electroshock-mobile-rules` skill.
- Never animate price, stock, description, specification rows, inputs, or CTAs in ProductDetail. TextMotion is for titles/headers only.
- ProductDetail fixed rules: one continuous `.pd-accent-bar` above the card grid (no per-column bars); gallery keeps all images mounted with `.pis-img` crossfade (`active` + `loaded`, no key remount), active image holds `view-transition-name`, inactive images `aria-hidden`; `.pis-frame` has `aspect-ratio: 1/1` on mobile and takes info-column height on desktop (`flex: 1`, absolute images) so image sizes never resize the card.
- Energy flow signature: reuse `src/components/ui/EnergyLine.jsx` (3 stroke layers + shared `energyLine.css`, `pathLength=1` dash loop, reduced-motion/perf-low hide) and `EnergyRule.jsx` (thin rail + one-shot flow when entering view). Never repeat the PCB `CircuitPattern` background in other sections or cards; `CircuitPattern` consumes `EnergyLine` for its traces. One signature rule per section header/footer; do not attach energy rails to CTAs or hover-only states (they look static/broken). No per-instance `<style>`, no `filter: drop-shadow` on animated paths. During boot/initial viewport, `EnergyRule` stays static (no animation).
- PriceChart starts only at 100% visibility (`intersectionRatio >= 0.99`, thresholds `[0, 0.3, 1]`; taller-than-viewport fallback: height > root height and ratio >= 0.3) and never replays. Timings: line 4200ms; area 1400ms delay 1400ms; points 700ms delay 1800ms + 140ms stagger capped at 12 steps. Reduced motion and low-end disable it.

## Decision Gates

| Effect | Use |
| --- | --- |
| Title/header entrance | `TextMotion` (`rise`, `words` for short fixed phrases) |
| Below-fold block entrance | `MotionReveal` (`fade-in`, `slide-up`, etc.) |
| Image swap in gallery | CSS crossfade with stacked images; never remount by `key` |
| SVG line draw | `pathLength=1` + `stroke-dashoffset`, paused until `data-inview` |
| Route/product image continuity | `src/utils/viewTransition.js` helpers with reduced-motion check |
| Modal/menu presence | Existing Framer Motion pattern; no duplicate layers |

## Execution Steps

1. Identify the node and whether it is above or below the fold.
2. Pick the primitive from the decision table; verify it already covers accessibility and fallback.
3. Check reduced motion and `.perf-low`/`.is-low-end` rules; keep only compositor properties.
4. Update or add the Vitest test that pins the behavior or CSS rule.
5. Run `npm run verify`; run `npm run build` if CSS/routes/chunks changed.

## Output Contract

Return changed files, which primitive was reused, performance/reduced-motion behavior, and observed test/lint results. If a new animation is proposed outside the existing primitives, state why and the budget impact before implementing.

## References

- `../../docs/motion-plan.md` — full motion rules and ProductDetail usage rules.
- `../../docs/text-motion.md` — TextMotion API and accessibility.
- `../../docs/home-motion.md` — MotionReveal and home patterns.
- `../../docs/mobile-parity.md` - mobile animation constraints.
- `../electroshock-mobile-rules/SKILL.md` - mobile header, scroll, modal and hero rules.
- `../../src/components/ui/TextMotion.jsx`, `MotionReveal.jsx`, `motion.css`, `textMotion.css`.
- `../../src/utils/firstPaint.js`, `../../src/boot/routeBoot.js` — first paint contract.
- `../../src/components/ui/EnergyLine.jsx`, `EnergyRule.jsx`, `energyLine.css`, `energyRule.css`, `../../src/components/Home/DesktopLanding/CircuitPattern.jsx` — energy flow signature.
- `../../src/components/PriceChart.jsx`, `../../src/components/priceChart.css`, `../../src/components/Catalog/ProductDetail/ProductImageSection.jsx`.
