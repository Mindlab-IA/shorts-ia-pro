# Estilo 2D (motor `flat2d`)

Referencias: videos 9 (dividendos) y 10 (coche al agua). Se activa con `"style": "flat2d"` en `scenes.json`.
Léelo junto con `styles/flat2d/USAGE.md` (la técnica del motor: SVG + GSAP) y `guias/00-adn-viral.md`.

## En qué se diferencia del 2D del motor original

| motor original (`videos/blue-sky`) | tus referencias |
|---|---|
| plano, sin degradados, sin contornos | **ilustración vectorial con volumen**: degradados suaves, sombras de un tono, brillos (glow) y contornos de neón |
| fondo de color liso | **escenario nocturno con profundidad**: cielo en degradado, luna/sol enorme con halo, capas a distintas distancias (parallax) |
| una composición por escena, corte en cada escena | **una sola cámara que viaja** por un mundo más grande que la pantalla (la calle de los dividendos avanza; el coche se hunde): 0 cortes |
| título fijo arriba + tarjeta | subtítulo karaoke + sellos y etiquetas de neón |

La regla técnica del motor sigue igual (todo en el timeline, sin `Math.random`, sin relojes, zona segura x 80–1000 / y 160–1600). Lo que cambia es la dirección de arte. **En este repo los degradados, los filtros de brillo (`feGaussianBlur`) y los contornos SÍ están permitidos**: son la firma del estilo.

## Paleta y luz
Son **ejemplos** de dos videos, no una lista para escoger: cada video inventa las suyas (regla 7 del ADN).


Dos familias (elige una por video y escríbela en `plan.md`):
- **Noche cálida** (video 9): cielo `#0e1030 → #3a2a5e → #f0a35a` (degradado vertical, horizonte naranja), luna `#ffe9a8` con halo, neón verde `#3cff9a` para el dinero/lo bueno, rojo `#ff4d6d` para lo malo, dorado `#ffc83d` para monedas. Suelo arena `#e8b36a` y asfalto `#2a2438`.
- **Noche fría / técnico** (video 10): fondo `#0a1a24 → #0f3540`, agua `#1d6f78` translúcida, contornos cian `#5ff3ff` con glow, interfaz en mono (letras espaciadas, mayúsculas), personas en ilustración semi-realista con sombras suaves.

Siempre: viñeta oscura en los bordes, partículas (estrellas, burbujas, chispas, monedas) con movimiento lento en bucle, y el sujeto con un brillo detrás.

## Piezas que hay que construir en `world.ts`

Prefijo de nombres: 2-3 letras del tema (todas las `world.ts` comparten un ámbito global).

```ts
// defs reutilizables: degradados, glow y viñeta (van en el 2º argumento de svg(body, defs))
const dvDefs = () => `
  <linearGradient id="dvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1030"/><stop offset=".62" stop-color="#3a2a5e"/><stop offset="1" stop-color="#f0a35a"/></linearGradient>
  <radialGradient id="dvVig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <filter id="dvGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
// el MUNDO es más grande que la pantalla: un grupo #cam que la cámara mueve
const dvWorld = () => `<rect width="1080" height="1920" fill="url(#dvSky)"/>
  <g id="cam"><g id="far">…montañas/edificios lejanos…</g><g id="mid">…la calle…</g><g id="near">…palmeras delante…</g></g>
  <rect width="1080" height="1920" fill="url(#dvVig)"/>`;
```

### La cámara continua (cero cortes)
Escribe la cámara como **una función del tiempo global** y haz que cada escena la aplique durante su tramo. Como todas las escenas leen la misma función, en el corte no hay salto: parece un solo plano.

```ts
const dvCam = (t: number) => ({ x: -t * 55, y: 0, s: 1 + 0.04 * Math.sin(t * 0.3) });   // la calle avanza sola
const dvRig = (tl: gsap.core.Timeline, s: Scene, $: (q: string) => string) => {
  const o = { t: s.t0 };
  tl.fromTo(o, { t: s.t0 }, { t: s.t1, duration: s.t1 - s.t0, ease: 'none', onUpdate: () => {
    const c = dvCam(o.t);
    gsap.set($('#cam'), { x: c.x, y: c.y, scale: c.s, svgOrigin: '540 960' });
    gsap.set($('#far'), { x: -c.x * 0.6 });          // parallax: lo lejano se mueve menos
  } }, s.t0);
};
```
Para un recorrido con paradas (ir del banco a la tienda 1, luego a la tienda 2), usa tramos: `x` interpolado entre posiciones con `p3`-style easing (`ease = u<.5 ? 4u³ : 1-(-2u+2)³/2`) en 0,8-1,2 s, y entre tramos un avance lento (nunca quieto).

### Personajes
Ilustración vectorial con volumen: cabeza grande, cuerpo de 3-4 cabezas, ojos con brillo, mejillas, sombra en degradado del mismo color. Cada personaje es una función `dvPersona(id, x, y, pose)` con sus **estados** (pose de brazos, boca, ojos) como grupos que se muestran u ocultan. Articulaciones visibles donde ayudan (hombro, codo, rodilla) y que doblen hacia el lado correcto.

### Edificios, tiendas y objetos
Fachadas con letrero luminoso (texto genérico o icono, **nunca un logotipo real**: en vez de una marca de hamburguesas, "una hamburguesería con una M de neón" diseñada por ti), ventanas con luz cálida, guirnaldas de bombillas (círculos con glow que parpadean en bucle).

## La capa pro (encima de todo)
En `scenes.json` (detalle en `guias/kit-visual.md`):
- `"look": { "hl": "pill" }` si el fondo es claro, `"select"` si es noche (lo normal).
- `callouts` y `chip` con `tone` de neón (`green`, `gold`, `red`) y `"glow": true` en los sellos.

## Errores típicos a evitar
- Escena "vacía" a la espera de la siguiente frase: siempre hay ambiente en bucle.
- Glow en todo: se pierde la jerarquía. Brilla solo el sujeto y el dato.
- Texto dentro del dibujo que repite el subtítulo: los letreros llevan iconos o 1-2 palabras.
- Monedas o partículas con `Math.random()`: usa posiciones con una semilla (`(i * 197) % 1080`).

## Encuadre con aire arriba (que el texto no tape)
Los subtítulos y las palabras grandes ocupan y ≈ 250-560 del lienzo 1080×1920. Coloca personajes, tarjetas y cifras por debajo de y ≈ 600 (o arriba de 1600 nada). Si una escena necesita un dato arriba, usa `big` o `num` en vez de dibujarlo debajo del subtítulo.

## El cuadro siempre lleno (cierre y cambios de toma)
Nunca se ve negro ni vacío en ninguna orilla. Pasa sobre todo cuando la cámara se aleja en el cierre para que quepa la tarjeta del perfil.
- **Dibuja el fondo para la toma más abierta.** Con la cámara a escala `s`, se ven 1080/`s` × 1920/`s` del dibujo: cada fondo mide eso, más un 20 % de margen y lo que se mueva por el paralaje.
- **El color de fondo de la escena es el del lugar,** nunca negro ni casi negro, por si queda una rendija.
- **Si aun así no cabe,** no te alejes más: acomoda la tarjeta y a los personajes dentro del dibujo.
- **Barridos y latigazos:** el fondo del lugar nuevo ya cubre el cuadro cuando el anterior sale; entre los dos no queda hueco. Con giro de cámara, deja más margen para las esquinas.
- **Compruébalo** con capturas del cierre completo y del cuadro justo antes, a la mitad y justo después de cada cambio. Solo vale un fondo oscuro si es un lugar de la historia (la noche, el espacio).

## Escenarios en acción
- Cambia de fondo/escenario cuando la frase cambia de lugar o de momento (día/noche, casa/oficina), con un barrido o un zoom de 0,3-0,6 s.
- Las listas, una por una en palabras grandes (`big`), cada elemento con su icono que entra con rebote.
- El primer segundo ya se mueve: algo cae, gira, entra o se despierta.
