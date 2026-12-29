# Estilo 3D (motor `3d`)

Referencias: videos 5 (aviones), 6 (mosquitos), 7 (el tiempo) y 8 (GPS). Se activa con `"style": "3d"`.
Léelo junto con `styles/3d/USAGE.md` (la técnica: Three.js + HyperFrames), `styles/2.5d_cartoon/CAMERA.md` (la cámara como transición, vale igual en 3D) y `guias/00-adn-viral.md`.

## En qué se diferencia del 3D del motor original

| motor original (`videos/aviones`) | tus referencias |
|---|---|
| cielo celeste, pasto verde, luz de mediodía | **luz y contraste propios de la historia** (regla 7 del ADN): hora, clima y colores pensados para cada lugar, luz de borde, brillo emisivo, niebla |
| un mundo nuevo por escena (corte en cada escena) | **un set compartido** (`p3Stage` + `p3Shots`) y una cámara que viaja: 2 cortes en 60-100 s |
| objetos sueltos en el centro | **un "mundo-dato"**: globo terráqueo con ruta, cama de líneas con calor, carretera infinita con carteles, relojes flotando sobre la Tierra |
| título + tarjeta | subtítulo karaoke, etiquetas tipo holograma, barras comparativas, contador que sube |

## Ejemplo completo
`ejemplos/barco-3d/` ("¿Cómo flota un barco de acero?", 45 s), piel **holograma científico**: un solo set (el tanque de agua) con superficie de líneas cian que ondulan y fondo de rejilla; cada pieza en `world3d.ts` tiene `pose(...)` (barco con rayos X, se llena y se hunde; bola; caja que se pliega; balanza; columna; flechas de fuerza; burbujas); `visuals3d.ts` dibuja un solo fotograma continuo (`bcFrame`) con la cámara viajando por el tanque y bajando bajo el agua.

**Encuadre de objetos largos:** gíralos para verlos en tres cuartos (≈ 60° entre su eje y la mirada de la cámara); de punta se salen del cuadro por un lado.

## Las 4 "pieles" (elige una por video y escríbela en `plan.md`)

1. **Holograma científico** (video 6): fondo `#060b18 → #0b1a33`, rejilla en el suelo que se pierde en la niebla, objetos hechos de **líneas** (superficies como curvas de nivel con `THREE.Line`), materiales emisivos cian `#4fd8ff` y naranja `#ff9a3c` para el calor; partículas flotando; etiquetas en cajas de borde fino.
2. **Minimal blanco y negro** (video 7): fondo negro puro, todo en blanco/gris con brillo, relojes y figuras de contorno (`THREE.EdgesGeometry` + `LineBasicMaterial`), un único color de acento (azul `#4da3ff`) para lo que importa. Muy pocos objetos; la cámara flota lenta.
3. **Low-poly cálido** (video 8): el low-poly del motor (`library.ts`) con luz de atardecer/noche: cielo degradado morado-naranja, farolas encendidas (puntos de luz + halo), coche con luces rojas emisivas, carretera con línea de neón azul `#5ad1ff` que marca el camino; pantallas (GPS) como tarjetas HTML o planos con textura de lienzo (`p3Paint`).
4. **Planeta / mapa** (video 5): globo con textura de la Tierra (imagen de dominio público de la NASA "Blue Marble" en `videos/<tema>/assets/`, cargada con `THREE.TextureLoader` antes de dibujar), atmósfera (esfera un poco mayor, `BackSide`, azul transparente), estrellas, rutas como `p3Tube` dorado que se dibuja (`drawRange`) y pines con nombre.

## Cómo se construye con el motor

- **Siempre** `p3Stage(w, { finish: { vignette: 0.6, grain: 0.015, sat: 1.1 } })` y `p3Shots(...)`: un set para todo el video, la cámara con `st.look(pos, target, lente)` calculada de UNA función `cam(t)` (ver CAMERA.md).
- **Brillo (glow)**: el motor no trae bloom en 3D. Se finge con (a) `emissive` alto en el material y (b) un sprite de halo detrás: `new THREE.Sprite(new THREE.SpriteMaterial({ map: p3Paint(128,128, degradado radial), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }))`.
- **Líneas que se dibujan** (rutas, contornos, flechas): `geometry.setDrawRange(0, n * u)` con `u = p3Ramp(t, K('x'), K('x') + 0.8)`.
- **Números en el mundo** (×100, 12 m, 1.434 km): mejor con la capa pro (`num` o `callouts` con `x/y` de pantalla). Si tienen que pegarse a un objeto 3D que se mueve, proyecta su posición: `v.project(camera)` → `x = (v.x+1)/2*1080`, `y = (1-v.y)/2*1920`, y mueve un elemento HTML de `w.titles` en el bucle `(t) => {}`.
- **Héroe con textura, resto simple** (regla del motor): el objeto protagonista lleva `detail.ts` (`p3Shader`, `p3Fur`, `p3Blob`); el fondo, low-poly. El render con texturas tarda más.

## Ritmo de cámara (lo que hacen las referencias)
- Abre cerca del sujeto en movimiento (el avión despegando desde arriba, el coche desde atrás) y en 1-2 s la cámara ya está explicando.
- Para comparar: dos objetos lado a lado (dos relojes, dos tubos del experimento) y la cámara empuja lento.
- Para cambiar de escala: aleja hasta ver el planeta / el mapa entero, o métete dentro de algo (piel → moléculas, cama → mosquito).
- Final: vuelve al plano del principio (el coche en la carretera, la cama): cierra el círculo.

## La capa pro (encima de todo)
- `"look": { "hl": "select" }`; en la piel minimalista `"hl": "box"`.
- En 3D funciona muy bien un `num` grande que cuenta en el inserto del dato.
- `callouts` con `tone: "blue"` o `"white"` (estética de holograma) en vez del rojo.

## Errores típicos a evitar
- Objetos largos de perfil en vertical (no caben): tres cuartos.
- Escenas con fondo celeste plano "de catálogo": siempre degradado, niebla o estrellas.
- Más de 1 objeto con textura pesada por plano: render lentísimo.
- Imágenes de internet con derechos (mapas, logos): solo dominio público o hechas por código.

## Encuadre con aire arriba (que el texto no tape)
`st.look` pone el objetivo en el centro del cuadro, justo debajo de los subtítulos. Para bajar todo el contenido sin cambiar cada toma, después de `st.look(...)` aplica un desplazamiento de vista:

```ts
st.look(pos, target, fov, roll);
st.cam.setViewOffset(1080, 1920, 0, -230, 1080, 1920);   // el centro de interés baja ~230 px
```

Hazlo en tu función de cámara (`xxPlace`) para que valga en todo el video. Los primeros planos de cara: cámara a ≥ 2,3 m de la cabeza de un personaje de ~1,1 m; más cerca, la cabeza sube hasta el texto.

## El 9:16 es estrecho
En vertical se ve a lo ancho poco más de la mitad que a lo alto: con `fov` 42 a 8 m caben unos ±1,8 m a cada lado. Junta las piezas de cada set en unos 3,5 m de ancho y sube o aleja la cámara.

## El cuadro siempre lleno (cierre y latigazos)
Nunca se ve negro ni vacío en ninguna orilla. Pasa sobre todo cuando la cámara se aleja o sube en el cierre para que quepa la tarjeta del perfil.
- **Construye el lugar para su toma más abierta.** Pared, cielo y suelo siguen más allá del cuadro por arriba, por abajo y por los lados (al menos un 20 % de más). Si la toma del cierre mira más alto, la pared sube más o el set lleva techo o cielo.
- **El color de fondo de la escena es el del lugar** (la pared, el cielo), nunca negro ni casi negro, por si queda una rendija. Si cambia el lugar, cambia con él.
- **Si aun así no cabe,** no te alejes más: acomoda la tarjeta y a los personajes dentro del set.
- **Latigazos entre sets:** la cámara no cruza el hueco entre un set y otro. Hazlo en dos mitades: gira dentro del primero, salta en el punto más rápido y termina de girar ya dentro del segundo.
- **Compruébalo** con capturas del cierre completo y del cuadro justo antes, a la mitad y justo después de cada latigazo. Solo vale un fondo oscuro si es un lugar de la historia (la noche, el espacio).

## Escenarios en acción (ideas que funcionan)
- **Varios sets en el mismo mundo**, separados 30 m en X (el cuarto, el día, la casa del amigo): la cámara "salta" con un latigazo de 0,4-0,6 s y un poco de giro (`roll`), sin cruzar el hueco entre ellos (ver «El cuadro siempre lleno»).
- **Dioramas** para listas: una plataforma por elemento, en fila; cada uno aparece con rebote cuando se nombra y la cámara pasa al siguiente en 0,35 s.
- **Personaje que se acuesta/levanta**: rota todo el grupo del personaje en X (−90° = acostado boca arriba) desde la cadera y anima ese giro; una manta que se aplana al sentarse.
- **Ventana que cambia del día a la noche**: un plano con el cielo de día delante del de noche y su opacidad animada; un reloj de pared cuyas manecillas giran rápido marca el paso del tiempo.
- Luces locales (`PointLight`) para cada set: las direccionales afectan a todo el mundo.
