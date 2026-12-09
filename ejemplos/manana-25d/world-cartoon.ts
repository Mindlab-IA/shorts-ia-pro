// ¿Por qué dejas todo para mañana? — el mundo 2.5D (prefijo mn): el cuarto de Leo de noche y un escenario oscuro.
// Personajes ilustrados propios (who: { key, draw }) con el acabado de guias/estilo-2.5d.md. Todo se posa desde t.
type MnV3 = [number, number, number];
const MN: { st?: ReturnType<typeof CT.stage>; phone?: THREE.Object3D } = {};
const mnC = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mnE = (x: number) => { x = mnC(x); return x * x * (3 - 2 * x); };
const mnOut = (x: number) => 1 - Math.pow(1 - mnC(x), 3);
const mnBack = (x: number) => { x = mnC(x); const c = 2.0; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const mnL = (a: number, b: number, u: number) => a + (b - a) * u;
const mnL3 = (a: MnV3, b: MnV3, u: number): MnV3 => [mnL(a[0], b[0], u), mnL(a[1], b[1], u), mnL(a[2], b[2], u)];
const mnQ = (x: number, n: number) => Math.round(x * n) / n;
// tiempos de las palabras (las tomas de prueba no tienen escenas: usan el valor por defecto)
const mnK = (scene: string, key: string, fb: number): number => {
  try { const s = SCENES.scenes.find((x) => x.id === scene); const k = (s?.keys || []).find((k) => k.id === key) as { t?: number } | undefined; return k?.t ?? fb; } catch { return fb; }
};
const mnT0 = (scene: string, fb: number): number => { try { return SCENES.scenes.find((x) => x.id === scene)?.t0 ?? fb; } catch { return fb; } };

// ================= personajes =================
type MnExpr = 'neutral' | 'smile' | 'nervous' | 'shock' | 'relief' | 'grin';
type MnArms = 'desk' | 'push' | 'phone' | 'write' | 'up';
interface MnPose { expr: MnExpr; arms: MnArms; look?: number; stand?: boolean; pal?: number; future?: boolean; dim?: boolean; blink?: boolean }
// paletas: 0 = Leo; 1-4 = la fila de adultos. hair: tupé, largo, moño, corto, rizos
const MN_PAL = [
  { top: '#f2b53c', topSh: '#b9741f', skin: '#f3c39d', skinSh: '#d9926d', hair: '#3a2418', hairHi: '#6b4430', pants: '#33405e', style: 'tuft' },
  { top: '#2fb5a3', topSh: '#16766c', skin: '#c98e6a', skinSh: '#9c6345', hair: '#17141c', hairHi: '#3b3446', pants: '#2d2a3d', style: 'long' },
  { top: '#ff7a6b', topSh: '#c4473e', skin: '#f6d2b5', skinSh: '#e0a487', hair: '#c4622d', hairHi: '#e88a4e', pants: '#3b3355', style: 'bun' },
  { top: '#8b6cff', topSh: '#5a3fc2', skin: '#a8735a', skinSh: '#7c4f3b', hair: '#8f8d99', hairHi: '#b9b7c4', pants: '#2a2838', style: 'short' },
  { top: '#56c26b', topSh: '#2f8a44', skin: '#f0c8a0', skinSh: '#d39a72', hair: '#e8c35a', hairHi: '#f7de8e', pants: '#34405a', style: 'curly' },
];
const MN_FUT = { top: '#6f8fc0', topSh: '#3f5a8a', skin: '#c3d3ec', skinSh: '#8ea4c9', hair: '#34466b', hairHi: '#5a719c', pants: '#2c3b5e', style: 'tuft' };
const mnDark = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16); const f = (v: number) => Math.round(v * k).toString(16).padStart(2, '0'); return '#' + f((n >> 16) & 255) + f((n >> 8) & 255) + f(n & 255); };

const mnPerson = (o: MnPose) => {
  const look = mnQ(o.look ?? 0, 4);
  const key = `mn-p-${o.pal ?? 0}-${o.future ? 'f' : ''}${o.dim ? 'd' : ''}-${o.stand ? 's' : ''}-${o.expr}-${o.arms}-${look}-${o.blink ? 'b' : ''}`;
  return { key, draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g;
    const base = o.future ? MN_FUT : MN_PAL[o.pal ?? 0];
    const k = o.dim ? 0.55 : 1;
    const C = { top: mnDark(base.top, k), topSh: mnDark(base.topSh, k), skin: mnDark(base.skin, k), skinSh: mnDark(base.skinSh, k), hair: mnDark(base.hair, k), hairHi: mnDark(base.hairHi, k), pants: mnDark(base.pants, k) };
    const dy = o.stand ? -185 : 0;
    const Y = (y: number) => y + dy;
    const ell = (x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); };
    const limb = (pts: number[][], w: number, col: string) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) g.lineTo(q[0], q[1]); g.stroke(); };
    // ---- piernas (solo de pie)
    if (o.stand) {
      const lg = g.createLinearGradient(220, 0, 380, 0); lg.addColorStop(0, C.pants); lg.addColorStop(1, mnDark(C.pants, 0.7));
      limb([[255, 520], [250, 720], [252, 925]], 74, mnDark(C.pants, 0.95));
      limb([[345, 520], [350, 720], [348, 925]], 74, mnDark(C.pants, 0.8));
      ell(240, 950, 56, 26, '#1d1a24'); ell(360, 950, 56, 26, '#1d1a24'); ell(228, 940, 20, 8, '#4a4558'); ell(348, 940, 20, 8, '#4a4558');
    }
    // ---- pelo de atrás (largo / moño)
    const st = base.style;
    if (st === 'long') { g.fillStyle = C.hair; g.beginPath(); g.roundRect(178, Y(290), 244, 290, 90); g.fill(); }
    if (st === 'bun') ell(300, Y(232), 52, 48, C.hair);
    // ---- torso (sudadera con degradado)
    const tg = g.createLinearGradient(190, Y(510), 430, Y(760)); tg.addColorStop(0, C.top); tg.addColorStop(1, C.topSh);
    g.fillStyle = tg; g.beginPath();
    g.moveTo(205, Y(512)); g.quadraticCurveTo(300, Y(492), 395, Y(512)); g.quadraticCurveTo(445, Y(530), 448, Y(600));
    g.lineTo(442, Y(760)); g.lineTo(158, Y(760)); g.lineTo(152, Y(600)); g.quadraticCurveTo(155, Y(530), 205, Y(512)); g.fill();
    if (o.stand) { g.fillStyle = mnDark(C.topSh, 0.9); g.fillRect(170, Y(740), 260, 24); }
    ell(300, Y(512), 88, 24, C.topSh);   // capucha
    g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(284, Y(525)); g.lineTo(281, Y(585)); g.moveTo(316, Y(525)); g.lineTo(319, Y(585)); g.stroke();
    ell(281, Y(590), 6, 8, '#fff'); ell(319, Y(590), 6, 8, '#fff');
    // ---- cuello
    g.fillStyle = C.skinSh; g.fillRect(276, Y(462), 48, 44);
    // ---- cabeza
    ell(190, Y(372), 18, 27, C.skinSh); ell(410, Y(372), 18, 27, C.skinSh);
    const fg = g.createRadialGradient(270, Y(320), 30, 300, Y(360), 140); fg.addColorStop(0, C.skin); fg.addColorStop(1, C.skinSh);
    ell(300, Y(362), 112, 118, fg);
    // mejillas
    ell(232, Y(412), 27, 16, 'rgba(255,110,120,0.38)'); ell(368, Y(412), 27, 16, 'rgba(255,110,120,0.38)');
    // ojos
    const ex = [252, 348], ey = Y(360), lx = look * 9;
    if (o.blink || o.expr === 'relief') {
      g.strokeStyle = '#2a1c18'; g.lineWidth = 7; g.lineCap = 'round';
      for (const x of ex) { g.beginPath(); if (o.expr === 'relief') g.arc(x, ey + 8, 20, Math.PI * 1.1, Math.PI * 1.9); else { g.moveTo(x - 20, ey + 4); g.quadraticCurveTo(x, ey + 12, x + 20, ey + 4); } g.stroke(); }
    } else {
      const big = o.expr === 'shock', ir = big ? 11 : o.expr === 'nervous' ? 13 : 17;
      for (const x of ex) {
        ell(x, ey, big ? 29 : 24, big ? 35 : 29, '#ffffff');
        ell(x + lx, ey + 3, ir, ir + 2, o.future ? '#2c4f8a' : '#3b2417');
        ell(x + lx, ey + 4, ir * 0.55, ir * 0.6, '#120c0a');
        ell(x + lx - 6, ey - 5, 6, 6, '#ffffff'); ell(x + lx + 5, ey + 9, 3, 3, '#ffffff');
      }
    }
    // cejas
    g.strokeStyle = C.hair; g.lineWidth = 9; g.lineCap = 'round';
    const [bo, bi] = o.expr === 'nervous' ? [6, -14] : o.expr === 'shock' ? [-16, -16] : [-2, -5];   // ceja: extremo de fuera, de dentro
    g.beginPath(); g.moveTo(ex[0] - 22, ey - 44 + bo); g.lineTo(ex[0] + 22, ey - 44 + bi); g.moveTo(ex[1] - 22, ey - 44 + bi); g.lineTo(ex[1] + 22, ey - 44 + bo); g.stroke();
    // nariz
    g.strokeStyle = C.skinSh; g.lineWidth = 6; g.beginPath(); g.arc(300, Y(398), 9, 0.2, Math.PI - 0.2); g.stroke();
    // boca
    const my = Y(440);
    g.lineWidth = 7; g.strokeStyle = '#5a2a22'; g.lineCap = 'round';
    if (o.expr === 'smile' || o.expr === 'relief') { g.beginPath(); g.arc(300, my - 14, 26, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke(); }
    else if (o.expr === 'grin') { g.fillStyle = '#5a1f22'; g.beginPath(); g.moveTo(266, my - 8); g.quadraticCurveTo(300, my + 44, 334, my - 8); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.fillRect(272, my - 8, 56, 10); ell(300, my + 18, 14, 7, '#ff7d8a'); }
    else if (o.expr === 'shock') { ell(300, my + 2, 17, 23, '#5a1f22'); }
    else if (o.expr === 'nervous') { g.beginPath(); g.moveTo(276, my); for (let i = 0; i <= 6; i++) g.lineTo(276 + i * 8, my + (i % 2 ? -5 : 5)); g.stroke(); }
    else { g.beginPath(); g.moveTo(284, my); g.quadraticCurveTo(300, my + 6, 316, my); g.stroke(); }
    if (o.expr === 'nervous') { g.fillStyle = '#9fdcff'; g.beginPath(); g.moveTo(418, Y(282)); g.quadraticCurveTo(436, Y(318), 418, Y(326)); g.quadraticCurveTo(400, Y(318), 418, Y(282)); g.fill(); }
    // pelo de delante
    const hg = g.createLinearGradient(220, Y(230), 380, Y(330)); hg.addColorStop(0, C.hairHi); hg.addColorStop(1, C.hair);
    g.fillStyle = hg; g.beginPath();
    if (st === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.1); ell(300 + Math.cos(a) * 108, Y(352) + Math.sin(a) * 112, 34, 34, hg); } }
    else {
      g.moveTo(186, Y(360)); g.quadraticCurveTo(178, Y(236), 300, Y(232)); g.quadraticCurveTo(422, Y(236), 414, Y(360));
      g.quadraticCurveTo(396, Y(300), 360, Y(296)); g.quadraticCurveTo(330, Y(318), 300, Y(292)); g.quadraticCurveTo(262, Y(320), 236, Y(296)); g.quadraticCurveTo(204, Y(306), 186, Y(360)); g.fill();
      if (st === 'tuft') { g.beginPath(); g.moveTo(262, Y(240)); g.quadraticCurveTo(300, Y(170), 346, Y(204)); g.quadraticCurveTo(322, Y(214), 330, Y(242)); g.fill(); }
    }
    if (st === 'long') { g.fillStyle = C.hair; g.fillRect(186, Y(330), 24, 200); g.fillRect(390, Y(330), 24, 200); }
    // ---- brazos: hombro -> codo -> mano (los codos doblan hacia fuera y abajo)
    const SL = [205, Y(538)], SR = [395, Y(538)];
    const arm = (s: number[], e: number[], h: number[], left: boolean) => {
      limb([s, e], 50, left ? C.top : C.topSh); limb([e, h], 44, left ? C.top : C.topSh);
      ell(e[0], e[1], 22, 22, left ? C.top : C.topSh);
      ell(h[0], h[1], 25, 23, C.skin);
    };
    const A = o.arms;
    if (A === 'up') { arm(SL, [140, Y(420)], [118, Y(300)], true); arm(SR, [460, Y(420)], [482, Y(300)], false); }
    else if (A === 'push') { arm(SL, [150, Y(612)], [236, Y(640)], true); arm(SR, [470, Y(580)], [560, Y(552)], false); }
    else if (A === 'phone') {
      arm(SL, [160, Y(628)], [270, Y(586)], true);
      g.fillStyle = '#1b1b24'; g.beginPath(); g.roundRect(268, Y(488), 66, 108, 12); g.fill();
      const sg = g.createLinearGradient(274, Y(494), 328, Y(590)); sg.addColorStop(0, '#bfe8ff'); sg.addColorStop(1, '#5aa8ff');
      g.fillStyle = sg; g.beginPath(); g.roundRect(274, Y(496), 54, 92, 8); g.fill();
      arm(SR, [440, Y(630)], [330, Y(586)], false);
      const glow = g.createRadialGradient(300, Y(440), 10, 300, Y(420), 120); glow.addColorStop(0, 'rgba(140,200,255,0.30)'); glow.addColorStop(1, 'rgba(140,200,255,0)');
      g.fillStyle = glow; g.beginPath(); g.ellipse(300, Y(400), 110, 90, 0, 0, Math.PI * 2); g.fill();
    }
    else if (A === 'write') {
      arm(SL, [150, Y(612)], [236, Y(640)], true);
      arm(SR, [455, Y(612)], [372, Y(632)], false);
      g.strokeStyle = '#ffc83d'; g.lineWidth = 10; g.beginPath(); g.moveTo(360, Y(648)); g.lineTo(404, Y(588)); g.stroke();
      g.strokeStyle = '#ff8fa0'; g.beginPath(); g.moveTo(404, Y(588)); g.lineTo(410, Y(580)); g.stroke();
    }
    else { arm(SL, [150, Y(612)], [236, Y(640)], true); arm(SR, [450, Y(612)], [364, Y(640)], false); }
    if (o.future) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(90,150,255,0.18)'; g.fillRect(0, 0, 600, 1000); g.globalCompositeOperation = 'source-over'; }
  } };
};
const mnBlink = (t: number, id: number) => { const ph = (t + id * 1.37) % 3.4; return ph > 3.25; };

// ================= tarjetas (dibujos planos que miran a cámara) =================
const mnPaper = (o: { threat: number; checks: number; stamp: boolean; face?: 'none' | 'angry' }) => ({
  key: `mn-paper-${mnQ(o.threat, 4)}-${o.checks}-${o.stamp ? 1 : 0}-${o.face || 'none'}`, cw: 300, ch: 400,
  draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g;
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.roundRect(26, 30, 260, 356, 18); g.fill();
    g.fillStyle = '#fff6e2'; g.beginPath(); g.moveTo(34, 18); g.lineTo(226, 18); g.lineTo(276, 68); g.lineTo(276, 372); g.quadraticCurveTo(276, 382, 266, 382); g.lineTo(34, 382); g.quadraticCurveTo(22, 382, 22, 370); g.lineTo(22, 30); g.quadraticCurveTo(22, 18, 34, 18); g.fill();
    g.fillStyle = '#e8d6b4'; g.beginPath(); g.moveTo(226, 18); g.lineTo(226, 68); g.lineTo(276, 68); g.fill();
    if (o.threat > 0) { g.strokeStyle = `rgba(229,72,77,${0.4 + 0.6 * o.threat})`; g.lineWidth = 10; g.strokeRect(30, 26, 238, 348); }
    if (o.face === 'angry') {
      g.fillStyle = '#2a1c18'; g.beginPath(); g.arc(110, 92, 13, 0, 7); g.arc(190, 92, 13, 0, 7); g.fill();
      g.strokeStyle = '#2a1c18'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(86, 66); g.lineTo(126, 80); g.moveTo(214, 66); g.lineTo(174, 80); g.stroke();
      g.beginPath(); g.arc(150, 140, 22, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke();
    } else { g.fillStyle = '#c9b48d'; g.fillRect(54, 74, 150, 16); g.fillRect(54, 104, 110, 12); }
    for (let i = 0; i < 3; i++) {
      const y = 190 + i * 64;
      g.strokeStyle = '#8a7a64'; g.lineWidth = 6; g.strokeRect(50, y, 36, 36);
      g.fillStyle = '#d8c7a6'; g.fillRect(104, y + 10, 140 - i * 22, 14);
      if (i < o.checks) { g.strokeStyle = '#2fbf71'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(52, y + 16); g.lineTo(66, y + 32); g.lineTo(96, y - 8); g.stroke(); }
    }
    if (o.stamp) {
      g.save(); g.translate(204, 312); g.rotate(-0.25);
      g.strokeStyle = '#2fbf71'; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.stroke();
      g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-22, 2); g.lineTo(-6, 20); g.lineTo(26, -18); g.stroke(); g.restore();
    }
  },
});
const mnSiren = (ph: number) => ({
  key: `mn-siren-${ph}`, cw: 320, ch: 320,
  draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g, on = ph % 2 === 0;
    if (on) { const r = g.createRadialGradient(160, 170, 20, 160, 170, 160); r.addColorStop(0, 'rgba(255,70,70,0.55)'); r.addColorStop(1, 'rgba(255,70,70,0)'); g.fillStyle = r; g.fillRect(0, 0, 320, 320); }
    g.strokeStyle = on ? '#ffd2d2' : '#ff8a8a'; g.lineWidth = 12; g.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.0 + i / 6), r0 = 108, r1 = on ? 150 : 132; g.beginPath(); g.moveTo(160 + Math.cos(a) * r0, 190 + Math.sin(a) * r0); g.lineTo(160 + Math.cos(a) * r1, 190 + Math.sin(a) * r1); g.stroke(); }
    const dg = g.createLinearGradient(100, 100, 220, 220); dg.addColorStop(0, on ? '#ff6b6b' : '#e5484d'); dg.addColorStop(1, '#a3161c');
    g.fillStyle = dg; g.beginPath(); g.moveTo(92, 214); g.quadraticCurveTo(92, 100, 160, 100); g.quadraticCurveTo(228, 100, 228, 214); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(132, 150, 14, 30, 0.3, 0, 7); g.fill();
    g.fillStyle = '#3a3646'; g.beginPath(); g.roundRect(78, 210, 164, 36, 10); g.fill();
  },
});
const mnBrain = {
  key: 'mn-brain', cw: 420, ch: 380,
  draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g;
    const bg = g.createRadialGradient(170, 140, 20, 190, 170, 170); bg.addColorStop(0, '#ffc2d6'); bg.addColorStop(1, '#e06f97');
    g.fillStyle = bg;
    for (const [x, y, r] of [[120, 150, 70], [190, 110, 78], [268, 140, 70], [150, 210, 70], [240, 210, 72]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.strokeStyle = '#c24f7a'; g.lineWidth = 8; g.lineCap = 'round';
    g.beginPath(); g.moveTo(190, 50); g.quadraticCurveTo(170, 150, 196, 270); g.stroke();
    for (const [a, b, c, d] of [[90, 130, 140, 150], [230, 100, 270, 130], [120, 220, 160, 200], [230, 210, 280, 190]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, b - 20, c, d); g.stroke(); }
    // escudo
    const sg = g.createLinearGradient(260, 170, 380, 350); sg.addColorStop(0, '#7cc4ff'); sg.addColorStop(1, '#2b6fe0');
    g.fillStyle = sg; g.strokeStyle = '#ffffff'; g.lineWidth = 10;
    g.beginPath(); g.moveTo(320, 170); g.lineTo(392, 196); g.quadraticCurveTo(392, 300, 320, 350); g.quadraticCurveTo(248, 300, 248, 196); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.beginPath(); g.moveTo(292, 256); g.lineTo(314, 280); g.lineTo(352, 230); g.stroke();
  },
};
const mnQuestion = {
  key: 'mn-q', cw: 220, ch: 280,
  draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g;
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(110, 120, 100, 100, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(70, 200); g.lineTo(60, 270); g.lineTo(120, 214); g.fill();
    g.fillStyle = '#4da3ff'; g.font = '900 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 110, 128);
  },
};
const mnTimer = (fill: number) => ({
  key: `mn-timer-${fill}`, cw: 360, ch: 400,
  draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g, u = fill / 40;
    g.fillStyle = '#3a3646'; g.beginPath(); g.roundRect(150, 18, 60, 34, 8); g.fill();
    g.fillStyle = '#14121c'; g.beginPath(); g.arc(180, 220, 160, 0, 7); g.fill();
    g.strokeStyle = '#2b2838'; g.lineWidth = 30; g.beginPath(); g.arc(180, 220, 126, 0, 7); g.stroke();
    g.strokeStyle = '#ffc83d'; g.lineCap = 'round'; g.beginPath(); g.arc(180, 220, 126, -Math.PI / 2, -Math.PI / 2 + Math.max(0.01, u) * Math.PI * 2); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(158, 180); g.lineTo(158, 260); g.lineTo(222, 220); g.fill();
  },
});
const mnGlow = (col: string, a: number) => ({
  key: `mn-glow-${col}-${mnQ(a, 10)}`, cw: 256, ch: 256, soft: true,
  draw: (p: any) => { const g: CanvasRenderingContext2D = p.g; const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, `rgba(${col},${a})`); r.addColorStop(0.45, `rgba(${col},${a * 0.45})`); r.addColorStop(1, `rgba(${col},0)`); g.fillStyle = r; g.fillRect(0, 0, 256, 256); },
});
const mnCone = (col: string, a: number) => ({
  key: `mn-cone-${col}-${mnQ(a, 10)}`, cw: 256, ch: 512, soft: true,
  draw: (p: any) => {
    const g: CanvasRenderingContext2D = p.g;
    const lg = g.createLinearGradient(0, 0, 0, 512); lg.addColorStop(0, `rgba(${col},${a})`); lg.addColorStop(1, `rgba(${col},${a * 0.15})`);
    g.fillStyle = lg; g.beginPath(); g.moveTo(108, 0); g.lineTo(148, 0); g.lineTo(256, 512); g.lineTo(0, 512); g.closePath(); g.fill();
  },
});
const mnTint = (a: number) => ({
  key: `mn-tint-${mnQ(a, 10)}`, cw: 128, ch: 228, soft: true,
  draw: (p: any) => { const g: CanvasRenderingContext2D = p.g; const r = g.createRadialGradient(64, 114, 30, 64, 114, 130); r.addColorStop(0, `rgba(255,40,40,${a * 0.15})`); r.addColorStop(1, `rgba(255,30,30,${a * 0.7})`); g.fillStyle = r; g.fillRect(0, 0, 128, 228); },
});

// ================= el set =================
const mnCanvasPlane = (cw: number, ch: number, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; draw(cv.getContext('2d')!);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
};
const mnInit = (w: World) => {
  const st = MN.st = CT.stage(w, { light: 'day', clouds: false, fog: false });
  // noche: fuera el cielo y el sol del motor; una esfera casi negra azulada
  for (const c of st.scene.children) {
    if (c instanceof THREE.Sprite) { const m = c.material as THREE.SpriteMaterial; m.transparent = true; m.opacity = 0; }
    if (c instanceof THREE.Mesh && (c.material as THREE.Material) instanceof THREE.ShaderMaterial) c.visible = false;
  }
  const night = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), new THREE.MeshBasicMaterial({ color: '#0b0918', side: THREE.BackSide, fog: false }));
  night.layers.set(CT.NOINK); st.add(night);
  CT.ground(st, { kind: 'planks', size: 16, tile: 5, at: [0, -3] });
  const b = CT.batch();
  const wall = CT.mat('mn-wall', '#272051'), wall2 = CT.mat('mn-wall2', '#1f1a43'), wood = CT.mat('mn-desk', '#7b5236'), woodD = CT.mat('mn-deskd', '#5a3b27');
  CT.box(b, wall, [-6, 0, -7.2], [6, 4.4, -7.0]);
  CT.box(b, wall2, [-5.2, 0, -7.2], [-5.0, 4.4, 2.5]);
  CT.box(b, wall2, [4.0, 0, -7.2], [4.2, 4.4, -1.5]);
  CT.box(b, CT.mat('mn-base', '#241d3d'), [-5.0, 0, -7.0], [4.0, 0.16, -6.92]);
  CT.box(b, CT.mat('mn-rug', '#3b2346'), [-2.2, 0.0, -3.9], [2.2, 0.03, -0.6]);
  // escritorio
  CT.box(b, wood, [-1.4, 0.7, -4.9], [1.4, 0.76, -4.1]);
  CT.box(b, woodD, [-1.35, 0.12, -4.16], [1.35, 0.7, -4.12]);
  for (const x of [-1.32, 1.24]) CT.box(b, woodD, [x, 0, -4.86], [x + 0.08, 0.7, -4.14]);
  // laptop (tapa vista por detrás) y celular
  CT.box(b, CT.mat('mn-lap', '#4a4a5a'), [-1.15, 0.76, -4.7], [-0.45, 0.785, -4.25]);
  CT.box(b, CT.mat('mn-lid', '#565868'), [-1.15, 0.785, -4.3], [-0.45, 1.2, -4.26]);
  // estantería con libros
  const shelf = CT.mat('mn-shelf', '#6a4630');
  for (const y of [1.5, 2.1, 2.7]) CT.box(b, shelf, [1.7, y, -7.0], [3.6, y + 0.05, -6.7]);
  const bookCols = ['#e5484d', '#4da3ff', '#ffc83d', '#3ccf91', '#8b6cff', '#ff8a3d'];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
    const x = 1.78 + i * 0.25 + (r % 2) * 0.06, hh = 0.32 + ((i * 7 + r * 3) % 4) * 0.05;
    CT.box(b, CT.mat('mn-book' + ((i + r) % 6), bookCols[(i + r) % 6]), [x, 1.55 + r * 0.6, -6.98], [x + 0.18, 1.55 + r * 0.6 + hh, -6.75]);
  }
  // escenario oscuro (a 30 m)
  CT.box(b, CT.mat('mn-stage', '#2a2342'), [26.4, 0, -7.4], [33.6, 0.12, -0.6]);
  CT.build(b, st);
  // lámpara de escritorio
  const lampM = CT.mat('mn-lamp', '#2c2b3a');
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.04, 24), lampM); base.position.set(0.95, 0.78, -4.55); st.add(base);
  const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.5, 8), lampM); arm1.position.set(0.95, 1.02, -4.6); arm1.rotation.z = 0.25; st.add(arm1);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#ffb84d', side: THREE.DoubleSide }));
  shade.position.set(0.82, 1.27, -4.55); shade.rotation.z = -0.5; st.add(shade);
  // celular sobre la mesa (se esconde cuando Leo lo agarra)
  const phone = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.17), new THREE.MeshBasicMaterial({ color: '#7cc4ff' }));
  phone.position.set(0.42, 0.768, -4.3); st.add(phone); MN.phone = phone;
  // ventana con luna y ciudad (pared izquierda)
  const win = mnCanvasPlane(400, 480, 1.6, 1.92, (g) => {
    const sky = g.createLinearGradient(0, 0, 0, 480); sky.addColorStop(0, '#0d1236'); sky.addColorStop(1, '#3a2a6b'); g.fillStyle = sky; g.fillRect(0, 0, 400, 480);
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect((i * 97) % 400, (i * 53) % 260, 2, 2); }
    g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(290, 110, 44, 0, 7); g.fill(); g.fillStyle = '#0d1236'; g.beginPath(); g.arc(310, 98, 40, 0, 7); g.fill();
    for (let i = 0; i < 9; i++) { const x = i * 46, h = 110 + ((i * 37) % 90); g.fillStyle = '#151233'; g.fillRect(x, 480 - h, 42, h); g.fillStyle = '#ffd27a'; for (let j = 0; j < 6; j++) if ((i * 7 + j * 3) % 4 === 0) g.fillRect(x + 8 + (j % 2) * 16, 480 - h + 14 + Math.floor(j / 2) * 26, 8, 12); }
    g.strokeStyle = '#6a4a36'; g.lineWidth = 22; g.strokeRect(0, 0, 400, 480); g.lineWidth = 12; g.beginPath(); g.moveTo(200, 0); g.lineTo(200, 480); g.moveTo(0, 240); g.lineTo(400, 240); g.stroke();
  });
  win.position.set(-4.98, 2.05, -3.4); win.rotation.y = Math.PI / 2; st.add(win);
  // cuadro en la pared del fondo
  const art = mnCanvasPlane(300, 240, 1.2, 0.96, (g) => {
    g.fillStyle = '#ffcf8a'; g.fillRect(0, 0, 300, 240); g.fillStyle = '#ff9a6b'; g.beginPath(); g.arc(210, 90, 34, 0, 7); g.fill();
    g.fillStyle = '#6b5bd6'; g.beginPath(); g.moveTo(0, 240); g.lineTo(110, 80); g.lineTo(200, 240); g.fill(); g.fillStyle = '#4a3fa8'; g.beginPath(); g.moveTo(120, 240); g.lineTo(220, 120); g.lineTo(300, 240); g.fill();
    g.strokeStyle = '#2a1d16'; g.lineWidth = 18; g.strokeRect(0, 0, 300, 240);
  });
  art.position.set(-1.9, 2.45, -6.98); st.add(art);
  return st;
};

// ================= piezas que se mueven (se llaman en cada fotograma) =================
const MN_LEO: MnV3 = [0, 0, -5.05];
const mnLeo = (st: any, t: number, o: Omit<MnPose, 'blink'>) => st.person({ id: 1, who: mnPerson({ ...o, blink: mnBlink(t, 1) }), at: MN_LEO, blink: false });
const mnLamp = (st: any, t: number, warm = 1) => {
  st.card({ ...mnCone('255,214,140', 0.32 * warm), at: [0.72, 1.0, -4.5], w: 0.9, h: 0.6 });
  st.card({ ...mnGlow('255,190,110', 0.85 * warm), at: [0.8, 1.22, -4.5], w: 0.7, h: 0.7 });
  for (let i = 0; i < 14; i++) {   // polvo que flota en el cono
    const y = 0.85 + (((i * 0.137 + t * 0.045) % 1)) * 0.45, x = 0.72 + Math.sin(i * 12.9 + t * 0.6) * 0.22, z = -4.45 + Math.cos(i * 7.3) * 0.12;
    st.card({ ...mnGlow('255,240,210', 0.9), at: [x, y, z], w: 0.022, h: 0.022 });
  }
};
const mnLaptopGlow = (st: any, t: number) => st.card({ ...mnGlow('120,180,255', 0.55 + 0.08 * Math.sin(t * 1.7)), at: [-0.8, 1.02, -4.45], w: 1.3, h: 1.0 });
// la cámara: un solo riel para todo el video
interface MnCam { pos: MnV3; tgt: MnV3; fov: number; roll: number }
const mnShot = (pos: MnV3, tgt: MnV3, fov = 38, roll = 0): MnCam => ({ pos, tgt, fov, roll });
const mnBlend = (a: MnCam, b: MnCam, u: number): MnCam => { const e = mnE(u); return { pos: mnL3(a.pos, b.pos, e), tgt: mnL3(a.tgt, b.tgt, e), fov: mnL(a.fov, b.fov, e), roll: mnL(a.roll, b.roll, e) }; };
const mnShake = (c: MnCam, t: number, t0: number, amp: number): MnCam => {
  const d = t - t0; if (d < 0 || d > 7 / 30) return c;
  const s = (Math.floor(d * 30) % 2 ? -1 : 1) * amp * (1 - d / (7 / 30));
  return { ...c, tgt: [c.tgt[0] + s, c.tgt[1] + s * 0.6, c.tgt[2]], roll: c.roll + s * 40 };
};
const mnPlace = (st: any, c: MnCam) => st.look(c.pos, c.tgt, c.fov, c.roll);
// tinte rojo de la alarma: una tarjeta pegada a la lente
const mnRedTint = (st: any, c: MnCam, a: number) => {
  if (a <= 0.01) return;
  const f = [c.tgt[0] - c.pos[0], c.tgt[1] - c.pos[1], c.tgt[2] - c.pos[2]], n = Math.hypot(f[0], f[1], f[2]);
  const d = 0.5, h = 2 * d * Math.tan((c.fov * Math.PI) / 360) * 1.15;
  st.card({ ...mnTint(a), at: [c.pos[0] + (f[0] / n) * d, c.pos[1] + (f[1] / n) * d, c.pos[2] + (f[2] / n) * d], w: h * 0.5625, h });
};

// ================= tomas de prueba (core/world.ts) =================
const MN_EXPRS: MnExpr[] = ['neutral', 'smile', 'nervous', 'shock', 'relief', 'grin'];
const MN_ARMS: MnArms[] = ['desk', 'push', 'phone', 'write', 'up'];
CT.shots([
  { id: 'test-room' }, { id: 'test-leo-expr' }, { id: 'test-leo-arms' }, { id: 'test-future' }, { id: 'test-props' }, { id: 'test-stage' },
], mnInit, (t, u, shot) => {
  const st = MN.st!;
  st.light('day', { view: [0, -1], az: 150, el: 35 });
  if (MN.phone) MN.phone.visible = true;
  if (shot.id === 'test-room') {
    mnPlace(st, mnShot([mnL(0.6, -0.2, u), 1.6, -0.2], [0, 1.2, -4.9], 40));
    mnLeo(st, t, { expr: 'neutral', arms: 'desk' }); mnLamp(st, t); mnLaptopGlow(st, t);
  } else if (shot.id === 'test-leo-expr') {
    mnPlace(st, mnShot([0.1, 1.55, -2.8], [0, 1.45, -5.05], 40));
    mnLeo(st, t, { expr: MN_EXPRS[Math.min(5, Math.floor(u * 6))], arms: 'desk', look: Math.sin(t * 2) });
    mnLamp(st, t); mnLaptopGlow(st, t);
  } else if (shot.id === 'test-leo-arms') {
    mnPlace(st, mnShot([0.2, 1.45, -2.2], [0.1, 1.2, -5.05], 40));
    const a = MN_ARMS[Math.min(4, Math.floor(u * 5))];
    if (MN.phone) MN.phone.visible = a !== 'phone';
    mnLeo(st, t, { expr: 'smile', arms: a }); mnLamp(st, t); mnLaptopGlow(st, t);
  } else if (shot.id === 'test-future') {
    mnPlace(st, mnShot([0.9, 1.55, 2.3], [0.9, 1.25, -4.9], 36));
    mnLeo(st, t, { expr: 'smile', arms: 'desk', look: 1 }); mnLamp(st, t); mnLaptopGlow(st, t);
    st.card({ ...mnGlow('110,220,255', 0.5), at: [1.75, 1.05, -4.75], w: 1.6, h: 2.6 });
    st.person({ id: 2, who: mnPerson({ expr: u < 0.5 ? 'neutral' : 'shock', arms: 'desk', stand: true, future: true, look: -1 }), at: [1.75, 0, -4.6] });
    if (u > 0.5) st.card({ ...mnQuestion, at: [1.95, 2.25, -4.6], w: 0.36, h: 0.46 });
  } else if (shot.id === 'test-props') {
    mnPlace(st, mnShot([0.1, 1.55, -2.6], [0.1, 1.5, -5.05], 42));
    mnLeo(st, t, { expr: 'nervous', arms: 'desk' }); mnLamp(st, t);
    const k = Math.min(3, Math.floor(u * 4));
    st.card({ ...mnPaper({ threat: k === 1 ? 1 : 0, checks: k === 2 ? 2 : k === 3 ? 3 : 0, stamp: k === 3, face: k === 1 ? 'angry' : 'none' }), at: [0.5, 1.15, -4.2], w: 0.36, h: 0.48 });
    if (k === 0) st.card({ ...mnBrain, at: [0, 1.95, -5.0], w: 0.42, h: 0.38 });
    if (k === 1) { st.card({ ...mnSiren(Math.floor(t * 8) % 4), at: [0, 1.95, -5.0], w: 0.4, h: 0.4 }); mnRedTint(st, mnShot([0.1, 1.55, -2.6], [0.1, 1.5, -5.05], 42), 0.8); }
    if (k >= 2) st.card({ ...mnTimer(Math.round(u * 40)), at: [-0.55, 1.45, -4.6], w: 0.36, h: 0.4 });
  } else if (shot.id === 'test-stage') {
    const chosen = 1, xs = [-1.5, -0.75, 0, 0.75, 1.5];
    mnPlace(st, mnBlend(mnShot([30, 1.9, 7.0], [30, 1.1, -4], 38), mnShot([30 + xs[chosen], 1.65, -0.5], [30 + xs[chosen], 1.2, -4.4], 36), u));
    xs.forEach((x, i) => st.person({ id: 10 + i, who: mnPerson({ expr: i === chosen && u > 0.4 ? 'shock' : 'neutral', arms: 'desk', stand: true, pal: i === 0 ? 0 : i, dim: u > 0.4 && i !== chosen }), at: [30 + x, 0.12, -4 - Math.abs(x) * 0.35] }));
    if (u > 0.4) { st.card({ ...mnCone('255,236,190', 0.22), at: [30 + xs[chosen], 2.3, -4.3], w: 1.8, h: 4.4 }); st.card({ ...mnGlow('255,230,170', 0.45), at: [30 + xs[chosen], 0.14, -4.25], w: 1.6, h: 1.6, flat: true }); }
  }
});
