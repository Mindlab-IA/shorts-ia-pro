# Prompt de producción (para tener más control)

No lo necesitas para hacer un video: en un chat abierto en la carpeta del proyecto basta con arrastrar el audio (o pegar el guion) y decir "anima este audio en 2.5D". El `CLAUDE.md` del kit hace que Claude siga estos mismos pasos. Usa esta plantilla cuando quieras dar más detalles: recursos, colores, tono o escenas concretas.

Abre Claude Code en la carpeta `viral-claude-shorts`, copia el bloque de abajo y, antes de enviarlo, llena las líneas que empiezan con ✏️. Recursos y notas son opcionales: si no los necesitas, borra esas líneas. Claude elige el nombre del tema.

```text
Haz un video animado con el motor de este repo y la capa kit-pro.

- ✏️ **Audio:** `<ruta a tu audio: wav, mp3 o m4a; puedes arrastrar el archivo aquí>`. Elige un nombre de tema corto (minúsculas, sin espacios ni acentos), crea `videos/<tema>/` y copia ahí el audio como `audio.<extensión>`.
- ✏️ **O guion (si no hay audio):** `<pega aquí el guion, una idea por línea>`
- ✏️ **Formato:** `2D`, `2.5D` o `3D`
- ✏️ **Recursos (opcional):** `<rutas a logos o capturas>`; cópialos a `videos/<tema>/assets/`
- ✏️ **Lo que quiero transmitir:** `<la idea en una frase>`
- ✏️ **Notas (opcional):** `<colores, tono, escenas concretas, cosas a evitar>`

Hazlo de UNA vez, sin parar a preguntarme: la prueba del mundo y el storyboard son tus herramientas de trabajo, revísalos tú y arregla lo que se vea mal. Para solo si falta el audio (y el guion) o falla algo que no puedas resolver. Yo pediré cambios cuando vea el resultado.

Formatos: "2D" → estilo `flat2d`; "2.5D" → `2.5d_cartoon`; "3D" → `3d`. En Windows usa `.venv\Scripts\python` en vez de `.venv/bin/python`, y si `node`, `ffmpeg` o `python` no se encuentran pero existe `C:\Users\<usuario>\video-tools\`, añádelos a la PATH de la sesión.

El orden importa: primero diseñas y pruebas el **mundo** del video (todo lo que necesita, construido una vez) y solo después cortas el audio en escenas que lo usan. Así todas las escenas salen de las mismas piezas probadas y el video se ve de una pieza.

0. **Voz (solo si me diste guion y no audio):** guárdalo en `videos/<tema>/guion.txt`, una línea por idea (cada salto de línea es una pausa). Antes, revísalo con `kit-pro/guias/guion.md` (gancho en forma de pregunta, conectores, cifras verificables, línea de cierre "Envíaselo a…") y dime en una línea si cambiaste algo. Genera la voz:
   - Windows: `powershell -ExecutionPolicy Bypass -File kit-pro/kit/voz-windows.ps1 videos/<tema>` → `audio.wav`;
   - si hay un servidor voicebox: escribe `videos/<tema>/script.json` y corre `node core/voice.ts videos/<tema>` (sale en UNA toma para que la entonación fluya).
1. **Lee** en este orden: `kit-pro/guias/00-adn-viral.md` (las 9 reglas), la guía del formato (`kit-pro/guias/estilo-2d.md`, `estilo-2.5d.md` o `estilo-3d.md`), `kit-pro/guias/kit-visual.md`, `styles/<estilo>/USAGE.md` (y `styles/2.5d_cartoon/CAMERA.md` para la cámara en 2.5D y 3D). Mira los ejemplos del estilo para copiar cómo funcionan (`flat2d`: `videos/blue-sky/` y `kit-pro/ejemplos/cafe-2d/`; `3d`: `videos/aviones/`, `videos/detail-demo/` y `kit-pro/ejemplos/barco-3d/`; `2.5d_cartoon`: `videos/cartoon-demo/` y `kit-pro/ejemplos/manana-25d/`) y, si existen, los fotogramas de `kit-pro/referencias/`.
2. **Transcribe, corrige y analiza:**
   - `.venv/bin/python core/transcribe.py videos/<tema>` (asume español; para otro idioma añade `--language <código>`)
   - si hay `guion.txt` o `script.json`: `node kit-pro/kit/corrige.ts videos/<tema>` (alinea la transcripción con el texto real: acentos, signos y palabras mal oídas; guarda el original en `words.whisper.json`)
   - `node core/analyze.ts videos/<tema>`

   Lee toda la transcripción y la idea antes de nada. La tabla de frases con el índice `#` de cada palabra será tu reloj.
   - **Revisa los subtítulos:** lee `words.json` completo contra el guion: misma palabra, bien escrita, con la puntuación normal (sin las comas de ritmo de la voz). Si algo está mal, corrige `guion.txt` y vuelve a correr `corrige.ts`.
3. **Diseña el mundo** en `videos/<tema>/plan.md`. Recorre la narración de principio a fin y apunta todo lo que el video necesita para contarla. Empieza con una tabla **frase → imagen**: cada frase del guion con lo que se ve justo cuando se dice (si dice "envíaselo a ese amigo", sale el amigo). Nada genérico:
   - **Ancla:** el personaje, objeto o lugar que está presente casi todo el video (regla 6 del ADN). Todo gira alrededor de él.
   - **Reparto:** cada personaje y objeto, descrito una vez y con precisión: para qué sirve en la historia, sus partes, sus proporciones (comparadas con algo que todos conocen), sus colores y materiales. En `3d`, si va **texturizado** (el protagonista de sus escenas) o **simple** (secundario y fondo). En `2.5d_cartoon`, personas y criaturas son personajes dibujados (con el acabado ilustrado de `estilo-2.5d.md`: cabeza grande, ojos con brillo, ropa con degradado) y todo lo demás es mundo 3D. Dale a cada figura que se mueve una estructura real (articulaciones donde el cuerpo se dobla, cada parte con su forma) y comprueba que cada articulación se dobla hacia el lado correcto en todos los estados.
   - **Estados:** para cada uno, cada forma en que tiene que verse o comportarse (poses, movimientos, expresiones, cambios de color, tamaño o forma, partes que se encienden, aparecen o se esconden), cada uno con un nombre corto, y cómo pasa de un estado a otro (al instante o con una transición de cuánto dura).
   - **Personajes de obras existentes:** si la narración habla de un personaje de una serie, película, juego, cómic o marca, no lo dibujes, ni siquiera una versión simple o "parecida". Diseña un original del mismo género, con su propio aspecto y paleta, y toma del original solo cosas genéricas (una pose, una forma de moverse). Igual con logotipos: nunca reales. La narración y los títulos sí pueden nombrar el original. Dilo en una línea de la entrega.
   - **Sets:** cada lugar donde pasa algo: lo cercano y lo lejano, la luz (dramática: fondo oscuro, una fuente de luz clara, regla 7), la paleta y lo que se mueve solo (movimiento ambiente, siempre en bucle). Si todo pasa en un lugar, es un set compartido por todas las escenas (`p3Stage` en `3d`, `CT.stage` en `2.5d_cartoon`).
   - **Cámara:** los planos que usará el video, cada uno con nombre: dónde está, qué encuadra, cómo se mueve y a qué velocidad. La cámara es la transición (regla 4): entre ideas, en vez de cortar, viaja (empuja, se mete, rodea, baja). Todo sujeto dentro de la zona segura.
   - **Lenguaje visual y capa pro:** los efectos que se repiten (marcas de movimiento, flechas, brillos) y qué de la capa pro vas a usar: el marcador fijo (`hud`: contador, cronómetro, checklist o pasos) que sigue el hilo del video, las etiquetas rojas (`callouts`) de cada concepto nuevo, las cifras que cuentan (`num`), las píldoras (`chip`) y el cierre (`cta`). Un dato por idea (regla 3).
   - **Sonido:** lee la narración como una curva de emoción (dónde es ligera, dónde se tensa, dónde sorprende, dónde aterriza) y apunta: el tempo y la tonalidad de todo el video (`music` en `scenes.json`); qué mood tiene cada parte (los moods están en `core/score.ts`); el sonido de fondo de cada set (`ambience`); y el sonido de cada efecto que se repite (`sfx`).
4. **Construye y prueba el mundo**, antes de que haya escenas:
   - Escríbelo en `videos/<tema>/world3d.ts` (`3d`), `videos/<tema>/world-cartoon.ts` (`2.5d_cartoon`) o `videos/<tema>/world.ts` (`flat2d`): una función por personaje u objeto que devuelve la pieza y permite posar cualquiera de sus estados en cualquier momento; una función por set; y los planos de cámara y efectos como ayudantes reutilizables. Reglas del estilo: todo se posa desde el tiempo `t` (nada de azar, relojes ni cosas que se acumulan cuadro a cuadro) y la zona segura. Empieza cada nombre con un prefijo corto del tema: los mundos de todos los videos comparten un solo ámbito global en la revisión de tipos.
   - En el mismo archivo, añade tomas de prueba con `defineVisuals` (ids que empiezan con `test-`) y lístalas en `videos/<tema>/world.json`: una por personaje u objeto que pase por **todos** sus estados (con un `snap` en cada uno), una por set con su movimiento ambiente, una por plano de cámara y una por efecto. El formato está arriba de `core/world.ts`.
   - Corre `node core/world.ts videos/<tema>` y mira `world.png` panel por panel: cada estado se lee claro y coincide con `plan.md`, las transiciones no saltan, las proporciones aguantan, nada se sale de la zona segura y ningún original se parece a uno existente. Corrige y vuelve a correr hasta que todo esté bien. `npm run typecheck` sin errores.
5. **Corta el audio en escenas** en `videos/<tema>/scenes.json`:
   - una escena por idea, de 2 a 7 s, cada una empezando en la palabra (`from`) donde empieza esa idea. Los conectores cortos pueden quedarse como cola de la escena anterior;
   - **ninguna animación a medias:** ninguna tecla a menos de 0.7 s del final de su escena (el validador lo marca como ERROR) y cada cambio disparado por tecla dura 0.5 s como mucho. Lo continuo va en bucle;
   - `type`: question, object, process, comparison, stat, map, asset o closing;
   - `title`: 40 caracteres como mucho, en el idioma del audio, y `highlight` debe ser una palabra del título que **se dice** en esa escena (con la capa pro, ese título ya no se dibuja encima: se usa para el resaltado de los subtítulos);
   - `stat` solo cuando hay un número real; números y afirmaciones verificables;
   - `keys`: los momentos a los que la animación tiene que reaccionar (`at` = índice de palabra);
   - `visual`: qué piezas del mundo usa la escena. Si necesita algo que el mundo no tiene, añádelo al mundo y pruébalo primero (paso 4);
   - `mood`: la emoción de lo que se dice, de `core/score.ts`, siguiendo tu curva. Todo el video en el mismo mood suena plano;
   - `ambience` y `sfx` (uno o dos por escena como mucho, en los momentos que el ojo debe atrapar).

   **Capa pro** (todo en `kit-pro/guias/kit-visual.md`): `"look"` arriba (enciende los subtítulos karaoke y oculta los títulos del motor), el `hud` que sigue el hilo, en cada escena sus `callouts` (cada concepto nuevo, con flecha a lo que nombra), `chip`, `num` y `emph`, y el `cta` en la última línea. Las referencias de tiempo usan las `keys` (`"escena.tecla"`) o segundos.

   Valida con `node core/scenes.ts videos/<tema>` y `node kit-pro/kit/check.ts videos/<tema>`, y corrige hasta que no haya errores (los avisos de "pocos datos" también se atienden: un dato por idea).
6. **Anima las escenas** con `defineVisuals({ ... })` en `videos/<tema>/visuals3d.ts` (`3d`) o `videos/<tema>/visuals.ts` (`flat2d`), o con `CT.shots([...])` en `videos/<tema>/visuals-cartoon.ts` (`2.5d_cartoon`): cada escena solo ensambla el mundo según su `visual`: coloca las piezas en su set, cambia sus estados en sus teclas (`w.K('key')` en 3D, `K('key')` en flat2d, las `keys` de la escena en cartoon) y corre su plano de cámara. Nada se queda quieto (regla 5): siempre hay un movimiento lento de cámara o ambiente. Las piezas nuevas no van aquí: van en el mundo. Zona segura: personajes, objetos y texto dentro de x 80–1000, y 160–1600; deja libre la franja de los subtítulos (arriba, y 280–470) y la del marcador fijo. `npm run typecheck` sin errores.
7. **Storyboard:** `node core/storyboard.ts videos/<tema>`. Mira tú `storyboard.png`, corrige lo que se vea mal (cortes, cosas fuera de cuadro o en las zonas rojas, texto ilegible, subtítulos tapando algo importante, etiquetas encima de otras, algo que no coincide con `plan.md`) y vuelve a construirlo hasta que cada panel esté bien. Repasa `kit-pro/guias/checklist.md`. No me esperes: sigue.
   **Vista previa antes del render:** abre `node core/preview.ts videos/<tema>` en el navegador (2.5D: http://localhost:3004) y dile al usuario que lo vea con sonido. Si pide cambios, corrígelos y que recargue con F5. **No renderices hasta que el usuario diga "ya renderiza"** (renderizar = crear el `final.mp4`; tarda varios minutos y la vista previa es instantánea).
8. **Render:** `node core/render.ts videos/<tema>`. Sintetiza la banda sonora desde las escenas e imprime la partitura escena por escena: comprueba que coincide con la curva que diseñaste y corrige `scenes.json` si no. Si `report.md` tiene algún FAIL, arréglalo y vuelve a renderizar. Luego corre `node core/preview.ts videos/<tema>`: si la vista previa ya está abierta, se recarga con este video; si no, la abre.
9. **Entrega**, en palabras simples: la ruta a `final.mp4`, el enlace que imprimió la vista previa (para verlo con audio), el storyboard (`storyboard.png`, paneles numerados), la idea que entendiste en una línea, la curva emocional de la música en una línea, los números del reporte, lo que corregiste y lo que no pudiste verificar (por ejemplo, no puedes escuchar el resultado). Termina diciéndome que puedo pedir cambios por número de panel.
```
