// =====================================================================
//  Mundo de "¿Por qué el café te quita el sueño?" (2D + capa pro). Ver plan.md.
//  Todo se posa desde el tiempo t con funciones puras (cfKitchen / cfBrain): las escenas del mismo set
//  leen la misma función, así que entre ellas no hay salto (parece un solo plano).
//  Prefijo cf: todos los world.ts comparten un ámbito global.
// =====================================================================
const cfClamp = (x: number) => Math.min(1, Math.max(0, x));
const cfEase = (u: number) => { const x = cfClamp(u); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const cfEaseIn = (u: number) => { const x = cfClamp(u); return x * x * x; };
const cfEaseOut = (u: number) => { const x = cfClamp(u); return 1 - Math.pow(1 - x, 3); };
const cfRamp = (t: number, a: number, b: number) => cfEase((t - a) / (b - a));
const cfLerp = (a: number, b: number, u: number) => a + (b - a) * u;
// resorte 0 -> 1 con rebote, desde t0
const cfSpring = (t: number, t0: number) => { if (t <= t0) return 0; const s = t - t0; return 1 - Math.exp(-7 * s) * Math.cos(14 * s); };
// el tiempo de una tecla de otra escena (para que las funciones del set sepan cuándo pasa cada cosa)
const cfK = (scene: string, key: string) => {
  const s = SCENES.scenes.find((x) => x.id === scene);
  const k = s && (s.keys || []).find((x) => x.id === key);
  return k ? k.t : (s ? s.t0 + 0.5 : 0);
};
const cfT0 = (scene: string) => SCENES.scenes.find((x) => x.id === scene)?.t0 ?? 0;
// conecta una función de pose al timeline durante la escena (la llama en cada fotograma con el tiempo absoluto)
const cfRig = (tl: gsap.core.Timeline, s: Scene, pose: (t: number) => void) => {
  const o = { t: s.t0 };
  pose(s.t0);
  tl.fromTo(o, { t: s.t0 }, { t: s.t1, duration: s.t1 - s.t0, ease: 'none', immediateRender: false, onUpdate: () => pose(o.t) }, s.t0);
};
const cfSet = (root: Element, id: string, attrs: Record<string, string | number>) => {
  const e = root.querySelector('#' + id); if (!e) return;
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
};
// cámara: escala s alrededor del punto (cx, cy), que queda en el centro de la pantalla
const cfCamAttr = (cx: number, cy: number, s: number) => `translate(540 960) scale(${s.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`;
// fotogramas clave de cámara con easing entre ellos
type CfCam = { t: number; cx: number; cy: number; s: number };
const cfCamAt = (keys: CfCam[], t: number): CfCam => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) if (t < keys[i].t) {
    const a = keys[i - 1], b = keys[i], u = cfEase((t - a.t) / (b.t - a.t));
    return { t, cx: cfLerp(a.cx, b.cx, u), cy: cfLerp(a.cy, b.cy, u), s: cfLerp(a.s, b.s, u) };
  }
  return keys[keys.length - 1];
};
const cfStars = (n: number, x0: number, y0: number, w: number, h: number) =>
  [...Array(n)].map((_, i) => `<circle class="cf-star" cx="${x0 + ((i * 197) % w)}" cy="${y0 + ((i * 331) % h)}" r="${1.5 + (i % 3)}" fill="#fff"/>`).join('');

// ---------- defs compartidos ----------
const cfDefs = () => `
  <linearGradient id="cfWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f1d4f"/><stop offset="1" stop-color="#160c2b"/></linearGradient>
  <radialGradient id="cfLamp" cx="0.5" cy="0.3" r="0.6"><stop offset="0" stop-color="#ffcf8a" stop-opacity="0.55"/><stop offset="0.5" stop-color="#ff9f5a" stop-opacity="0.12"/><stop offset="1" stop-color="#ff9f5a" stop-opacity="0"/></radialGradient>
  <linearGradient id="cfNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1033"/><stop offset="1" stop-color="#2c2f74"/></linearGradient>
  <linearGradient id="cfDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
  <linearGradient id="cfTable" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a2c"/><stop offset="1" stop-color="#3a2114"/></linearGradient>
  <linearGradient id="cfSweater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd3bc"/><stop offset="1" stop-color="#15806f"/></linearGradient>
  <linearGradient id="cfMugG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff6b6f"/><stop offset="0.6" stop-color="#e5484d"/><stop offset="1" stop-color="#a92a35"/></linearGradient>
  <radialGradient id="cfSkin" cx="0.45" cy="0.4" r="0.6"><stop offset="0" stop-color="#ffd9b8"/><stop offset="1" stop-color="#e9b48d"/></radialGradient>
  <radialGradient id="cfVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient>
  <radialGradient id="cfBrainBg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="#5a1a70"/><stop offset="0.6" stop-color="#2a0b3c"/><stop offset="1" stop-color="#10041c"/></radialGradient>
  <radialGradient id="cfAde" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#c7a8ff"/><stop offset="1" stop-color="#6a3fd6"/></radialGradient>
  <radialGradient id="cfCaf" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#ffd08a"/><stop offset="1" stop-color="#e86a12"/></radialGradient>
  <filter id="cfGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="cfSoft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22"/></filter>`;

// ---------- SET 1: la cocina de noche ----------
const cfSofi = () => `
  <g id="cfSofi">
    <path d="M330 1330 Q335 1130 455 1095 L625 1095 Q745 1130 750 1330 Z" fill="url(#cfSweater)"/>
    <path d="M470 1095 Q540 1150 610 1095" fill="none" stroke="#12695c" stroke-width="10" stroke-linecap="round"/>
    <rect x="510" y="1050" width="60" height="60" rx="20" fill="#e9b48d"/>
    <path d="M420 990 Q420 850 540 845 Q660 850 662 990 L668 1060 Q640 1010 630 960 Q560 930 470 965 Q448 1010 414 1062 Z" fill="#3a2318"/>
    <circle cx="540" cy="985" r="100" fill="url(#cfSkin)"/>
    <path d="M440 960 Q450 870 540 868 Q635 870 645 955 Q600 905 540 912 Q470 905 440 960 Z" fill="#4a2c1d"/>
    <circle cx="478" cy="1030" r="18" fill="#ff8a8a" opacity="0.45"/><circle cx="602" cy="1030" r="18" fill="#ff8a8a" opacity="0.45"/>
    <g id="cfBags" opacity="0"><path d="M486 1012 Q505 1022 524 1012" stroke="#9a6a6a" stroke-width="4" fill="none"/><path d="M556 1012 Q575 1022 594 1012" stroke="#9a6a6a" stroke-width="4" fill="none"/></g>
    <ellipse id="cfEyeL" cx="505" cy="988" rx="20" ry="22" fill="#fff"/><ellipse id="cfEyeR" cx="575" cy="988" rx="20" ry="22" fill="#fff"/>
    <circle id="cfPupL" cx="507" cy="990" r="11" fill="#2a1b14"/><circle id="cfPupR" cx="577" cy="990" r="11" fill="#2a1b14"/>
    <circle cx="511" cy="984" r="4" fill="#fff"/><circle cx="581" cy="984" r="4" fill="#fff"/>
    <rect id="cfLidL" x="482" y="964" width="46" height="0" fill="#f0c39d"/><rect id="cfLidR" x="552" y="964" width="46" height="0" fill="#f0c39d"/>
    <path id="cfMouth" d="M518 1042 Q540 1056 562 1042" stroke="#7a3a2a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M360 1300 Q380 1215 450 1230 L470 1300 Z" fill="#26a893"/><path d="M720 1300 Q700 1215 630 1230 L610 1300 Z" fill="#26a893"/>
  </g>`;
const cfMug = () => `
  <g id="cfMug"><g transform="translate(720 1260)">
    <g id="cfSteam" opacity="0.7">${[0, 1, 2].map((i) => `<path class="cf-steam" d="M${-30 + i * 30} -95 q 14 -25 0 -50 q -14 -25 0 -50" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.5"/>`).join('')}</g>
    <g id="cfMugBody">
      <path d="M62 -40 q 50 0 50 40 q 0 40 -50 40" stroke="#c23a42" stroke-width="16" fill="none"/>
      <rect x="-70" y="-80" width="140" height="130" rx="22" fill="url(#cfMugG)"/>
      <ellipse cx="0" cy="-80" rx="70" ry="16" fill="#5a2a1c"/><ellipse cx="0" cy="-82" rx="58" ry="10" fill="#3a1a10"/>
      <circle cx="-24" cy="-20" r="8" fill="#2a1414"/><ellipse id="cfMugEyeR" cx="24" cy="-20" rx="8" ry="8" fill="#2a1414"/>
      <path d="M-22 6 Q0 24 22 6" stroke="#2a1414" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="-44" cy="-40" rx="8" ry="22" fill="#fff" opacity="0.25"/>
    </g></g></g>`;
const cfClock = () => `
  <g transform="translate(830 720)">
    <circle r="108" fill="#ffcf8a" opacity="0.18" filter="url(#cfSoft)"/>
    <circle r="95" fill="#f6ecd9" stroke="#4a2f6a" stroke-width="10"/>
    ${[...Array(12)].map((_, i) => `<rect x="-3" y="-84" width="6" height="${i % 3 ? 10 : 18}" rx="3" fill="#4a2f6a" transform="rotate(${i * 30})"/>`).join('')}
    <rect id="cfHour" x="-6" y="-50" width="12" height="58" rx="6" fill="#2a1b3a"/>
    <rect id="cfMin" x="-4" y="-76" width="8" height="84" rx="4" fill="#e5484d"/>
    <circle r="10" fill="#2a1b3a"/>
  </g>`;
const cfKitchenSvg = () => svg(`
  <rect width="1080" height="1920" fill="url(#cfWall)"/>
  <g id="cfCam">
    ${[...Array(13)].map((_, i) => `<rect x="${i * 90}" y="0" width="34" height="1920" fill="#fff" opacity="0.025"/>`).join('')}
    <ellipse cx="540" cy="700" rx="760" ry="900" fill="url(#cfLamp)"/>
    <g transform="translate(130 520)">
      <rect x="-16" y="-16" width="372" height="442" rx="14" fill="#3b2a55"/>
      <rect width="340" height="410" fill="url(#cfDusk)"/>
      <rect id="cfNightSky" width="340" height="410" fill="url(#cfNight)"/>
      <g id="cfStars">${cfStars(22, 10, 10, 320, 300)}</g>
      <g id="cfMoon"><circle cx="230" cy="120" r="62" fill="#fff3c4" opacity="0.35" filter="url(#cfSoft)"/><circle cx="230" cy="120" r="44" fill="#fff0b8"/><circle cx="214" cy="110" r="9" fill="#e8d79a"/><circle cx="246" cy="136" r="6" fill="#e8d79a"/></g>
      <rect x="164" y="0" width="12" height="410" fill="#3b2a55"/><rect x="0" y="198" width="340" height="12" fill="#3b2a55"/>
      <rect x="-30" y="420" width="400" height="22" rx="8" fill="#4d3670"/>
    </g>
    ${cfClock()}
    <line x1="540" y1="-20" x2="540" y2="170" stroke="#140a24" stroke-width="6"/>
    <g transform="translate(540 180)"><circle cy="34" r="70" fill="#ffd27a" opacity="0.5" filter="url(#cfSoft)"/><path d="M-70 30 L-36 -20 L36 -20 L70 30 Z" fill="#f4b740"/><circle cy="36" r="16" fill="#fff6d8"/></g>
    ${cfSofi()}
    <rect x="-200" y="1300" width="1480" height="700" fill="url(#cfTable)"/><rect x="-200" y="1300" width="1480" height="14" fill="#9a6440"/>
    ${cfMug()}
  </g>
  <rect width="1080" height="1920" fill="url(#cfVig)"/>`, cfDefs());

// la hora del reloj (en horas, 17 = 5 de la tarde) a lo largo del video
const cfHourAt = (t: number) => {
  const tMitad = cfT0('mitad'), cinco = cfK('mitad', 'cinco'), tarde = cfK('noche', 'tarde'), diez = cfK('noche', 'diez');
  if (t < tMitad) return 22;
  if (t < tarde - 0.75) return cfLerp(17, 22, cfRamp(t, cinco - 0.2, cinco + 1.4));
  if (t < tarde) return cfLerp(22, 17, cfRamp(t, tarde - 0.75, tarde - 0.1));        // rebobina
  return cfLerp(17, 22, cfRamp(t, diez - 1.2, diez + 0.2));
};
const cfKitchenCamKeys = (): CfCam[] => {
  const hook1 = cfT0('adeno'), m = cfT0('mitad'), cinco = cfK('mitad', 'cinco'), mitad = cfK('mitad', 'mitad'), tarde = cfK('noche', 'tarde'), diez = cfK('noche', 'diez'), cta = cfT0('cta');
  return [
    { t: 0, cx: 540, cy: 960, s: 1.0 }, { t: hook1 - 0.55, cx: 540, cy: 990, s: 1.1 }, { t: hook1, cx: 540, cy: 990, s: 3.4 },   // inmersión en la cabeza
    { t: m, cx: 540, cy: 960, s: 1.02 }, { t: cinco - 0.3, cx: 560, cy: 940, s: 1.05 }, { t: cinco + 0.8, cx: 720, cy: 800, s: 1.28 },
    { t: mitad - 0.2, cx: 700, cy: 820, s: 1.24 }, { t: mitad + 0.7, cx: 540, cy: 960, s: 1.04 },
    { t: tarde - 0.8, cx: 540, cy: 950, s: 1.06 }, { t: tarde + 0.2, cx: 520, cy: 800, s: 1.2 }, { t: diez + 0.3, cx: 560, cy: 960, s: 1.12 },
    { t: cta - 0.1, cx: 560, cy: 980, s: 1.08 }, { t: cta + 1.4, cx: 620, cy: 1050, s: 1.15 }, { t: SCENES.duration, cx: 620, cy: 1060, s: 1.18 },
  ];
};
const cfKitchen = (sec: Element) => {
  const keys = cfKitchenCamKeys();
  const mugHop = cfK('hook', 'mug'), diez = cfK('noche', 'diez'), envia = cfK('cta', 'envia'), m = cfT0('mitad');
  const steam = sec.querySelectorAll('.cf-steam'), stars = sec.querySelectorAll('.cf-star');
  return (t: number) => {
    const c = cfCamAt(keys, t), breath = 1 + 0.006 * Math.sin(t * 0.9);
    cfSet(sec, 'cfCam', { transform: cfCamAttr(c.cx, c.cy, c.s * breath) });
    const h = cfHourAt(t), night = cfClamp((h - 17) / 5);
    cfSet(sec, 'cfHour', { transform: `rotate(${((h % 12) * 30).toFixed(2)})` });
    cfSet(sec, 'cfMin', { transform: `rotate(${((h % 1) * 360 + Math.floor(h) * 360).toFixed(2)})` });
    cfSet(sec, 'cfNightSky', { opacity: night.toFixed(3) });
    cfSet(sec, 'cfStars', { opacity: night.toFixed(3) });
    cfSet(sec, 'cfMoon', { transform: `translate(0 ${(170 - 170 * night).toFixed(1)})`, opacity: (0.3 + 0.7 * night).toFixed(3) });
    stars.forEach((s, i) => s.setAttribute('opacity', (0.4 + 0.6 * Math.abs(Math.sin(t * 1.7 + i * 1.3))).toFixed(2)));
    steam.forEach((p, i) => { const u = ((t * 0.55 + i * 0.33) % 1); p.setAttribute('transform', `translate(0 ${(-u * 60).toFixed(1)})`); p.setAttribute('opacity', (Math.sin(u * Math.PI) * 0.6).toFixed(2)); });
    // Sofi: despierta (ojos muy abiertos, ojeras) en la noche del gancho y desde "diez"; normal por la tarde
    const awake = t < m || t >= diez - 0.05;
    const blink = (Math.abs(t - 6.9) < 0.07 || Math.abs(t - (m + 2.6)) < 0.07 || Math.abs(t - (m + 6.1)) < 0.07) ? 1 : 0;
    const lid = blink ? 46 : awake ? 0 : 9;
    for (const s of ['L', 'R']) { cfSet(sec, 'cfLid' + s, { height: lid }); cfSet(sec, 'cfPup' + s, { r: awake ? 7 : 11 }); cfSet(sec, 'cfEye' + s, { ry: awake ? 25 : 21 }); }
    cfSet(sec, 'cfBags', { opacity: awake ? 1 : 0 });
    cfSet(sec, 'cfMouth', { d: awake ? 'M520 1046 L560 1046' : 'M518 1042 Q540 1056 562 1042' });
    // la taza: rebote al decir "café" y guiño en el cierre
    const hop = t > mugHop ? Math.exp(-4 * (t - mugHop)) * Math.sin((t - mugHop) * 16) * 0.12 : 0;
    cfSet(sec, 'cfMugBody', { transform: `scale(${(1 + hop).toFixed(3)} ${(1 - hop).toFixed(3)})` });
    const wink = t > envia + 0.25 && t < envia + 0.6;
    cfSet(sec, 'cfMugEyeR', { ry: wink ? 1.5 : 8 });
  };
};

// ---------- SET 2: dentro del cerebro ----------
const CF_SOCK = [180, 360, 540, 720, 900];
const CF_A_FLOAT = [[300, 760], [470, 660], [640, 790], [800, 690], [220, 900]];
const CF_A_SOCK = [2, 1, 3, 0, 4];
const CF_C_FLOAT = [[250, 980], [410, 930], [560, 990], [720, 930], [870, 985]];
const cfBall = (id: string, kind: 'a' | 'c') => `<g id="${id}"><g class="b">
  <circle r="62" fill="${kind === 'a' ? '#9b6cff' : '#ff9a3c'}" opacity="0.35" filter="url(#cfSoft)" class="halo"/>
  <circle r="44" fill="url(#${kind === 'a' ? 'cfAde' : 'cfCaf'})"/><ellipse cx="-14" cy="-16" rx="12" ry="8" fill="#fff" opacity="0.55"/>
  ${kind === 'a' ? '<text x="0" y="14" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="40" fill="#fff">z</text>'
    : '<path d="M6 -26 L-14 4 L0 4 L-6 26 L16 -6 L2 -6 Z" fill="#fff"/>'}</g></g>`;
const cfBrainSvg = () => svg(`
  <rect width="1080" height="1920" fill="url(#cfBrainBg)"/>
  <g id="cfBCam">
    <g opacity="0.55" filter="url(#cfGlow)">${[...Array(9)].map((_, i) => {
      const y = 520 + i * 95, a = 60 + (i * 53) % 120;
      return `<path class="cf-nerve" d="M-60 ${y} C 260 ${y - a}, 640 ${y + a}, 1140 ${y - a * 0.4}" stroke="${i % 2 ? '#ff6bd5' : '#8f7bff'}" stroke-width="5" fill="none" stroke-dasharray="40 260" opacity="0.8"/>`;
    }).join('')}
      ${[...Array(14)].map((_, i) => `<circle cx="${(i * 233) % 1080}" cy="${560 + (i * 157) % 720}" r="${7 + (i % 3) * 3}" fill="#ffb3f0"/>`).join('')}</g>
    <path d="M-80 1235 Q 540 1205 1160 1235 L1160 2000 L-80 2000 Z" fill="#3a1050"/>
    <path d="M-80 1235 Q 540 1205 1160 1235" stroke="#ff8ae0" stroke-width="6" fill="none" opacity="0.6"/>
    ${CF_SOCK.map((x, i) => `<g transform="translate(${x} 1220)"><circle id="cfRing${i}" r="60" fill="none" stroke="#ffb14a" stroke-width="8" opacity="0"/>
      <path id="cfSock${i}" d="M-58 -40 L-58 10 Q-58 52 0 52 Q58 52 58 10 L58 -40" fill="#1a1036" stroke="#5ff3ff" stroke-width="10" stroke-linecap="round" filter="url(#cfGlow)"/></g>`).join('')}
    ${CF_A_FLOAT.map((_, i) => cfBall('cfA' + i, 'a')).join('')}
    ${CF_C_FLOAT.map((_, i) => cfBall('cfC' + i, 'c')).join('')}
    <rect id="cfDim" x="-200" y="-200" width="1480" height="2400" fill="#05000c" opacity="0"/>
    <g id="cfZzz" opacity="0" font-family="Arial Black, Arial" font-weight="900" fill="#c7a8ff">
      <text id="cfZ0" x="760" y="760" font-size="90">Z</text><text id="cfZ1" x="840" y="680" font-size="70">z</text><text id="cfZ2" x="900" y="610" font-size="54">z</text></g>
  </g>
  <rect width="1080" height="1920" fill="url(#cfVig)"/>`, cfDefs());

const cfBrain = (sec: Element) => {
  const t0 = cfT0('adeno'), adeno = cfK('adeno', 'adeno'), mas = cfK('mas', 'mas'), sueno = cfK('mas', 'sueno');
  const cafe = cfK('bloquea', 'cafe'), sienta = cfK('bloquea', 'sienta'), bloquea = cfK('bloquea', 'bloquea'), sigue = cfK('nota', 'sigue');
  const dock = [adeno - 0.4, mas - 0.15, mas + 0.15, mas + 0.45, mas + 0.75];   // cuando sale cada adenosina hacia su receptor
  const appear = [0, 1, 2, 3, 4].map((i) => t0 + 0.8 + i * 0.75);
  const nerves = sec.querySelectorAll('.cf-nerve');
  const put = (id: string, x: number, y: number, s: number, glow = 0.35) => {
    cfSet(sec, id, { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})` });
    const h = sec.querySelector('#' + id + ' .halo'); if (h) h.setAttribute('opacity', glow.toFixed(2));
  };
  return (t: number) => {
    const s = cfLerp(1.75, 1, cfEaseOut((t - t0) / 0.8)) * (1 + 0.05 * cfClamp((t - t0) / 19));
    cfSet(sec, 'cfBCam', { transform: cfCamAttr(540, 960, s) });
    nerves.forEach((p, i) => p.setAttribute('stroke-dashoffset', (-(t * (90 + i * 12)) % 300).toFixed(1)));
    // adenosina: aparece, flota, entra a su receptor, sale expulsada por la cafeína y sigue flotando (brillo que late)
    CF_A_FLOAT.forEach(([fx, fy], i) => {
      const wx = fx + 18 * Math.sin(t * 1.3 + i), wy = fy + 14 * Math.cos(t * 1.1 + i * 2);
      const sx = CF_SOCK[CF_A_SOCK[i]], sy = 1180, out = sienta + 0.12 * i;
      const pop = cfClamp(cfSpring(t, appear[i]));
      const uIn = cfEase((t - dock[i]) / 0.5), uOut = cfEaseOut((t - out) / 0.55);
      let x = cfLerp(wx, sx, uIn), y = cfLerp(wy, sy, uIn) - Math.sin(cfClamp((t - dock[i]) / 0.5) * Math.PI) * 60;
      if (t > out) { x = cfLerp(sx, wx, uOut); y = cfLerp(sy, wy - 40, uOut); }
      const pulse = t > sigue ? 0.35 + 0.45 * Math.abs(Math.sin((t - sigue) * 3)) : 0.35;
      put('cfA' + i, x, y, t < appear[i] ? 0 : pop, pulse);
    });
    // cafeína: entra desde la derecha, flota y se sienta en los receptores
    CF_C_FLOAT.forEach(([fx, fy], i) => {
      const inU = cfEaseOut((t - (cafe - 0.35 + i * 0.1)) / 0.9);
      const wx = fx + 14 * Math.sin(t * 1.5 + i * 3), wy = fy + 12 * Math.cos(t * 1.2 + i);
      const sx = CF_SOCK[i], sy = 1180, u = cfEase((t - (sienta + 0.12 * i)) / 0.5);
      const x = cfLerp(cfLerp(1250 + i * 60, wx, inU), sx, u), y = cfLerp(cfLerp(wy - 120, wy, inU), sy, u) - Math.sin(cfClamp((t - (sienta + 0.12 * i)) / 0.5) * Math.PI) * 70;
      put('cfC' + i, x, y, t < cafe - 0.4 ? 0 : 1, 0.45);
    });
    // receptores: cian -> naranja al bloquearse, con un anillo que se expande
    CF_SOCK.forEach((_, i) => {
      const tb = sienta + 0.12 * i + 0.45, blocked = t > tb;
      cfSet(sec, 'cfSock' + i, { stroke: blocked ? '#ffb14a' : '#5ff3ff' });
      const r = cfClamp((t - bloquea) / 0.7);
      cfSet(sec, 'cfRing' + i, { r: (60 + 70 * r).toFixed(1), opacity: (t > bloquea ? (1 - r) * 0.9 : 0).toFixed(2) });
    });
    // mucho sueño: todo se oscurece y flotan las Z; la cafeína lo "apaga"
    const dim = 0.45 * cfRamp(t, sueno - 0.2, sueno + 0.6) * (1 - cfRamp(t, bloquea - 0.15, bloquea + 0.45));
    cfSet(sec, 'cfDim', { opacity: dim.toFixed(3) });
    cfSet(sec, 'cfZzz', { opacity: (dim / 0.45).toFixed(3) });
    for (let i = 0; i < 3; i++) cfSet(sec, 'cfZ' + i, { transform: `translate(0 ${(-((t * 30 + i * 25) % 60)).toFixed(1)})` });
  };
};
