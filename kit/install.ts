#!/usr/bin/env node
// shorts-ia-pro — instala la capa mejorada encima del motor (github.com/hans1801/viral-claude-shorts).
//   uso (desde la carpeta del motor, con este repo clonado dentro como kit-pro/):  node kit-pro/kit/install.ts
// Es seguro repetirlo: cada cambio lleva una marca y no se aplica dos veces. Hace 4 cosas:
//   1. CLAUDE.md: guarda el original como CLAUDE.original.md y pone el de kit-pro (el proceso mejorado).
//   2. Conecta la capa de gráficos (kit/inject.ts) en los adapters de flat2d y 3d (2.5d_cartoon usa el de 3d).
//   3. Windows: el adapter de flat2d llama a hyperframes.cmd sin shell (falla con EINVAL); le añade shell en win32.
//   4. Le dice a git del motor que ignore kit-pro/ (es su propio repositorio).
import fs from 'node:fs';
import path from 'node:path';

const KIT = path.resolve(import.meta.dirname, '..');            // .../kit-pro
const ROOT = path.resolve(KIT, '..');                            // la carpeta del motor
const rel = path.relative(ROOT, path.join(KIT, 'kit', 'inject.ts')).split(path.sep).join('/');
const done: string[] = [], skip: string[] = [];
if (!fs.existsSync(path.join(ROOT, 'core', 'scenes.ts'))) { console.error(`No encuentro el motor en ${ROOT}: clona este repo DENTRO de la carpeta viral-claude-shorts, como kit-pro/.`); process.exit(1); }

// 1. CLAUDE.md
const claude = path.join(ROOT, 'CLAUDE.md'), mine = fs.readFileSync(path.join(KIT, 'CLAUDE.md'), 'utf8');
if (!fs.existsSync(path.join(ROOT, 'CLAUDE.original.md')) && fs.existsSync(claude)) fs.copyFileSync(claude, path.join(ROOT, 'CLAUDE.original.md'));
if (!fs.existsSync(claude) || fs.readFileSync(claude, 'utf8') !== mine) { fs.writeFileSync(claude, mine); done.push('CLAUDE.md (el original quedó en CLAUDE.original.md)'); } else skip.push('CLAUDE.md');

// 2 y 3. adapters
for (const style of ['flat2d', '3d']) {
  const f = path.join(ROOT, 'styles', style, 'adapter.ts');
  if (!fs.existsSync(f)) { skip.push(`styles/${style} (no existe)`); continue; }
  let src = fs.readFileSync(f, 'utf8'); const before = src;
  if (!src.includes('kitInject')) {
    const imp = `import { kitInject } from '../../${rel}';   // shorts-ia-pro\n`;
    src = src.replace(/(import type \{ Adapter[^\n]*\n)/, `$1${imp}`);
    src = src.replace(/fs\.writeFileSync\(path\.join\(PROJ, 'index\.html'\), html\);/, `fs.writeFileSync(path.join(PROJ, 'index.html'), html);\n    kitInject(PROJ);   // shorts-ia-pro: capa de gráficos`);
    if (!src.includes('kitInject(PROJ)')) { console.error(`No pude conectar la capa en styles/${style}/adapter.ts (el motor cambió): avisa a Claude.`); process.exit(1); }
  }
  if (style === 'flat2d' && !/shell: process\.platform === 'win32'/.test(src))
    src = src.replace(/encoding: 'utf8', maxBuffer: 1 << 26, \.\.\.o \}/, "encoding: 'utf8', maxBuffer: 1 << 26, shell: process.platform === 'win32', ...o }");
  if (src !== before) { fs.writeFileSync(f, src); done.push(`styles/${style}/adapter.ts`); } else skip.push(`styles/${style}/adapter.ts`);
}

// 4. git ignora kit-pro/
const ex = path.join(ROOT, '.git', 'info', 'exclude');
if (fs.existsSync(path.dirname(ex))) {
  const cur = fs.existsSync(ex) ? fs.readFileSync(ex, 'utf8') : '';
  if (!cur.includes('kit-pro/')) { fs.appendFileSync(ex, '\n# shorts-ia-pro\nkit-pro/\nCLAUDE.original.md\n'); done.push('.git/info/exclude'); }
}
console.log('shorts-ia-pro instalado.');
for (const d of done) console.log('  hecho      ' + d);
for (const s of skip) console.log('  ya estaba  ' + s);
