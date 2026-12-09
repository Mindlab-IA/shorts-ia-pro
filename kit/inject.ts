// shorts-ia-pro — se llama desde el adapter de cada estilo justo después de escribir project/index.html:
// copia la capa de gráficos (overlay.js, overlay.css y la fuente) al proyecto y la enlaza en la página.
// La capa solo se activa en los videos cuyo scenes.json trae "look" (ver guias/kit-visual.md).
import fs from 'node:fs';
import path from 'node:path';

const HERE = path.join(import.meta.dirname, 'overlay');

export function kitInject(proj: string): void {
  fs.copyFileSync(path.join(HERE, 'overlay.js'), path.join(proj, 'overlay.js'));
  fs.copyFileSync(path.join(HERE, 'overlay.css'), path.join(proj, 'overlay.css'));
  fs.copyFileSync(path.join(HERE, 'Montserrat.ttf'), path.join(proj, 'kp-montserrat.ttf'));
  const f = path.join(proj, 'index.html');
  let html = fs.readFileSync(f, 'utf8');
  if (!html.includes('overlay.css')) html = html.replace('</head>', '    <link rel="stylesheet" href="overlay.css" />\n  </head>');
  if (!html.includes('overlay.js')) html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, '    <script src="overlay.js"></script>\n  </body>');
  fs.writeFileSync(f, html);
}
