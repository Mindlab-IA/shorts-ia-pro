#!/usr/bin/env node
// shorts-ia-pro — valida la parte "pro" de scenes.json (look, hud, cta y callouts / chip / num / emph por escena).
//   uso: node kit-pro/kit/check.ts videos/<tema>      (DESPUÉS de node core/scenes.ts, que pone los tiempos)
// Revisa que cada referencia de tiempo exista, que nada quede fuera de la zona segura y que el video tenga sus piezas de retención.
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('uso: node kit-pro/kit/check.ts videos/<tema>'); process.exit(2); }
const E = JSON.parse(fs.readFileSync(path.join(path.resolve(dir), 'scenes.json'), 'utf8'));
const err: string[] = [], warn: string[] = [];
const S: any[] = E.scenes || [], D: number = E.duration;
if (!S.length || S[S.length - 1].t1 == null) { console.error('Primero corre: node core/scenes.ts ' + dir); process.exit(1); }
const keyT = (s: any, id: string) => (s.keys || []).find((k: any) => k.id === id)?.t;
const when = (ref: unknown, s: any, what: string): number | null => {
  if (ref == null) return null;
  if (typeof ref === 'number') { if (ref < 0 || ref > D) err.push(`${what}: ${ref}s está fuera del video (0–${D}s)`); return ref; }
  if (typeof ref !== 'string') { err.push(`${what}: tiempo no válido`); return null; }
  if (ref === 'end') return D;
  if (s && keyT(s, ref) != null) return keyT(s, ref);
  const [a, b] = ref.split('.'), sc = S.find((x) => x.id === a);
  if (sc && b && keyT(sc, b) != null) return keyT(sc, b);
  if (sc && !b) return sc.t0;
  err.push(`${what}: "${ref}" no es una tecla de la escena, ni "escena.tecla", ni una escena`); return null;
};
const SAFE = { l: 80, r: 1000, t: 160, b: 1600 };
if (!E.look) warn.push('sin "look": la capa pro está apagada (se verá el título del motor). Añade "look": { } para encenderla.');
else if (E.look.hl && !['select', 'pill', 'box'].includes(E.look.hl)) err.push(`look.hl "${E.look.hl}": usa select, pill o box`);
for (const s of S) {
  for (const [i, c] of (s.callouts || []).entries()) {
    const w = `${s.id}.callouts[${i}]`, t = when(c.at, s, w);
    if (!c.text) err.push(`${w}: falta "text"`);
    if (t != null && (t < s.t0 - 0.01 || t > s.t1 - 0.5)) err.push(`${w}: aparece en ${t}s, fuera de su escena o a menos de 0.5 s del corte`);
    const x = c.x ?? 540, y = c.y ?? 700, half = Math.max(String(c.text || '').length, String(c.sub || '').length * 0.62) * 13 + 40;
    if (x - half < SAFE.l || x + half > SAFE.r) warn.push(`${w}: puede salirse por los lados (x ${x}, texto largo): acórtalo o céntralo`);
    if (y - 130 < SAFE.t || y > SAFE.b) err.push(`${w}: y ${y} cae en la zona que tapa la app (y 290–1600)`);
  }
  if (s.chip) { const c = typeof s.chip === 'string' ? { text: s.chip } : s.chip; when(c.at, s, `${s.id}.chip`); if (String(c.text).length > 26) warn.push(`${s.id}.chip: más de 26 letras, puede no caber`); }
  if (s.num) { when(s.num.at, s, `${s.id}.num`); if (typeof s.num.to !== 'number') err.push(`${s.id}.num: "to" debe ser un número`); }
  if (s.highlight && E.look && !s.emph && !(s.title || '').toLowerCase().includes(String(s.highlight).toLowerCase())) warn.push(`${s.id}: highlight "${s.highlight}" no está en el título`);
}
const huds = [].concat(E.hud || []) as any[];
for (const [i, h] of huds.entries()) {
  const w = `hud[${i}]`;
  if (!['counter', 'timer', 'checklist', 'steps'].includes(h.kind)) err.push(`${w}: kind "${h.kind}" no existe (counter, timer, checklist, steps)`);
  when(h.from, null, w + '.from'); when(h.to, null, w + '.to');
  for (const c of h.changes || []) when(c.at, null, w + '.changes');
  for (const c of h.checks || []) if (c != null) when(c, null, w + '.checks');
  if ((h.kind === 'checklist' || h.kind === 'steps') && !(h.items || []).length) err.push(`${w}: falta "items"`);
  if (h.kind === 'steps' && (h.items || []).some((x: any) => String(x).length > 2)) warn.push(`${w}: "steps" es para letras o números cortos (E, F, M… o 1, 2, 3); para palabras usa "checklist"`);
}
if (E.cta) when((E.cta as any).at, null, 'cta');
// las piezas de retención que tienen TODOS los videos de referencia
if (E.look) {
  if (!huds.length) warn.push('sin "hud": los videos de referencia mantienen un marcador fijo (contador, timer, checklist o pasos). ¿Hay algo que se pueda contar?');
  if (!E.cta) warn.push('sin "cta": los videos de referencia cierran con "Envíaselo a…" o "Comenta…"');
  const W = (() => { try { const j = JSON.parse(fs.readFileSync(path.join(dir, 'words.json'), 'utf8')); return j.words || j; } catch { return [] as { t0: number }[]; } })();
  const bigAt = [].concat((E as any).big || []).map((b: any) => W[[].concat(b.w)[0]]?.t0).filter((t: any) => t != null) as number[];
  const withCallout = S.filter((s) => (s.callouts || []).length || s.chip || s.num || bigAt.some((t) => t >= s.t0 && t < s.t1)).length;
  if (withCallout < Math.ceil(S.length / 3)) warn.push(`solo ${withCallout} de ${S.length} escenas tienen etiqueta, sello o número: los de referencia ponen un dato en pantalla casi en cada idea`);
}
for (const w of warn) console.log('  aviso ', w);
if (err.length) { for (const e of err) console.log('  ERROR ', e); process.exit(1); }
console.log(`kit ok: ${S.length} escenas, ${huds.length} marcador(es), ${S.reduce((n, s) => n + (s.callouts || []).length, 0)} etiquetas${E.cta ? ', cierre' : ''}`);
