# Plan de sistema de movimiento

## Objetivo

Evolucionar la app hacia un sistema de movimiento moderno, consistente y accesible que cubra todo el proyecto sin alterar identidad visual, jerarquía ni rendimiento percibido.

El objetivo no es animar cada elemento: es usar movimiento con intención para explicar cambios de estado, guiar la atención, dar continuidad espacial y dar feedback inmediato. La información crítica y los controles deben estar disponibles de inmediato.

## Principios de la industria

Base consultada vía Context7: documentación de Motion (`/motiondivision/motion`) y artículos de web.dev (`/llmstxt/web_dev_articles_llms_txt`).

1. **Solo compositor cuando sea posible.** Animar `transform` y `opacity`. Evitar `width`, `height`, `top`, `left`, `margin` y `background-position` porque fuerzan layout o paint. Las animaciones CSS, Web Animations y las de Motion pueden ejecutarse en el hilo del compositor cuando cumplen esta regla.
2. **Progressive enhancement.** El contenido y la navegación funcionan sin JavaScript de animación, sin `IntersectionObserver`, sin View Transitions y sin scroll-driven animations. Las APIs modernas se detectan antes de usar.
3. **Movimiento reducido siempre.** `prefers-reduced-motion: reduce` desactiva animaciones y transiciones decorativas; el estado final y la legibilidad quedan intactos.
4. **Sin bloqueo de interacción.** Las animaciones no retrasan clics, foco, errores, resultados de búsqueda ni lectura. Nada de precargar contenido invisible esperando una animación.
5. **Una sola fuente de verdad por efecto.** No duplicar animaciones sobre el mismo nodo (por ejemplo, clase CSS `motion-word` y `TextMotion` a la vez).
6. **Presupuesto explícito.** Duraciones breves, pocos elementos escalonados y sin bucles permanentes en elementos grandes. Presupuestos de calidad: LCP p75 ≤ 2,5 s, CLS < 0,1, INP p75 ≤ 200 ms, sin tareas largas atribuibles a animación, 60 fps percibidos en gama media.
7. **Flujos reversibles.** Toda animación debe poder desactivarse por preferencia, flag o `@supports` sin romper el layout.

## Arquitectura SOLID propuesta

### Capa 0 — Tokens

Centralizar en `src/components/ui/motion.css` (y un archivo de tokens si crece):

- duraciones: `--motion-fast: 120ms`, `--motion-base: 200ms`, `--motion-slow: 320ms`, `--motion-enter: 420ms`;
- curvas: estándar `cubic-bezier(.22,1,.36,1)`, salida suave, spring solo en Motion;
- escalonado: `--motion-stagger: 35ms`, máximo 6 niveles y delay total ≤ 180 ms para entradas de texto;
- z-index de transiciones y nombres de `view-transition-name` reservados.

### Capa 1 — Primitivas de movimiento

- `TextMotion` (`rise`, `mark`, `words`): títulos y frases cortas. Estado pendiente antes de pintar para evitar parpadeo. Texto accesible completo.
- `MotionReveal`: bloques, tarjetas y secciones existentes. Mantener su API `animation`, `delay`, `duration`, `replay`.
- Nuevas primitivas a incorporar solo si se reutilizan en 2+ lugares: `StaggerGroup`, `Pressable` (feedback de presión), `Presence` (entrada/salida de overlays), `ProgressBar` (progreso de scroll/timer).
- Regla: una primitiva resuelve un problema concreto; si un efecto se usa una vez, se implementa en el componente con tokens y clases, no se crea abstracción.

### Capa 2 — Observación compartida

- `textMotionObserver.js` como único contrato de intersección para entradas de texto y bloques; expone `observeViewportEntry` y `observeTextMotion` sin duplicar observadores.
- Entrada completa al viewport: un elemento se revela solo cuando entra completo (90% de su alto visible, o 90% del viewport cubierto si es más alto que el viewport). `replay` solo se oculta cuando el elemento salió por completo, nunca con visibilidad parcial. Thresholds en pasos de 2% en un único `IntersectionObserver`, limpieza por desmontaje y desconexión cuando la cola queda vacía.
- Prohibido crear observadores por tarjeta o por ítem.
- Los recortes decorativos no van sobre el elemento observado por `MotionReveal` (un recorte sobre el target achica su `intersectionRect` y puede impedir la entrada completa). Si dos partes se animan por separado, cada una va en su propio asset transparente con la misma caja (caso de los brazos de Envíos: `envios_brazo_izq.webp` y `envios_brazo_der.webp`, sin `clip-path`).
- En mobile (`<1024px`) no se oculta una sección entera con `MotionReveal`: los wrappers de Combo, Mayorista y Footer usan `disabled` y se revela solo el contenido interno (títulos, chips, paneles, CTA).

### Capa 3 — Motion (Framer Motion) para orquestación

Usar Motion donde aporta valor que CSS no cubre bien:

- gestos y arrastre (`drag`, `whileTap`, `whileHover` puntual);
- `AnimatePresence` para modales, drawers, menús y toasts con salida real;
- `layout` / `layoutId` para continuidad de elementos compartidos (galería, tabs, cambio de producto);
- springs para feedback de interacción, no para entradas de texto.

Preferir `LazyMotion` + `domAnimation` + componentes `m` en las nuevas áreas para reducir peso inicial. No introducir otra librería de animación.

### Capa 4 — View Transitions API (progressive enhancement)

- Navegación SPA (catálogo → ficha, configurador, retiros): envolver el cambio de ruta en `document.startViewTransition?.(update) || update()`.
- Usar `view-transition-name` solo en elementos estables y únicos (imagen principal del producto, título, hero).
- CSS de transición dentro de `@media (prefers-reduced-motion: no-preference)`.
- Sin dependencia de cross-document transitions; si el navegador no soporta la API, la navegación ocurre igual sin transición.
- Medir INP antes de extender a toda la navegación.

### Capa 5 — Scroll-driven animations (opcional, no crítica)

- Solo acentos decorativos detrás de `@supports (animation-timeline: view())` y `prefers-reduced-motion: no-preference`.
- Candidatos: barra de progreso de lectura, línea de sección, parallax leve de fondos ya existentes. Nunca contenido principal, precios ni CTAs.
- Sin listeners de scroll en JavaScript para animar; si se necesita un valor en JS, usar un solo observador compartido o Motion `useScroll` en un componente acotado.
- JavaScript de `requestAnimationFrame` solo para lógica imperativa inevitable (por ejemplo, el centerpiece actual), nunca para replicar lo que CSS puede hacer.

## Reglas de implementación por tipo de efecto

| Necesidad | Herramienta | Límite |
| --- | --- | --- |
| Entrada de título/texto | `TextMotion` | 380–420 ms; delay ≤ 180 ms; `words` solo frases cortas |
| Subrayado | `TextMotion variant="mark"` | `scaleX` sobre pseudo-elemento; 480 ms |
| Revelado de bloque/tarjeta | `MotionReveal` | Opacidad + translate; dispara con entrada completa al viewport; una vez; no repetir al scrollear; `replay` solo sale al salir por completo |
| Cambio de categoría/producto | `TextMotion key` + `AnimatePresence`/layout | Solo el título y el contenedor; listas estables |
| Hover/press | CSS `transform`/transición o `whileTap` | ≤ 120 ms; no mover layout |
| Modal/drawer/menú | Motion `AnimatePresence` | Sin bloquear foco; salida ≤ 200 ms; sin `backdrop-filter` en la capa animada ([paridad móvil](./mobile-parity.md)) |
| Navegación entre vistas | View Transitions con fallback | Sin transición si no hay soporte o hay reducción de movimiento |
| Progreso decorativo | CSS scroll-driven con `@supports` | Opcional, no informativo único |

## Cobertura por área y próximos pasos

| Área | Estado actual | Próximo nivel (prioridad) | Restricciones |
| --- | --- | --- | --- |
| Inicio | `TextMotion` en hero, ofertas, combo, mayorista; `MotionReveal` existente; logo y centerpiece propios | Continuidad de tabs de categoría y cambios de producto con layout/AnimatePresence; feedback de press en CTA; parallax scroll-driven solo en fondo decorativo | No tocar composición del logo; no animar precios/timers; mantener un solo CTA visible |
| Catálogo | Título `SectionHero` animado; búsqueda estática; tarjetas con observador existente | Transición de filtros/orden con `AnimatePresence` y layout suave; skeleton/result count con presencia; feedback de selección | No animar cada tarjeta al filtrar; no retrasar resultados; respetar scroll |
| Ficha de producto | Título, especificaciones, pago, retiro e histórico con `TextMotion`; galería con crossfade; barra superior única; frame estable; histórico disparado al 100% visible | View Transition desde la tarjeta del catálogo hacia imagen/título; acordeón de especificaciones con altura medida solo si se mide antes | Precio y stock siempre estables; no animar inputs ni descripciones largas |
| Configurador | Títulos de categoría y panel con `TextMotion`; sidebar estático | Cambio de categoría con `AnimatePresence`/layout en el panel; feedback al agregar/quitar slot; resumen con transición de precio numérico solo si no afecta lectura | No animar la lista completa de productos; compatibilidad y errores inmediatos |
| Retiros | Títulos completos con `TextMotion`; `MotionReveal` en grilla; reglas con Motion existente | Carousel móvil con indicador animado; apertura de tarjeta/regla con presencia; mapa/CTA con press | No duplicar animaciones en `ImportantRulesBentoGrid`; accesibilidad de carrusel |
| Header, footer y overlays | Subrayados de footer, estilos existentes | Presencia de menú móvil/buscador; transición de estado sticky del header; tooltip/chat con entrada/salida corta | No animar el header en cada scroll; evitar reflow; foco y teclado primero |
| Navegación global | Sin transiciones de ruta | View Transitions SPA con fallback directo y reducción de movimiento | Fallback obligatorio; no bloquear carga ni scroll restoration |

## Contrato de primera pintura (refresh / cold load)

- **Boot antes de render:** `src/boot/routeBoot.js` espera el chunk de la ruta inicial y sus datos críticos (categoría/producto, catálogo completo en `/buscar`, featured en home, rama de landing y, en mobile, también `MobileHomeBelowFold`) antes de montar React. `scripts/prerender.js` inyecta `modulepreload` del chunk de página y de esos módulos para que el boot resuelva en paralelo al entry.
- **Caché síncrona:** `catalogRepository`, `productLookup` y `featuredProducts` exponen lecturas `peek*`; las páginas/contextos inicializan su estado desde ellas en el primer render (ProductDetail, FilterResults, useFlashSaleProducts). Nada de skeleton → contenido en cold start: `Suspense` usa fallback neutro y `ProductDetailPage` no pinta `PageSkeleton`.
- **Movimiento en primera pintura:** `src/utils/firstPaint.js` mantiene la fase de boot hasta que el contenido real de la ruta pintó. `TextMotion` marca `data-text-skip` para instancias montadas o visibles en el primer viewport durante el boot (el CSS anula la entrada) y la imagen activa inicial de la galería usa `.pis-img.initial` (sin fade). Las animaciones de entrada quedan para revelados al scrollear y navegación SPA; no se desactivan `MotionReveal` bajo el pliegue ni `TextMotion when="view"` fuera de viewport.

## Firma de flujo de energía

- El efecto de corriente vive en `src/components/ui/EnergyLine.jsx` + `energyLine.css`: tres capas (`tail`/`body`/`head`) sobre cualquier `d` de SVG, `pathLength=1` y un loop continuo sin costuras; colores, anchos, duración, delay y pausa son props. `prefers-reduced-motion` y `.perf-low`/`.is-low-end` lo ocultan.
- `CircuitPattern` consume `EnergyLine` para sus trazas animadas (sin `<style>` inline por instancia). El patrón PCB queda solo como fondo del home/hero: no repetirlo en secciones, cards ni botones.
- `EnergyRule` compone un riel fino + una pasada de flujo que se energiza una sola vez al entrar en viewport (si está visible durante el boot queda estática, respetando el contrato de primera pintura).
- Aplicado como firma en encabezados de sección (Puntos de retiro 01–03, especificaciones/pago/retiro de la ficha, hero de catálogo, secciones del home) y cierre del footer. No se aplica a CTAs ni estados hover-only: el riel estático se ve roto cuando no está animado. Sin `filter: drop-shadow` en paths animados; máximo una firma por sección.

## Reglas de uso de la ficha de producto

- **Barra superior del card:** una sola `.pd-accent-bar` continua arriba del grid de dos columnas. No volver a poner barras por columna (`pis-accent-bar` / `pic-accent-bar`): cortan el flujo visual en el centro.
- **Galería:** todas las imágenes quedan montadas y apiladas dentro de `.pis-frame`; el cambio usa crossfade por `opacity` y `transform` (`active` + `loaded`), nunca remount por `key` ni `loading` que lleve la imagen a opacidad 0. La imagen activa lleva el `view-transition-name`; las inactivas `aria-hidden`.
- **Tamaño estable:** `.pis-frame` tiene `aspect-ratio: 1/1` en mobile y en desktop toma la altura de la columna de información (`flex: 1`, `min-height: 0`, imágenes absolutas). Distintos tamaños de imagen nunca deben cambiar la altura del card.
- **Histórico de precios:** la animación CSS arranca solo cuando el gráfico está 100% visible (`intersectionRatio >= 0.99`, thresholds `[0, 0.3, 1]`), con fallback cuando el elemento es más alto que el viewport (`boundingClientRect.height > rootBounds.height` y ratio `>= 0.3`). Una vez iniciada no se repite.
- **Timeline del histórico:** línea 4200 ms; área 1400 ms con 1400 ms de retraso; puntos 700 ms con 1800 ms de retraso y escalonado de 140 ms por punto (tope 12 pasos). Línea y puntos terminan juntos.
- **Textos de la ficha:** `TextMotion` solo en títulos y encabezados (`rise`/`words`); precio, stock, descripción, filas de especificaciones y CTAs no se animan. Detalle en [text-motion.md](./text-motion.md).
- **Apariciones:** `MotionReveal` se reutiliza en bloques bajo el pliegue (especificaciones, métodos de pago, retiros); evitar duplicar animaciones sobre el mismo nodo o en el card superior visible al cargar.
- **Accesibilidad y gama baja:** `prefers-reduced-motion` desactiva todos estos efectos; `.perf-low` y `.is-low-end` desactivan la animación del histórico. Solo se animan `transform` y `opacity`.

## Estado de implementación actual

- `TextMotion` endurecido (delay limitado, estado pendiente sin parpadeo, fallbacks, accesibilidad) y `MotionReveal` con estado pendiente antes de pintar, observador compartido, una sola pasada al entrar con entrada completa al viewport (90% visible o 90% del viewport cubierto si es más alto), salida `replay` solo al desaparecer por completo, `disabled` para desactivar el revelado de bloque y respeto a `prefers-reduced-motion`.
- Ficha de producto: barra superior única, galería con crossfade y frame de altura estable, animación del histórico más lenta y disparada al 100% de visibilidad, títulos de especificaciones e histórico con `TextMotion`.
- Revelados de desplazamiento aplicados en Catálogo (barra de herramientas y grilla), Ficha (especificaciones, métodos de pago y retiros), Configurador (grilla y panel de vista previa), Inicio (paneles de oferta), Retiros (grilla) y Pie.
- Acentos scroll-driven CSS (`animation-timeline: view()` detrás de `@supports`) en `motion.css` para brillos, marcas de agua y fondos decorativos; en Mayorista: parallax de la palabra gigante, glow, sombra de contacto y vecinos, escala/recorrido del producto y de la ficha, flotación ambiente del producto y microinteracciones en la lista de productos.
- Home mobile: Hero, HotSale y Mayorista ocupan su propio viewport bajo el header; en HotSale la marca gigante queda pegada al banner promo con mayor estiramiento vertical y parallax propio (marca, producto y título) mediante timeline nombrada. Las secciones apilan sin bandas vacías (HotSale sin `pb-24`, below-fold precargado y sin fallback con alto, Mayorista sin padding inferior de 7rem, ComboEntregaSection con `pb-0` en mobile —sin `pb-4`— para que Armá tu PC toque Envíos) y los wrappers de sección en `<1024px` no se ocultan con `MotionReveal`.
- Pendiente de fases siguientes: View Transitions globales, presencia con Motion en overlays y acentos scroll-driven adicionales medidos en dispositivos reales.

## Plan de ejecución

### Fase 0 — Endurecimiento (completada en este cambio)

- `TextMotion` con `propTypes`, estado pendiente antes de pintar y fallback robusto.
- Observador compartido con `matchMedia` seguro y pruebas de ciclo de vida.
- Cobertura completa de títulos de Retiros, panel de vista previa del configurador y ficha mayorista.
- Suite de pruebas ampliada y documentación actualizada.

### Fase 1 — Navegación y estado con View Transitions

- Crear helper `withViewTransition(update, { types })` con fallback y respeto a `prefers-reduced-motion`.
- Aplicarlo primero a catálogo → ficha de producto y cambio de categoría del configurador.
- Asignar `view-transition-name` solo a imagen/título estables.
- Pruebas: navegación sin soporte, con soporte, movimiento reducido y atrás/adelante.
- Métrica: INP p75 sin regresión; sin cambios de layout (CLS).

### Fase 2 — Presencia y continuidad en componentes

- Reemplazar transiciones ad-hoc de menús/modales por `AnimatePresence`/`m` con salida.
- Feedback de press en CTA y tarjetas con `whileTap`/CSS.
- Cambio de producto en home/ficha con `key` + `TextMotion` y layout estable.
- Pruebas: apertura/cierre por teclado, foco atrapado, escape, reducción de movimiento.

### Fase 3 — Acentos scroll-driven decorativos

- Evaluar barra de progreso y reveals de sección con CSS `animation-timeline` detrás de `@supports`.
- Activar por feature flag en una sola sección, medir frames y pintura en gama media.
- Si hay regresión o scroll jank, retirar sin afectar contenido.

### Fase 4 — Medición y consolidación

- Presupuesto de performance en CI (Lighthouse/Playwright trace) para home, catálogo, ficha, configurador y retiros.
- Revisión trimestral de efectos activos: cada animación debe tener propósito y métrica.
- Eliminar código muerto (`motion.css` legacy) cuando deje de usarse.

## Validación y calidad

- Unitarias: primitivas (`TextMotion`, `textMotionObserver`, `MotionReveal`) y helpers de transición.
- Integración: rutas críticas con providers reales; navegación con y sin View Transitions; teclado y foco.
- Visual: capturas en 360/390/768/1440 y pruebas de interacción en Playwright; revisión manual en Safari iPhone/macOS y Chrome Android. Todo cambio de mobile debe cumplir la [regla de paridad Android/Safari](./mobile-parity.md).
- Performance: LCP, CLS, INP, tareas largas, memoria; trazas antes/después; no declarar mejora sin datos.
- Accesibilidad: `prefers-reduced-motion`, nombres accesibles, `aria-hidden` en decorativos, contraste sin depender de opacidad de animación.
- Revisión de PR: checklist de animación (una capa por efecto, solo transform/opacity, fallback, reducción de movimiento, pruebas).

## Referencias consultadas

- Context7: Motion — `/motiondivision/motion` (v12, `AnimatePresence`, layout, viewport, performance, reduced motion).
- Context7: web.dev — `/llmstxt/web_dev_articles_llms_txt` (animaciones CSS y WAAPI en compositor, View Transitions como progressive enhancement, `prefers-reduced-motion`, scroll-driven animations con `@supports`).
- web.dev: `animations-and-performance`, `animations-guide`, `designing-view-transitions`, `prefers-reduced-motion`.
