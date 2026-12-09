# Setup: los 3 formatos (2D, 2.5D y 3D)

Abre Claude Code (app de escritorio, pestaña **Code**, o `claude` en una terminal) en cualquier carpeta (por ejemplo `Documentos`), copia el bloque de abajo y envíalo. Claude instala lo que falte, descarga el motor y tu capa pro **una sola vez**, instala los 3 estilos y te hace una animación de prueba de cada uno.

> Si solo quieres un formato, usa `setup-2d.md`, `setup-2.5d.md` o `setup-3d.md`. Si tu usuario de GitHub se escribe distinto de `Mindlab-IA`, cámbialo aquí y en los otros setups.

```text
Quiero instalar en mi computadora LOS 3 FORMATOS (2D, 2.5D y 3D) de mi proyecto de shorts, en un solo proyecto: el motor https://github.com/Mindlab-IA/viral-claude-shorts (convierte el audio de un guion en un short animado; es mi copia fija del motor de hans1801) con mi capa mejorada https://github.com/Mindlab-IA/shorts-ia-pro encima. Soy principiante: hazlo todo tú y explícame cada paso en una línea simple, sin tecnicismos. Los pasos 1 a 4 se hacen UNA sola vez para los 3 formatos.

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
   - los 3 estilos: `npm install` dentro de `styles/flat2d`, de `styles/2.5d_cartoon` y de `styles/3d`, y revisa en cada uno que `npx hyperframes --version` diga 0.8.166.
5. Haz las 3 animaciones de prueba sin voz, una por formato, siguiendo al pie de la letra el paso 5 de cada setup que ya quedó descargado: `kit-pro/prompts/setup-2d.md` (en `videos/hola-2d/`), `kit-pro/prompts/setup-2.5d.md` (en `videos/hola-25d/`) y `kit-pro/prompts/setup-3d.md` (en `videos/hola-3d/`). Lee las guías que cada uno pide antes de empezar, valida, haz el storyboard de cada una, míralo tú mismo, corrige lo que se vea mal y muéstramelos.
6. Abre las 3 vistas previas: `node core/preview.ts videos/hola-2d` (normalmente http://localhost:3002), `node core/preview.ts videos/hola-25d` (3004) y `node core/preview.ts videos/hola-3d` (3003). Si un puerto está ocupado, abre en el siguiente libre y lo avisa: usa el enlace que imprima.
7. Si algo falla, arréglalo sin cambiar la técnica del estilo y dime qué cambiaste. Si un formato no se puede terminar, termina los otros y dime qué faltó.
8. **Siempre** termina con UN solo resumen (no uno por formato), aunque algo haya fallado o hayas tenido que parar (entonces empieza por lo que falta y el paso exacto para terminarlo). En español, para alguien que nunca ha programado: líneas cortas, sin tecnicismos, y cada comando en su propio bloque para copiarlo.
   - **Qué quedó hecho:** cada programa (instalado ahora o ya estaba, una línea cada uno, con para qué sirve en pocas palabras), los 3 formatos listos y la ruta completa de la carpeta del proyecto.
   - **Tus 3 animaciones de prueba:** los 3 enlaces de vista previa, uno por formato. Ahí le doy play y arrastro la línea de tiempo. Siguen abiertas aunque cierre este chat. Para cerrarlas y abrirlas otro día, dame los comandos (`node core/preview.ts videos/<carpeta> --stop` y `node core/preview.ts videos/<carpeta>`), diciéndome que se corren desde la carpeta del proyecto (con el `cd` y la ruta completa antes).
   - **Para familiarizarme (5 minutos):** los 3 ejemplos completos de la capa pro: `kit-pro/ejemplos/cafe-2d/`, `kit-pro/ejemplos/manana-25d/` y `kit-pro/ejemplos/barco-3d/` (mira su `storyboard.png`); la carpeta que importa es `videos/`: cada video vive en su carpeta (`videos/<tema>/`), entra mi audio o mi guion y sale `final.mp4`.
   - **Siguiente paso:** abrir un chat NUEVO de Claude Code en la carpeta del proyecto, arrastrar el audio (o pegar el guion) y decir "anima este audio en 2D / 2.5D / 3D, la idea es…". El proyecto ya le explica a Claude todo el proceso.
   - **Si algo se rompe después:** abrir un chat en la carpeta del proyecto y decir qué veo, o pegar otra vez este mismo prompt: solo instala lo que falte.
```
