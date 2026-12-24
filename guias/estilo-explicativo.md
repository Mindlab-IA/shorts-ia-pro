# Modo explicativo (videos que enseñan algo)

Para videos que **explican o enseñan**: tutoriales, pasos ("cómo hacer X en 7 pasos"), cómo funciona algo, consejos prácticos. Se combina con cualquier formato (2D, 2.5D o 3D): el formato pone el personaje y el movimiento; el modo explicativo cambia el fondo, los textos y añade interfaces.

Si el video cuenta una **historia** (personajes, emoción, drama), no uses este modo: usa el estilo normal del formato, con color libre (regla 7 del ADN).

## Cómo se ve

- **Fondo claro y neutro**: papel, crema o gris muy claro (#ece8e1, #f1eee9), con una trama suave de puntitos o un degradado leve. Nada de cielos ni cuartos oscuros detrás de la explicación.
- **Un presentador** que señala, en una esquina de abajo (casi siempre abajo a la derecha, cortado por el borde). Cambia de cara y de brazo en cada paso (señala arriba, levanta el dedo, se sorprende) y casi no se mueve de su sitio: es el ancla.
- **Texto alineado a la izquierda**, letra oscura. Arriba, una línea pequeña tipo código (`// paso 2 · la carpeta`) y debajo el subtítulo karaoke; la palabra clave va en cursiva con serifa y en rojo.
- **Título de paso grande** (letra condensada muy gruesa, negro + palabra clave en rojo) con su **número en una cajita negra** a la derecha: "CREA UNA **CARPETA** [2]".
- **Interfaces dibujadas** en el centro: ventanas de app, menús de clic derecho, un cursor que hace clic, campos de texto que se escriben solos, barras de progreso, listas con casillas que se marcan, celulares con el resultado, tarjetas tipo "clic derecho → Nueva carpeta". Son **originales** (no copies la interfaz de una marca real tal cual; dibuja una genérica).
- **Sellos** en rojo, inclinados como un tampón ("AUTOMÁTICO", "ABURRIDO", "¿CÓMO?") y contadores ("0 → 7 PALABRAS").
- **Un mapa del camino** al inicio ("7 PASOS" con las tarjetas numeradas) y el mismo mapa al final con todo marcado ✓.
- Colores: negro, rojo y blanco, con un solo color vivo extra en las interfaces.

## Cómo pedirlo en `scenes.json`

```json
"look": { "mode": "explica" },
"scenes": [
  { "key": "carpeta", "t0": 12.4, "t1": 18.0, "kicker": "paso 2 · la carpeta", "highlight": ["carpeta"] }
],
"big": [
  { "w": [31, 33], "text": "CREA UNA *CARPETA*", "badge": 2, "kicker": "en el escritorio", "size": 120, "y": 560 }
]
```

- `look.mode: "explica"` cambia los valores por defecto: letra oscura (`light`), acento rojo, subtítulo a la izquierda sin caja, palabra clave en cursiva roja (`hl: "serif"`). Cualquier campo de `look` se puede seguir cambiando a mano.
- `kicker` en una escena: la línea `// …` encima del subtítulo durante esa escena.
- En `big`, con este modo, el estilo es **título de paso**: `*palabra*` va en rojo, `badge` es el número de la cajita, `kicker` la línea pequeña de encima. Si el título no cabe, se encoge solo para quedar en una línea. Para el golpe de color centrado de siempre, pon `"style": "big"`.
- El fondo claro lo pone el mundo del video (el color de fondo de la escena), no la capa de textos: en 3D `scene.background` claro y luz suave sin niebla oscura; en 2.5D y 2D un fondo de papel.

## Reglas

1. Cada paso: título grande + su interfaz + el presentador reaccionando. Un paso = una idea.
2. Las interfaces **se usan**: el cursor llega y hace clic, el texto se escribe, la casilla se marca, la barra se llena. Nada de capturas quietas.
3. El texto no tapa al presentador ni a la interfaz: título arriba (y ≈ 450-620), interfaz en el centro, presentador abajo.
4. Abre con el resultado (el celular con el video terminado, la cifra) y una pregunta en sello ("¿CÓMO?"), luego el mapa de pasos.
5. Cierra con el mapa completo ✓ y la acción ("Prompt gratis en mi bio").
