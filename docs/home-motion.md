# Movimiento del home

## Diseño

El home combina entradas breves, desplazamientos de palabras y cambios de producto. Las transiciones decorativas usan principalmente `transform` y `opacity`. El contenido permanece disponible si el navegador no ofrece `IntersectionObserver`. Con movimiento reducido se muestra el contenido sin desplazamientos y el elemento decorativo del hero de escritorio queda estático.

## Reutilización

`src/components/ui/MotionReveal.jsx` comparte un observador entre instancias. Usar `animation="slide-up"`, `slide-down`, `slide-left`, `slide-right`, `scale`, `slide-scale` o `fade-in`. `duration` y `delay` se expresan en segundos. `as` conserva la semántica del elemento. El revelado y `TextMotion when="view"` se disparan solo cuando el elemento entra completo al viewport (90% visible; si es más alto que el viewport, cubre el 90%); con `replay` la salida ocurre recién al desaparecer por completo. `disabled` pinta el bloque visible sin observar (usado en mobile para no ocultar secciones enteras).

```jsx
<MotionReveal as="h2" animation="slide-up" replay>Cómo funciona</MotionReveal>
```

Por defecto la entrada ocurre una vez. `replay` habilita la salida al abandonar el área observada y la entrada al regresar. El contenido enfocado se mantiene visible. Los estilos viven en `src/components/ui/motion.css`. La clase `motion-word` aplica una entrada corta a una palabra cuando se monta. Para cambios de producto se usa la clave del producto en su contenedor existente.

## Auditoría y decisiones

### Movimiento por sección

| Sección | Movimiento |
| --- | --- |
| Hero | ELECTRO entra verticalmente. SHOCK llega desde la izquierda con una rotación leve y un pequeño retraso. |
| Combo Entrega | Las tarjetas llegan desde lados opuestos. La imagen del configurador se acerca y la del punto de retiro se desliza. La salida se revierte al abandonar la pantalla. |
| Flashsale | La marca asciende al cambiar de producto. En móvil las imágenes se cruzan con escala y giro. En escritorio el producto entra desde abajo con giro. |
| Mayorista | El producto entra desde el lado correspondiente a la selección. La ficha asciende suavemente y las miniaturas vecinas aparecen por opacidad. |

Las animaciones de producto se reinician al cambiar la clave del producto. `--travel` indica la dirección en Mayorista. Los efectos de imagen de Combo usan `backwards` para dejar disponibles las interacciones de hover al terminar.

- El hero conserva su composición y navegación. El elemento decorativo de escritorio sigue los puntos del home mediante resortes y se detiene al llegar al destino. Ahora escribe únicamente `transform` durante la animación y ajusta el paso al tiempo real entre cuadros.
- Combo Entrega reutiliza entradas y salidas en sus tarjetas y título en desktop; en mobile la tarjeta no oculta la sección entera y anima solo chip, panel y CTA internos.
- Flashsale conserva su selector, contador y barra. El título entra una vez. La barra avanza por minutos restantes. No reserva banda inferior (`pb-24` eliminado) para que la sección siguiente quede pegada.
- Todo el flujo mobile es fluido: ninguna sección reserva una banda inferior vacía. `ComboEntregaSection` usa `pb-0` en mobile (sin `pb-4`) para que Armá tu PC toque Envíos y el fondo claro nunca asome entre secciones.
- Envíos mantiene el choque de brazos como dos capas separadas (`MotionReveal slide-right` / `slide-left`) con assets propios (`envios_brazo_izq.webp` y `envios_brazo_der.webp`, misma caja 1152x864, alfa separado por la línea de contacto): sin `clip-path` CSS, sin costura diagonal y con entrada al viewport completa.
- Mayorista conserva el diseño del escenario y anima el título y el nombre al montar cada producto; en mobile el escaparate no se oculta con `MotionReveal` y no deja padding inferior de 7rem.
- El home mobile precarga `MobileHomeBelowFold` en el boot y usa `Suspense fallback={null}` para no dejar un hueco de 60vh entre el hero y Ofertas.
- El ticker de ofertas y Mayorista permite pausar y reanudar el movimiento. La preferencia de movimiento reducido detiene el ticker. Fuera de pantalla también se pausa.
- La carga diferida del home se mantiene. Evitar animar dimensiones, filtros o sombras de forma continua y evitar `will-change` permanente. Los efectos existentes del resto del sitio requieren una auditoría independiente.

## Compatibilidad y verificación

Se usan transiciones CSS, `IntersectionObserver` y `requestAnimationFrame`, sin depender de animaciones ligadas a scroll experimentales. Ejecutar `npm run verify` y `npx vite build`. Para validar el rendimiento real, probar Safari en iPhone y Chrome en Android, incluyendo dispositivos de gama media, desplazamiento rápido, cambio de orientación y movimiento reducido. Revisar cuadros perdidos y repintados con las herramientas de rendimiento del navegador.

Referencias: [Web performance](https://web.dev/articles/animations-and-performance) y [MDN CSS performance](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS).
