# App bar móvil en fichas de producto

## Qué hace la industria

Referencias consultadas:

- Material Design 3, [Top app bar](https://m3.material.io/components/app-bars/overview) y [guidelines](https://m3.material.io/components/app-bars/guidelines): la barra superior es compacta (small top app bar, 64 dp) con navegación y acciones; el color inicial coincide con el fondo de la pantalla y al scrollear gana una superficie contrastante con elevación.
- Android / Material 3, [App bars — scroll behavior](https://developer.android.com/develop/ui/compose/components/app-bars#scroll-behavior): `pinned` (fija y siempre disponible), `enterAlways` y `exitUntilCollapsed`. Las fichas de detalle usan una barra compacta; no una cabecera promocional gigante.
- MDN, [`env()` / safe-area-inset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env) y [WebKit: Designing Websites for iPhone X](https://webkit.org/blog/7929/designing-websites-for-iphone-x/): el chrome fijo/sticky respeta el área segura superior.
- Motion, [Scroll direction: hide header](https://motion.dev/examples/react-scroll-hide-header): ocultar/mostrar por dirección con histéresis y `transform`, nunca cambiando la altura de un elemento sticky durante el scroll.

## Problema en este proyecto

En mobile, la ficha de producto reutilizaba la cabecera expandida de la landing: logo, acciones, selector de categorías y tres badges promocionales sobre un `ChamferedBar` de ~216 px. Eso tapaba la ficha con un panel ajeno a su pantalla y, al colapsar u ocultarse, dejaba bandas del fondo porque la altura reservada no coincidía con lo visible.

## Decisión

En mobile, la ficha de producto muestra **fija (overlay)** la barra compacta: el botón `Explorar / Todas las categorías` (pill oscuro) centrado sobre el backdrop compacto gris recortado de 76 px. Es la vía siempre disponible para volver al catálogo sin ocupar media pantalla:

- Se elimina de la ficha la cabecera expandida (logo + búsqueda + notificaciones + badges). El **efecto de corte** (`ChamferedBar`) vuelve en mobile con el gris original del proyecto (`#e4e4e4` y líneas `#9e9e9e`), que es el color de header del proyecto. El recorte real por `clip-path` deja ver el fondo de la app en las esquinas, sin bandas extra. En la ficha se usa solo el backdrop compacto de 76 px; en home/catálogo, los backdrops expandido y compacto usan el mismo gris con recorte.
- No se crea otra barra con marca/acciones: se reutiliza `CategoryButton compact` dentro de `MobileHeader` con la variante `compactOnly`.
- La ficha queda **fija (overlay)** en mobile: el header es `position: fixed` de 76 px y el fondo/tarjeta de la ficha pinta detrás (la tarjeta empieza en y=0 con `pt-[76px]` en mobile), así el recorte de las esquinas inferiores revela la superficie blanca real de la ficha y no un gris casi idéntico. Sin hueco de layout cuando se oculta.
- **Regla de scroll en mobile:** mientras hay scroll activo el header desaparece (se oculta con `transform`) y al quedar quieto el scroll reaparece fijo arriba (1.2 s de inactividad). En catálogo/home la barra compacta no se muestra durante el scroll: el header completo permanece hasta que el contenido cubre su altura, se oculta, y al quedar quieto aparece directamente en su estado final (compacto si se scrolleó, completo si se volvió arriba). Aplica igual en Chrome Android y Safari iOS.
- En catálogo/búsqueda mobile, el fondo animado de la app (gradiente + blobs) ya no llega a la parte superior: el header expandido pinta una superficie neutra `#f6f6f6` y la página de catálogo usa la misma base en mobile. Así el recorte del header revela esa superficie neutra del proyecto y no el color del fondo animado.
- Sin `backdrop-filter` ni alturas animadas. Home y desktop conservan su fondo.
- Desktop no cambia: sigue usando `CatalogNav` (104 px, crema con `ChamferedBar`).

## Implementación

- `MobileHeader/index.jsx`: variante `compactOnly` que renderiza solo el `CategoryButton` compacto en flujo y clicable (`pointer-events-auto`).
- `MobileHeaderWrapper.jsx`: propaga `compactOnly` sin montar la cabecera expandida ni la búsqueda.
- `Header/index.jsx`: detecta rutas de ficha (`/producto/:id` y `/categoria/:slug/:sku`), no renderiza el backdrop expandido, monta el compacto gris con recorte y aplica `mobile-header-compact-only`; centra la píldora en 76 px. Fuera de scroll activo oculta por actividad (`useScrollActivity`) y reaparece al quedar quieto.
- `ProductDetail/index.jsx`: la tarjeta de la ficha arranca en y=0 con `pt-[76px]` en mobile para que el header fixed flote sobre su superficie blanca y el recorte sea real.
- `Header/index.jsx` + `mobileHeader.css`: en catálogo/búsqueda mobile el header expandido pinta `#f6f6f6` detrás del recorte; `src/styles/index.css` aplica la misma base a `.catalog-bg` en mobile.
- `ChamferedBar.jsx`: mantiene el gris original del proyecto por defecto (`#e4e4e4`, borde `#9e9e9e`) y acepta `surfaceClass`/`borderColor` por si se necesita otra variante.
- `mobileHeader.css`: el header de ficha no pinta fondo propio (lo hace el backdrop recortado).
- `ProductDetailPage.jsx`: sin padding superior en mobile, para que la ficha empiece justo debajo de la barra y no quede banda de fondo.
- `useCollapseOnScroll.js`: durante scroll activo mantiene el estado (completo si `y < headerRef.offsetHeight` para no dejar huecos; oculto si `y >= height`), sin activar compacta; a los 1.2 s de inactividad aparece con `collapsed = y > umbral`. Evita la doble animación y el toggle por dirección; la ficha usa `forceCollapsed` + `useScrollActivity`.
- Desktop y home/catálogo quedan iguales.

## Verificación

- Unitarias: `MobileHeader.test.jsx` (compactOnly muestra solo el botón de categorías), `HeaderCompactOnly.test.jsx` (ficha con backdrop compacto recortado gris y sin expandido; catálogo con ambos recortes; ficha oculta mientras scrollea y reaparece al quedar quieto) y `useCollapseOnScroll.test.jsx` (no muestra compacta durante scroll; oculta al cubrir la altura; aparece en estado final al quedar quieto; sin toggle por dirección).
- Mobile 390 px en ficha de producto: header `position: fixed` de 76 px con backdrop compacto gris recortado (`#e4e4e4` / `#9e9e9e`) y pill de categorías a ancho completo; tarjeta de ficha en y=0 con `pt-[76px]` (el recorte revela `#f9fafb`); scroll activo oculta el header y al quedar quieto (~1.2 s) reaparece; el pill abre el modal de categorías.
- Catálogo/búsqueda mobile: header expandido con backing `#f6f6f6`, `.catalog-bg` `#f6f6f6`; durante scroll no aparece la compacta; al quedar quieto aparece compacta; volviendo arriba aparece expandido.
- `npm run verify` y `npm run build`.
