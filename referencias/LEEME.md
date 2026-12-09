# Referencias

Fotogramas (contact sheets) de los 10 videos de referencia, creados por Mindlab IA: `Ejemplo1_sheet1.jpg` … `Ejemplo10_sheet1.jpg` (el 1 tiene dos hojas). Cada hoja es una rejilla de fotogramas tomados cada pocos segundos, de izquierda a derecha y de arriba abajo.

Claude los mira antes de diseñar cada video (lo pide `CLAUDE.md`) para clavar el acabado: tamaño y posición de los subtítulos, qué tan oscuro es el fondo, el brillo de los colores, cómo se ven las etiquetas y el marcador fijo. Lo que se aprendió de ellos está escrito en `guias/00-adn-viral.md` y en las guías de estilo.

## Añadir más referencias

Pon el video en esta carpeta (los `.mp4` no se suben, solo su hoja) y crea su hoja con ffmpeg: 4×4 fotogramas, uno cada 2 segundos.

```powershell
ffmpeg -i Ejemplo11.mp4 -vf "fps=1/2,scale=270:-1,tile=4x4" -frames:v 1 Ejemplo11_sheet1.jpg
```

O pídeselo a Claude: "añade este video a mis referencias".
