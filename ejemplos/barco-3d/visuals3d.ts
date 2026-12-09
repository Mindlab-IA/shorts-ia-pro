// ¿Cómo flota un barco de acero? — las escenas. Todas dibujan el MISMO fotograma continuo (bcFrame): la cámara viaja por
// el tanque y las escenas solo cambian la idea (subtítulos, etiquetas, números). Las piezas viven en world3d.ts.
const bcFrame = (t: number) => {
  const X = BC_X;
  const K = {
    hook0: 0, bola0: bcT0('bola', 3.73), agua: bcK('bola', 'agua', 5.68),
    ocho0: bcT0('ocho', 7.91), ocho: bcK('ocho', 'ocho', 9.78),
    caja0: bcT0('caja', 11.69), haces: bcK('caja', 'haces', 13.56), hueca: bcK('caja', 'hueca', 14.32), flota: bcK('caja', 'flota', 15.06),
    arq0: bcT0('arqui', 16.11),
    apa0: bcT0('aparta', 19.73), aparta: bcK('aparta', 'aparta', 21.18), empuja: bcK('aparta', 'empuja', 22.66), fuerza: bcK('aparta', 'fuerza', 23.82),
    hue0: bcT0('hueco', 25.45), aparta2: bcK('hueco', 'aparta', 26.78), interior: bcK('hueco', 'interior', 29.34),
    por0: bcT0('porta', 30.85), porta: bcK('porta', 'porta', 31.64),
    hun0: bcT0('hunde', 35.37), entra: bcK('hunde', 'entra', 36.18), desap: bcK('hunde', 'desaparece', 37.34), fondo: bcK('hunde', 'fondo', 38.82),
    cta0: bcT0('cta', 40.01),
  };
  bcReset(t);
  // ---------------- cámara: un riel ----------------
  const HOOK0 = bcShot([20.6, 0.45, 3.2], [18.6, 0.7, 0.2], 50), HOOK1 = bcShot([10.2, 4.4, 15.0], [15.4, 1.2, 0], 40);
  const BOLA1 = bcShot([2.2, 1.9, 7.8], [0, 0.5, 0], 42), BOLA2 = bcShot([2.2, -2.2, 7.4], [0, -4.3, 0], 42);
  const BAL = bcShot([-6.8, 2.7, 10.2], [-8, 1.7, -1], 40);
  const CAJA = bcShot([1.7, 2.4, 7.4], [0, 0.9, 0], 42);
  const COL = bcShot([4.8, 1.3, 7.2], [6, 2.0, -2.5], 42);
  const APA = bcShot([0.9, 0.2, 8.6], [0.75, -0.2, 0], 50);
  const SHIP = bcShot([10.4, 3.0, 13.8], [15.4, 0.7, 0], 42);
  const PORTA = bcShot([10.2, 6.8, 15.5], [16, 0.4, 0], 40);
  const SINK1 = bcShot([10.6, 1.6, 14.0], [15.4, -0.4, 0], 42), SINK2 = bcShot([10.6, -3.0, 14.0], [15.4, -4.9, 0], 42);
  const CTA = bcShot([10.8, 3.4, 14.5], [16, -3.6, 0], 42);
  const creep = (c: BcCam, u: number, d = 0.6): BcCam => ({ ...c, pos: [c.pos[0], c.pos[1], c.pos[2] - d * bcC(u)] });
  let cam: BcCam;
  if (t < K.bola0) cam = bcBlend(HOOK0, HOOK1, t / 3.3);
  else if (t < K.ocho0) cam = bcBlend(bcBlend(HOOK1, BOLA1, (t - K.bola0) / 0.9), BOLA2, (t - K.agua - 0.15) / 1.3);
  else if (t < K.caja0) cam = creep(bcBlend(BOLA2, BAL, (t - K.ocho0) / 1.4), (t - K.ocho0 - 1.4) / 2.4, 1.0);
  else if (t < K.arq0) cam = bcBlend(creep(BAL, 1, 1.0), CAJA, (t - K.caja0) / 1.2);
  else if (t < K.apa0) cam = creep(bcBlend(CAJA, COL, (t - K.arq0) / 1.3), (t - K.arq0 - 1.3) / 2.3, 0.8);
  else if (t < K.hue0) cam = creep(bcBlend(creep(COL, 1, 0.8), APA, (t - K.apa0) / 1.3), (t - K.apa0 - 1.3) / 4.4, 0.5);
  else if (t < K.por0) cam = creep(bcBlend(creep(APA, 1, 0.5), SHIP, (t - K.hue0) / 1.4), (t - K.hue0 - 1.4) / 4, 0.8);
  else if (t < K.hun0) cam = bcBlend(creep(SHIP, 1, 0.8), PORTA, (t - K.por0) / 2.0);
  else if (t < K.cta0) cam = bcBlend(bcBlend(PORTA, SINK1, (t - K.hun0) / 1.0), SINK2, (t - K.desap - 0.2) / 1.7);
  else cam = bcBlend(SINK2, CTA, (t - K.cta0) / 2.2);
  bcPlace(cam);

  // ---------------- el barco ----------------
  const sinkU = bcE((t - K.desap - 0.2) / 1.6);
  const fill = bcE((t - K.entra) / 1.1);
  const xray = Math.max(bcE((t - K.aparta2) / 0.6) * (1 - bcE((t - K.por0 - 0.3) / 0.6)), 0.55 * fill * (1 - bcE((t - K.fondo) / 0.8)));
  BC.ship.pose({
    t, y: bcL(-0.62 + bcWave(X.ship, 0, t), -5.95, sinkU) - 0.25 * fill * (1 - sinkU),
    tilt: 0.02 * Math.sin(t * 0.9) * (1 - sinkU) + 0.12 * sinkU, roll: 0.015 * Math.sin(t * 1.1) * (1 - sinkU),
    xray, air: bcE((t - K.interior) / 0.5) + bcE((t - K.aparta2) / 0.6) * 0.5, fill,
    boxes: t < K.porta ? 0.45 : bcL(0.45, 1, bcC((t - K.porta) / 1.2)),
  });
  if (t > K.desap) BC.bubbles.pose(t, K.desap, [X.ship, bcL(-0.6, -5.4, sinkU), 0], 1.8, 2.6);

  // ---------------- la bola ----------------
  const drop = K.agua - 0.75;
  if (t > drop - 0.4) {
    BC.ball.visible = true;
    const y = t < K.agua ? bcL(3.2, 0.0, bcIn((t - drop) / 0.75)) : bcL(0.0, BC_FLOOR + 0.45, bcE((t - K.agua) / 1.3));
    BC.ball.position.set(0, t < drop ? 3.2 + 0.05 * Math.sin(t * 4) : y, 0);
    BC.ball.scale.setScalar(t < drop ? bcBack((t - drop + 0.4) / 0.35) : 1);
    if (t > K.agua && t < K.agua + 0.9) { BC.splash.g.position.set(0, 0.03, 0); BC.splash.pose((t - K.agua) / 0.9); }
    if (t > K.agua && t < K.agua + 3) BC.bubbles.pose(t, K.agua, [0, y, 0], 0.25, 1.6);
  }
  // ---------------- la balanza ----------------
  BC.balance.pose(t < K.ocho ? 0 : bcC((t - K.ocho) / 0.75) * 8, t);
  // ---------------- la caja ----------------
  if (t > K.caja0 + 0.3) {
    BC.box.g.visible = true;
    const pop = bcBack((t - K.caja0 - 0.3) / 0.4);
    BC.box.pose(bcC((t - K.haces) / 0.6));
    const floatY = -0.36 + bcWave(0, 0, t);
    const y = t < K.hueca ? 1.2 + 0.05 * Math.sin(t * 2) : bcL(1.2, floatY, bcE((t - K.hueca) / (K.flota - K.hueca)));
    BC.box.g.position.set(0, t < K.flota ? y : floatY, 0);
    BC.box.g.rotation.set(0.03 * Math.sin(t * 1.3), 0.3 + 0.05 * Math.sin(t * 0.5), 0.03 * Math.sin(t * 1.1));
    BC.box.g.scale.setScalar(pop);
    if (t > K.flota - 0.1 && t < K.flota + 0.8) { BC.splash.g.position.set(0, 0.03, 0); BC.splash.pose((t - K.flota + 0.1) / 0.9); }
  }
  // ---------------- agua apartada y fuerzas ----------------
  if (t > K.aparta - 0.1 && t < K.hue0 + 1.0) {
    const out = bcE((t - K.aparta) / 0.6), gone = bcE((t - K.hue0) / 0.6);
    BC.ghost.visible = true;
    BC.ghost.position.set(bcL(0.2, 1.6, out), bcL(-0.5, 1.0, out) + 0.04 * Math.sin(t * 2), 0);
    BC.ghost.scale.setScalar(bcL(0.6, 0.8, out) * (1 - gone));
    BC.up.g.position.set(0, -2.0, 0); BC.up.pose(1.4 * bcBack((t - K.empuja) / 0.4) * (1 - gone));
    BC.down.g.position.set(0, 2.2, 0); BC.down.pose(1.35 * bcBack((t - K.fuerza) / 0.4) * (1 - gone));
  }
};
p3Shots(['hook', 'bola', 'ocho', 'caja', 'arqui', 'aparta', 'hueco', 'porta', 'hunde', 'cta'].map((id) => ({ id })), bcInit, (t) => bcFrame(t));
