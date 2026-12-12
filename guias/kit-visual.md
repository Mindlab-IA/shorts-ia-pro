# La capa pro: subtítulos, etiquetas, marcadores y cierre

`kit/overlay/` dibuja ENCIMA de cualquier estilo (2D, 2.5D, 3D) el lenguaje gráfico de los videos de referencia. Todo se controla desde `videos/<tema>/scenes.json` con campos extra que el motor ignora y la capa lee. Se enciende con `"look"`; sin `"look"` el video se ve como el motor original.

Valida siempre después de `node core/scenes.ts videos/<tema>`:
```bash
node kit-pro/kit/check.ts videos/<tema>
```

## Tiempos: cómo decir "cuándo"
Todos los campos `at`, `until`, `from`, `to`, `changes[].at` y `checks[]` aceptan:
- `"idDeTecla"` → una tecla (`keys`) de la MISMA escena (lo normal dentro de `callouts`, `chip`, `num`);
- `"escena.tecla"` → una tecla de otra escena (lo normal en `hud` y `cta`);
- `"escena"` → el inicio de esa escena;
- un número → segundos absolutos del video; `"end"` → el final.

Las teclas apuntan a palabras de la voz (`"at": 19` = la palabra #19 de `analyze.ts`), así que todo cae justo cuando se dice.

## `look` (nivel video) — enciende la capa
```json
"look": { "hl": "select", "accent": "#4da3ff", "capTop": 300, "capSize": 64, "maxWords": 4, "emph": ["millones"] }
```
| campo | qué hace | por defecto |
|---|---|---|
| `captions` | `"karaoke"` o `"off"` | karaoke |
| `hl` | cómo se marca la palabra clave: `select` (caja azul marino + borde + puntitos, fondos oscuros), `pill` (caja amarilla, fondos claros), `box` (solo contorno, minimalista) | select |
| `accent` | color del borde de la selección | `#4da3ff` |
| `pill`, `pillText` | colores de la caja `pill` | amarillo / casi negro |
| `capTop`, `capSize` | altura (px desde arriba, de 1920) y tamaño de letra | 300 / 64 |
| `maxWords`, `maxChars` | tamaño máximo de cada bloque de subtítulo | 4 / 24 |
| `light` | `true` en fondos claros: letra oscura | false |
| `capBg` | `"word"`: fondo oscuro solo detrás de la palabra que se está diciendo y contorno oscuro en el resto (se lee sobre cualquier fondo); `true`: caja detrás de toda la frase; `false`: sin fondo | `"word"` |
| `emph` | palabras que se marcan en TODO el video | — |
| `beat` | destello de luz en cada cambio de escena (la cámara no corta, pero el ojo nota la idea nueva; también lo pide el revisor). `false` lo apaga; `{ "color": "255,244,220", "power": 0.32, "skip": ["id"] }` lo ajusta | encendido |

**Qué palabra se marca:** en cada escena, su `highlight` y su lista `emph` (más `look.emph`). Una o dos por escena, nunca conectores. Se marcan justo cuando se dicen.

Sin voz (prueba rápida) los subtítulos salen del `title` (o de `say`) de cada escena repartido en su tiempo.

## Por escena

### `callouts` — etiqueta que señala algo
```json
"callouts": [ { "text": "Dundee, Escocia", "sub": "1995", "x": 540, "y": 900, "at": "ciudad", "until": "fin", "tone": "red", "arrow": "down" } ]
```
- `x`, `y`: la PUNTA de la flecha (lo señalado), en px de 1920 × 1080. Con `arrow: "down"` la tarjeta queda encima del punto; `"up"`, debajo; `"none"`, sin flecha.
- `tone`: `red` (por defecto, como el video 1), `blue`, `green`, `gold`, `pink`, `purple`, `white`, `orange` o un color `#hex`.
- Aparece con rebote en `at` y se va en `until` (por defecto, al final de la escena).
- Máx. ~20 letras en `text` y ~32 en `sub`.

### `chip` — sello inferior
```json
"chip": { "text": "Ya lo ha elegido otra", "at": "elegido", "tone": "gold", "glow": false, "y": 1420 }
```
Mayúsculas, inclinado, con rebote. `glow: true` = borde de neón (2D nocturno, video 9). Atajo: `"chip": "Lo probaron"`.

### `num` — número grande que cuenta
```json
"num": { "from": 0, "to": 1000, "prefix": "$", "suffix": " copias", "decimals": 0, "at": "vendio", "dur": 1.2, "label": "en su primera semana", "y": 720, "tone": "gold" }
```
Cuenta de `from` a `to` en `dur` segundos (con separador de miles español). Úsalo para TODA cifra que diga la voz: los de referencia nunca muestran un número quieto.

### `emph`
Lista de palabras extra a marcar en esa escena: `"emph": ["cafeína"]`.

## Nivel video

### `hud` — el marcador fijo (uno o una lista)
```json
"hud": { "kind": "counter", "label": "MIRADAS", "icon": "👁", "start": "0", "from": "hook", "to": "end", "color": "pink",
         "changes": [ { "at": "fiesta.mira", "value": "6" }, { "at": "fin.solo", "value": "0" } ] }
```
| `kind` | se ve como | campos |
|---|---|---|
| `counter` | píldora arriba a la izquierda "👁 MIRADAS 6" (videos 3, 9) | `label`, `icon`, `start`, `changes[{at, value}]`, `color`, `x`, `y` |
| `timer` | cronómetro abajo "⏱ TIEMPO 0:58" (video 10) | `label`, `start` (s), `rate` (−1 = cuenta atrás), `warn` (s, se pone amarillo), `stopAt`, `y` |
| `checklist` | rejilla 2 × 2 "1 CINTURÓN ✓" (video 10) | `items[]`, `checks[]` (cuándo se marca cada uno), `y` |
| `steps` | fila de círculos "E F M A M J…" (video 9) | `items[]`, `checks[]`, `y` |

`from` / `to`: cuándo aparece y desaparece (por defecto, todo el video). Puedes poner varios: `"hud": [ {...}, {...} ]`.

### `cta` — el cierre
```json
"cta": { "text": "Envíaselo a quien…", "icon": "send", "at": "cierre.envia" }
```
`icon`: `send` ➤, `comment` 💬, `follow` ＋, `save` 🔖 o cualquier emoji. Por defecto aparece 3 s antes del final. `html` permite resaltar: `"html": "Comenta <b>IA</b> y te lo mando"`.

## Ejemplo completo
`ejemplos/cafe-2d/scenes.json` usa todo menos `timer`, `checklist` y `steps`; `ejemplos/manana-25d/scenes.json` usa dos marcadores a la vez (`counter` arriba y `timer` abajo).

## Cómo funciona por dentro (para Claude)
`kit/install.ts` añade una línea a `styles/flat2d/adapter.ts` y `styles/3d/adapter.ts` (2.5D usa el de 3D): después de escribir `project/index.html` llama a `kitInject(PROJ)`, que copia `overlay.js`, `overlay.css` y la fuente Montserrat al proyecto y los enlaza. `overlay.js` corre después de que el motor registró `window.__timelines.main` y le añade sus animaciones al MISMO timeline de GSAP (tiempos absolutos), así que HyperFrames lo captura fotograma a fotograma igual que el resto. Oculta `.label`, `.title` y `.card` del motor, pero deja el HTML propio de cada escena (`w.titles`). Para cambiar el diseño: `kit/overlay/overlay.css`.

## Palabras grandes (`big`)
En `scenes.json`, al nivel de `look` y `hud`:

```json
"big": [
  { "w": [23, 24], "text": "EL TRABAJO", "tone": "blue", "size": 150, "y": 470 },
  { "w": [11, 13], "text": "NO ES INSOMNIO", "tone": "white", "y": 1180, "group": "rev" },
  { "w": [14, 15], "text": "ES VENGANZA", "tone": "red", "y": 1330, "group": "rev" }
]
```

`w` son los índices de palabra de `words.json` (desde, hasta): esas palabras NO salen en el subtítulo, salen GRANDES con golpe. Los del mismo `group` se quedan juntos (apilados) hasta que termina el grupo. Ponlas donde no tapen caras (`y`). Se van solas cuando vuelve el subtítulo normal, y el subtítulo espera a que se vayan: nunca se enciman.

## Modo explicativo (`look.mode: "explica"`)
Para videos que enseñan (pasos, tutoriales). Cambia los valores por defecto a fondo claro: letra oscura, acento rojo, subtítulo alineado a la izquierda sin caja y palabra clave en cursiva roja. Añade `kicker` por escena (la línea `// paso 2 · la carpeta` encima del subtítulo) y convierte cada `big` en **título de paso**: `"text": "CREA UNA *CARPETA*"` (lo de entre asteriscos va en rojo), `"badge": 2` (número en cajita negra), `"kicker"` (línea pequeña encima); se encoge solo para caber en una línea. `"style": "big"` vuelve al golpe de color centrado. Guía completa: `estilo-explicativo.md`.
