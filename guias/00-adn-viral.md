# El ADN de los videos de referencia

Claude lee esto ANTES de diseñar cualquier video, sea 2D, 2.5D o 3D. Sale de analizar fotograma a fotograma los 10 videos de referencia (un fotograma cada 2 s, más detección de cortes). Lo que aquí se pide es lo que separa esos videos de los ejemplos del motor original: el motor pone **un título estático por escena**; los de referencia **escriben lo que se dice, palabra por palabra, y siempre hay algo moviéndose, contándose o marcándose**.

## Las medidas

| video | estilo | duración | cortes duros | lo que lo sostiene |
|---|---|---|---|---|
| 1 GTA | 2.5D | 180 s | 21 (≈ 1 cada 8,5 s) | etiquetas año/lugar sobre los personajes, calendarios, mapas desde arriba |
| 2 mamá favorita | 2.5D | 88 s | 10 | familia fija en un sofá (ancla), porcentajes en anillo, carta que se firma |
| 3 con novia | 2.5D | 43 s | **0** | contador "MIRADAS" fijo arriba a la izquierda, sellos amarillos abajo |
| 4 fiebre | 2.5D | 49 s | 4 | termómetro con cifra siempre visible, cuerpo transparente que brilla |
| 5 aviones | 3D | 63 s | 2 | globo terráqueo y mapas; la ruta se dibuja; "1.434 km" |
| 6 mosquitos | 3D | 61 s | 2 | holograma azul oscuro, cama de líneas, "×100", ADN |
| 7 tiempo | 3D | 100 s | 2 | blanco y negro minimalista, relojes, barras "IDA / VUELTA −22 %" |
| 8 GPS | 3D | 95 s | 14 | coche low-poly en carretera nocturna, pantalla del GPS, letras de neón rojas |
| 9 dividendos | 2D | 68 s | **0** | una sola calle que avanza, tarjeta "MI CUENTA $300" fija, fila de meses |
| 10 coche al agua | 2D | 76 s | **0** | cronómetro "0:58" fijo, checklist 1-2-3-4 que se va marcando |

Conclusión: **cortan poco** (la cámara viaja de una idea a la siguiente) y **siempre hay un marcador fijo** que da una razón para seguir mirando.

## Las 9 reglas

1. **Subtítulo karaoke arriba, palabra por palabra.** Bloques de 2-5 palabras (máx. 2 líneas) centrados arriba (y ≈ 300-460 de 1920). Lo que ya se dijo en blanco; lo que falta, en gris transparente. Una o dos palabras clave por escena se "seleccionan" justo cuando se dicen (caja azul marino con borde azul y dos puntitos, como texto seleccionado en un editor; o caja amarilla en estilos claros). Lo hace la capa `kit/overlay` sola: solo eliges las palabras (`highlight` y `emph`).
2. **Un marcador fijo toda la pieza (HUD).** Contador ("MIRADAS 6"), cronómetro ("0:58"), checklist ("1 CINTURÓN ✓ 2 VENTANILLA…"), fila de pasos (meses E-F-M-A…), saldo ("MI CUENTA $300"). Cambia en los momentos clave y da un "¿y ahora qué?". Busca SIEMPRE qué se puede contar en la historia.
3. **Un dato en pantalla en casi cada idea.** Etiqueta con barra roja que señala algo ("Dundee, Escocia · 1995"), sello inferior ("YA LO HA ELEGIDO OTRA"), número grande que cuenta ("1.000 copias", "×100", "$1.000.000.000"), calendario, reloj, termómetro, anillo de porcentaje. Las cifras **cuentan** hasta su valor; no aparecen de golpe.
4. **La cámara es la transición.** Una escena nueva es una idea nueva, no un plano nuevo. Viajes de 0,6-1,3 s con easing (acercar, alejar para revelar, seguir al objeto, pasar a través de algo). Corte duro solo en saltos grandes (otro lugar/época) o en un golpe. Meta: ≤ 1 corte cada 6 s; los mejores tienen 0.
5. **Nada quieto.** Todo plano "respira": empuje lento de cámara, partículas, brillos que laten, luces de ambiente. Más de 1 s quieto se lee como congelado.
6. **Un ancla.** El mismo personaje, objeto o lugar está presente casi todo el video (la familia en el sofá, el coche, la calle, el globo). Cambian los datos a su alrededor.
7. **Luz dramática y fondo oscuro con viñeta.** Fondos profundos (azul noche, morado, marrón cálido, negro), focos tipo teatro, brillos (glow) en lo importante, partículas o estrellas. Los colores saturados se reservan para el sujeto y los datos.
8. **Gancho en el primer segundo.** La primera frase es una pregunta o una afirmación chocante, y la imagen ya la está mostrando (nada de títulos de introducción).
9. **Cierre con acción.** Los últimos 2-3 s: "Envíaselo a quien…", "Comenta IA y…", "Vota: ¿recalculas o te rindes?". Va en el campo `cta` y en la voz.

## Lo que NO se copia

- Personajes, logotipos, juegos, marcas o series reales: se diseñan **originales del mismo género** (el video 1 habla de un juego: el narrador puede nombrarlo, pero lo que se dibuja es propio). Ver paso 3 de `prompts/produccion.md`.
- Las marcas de agua o nombres de cuentas que aparecen en los videos de referencia.
- Los fotogramas de los 10 videos (propios) están en `referencias/`: míralos antes de diseñar, pero no copies sus escenas tal cual; cada video nuevo tiene su propio mundo.

## Cómo se ve cada estilo

- 2D → `guias/estilo-2d.md`
- 2.5D → `guias/estilo-2.5d.md`
- 3D → `guias/estilo-3d.md`
- La capa de subtítulos, etiquetas y marcadores (común a los tres) → `guias/kit-visual.md`

## Reglas fijas de Mindlab IA
Además de las 9 reglas: subtítulos revisados y con fondo; cada frase del guion con su propia imagen (nada de relleno); personajes que se mueven y reaccionan mientras la cámara viaja. Detalle en `checklist.md`.
