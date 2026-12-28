# Paridad móvil: Android y Safari

## Regla

Todo lo que corre en mobile debe verse y comportarse igual en Chrome Android y en Safari iOS. No se acepta un arreglo o parche que solo mejore una plataforma a costa de degradar o cambiar la experiencia en la otra: si un motor necesita una mitigación, primero se elige una solución compatible con ambos.

## Criterios obligatorios

- **Overlays y modales:** el velo usa color sólido o `rgba` (por ejemplo `bg-[#050508]/95`). Nunca aplicar `backdrop-filter` / `backdrop-blur` sobre un elemento cuya opacidad o transform se anima: Chromium Android parpadea y pinta un destello blanco al componer la capa. Si se quiere blur decorativo, va en una capa estática separada, no en el contenedor animado.
- **Alturas de viewport:** no confiar solo en `vh` en pantallas móviles porque la barra de herramientas del navegador cambia el alto visible y provoca saltos. Usar `dvh` con fallback `vh`, por ejemplo `max-h-[92vh] supports-[height:100dvh]:max-h-[92dvh]`.
- **Scroll dentro del modal:** el área scrolleable interna lleva `overscroll-contain` y el velo `touch-none` para evitar scroll chaining, pull-to-refresh y movimientos del fondo.
- **Sin ramas de navegador para modales:** no agregar condiciones `isIOS` / user-agent para corregir overlays o transiciones. Si Chrome Android y Safari difieren, la solución se escribe con CSS estándar que ambos soportan.
- **Animación:** solo `transform` y `opacity` sobre capas acotadas; evitar blur de pantalla completa durante una transición.
- **Topbar móvil al scrollear:** mientras hay scroll activo la barra compacta **no se muestra**: si venís del header completo, permanece el completo hasta que el scroll cubre su altura y recién ahí se oculta con `transform` (~260 ms en el compositor); si venís de la compacta, la compacta se oculta. Al quedar quieto el scroll (~1.2 s) aparece una sola vez: compacta si se pasó el umbral, o completa si se volvió arriba. Esto evita la doble animación durante el scroll y ahorra trabajo. No se oculta ni muestra por micro-cambios de dirección; histéresis ~8 px y altura mínima de ocultado = altura del header para no dejar huecos. Aplica igual en Chrome Android y Safari iOS (`useCollapseOnScroll.js` y la variante `compactOnly` de la ficha, cubiertos por tests).
- **Alturas y media queries:** no cambiar el layout móvil con `@media (max-height: ...)`. Safari iOS evalúa esas media queries contra el viewport grande mientras `100svh`/`dvh` usan el chico (con la barra visible), así que el mismo dispositivo entra en una variante de layout y en otra distinta. Dimensionar por ancho o por contenedor y reservar la altura necesaria con unidades de ancho (`vw`) para que el bloque crezca sin superponerse.
- **Brazo del hero en mobile:** igual que en desktop el brazo va al frente (`z-[15]`) y se superpone a las palabras del título con la animación `hero-arm-enter`. El título apilado se estira como desktop (`letter-spacing: -0.055em`, `scaleY(1.22)` con `transform-origin: top`, 31vw/39vw) y el brazo se escala desde `MOBILE_ARM_TOP_OFFSET` (4 %) arriba del título hasta el pie del `.m-hero-stage` (tapa todo el alto, el humo llega a las cards). En mobile se oculta `HeroDesignTag` (`hero-info-row`/`hero-copy`, `hidden lg:grid`/`lg:flex`) y el tag rojo usa `unmask-tag--hero` (9 px en mobile, 13 px desde `lg`) inmediatamente debajo de SHOCK, por encima del brazo (`z-20`, `lg:z-10`). Para que funcione la jerarquía, en `MobileHomeExperience` el patrón va en `-z-10` y el contenedor de secciones sin `z-index` (el título queda en `z-[-1]` detrás del brazo y encima del patrón). En mobile el brazo no viaja entre secciones al scrollear: `readHeroHandoff` devuelve `null` y `readTarget` solo lo ancla al hero mientras está visible.
- **Fuente única:** el modal de condiciones de venta vive en `src/components/ui/ConditionsModal.jsx` y lo consumen el header mobile (campana de notificaciones) y el botón flotante. No duplicar la implementación en cada consumidor.

## Verificación

- Unitarias: `src/components/ui/__tests__/ConditionsModal.test.jsx` falla si el velo vuelve a incluir `backdrop-blur`/`backdrop-filter` o si se pierde el fallback `dvh`.
- Manual o Playwright en ambos motores: abrir y cerrar condiciones de venta desde la campana del header en mobile (Chrome Android y Safari iOS), con scroll largo dentro del panel, orientación vertical/horizontal y `prefers-reduced-motion: reduce`. No debe haber parpadeo, destello blanco ni salto de altura.
- Hero mobile (ElectroShock): verificar que el título `ELECTRO SHOCK` quede entre los badges y el tagline en viewports de 320–639 px de ancho, tanto en Chrome Android como en Safari iOS con la barra inferior visible. `src/components/Home/DesktopLanding/__tests__/heroMobileLayout.test.js` bloquea variantes por `max-height` y exige la altura mínima reservada.
- Ejecutar `npm run verify` y `npm run build` antes de cerrar el cambio.

## Origen

En Android, abrir condiciones de venta desde la campana hacía flicker y un destello blanco mientras en iOS se veía bien. La causa era `backdrop-blur-md` sobre el velo animado con Framer Motion (opacidad 0→1) y una altura basada solo en `vh`. Se reemplazó por un velo opaco sin blur, `dvh` con fallback y `overscroll-contain`.

En iOS, el título gigante `ELECTRO SHOCK` del hero se superponía al header, los badges y el tagline, mientras en Android quedaba bien. La causa era la variante compacta bajo `@media (max-width: 639px) and (max-height: 700px)`: Safari iOS no la activaba porque su media query de altura usa el viewport grande (844 px) mientras la sección se dimensionaba con `100svh` (≈664 px con la barra visible). Se eliminó la variante por altura y `.m-hero-art` ahora reserva `min-height: 104vw`, por lo que el título escalado (31vw/35vw con `scaleY(1.95)`) entra siempre entre badges y tagline sin depender del alto del viewport.
