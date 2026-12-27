# Animaciones de texto

## Auditoría y alcance

La app combina React, CSS y Framer Motion. El home ya anima el logotipo y las fichas de las secciones destacadas. El catálogo usa un observador compartido para revelar tarjetas. Las páginas comparten encabezados y el configurador cambia de categoría con frecuencia.

| Área | Oportunidad y decisión |
| --- | --- |
| Inicio, móvil y escritorio | Subrayado de pasos y sección mayorista. Entrada escalonada de títulos de ofertas y de las tarjetas de acceso. La ficha de producto mayorista usa `TextMotion` al cambiar de ítem. Se conserva la composición del logotipo. |
| Catálogo | Entrada breve del título de categoría mediante `SectionHero`. La búsqueda conserva el texto estático mientras se escribe (`animateTitle={false}`). Las tarjetas mantienen su comportamiento existente. |
| Ficha de producto | Entrada del título, del título de especificaciones (dos líneas con retraso de 70 ms), de los encabezados de pago y retiro y del título del histórico de precios al aparecer. Precios, descripción, filas de especificaciones y controles quedan estables. |
| Configurador | Entrada del título al cambiar la categoría, subrayado del encabezado del resumen y entrada del título del panel de vista previa. Las listas no animan cada nombre. |
| Retiros | Palabras escalonadas en los títulos principales (ambas líneas, escritorio y móvil) y en el título de la grilla, incluyendo la línea destacada. Las tarjetas de reglas conservan su animación Framer Motion existente para no duplicar capas. |
| Navegación, pie y estados | Subrayado de títulos del pie. Se conservan las respuestas existentes de controles y enlaces. No se retrasan mensajes de error, resultados ni acciones. |

## Patrón reutilizable

`TextMotion` ofrece `rise`, `mark` y `words`. `when="mount"` inicia al montar y `when="view"` inicia una sola vez al entrar en pantalla. `delay` se expresa en milisegundos y se limita a 180. Para repetir una entrada cuando cambia un dato, usar una clave estable que cambie con ese dato.

```jsx
<h2><TextMotion when="view" variant="mark">Retiro</TextMotion></h2>
<h2><TextMotion key={category}>{category}</TextMotion></h2>
<h2><TextMotion when="view" variant="words">Cómo funciona</TextMotion></h2>
```

Usar `words` para frases cortas y fijas. El texto accesible se conserva completo y las palabras decorativas se ocultan a lectores de pantalla. Evitar aplicarlo a campos, precios, temporizadores o listas grandes. El contenido es visible antes de la observación y si el JavaScript no se ejecuta o falta soporte de `IntersectionObserver`.

En la ficha de producto, `TextMotion` se limita a títulos y encabezados. El título del producto usa `rise` con `key={name}`; "Detalles Técnicos" anima cada línea con `rise` y 70 ms de retraso; los encabezados de pago y retiro usan `words`; el título del histórico usa `rise`. Precio, stock, descripción, filas de especificaciones y CTAs no se animan. Las demás reglas de uso de la ficha (galería, barra superior e histórico) están en [motion-plan.md](./motion-plan.md#reglas-de-uso-de-la-ficha-de-producto).

En navegadores modernos, antes de pintar, `when="view"` marca el elemento como pendiente (`data-text-pending="true"`) para evitar el parpadeo de aparecer completo y luego retraerse al animar. La animación arranca cuando el observador compartido lo intersecta o cuando el entorno no puede observar (sin `IntersectionObserver` o con `prefers-reduced-motion: reduce`). El observador se comparte entre instancias, se desconecta cuando no quedan pendientes y tolera la ausencia de `matchMedia`.

En cold start (`src/utils/firstPaint.js`), las instancias `when="mount"` y las visibles en el primer viewport con `when="view"` reciben `data-text-skip="true"`: el CSS anula su animación y pintan el estado final en el primer frame. Los revelados bajo el pliegue y las instancias montadas tras una navegación SPA sí animan.

El CSS desactiva la animación y restaura opacidad/transformación con movimiento reducido. Los efectos solo animan transformaciones y opacidad; el subrayado usa `scaleX` sobre un pseudo-elemento decorativo.

## Rendimiento y compatibilidad

Los efectos nuevos animan transformaciones y opacidad. El subrayado usa una transformación horizontal sobre un elemento decorativo. No se incorporan dependencias, temporizadores por cuadro ni capas permanentes con `will-change`. Las entradas son breves y no se repiten al desplazar la página. La animación no depende de APIs de scroll experimental. La composición final depende del navegador y del dispositivo.

El proyecto contiene otros efectos, incluidos fondos con desenfoque, transiciones de tarjetas, el elemento decorativo del home y animaciones de Framer Motion. Su coste acumulado requiere medición en dispositivos reales. Las pruebas automatizadas de este cambio verifican comportamiento y semántica, sin medir cuadros por segundo.

## Cobertura de pruebas

`TextMotion` y el observador compartido tienen pruebas unitarias para:

- retraso limitado y normalización de valores inválidos;
- semántica accesible de `words` y escalonado limitado;
- fallback de `words` con nodos;
- variante `mark` y token de color;
- estado pendiente de `when="view"` y entrada al intersectar;
- limpieza al desmontar antes de intersectar;
- instancia única compartida, desconexión y recreación;
- `prefers-reduced-motion`, falta de `IntersectionObserver` y falta de `matchMedia`;
- `SectionHero` con animación activa y desactivada.

El resto de las áreas está cubierto a nivel de integración por las pruebas existentes de componentes y páginas. No hay pruebas visuales ni medición de cuadros por segundo.

## Plan de validación y evolución

1. Ejecutar `npm run verify` y `npm run build`. Revisar títulos largos, cambios rápidos de categoría y navegación hacia atrás.
2. En Safari de iPhone y macOS y Chrome de Android y escritorio, verificar orientación, desplazamiento rápido, teclado, zoom y movimiento reducido. Comprobar que el texto sea legible y no se corte.
3. Grabar recorridos equivalentes antes y después con Web Inspector y Chrome DevTools. Comparar LCP, CLS, tareas largas, cuadros perdidos y repintados. Investigar regresiones antes de ampliar efectos. Como objetivo inicial, mantener CLS por debajo de 0,1 y LCP por debajo de 2,5 s en el percentil 75 cuando haya datos de campo.
4. Extender a otros títulos solo si la medición lo permite. Revisar por separado los fondos y animaciones continuas existentes, en especial en móviles de gama media. Mantener información crítica y controles disponibles de inmediato.

El plan de evolución hacia el sistema completo de movimiento está en [motion-plan.md](./motion-plan.md).

Referencias de rendimiento [web.dev](https://web.dev/articles/animations-and-performance) y [guía de animaciones CSS](https://web.dev/articles/animations-guide). Documentación de la biblioteca consultada vía Context7: Motion (`/motiondivision/motion`) y web.dev (`/llmstxt/web_dev_articles_llms_txt`).
