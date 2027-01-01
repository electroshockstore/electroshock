# ElectroShock · SSD de rendimiento y correcciones

## Objetivo y alcance

Reducir el costo de scroll, carga, navegación e interacción en Safari iOS y Chrome Android, manteniendo la identidad visual y la experiencia de escritorio. La revisión abarcó home, catálogo, búsqueda, ficha, configurador, puntos de retiro, header y elementos globales.

Se revisaron código, recursos locales y compilaciones de producción. Las causas de pintura y composición son hipótesis técnicas hasta contar con trazas de dispositivos. No se obtuvieron mediciones de FPS, memoria o latencia en teléfonos físicos. Los cambios se verifican con pruebas automatizadas y compilación, que no sustituyen esa medición.

## Línea base

La auditoría inicial encontró 186 productos, 14 categorías, 578 referencias de imágenes y 247.585 bytes de JSON de categorías sin comprimir. Había 182 variantes de tarjeta disponibles y faltaban cuatro. El tamaño agregado de imágenes referenciadas era de 26.933.072 bytes, contando referencias repetidas. No representa la descarga de una visita.

El verificador inicial informó 279,8 KB gzip de JavaScript y 45 KB de CSS para todos los archivos emitidos. El análisis de importaciones estáticas estimó 134,6 KiB gzip de JavaScript para la entrada y 148,5 KiB al agregar la rama móvil de home. Estas cifras excluyen imágenes, fuentes, datos, terceros y otras importaciones dinámicas.

## Hallazgos y trabajo realizado

### Scroll y composición móvil

| Hallazgo | Corrección aplicada |
| --- | --- |
| El brazo fijo del hero consultaba geometría durante el scroll y mantenía un resorte JavaScript. | [MobileHeroArtwork](../src/components/Home/DesktopLanding/MobileHeroArtwork.jsx) queda dentro del hero. Mide al montar y al cambiar el tamaño mediante `ResizeObserver`. Sale de pantalla con el contenido y conserva la entrada, el recorte y la superposición. El resorte de escritorio se mantiene. |
| El resorte de escritorio volvía a consultar todas las secciones durante el scroll. | [LandingCenterpiece](../src/components/Home/DesktopLanding/LandingCenterpiece.jsx) conserva las referencias y las actualiza cuando cambia el árbol de secciones. Agrupa lecturas en un frame pendiente. |
| Header y controles flotantes registraban actividad de scroll y temporizadores por separado. | [useScrollActivity](../src/hooks/useScrollActivity.js) comparte una suscripción por tiempo de espera. Notifica cambios de umbral y de reposo. Un temporizador comprueba el último evento sin reiniciarse en cada uno. |
| El header leía su altura durante el gesto. | [useCollapseOnScroll](../src/components/layout/Header/MobileHeader/useCollapseOnScroll.js) conserva la medida y la actualiza al cambiar el tamaño. Se cancela el frame pendiente al desmontar. Se mantienen el recorte gris, los 76 px de ficha y la reaparición tras 1,2 s de reposo. |
| Oferta y Mayorista combinaban desplazamientos de varias capas, sombras y flotación. | Se quitaron el parallax móvil de marca y producto de la oferta y la flotación continua del producto en Mayorista. Se conservan entradas breves y selección de productos. Algunas capas de Mayorista y el título de oferta mantienen movimiento CSS ligado a la vista. |
| El ticker definía estilos por instancia y podía seguir animándose fuera de pantalla. | [TickerBanner](../src/components/Home/FlashSale/TickerBanner.jsx) usa CSS compartido, pausa la animación al salir de vista (sin controles de pausa manual) y respeta el movimiento reducido. |
| Los trazos SVG del circuito móvil agregaban pintura decorativa. | Se dejan visibles las pistas estáticas y se oculta la línea energética del circuito móvil. Las reglas energéticas de secciones conservan su comportamiento. |
| Tarjetas y contenedores del catálogo tenían entradas superpuestas. | [ProductGrid](../src/components/Catalog/ProductGrid.jsx) conserva entradas individuales y elimina la entrada del grupo. [revealObserver](../src/utils/revealObserver.js) deja visibles las tarjetas presentes en el primer viewport. |
| Las primitivas no cubrían de forma uniforme los niveles de bajo rendimiento. | Se ampliaron las reglas de texto, revelado y efectos de home para `.perf-low`, `.is-low-end` y `.reduce-animations`. El contenido sigue visible. |
| El carrusel de retiro medía el ancho durante el scroll horizontal. | [PickupPointsGrid](../src/components/PuntosRetiro/PickupPointsGrid.jsx) mide la tarjeta y el espacio al cambiar el tamaño. El evento de scroll es pasivo y solo cambia el índice cuando corresponde. |
| El viewport visual podía provocar escrituras repetidas en el botón flotante. | [useVisualViewport](../src/hooks/useVisualViewport.js) agrupa eventos en un frame y cancela trabajo pendiente al desmontar. Se conserva el ajuste existente del viewport visual. |

### Carga, imágenes y navegación

| Hallazgo | Corrección aplicada |
| --- | --- |
| El índice oculto del hero cargaba todo el catálogo. | [ShowcaseHero](../src/components/Home/DesktopLanding/ShowcaseHero.jsx) monta el índice solo en escritorio y lee un resumen pequeño generado por [generate-home-data](../scripts/generate-home-data.js). El resumen se regenera en desarrollo y compilación. |
| El HTML precargaba ambas ramas de home. | [prerender](../scripts/prerender.js) precarga el hero compartido. El arranque selecciona la rama activa según el ancho. Se conserva la resolución previa al primer render. |
| La ficha pedía todas las imágenes principales de inmediato. | [ProductImageSection](../src/components/Catalog/ProductDetail/ProductImageSection.jsx) solicita cada imagen principal al seleccionarla y conserva la anterior mientras carga la siguiente. Las miniaturas mantienen carga diferida. |
| Cuatro tarjetas podían provocar un intento fallido antes del original. | Se generaron las cuatro variantes `_card.webp` faltantes con el perfil existente de 640 px y calidad 80, con 71.196 bytes agregados. Los originales se conservaron. |
| Mayorista y ofertas podían solicitar el mismo JSON con claves de caché distintas. | [useMayoristaProducts](../src/hooks/useMayoristaProducts.js) reutiliza el cargador de productos destacados. |
| El menú móvil y los modales de condiciones cargaban el motor de animación desde la entrada global. | El intercambio del buscador usa una transición CSS de opacidad y transformación. [CondicionesVenta](../src/pages/CondicionesVenta.jsx) se carga por ruta con `lazyWithRetry` y precarga de boot, y reutiliza las secciones ya existentes de Puntos de Retiro y Envíos. El motor sigue disponible para las vistas que lo necesitan. |
| Una fuente técnica secundaria se precargaba en todas las rutas. | Orbitron queda bajo demanda mediante CSS. Se conservaron las precargas del cuerpo y de titulares. |
| Actualizar metadatos podía desplazar el listado al inicio. | [useSEO](../src/hooks/useSEO.js) separa el scroll al inicio del efecto de metadatos y lo vincula al cambio de ruta. |
| Una importación fallida podía quedar guardada como promesa rechazada. | [catalogRepository](../src/data/catalogRepository.js) elimina la entrada pendiente al fallar para permitir otro intento. |
| Había estilos históricos de una composición móvil retirada. | Se quitaron reglas sin consumidores del hero anterior. El CSS global permanece compartido. |

### Cálculo y actividad en reposo

| Hallazgo | Corrección aplicada |
| --- | --- |
| La búsqueda normalizaba campos repetidamente. | [productFilter](../src/utils/productFilter.js) guarda el texto normalizado por objeto, invalida al cambiar sus campos y tokeniza una vez por consulta de filtrado. |
| El configurador recalculaba compatibilidad al cambiar la vista previa. | [ManualMode](../src/components/PCBuilder/ManualMode/index.jsx) memoriza el cálculo según sus dependencias. |
| El reloj de oferta actualizaba toda la sección cada segundo y seguía activo al vencer. | [SaleCountdown](../src/components/Home/FlashSale/SaleCountdown.jsx) aísla el estado del reloj. [useCountdown](../src/hooks/useCountdown.js) detiene el intervalo al vencer o al ocultarse la pestaña y recalcula al volver. |
| El temporizador secundario del aviso de contacto podía sobrevivir al desmontaje. | [FloatingChatButton](../src/components/ui/FloatingChatButton/index.jsx) limpia ambos temporizadores. |

## Decisiones visuales

Se conservaron las transiciones breves de interacción, el título, las superficies y el recorte del header, la identidad tipográfica y las animaciones de escritorio. En móvil se redujo el trabajo continuo de capas decorativas. No se agregaron ramas por sistema operativo para overlays o transiciones. Las reglas de movimiento reducido permanecen disponibles.

### Cierre de huecos de la auditoría

La revisión posterior del informe detectó trabajo residual que no cambiaba la identidad visual. Se resolvió sin alterar el aspecto por defecto:

| Hueco | Corrección |
| --- | --- |
| La grilla del configurador descargaba todas las imágenes de la categoría. | [CompactProductCard](../src/components/PCBuilder/CompactProductCard.jsx) y el resto del configurador, las miniaturas de oferta y el bento de retiro usan `loading="lazy"` y `decoding="async"`. Los originales y tamaños no cambiaron. |
| El header y el botón de volver mantenían listeners de scroll propios. | [useScrollActivity](../src/hooks/useScrollActivity.js) expone además `useScrollThreshold`, posición compartida en el mismo listener. [useScrollEffect](../src/hooks/useScrollEffect.js) y [ScrollButton](../src/components/ui/ScrollButton.jsx) la consumen sin suscripciones duplicadas. |
| El sidebar del configurador y el carrusel del modal de retiro leían geometría por cada evento de scroll. | [SlotList](../src/components/PCBuilder/ManualMode/Sidebar/SlotList.jsx) escucha pasivo y agrupa en un frame; [PickupPointModal](../src/components/ui/PickupPointModal.jsx) cachea el offset de las tarjetas y recalcula en `ResizeObserver`. |
| El carrusel de categorías hacía trabajo por evento y mantenía un bloqueo de scroll solo para iOS. | [CategoryFilter](../src/components/Catalog/CategoryFilter.jsx) agrupa en un frame y elimina el bloqueo duplicado; [CategoryModal](../src/components/Catalog/CategoryFilter/CategoryModal.jsx) ya bloquea el scroll igual en ambos motores. |
| El aviso de copiado del botón compartir dejaba un temporizador sin limpiar. | [ShareButton](../src/components/ui/ShareButton.jsx) cancela el temporizador al desmontar. |
| Bucles decorativos infinitos seguían activos en gama baja. | [index.css](../src/styles/index.css) detiene los bucles de controles flotantes, borde del filtro, badge, estilo de oferta y puntos de retiro bajo `.perf-low`, `.is-low-end` y `.reduce-animations`, y libera el `will-change` del borde animado. Los dispositivos de gama alta y el escritorio conservan todas las animaciones. |

`PromoCarousel` no tiene consumidores actuales; igualmente pausa su intervalo con la pestaña oculta y con movimiento reducido. La rama por user-agent de `useVisualViewport` se conserva como deuda previa a validar en teléfonos reales.

## Verificación automatizada

- `npm run verify` terminó correctamente con ESLint y 275 pruebas aprobadas en 61 archivos. Se ampliaron las pruebas de suscripciones de scroll, botón de volver, sidebar del configurador, galería, contador, búsqueda, precarga, hero móvil, header del hero y reglas de gama baja.
- `npm run build` valida catálogo, compila, genera prerender, sitemap, feed y 404, verifica SEO y comprueba el presupuesto de bundles.
- La compilación final terminó correctamente e informó 282 KB gzip de JavaScript y 44,9 KB de CSS, dentro de los presupuestos de 320 y 45 KB. Son totales redondeados del verificador. El cambio de JavaScript incluye la separación del modal.
- Se generaron 204 páginas HTML y se verificaron 202 indexables. El catálogo mantiene 186 productos.

## Riesgos y mediciones pendientes

La paridad visual y la mejora de cuadros requieren Safari iOS y Chrome Android reales. El diseño del hero y los cambios del header merecen especial atención al rotar el teléfono y al mostrar u ocultar las barras del navegador.

Quedan oportunidades que necesitan perfiles antes de justificar cambios mayores.

- Medir memoria y costo de listas largas antes de introducir paginación o virtualización. Preservar foco y posición al volver de una ficha.
- Evaluar separar datos de compatibilidad del repositorio general y usar el índice de búsqueda compacto. Medir también el costo de cargar el histórico de precios completo.
- Revisar la división adicional del CSS global y los módulos de animación. El presupuesto CSS sigue cerca del límite.
- Medir pintura de sombras, SVG y capas de Mayorista, transiciones de vista, mapas y animaciones de puntos de retiro. Conservar las que resulten fluidas.
- Verificar compresión, caché y solicitudes repetidas en producción. No se midieron encabezados del hosting ni métricas de usuarios reales en esta revisión.
- Revisar la carga de fuentes por ruta y las prioridades de imágenes con una traza de red. Las cifras de disco no equivalen al tráfico de una sesión.

## Protocolo de aceptación en dispositivos

1. Servir la compilación de producción y registrar versión, teléfono, navegador, frecuencia de pantalla, orientación y estado térmico. Usar al menos un Android de gama media y un iPhone de generación anterior.
2. Capturar tres recorridos comparables por navegador con caché fría y caliente. Probar home con y sin oferta, Mayorista, catálogo y filtros, búsqueda, ficha con varias fotos y gráfico, configurador y carrusel de retiro.
3. Hacer scroll lento, rápido, inversión de dirección y pausa de 1,2 s. Verificar header, posición, modales, foco, navegación de galería y retorno al listado. Repetir con movimiento reducido.
4. Comparar mediana y percentil 95 del intervalo entre cuadros, cuadros perdidos, tareas largas, scripting, layout, pintura, composición y memoria. Inspeccionar solicitudes y capas con Safari Web Inspector y Chrome DevTools remoto.
5. Como meta inicial a 60 Hz, buscar p95 de hasta 20 ms y menos del 5 % de cuadros perdidos. Evaluar pantallas de 120 Hz por separado. Investigar tareas de más de 50 ms durante el scroll estable.
6. Confirmar ausencia de parpadeos, contenido tapado y saltos de layout. Comparar capturas de 320–639 px, tablet y escritorio. Conservar las trazas antes y después para atribuir mejoras.
