// ¿Cómo flota un barco de acero? — el mundo 3D (prefijo bc), piel "holograma científico" (guias/estilo-3d.md).
// Un solo set: el tanque de agua. Cada pieza tiene pose(...) para ponerla en cualquier estado desde t.
type BcV3 = [number, number, number];
const BC: any = {};
const bcC = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const bcE = (x: number) => { x = bcC(x); return x * x * (3 - 2 * x); };
const bcIn = (x: number) => { x = bcC(x); return x * x * x; };
const bcBack = (x: number) => { x = bcC(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const bcL = (a: number, b: number, u: number) => a + (b - a) * u;
const bcL3 = (a: BcV3, b: BcV3, u: number): BcV3 => [bcL(a[0], b[0], u), bcL(a[1], b[1], u), bcL(a[2], b[2], u)];
const bcK = (scene: string, key: string, fb: number): number => {
  try { const s = SCENES.scenes.find((x) => x.id === scene); const k = (s?.keys || []).find((k) => k.id === key) as { t?: number } | undefined; return k?.t ?? fb; } catch { return fb; }
};
const bcT0 = (scene: string, fb: number): number => { try { return SCENES.scenes.find((x) => x.id === scene)?.t0 ?? fb; } catch { return fb; } };
// las olas: la misma función mueve la superficie y lo que flota
const bcWave = (x: number, z: number, t: number) => 0.07 * Math.sin(0.55 * x + 1.25 * t) + 0.045 * Math.sin(0.85 * z - 1.05 * t + 0.6 * x);
const BC_FLOOR = -6;
const BC_COL = { steel: '#ff9a3c', steelHi: '#ffc27a', water: '#4fd8ff', air: '#dff4ff', bg: '#060b18', fog: '#0a1a36' };

// ---- materiales
const bcSteel = () => new THREE.MeshStandardMaterial({ color: BC_COL.steel, metalness: 0.75, roughness: 0.32, emissive: '#7a3608', emissiveIntensity: 0.35 });
const bcGlowLine = (col: string, op = 1) => new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op });
const bcGhostMat = (col: string, op: number) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.6, transparent: true, opacity: op, depthWrite: false, roughness: 0.3 });
const bcEdges = (geo: THREE.BufferGeometry, col: string, op = 1, thr = 20) => new THREE.LineSegments(new THREE.EdgesGeometry(geo, thr), bcGlowLine(col, op));
// halo (brillo falso): sprite aditivo con degradado radial
const bcHaloTex = (() => { let tex: THREE.Texture | null = null; return () => {
  if (tex) return tex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.35)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); tex = new THREE.CanvasTexture(c); return tex;
}; })();
const bcHalo = (col: string, size: number) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bcHaloTex(), color: col, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  s.scale.setScalar(size); return s;
};

// ================= el agua y el fondo =================
const bcWater = () => {
  const g = new THREE.Group();
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(90, 50).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#0d4f7a', emissive: '#0a3352', emissiveIntensity: 0.6, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide, roughness: 0.2 }));
  veil.position.set(4, -0.02, -5); veil.renderOrder = 2; g.add(veil);
  // líneas de la superficie (se ondulan cada fotograma)
  const lines: THREE.Line[] = [], NX = 160;
  for (let j = 0; j < 30; j++) {
    const z = -24 + j * 1.1, pos = new Float32Array(NX * 3);
    for (let i = 0; i < NX; i++) { pos[i * 3] = -36 + i * 0.5; pos[i * 3 + 2] = z; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const ln = new THREE.Line(geo, bcGlowLine(BC_COL.water, 0.55 - Math.abs(j - 22) * 0.012)); ln.renderOrder = 3; lines.push(ln); g.add(ln);
  }
  // el fondo del tanque: rejilla que se pierde en la niebla
  const grid = new THREE.GridHelper(90, 90, '#2fa8d8', '#174a70'); grid.position.set(4, BC_FLOOR, -5); g.add(grid);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 50).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#06142a', roughness: 1 }));
  floor.position.set(4, BC_FLOOR - 0.02, -5); g.add(floor);
  // motas que flotan bajo el agua
  const motes: THREE.Mesh[] = [];
  const moteGeo = new THREE.SphereGeometry(0.035, 6, 4), moteMat = new THREE.MeshBasicMaterial({ color: '#8fe6ff', transparent: true, opacity: 0.6 });
  for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(moteGeo, moteMat); motes.push(m); g.add(m); }
  return { g, pose(t: number) {
    for (const ln of lines) {
      const a = ln.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < NX; i++) a.setY(i, bcWave(a.getX(i), a.getZ(i), t));
      a.needsUpdate = true;
    }
    motes.forEach((m, i) => {
      const x = -24 + ((i * 7.31) % 56), z = -14 + ((i * 3.77) % 18), y = BC_FLOOR + 0.4 + (((i * 0.173 + t * 0.06) % 1)) * 5.2;
      m.position.set(x + Math.sin(t * 0.4 + i) * 0.3, y, z);
    });
  } };
};

// ================= el portacontenedores =================
const bcShip = () => {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const shape = new THREE.Shape();
  shape.moveTo(-3.2, -0.72); shape.lineTo(1.9, -0.72); shape.quadraticCurveTo(3.0, -0.6, 3.3, 0); shape.quadraticCurveTo(3.0, 0.6, 1.9, 0.72); shape.lineTo(-3.2, 0.72); shape.closePath();
  const ext = (h: number) => new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2);
  const redM = new THREE.MeshStandardMaterial({ color: '#c8402c', roughness: 0.5, metalness: 0.3, transparent: true });
  const blueM = new THREE.MeshStandardMaterial({ color: '#1d2f55', roughness: 0.45, metalness: 0.4, transparent: true });
  const low = new THREE.Mesh(ext(0.6), redM), high = new THREE.Mesh(ext(0.7), blueM); high.position.y = 0.6;
  body.add(low, high);
  const rim = bcEdges(ext(1.3), BC_COL.steel, 0.95, 25); body.add(rim);
  const deck = new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#39445e', roughness: 0.8, transparent: true })); deck.position.y = 1.3; body.add(deck);
  const bridge = new THREE.Group(); bridge.position.set(-2.6, 1.3, 0); body.add(bridge);
  bridge.add(p3Mesh(p3Box(0.7, 1.0, 1.2), '#e8edf5', { p: [0, 0.5, 0] }), p3Mesh(p3Box(0.72, 0.14, 1.22), '#16203a', { p: [0, 0.82, 0] }));
  const lightB = bcHalo('#ff4d4d', 0.25); lightB.position.set(-2.6, 2.45, 0); body.add(lightB);
  // contenedores: 7 x 3 x 2
  const cols = ['#e5484d', '#4da3ff', '#ffc83d', '#3ccf91', '#e8edf5', '#8b6cff'], boxes: THREE.Mesh[] = [];
  for (let l = 0; l < 2; l++) for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
    const m = p3Mesh(p3Box(0.56, 0.36, 0.38), cols[(c * 3 + r + l * 2) % 6], { p: [-1.75 + c * 0.6, 1.49 + l * 0.38, -0.42 + r * 0.42] });
    boxes.push(m); body.add(m);
  }
  // aire (rayos X) y agua que entra
  const inner = new THREE.Shape(); inner.moveTo(-3.0, -0.6); inner.lineTo(1.8, -0.6); inner.quadraticCurveTo(2.7, -0.5, 2.95, 0); inner.quadraticCurveTo(2.7, 0.5, 1.8, 0.6); inner.lineTo(-3.0, 0.6); inner.closePath();
  const innerGeo = new THREE.ExtrudeGeometry(inner, { depth: 1.15, bevelEnabled: false }).rotateX(-Math.PI / 2);
  const airM = new THREE.MeshBasicMaterial({ color: BC_COL.air, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const air = new THREE.Mesh(innerGeo, airM); air.position.y = 0.08; body.add(air);
  const airDots: THREE.Mesh[] = [], dotGeo = new THREE.SphereGeometry(0.04, 6, 4), dotM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 });
  for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(dotGeo, dotM); airDots.push(d); body.add(d); }
  const fillM = bcGhostMat(BC_COL.water, 0.75), fill = new THREE.Mesh(innerGeo.clone(), fillM); fill.position.y = 0.08; body.add(fill);
  return { g, pose(o: { t: number; y: number; tilt?: number; xray?: number; fill?: number; air?: number; boxes?: number; roll?: number }) {
    g.position.y = o.y; body.rotation.z = (o.tilt ?? 0); body.rotation.x = o.roll ?? 0;
    const x = o.xray ?? 0, op = 1 - 0.78 * x;
    redM.opacity = op; blueM.opacity = op; (deck.material as THREE.MeshStandardMaterial).opacity = op;
    redM.depthWrite = blueM.depthWrite = x < 0.05;
    const a = (o.air ?? 0) * (1 - (o.fill ?? 0));
    airM.opacity = 0.22 * a;
    dotM.opacity = 0.9 * a;
    airDots.forEach((d, i) => d.position.set(-2.7 + ((i * 1.37) % 5.2), 0.2 + (((i * 0.31 + o.t * 0.15) % 1)) * 0.95, -0.5 + ((i * 0.53) % 1.0)));
    const f = o.fill ?? 0; fill.visible = f > 0.01; fill.scale.y = Math.max(0.01, f);
    const nb = Math.round((o.boxes ?? 1) * boxes.length);
    boxes.forEach((b, i) => { const k = i % 21, col = k % 7, row = Math.floor(k / 7), order = (i >= 21 ? 21 : 0) + row * 7 + col; b.visible = order < nb; });
  } };
};

// ================= bola, caja plegable =================
const bcBall = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.45, 40, 24), bcSteel()); return m; };
const bcFoldBox = () => {
  const g = new THREE.Group(), M = bcSteel(), W = 1.6, D = 1.2, H = 0.6, T = 0.05;
  const base = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), M); base.position.y = T / 2; g.add(base);
  g.add(bcEdges(new THREE.BoxGeometry(W, T, D), BC_COL.steelHi, 0.9).translateY(T / 2));
  const walls: { pivot: THREE.Group; axis: 'x' | 'z'; sign: number }[] = [];
  const mk = (w: number, px: number, pz: number, axis: 'x' | 'z', sign: number, rotY: number) => {
    const pivot = new THREE.Group(); pivot.position.set(px, T, pz); g.add(pivot);
    const inner = new THREE.Group(); inner.rotation.y = rotY; pivot.add(inner);
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, H, T), M); wall.position.set(0, H / 2, 0); inner.add(wall);
    const e = bcEdges(new THREE.BoxGeometry(w, H, T), BC_COL.steelHi, 0.9); e.position.copy(wall.position); inner.add(e);
    walls.push({ pivot, axis, sign });
  };
  mk(W, 0, D / 2, 'x', 1, 0); mk(W, 0, -D / 2, 'x', -1, 0); mk(D, W / 2, 0, 'z', -1, Math.PI / 2); mk(D, -W / 2, 0, 'z', 1, Math.PI / 2);
  return { g, pose(fold: number) {
    const a = (1 - bcE(fold)) * Math.PI / 2;
    for (const w of walls) { w.pivot.rotation.set(0, 0, 0); if (w.axis === 'x') w.pivot.rotation.x = w.sign * a; else w.pivot.rotation.z = w.sign * a; }
  } };
};

// ================= balanza =================
const bcBalance = () => {
  const g = new THREE.Group(), holo = BC_COL.water;
  const disc = new THREE.CylinderGeometry(1.5, 1.5, 0.18, 40);
  g.add(new THREE.Mesh(disc, bcGhostMat('#123a66', 0.85)).translateY(0.09), bcEdges(disc, holo, 0.9).translateY(0.09));
  g.add(p3Mesh(p3Cyl(0.07, 0.07, 2.3, 12), '#9fb3cc', { p: [0, 1.33, 0] }));
  g.add(p3Mesh(p3Cone(0.22, 0.35, 3), '#cfd8e6', { p: [0, 2.55, 0] }));
  const beam = new THREE.Group(); beam.position.y = 2.6; g.add(beam);
  beam.add(p3Mesh(p3Box(3.4, 0.09, 0.14), '#cfd8e6'));
  const pans: THREE.Group[] = [], hangers: THREE.Line[] = [];
  for (const s of [-1, 1]) {
    const pan = new THREE.Group(); g.add(pan); pans.push(pan);
    const pg = new THREE.CylinderGeometry(0.62, 0.5, 0.07, 32);
    pan.add(new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: '#9fb3cc', metalness: 0.6, roughness: 0.35 })), bcEdges(pg, holo, 0.7));
    const hg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
    const h = new THREE.LineSegments(hg, bcGlowLine('#cfd8e6', 0.9)); g.add(h); hangers.push(h as unknown as THREE.Line);
    void s;
  }
  const cube = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), bcSteel()); pans[0].add(cube); cube.position.y = 0.29;
  pans[0].add(bcEdges(new THREE.BoxGeometry(0.5, 0.5, 0.5), BC_COL.steelHi, 0.9).translateY(0.29));
  const water: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) {
    const c = new THREE.Group(), bg = new THREE.BoxGeometry(0.46, 0.46, 0.46);
    c.add(new THREE.Mesh(bg, bcGhostMat(BC_COL.water, 0.45)), bcEdges(bg, BC_COL.water, 0.95));
    c.position.set(((i % 2) - 0.5) * 0.48, 0.27 + Math.floor(i / 4) * 0.48, ((Math.floor(i / 2) % 2) - 0.5) * 0.48);
    pans[1].add(c); water.push(c);
  }
  return { g, pose(n: number, t: number) {
    const a = 0.26 * (1 - bcC(n / 8)) + 0.01 * Math.sin(t * 2.2) * (n >= 8 ? 1 : 0.4);
    beam.rotation.z = a;
    [-1, 1].forEach((s, i) => {
      const ex = s * 1.6 * Math.cos(a), ey = 2.6 + s * 1.6 * Math.sin(a);
      pans[i].position.set(ex, ey - 1.0, 0);
      const p = hangers[i].geometry.getAttribute('position') as THREE.BufferAttribute;
      p.setXYZ(0, ex, ey, 0); p.setXYZ(1, ex - 0.5, ey - 0.97, 0); p.setXYZ(2, ex, ey, 0); p.setXYZ(3, ex + 0.5, ey - 0.97, 0); p.needsUpdate = true;
    });
    water.forEach((c, i) => { const k = bcC(n - i); c.visible = k > 0.01; c.scale.setScalar(bcBack(k)); });
  } };
};

// ================= columna de Arquímedes =================
const bcColumn = () => {
  const g = new THREE.Group(), holo = BC_COL.water;
  const disc = new THREE.CylinderGeometry(1.3, 1.3, 0.16, 40);
  g.add(new THREE.Mesh(disc, bcGhostMat('#123a66', 0.85)).translateY(0.08), bcEdges(disc, holo, 0.9).translateY(0.08));
  const add = (geo: THREE.BufferGeometry, y: number, thr = 20) => { const m = new THREE.Mesh(geo, bcGhostMat('#2a6fa8', 0.28)); m.position.y = y; const e = bcEdges(geo, holo, 1, thr); e.position.y = y; g.add(m, e); };
  add(new THREE.BoxGeometry(1.1, 0.22, 1.1), 0.27);
  add(new THREE.CylinderGeometry(0.36, 0.42, 2.9, 20, 1, true), 1.83, 1);
  add(new THREE.CylinderGeometry(0.55, 0.36, 0.22, 20), 3.38);
  add(new THREE.BoxGeometry(1.25, 0.2, 1.25), 3.59);
  const halo = bcHalo('#4fd8ff', 3.6); halo.position.y = 1.9; (halo.material as THREE.SpriteMaterial).opacity = 0.35; g.add(halo);
  return { g };
};

// ================= bloque de agua apartada, flechas, burbujas, salpicadura =================
const bcGhost = () => { const g = new THREE.Group(), geo = new THREE.BoxGeometry(1.6, 0.38, 1.2); g.add(new THREE.Mesh(geo, bcGhostMat(BC_COL.water, 0.5)), bcEdges(geo, BC_COL.water, 1)); return g; };
const bcArrow = (col: string) => {
  const g = new THREE.Group(), M = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.9, roughness: 0.4 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1, 14), M); shaft.position.y = 0.5;
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.38, 20), M);
  g.add(shaft, head);
  const halo = bcHalo(col, 1.2); g.add(halo);
  return { g, pose(len: number) { g.visible = len > 0.02; shaft.scale.y = Math.max(0.01, len); shaft.position.y = len / 2; head.position.y = len + 0.18; halo.position.y = len * 0.6; } };
};
const bcBubbles = (n: number) => {
  const g = new THREE.Group(), geo = new THREE.SphereGeometry(1, 10, 8), M = new THREE.MeshStandardMaterial({ color: '#dff4ff', emissive: '#9fdcff', emissiveIntensity: 0.5, transparent: true, opacity: 0.75, roughness: 0.1 });
  const list: THREE.Mesh[] = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, M); list.push(m); g.add(m); }
  return { g, pose(t: number, t0: number, at: BcV3, spread: number, life = 2.2) {
    list.forEach((m, i) => {
      const born = t0 + (i % 12) * 0.09 + Math.floor(i / 12) * 0.35, a = t - born;
      if (a < 0 || a > life) { m.visible = false; return; }
      m.visible = true; const r = 0.04 + ((i * 7) % 5) * 0.02; m.scale.setScalar(r);
      m.position.set(at[0] + Math.sin(i * 12.9) * spread + Math.sin(a * 3 + i) * 0.08, at[1] + a * 1.9, at[2] + Math.cos(i * 7.7) * spread * 0.6);
      if (m.position.y > -0.05) m.visible = false;
    });
  } };
};
const bcSplash = () => {
  const g = new THREE.Group(), ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 48).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#bff1ff', transparent: true }));
  g.add(ring);
  const drops: THREE.Mesh[] = [], dg = new THREE.SphereGeometry(0.06, 8, 6), dm = new THREE.MeshBasicMaterial({ color: '#bff1ff' });
  for (let i = 0; i < 10; i++) { const d = new THREE.Mesh(dg, dm); drops.push(d); g.add(d); }
  return { g, pose(u: number) {
    g.visible = u > 0 && u < 1;
    ring.scale.setScalar(0.4 + u * 1.8); (ring.material as THREE.MeshBasicMaterial).opacity = 1 - u;
    drops.forEach((d, i) => { const a = (i / 10) * Math.PI * 2, r = 0.3 + u * 0.9; d.position.set(Math.cos(a) * r, 1.6 * u - 2.4 * u * u + 0.05, Math.sin(a) * r); d.visible = d.position.y > 0; });
  } };
};

// ================= el set =================
const BC_X = { balance: -8, box: 0, column: 6, ship: 16 };
const bcInit = (w: World) => {
  const st = BC.st = p3Stage(w, { finish: { vignette: 0.6, grain: 0.015, sat: 1.12 } }), sc = st.scene;
  sc.background = new THREE.Color(BC_COL.bg); sc.fog = new THREE.Fog(BC_COL.fog, 14, 52);
  sc.add(new THREE.HemisphereLight('#7fb6ff', '#0a1020', 0.9));
  const key = new THREE.DirectionalLight('#dbeaff', 2.2); key.position.set(6, 12, 9); sc.add(key, key.target);
  const rimL = new THREE.DirectionalLight('#4fd8ff', 1.2); rimL.position.set(-8, 4, -10); sc.add(rimL);
  BC.water = bcWater(); st.add(BC.water.g);
  BC.ship = bcShip(); BC.ship.g.position.set(BC_X.ship, 0, 0); BC.ship.g.rotation.y = 0.15; st.add(BC.ship.g);
  BC.ball = st.add(bcBall());
  BC.box = bcFoldBox(); st.add(BC.box.g);
  BC.balance = bcBalance(); BC.balance.g.position.set(BC_X.balance, 0, -1); st.add(BC.balance.g);
  BC.column = bcColumn(); BC.column.g.position.set(BC_X.column, 0, -2.5); st.add(BC.column.g);
  BC.ghost = st.add(bcGhost());
  BC.up = bcArrow(BC_COL.water); st.add(BC.up.g);
  BC.down = bcArrow(BC_COL.steel); BC.down.g.rotation.z = Math.PI; st.add(BC.down.g);
  BC.bubbles = bcBubbles(36); st.add(BC.bubbles.g);
  BC.splash = bcSplash(); st.add(BC.splash.g);
  return st;
};
// lo que vuelve a su sitio en cada fotograma
const bcReset = (t: number) => {
  BC.water.pose(t);
  BC.ship.pose({ t, y: -0.62 + bcWave(BC_X.ship, 0, t), tilt: 0.02 * Math.sin(t * 0.9), roll: 0.015 * Math.sin(t * 1.1), boxes: 1 });
  BC.ball.visible = false; BC.box.g.visible = false; BC.ghost.visible = false; BC.up.pose(0); BC.down.pose(0);
  BC.bubbles.pose(t, -99, [0, 0, 0], 0); BC.splash.pose(0);
  BC.balance.g.position.y = 0.04 + bcWave(BC_X.balance, -1, t) * 0.6; BC.balance.pose(8, t);
  BC.column.g.position.y = 0.04 + bcWave(BC_X.column, -2.5, t) * 0.6;
};
// cámara
interface BcCam { pos: BcV3; tgt: BcV3; fov: number }
const bcShot = (pos: BcV3, tgt: BcV3, fov = 40): BcCam => ({ pos, tgt, fov });
const bcBlend = (a: BcCam, b: BcCam, u: number): BcCam => { const e = bcE(u); return { pos: bcL3(a.pos, b.pos, e), tgt: bcL3(a.tgt, b.tgt, e), fov: bcL(a.fov, b.fov, e) }; };
const bcPlace = (c: BcCam) => BC.st.look(c.pos, c.tgt, c.fov);

// ================= tomas de prueba (core/world.ts) =================
p3Shots([
  { id: 'test-set' }, { id: 'test-ship' }, { id: 'test-ballbox' }, { id: 'test-balance' }, { id: 'test-column' }, { id: 'test-forces' },
], bcInit, (t, u, shot) => {
  bcReset(t);
  const X = BC_X;
  if (shot.id === 'test-set') bcPlace(bcShot([4, 5 + u * 2, 20], [4, -0.5, -2], 46));
  else if (shot.id === 'test-ship') {
    const k = Math.min(3, Math.floor(u * 4));
    bcPlace(k < 3 ? bcShot([X.ship - 3.5, 2.6, 8], [X.ship, 0.6, 0], 40) : bcShot([X.ship - 3.5, -2.0, 8], [X.ship, -3.5, 0], 40));
    BC.ship.pose({ t, y: k === 3 ? -4.5 : -0.62, xray: k === 1 ? 1 : k === 2 ? 0.6 : 0, air: k === 1 ? 1 : 0, fill: k === 2 ? 0.7 : 0, boxes: k === 0 ? 0.5 : 1, tilt: k === 3 ? 0.12 : 0 });
    if (k === 3) BC.bubbles.pose(t, t - 0.6, [X.ship, -3.5, 0], 1.6);
  } else if (shot.id === 'test-ballbox') {
    bcPlace(bcShot([1.2, 1.6, 6.5], [0, 0.0, 0], 40));
    const k = Math.min(3, Math.floor(u * 4));
    if (k === 0) { BC.ball.visible = true; BC.ball.position.set(0, 1.8, 0); }
    if (k === 1) { BC.ball.visible = true; BC.ball.position.set(0, -2.2, 0); BC.splash.g.position.set(0, 0.02, 0); BC.splash.pose(0.4); BC.bubbles.pose(t, t - 0.5, [0, -2.2, 0], 0.3); }
    if (k >= 2) { BC.box.g.visible = true; BC.box.pose(k === 2 ? 0.4 : 1); BC.box.g.position.set(0, k === 2 ? 1.2 : -0.36 + bcWave(0, 0, t), 0); }
  } else if (shot.id === 'test-balance') {
    bcPlace(bcShot([X.balance + 1.2, 2.6, 5.8], [X.balance, 1.7, -1], 40));
    BC.balance.pose(u < 0.5 ? 0 : 8, t);
  } else if (shot.id === 'test-column') bcPlace(bcShot([X.column - 1.5, 1.4, 5.5], [X.column, 2.0, -2.5], 40));
  else if (shot.id === 'test-forces') {
    bcPlace(bcShot([0.8, 0.1, 6.8], [0.6, -0.3, 0], 42));
    BC.box.g.visible = true; BC.box.pose(1); BC.box.g.position.set(0, -0.36, 0);
    BC.ghost.visible = true; BC.ghost.position.set(2.0, 1.0, 0);
    BC.up.g.position.set(0, -1.6, 0); BC.up.pose(1.0);
    BC.down.g.position.set(0, 2.1, 0); BC.down.pose(1.0);
  }
});
