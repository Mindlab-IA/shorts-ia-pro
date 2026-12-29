# Estilo 2.5D (motor `2.5d_cartoon`)

Referencias: videos 1 (GTA), 2 (mamá favorita), 3 (con novia) y 4 (fiebre). Se activa con `"style": "2.5d_cartoon"`.
Léelo junto con `styles/2.5d_cartoon/USAGE.md`, `styles/2.5d_cartoon/CAMERA.md` (la técnica del motor) y `guias/00-adn-viral.md`.

**2.5D = personajes y objetos DIBUJADOS (planos, como tarjetas que miran a cámara) dentro de un escenario 3D con luz, profundidad y cámara real.**

## En qué se diferencia del cartoon del motor original

| motor original (`videos/cartoon-demo`) | tus referencias |
|---|---|
| personajes "palito" (cabeza de frijol, brazos de alambre, contorno grueso) | **personajes ilustrados con volumen**: cabeza grande y redonda, ojos grandes con brillo, mejillas rosadas, ropa con degradado y sombra suave (video 2); o estilo cómic limpio con contorno fino (video 3) |
| calle europea pintada de día / atardecer | **interiores y escenarios de "teatro"**: sala con sofá y ventana nocturna, oficina, plató; focos cenitales que barren, polvo en el aire, chispas |
| un título por escena | subtítulo karaoke, **etiquetas que señalan a los personajes** ("David Jones · y sus compañeros"), calendarios, anillos de %, carta que se firma |
| la luz es "día" o "golden" | **luz con intención**: la paleta y la hora salen de la historia y cambian con cada lugar (regla 7 del ADN); foco sobre quien habla si es de noche, lluvia/nubes grises para lo triste |

## Ejemplo completo
`ejemplos/manana-25d/` ("¿Por qué siempre dejas todo para mañana?", 43 s): Leo, un personaje ilustrado propio (`mnPerson` en `world-cartoon.ts`: 6 expresiones, 5 gestos de brazos, sentado o de pie, paletas para otros personajes); el cuarto de noche con lámpara cálida; el cielo del motor apagado para la noche; un tinte rojo pegado a la lente para la alarma; y UNA cámara continua (`mnFrame`) que recorre las 10 escenas, con barridos rápidos al escenario y de vuelta.

**Luz de noche:** usa `st.light('day', …)` con paredes azul-violeta oscuras. `golden` multiplica el rojo y apaga el azul: todo el cuarto sale granate.

## La receta visual

1. **Ancla**: un grupo de personajes en un lugar fijo (la familia en el sofá, los 4 compañeros en la oficina, Paco en la calle). La cámara va y vuelve a ese ancla entre las explicaciones.
2. **Insertos de "objeto-dato"**: cuando la voz da un dato, la cámara se va a un objeto grande en el centro (carpeta "2025", pila de estudios, lupa sobre una foto, calendario que cambia de mes, anillo 19 % → 47 %, cartel "1997"), y luego vuelve al ancla. Fondo del inserto: pared/madera oscura con viñeta y bokeh.
3. **Reacciones**: cada personaje tiene estados de expresión (neutral, sonrisa, risa, sorpresa, triste) y gestos (brazos arriba, señalar, mano en el pecho). Cambian EXACTAMENTE en la palabra (`keys`).
4. **Efectos de emoción**: corona dorada sobre el favorito, nube gris con lluvia sobre el triste, chispas y corazones al alegrarse, foco de luz que baja sobre el elegido.
5. **Mapas y vistas desde arriba**: para lugares (ciudad, persecución), una maqueta vista desde arriba con coches de juguete; la cámara baja hasta la calle.

## Cómo se construye con el motor

### Personajes con tu dibujo (no los de palito)
El motor permite dibujar cualquier personaje con `who: { key, draw }` (lienzo de 600 × 1000, suelas en y = 975). El "lápiz" `p` tiene `p.g` (el `CanvasRenderingContext2D` completo) y `p.poly(puntos, color, 0)` / `p.ell(...)` con contorno `0` = sin contorno. Así se consigue el acabado brillante del video 2:

```ts
// world-cartoon.ts — prefijo del tema (mf = mamá favorita)
const mfKid = (o: { shirt: string; hair: string; expr: 'smile' | 'open' | 'sad'; arms: 'down' | 'up' | 'chest' }) => ({
  key: `mf-kid-${o.shirt}-${o.expr}-${o.arms}`,           // la clave CAMBIA con la pose (los dibujos se guardan por clave)
  draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g;
    const body = g.createLinearGradient(180, 520, 420, 900); body.addColorStop(0, o.shirt); body.addColorStop(1, '#00000055');
    // cuerpo, piernas, brazos con articulaciones (hombro, codo, muñeca) que doblan hacia el lado correcto...
    p.poly([[210, 520], [390, 520], [410, 800], [190, 800]], o.shirt, 0);
    g.fillStyle = body; g.fill();
    // cabeza grande (≈ 40 % de la altura), ojos con dos brillos, mejillas, pelo con mechones
    p.ell(300, 330, 150, 160, '#f2c29b', 0);
    // ...
  },
});
st.person({ id: 1, who: mfKid({ shirt: '#2fbf71', hair: '#2b211c', expr: t > K ? 'open' : 'smile', arms: 'down' }), at: [-0.8, 0, -3] });
```

Proporciones de referencia (video 2): cabeza ≈ 38 % de la altura, cuerpo en forma de pera, piernas cortas y rectas, pies redondos oscuros. Video 3: cabeza 30 %, contorno oscuro de 6-8 px (`p.poly(..., color)` con el contorno por defecto), colores planos con una sombra.

### Interiores
Con `CT.box(b, CT.mat('mf-pared', '#3b1f4a'), [x0,y0,z0], [x1,y1,z1])` levanta paredes, suelo y muebles (el sofá son 3-4 cajas). Las texturas pintadas (`CT.paint.planksHD()` para suelo de madera, `CT.paint.facadeHD` para fachadas) dan el acabado ilustrado. La ventana nocturna y los cuadros son `st.card` (dibujo plano libre). `CT.stage(w, { light: 'golden', fog: false })` y fondo oscuro.

### Focos y polvo
- Foco cenital: un cono de luz es una tarjeta (`st.card`, `flat: true`) dibujada con un degradado de blanco semitransparente a transparente; se mueve con `t`. Si hace falta más brillo, un `THREE.Mesh` con `MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })` añadido con `st.add`.
- Polvo/chispas: muchas tarjetas pequeñas (o `THREE.Points`) en posiciones con semilla, que flotan con `sin(t)`.
- `st.dof(12, ojos)` en primeros planos: el fondo se desenfoca como lente real.

### Cámara
Sigue `styles/2.5d_cartoon/CAMERA.md`: una sola función `cam(t)` para todo el video, viajes de 0,6-1,3 s, "todo plano respira". Para ir al inserto de un dato usa el **paso por delante** (algo cruza muy cerca de la lente y detrás ya está el objeto-dato) o un **zoom rápido** con sacudida de 7 fotogramas.

## La capa pro (encima de todo)
- `"look": { "hl": "select" }` (caja azul marino con borde azul: videos 1, 2, 4) o `"pill"` en escenarios de colores claros (video 3).
- `callouts` encima de los personajes con `tone: "red"` (nombre + subtítulo pequeño: "Sam Houser · hermano").
- `num` para porcentajes y cifras ("7 de cada 10", "20.000 personas").

## Errores típicos a evitar
- Personajes de perfil puro (son tarjetas: se ven como una línea). Frente o tres cuartos.
- Cámara alta mirando hacia abajo a los personajes: se aplastan. Lente a la altura del pecho.
- Personajes que se parecen a los de una serie o marca: diseña los tuyos (colores, peinado, ropa propios).
- Texto escrito en carteles: usa iconos; el texto lo pone la capa pro.

## Encuadre con aire arriba (que el texto no tape)
Los subtítulos y las palabras grandes ocupan y ≈ 250-560. Encuadra para que las cabezas queden por debajo de y ≈ 600: apunta la cámara un poco más arriba del sujeto (el sujeto baja en el cuadro) o aléjala en los primeros planos. Revisa capturas de la vista previa en varios tiempos, no solo el storyboard.

## El 9:16 es estrecho
En vertical la cámara ve a lo ancho poco más de la mitad de lo que ve a lo alto: con `fov` 40 a 8 m de distancia caben unos ±1,7 m a cada lado. Junta las piezas de un set (dos carriles, cuatro puertas, una cocina) en unos 3,5 m de ancho y aléjate o súbete, en vez de repartirlas como en un plano horizontal. Si una pieza no sale en la prueba del mundo, casi siempre es eso.

## El cuadro siempre lleno (cierre y latigazos)
Nunca se ve negro ni vacío en ninguna orilla. Pasa sobre todo cuando la cámara se aleja o sube en el cierre para que quepa la tarjeta del perfil.
- **Construye el lugar para su toma más abierta.** Pared, cielo y suelo siguen más allá del cuadro por arriba, por abajo y por los lados (al menos un 20 % de más). Si la toma del cierre mira más alto, la pared sube más o el set lleva techo o cielo.
- **El color de fondo de la escena es el del lugar** (la pared, el cielo), nunca negro ni casi negro, por si queda una rendija. Si cambia el lugar, cambia con él.
- **Si aun así no cabe,** no te alejes más: acomoda la tarjeta y a los personajes dentro del set.
- **Latigazos entre sets:** la cámara no cruza el hueco entre un set y otro. Hazlo en dos mitades: gira dentro del primero, salta en el punto más rápido y termina de girar ya dentro del segundo.
- **Compruébalo** con capturas del cierre completo y del cuadro justo antes, a la mitad y justo después de cada latigazo. Solo vale un fondo oscuro si es un lugar de la historia (la noche, el espacio).

## Escenarios en acción
- Más de un set: si la frase habla de otro lugar (el amigo, el trabajo, la calle), constrúyelo a unos metros del principal y viaja con un latigazo de cámara.
- Personajes haciendo algo: dormido que despierta (`asleep` → `shock` + saltito), señalar, enviar, abrazar algo; cambia cara y brazos en las palabras clave.
- El tiempo que pasa: reloj con manecillas que giran rápido, ventana que amanece, batería que se vacía.
