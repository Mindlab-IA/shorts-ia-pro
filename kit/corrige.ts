#!/usr/bin/env node
// shorts-ia-pro — corrige la ortografía de la transcripción con el texto del guion, conservando los tiempos.
//   uso: node kit-pro/kit/corrige.ts videos/<tema>        (después de transcribe.py y ANTES de analyze.ts)
//   lee  videos/<tema>/words.json  y  videos/<tema>/guion.txt (o script.json)
//   deja el original en words.whisper.json y reescribe words.json con las palabras del guion:
//   "Porque" -> "¿Por qué?", "Enviáselo" -> "Envíaselo", tildes, signos ¿ ¡ y mayúsculas, como las escribiste.
// Alinea las dos listas con programación dinámica (como un "diff" de palabras): igual o parecida = se reemplaza;
// una palabra oída que en el guion son dos (o al revés) se parte o se une repartiendo su tiempo.
// Lo que la voz dijo y no está en el guion se queda como lo oyó Whisper.
import fs from 'node:fs';
import path from 'node:path';

interface Word { w: string; t0: number; t1: number }
const dir = process.argv[2];
if (!dir) { console.error('uso: node kit-pro/kit/corrige.ts videos/<tema>'); process.exit(2); }
const R = path.resolve(dir), wf = path.join(R, 'words.json');
const J = JSON.parse(fs.readFileSync(fs.existsSync(path.join(R, 'words.whisper.json')) ? path.join(R, 'words.whisper.json') : wf, 'utf8'));
let text = '';
if (fs.existsSync(path.join(R, 'guion.txt'))) text = fs.readFileSync(path.join(R, 'guion.txt'), 'utf8');
else if (fs.existsSync(path.join(R, 'script.json'))) text = JSON.parse(fs.readFileSync(path.join(R, 'script.json'), 'utf8')).lines.map((l: { text: string }) => l.text).join(' ');
else { console.log('no hay guion.txt ni script.json: words.json se queda como está'); process.exit(0); }

const H: Word[] = J.words;                                   // lo que se oyó
const G = text.split(/\s+/).filter(Boolean);                  // lo que está escrito
const n = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');
const lev = (a: string, b: string) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const sim = (a: string, b: string) => { const x = n(a), y = n(b); if (!x || !y) return x === y ? 1 : 0; return 1 - lev(x, y) / Math.max(x.length, y.length); };
// coste de emparejar; > 0.6 de parecido cuenta como la misma palabra
const sub = (a: string, b: string) => { const s = sim(a, b); return s >= 0.6 ? 1 - s : 2.5; };
const GAP = 1.2;
const N = H.length, M = G.length, INF = 1e9;
const C = Array.from({ length: N + 1 }, () => new Array(M + 1).fill(INF)), B: string[][] = Array.from({ length: N + 1 }, () => new Array(M + 1).fill(''));
C[0][0] = 0;
for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) {
  const c = C[i][j]; if (c >= INF) continue;
  const go = (ii: number, jj: number, cost: number, op: string) => { if (ii <= N && jj <= M && c + cost < C[ii][jj]) { C[ii][jj] = c + cost; B[ii][jj] = op; } };
  if (i < N && j < M) go(i + 1, j + 1, sub(H[i].w, G[j]), 'm');
  if (i < N) go(i + 1, j, GAP, 'h');                                                              // oído, no escrito
  if (j < M) go(i, j + 1, GAP, 'g');                                                              // escrito, no oído
  if (i < N && j + 1 < M && n(H[i].w) === n(G[j]) + n(G[j + 1])) go(i + 1, j + 2, 0.1, 's');     // "porque" = "¿Por" + "qué?"
  if (i + 1 < N && j < M && n(H[i].w) + n(H[i + 1].w) === n(G[j])) go(i + 2, j + 1, 0.1, 'j');  // "a" + "dónde" = "adónde"
}
const out: Word[] = []; let i = N, j = M, fixed = 0;
const steps: [string, number, number][] = [];
while (i > 0 || j > 0) { const op = B[i][j]; steps.push([op, i, j]); if (op === 'm') { i--; j--; } else if (op === 'h') i--; else if (op === 'g') j--; else if (op === 's') { i--; j -= 2; } else { i -= 2; j--; } }
for (const [op, ii, jj] of steps.reverse()) {
  if (op === 'm') { const h = H[ii - 1], g = G[jj - 1]; if (sub(h.w, g) < 2) { if (h.w !== g) fixed++; out.push({ w: g, t0: h.t0, t1: h.t1 }); } else out.push(h); }
  else if (op === 'h') out.push(H[ii - 1]);
  else if (op === 's') { const h = H[ii - 1], m = +(h.t0 + (h.t1 - h.t0) * 0.5).toFixed(3); out.push({ w: G[jj - 2], t0: h.t0, t1: m }, { w: G[jj - 1], t0: m, t1: h.t1 }); fixed++; }
  else if (op === 'j') { const a = H[ii - 2], b = H[ii - 1]; out.push({ w: G[jj - 1], t0: a.t0, t1: b.t1 }); fixed++; }
}
if (!fs.existsSync(path.join(R, 'words.whisper.json'))) fs.copyFileSync(wf, path.join(R, 'words.whisper.json'));
fs.writeFileSync(wf, JSON.stringify({ ...J, text: out.map((w) => w.w).join(' '), words: out }, null, 1));
console.log(`words.json corregido con el guion: ${fixed} palabra(s) cambiadas, ${out.length} palabras (antes ${N}). Original: words.whisper.json`);
