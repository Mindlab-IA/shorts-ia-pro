# shorts-ia-pro (sobre viral-claude-shorts)

Este proyecto convierte el audio de un guion (una narración grabada o generada) en un short animado 9:16 sincronizado con lo que dice, en tres formatos: **2D**, **2.5D** y **3D**. Encima del motor original va la capa `kit-pro/` (subtítulos karaoke, etiquetas, marcador fijo, contadores y cierre) y la dirección de arte de los videos de referencia. La persona puede ser principiante: explica cada paso en una línea simple, en su idioma (español), sin tecnicismos.

## Cuando te dan un audio (o un guion)

Basta un mensaje corto: "anima este audio en 2.5D", "hazme el video de este guion en 3D", un archivo arrastrado con una idea, etc. Tómalo como el prompt de producción: lee `kit-pro/prompts/produccion.md` y sigue sus pasos al pie de la letra, llenando sus huecos con el mensaje:

- **Audio:** el archivo que te dieron. Si solo hay un **guion en texto**, guárdalo en `videos/<tema>/guion.txt` y genera la voz como dice el paso 0 de `produccion.md` (Windows: voz del sistema con `kit-pro/kit/voz-windows.ps1`; si hay un servidor voicebox, `core/voice.ts`). Si no hay ni audio ni guion, pídelo (es lo único que no puedes inventar).
- **Formato:** "2D" → `flat2d`; "2.5D" → `2.5d_cartoon`; "3D" → `3d`. Si no lo dice: historia con personas → sugiere 2.5D en una línea; máquinas, física, mapas, "cómo funciona" con volumen → 3D; datos, dinero, pasos, listas → 2D.
- **Idea:** lo que quiere transmitir. Si no lo dijo, dedúcelo de la transcripción y díselo en una línea.
- **Recursos y notas:** solo si los dio.

Hazlo de una vez: diseña y prueba el mundo del video primero (`plan.md`, el archivo del mundo y `core/world.ts`), luego corta el audio en escenas, añade la capa pro (`look`, `hud`, `callouts`, `cta`…) y valida con `node core/scenes.ts` y `node kit-pro/kit/check.ts`. El storyboard y la prueba del mundo son tus herramientas: revísalos tú, arregla lo que esté mal y no pares a pedir aprobación. Nunca dibujes personajes, logotipos ni marcas de series, películas, juegos o empresas reales, ni versiones "parecidas": diseña originales del mismo género. Al final abre (o reutiliza) la vista previa con `node core/preview.ts videos/<tema>` y entrega `final.mp4`, el enlace de la vista previa y el storyboard; la persona pide cambios por número de panel.

## Antes de diseñar, lee siempre

1. `kit-pro/guias/00-adn-viral.md` — lo que tienen en común los videos de referencia (las 9 reglas).
2. La guía del formato: `kit-pro/guias/estilo-2d.md`, `estilo-2.5d.md` o `estilo-3d.md`. Si el video explica o enseña algo (pasos, tutorial, cómo funciona), además `kit-pro/guias/estilo-explicativo.md`.
3. `kit-pro/guias/kit-visual.md` — los campos de la capa pro en `scenes.json`.
   Y `kit-pro/guias/looks.md`: looks para que cada video se vea distinto.
4. La técnica del motor: `styles/<estilo>/USAGE.md` (y `styles/2.5d_cartoon/CAMERA.md` para la cámara, en 2.5D y en 3D).
5. Si existen, los fotogramas de referencia en `kit-pro/referencias/` (contact sheets, uno por video): míralos para clavar el acabado.

## Si falta algo

Si falta `node_modules`, `.venv`, `kit-pro/` o una herramienta (Node 22.18+, ffmpeg, Python 3.10 a 3.14), el proyecto no está instalado: díselo y ofrece correr los pasos de `kit-pro/prompts/setup-<formato>.md`. Si `styles/flat2d/adapter.ts` o `styles/3d/adapter.ts` no contienen `kitInject`, la capa pro no está conectada: corre `node kit-pro/kit/install.ts`.

En Windows, si `node`, `ffmpeg` o `python` no se encuentran pero existe `C:\Users\<usuario>\video-tools\`, añade a la PATH de la sesión `video-tools\node`, `video-tools\ffmpeg\bin` y `video-tools\python` (instalaciones portátiles que hizo el setup) y usa `.venv\Scripts\python` en vez de `.venv/bin/python`.
