# ElectroShock — Agent Guide

ElectroShock is an es-AR product catalog and PC builder for a computer store in Florencio Varela, Argentina. React 18 + Vite 6 SPA with React Router 6, Tailwind, Framer Motion and Vitest. Production site: `electroshock.com.ar` (GitHub Pages).

## Commands

- `npm run dev` — Vite dev server on port 3000 (`predev` generates public/data).
- `npm run verify` — ESLint + Vitest. Required quality gate before closing work.
- `npm test` — Vitest run.
- `npm run build` — validate catalog, Vite build, prerender, sitemap, merchant feed, 404, SEO verify, bundle-size check.
- `npm run validate:catalog` — validates category JSON files.
- `npm run save-prices` — updates `public/data/price-history.json`.
- `npm run deploy` — verify + build + gh-pages deploy. Only run when the user explicitly asks.

## Project Skills

Load the matching skill before working:

| Task | Skill |
| --- | --- |
| App overview, routes, data, catalog, build, tests, mobile conventions | `skills/electroshock-app-guide/SKILL.md` |
| Animations, TextMotion/MotionReveal, ProductDetail gallery/PriceChart, motion performance | `skills/electroshock-motion-rules/SKILL.md` |
| Mobile parity Android/Safari, header/topbar scroll, modals, hero mobile, ProductDetail mobile | `skills/electroshock-mobile-rules/SKILL.md` |

## Architecture Map

- Routes (`src/App.jsx`): `/`, `/categoria/:categorySlug`, `/buscar`, `/categoria/:categorySlug/:productSku`, `/producto/:id`, `/armatupc`, `/puntos-de-retiro`.
- Data: `src/data/categories/*.json` per category. Routes load them lazily through `src/data/catalogRepository.js` (`import.meta.glob`). `src/data/index.js` builds the full in-memory index for features that need all products.
- UI: `src/components/{Catalog,Home,PCBuilder,PuntosRetiro,ui,layout}`; global styles in `src/styles/index.css`; SEO/render in `src/seo` and `scripts/prerender.js`.
- State: `src/context/{FilterContext,PCBuilderContext,ScrollContext}`; hooks in `src/hooks`; utilities in `src/utils`.
- Docs: `docs/motion-plan.md`, `docs/text-motion.md`, `docs/home-motion.md`, `docs/mobile-parity.md`, `docs/mobile-appbar.md`.

## Non-negotiable Rules

- UI copy and user-facing messages in es-AR Spanish. Code identifiers/comments in English unless the file already uses Spanish.
- Mobile changes must work the same in Chrome Android and Safari iOS; read `docs/mobile-parity.md` first and load `skills/electroshock-mobile-rules/SKILL.md`. No OS/user-agent branches for overlays or transitions.
- Mobile home flow must be fluid (sin bandas ni huecos): sections stack flush with zero vertical gaps and the light page background never shows between them. Never add bottom padding/tail bands (`pb-4`, `pb-24`, extra bottom margins) to mobile section wrappers; full-bleed cards must touch the next section. `ComboEntregaSection` mobile stays `pb-0` (guarded by `src/components/Home/__tests__/mobileSectionFlow*.test.*`). See `docs/mobile-parity.md`.
- Mobile header rules live in `docs/mobile-appbar.md` and `electroshock-mobile-rules`: keep the project gray `ChamferedBar` (`#e4e4e4`/`#9e9e9e`) with its real `clip-path` cut; catalog mobile uses `#f6f6f6` backing; product detail uses the fixed 76 px compact category pill with the card at `pt-[76px]`; while scrolling the compact bar never shows, and the header appears once at scroll idle (~1.2 s).
- Reuse existing animation primitives (`TextMotion`, `MotionReveal`) and follow the motion skill. Only `transform`/`opacity`; respect `prefers-reduced-motion` and `.perf-low`/`.is-low-end`.
- First paint contract (cold load / refresh): route-critical chunk + data are resolved by `src/boot/routeBoot.js` before the first React render; pages initialize synchronously from `peek*` repository caches; no skeleton/placeholder swap on initial load (`Suspense` fallback is neutral). Above-the-fold `TextMotion` and the initial gallery image paint final state via `src/utils/firstPaint.js` (`data-text-skip`, `.pis-img.initial`); entrance motion is for scroll reveals and SPA navigation. Prerender injects `modulepreload` for route page chunk, boot data chunks and home landing branches.
- Catalog edits go in `src/data/categories/*.json`, then run `npm run validate:catalog`. IDs referenced by `flashSaleConfig`/`mayoristaConfig` must exist (`predev`/`prebuild` fails otherwise).
- Prices are ARS and formatted with existing helpers (`formatPriceNumber`). Never invent price-history entries.
- Reuse shared UI: `StockBadge` lives in `src/components/Catalog/shared/StockBadge.jsx` and is used by ProductCard and ProductDetail (`expanded` prop for the large detail variant). Never duplicate its markup/CSS in a page.
- Energy flow: use `src/components/ui/EnergyLine.jsx` (shared CSS, `pathLength=1`, 3 stroke layers, reduced-motion/perf-low hide) and `EnergyRule.jsx` (one-shot flow on viewport entry) for the traveling pulse in section headers/footer. Do not repeat the PCB `CircuitPattern` background outside home/hero and never attach energy rails to CTAs or hover-only states. `CircuitPattern` already consumes `EnergyLine`.
- Add or update Vitest tests for behavior changes. Run `npm run verify`; CI also runs `npm run build`.
- `public/data/featured-products.json` and `public/data/search-index.json` are generated and gitignored; never edit them manually.
- Never commit, push or deploy unless the user explicitly asks.
