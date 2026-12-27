---
name: electroshock-app-guide
description: "Trigger: ElectroShock app, rutas, catálogo, datos, build, tests, mobile, deploy. Explica arquitectura y reglas operativas del proyecto."
license: Apache-2.0
metadata:
  author: "electroshock"
  version: "1.0"
---

# ElectroShock App Guide

## Activation Contract

Load before changing routes, catalog data, shared state, build/deploy scripts, or anything that affects mobile behavior in this repository.

## Hard Rules

- Stack is React 18 + Vite 6 + React Router 6 + Tailwind + Vitest. Do not add dependencies or alternative state libraries without a concrete need.
- UI copy is es-AR Spanish; code identifiers and comments default to English unless the file already uses Spanish.
- Route data uses `loadCategoryProducts(category)` from `src/data/catalogRepository.js` (lazy per-category chunk). Use `src/data/index.js` only for components that need the full catalog (home, search index, PC builder compatibility).
- Product edits go in `src/data/categories/*.json`; validate with `npm run validate:catalog`. Featured IDs live in `src/data/flashSaleConfig.js` and `src/data/mayoristaConfig.js` and must exist in category data.
- Generated files (`public/data/featured-products.json`, `public/data/search-index.json`) come from `scripts/generate-home-data.js`; never hand-edit. `public/data/price-history.json` is tracked (`npm run save-prices`).
- Mobile changes must pass both Chrome Android and Safari iOS. Read `docs/mobile-parity.md`, `docs/mobile-appbar.md` and load `electroshock-mobile-rules` skill; no OS/user-agent branches for overlays, headers or transitions.
- First paint / refresh: `src/boot/routeBoot.js` preloads the initial route chunk + critical data before React renders. Data modules expose synchronous `peek*` reads (catalogRepository, productLookup, featuredProducts) used by initial state so pages render real content on the first commit. No skeleton/placeholder swap on cold load: route `Suspense` fallbacks are neutral, `ProductDetailPage`/Catalog initialize from cache, Home landing branches are preloaded. Prerender (`scripts/prerender.js`) adds `modulepreload` for page chunk + boot data/category/home modules.
- Verification gate: `npm run verify` (ESLint + Vitest). Run `npm run build` when touching build, SEO, data generation, or routes. CI runs lint, test and build.
- Never commit, push or deploy unless the user explicitly asks; `npm run deploy` is user-authorized only.

## Decision Gates

| Need | Action |
| --- | --- |
| New product or category item | Edit `src/data/categories/*.json` → `npm run validate:catalog` |
| Route needs catalog slice | `loadCategoryProducts()`; never import all category JSON directly |
| Need every product | `src/data/index.js` (`products`, `productById`, `productsByCategory`) |
| Initial route data / refresh flicker | Add boot task in `src/boot/routeBoot.js`, expose `peek*` sync cache, initialize page state from it, preload module in `scripts/prerender.js` |
| Mobile UI change | Check `mobile-parity.md` + `electroshock-mobile-rules` skill, add/adjust test, verify both engines |
| Motion/animation work | Load `electroshock-motion-rules` skill first |
| SEO/prerender change | Check `src/seo/*`, `scripts/prerender.js`, `scripts/verify-seo.js`, then `npm run build` |

## Execution Steps

1. Find the route in `src/App.jsx` and the page in `src/pages/`.
2. Trace data through `src/data/catalogRepository.js` or `src/data/index.js`.
3. Reuse existing components/hooks in `src/components` and `src/hooks`. Shared catalog UI lives in `src/components/Catalog/shared` (e.g. `StockBadge` for ProductCard and ProductDetail); never recreate its markup/CSS per page.
4. Make the focused change with its test in `__tests__/` next to the code.
5. Run `npm run verify` (and `npm run build` if relevant); report exact results.

## Output Contract

Return a short summary: files changed, behavior outcome, verification commands and observed results, and any unresolved limitation. Do not claim success without observed command output.

## References

- `../../AGENTS.md` — root agent guide and commands.
- `../../docs/mobile-parity.md` - Android/Safari parity rules.
- `../../docs/mobile-appbar.md` - mobile product-detail header behavior.
- `../electroshock-mobile-rules/SKILL.md` - mobile header/scroll/modal/hero rules.
- `../../docs/motion-plan.md` — motion and performance rules.
- `../../src/App.jsx`, `../../src/data/catalogRepository.js`, `../../src/data/productLookup.js`, `../../src/boot/routeBoot.js`, `../../src/seo/site.js`.
