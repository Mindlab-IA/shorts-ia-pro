# Setup: formato 2.5D

Abre Claude Code (app de escritorio, pestaña **Code**, o `claude` en una terminal) en cualquier carpeta (por ejemplo `Documentos`), copia el bloque de abajo y envíalo. Claude instala lo que falte, descarga el motor y tu capa pro, y te hace una animación de prueba.

> El repo es `github.com/Mindlab-IA/shorts-ia-pro`. Si tu usuario de GitHub se escribe distinto, cámbialo aquí y en los otros setups. ¿Quieres los 3 formatos de una vez? Usa `setup-todo.md`.

```text
Quiero instalar en mi computadora el formato 2.5D de mi proyecto de shorts: el motor https://github.com/Mindlab-IA/viral-claude-shorts (convierte el audio de un guion en un short animado; es mi copia fija del motor de hans1801) con mi capa mejorada https://github.com/Mindlab-IA/shorts-ia-pro encima. Soy principiante: hazlo todo tú y explícame cada paso en una línea simple, sin tecnicismos.

1. Revisa qué sistema tengo (macOS, Windows o Linux).
2. Revisa si tengo Git, Node.js 22.18 o más nuevo, ffmpeg y Python 3.10 a 3.14 (3.12 es lo más seguro). Instala lo que falte (o actualiza Node si es viejo):
   - macOS: con Homebrew (`brew install git node ffmpeg python@3.12`). Si no está Homebrew, su instalador pide la contraseña de la Mac y tú no puedes escribirla: dame el comando exacto para pegar en la app Terminal, avísame que la contraseña no se ve mientras la escribo y espera a que diga "listo".
   - Windows: con `winget install` (Git.Git, OpenJS.NodeJS.LTS, Gyan.FFmpeg, Python.Python.3.12). Si winget se queda esperando más de 3 minutos (suele ser una ventana de permisos de administrador escondida), no insistas: instala versiones portátiles SIN administrador en `%USERPROFILE%\video-tools\` (Node: el .zip de nodejs.org; ffmpeg: el zip de gyan.dev; Python 3.12: el paquete NuGet "python" de nuget.org, carpeta tools) y úsalas añadiéndolas a la PATH de cada comando.
   - Linux: con el gestor de paquetes; si pide contraseña (sudo), dame el comando y espera.
   Después revisa las versiones otra vez. Si algo recién instalado no aparece, búscalo en su carpeta de instalación antes de pedirme reiniciar.
3. Crea la carpeta del proyecto FUERA de OneDrive/iCloud/Dropbox (por ejemplo `C:\Users\<yo>\shorts\` o `~/shorts/`): esas carpetas se traban con miles de archivos. Ahí:
   - si no existe, `git clone https://github.com/Mindlab-IA/viral-claude-shorts.git` y trabaja dentro de `viral-claude-shorts`;
   - dentro, `git clone https://github.com/Mindlab-IA/shorts-ia-pro.git kit-pro`;
   - si ya lo tenía: `git checkout -- CLAUDE.md styles/flat2d/adapter.ts styles/3d/adapter.ts`, luego `git pull`, y `git pull` dentro de `kit-pro`;
   - conecta la capa: `node kit-pro/kit/install.ts` (repetirlo es seguro).
4. Instala las dependencias sin subir versiones (están fijadas a propósito):
   - transcripción: un entorno `.venv` en la raíz con `faster-whisper`, hecho con Python 3.10 a 3.14 (`python3 -m venv .venv`, en Windows `py -3.12 -m venv .venv` o el python portátil); luego su `pip install faster-whisper`. Prueba que carga el modelo: `.venv/bin/python -c "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8'); print('ok')"` (en Windows `.venv\Scripts\python`). Si en Windows se cierra sin error ("segmentation fault"), es el runtime de Visual C++ viejo: `pip install msvc-runtime` en el `.venv` y copia los `msvcp140*.dll`, `vcruntime140*.dll` y `concrt140.dll` que deja en `.venv\` a la carpeta del python con el que creaste el `.venv`; prueba de nuevo;
   - verificación de tipos: `npm install` en la raíz;
   - estilo: `npm install` dentro de `styles/2.5d_cartoon`, y revisa que `npx hyperframes --version` diga 0.8.166.
5. Hazme una animación 2.5D de prueba sin voz (unos 6 segundos). Primero lee `kit-pro/guias/00-adn-viral.md`, `kit-pro/guias/estilo-2.5d.md`, `kit-pro/guias/kit-visual.md`, `styles/2.5d_cartoon/USAGE.md` y `styles/2.5d_cartoon/CAMERA.md`, y mira el ejemplo `videos/cartoon-demo/` (`scenes.json`, `world-cartoon.ts` y `visuals-cartoon.ts`). Luego, en `videos/hola-25d/`:
   - escribe `scenes.json` con estilo `2.5d_cartoon`, fps 30 y `"duration": 6`, y 2 escenas con títulos cortos en español (por ejemplo "¡Todo listo!"). Sin voz no hay índices de palabras: cada escena después de la primera da su inicio en segundos con `"t0"`, y cada tecla su momento con `"t"`. Enciende la capa pro con `"look": {}`, una etiqueta (`callouts`) sobre el personaje con su nombre y un `cta`;
   - escribe `world-cartoon.ts` (un interior de noche: una sala con pared oscura, un sofá hecho con `CT.box`, una ventana y un foco de luz cálida) y `visuals-cartoon.ts` con `CT.shots`: un personaje ORIGINAL dibujado con tu propio dibujo (`who: { key, draw }`, cabeza grande, ojos con brillo, ropa con degradado, como dice la guía) que sonríe y luego levanta los brazos, la cámara empujando lenta hacia él, dentro de la zona segura (x 80–1000, y 160–1600);
   - valida con `node core/scenes.ts videos/hola-25d`, `node kit-pro/kit/check.ts videos/hola-25d` y `npm run typecheck`, y corrige hasta que no haya errores;
   - haz el storyboard con `node core/storyboard.ts videos/hola-25d`, mira tú mismo `videos/hola-25d/storyboard.png`, corrige lo que se vea mal y muéstramelo.
6. Abre la vista previa con `node core/preview.ts videos/hola-25d`. Intenta primero http://localhost:3004; si otro programa usa ese puerto, abre en el siguiente libre y lo avisa. Usa el enlace que imprima, y si no es 3004, dime en una línea por qué.
7. Si algo falla, arréglalo sin cambiar la técnica del estilo y dime qué cambiaste.
8. **Siempre** termina con este resumen, aunque algo haya fallado o hayas tenido que parar (entonces empieza por lo que falta y el paso exacto para terminarlo). En español, para alguien que nunca ha programado: líneas cortas, sin tecnicismos, y cada comando en su propio bloque para copiarlo.
   - **Qué quedó hecho:** cada programa (instalado ahora o ya estaba, una línea cada uno, con para qué sirve en pocas palabras) y la ruta completa de la carpeta del proyecto.
   - **Tu animación de prueba:** el enlace de la vista previa (normalmente http://localhost:3004). Ahí le doy play y arrastro la línea de tiempo. Sigue abierta aunque cierre este chat y siempre muestra el último video construido. Para cerrarla y para abrirla otro día, dame estos dos comandos, diciéndome que se corren desde la carpeta del proyecto (con el `cd` y la ruta completa antes): `node core/preview.ts videos/hola-25d --stop` y `node core/preview.ts videos/hola-25d`.
   - **Para familiarizarme (5 minutos):** el ejemplo `node core/preview.ts videos/cartoon-demo` (la técnica del motor) y `kit-pro/ejemplos/cafe-2d/storyboard.png` (la capa pro); la carpeta que importa es `videos/`: cada video vive en su carpeta (`videos/<tema>/`), entra mi audio o mi guion y sale `final.mp4`.
   - **Siguiente paso:** abrir un chat NUEVO de Claude Code en la carpeta del proyecto, arrastrar el audio (o pegar el guion) y decir "anima este audio en 2.5D, la idea es…". El proyecto ya le explica a Claude todo el proceso.
   - **Si algo se rompe después:** abrir un chat en la carpeta del proyecto y decir qué veo, o pegar otra vez este mismo prompt: solo instala lo que falte.
```
