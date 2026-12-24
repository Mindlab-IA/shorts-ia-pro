# shorts-ia-pro

*Por **Mindlab IA***

Convierte un **guion de voz** (o un audio ya grabado) en un **short animado 9:16** sincronizado palabra por palabra, en tres formatos: **2D**, **2.5D** y **3D**. Lo hace Claude Code de principio a fin: voz, transcripción, diseño del mundo, escenas, storyboard, música y render.

Es una **capa de mejora** sobre el motor [viral-claude-shorts](https://github.com/hans1801/viral-claude-shorts) (de hans1801). El motor no viene incluido aquí: el setup lo descarga desde [mi fork](https://github.com/Mindlab-IA/viral-claude-shorts) (una copia fija de la versión con la que se probaron los ejemplos, para que un cambio en el original no rompa la capa) y esta capa se instala encima, dentro de la carpeta `kit-pro/`.

## Qué mejora sobre el motor original

Las mejoras salen de estudiar 10 videos de referencia propios, fotograma a fotograma (ver `guias/00-adn-viral.md` y `referencias/`).

| Motor original | Con shorts-ia-pro |
|---|---|
| Título fijo arriba por escena | **Subtítulos karaoke** palabra por palabra, con la palabra clave en una caja de selección |
| Sin marcador | **Marcador fijo (HUD):** contador, cronómetro, checklist o pasos que siguen el hilo del video |
| Datos solo en escenas `stat` | **Etiquetas rojas** con flecha, **cifras que cuentan** y **píldoras**: un dato por idea |
| Cierre sin llamada | **CTA** final ("Envíaselo a…") |
| Cortes entre escenas | **La cámara es la transición**: viaja entre ideas |
| Acabado del ejemplo | Dirección de arte de las referencias: color libre según la historia, un **ancla** presente todo el video, personajes ilustrados con brillo (2.5D), pieles holograma / minimal / low-poly (3D) |
| Necesitas el audio | **Voz desde texto** en Windows (`kit/voz-windows.ps1`) y **corrección de la transcripción** con el guion real (`kit/corrige.ts`) |
| Setup para Mac/Linux | Setup probado en **Windows** (herramientas portátiles si no hay instalador) |

## Instalación

Necesitas [Claude Code](https://claude.com/claude-code). Abre Claude Code en una carpeta vacía **fuera de OneDrive** (por ejemplo `C:\Users\<tú>\shorts`) y pega el contenido de uno de estos archivos:

- `prompts/setup-todo.md` — **los 3 formatos de una vez** (recomendado)
- `prompts/setup-2d.md` — formato 2D
- `prompts/setup-2.5d.md` — formato 2.5D
- `prompts/setup-3d.md` — formato 3D

Claude descarga el motor, clona este repo dentro como `kit-pro/`, instala todo, conecta la capa (`node kit-pro/kit/install.ts`) y te hace un video de prueba. Puedes correr los tres setups en la misma carpeta.

A mano, sería:

```powershell
git clone https://github.com/Mindlab-IA/viral-claude-shorts.git
```

```powershell
cd viral-claude-shorts; git clone https://github.com/Mindlab-IA/shorts-ia-pro.git kit-pro
```

```powershell
npm install; node kit-pro/kit/install.ts
```

(y el `npm install` de cada estilo, el entorno de Python y ffmpeg, como dice el setup).

## Uso

En un chat de Claude Code abierto en `viral-claude-shorts`:

- "Anima este audio en 2.5D" + arrastra el archivo, o
- "Hazme el video de este guion en 3D" + pega el guion (una idea por línea; ver `guias/guion.md`).

Recibes `final.mp4`, un enlace de vista previa y el `storyboard.png` con paneles numerados; pides cambios por número de panel. Para dar más detalles (colores, tono, escenas) usa `prompts/produccion.md`.

## Estructura

```
shorts-ia-pro/
├── CLAUDE.md              instrucciones que Claude sigue en el proyecto (install.ts lo pone en la raíz)
├── prompts/
│   ├── setup-todo.md      instalar los 3 formatos + 3 videos de prueba
│   ├── setup-2d.md        instalar + video de prueba 2D
│   ├── setup-2.5d.md      instalar + video de prueba 2.5D
│   ├── setup-3d.md        instalar + video de prueba 3D
│   └── produccion.md      los 10 pasos para hacer un video
├── guias/
│   ├── 00-adn-viral.md    lo que tienen en común las referencias (9 reglas)
│   ├── estilo-2d.md       dirección de arte 2D
│   ├── estilo-2.5d.md     dirección de arte 2.5D
│   ├── estilo-3d.md       dirección de arte 3D
│   ├── kit-visual.md      campos de la capa pro en scenes.json
│   ├── guion.md           cómo escribir el guion de voz
│   └── checklist.md       revisión antes de entregar
├── kit/
│   ├── install.ts         conecta la capa al motor (se puede correr varias veces)
│   ├── inject.ts          mete el overlay en cada render
│   ├── check.ts           valida la capa pro de un video
│   ├── corrige.ts         corrige la transcripción con el guion
│   ├── voz-windows.ps1    voz del sistema desde guion.txt
│   └── overlay/           subtítulos, etiquetas, HUD, CTA (JS + CSS + fuente)
├── ejemplos/
│   ├── cafe-2d/           video completo de ejemplo 2D (guion, plan, mundo, escenas, storyboard)
│   ├── manana-25d/        video completo de ejemplo 2.5D (personaje ilustrado, yo del futuro, escenario)
│   └── barco-3d/          video completo de ejemplo 3D (piel holograma: tanque de agua, barco, balanza)
└── referencias/           fotogramas de los videos de referencia (Claude los mira antes de diseñar)
```

## Créditos y licencias

- **Motor:** [viral-claude-shorts](https://github.com/hans1801/viral-claude-shorts), de hans1801. No tiene licencia publicada, por eso **no se copia aquí**: este repo solo contiene archivos propios. Los setups lo descargan de un fork de GitHub ([Mindlab-IA/viral-claude-shorts](https://github.com/Mindlab-IA/viral-claude-shorts)) que conserva el enlace y el crédito al original; todo el mérito del motor es de su autor.
- **Aspecto cartoon 2.5D** del motor: MIT (mromidev), según el propio motor.
- **Fuente Montserrat:** SIL Open Font License 1.1 (`kit/overlay/OFL.txt`).
- **Este repo:** MIT (`LICENSE`).
