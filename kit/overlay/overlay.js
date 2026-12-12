// =====================================================================
//  shorts-ia-pro — overlay (capa de gráficos). Corre en el navegador, DESPUÉS de que el motor registró su timeline:
//    window.__timelines.main = buildTimeline();   <- el motor (flat2d, 3d o 2.5d_cartoon)
//    <script src="overlay.js">                     <- esto: añade sus animaciones al MISMO timeline
//  Se activa solo si scenes.json trae "look" (así los ejemplos originales no cambian).
//  Todo vive en el timeline (tiempos absolutos del video): nada de relojes ni Math.random, igual que el motor.
//  Formato completo de "look", "hud", "cta" y de "callouts" / "chip" / "num" / "emph" por escena: guias/kit-visual.md
// =====================================================================
(function () {
  const tl = window.__timelines && window.__timelines.main;
  if (!tl || typeof SCENES === 'undefined' || !SCENES.look) return;
  const P = SCENES, D = P.duration, S = P.scenes;
  // look.mode = 'explica': videos que enseñan algo (pasos, tutoriales). Fondo claro neutro, letra oscura, acento rojo,
  // subtítulo alineado a la izquierda con la palabra clave en cursiva de color, títulos grandes con número de paso.
  const EXPLICA = (P.look || {}).mode === 'explica';
  const L = Object.assign({ captions: 'karaoke', hl: 'select', capTop: 300, capSize: 64, maxWords: 4, maxChars: 24,
    ink: '#ffffff', dim: 'rgba(255,255,255,0.42)', accent: '#4da3ff', pill: '#ffc83d', pillText: '#1b1f2e', light: false, capBg: 'word' }, EXPLICA ? { light: true, hl: 'serif', accent: '#e0322f', capBg: false, capAlign: 'left', capSize: 58, capTop: 300, maxWords: 6, maxChars: 30, beat: false } : {}, P.look);
  if (L.light) { L.ink = P.look.ink || '#14161f'; L.dim = P.look.dim || 'rgba(20,22,31,0.38)'; }
  if (L.capBg && !L.light && !(P.look || {}).dim) L.dim = L.capBg === 'word' ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.55)';   // sobre la caja oscura, lo que falta por decir se lee mejor
  const root = document.getElementById('root');
  root.classList.add('kp-on'); if (EXPLICA) root.classList.add('kp-explica');
  const css = root.style;
  css.setProperty('--kp-accent', L.accent); css.setProperty('--kp-pill', L.pill); css.setProperty('--kp-pill-text', L.pillText);
  css.setProperty('--kp-cap-top', L.capTop + 'px'); if (typeof L.capBg === 'string' && L.capBg !== 'word') css.setProperty('--kp-cap-bg', L.capBg);
  const wordBg = L.capBg === 'word', lineBg = !!L.capBg && !wordBg; css.setProperty('--kp-cap-size', L.capSize + 'px');
  const layer = document.createElement('div'); layer.id = 'kp'; root.appendChild(layer);
  const el = (cls, html, parent) => { const e = document.createElement('div'); e.className = cls; if (html != null) e.innerHTML = html; (parent || layer).appendChild(e); return e; };
  // ---- golpe de luz en cada cambio de idea (look.beat): la cámara no corta, pero el ojo nota que empieza algo nuevo.
  //      También es lo que mide el revisor ("visible scene changes"). false lo apaga; { "color", "power", "skip": [ids] } lo ajusta.
  if (L.beat !== false) {
    const B = Object.assign({ color: "255,244,220", power: 0.32, skip: [] }, typeof L.beat === "object" ? L.beat : {});
    for (const s of S.slice(1)) {
      if (B.skip.includes(s.id)) continue;
      const f = document.createElement("div"); f.className = "kp-beat"; layer.insertBefore(f, layer.firstChild);
      f.style.background = "radial-gradient(ellipse 75% 60% at 50% 48%, rgba(" + B.color + ",1) 0%, rgba(" + B.color + ",0.55) 45%, rgba(" + B.color + ",0) 80%)";
      tl.fromTo(f, { autoAlpha: 0 }, { autoAlpha: B.power, duration: 0.07, ease: "none", immediateRender: false }, Math.max(0, s.t0 - 0.07));
      tl.to(f, { autoAlpha: 0, duration: 0.26, ease: "power2.out" }, s.t0);
    }
  }
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const norm = (w) => String(w).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ%$]/g, '');
  const TONES = { red: '#e5484d', blue: '#4da3ff', green: '#3ccf91', gold: '#ffc83d', pink: '#ff4d8d', purple: '#8b6cff', white: '#ffffff', orange: '#ff8a3d' };
  const tone = (t, d) => TONES[t] || t || d;

  // ---- tiempos: un número (segundos absolutos), "idDeTecla" (de la escena), "escena.tecla", o "escena" (su inicio)
  const sceneOf = (id) => S.find((s) => s.id === id);
  const keyT = (s, id) => { const k = (s.keys || []).find((k) => k.id === id); return k ? k.t : null; };
  const when = (ref, s, fb) => {
    if (typeof ref === 'number') return ref;
    if (typeof ref === 'string') {
      if (s) { const k = keyT(s, ref); if (k != null) return k; }
      const [a, b] = ref.split('.'); const sc = sceneOf(a);
      if (sc && b) { const k = keyT(sc, b); if (k != null) return k; }
      if (sc && !b) return sc.t0;
      if (ref === 'end') return D;
    }
    return fb;
  };
  const show = (e, t, d = 0.14) => tl.fromTo(e, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, immediateRender: false }, Math.max(0, t));
  const hide = (e, t, d = 0.1) => tl.fromTo(e, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, immediateRender: false }, t);
  const pop = (e, t, from = 0.6) => { show(e, t, 0.12); tl.fromTo(e, { scale: from }, { scale: 1, duration: 0.38, ease: 'back.out(2.2)', immediateRender: false }, t); };

  // ================= 0. PALABRAS GRANDES (P.big) =================
  // En las frases que más pegan, en vez del subtítulo normal salen las palabras GRANDES con golpe.
  // big: [{ "w": [desde, hasta] (índices de palabra de words.json, incluidos), "text": "EL TRABAJO", "tone": "blue",
  //         "y": 820, "size": 150, "group": "dia" }] (rectas; "tilt" solo si se pide). Las palabras de ese tramo no salen en el subtítulo.
  // Los del mismo "group" se quedan y se apilan hasta que termina el grupo; si no, cada uno se va al acabar su tramo.
  const WW = (typeof WORDS !== 'undefined' && WORDS.length) ? WORDS : [];
  const BIG = [].concat(P.big || []).map((b) => { const r = [].concat(b.w); return Object.assign({}, b, { a: r[0], b: r[r.length - 1] }); }).filter((b) => WW[b.a] && WW[b.b]);
  const bigHide = new Set(); BIG.forEach((b) => { for (let i = b.a; i <= b.b; i++) bigHide.add(i); });
  BIG.forEach((b, i) => {
    const t = Math.max(0, WW[b.a].t0 - 0.06);
    const sameGroup = (o) => b.group && o.group === b.group;
    const lastOfGroup = BIG.filter(sameGroup).reduce((m, o) => Math.max(m, WW[o.b].t1), WW[b.b].t1);
    const next = BIG.slice(i + 1).find((o) => !sameGroup(o));
    let until = typeof b.until === 'number' ? b.until : (b.group ? lastOfGroup : WW[b.b].t1) + 0.45;
    if (next) until = Math.min(until, WW[next.a].t0 - 0.08);
    // y se va cuando vuelve el subtítulo normal (la siguiente palabra que no es grande), para no encimarse con él
    const lastIdx = BIG.filter(sameGroup).reduce((m, o) => Math.max(m, o.b), b.b);
    let nw = lastIdx + 1; while (nw < WW.length && bigHide.has(nw)) nw++;
    if (nw < WW.length && !(next && next.a === nw)) until = Math.min(until, Math.max(WW[nw].t0 - 0.12, lastOfGroup + 0.15));
    until = Math.min(until, D); b._until = until;
    const isTitle = (b.style || (EXPLICA ? 'title' : 'big')) === 'title';
    const txt = esc(b.text).replace(/\n/g, '<br>').replace(/\*([^*]+)\*/g, '<span class="ac">$1</span>');
    const e = el('kp-big' + (isTitle ? ' title' : ''), (isTitle && b.kicker ? '<div class="kk">// ' + esc(b.kicker) + '</div>' : '') + '<div class="row"><div class="tx">' + txt + '</div>' + (isTitle && b.badge != null ? '<div class="bd">' + esc(b.badge) + '</div>' : '') + '</div>');
    e.style.top = (b.y ?? 860) + 'px'; e.style.fontSize = (b.size ?? 140) + 'px'; e.style.setProperty('--tone', tone(b.tone, TONES.gold));
    const tilt = b.tilt ?? 0;   // derechas, como en las referencias
    if (isTitle) { const row = e.querySelector('.row'); let fz = parseFloat(getComputedStyle(e).fontSize) || 100; while (row && row.scrollWidth > 960 && fz > 40) { fz -= 4; e.style.fontSize = fz + 'px'; } }   // el título de paso cabe en una línea
    tl.set(e, isTitle ? { xPercent: 0, yPercent: -50, x: 0, transformOrigin: '0% 50%' } : { xPercent: -50, yPercent: -50, x: 0, transformOrigin: '50% 50%' }, 0);
    show(e, t, 0.05);
    tl.fromTo(e, { scale: 1.6, rotation: tilt }, { scale: 1, rotation: tilt, duration: 0.28, ease: 'back.out(2)', immediateRender: false }, t);
    if (until < D) tl.to(e, { scale: 0.6, autoAlpha: 0, duration: 0.14, ease: 'power2.in', immediateRender: false }, until - 0.14);
  });

  // ================= 1. SUBTÍTULOS KARAOKE =================
  if (L.captions !== 'off') {
    // las palabras: las de la voz (WORDS) o, sin voz, el título de cada escena repartido en su tiempo
    let W = (typeof WORDS !== 'undefined' && WORDS.length) ? WORDS.map((w, i) => ({ w: w.w, t0: w.t0, t1: w.t1, i })).filter((w) => !bigHide.has(w.i)) : [];
    if (!W.length) for (const s of S) {
      const ws = (s.say || s.title || '').split(/\s+/).filter(Boolean), span = Math.max(0.6, (s.t1 - s.t0) - 0.7), step = span / Math.max(1, ws.length);
      ws.forEach((w, i) => W.push({ w, t0: s.t0 + 0.15 + i * step, t1: s.t0 + 0.15 + (i + 0.85) * step }));
    }
    // palabras clave: el highlight de cada escena + su lista "emph" + la lista global look.emph (se marcan SOLO dentro de su escena)
    const sceneAt = (t) => S.find((s) => t >= s.t0 - 0.3 && t < s.t1) || S[S.length - 1];
    const emphOf = (s) => new Set([s.highlight, ...(s.emph || []), ...(L.emph || [])].filter(Boolean).map(norm));
    // trozos de 1-2 líneas: corta en pausas, puntuación, cambio de escena o al llenarse
    const chunks = []; let cur = [];
    W.forEach((w, i) => {
      const prev = W[i - 1];
      const brk = prev && (cur.length >= L.maxWords || (cur.map((x) => x.w).join(' ') + ' ' + w.w).length > L.maxChars
        || w.t0 - prev.t1 >= 0.32 || /[.?!:…]$/.test(prev.w) || (/[,;]$/.test(prev.w) && cur.length >= 2)
        || sceneAt(w.t0) !== sceneAt(prev.t0));
      if (brk && cur.length) { chunks.push(cur); cur = []; }
      cur.push(w);
    });
    if (cur.length) chunks.push(cur);
    chunks.forEach((c, i) => {
      const s = sceneAt(c[0].t0), em = emphOf(s), next = chunks[i + 1];
      const pb = BIG.filter((b) => WW[b.a].t0 < c[0].t0).pop();   // si acaba de salir una palabra grande, el subtítulo espera a que se vaya
      const t0 = Math.max(0, c[0].t0 - 0.1, pb && pb._until < c[c.length - 1].t1 ? pb._until : 0), nb = BIG.find((b) => WW[b.a].t0 > c[c.length - 1].t0);
      const tEnd = Math.min(next ? next[0].t0 - 0.1 : D, c[c.length - 1].t1 + 0.9, nb ? WW[nb.a].t0 - 0.08 : D);   // la palabra grande entra sola
      const box = el('kp-cap kp-hl-' + L.hl + (L.capAlign === 'left' ? ' left' : '') + (L.light ? ' light' : '') + (lineBg ? ' bg' : '') + (wordBg ? ' wbg' : ''));
      const line = lineBg ? el('kp-capin', '', box) : box;   // la caja de fondo abraza solo el texto
      show(box, t0, 0.1);
      tl.fromTo(box, { y: 16 }, { y: 0, duration: 0.18, ease: 'power3.out', immediateRender: false }, t0);
      if (next || tEnd < D) hide(box, Math.max(t0 + 0.12, tEnd - 0.06), 0.06);
      c.forEach((w, wi) => {
        const isHl = em.has(norm(w.w)) && norm(w.w).length > 1;
        const sp = el('kp-w' + (isHl ? ' hl' : ''), (isHl ? '<span class="kp-sel"></span>' : (wordBg ? '<span class="kp-now"></span>' : '')) + '<span class="kp-t">' + esc(w.w) + '</span>', line);
        const to = isHl && L.hl === 'pill' ? L.pillText : L.ink;
        tl.fromTo(sp, { color: L.dim }, { color: to, duration: 0.07, immediateRender: false }, Math.max(t0, w.t0 - 0.03));
        if (wordBg && !isHl) {   // fondo solo en la palabra que se está diciendo
          const now = sp.querySelector('.kp-now'), nx = c[wi + 1];
          const on = Math.max(t0, w.t0 - 0.03), off = nx ? Math.max(on + 0.08, nx.t0 - 0.03) : Math.max(on + 0.08, Math.min(w.t1 + 0.25, tEnd - 0.06));
          tl.fromTo(now, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.08, ease: 'back.out(2)', immediateRender: false }, on);
          tl.to(now, { opacity: 0, duration: 0.06, immediateRender: false }, off);
        }
        if (isHl) {
          const sel = sp.querySelector('.kp-sel');
          tl.fromTo(sel, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.2, ease: 'back.out(2.5)', immediateRender: false }, Math.max(t0, w.t0 - 0.04));
          if (L.hl === 'pill') tl.fromTo(sp, { textShadow: '0 3px 10px rgba(0,0,0,0.55)' }, { textShadow: '0 0 0 rgba(0,0,0,0)', duration: 0.05, immediateRender: false }, w.t0);
        }
      });
    });
  }

  // ================= 1b. KICKER por escena (modo explicativo): "// paso 2 · la carpeta" encima del subtítulo =================
  for (const s of S) if (s.kicker) { const e = el('kp-kicker' + (L.light ? ' light' : ''), '// ' + esc(s.kicker)); e.style.top = (L.capTop - 62) + 'px'; show(e, s.t0, 0.12); if (s.t1 < D) hide(e, s.t1 - 0.06, 0.06); }

  // ================= 2. POR ESCENA: etiquetas, sello, número =================
  // el cierre (cta) ocupa la franja de abajo: la píldora que siga visible se va justo antes
  const ctaT = P.cta ? when((typeof P.cta === "string" ? {} : P.cta).at, null, Math.max(0, D - 3)) : Infinity;
  for (const s of S) {
    const end = s.t1 - 0.04;
    for (const c of s.callouts || []) {
      const t = when(c.at, s, s.t0 + 0.35), until = when(c.until, s, end);
      const e = el('kp-call ' + (c.arrow || 'down'), '<div class="in"><div class="ti">' + esc(c.text) + '</div>' + (c.sub ? '<div class="su">' + esc(c.sub) + '</div>' : '') + '</div><div class="ar"></div>');
      e.style.left = (c.x ?? 540) + 'px'; e.style.top = (c.y ?? 700) + 'px'; e.style.setProperty('--tone', tone(c.tone, TONES.red));
      tl.set(e, { transformOrigin: c.arrow === 'up' ? '50% 0%' : '50% 100%', xPercent: -50, yPercent: c.arrow === 'up' ? 0 : -100, x: 0, y: 0 }, 0);
      pop(e, t, 0.5);
      if (until < D) hide(e, until - 0.08, 0.08);
    }
    if (s.chip) {
      const c = typeof s.chip === 'string' ? { text: s.chip } : s.chip;
      const t = when(c.at, s, s.t0 + 0.5);
      let until = when(c.until, s, end);
      if (c.y == null && ctaT > t && ctaT < until) until = ctaT;
      const e = el('kp-chip' + (c.glow ? ' glow' : ''), esc(c.text));
      const bg = tone(c.tone, TONES.gold);
      e.style.setProperty('--bg', bg); e.style.setProperty('--fg', c.glow ? bg : (c.tone === 'red' || c.tone === 'green' || c.tone === 'blue' ? '#fff' : '#14161f'));
      e.style.top = (c.y ?? 1420) + 'px';
      tl.set(e, { xPercent: -50, x: 0, transformOrigin: '50% 50%' }, 0);
      tl.fromTo(e, { rotation: -6 }, { rotation: c.tilt ?? -2, duration: 0.35, ease: 'back.out(3)', immediateRender: false }, t);
      pop(e, t, 1.6);
      if (until < D) hide(e, until - 0.08, 0.08);
    }
    if (s.num) {
      const n = s.num, t = when(n.at, s, s.t0 + 0.4), dur = n.dur ?? 1.2, until = when(n.until, s, end);
      const e = el('kp-num', '<span class="v"></span>' + (n.label ? '<span class="lb">' + esc(n.label) + '</span>' : ''));
      e.style.top = (n.y ?? 720) + 'px'; e.style.setProperty('--tone', tone(n.tone, TONES.gold));
      tl.set(e, { xPercent: -50, x: 0 }, 0);
      const v = e.querySelector('.v'), dec = n.decimals ?? 0;
      const fmt = (x) => (n.prefix || '') + Number(x).toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: n.sep !== false }).replace(/ /g, '.') + (n.suffix || '');
      v.textContent = fmt(n.from ?? 0);
      const o = { x: n.from ?? 0 };
      pop(e, t, 0.7);
      tl.fromTo(o, { x: n.from ?? 0 }, { x: n.to, duration: dur, ease: 'power2.out', immediateRender: false, onUpdate: () => { v.textContent = fmt(o.x); } }, t);
      if (until < D) hide(e, until - 0.08, 0.08);
    }
  }

  // ================= 3. MARCADOR FIJO (HUD): counter | timer | checklist | steps =================
  for (const h of [].concat(P.hud || [])) {
    const t0 = when(h.from, null, 0.2);
    let t1 = when(h.to, null, D);
    // timer y checklist viven en la franja de abajo, la misma del cierre: se retiran cuando entra el cta
    if ((h.kind === "timer" || h.kind === "checklist") && (h.y == null || h.y > 1100) && ctaT > t0 && ctaT < t1) t1 = ctaT - 0.05;
    if (h.kind === 'counter') {
      const vals = [{ t: t0, v: h.start ?? '0' }, ...(h.changes || []).map((c) => ({ t: when(c.at, null, t0), v: c.value }))].sort((a, b) => a.t - b.t);
      const e = el('kp-hud counter', (h.icon ? '<span>' + esc(h.icon) + '</span>' : '') + '<span>' + esc(h.label || '') + '</span><span class="v">' + vals.map((x) => '<span>' + esc(x.v) + '</span>').join('') + '</span>');
      if (h.color) e.style.setProperty('--kp-hud', tone(h.color));
      if (h.x != null) e.style.left = h.x + 'px'; if (h.y != null) e.style.top = h.y + 'px';
      const spans = e.querySelectorAll('.v span'), vbox = e.querySelector('.v');
      vbox.style.minWidth = (Math.max(...vals.map((x) => String(x.v).length)) * 0.68 + 0.2) + 'em';   // reserva el ancho del valor más largo
      vals.forEach((x, i) => {
        tl.set(spans[i], { autoAlpha: 1 }, x.t);
        if (i) { tl.set(spans[i - 1], { autoAlpha: 0 }, x.t); tl.fromTo(vbox, { scale: 1.6 }, { scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, x.t); }
      });
      show(e, t0, 0.2); if (t1 < D) hide(e, t1, 0.15);
    } else if (h.kind === 'timer') {
      // cuenta atrás (o adelante con rate>0): value = start + rate * (t - t0)
      const e = el('kp-hud timer', '<div class="ic"></div><div><div class="lb">' + esc(h.label || 'TIEMPO') + '</div><div class="v"></div></div>');
      if (h.y != null) e.style.top = h.y + 'px';
      tl.set(e, { xPercent: -50, x: 0 }, 0);
      const v = e.querySelector('.v'), start = h.start ?? 60, rate = h.rate ?? -1, warn = h.warn ?? 10, stop = h.stopAt != null ? when(h.stopAt, null, t1) : t1;
      const paint = (t) => {
        const tt = Math.min(Math.max(t, t0), stop), x = Math.max(0, start + rate * (tt - t0)), m = Math.floor(x / 60), sec = Math.floor(x % 60);
        v.textContent = m + ':' + String(sec).padStart(2, '0');
        e.style.color = x <= 0.5 ? '#ff4d6d' : x <= warn ? '#ffc83d' : (h.color ? tone(h.color) : '#fff');
      };
      paint(0);
      const o = { t: 0 };
      tl.fromTo(o, { t: 0 }, { t: D, duration: D, ease: 'none', immediateRender: false, onUpdate: () => paint(o.t) }, 0);
      show(e, t0, 0.2); if (t1 < D) hide(e, t1, 0.15);
    } else if (h.kind === 'checklist' || h.kind === 'steps') {
      const items = h.items || [];
      const e = el('kp-hud ' + h.kind, items.map((x, i) => h.kind === 'steps' ? '<div class="it">' + esc(x) + '</div>' : '<div class="it"><span class="n">' + (i + 1) + '</span><span>' + esc(x) + '</span></div>').join(''));
      if (h.kind === 'steps') { e.style.top = (h.y ?? 470) + 'px'; tl.set(e, { xPercent: -50, x: 0 }, 0); } else if (h.y != null) e.style.top = h.y + 'px';
      const its = e.querySelectorAll('.it');
      (h.checks || []).forEach((ref, i) => {
        if (!its[i] || ref == null) return;
        const t = when(ref, null, D + 1);
        const n = its[i].querySelector('.n');
        if (n) tl.set(n, { backgroundColor: '#3ccf91', color: '#08130d' }, t);
        tl.set(its[i], h.kind === 'steps' ? { backgroundColor: '#3ccf91', color: '#08130d', boxShadow: '0 0 14px #3ccf91' } : { borderColor: '#3ccf91' }, t);
        tl.fromTo(its[i], { scale: 1.18 }, { scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, t);
      });
      show(e, t0, 0.2); if (t1 < D) hide(e, t1, 0.15);
    }
  }

  // ================= 4. CIERRE (CTA): "Envíaselo a…" / "Comenta…" =================
  if (P.cta) {
    const c = typeof P.cta === 'string' ? { text: P.cta } : P.cta;
    const t = when(c.at, null, Math.max(0, D - 3));
    const icon = { send: '➤', comment: '💬', follow: '＋', save: '🔖' }[c.icon || 'send'] || c.icon || '';
    const e = el('kp-cta', '<span class="ic">' + esc(icon) + '</span><span>' + (c.html || esc(c.text)) + '</span>');
    if (c.y != null) e.style.top = c.y + 'px';
    tl.set(e, { xPercent: -50, x: 0 }, 0);
    show(e, t, 0.15);
    tl.fromTo(e, { y: 120 }, { y: 0, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, t);
  }
})();
