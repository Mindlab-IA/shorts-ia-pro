// ¿Por qué dejas todo para mañana? — las escenas. Todas dibujan el MISMO fotograma continuo (mnFrame): la cámara es la
// transición y las escenas solo cambian la idea (subtítulos, etiquetas). Las piezas viven en world-cartoon.ts.
const mnPaperAt = (st: any, at: MnV3, sc: number, o: Parameters<typeof mnPaper>[0], rot = 0) => { if (sc > 0.01) st.card({ ...mnPaper(o), at, w: 0.3 * sc, h: 0.4 * sc, rot }); };
const MN_REST: MnV3 = [1.22, 0.92, -4.3];   // la hoja apartada, junto a la lámpara
const mnFrame = (t: number) => {
  const st = MN.st!;
  const K = {
    manana: mnK('hook', 'manana', 1.84),
    flo0: mnT0('flojera', 2.93), cerebro: mnK('flojera', 'cerebro', 5.26),
    ala0: mnT0('alarma', 6.97), tarea: mnK('alarma', 'tarea', 7.84), miedo: mnK('alarma', 'miedo', 8.4), enciende: mnK('alarma', 'enciende', 9.96),
    cel0: mnT0('celular', 11.61), apagarla: mnK('celular', 'apagarla', 12.54), bien: mnK('celular', 'bien', 14.7), celular: mnK('celular', 'celular', 15.62),
    fut0: mnT0('futuro', 16.63), curioso: mnK('futuro', 'curioso', 17.82), futuro: mnK('futuro', 'futuro', 19.64), extrano: mnK('futuro', 'extrano', 20.58),
    deja0: mnT0('deja', 21.67), deja: mnK('deja', 'deja', 22.58), culpa: mnK('deja', 'culpa', 24.08),
    cin0: mnT0('cinco', 25.15), uno: mnK('cinco', 'uno', 26.04),
    tru0: mnT0('truco', 28.69), empieza: mnK('truco', 'empieza', 30.2), dos: mnK('truco', 'dos', 30.88),
    zei0: mnT0('zeig', 32.33), empezada: mnK('zeig', 'empezada', 33.04), vueltas: mnK('zeig', 'vueltas', 34.18), empuja: mnK('zeig', 'empuja', 36.08),
    cta0: mnT0('cta', 37.81), envia: mnK('cta', 'envia', 38.06), manana2: mnK('cta', 'manana2', 39.96),
  };
  let D = 43; try { D = SCENES.duration; } catch { /* prueba */ }
  st.light('day', { view: [0, -1], az: 150, el: 35 });

  // ---------------- cámara: un riel ----------------
  const P0 = mnShot([0.5, 1.07, -3.38], [0.5, 1.02, -4.0], 40);
  const MED = mnShot([0.3, 1.55, -1.5], [0.05, 1.2, -4.95], 38);
  const FACE = mnShot([0.12, 1.62, -2.75], [0.0, 1.5, -5.05], 40);
  const ALARM = mnShot([-0.1, 1.5, -2.2], [0.0, 1.45, -5.0], 46);
  const PHONE = mnShot([0.15, 1.42, -3.0], [0.05, 1.32, -5.05], 38);
  const TWO = mnShot([0.9, 1.55, 2.3], [0.9, 1.25, -4.9], 36);
  const TWO2 = mnShot([0.95, 1.55, 1.6], [0.95, 1.3, -4.8], 36);
  const STW = mnShot([30, 1.9, 7.0], [30, 1.1, -4], 38);
  const STC = mnShot([30, 1.7, 1.4], [30, 1.15, -4.2], 36);
  const orbit = (a: number) => mnShot([Math.sin(a) * 3.45, 1.55, -5.05 + Math.cos(a) * 3.45], [0.05, 1.3, -5.05], 38);
  const TRUCO = orbit(-0.1);
  const CTA = mnShot([0.25, 1.85, -0.9], [0.05, 1.3, -4.95], 38);
  const creep = (c: MnCam, u: number, d = 0.25): MnCam => ({ ...c, pos: [c.pos[0], c.pos[1], c.pos[2] - d * u] });
  let cam: MnCam;
  if (t < K.flo0) cam = mnBlend(P0, MED, (t - 0.15) / 1.6);
  else if (t < K.ala0) cam = creep(mnBlend(MED, FACE, (t - K.flo0) / 1.2), (t - K.flo0) / (K.ala0 - K.flo0), 0.12);
  else if (t < K.cel0) cam = mnShake(mnBlend(creep(FACE, 1, 0.12), ALARM, (t - K.ala0) / 1.0), t, K.enciende, 0.03);
  else if (t < K.fut0) cam = mnBlend(creep(ALARM, mnC((t - K.cel0) / (K.bien - K.cel0)), 0.2), PHONE, (t - K.bien) / 1.0);
  else if (t < K.deja0) cam = creep(mnBlend(PHONE, TWO, (t - K.fut0 - 0.2) / 1.5), mnC((t - K.futuro) / 2.5), 0.3);
  else if (t < K.cin0) cam = mnBlend(creep(TWO, 1, 0.3), TWO2, (t - K.deja0) / 2.5);
  else if (t < K.tru0) cam = mnShake(mnBlend(mnBlend(TWO2, STW, (t - K.cin0) / 0.35), STC, (t - K.uno) / 1.1), t, K.uno, 0.02);
  else if (t < K.zei0) cam = mnBlend(STC, TRUCO, (t - K.tru0) / 0.35);
  else if (t < K.cta0) cam = orbit(mnL(-0.1, 0.32, mnE((t - K.zei0) / (K.cta0 - K.zei0))));
  else cam = creep(mnBlend(orbit(0.32), CTA, (t - K.cta0) / 1.3), mnC((t - K.cta0 - 1.3) / (D - K.cta0)), 0.25);
  mnPlace(st, cam);
  const onStage = cam.pos[0] > 12;

  // ---------------- el cuarto ----------------
  if (MN.phone) MN.phone.visible = t < K.celular - 0.05;
  mnLamp(st, t, t > K.envia ? mnL(1, 1.35, mnE((t - K.envia) / 0.8)) : 1);
  mnLaptopGlow(st, t);
  if (t > K.apagarla && t < K.celular) st.card({ ...mnGlow('130,200,255', 0.5 + 0.3 * Math.sin(t * 9)), at: [0.42, 0.82, -4.3], w: 0.35, h: 0.35 });

  // ---------------- Leo ----------------
  let expr: MnExpr = 'neutral', arms: MnArms = 'desk', look = 0;
  if (t > K.manana - 0.15 && t < K.manana + 0.7) { arms = 'push'; look = 1; }
  if (t > K.cerebro) expr = 'smile';
  if (t > K.tarea) { expr = 'neutral'; look = 0.6; }
  if (t > K.miedo) expr = 'nervous';
  if (t > K.enciende && t < K.enciende + 0.7) expr = 'shock';
  if (t > K.apagarla) { look = 1; }
  if (t > K.bien) expr = 'relief';
  if (t > K.celular) { arms = 'phone'; expr = 'smile'; look = 0; }
  if (t > K.futuro) look = 0.25;
  if (t > K.deja - 0.2 && t < K.deja + 0.6) { arms = 'push'; look = 1; }
  if (t > K.culpa) expr = 'relief';
  if (t > K.tru0) { arms = 'desk'; expr = 'neutral'; look = 0; }
  if (t > K.empieza) { arms = 'write'; expr = 'smile'; look = -0.3; }
  if (t > K.vueltas && t < K.empuja) { expr = 'neutral'; look = Math.cos((t - K.vueltas) * 3.2); }
  if (t > K.empuja) { expr = 'grin'; look = 0; }
  if (t > K.envia) { arms = 'up'; expr = 'grin'; }
  mnLeo(st, t, { expr, arms, look });

  // ---------------- cerebro con escudo ----------------
  if (t > K.cerebro && t < K.tarea + 0.3) {
    const s = mnBack((t - K.cerebro) / 0.35) * (1 - mnE((t - K.tarea) / 0.3));
    st.card({ ...mnBrain, at: [0.2, 1.82 + 0.02 * Math.sin(t * 3), -4.95], w: 0.3 * s, h: 0.27 * s });
  }
  // ---------------- sirena y tinte rojo ----------------
  if (t > K.enciende && t < K.bien + 0.3) {
    const s = mnBack((t - K.enciende) / 0.3) * (1 - mnE((t - K.bien) / 0.3)), ph = Math.floor(t * 8) % 4;
    st.card({ ...mnSiren(ph), at: [-0.34, 1.86, -4.95], w: 0.34 * s, h: 0.34 * s });
    mnRedTint(st, cam, s * (ph % 2 === 0 ? 0.85 : 0.6));
  }

  // ---------------- la hoja (la tarea) ----------------
  const first: MnV3 = [0.5, 1.02, -4.0], hookRest: MnV3 = [0.42, 1.04, -4.05];
  if (t < K.tarea) {
    if (t < K.manana) mnPaperAt(st, mnL3(first, hookRest, mnE(t / 1.6)), 1, { threat: 0, checks: 0, stamp: false }, 0.04 * Math.sin(t * 2));
    else { const u = mnE((t - K.manana) / 0.5); mnPaperAt(st, mnL3(hookRest, MN_REST, u), mnL(1, 0.6, u), { threat: 0, checks: 0, stamp: false }, -0.3 * u); }
  } else if (t < K.deja - 0.1) {
    const THREAT: MnV3 = [0.4, 1.2, -4.3];
    const up = mnE((t - K.tarea) / 0.5), down = mnE((t - K.bien) / 0.5), u = up * (1 - down);
    const shake = t > K.tarea + 0.5 && t < K.bien ? Math.sin(t * 47) * 0.012 : 0;
    const p = mnL3(MN_REST, THREAT, u);
    mnPaperAt(st, [p[0] + shake, p[1], p[2]], mnL(0.6, 1.3, u), { threat: u > 0.5 ? 1 : 0, checks: 0, stamp: false, face: u > 0.5 ? 'angry' : 'none' }, mnL(-0.3, 0.06, u));
  } else if (t < K.cin0 + 0.2) {
    // vuela al yo del futuro en arco
    const u = mnE((t - K.deja + 0.1) / 0.7), TO: MnV3 = [1.75, 1.2, -4.45], p = mnL3(MN_REST, TO, u);
    mnPaperAt(st, [p[0], p[1] + Math.sin(u * Math.PI) * 0.55, p[2]], 0.6, { threat: 0, checks: 0, stamp: false }, -0.3 + u * 6.6);
  } else if (t > K.empieza) {
    const DESK: MnV3 = [0.05, 0.98, -4.3];
    if (t < K.empezada) { const s = mnBack((t - K.empieza) / 0.35); mnPaperAt(st, DESK, 0.75 * s, { threat: 0, checks: 0, stamp: false }); }
    else if (t < K.empuja) {
      const lift = mnE((t - K.empezada) / 0.6), w = Math.max(0, t - K.vueltas) * 3.2 - Math.PI / 2;
      const ORB: MnV3 = [Math.cos(w) * 0.62, 1.45 + 0.08 * Math.sin(2 * w), -5.05 - Math.sin(w) * 0.42];
      const start: MnV3 = [0, 1.45, -4.63];
      mnPaperAt(st, t < K.vueltas ? mnL3(DESK, start, lift) : ORB, mnL(0.75, 0.6, lift), { threat: 0, checks: 0, stamp: false }, 0.15 * Math.sin(w));
    } else {
      const back = mnE((t - K.empuja) / 0.35), checks = Math.max(0, Math.min(3, Math.floor((t - K.empuja - 0.3) / 0.15) + 1));
      const w = (K.empuja - K.vueltas) * 3.2 - Math.PI / 2, from: MnV3 = [Math.cos(w) * 0.62, 1.45, -5.05 - Math.sin(w) * 0.42];
      const ctaSpot: MnV3 = [0.55, 1.12, -4.3];
      const p = t < K.envia ? mnL3(from, [0.05, 1.05, -4.3], back) : mnL3([0.05, 1.05, -4.3], ctaSpot, mnE((t - K.envia) / 0.6));
      mnPaperAt(st, p, 0.8, { threat: 0, checks, stamp: t > K.envia + 0.3, face: 'none' });
      if (t > K.empuja + 0.75 && t < K.empuja + 1.3) st.effect('burst', [p[0], p[1], p[2] + 0.05], 0.7, (t - K.empuja - 0.75) / 0.5);
      if (t > K.manana2 && t < K.manana2 + 0.6) st.effect('burst', [ctaSpot[0], ctaSpot[1], ctaSpot[2] + 0.05], 0.8, (t - K.manana2) / 0.5);
    }
  }
  // ---------------- cronómetro ----------------
  if (t > K.dos && t < K.empuja + 0.4) {
    const s = mnBack((t - K.dos) / 0.35) * (1 - mnE((t - K.empuja) / 0.4));
    st.card({ ...mnTimer(Math.min(40, Math.round(((t - K.dos) / 120) * 40) + 1)), at: [-0.66, 1.42, -4.6], w: 0.36 * s, h: 0.4 * s });
  }

  // ---------------- el yo del futuro ----------------
  if (t > K.futuro && t < K.cin0 + 0.6 && !onStage) {
    const s = mnBack((t - K.futuro) / 0.35);
    st.card({ ...mnGlow('110,220,255', 0.5), at: [1.75, 1.05, -4.75], w: 1.6 * s, h: 2.6 * s });
    const fe: MnExpr = t > K.deja + 0.45 ? 'shock' : 'neutral';
    st.person({ id: 2, who: mnPerson({ expr: fe, arms: t > K.deja + 0.45 ? 'up' : 'desk', stand: true, future: true, look: -1, blink: mnBlink(t, 2) }), at: [1.75, 0, -4.6], scale: s, blink: false });
    if (t < K.futuro + 0.5) st.effect('puff', [1.75, 0.3, -4.4], 1.2, (t - K.futuro) / 0.5);
    if (t > K.extrano && t < K.deja) { const q = mnBack((t - K.extrano) / 0.3) * (1 - mnE((t - K.deja + 0.2) / 0.2)); st.card({ ...mnQuestion, at: [2.0, 2.25 + 0.03 * Math.sin(t * 4), -4.6], w: 0.36 * q, h: 0.46 * q }); }
  }

  // ---------------- el escenario: 1 de cada 5 ----------------
  if (onStage) {
    const xs = [-1.5, -0.75, 0, 0.75, 1.5], pals = [1, 2, 0, 3, 4], lit = t > K.uno;
    xs.forEach((x, i) => {
      const me = i === 2;
      st.person({ id: 10 + i, who: mnPerson({ expr: me && lit ? 'shock' : 'neutral', arms: 'desk', stand: true, pal: pals[i], dim: lit && !me, blink: mnBlink(t, 10 + i) }), at: [30 + x, 0.12, -4 - Math.abs(x) * 0.35], blink: false });
    });
    if (lit) {
      const f = mnE((t - K.uno) / 0.25);
      st.card({ ...mnCone('255,236,190', 0.22 * f), at: [30, mnL(4.5, 2.3, f), -4.3], w: 1.8, h: 4.4 });
      st.card({ ...mnGlow('255,230,170', 0.45 * f), at: [30, 0.14, -4.25], w: 1.6, h: 1.6, flat: true });
    }
  }
  // lente: desenfoque en los primeros planos
  if (!onStage && (t > K.flo0 && t < K.fut0)) st.dof(10, [0, 1.4, -5.05]);
  if (t > K.zei0 && t < K.cta0) st.dof(8, [0, 1.35, -5.05]);
};
CT.shots(['hook', 'flojera', 'alarma', 'celular', 'futuro', 'deja', 'cinco', 'truco', 'zeig', 'cta'].map((id) => ({ id })), mnInit, (t) => mnFrame(t));
