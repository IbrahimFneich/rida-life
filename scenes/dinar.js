(() => {
// دَين الغفاريّ (al-Kafi 1:487–488 h4: 'Ali b. Muhammad ← Ibn Jumhur ← Ibrahim b. 'Abdallah ← Ahmad b. 'Abdallah ←
// al-Ghifari; al-Najashi calls Ibn Jumhur «ضعيف في الحديث»: every chip is dashed). A man of Abu Rafi''s family pressed
// al-Ghifari for a debt; after the dawn prayer he went to al-Rida at al-'Urayd; near the door al-Rida came out «على حمار
// وعليه قميصٌ ورداء»; ashamed, al-Ghifari spoke of the debt without naming the sum; told to sit until he came back, he sat
// fasting till maghrib, and was about to leave when al-Rida came back «وحوله الناس، وقد قعد له السؤّال وهو يتصدّق عليهم»;
// inside, the meal with the servant, «ارفع الوسادة وخذ ما تحتها», the dinars into his sleeve; at home, by the lamp,
// forty-eight dinars, the debt twenty-eight, and one dinar that shone: «حقّ الرجل ثمانيةٌ وعشرون ديناراً، وما بقي فهو لك».
// al-Rida only by Holy.draw (who 'rida'; the donkey is holy.js's mule, and a note on screen says so); al-Ghifari, the
// people, the beggars and the servant are faceless men from the S.hisn.F kit. Each act is a pinhole camera in metres
// (x across, y up, z away), its set painted once per size into offscreen canvases; a frame draws the sun, the lamps, the
// people, the coins and the cuts.
//   A  al-'Urayd: a lane before his house; the gate, a bench by it, a garden wall and palms to the left; morning
//   -.05–.03 al-Ghifari walks up the lane      .03–.105 the gate opens; he rides out and comes to him
//   .075–.2 al-Ghifari bows, greets, speaks (rings toward him)      .185–.21 a sleeve to the bench      .2–.235 al-Ghifari
//   goes to the bench and sits      .205–.245 he rides off to the left
//   .235–.315 the day passes: the sun crosses, the light turns to dusk; the beggars come and sit by the way (.27–.315)
//   B  dusk      .318–.37 al-Ghifari rises to go      .335–.425 he rides back from the left with four men about him and
//   gives to each beggar as he passes      .425–.45 he rides in at the gate      .452–.485 he comes out on foot and calls
//   al-Ghifari, who follows him in      .482–.522 a dip to dark
//   C  inside, by a lamp: he sits on a mattress, al-Ghifari on the rug, the cushion by him
//   .525–.555 «لا أظنّك أفطرت بعد»      .555–.6 the servant brings the tray and sits      .6–.645 they eat
//   .648–.668 «ارفع الوسادة»      .668–.69 the cushion lifts; the dinars      .69–.725 into his sleeve      .722–.762 a dip
//   D  al-Ghifari's room by night      .768–.79 the lamp is lit      .788–.805 the dinars poured on a cloth
//   .806–.85 counted into rows, ١…٤٨      .85–.875 one shines      .875–.905 lifted to the lamp (the camera pushes in)
//   .905–.94 it turns its face      .944–.968 the rest part: twenty-eight to one side
// Invented: the hours and the sun, al-Ghifari's grey-indigo cloak and pale turban (to tell him from the others), the house, gate, bench, window, spouts and palms, the far hills, the garden wall, where
// each one stands, the donkey's shape, the gesture to the bench, the people's and beggars' number and places, his riding
// back, the glints of alms, the gate's inner light; both rooms, the mattress and bolster, the rug, the tray and what is on
// it, the servant's age, the lamp stands, the cloth, the pouring, the rows, the counter, the parting of the twenty-eight,
// the coin's size and light. The engraving on the dinar is in the report only: the coin shows a plain bright face with a
// rim, no letters. No face is drawn on anyone. Canvas words: counts only (Arabic-Indic digits).
const R = rng(488);
const PEB = Array.from({ length: 1300 }, () => [R(), R(), R()]);
const MOTES = Array.from({ length: 44 }, () => ({ x: -7 + R() * 10, y: .3 + R() * 3.2, z: 4 + R() * 5, sp: .1 + R() * .2, ph: R() * TAU, r: .6 + R() * .9 }));
const STARS = Array.from({ length: 70 }, () => ({ x: R(), y: R() ** 1.6, r: .5 + R() * .9, a: .25 + R() * .5, sp: .5 + R(), ph: R() * TAU }));
const CLOUDS = Array.from({ length: 8 }, () => [R(), .08 + R() * .5, .14 + R() * .26, .006 + R() * .012, R()]);
// A/B: the house front is the plane z = ZW from its left corner HX0; its side face runs back to HZ1
const EY = 1.55, ZW = 9, HX0 = .5, HZ1 = 15, HTOP = 3.4, GATE = [1.6, 3], GH = 2.45, ZG = 12.5, GX = 2.3;
const BENCH = [.62, 1.5, 8.45, .44], SEAT = [1.06, 8.72], GSTAND = [-1.15, 6.25], RSTOP = [.35, 6.6], GLEAVE = [.15, 8.15];
const PALMS = [[-12, 30, 10, .02], [-9, 22, 9.5, .05], [-.9, 24, 11, -.03], [11, 26, 10, .03], [5.6, 20, 10.6, .04], [-4.4, 19.5, 10.5, .04], [2.4, 17.5, 9.8, -.05], [8.5, 16.5, 8.8, -.07], [-6.2, 16, 8.2, -.06], [-2.2, 15, 7.6, .08]];
const FAR = Array.from({ length: 30 }, () => [-160 + R() * 230, 70 + R() * 110, 7 + R() * 5, (R() - .5) * .1]).sort((a, b) => b[1] - a[1]);
const BEG = [[-3.9, 8.55], [-2.9, 8.15], [-1.9, 8.6], [-.9, 8.2]].map(([x, z], i) => ({ x, z, i, col: [[58, 46, 38], [46, 40, 42], [62, 50, 36], [42, 38, 32]][i] }));
const MEN = [[-2.4, 6.2], [-.95, 7.85], [1.3, 7.7], [-2.95, 7.55]];
// C and D: the two rooms
const RM = {
  c: { XL: -4.2, XR: 3.6, YC: 3.4, ZN: 2.4, ZB: 9.4, door: [-3.55, -2.55], lamp: [-.05, 7.3, 1.02], ey: 1.45 },
  g: { XL: -3.3, XR: 3, YC: 3, ZN: 2.2, ZB: 7.6, door: [1.35, 2.15], lamp: [-1.15, 4.45, .42], ey: 1.25 },
};
const RIDA_C = [1.35, 6.45, .12], GHI_C = [-1.45, 6], CUSH = [-2.3, 6.05], TRAY = [-1.12, 4.95], SERV = [-.5, 5.35], SDOOR = [-3.05, 9.1];
const UNDER = Array.from({ length: 28 }, () => [(R() - .5) * .46, (R() - .5) * .34, R() * TAU]); // dinars under the cushion
const GHI_D = [0, 5.25], CLOTH = [-.86, .86, 3.82, 4.76], HELD = [-.6, .74, 3.95];
const SLOT = Array.from({ length: 48 }, (_, i) => [-.6 + (i % 8) * (1.2 / 7), 4.6 - Math.floor(i / 8) * .12]);
const HEAP = Array.from({ length: 48 }, () => { const a = R() * TAU, rr = Math.sqrt(R()) * .13; return [.06 + Math.cos(a) * rr, 4.3 + Math.sin(a) * rr * .7]; });
const SH = 29; // the one that shines
const SPLIT = (() => { // after the coin is read: twenty-eight to the left, the rest to the right
  const out = [], ids = SLOT.map((s, i) => i).filter((i) => i !== SH);
  ids.forEach((i, n) => out[i] = n < 28 ? [-.78 + (n % 7) * (.68 / 6), 4.6 - Math.floor(n / 7) * .16] : [.2 + ((n - 28) % 5) * (.56 / 4), 4.6 - Math.floor((n - 28) / 5) * .16]);
  return out;
})();

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, col) => { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const mixRGB = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const GHI = [62, 66, 96], GTURB = [222, 214, 192]; // al-Ghifari's own cloak and turban, kept in all four acts so he can be followed
function turbanSit(g, x, y, h, col) { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = col; g.beginPath(); g.ellipse(0, -.585, .088, .05, 0, 0, TAU); g.fill(); g.restore(); }
function grainOver(q, W, H, a) {
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = a; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore();
}
function mottle(q, pts, n, r, f, a, light, dark) { // soft blots inside a polygon (plaster, earth)
  q.save(); q.beginPath(); poly(q, pts); q.clip();
  const xs = pts.map((t) => t[0]), ys = pts.map((t) => t[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  for (let i = 0; i < n; i++) {
    const x = mix(x0, x1, r()), y = mix(y0, y1, r()), rr = f * (.3 + r()), al = a * (.5 + r());
    q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(${light},${al.toFixed(3)})` : `rgba(${dark},${al.toFixed(3)})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  q.restore();
}
// a date palm on the ground at (x, y) px, h px tall; side: the sunlit side (-1 left, 1 right)
function palm(q, x, y, h, lean, col, lit, trunk, seed, side) {
  const r = rng(seed), tx = x + lean * h, ty = y - h, tw = Math.max(1, h * .03), mx = x + lean * h * .1, my = y - h * .5;
  q.lineCap = 'round'; q.strokeStyle = trunk; q.lineWidth = tw;
  q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(mx, my, tx, ty); q.stroke();
  if (h > 30) {
    q.strokeStyle = 'rgba(0,0,0,.3)'; q.lineWidth = Math.max(.5, tw * .22); q.beginPath();
    for (let s = .05; s < .95; s += .045) { const m = 1 - s, px = m * m * x + 2 * m * s * mx + s * s * tx, py = m * m * y + 2 * m * s * my + s * s * ty; q.moveTo(px - tw * .5, py + tw * .12); q.lineTo(px + tw * .5, py - tw * .12); }
    q.stroke();
  }
  const n = 15;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - .5) * 3.6 + (r() - .5) * .3, L = h * (.25 + r() * .1), sag = L * (.22 + Math.abs(Math.cos(a)) * .5);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .7 + sag, cx = tx + Math.cos(a) * L * .55, cy = ty + Math.sin(a) * L * .62 - L * .06;
    q.strokeStyle = Math.cos(a) * side > .2 ? lit : col; q.lineWidth = Math.max(.5, h * .006);
    q.beginPath(); q.moveTo(tx, ty); q.quadraticCurveTo(cx, cy, ex, ey);
    for (let s = .12; s < .98; s += h > 60 ? .05 : .1) {
      const m = 1 - s, px = m * m * tx + 2 * m * s * cx + s * s * ex, py = m * m * ty + 2 * m * s * cy + s * s * ey;
      const dx = 2 * m * (cx - tx) + 2 * s * (ex - cx), dy = 2 * m * (cy - ty) + 2 * s * (ey - cy), l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, ll = L * .17 * (1 - s * .55);
      for (const sg of [-1, 1]) { q.moveTo(px, py); q.lineTo(px + (ux * .4 - uy * sg * .9) * ll, py + (uy * .4 + ux * sg * .9 + .6) * ll); }
    }
    q.stroke();
  }
  q.fillStyle = trunk; q.beginPath(); q.ellipse(tx, ty + h * .012, h * .034, h * .026, 0, 0, TAU); q.fill();
}

// ---------- A and B: al-'Urayd ----------
const LIGHT = {
  m: { sky: [[0, '#3c5d86'], [.5, '#86a3bd'], [.84, '#e6d2b0'], [1, '#f4dbb0']], cloud: '255,238,222', ca: .32, hill: ['#76665e', '#958478', '#b9a693'], haze: '242,220,186',
    wall: ['#d3a87b', '#bd9064'], side: '#8b6a4f', top: '#f0d0a4', garden: ['#c49a6e', '#a8805a'], ground: ['#c9a074', '#a98057', '#7a5a3e'], palm: '#3c4a32', lit: '#7c8452', trunk: '#5b4632', shade: '62,52,74', door: '#2a1c14', side1: -1 },
  d: { sky: [[0, '#141428'], [.42, '#36223e'], [.76, '#9c4536'], [1, '#ee9452']], cloud: '255,150,104', ca: .55, hill: ['#2c1f22', '#3e2b2b', '#6a4536'], haze: '226,128,80',
    wall: ['#7c5541', '#5f402f'], side: '#3f2b21', top: '#ec9c62', garden: ['#5f4131', '#4a3326'], ground: ['#6f4b35', '#55392a', '#2c1e15'], palm: '#1b1612', lit: '#3d2919', trunk: '#251b13', shade: '24,12,12', door: '#120b08', side1: 1 },
};
function camX(W, H) {
  const wide = W > 640, f = wide ? Math.min(W * .6, H * 1.02) : Math.min(W * .8, H * .44);
  const vx = wide ? W * .3 : W * .46, vy = wide ? H * .52 : H * .69;
  return { wide, f, vx, vy, P: (x, y, z) => [vx + f * x / z, vy - f * (y - EY) / z] };
}
function paintSky(W, H, d, C, L) {
  const s = d * .5, c = mk(Math.ceil(W * s), Math.ceil(H * s)), q = c.getContext('2d');
  q.scale(s, s);
  q.fillStyle = lin(q, 0, 0, 0, C.vy, L.sky); q.fillRect(0, 0, W, H);
  for (const [u, v, len, th, a] of CLOUDS) { // thin bands of cloud
    const x = u * W, y = v * C.vy, rx = len * W, ry = Math.max(2, th * H);
    q.save(); q.translate(x, y); q.scale(1, ry / rx);
    q.fillStyle = rad(q, 0, 0, 0, rx, [[0, `rgba(${L.cloud},${(L.ca * (.45 + a * .55)).toFixed(3)})`], [1, `rgba(${L.cloud},0)`]]); q.fillRect(-rx, -rx, rx * 2, rx * 2);
    q.restore();
  }
  return c;
}
function paintLand(W, H, d, C, L) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(4871), { P, f, vx, vy } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  // far ridges: the black lava fields and the hills beyond, hazier with distance
  [[1200, 100, L.hill[2], .75], [600, 54, L.hill[1], .5], [260, 20, L.hill[0], .25]].forEach(([z, hh, col, hz], k) => {
    q.beginPath(); q.moveTo(-8, H);
    for (let sx = -8; sx <= W + 8; sx += 6) {
      const x = (sx - vx) * z / f, h = hh * (.55 + .28 * Math.sin(x * .0042 + k * 1.7) + .14 * Math.sin(x * .014 + k * 3.1) + .05 * Math.sin(x * .06 + k));
      q.lineTo(sx, P(0, h, z)[1]);
    }
    q.lineTo(W + 8, H); q.closePath();
    q.fillStyle = col; q.fill();
    q.fillStyle = lin(q, 0, P(0, hh, z)[1], 0, vy, [[0, `rgba(${L.haze},${hz * .25})`], [1, `rgba(${L.haze},${hz})`]]); q.fill();
  });
  q.fillStyle = lin(q, 0, vy - f * .06, 0, vy + f * .02, [[0, `rgba(${L.haze},0)`], [.7, `rgba(${L.haze},.4)`], [1, `rgba(${L.haze},.1)`]]); q.fillRect(0, 0, W, H);
  // far palm groves along the wadi
  FAR.forEach(([x, z, h, lean], i) => { const [px, py] = P(x, 0, z); palm(q, px, py, f * h / z, lean, L.hill[1], L.hill[2], L.hill[1], 900 + i, L.side1); });
  q.fillStyle = `rgba(${L.haze},.22)`; q.fillRect(0, 0, W, vy + f * .01);
  // the lane and the open ground: beaten earth, pebbles, ruts
  const gr = [P(-90, 0, 2), P(90, 0, 2), P(90, 0, ZG), P(-90, 0, ZG)];
  fillPoly(q, gr, lin(q, 0, P(0, 0, ZG)[1], 0, H, [[0, L.ground[0]], [.35, L.ground[1]], [1, L.ground[2]]]));
  mottle(q, gr, 70, r, f * .3, .07, '255,236,206', '30,20,12');
  q.save(); q.beginPath(); poly(q, gr); q.clip();
  for (const [u, v, s] of PEB) {
    const z = 1 / (1 / 2.2 + v * (1 / ZG - 1 / 2.2)), [x, y] = P(-12 + u * 24, 0, z), sz = Math.max(.6, f * .02 / z);
    q.fillStyle = s > .55 ? `rgba(255,232,196,${(.06 + s * .1).toFixed(3)})` : `rgba(0,0,0,${(.08 + s * .14).toFixed(3)})`;
    q.beginPath(); q.ellipse(x, y, sz, sz * .45, 0, 0, TAU); q.fill();
  }
  for (const zr of [6.05, 6.95]) { // two ruts worn along the lane
    q.strokeStyle = 'rgba(40,26,16,.16)'; q.lineWidth = Math.max(1, f * .12 / zr); q.beginPath(); q.moveTo(P(-40, 0, zr)[0], P(-40, 0, zr)[1]); q.lineTo(P(40, 0, zr)[0], P(40, 0, zr)[1]); q.stroke();
    q.strokeStyle = 'rgba(255,230,190,.07)'; q.lineWidth = Math.max(.6, f * .03 / zr); q.beginPath(); q.moveTo(P(-40, 0, zr + .12)[0], P(-40, 0, zr + .12)[1]); q.lineTo(P(40, 0, zr + .12)[0], P(40, 0, zr + .12)[1]); q.stroke();
  }
  for (let i = 0; i < 12; i++) { // larger stones near the camera
    const x = -7 + r() * 13, z = 3.1 + r() * 2.2, [px, py] = P(x, 0, z), s = f * (.05 + r() * .07) / z;
    q.fillStyle = 'rgba(30,20,12,.35)'; q.beginPath(); q.ellipse(px + s * .3, py + s * .15, s * 1.1, s * .4, 0, 0, TAU); q.fill();
    q.fillStyle = L.ground[1]; q.beginPath(); q.ellipse(px, py - s * .2, s, s * .55, 0, 0, TAU); q.fill();
    q.fillStyle = L.side1 < 0 ? 'rgba(255,240,210,.35)' : 'rgba(255,160,100,.18)'; q.beginPath(); q.ellipse(px - s * .25 * -L.side1, py - s * .42, s * .55, s * .22, 0, 0, TAU); q.fill();
  }
  if (L.side1 < 0) { // the shadows of palms behind us, thrown long across the lane by the low sun
    q.globalAlpha = .13; q.filter = 'blur(2px)';
    [[-.05, 1.25, .02], [.3, 1.05, -.04], [.62, 1.35, .03]].forEach(([u0, hh, lean], i) => {
      q.save(); q.translate(W * u0, H + 10); q.scale(1, .3); q.rotate(1.12);
      palm(q, 0, 0, H * hh, lean, '#283048', '#283048', '#283048', 700 + i, 1); q.restore();
    });
    q.globalAlpha = 1; q.filter = 'none';
  }
  q.restore();
  // palms behind the walls (far first)
  PALMS.forEach(([x, z, h, lean], i) => { const [px, py] = P(x, 0, z); palm(q, px, py, f * h * .82 / z, lean, L.palm, L.lit, L.trunk, 300 + i, L.side1); });
  // the garden wall on the left, an uneven coping
  const top = []; for (let x = -90; x <= HX0 + .01; x += .5) top.push(P(x, 1.9 + .05 * Math.sin(x * 2.3) + .03 * Math.sin(x * 7.1), ZG));
  const gw = [P(-90, 0, ZG), ...top, P(HX0, 0, ZG)];
  fillPoly(q, gw, lin(q, 0, P(0, 1.9, ZG)[1], 0, P(0, 0, ZG)[1], [[0, L.garden[0]], [1, L.garden[1]]]));
  mottle(q, gw, 40, r, f * .12, .08, '255,230,196', '40,26,16');
  q.strokeStyle = L.top; q.globalAlpha = .45; q.lineWidth = Math.max(1, f * .02 / ZG); q.beginPath(); top.forEach((t, i) => (i ? q.lineTo(t[0], t[1]) : q.moveTo(t[0], t[1]))); q.stroke(); q.globalAlpha = 1;
  // the house: its side face going back, then its front, with the parapet's rounded merlons along both
  const side = [P(HX0, 0, ZW), P(HX0, HTOP, ZW), P(HX0, HTOP, HZ1), P(HX0, 0, HZ1)];
  fillPoly(q, side, lin(q, side[0][0], 0, side[2][0], 0, [[0, L.side], [1, L.wall[1]]]));
  mottle(q, side, 26, r, f * .08, .08, '255,230,196', '30,20,12');
  for (let z = ZW + .05; z < HZ1 - .1; z += .55) { const a = P(HX0, HTOP, z), b = P(HX0, HTOP + .32, z + .27), cc = P(HX0, HTOP, z + .5); q.fillStyle = L.side; q.beginPath(); q.moveTo(a[0], a[1]); q.quadraticCurveTo(b[0], b[1] - (cc[1] - a[1]) * .2, cc[0], cc[1]); q.closePath(); q.fill(); }
  const front = [P(HX0, 0, ZW), P(HX0, HTOP, ZW), P(60, HTOP, ZW), P(60, 0, ZW)];
  fillPoly(q, front, lin(q, 0, front[1][1], 0, front[0][1], [[0, L.wall[0]], [1, L.wall[1]]]));
  mottle(q, front, 90, r, f * .1, .09, '255,236,206', '40,26,16');
  q.save(); q.beginPath(); poly(q, front); q.clip();
  for (let y = .35; y < HTOP; y += .42) line(q, P(HX0, y + r() * .04, ZW), P(60, y + r() * .04, ZW), Math.max(.6, f * .01 / ZW), 'rgba(60,40,26,.1)'); // the courses of mud plaster
  for (let i = 0; i < 9; i++) { const x = HX0 + .4 + r() * 8, y = .6 + r() * 2.2; q.strokeStyle = 'rgba(50,32,20,.28)'; q.lineWidth = Math.max(.6, f * .008 / ZW); q.beginPath(); let [px, py] = P(x, y, ZW); q.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (r() - .5) * f * .06 / ZW; py += f * (.1 + r() * .12) / ZW; q.lineTo(px, py); } q.stroke(); } // cracks
  q.fillStyle = lin(q, 0, P(0, .7, ZW)[1], 0, P(0, 0, ZW)[1], [[0, 'rgba(40,26,16,0)'], [1, 'rgba(40,26,16,.32)']]); q.fillRect(0, 0, W, H); // damp at the foot
  q.restore();
  for (let x = HX0 + .05; x < 40; x += .55) { const a = P(x, HTOP, ZW), b = P(x + .25, HTOP + .32, ZW), cc = P(x + .45, HTOP, ZW); q.fillStyle = L.wall[0]; q.beginPath(); q.moveTo(a[0], a[1]); q.quadraticCurveTo(b[0], b[1], cc[0], cc[1]); q.closePath(); q.fill(); }
  line(q, P(HX0, HTOP, ZW), P(60, HTOP, ZW), Math.max(1, f * .025 / ZW), `rgba(${L.side1 < 0 ? '255,236,200' : '255,170,110'},.35)`);
  line(q, P(HX0, 0, ZW), P(HX0, HTOP, ZW), Math.max(1, f * .02 / ZW), `rgba(${L.side1 < 0 ? '255,236,200,.4' : '20,10,8,.4'})`); // the corner
  for (const x of [4.1, 7.4]) { const [a0, a1] = [P(x, 3.05, ZW), P(x + .16, 3.05, ZW)], tip = P(x + .08, 2.98, ZW - .55); q.fillStyle = '#3b2a1c'; q.beginPath(); q.moveTo(a0[0], a0[1]); q.lineTo(a1[0], a1[1]); q.lineTo(tip[0] + f * .04 / ZW, tip[1]); q.lineTo(tip[0] - f * .04 / ZW, tip[1]); q.closePath(); q.fill(); } // two wooden spouts
  const win = [P(4.5, 2.15, ZW), P(4.5, 2.75, ZW), P(5.1, 2.75, ZW), P(5.1, 2.15, ZW)]; // a small high window with a wooden grille
  fillPoly(q, win, '#1d140e');
  for (let i = 1; i < 5; i++) { line(q, P(4.5 + i * .12, 2.15, ZW), P(4.5 + i * .12, 2.75, ZW), Math.max(.6, f * .02 / ZW), '#5a412c'); line(q, P(4.5, 2.15 + i * .12, ZW), P(5.1, 2.15 + i * .12, ZW), Math.max(.6, f * .02 / ZW), '#5a412c'); }
  // the gate: its dark passage, the jambs, the palm-log lintel
  const gate = [P(GATE[0], 0, ZW), P(GATE[0], GH, ZW), P(GATE[1], GH, ZW), P(GATE[1], 0, ZW)];
  fillPoly(q, gate, lin(q, 0, gate[1][1], 0, gate[0][1], [[0, '#0e0907'], [1, L.door]]));
  fillPoly(q, [P(GATE[0], 0, ZW), P(GATE[0], GH, ZW), P(GATE[0] + .12, GH, ZW + .5), P(GATE[0] + .12, 0, ZW + .5)], 'rgba(0,0,0,.35)');
  fillPoly(q, [P(GATE[0] - .25, GH, ZW - .04), P(GATE[0] - .25, GH + .26, ZW - .04), P(GATE[1] + .25, GH + .26, ZW - .04), P(GATE[1] + .25, GH, ZW - .04)], lin(q, 0, P(0, GH + .26, ZW)[1], 0, P(0, GH, ZW)[1], [[0, '#6b5038'], [1, '#3a2a1c']]));
  for (let x = GATE[0] - .2; x < GATE[1] + .2; x += .3) line(q, P(x, GH + .03, ZW - .05), P(x + .22, GH + .23, ZW - .05), Math.max(.5, f * .006 / ZW), 'rgba(0,0,0,.25)');
  // the bench of mud by the gate
  const [b0, b1, bz, bh] = BENCH;
  fillPoly(q, [P(b0, bh, bz), P(b1, bh, bz), P(b1, bh, ZW), P(b0, bh, ZW)], L.top === LIGHT.m.top ? '#dcb88c' : '#8a5e44');
  fillPoly(q, [P(b0, 0, bz), P(b0, bh, bz), P(b1, bh, bz), P(b1, 0, bz)], lin(q, 0, P(0, bh, bz)[1], 0, P(0, 0, bz)[1], [[0, L.wall[0]], [1, L.wall[1]]]));
  // a shadow along the foot of the walls, tufts of dry grass
  fillPoly(q, [P(HX0, 0, ZW), P(60, 0, ZW), P(60, 0, ZW - .6), P(HX0, 0, ZW - .6)], lin(q, 0, P(0, 0, ZW)[1], 0, P(0, 0, ZW - .6)[1], [[0, `rgba(${L.shade},.4)`], [1, `rgba(${L.shade},0)`]]));
  fillPoly(q, [P(-90, 0, ZG), P(HX0, 0, ZG), P(HX0, 0, ZG - 1), P(-90, 0, ZG - 1)], lin(q, 0, P(0, 0, ZG)[1], 0, P(0, 0, ZG - 1)[1], [[0, `rgba(${L.shade},.38)`], [1, `rgba(${L.shade},0)`]]));
  q.strokeStyle = L.side1 < 0 ? 'rgba(140,128,80,.55)' : 'rgba(70,50,30,.6)'; q.lineWidth = 1;
  for (let i = 0; i < 26; i++) { const x = -12 + r() * 20, z = x < HX0 ? ZG - .15 - r() * .3 : ZW - .1 - r() * .3, [px, py] = P(x, 0, z), s = f * .14 / z; q.beginPath(); for (let j = 0; j < 6; j++) { q.moveTo(px, py); q.lineTo(px + (j - 2.5) * s * .18, py - s * (.5 + r() * .5)); } q.stroke(); }
  grainOver(q, W, H, .07);
  q.fillStyle = rad(q, vx, vy, Math.min(W, H) * .35, Math.hypot(W, H) * .8, [[0, 'rgba(6,4,3,0)'], [1, `rgba(6,4,3,${L.side1 < 0 ? .32 : .5})`]]); q.fillRect(0, 0, W, H);
  return c;
}

// where al-Ghifari is outside at p
function ghiX(p) {
  const o = { x: GSTAND[0], z: GSTAND[1], walk: false, dist: 0, dir: 1, bow: 0, up: 0, sit: 0, alpha: 1, clip: false };
  const e0 = ease.out(seg(p, -.05, .03));
  o.x = mix(-8.5, GSTAND[0], e0); o.walk = e0 > 0 && e0 < 1; o.dist = e0 * 7.35;
  o.bow = .32 * smooth(seg(p, .075, .1)) * (1 - smooth(seg(p, .11, .125))) + .16 * seg(p, .125, .13) * (1 - seg(p, .19, .2)); // ashamed, then speaking with his head down
  o.up = seg(p, .108, .118) * (1 - seg(p, .13, .14)); // the hand raised in greeting
  const e1 = ease.io(seg(p, .2, .228));
  if (e1 > 0) { o.x = mix(GSTAND[0], SEAT[0], e1); o.z = mix(GSTAND[1], SEAT[1], e1); o.walk = e1 < 1; o.dist = e1 * 3.2; o.bow = 0; }
  o.sit = seg(p, .226, .236) * (1 - seg(p, .318, .328));
  const e2 = ease.io(seg(p, .33, .365));
  if (e2 > 0) { o.x = mix(SEAT[0], GLEAVE[0], e2); o.z = mix(SEAT[1], GLEAVE[1], e2); o.walk = e2 < 1; o.dist = e2 * 1.05; o.dir = -1; }
  if (p > .33) o.dir = ridaX(p).x > GLEAVE[0] + .3 || p > .44 ? 1 : -1;
  const e3 = ease.io(seg(p, .466, .492));
  if (e3 > 0) { o.x = mix(GLEAVE[0], GX - .1, e3); o.z = mix(GLEAVE[1], 9.6, e3); o.walk = e3 < 1; o.dist = e3 * 3; o.dir = 1; o.clip = o.z > ZW; o.alpha = 1 - seg(o.z, 9.2, 9.6); }
  return o;
}
// where al-Rida is outside at p: riding (mode 'ride') or on foot ('stand'); null when he is in the house
function ridaX(p) {
  const o = { mode: 'ride', x: GX, z: 10, flip: true, dist: 0, alpha: 1, arms: undefined, clip: false };
  if (p < .25) {
    if (p < .03) { o.alpha = 0; o.x = -20; return o; }
    const e1 = ease.out(seg(p, .03, .065)), e2 = ease.io(seg(p, .065, .105)), e3 = ease.in(seg(p, .205, .25));
    o.z = mix(10.2, 8.2, e1); o.dist = e1 * 2;
    if (e2 > 0) { o.x = mix(GX, RSTOP[0], e2); o.z = mix(8.2, RSTOP[1], e2); o.dist += e2 * 2.5; }
    if (e3 > 0) { o.x = mix(RSTOP[0], -11, e3); o.z = mix(RSTOP[1], 6.35, e3); o.dist += e3 * 11.4; }
    o.alpha = seg(p, .03, .045); o.clip = o.z > ZW;
    const pt = seg(p, .185, .195) * (1 - seg(p, .205, .215));
    if (pt > 0) o.arms = [[mix(-.12, -.42, pt), mix(-.66, -.5, pt)]]; // flipped: dx < 0 points behind him, to the bench
    return o;
  }
  if (p < .335) { o.alpha = 0; o.x = -20; return o; }
  o.flip = false;
  const e = ease.io(seg(p, .335, .425));
  o.x = mix(-11, 1.75, e); o.z = 6.75; o.dist = e * 12.75;
  if (BEG.some((b) => { const k = seg(o.x, b.x - .55, b.x + .3); return k > 0 && k < 1; })) o.arms = [[.06, -.6]]; // a hand down to the one sitting
  const e4 = ease.io(seg(p, .425, .45));
  if (e4 > 0) { o.x = mix(1.75, GX, e4); o.z = mix(6.75, 10, e4); o.dist += e4 * 3.3; o.clip = o.z > ZW; o.alpha = 1 - seg(o.z, 9.4, 9.95); }
  if (p > .45) {
    o.mode = 'stand'; o.x = GX; o.z = 8.85; o.dist = 0;
    o.alpha = seg(p, .452, .462) * (1 - seg(p, .484, .494));
    const bk = seg(p, .466, .472) * (1 - seg(p, .482, .488));
    if (bk > 0) o.arms = [[-.3, mix(-.55, -.7, .5 + .5 * Math.sin(p * 900))]]; // the call: a sleeve raised toward him
    if (p > .484) o.z = mix(8.85, 9.5, seg(p, .484, .494)), o.clip = o.z > ZW;
  }
  return o;
}
// the speech rings of a voice, broken, from a head toward a listener (dir ±1)
function rings(g, x, y, s, dir, a, T) {
  if (a <= .01) return;
  g.lineWidth = Math.max(1, s * .02); g.setLineDash([s * .1, s * .07]);
  for (let j = 0; j < 3; j++) {
    const fr = reduced ? (j + 1) / 3.6 : (T * .55 + j / 3) % 1, rr = s * (.5 + fr * 1.3);
    g.strokeStyle = `rgba(250,236,210,${((1 - fr) * .55 * a * Math.min(1, fr * 8)).toFixed(3)})`;
    g.beginPath(); g.arc(x, y, rr, dir > 0 ? -.6 : Math.PI - .6, dir > 0 ? .6 : Math.PI + .6); g.stroke();
  }
  g.setLineDash([]);
}
// a soft cast shadow on the ground from (x, y), stretched along dir by len px
function shadow(g, x, y, w, dir, len, col, a) {
  if (a <= 0) return;
  g.save(); g.translate(x + dir * len * .45, y); g.scale(1, .16);
  const rr = w * .5 + len * .55;
  g.fillStyle = rad(g, 0, 0, 0, rr, [[0, `rgba(${col},${a.toFixed(3)})`], [1, `rgba(${col},0)`]]); g.fillRect(-rr, -rr, rr * 2, rr * 2);
  g.restore();
}
function gateClip(g, C) { const pts = [C.P(GATE[0], 0, ZW), C.P(GATE[0], GH, ZW), C.P(GATE[1], GH, ZW), C.P(GATE[1], 0, ZW)]; g.beginPath(); poly(g, pts); g.clip(); }
// the gate's two leaves, swinging inward by a (0 shut, 1 open)
function leaves(g, C, a, k) {
  const { P, f } = C, ang = a * 1.25, w = (GATE[1] - GATE[0]) / 2;
  for (const s of [-1, 1]) {
    const hx = s < 0 ? GATE[0] : GATE[1], ex = hx - s * w * Math.cos(ang), ez = ZW + w * Math.sin(ang);
    const pts = [P(hx, 0, ZW), P(hx, GH, ZW), P(ex, GH, ez), P(ex, 0, ez)];
    const col = mixRGB([104, 72, 46], [52, 34, 24], k), dk = mixRGB(col, [0, 0, 0], .35 + a * .3);
    fillPoly(g, pts, lin(g, pts[0][0], 0, pts[2][0] + .01, 0, [[0, `rgb(${col})`], [1, `rgb(${dk})`]]));
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = Math.max(.6, f * .01 / ZW);
    for (let i = 1; i < 4; i++) { const t = i / 4, x = mix(hx, ex, t), z = mix(ZW, ez, t); line(g, P(x, .05, z), P(x, GH - .05, z), g.lineWidth, 'rgba(0,0,0,.3)'); }
    for (const y of [.5, 1.8]) line(g, P(hx, y, ZW), P(ex, y, ez), Math.max(1, f * .05 / ZW), `rgba(${mixRGB(col, [0, 0, 0], .2)},1)`); // the cross-boards
  }
}

function frameX(g, Fk, p, T, C, st, W, H) {
  const { P, f, vx, vy } = C, { glow, manM, sit, limb, mixc, rgb, stars } = Fk;
  const u = ease.io(seg(p, .235, .315)), k = smooth(seg(p, .245, .318)), noon = Math.sin(seg(p, .235, .315) * Math.PI);
  // the sky, the sun on its way across, the land
  g.drawImage(st.SM, 0, 0, W, H);
  if (k > 0) { g.globalAlpha = k; g.drawImage(st.SD, 0, 0, W, H); g.globalAlpha = 1; }
  stars(g, STARS, W, vy * .7, T, seg(p, .36, .46) * .7);
  const sx = mix(W * .05, W * .93, u), sy = vy - H * .12 - Math.sin(u * Math.PI) * H * .3, sc = mixRGB(mixRGB([255, 230, 176], [255, 250, 236], noon), [255, 150, 84], k);
  g.globalCompositeOperation = 'lighter';
  glow(g, sx, sy, H * (.42 + .1 * k), `${sc}`, .55); glow(g, sx, sy, H * .09, `${sc}`, .9);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = `rgba(${mixRGB(sc, [255, 255, 255], .5)},.95)`; g.beginPath(); g.arc(sx, sy, H * (.022 + .008 * k), 0, TAU); g.fill();
  g.drawImage(st.LM, 0, 0, W, H);
  if (k > 0) { g.globalAlpha = k; g.drawImage(st.LD, 0, 0, W, H); g.globalAlpha = 1; }
  if (noon > .01) { g.fillStyle = `rgba(255,248,230,${(noon * .14).toFixed(3)})`; g.fillRect(0, 0, W, H); }
  // the gate opens; at dusk a lamp is lit inside
  leaves(g, C, ease.io(seg(p, .028, .05)), k);
  const inner = seg(p, .33, .37);
  if (inner > 0) { const [gx, gy] = P(GX, 1.1, ZW + 1.5); g.globalCompositeOperation = 'lighter'; glow(g, gx, gy, f * 1.1 / ZW, '255,170,90', .5 * inner * (reduced ? 1 : .9 + .1 * Math.sin(T * 7))); g.globalCompositeOperation = 'source-over'; }
  // dust in the morning sun
  if (k < 1) {
    g.globalCompositeOperation = 'lighter';
    for (const m of MOTES) { const [x, y] = P(m.x + .25 * Math.sin(T * m.sp + m.ph), m.y + .3 * Math.sin(T * m.sp * .7 + m.ph), m.z), s = Math.max(.6, f * .014 * m.r / m.z); g.fillStyle = `rgba(255,230,180,${((.14 + .1 * Math.sin(T + m.ph)) * (1 - k)).toFixed(3)})`; g.fillRect(x, y, s, s); }
    g.globalCompositeOperation = 'source-over';
  }
  // the people, far first
  const sd = mix(1, -1, k) * (u > 0 && u < 1 ? Math.cos(u * Math.PI) : 1), slen = .25 + .55 * Math.abs(Math.cos(u * Math.PI)), shc = k < .5 ? '40,32,48' : '18,8,8';
  const amb = mix(1, .42, k), gcol = rgb(mixRGB(GHI, [30, 30, 44], k * .75)), gtc = rgb(mixRGB(GTURB, [120, 96, 84], k * .7)), grim = k < .5 ? 'rgba(255,224,170,.55)' : 'rgba(255,150,90,.42)', grx = mix(-.022, .02, k);
  const items = [], a = ridaX(p), gh = ghiX(p);
  let rHead = null, gHead = null;
  const begA = (b) => (p < .27 ? 0 : seg(p, .272 + b.i * .009, .284 + b.i * .009));
  BEG.forEach((b) => items.push({ z: b.z, draw: () => {
    const al = begA(b); if (al <= 0) return;
    const [x, y] = P(b.x, 0, b.z), h = f * 1.72 / b.z, give = a.mode === 'ride' && p > .335 ? seg(a.x, b.x - .55, b.x + .3) : 0, hand = give > 0 && give < 1 ? Math.min(1, give * 4) : 0;
    g.globalAlpha = al;
    shadow(g, x, y, h * .5, sd, h * slen * .6, shc, .3);
    const col = rgb(mixRGB(b.col, [20, 14, 12], k * .6));
    if (hand > 0) { g.fillStyle = col; g.beginPath(); limb(g, [[x + h * .1, y - h * .42], [x + h * .2, y - h * (.45 + .1 * hand)], [x + h * .24, y - h * (.5 + .16 * hand)]], [h * .04, h * .033, h * .028]); g.fill(); }
    sit(g, x + grx * h * .5, y - h * .012, h, grim); sit(g, x, y, h, col);
    g.globalAlpha = 1;
  } }));
  // the four about him at dusk: they walk with him, stop by the gate when he goes in, and go
  if (p > .335 && p < .5) MEN.forEach(([dx, z], i) => items.push({ z, draw: () => {
    const e = ease.io(seg(p, .335, .425)), x0 = mix(-11, 1.75, e) + dx, go = ease.in(seg(p, .452 + i * .006, .49)), away = dx > 1 ? 1 : -1, x = x0 + away * go * 2.4;
    const al = seg(x, -9.2, -8) * (1 - seg(p, .47 + i * .005, .495)); if (al <= 0) return;
    const [px, py] = P(x, 0, z), h = f * (1.66 + (i % 2) * .08) / z, wk = (e > 0 && e < 1) || (go > 0 && go < 1);
    g.globalAlpha = al; shadow(g, px, py, h * .3, sd, h * slen, shc, .35);
    manM(g, px, py, h, go > 0 ? away : 1, { pose: wk && !reduced ? 1 : 0, ph: (e * 12.75 + go * 2.4) * 4.2 + i, rx: .02, ry: -.012 }, rgb(mixRGB([40, 30, 24], [18, 12, 10], .5 + i * .1)), 'rgba(255,150,90,.32)');
    g.globalAlpha = 1;
  } }));
  items.push({ z: gh.z, draw: () => {
    if (gh.alpha <= 0) return;
    const sitY = BENCH[3], [x, y] = P(gh.x, gh.sit > 0 ? sitY : 0, gh.z), [, y0] = P(gh.x, 0, gh.z), h = f * 1.72 / gh.z;
    g.save(); if (gh.clip) gateClip(g, C); g.globalAlpha = gh.alpha;
    shadow(g, x, y0, h * .3, sd, h * slen, shc, .38 * (1 - gh.sit));
    if (gh.sit < 1) { g.globalAlpha = gh.alpha * (1 - gh.sit); manM(g, x, y0, h, gh.dir, { pose: gh.walk && !reduced ? 1 : 0, ph: gh.dist * 4.4, bow: gh.bow, lamp: gh.up > 0, up: .6 * gh.up, rx: grx, ry: -.012, tc: gtc }, gcol, grim); }
    if (gh.sit > 0) { g.globalAlpha = gh.alpha * gh.sit; sit(g, x + grx * h * .5, y - h * .012, h, grim); sit(g, x, y, h, gcol); turbanSit(g, x, y, h, gtc); }
    g.restore();
    gHead = [x + h * .02 * gh.dir, (gh.sit > 0 ? y - h * .55 : y0 - h * .92), h];
  } });
  if (a.alpha > 0 && window.Holy) items.push({ z: a.z, draw: () => {
    const [x, y] = P(a.x, 0, a.z), h = f * 1.78 / a.z;
    g.save(); if (a.clip) gateClip(g, C);
    if (!a.clip) shadow(g, x, y, h * (a.mode === 'ride' ? 1.1 : .3), sd, h * slen, shc, .4 * a.alpha);
    rHead = Holy.draw(g, a.mode === 'ride'
      ? { who: 'rida', pose: 'ride', mount: 'mule', x, y, h, t: a.dist * 1.4, flip: a.flip, amb, arms: a.arms, alpha: a.alpha }
      : { who: 'rida', pose: 'stand', x, y, h, t: T, amb, arms: a.arms, alpha: a.alpha });
    g.restore();
    // the alms: a glint from his hand to each one sitting as he passes
    if (a.mode === 'ride' && p > .335 && p < .43) BEG.forEach((b) => {
      const kb = seg(a.x, b.x - .45, b.x + .2); if (kb <= 0 || kb >= 1) return;
      const [bx, by] = P(b.x, 0, b.z), bh = f * 1.72 / b.z, hx = x + .06 * h, hy = y - .6 * h, tx = bx + bh * .24, ty = by - bh * .66, e = ease.io(kb);
      const cx = mix(hx, tx, e), cy = mix(hy, ty, e) - Math.sin(e * Math.PI) * h * .12;
      g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, h * .07, '255,214,130', .9); g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#ffe6a0'; g.beginPath(); g.arc(cx, cy, Math.max(1.2, h * .009), 0, TAU); g.fill();
    });
  } });
  items.sort((m, n) => n.z - m.z).forEach((it) => it.draw());
  // his voice (al-Ghifari's) toward the rider, his head down
  const gv = seg(p, .132, .14) * (1 - seg(p, .19, .2));
  if (gHead && gv > 0) rings(g, gHead[0] + gHead[2] * .06, gHead[1], gHead[2] * .2, 1, gv, T);
}

// ---------- C and D: the two rooms ----------
function camI(W, H, kind) {
  const wide = W > 640, f = wide ? Math.min(W * .58, H * 1) : Math.min(W, H * .48), ey = RM[kind].ey;
  const vx = wide ? W * .31 : W * (kind === 'c' ? .52 : .5), vy = wide ? H * .42 : H * .66;
  return { wide, f, vx, vy, P: (x, y, z) => [vx + f * x / z, vy - f * (y - ey) / z] };
}
function pool(q, C, x, z, r, col, a) {
  const [cx, cy] = C.P(x, 0, z), rx = C.f * r / z, ry = Math.max(1, (C.P(x, 0, z - r * .8)[1] - C.P(x, 0, z + r * .8)[1]) / 2);
  q.save(); q.translate(cx, cy); q.scale(1, ry / rx);
  q.fillStyle = rad(q, 0, 0, 0, rx, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); q.fillRect(-rx, -rx, rx * 2, rx * 2);
  q.restore();
}
function doorOut(q, C, kind, r) { // the doorway in the back wall, onto the court: dusk (his house) or night (al-Ghifari's)
  const { P } = C, M = RM[kind], pts = [P(M.door[0], 0, M.ZB), P(M.door[0], 2.2, M.ZB), P(M.door[1], 2.2, M.ZB), P(M.door[1], 0, M.ZB)];
  q.save(); q.beginPath(); poly(q, pts); q.clip();
  const x0 = pts[0][0], x1 = pts[3][0], y0 = pts[1][1], y1 = pts[0][1];
  q.fillStyle = lin(q, 0, y0, 0, y1, kind === 'c' ? [[0, '#1b1d3a'], [.55, '#4a3050'], [1, '#8a4a40']] : [[0, '#070b1c'], [.7, '#121a30'], [1, '#161a26']]); q.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let i = 0; i < 14; i++) { q.fillStyle = `rgba(232,236,226,${(.25 + r() * .5) * (kind === 'c' ? .5 : 1)})`; q.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0) * .45, 1.2, 1.2); }
  const wy = P(0, 1.4, M.ZB + 8)[1]; q.fillStyle = kind === 'c' ? '#1a1418' : '#0a0c12'; q.fillRect(x0, wy, x1 - x0, y1 - wy); // the court's far wall
  const [px, py] = P(mix(M.door[0], M.door[1], .7), 1.4, M.ZB + 8), ph = C.f * 3.6 / (M.ZB + 8);
  palm(q, px, py, ph, -.04, kind === 'c' ? '#151016' : '#0a0c12', kind === 'c' ? '#151016' : '#0a0c12', kind === 'c' ? '#151016' : '#0a0c12', 77, 1);
  q.restore();
  q.strokeStyle = '#24170f'; q.lineWidth = Math.max(2, C.f * .1 / M.ZB); q.beginPath(); q.moveTo(pts[0][0], pts[0][1]); q.lineTo(pts[1][0], pts[1][1]); q.lineTo(pts[2][0], pts[2][1]); q.lineTo(pts[3][0], pts[3][1]); q.stroke();
}
function paintRoom(W, H, d, C, kind) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(kind === 'c' ? 4880 : 4881), { P, f } = C, M = RM[kind];
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  q.fillStyle = '#0b0807'; q.fillRect(0, 0, W, H);
  // ceiling: beams (his house) or palm ribs over three beams (al-Ghifari's)
  fillPoly(q, [P(M.XL, M.YC, M.ZN), P(M.XR, M.YC, M.ZN), P(M.XR, M.YC, M.ZB), P(M.XL, M.YC, M.ZB)], kind === 'c' ? '#21160e' : '#1c130c');
  if (kind === 'c') for (let z = M.ZN + .3; z < M.ZB; z += .55) line(q, P(M.XL, M.YC, z), P(M.XR, M.YC, z), Math.max(1, f * .1 / z), '#382618');
  else {
    for (let x = M.XL + .06; x < M.XR; x += .11) line(q, P(x, M.YC, M.ZN), P(x, M.YC, M.ZB), Math.max(.5, f * .025 / 4), r() > .5 ? '#3a2a1a' : '#2a1c12');
    for (const z of [3.2, 5, 6.8]) line(q, P(M.XL, M.YC - .06, z), P(M.XR, M.YC - .06, z), Math.max(1, f * .16 / z), '#2a1b10');
  }
  // the side walls and the back wall, plaster mottled
  const lw = [P(M.XL, 0, M.ZN), P(M.XL, M.YC, M.ZN), P(M.XL, M.YC, M.ZB), P(M.XL, 0, M.ZB)], rw = [P(M.XR, 0, M.ZN), P(M.XR, M.YC, M.ZN), P(M.XR, M.YC, M.ZB), P(M.XR, 0, M.ZB)];
  fillPoly(q, lw, kind === 'c' ? '#4a3828' : '#433325'); fillPoly(q, rw, kind === 'c' ? '#4f3b2a' : '#47362a');
  const back = [P(M.XL, 0, M.ZB), P(M.XL, M.YC, M.ZB), P(M.XR, M.YC, M.ZB), P(M.XR, 0, M.ZB)];
  fillPoly(q, back, kind === 'c' ? '#78624a' : '#6a5640');
  mottle(q, back, kind === 'c' ? 70 : 110, r, f * .14, kind === 'c' ? .07 : .1, '255,236,206', '50,36,24');
  mottle(q, lw, 30, r, f * .1, .08, '255,236,206', '30,20,12'); mottle(q, rw, 30, r, f * .1, .08, '255,236,206', '30,20,12');
  if (kind === 'c') { // a dado, and an empty niche
    for (const pts of [lw, rw]) fillPoly(q, [pts[0], [pts[0][0], mix(pts[0][1], pts[1][1], .25)], [pts[3][0], mix(pts[3][1], pts[2][1], .25)], pts[3]], 'rgba(40,26,18,.6)');
    fillPoly(q, [P(M.XL, 0, M.ZB), P(M.XL, .85, M.ZB), P(M.XR, .85, M.ZB), P(M.XR, 0, M.ZB)], '#4a3222');
    line(q, P(M.XL, .85, M.ZB), P(M.XR, .85, M.ZB), Math.max(1, f * .03 / M.ZB), 'rgba(214,186,140,.5)');
    const nc = [P(1.3, 1.15, M.ZB), P(1.3, 1.7, M.ZB)]; for (let i = 1; i < 12; i++) { const an = Math.PI - i / 12 * Math.PI; nc.push(P(1.55 + Math.cos(an) * .25, 1.7 + Math.sin(an) * .25, M.ZB)); } nc.push(P(1.8, 1.7, M.ZB), P(1.8, 1.15, M.ZB));
    fillPoly(q, nc, '#2a1d14');
  } else { // a niche with a clay jar, a peg with a folded cloth
    const nc = [P(-2.2, 1, M.ZB), P(-2.2, 1.55, M.ZB)]; for (let i = 1; i < 12; i++) { const an = Math.PI - i / 12 * Math.PI; nc.push(P(-1.9 + Math.cos(an) * .3, 1.55 + Math.sin(an) * .3, M.ZB)); } nc.push(P(-1.6, 1.55, M.ZB), P(-1.6, 1, M.ZB));
    fillPoly(q, nc, '#241810');
    const [jx, jy] = P(-1.9, 1, M.ZB - .1), js = f * .3 / M.ZB; q.fillStyle = '#7a4a2c'; q.beginPath(); q.ellipse(jx, jy - js * .5, js * .42, js * .5, 0, 0, TAU); q.fill(); q.fillRect(jx - js * .16, jy - js * 1.15, js * .32, js * .25);
    const [kx, ky] = P(.4, 1.8, M.ZB); line(q, [kx, ky], [kx + f * .05 / M.ZB, ky], Math.max(1, f * .03 / M.ZB), '#3a2616');
    q.fillStyle = '#4a4458'; q.beginPath(); q.moveTo(kx - f * .02 / M.ZB, ky); q.lineTo(kx + f * .1 / M.ZB, ky); q.lineTo(kx + f * .14 / M.ZB, ky + f * .6 / M.ZB); q.lineTo(kx - f * .06 / M.ZB, ky + f * .55 / M.ZB); q.closePath(); q.fill();
  }
  // the floor: a rug (his house) or a reed mat (al-Ghifari's)
  fillPoly(q, [P(M.XL, 0, M.ZN), P(M.XR, 0, M.ZN), P(M.XR, 0, M.ZB), P(M.XL, 0, M.ZB)], lin(q, 0, P(0, 0, M.ZB)[1], 0, H, [[0, '#3a2b1f'], [1, '#17100b']]));
  if (kind === 'c') {
    const rug = (i) => [P(-3.4 + i, 0, 3 + i), P(.4 - i, 0, 3 + i), P(.4 - i, 0, 8.6 - i), P(-3.4 + i, 0, 8.6 - i)];
    fillPoly(q, rug(0), '#1f2442'); fillPoly(q, rug(.22), '#5c1d19');
    q.save(); q.beginPath(); poly(q, rug(.22)); q.clip(); q.fillStyle = 'rgba(214,180,120,.22)';
    for (let z = 3.4, n = 0; z < 8.3; z += .42, n++) for (let x = -3 + (n % 2) * .26; x < .2; x += .52) { const [px, py] = P(x, 0, z), s = f * .07 / z, sy = Math.max(.6, s * 1.6 / z); q.beginPath(); q.moveTo(px - s, py); q.lineTo(px, py - sy); q.lineTo(px + s, py); q.lineTo(px, py + sy); q.fill(); }
    q.restore();
    // his mattress and the bolster along its back
    const [, , my] = RIDA_C, mt = [P(.45, my, 5.7), P(2.3, my, 5.7), P(2.3, my, 7.15), P(.45, my, 7.15)];
    fillPoly(q, [P(.45, 0, 5.7), P(.45, my, 5.7), P(2.3, my, 5.7), P(2.3, 0, 5.7)], '#22362e'); fillPoly(q, mt, '#2f4a3e');
    q.save(); q.beginPath(); poly(q, mt); q.clip(); for (let x = .6; x < 2.3; x += .22) line(q, P(x, my, 5.7), P(x, my, 7.15), Math.max(.6, f * .02 / 6.4), 'rgba(214,190,130,.16)'); q.restore();
    const bl = [P(.5, my, 7.1), P(.5, my + .38, 7.1), P(2.25, my + .38, 7.1), P(2.25, my, 7.1)];
    fillPoly(q, bl, lin(q, 0, bl[1][1], 0, bl[0][1], [[0, '#5a6a48'], [.5, '#3a4a34'], [1, '#22301f']]));
    for (let x = .7; x < 2.2; x += .3) line(q, P(x, my + .02, 7.1), P(x, my + .36, 7.1), Math.max(.6, f * .015 / 7), 'rgba(230,206,150,.2)');
  } else {
    const mat = [P(-2.6, 0, 3.2), P(2.4, 0, 3.2), P(2.4, 0, 7.1), P(-2.6, 0, 7.1)];
    fillPoly(q, mat, '#6a5636');
    q.save(); q.beginPath(); poly(q, mat); q.clip();
    for (let x = -2.6; x < 2.4; x += .07) line(q, P(x, 0, 3.2), P(x, 0, 7.1), Math.max(.5, f * .008 / 4), r() > .5 ? 'rgba(40,28,14,.32)' : 'rgba(230,200,140,.12)');
    for (let z = 3.4; z < 7.1; z += .5) line(q, P(-2.6, 0, z), P(2.4, 0, z), Math.max(.6, f * .018 / z), 'rgba(40,28,14,.4)');
    q.restore();
    // the cloth he spreads the dinars on: linen with an indigo border
    const [x0, x1, z0, z1] = CLOTH, cl = (i) => [P(x0 + i, .005, z0 + i), P(x1 - i, .005, z0 + i), P(x1 - i, .005, z1 - i), P(x0 + i, .005, z1 - i)];
    fillPoly(q, cl(0), '#2c3456'); fillPoly(q, cl(.07), '#cfc2a4');
    mottle(q, cl(.07), 20, r, f * .05, .08, '255,250,236', '90,76,56');
  }
  // the lamp's stand (the flame is drawn each frame)
  const [lx0, lz, lh] = M.lamp, [sx, sy0] = P(lx0, 0, lz), sy1 = P(lx0, lh, lz)[1], u = f / lz;
  if (kind === 'c') {
    line(q, [sx, sy0], [sx, sy1], Math.max(1.2, u * .035), '#2a1d12');
    line(q, [sx - u * .14, sy0], [sx, sy0 - u * .12], Math.max(1, u * .025), '#2a1d12'); line(q, [sx + u * .14, sy0], [sx, sy0 - u * .12], Math.max(1, u * .025), '#2a1d12');
    q.fillStyle = '#6a4a2c'; q.beginPath(); q.ellipse(sx, sy1, u * .1, u * .035, 0, 0, TAU); q.fill();
  } else { // a low wooden stand and a clay lamp, its spout toward us
    fillPoly(q, [[sx - u * .12, sy0], [sx - u * .09, sy1], [sx + u * .09, sy1], [sx + u * .12, sy0]], '#3a2818');
    q.fillStyle = '#5a3a22'; q.beginPath(); q.ellipse(sx, sy1, u * .14, u * .04, 0, 0, TAU); q.fill();
    q.fillStyle = '#8a5a34'; q.beginPath(); q.ellipse(sx, sy1 - u * .04, u * .09, u * .045, 0, 0, TAU); q.fill();
    q.beginPath(); q.moveTo(sx + u * .05, sy1 - u * .06); q.lineTo(sx + u * .17, sy1 - u * .085); q.lineTo(sx + u * .16, sy1 - u * .05); q.lineTo(sx + u * .05, sy1 - u * .025); q.closePath(); q.fill();
  }
  // the lamp's warmth; away from it, dark
  const [lx, ly] = kind === 'c' ? P(lx0, lh + .1, lz) : P(lx0 + .17, lh + .11, lz);
  q.fillStyle = rad(q, lx, ly, f * .04, f * (kind === 'c' ? 1.05 : .9), [[0, 'rgba(5,4,4,0)'], [.38, 'rgba(5,4,4,.3)'], [1, 'rgba(5,4,4,.86)']]); q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'lighter';
  q.fillStyle = rad(q, lx, ly, 0, f * .55, [[0, 'rgba(255,160,80,.26)'], [1, 'rgba(255,160,80,0)']]); q.fillRect(0, 0, W, H);
  pool(q, C, lx0, lz, kind === 'c' ? 2.4 : 1.8, '255,170,90', .2);
  q.globalCompositeOperation = 'source-over';
  doorOut(q, C, kind, r);
  grainOver(q, W, H, .07);
  q.fillStyle = rad(q, C.vx, C.vy, Math.min(W, H) * .3, Math.hypot(W, H) * .78, [[0, 'rgba(6,4,3,0)'], [1, 'rgba(6,4,3,.5)']]); q.fillRect(0, 0, W, H);
  return c;
}
function flame(g, Fk, C, kind, T, on) {
  const M = RM[kind], [lx0, lz, lh] = M.lamp, [x, y] = kind === 'c' ? C.P(lx0, lh + .1, lz) : C.P(lx0 + .17, lh + .1, lz), f = C.f, fl = (reduced ? 1 : .86 + .09 * Math.sin(T * 6.7) + .05 * Math.sin(T * 15.3 + 1)) * on;
  if (fl <= 0) return [x, y];
  g.globalCompositeOperation = 'lighter';
  Fk.glow(g, x, y, f * .9 / lz, '255,170,90', .45 * fl); Fk.glow(g, x, y, f * .16 / lz, '255,232,180', .9 * fl);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = `rgba(255,240,200,${(.95 * Math.min(1, on * 1.5)).toFixed(3)})`; g.beginPath(); g.ellipse(x, y - f * .01 / lz, f * .012 / lz * on, f * .03 / lz * on, 0, 0, TAU); g.fill();
  return [x, y];
}
// a dinar on the floor at (x, z), r m across, flattened by the view; lit 0..1
function coinFlat(g, C, x, y, z, r, lit) {
  const [cx, cy] = C.P(x, y, z), rx = Math.max(.9, C.f * r / z), ry = Math.max(.6, rx * .42);
  g.fillStyle = `rgb(${mixRGB([150, 106, 36], [255, 214, 120], lit)})`; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill();
  g.fillStyle = `rgba(255,244,200,${(.35 + lit * .5).toFixed(3)})`; g.beginPath(); g.ellipse(cx - rx * .2, cy - ry * .25, rx * .45, ry * .4, 0, 0, TAU); g.fill();
  return [cx, cy, rx];
}
// a seated man (the kit's shape), lit from the lamp's side; returns his left shoulder (screen) and height
function sitter(g, Fk, C, x, z, y0, col, lampX, bow, hm = 1.72, tc = null) {
  const [px, py] = C.P(x, y0, z), h = C.f * hm / z, side = lampX > px ? 1 : -1;
  g.save(); g.translate(px, py); g.rotate((bow || 0) * .12); g.translate(-px, -py);
  Fk.sit(g, px + side * h * .02, py - h * .01, h, 'rgba(255,184,116,.42)');
  Fk.sit(g, px, py, h, lin(g, -side * .3, 0, side * .3, 0, [[0, Fk.rgb(Fk.mixc(col, [6, 4, 4], .55))], [.55, Fk.rgb(col)], [1, Fk.rgb(Fk.mixc(col, [255, 178, 110], .3))]]));
  if (tc) turbanSit(g, px, py, h, Fk.rgb(Fk.mixc(tc, [40, 30, 24], .35)));
  g.restore();
  return { x: px, y: py, h };
}
function arm(g, Fk, from, to, h, col) { // a sleeve from the shoulder to the hand, full at the elbow, the lamp's edge along it
  const mx = Math.min(from[0], to[0]) - h * .05, my = (from[1] + to[1]) / 2 + h * .04, P = [from, [mx, my], to], Wd = [h * .042, h * .038, h * .027];
  g.save(); g.translate(-h * .008, -h * .01); g.fillStyle = 'rgba(255,184,116,.38)'; g.beginPath(); Fk.limb(g, P, Wd); g.fill(); g.restore();
  g.fillStyle = col; g.beginPath(); Fk.limb(g, P, Wd); g.fill();
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(to[0], to[1], h * .03, 0, TAU); g.fill(); // the cuff's mouth
}

function frameC(g, Fk, p, T, C) {
  const { P, f } = C, [lx] = flame(g, Fk, C, 'c', T, 1);
  const items = [];
  const gc = GHI, sc = [52, 40, 32];
  // the servant: in at the door with the tray, sets it down before al-Ghifari, sits; they eat
  const sw = ease.io(seg(p, .555, .588)), set = seg(p, .586, .596), ss = seg(p, .594, .604);
  const eat = p > .6 && p < .648 ? Math.max(0, Math.sin(seg(p, .6, .648) * TAU * 3)) : 0;
  const lift = ease.io(seg(p, .668, .688)) * (1 - ease.io(seg(p, .716, .728)));
  let ghi = null;
  items.push({ z: GHI_C[1], draw: () => { ghi = sitter(g, Fk, C, GHI_C[0], GHI_C[1], 0, gc, lx, eat * .9, 1.72, GTURB); } });
  if (sw > 0) items.push({ z: mix(SDOOR[1], SERV[1], sw), draw: () => {
    const x = mix(SDOOR[0], SERV[0], sw), z = mix(SDOOR[1], SERV[1], sw), [px, py] = P(x, 0, z), h = f * 1.5 / z;
    let hand = null;
    if (ss < 1) { g.globalAlpha = 1 - ss; hand = Fk.manM(g, px, py, h, 1, { pose: sw < 1 && !reduced ? 1 : 0, ph: sw * 6.5 * 4.4, lamp: set < 1, up: .05, bow: set * .3, rx: .02, ry: -.012 }, Fk.rgb(sc), 'rgba(255,184,116,.36)'); g.globalAlpha = 1; }
    if (ss > 0) { g.globalAlpha = ss; sitter(g, Fk, C, SERV[0], SERV[1], 0, sc, lx, eat * .9, 1.5); g.globalAlpha = 1; }
    if (set < 1 && hand) tray(g, C, hand[0], hand[1], mix(z, TRAY[1], set), false);
  } });
  if (set >= 1 || sw >= 1) items.push({ z: TRAY[1], draw: () => { const [x, y] = P(TRAY[0], 0, TRAY[1]); tray(g, C, x, y, TRAY[1], true); } });
  // the cushion by al-Ghifari, and what is under it
  items.push({ z: CUSH[1], draw: () => {
    const take = (i) => seg(p, .69 + i * .0008, .7 + i * .0008);
    if (lift > 0) {
      const rev = Math.min(1, lift * 2);
      g.globalCompositeOperation = 'lighter'; const [cx, cy] = P(CUSH[0], 0, CUSH[1]); Fk.glow(g, cx, cy, f * .5 / CUSH[1], '255,200,110', .5 * rev * (1 - seg(p, .705, .718))); g.globalCompositeOperation = 'source-over';
      UNDER.forEach(([dx, dz], i) => { if (take(i) <= 0) coinFlat(g, C, CUSH[0] + dx, 0, CUSH[1] + dz, .03, .5 + .5 * rev); });
    }
    cushion(g, C, lift);
  } });
  items.push({ z: RIDA_C[1], draw: () => {
    if (!window.Holy) return;
    const [x, y] = P(RIDA_C[0], RIDA_C[2], RIDA_C[1]), h = f * 1.78 / RIDA_C[1], pt = seg(p, .65, .658) * (1 - seg(p, .69, .7));
    const hd = Holy.draw(g, { who: 'rida', pose: 'sit', x, y, h, t: T, amb: .45, arms: pt > 0 ? [[mix(-.2, -.46, pt), mix(-.3, -.2, pt)]] : undefined });
    const v = Math.max(seg(p, .527, .533) * (1 - seg(p, .552, .558)), seg(p, .648, .654) * (1 - seg(p, .668, .674)));
    if (hd && v > 0) rings(g, hd.x - hd.r * 1.8, hd.y, h * .1, -1, v, T);
  } });
  items.sort((m, n) => n.z - m.z).forEach((it) => it.draw());
  // al-Ghifari's arm: to the cushion, then the dinars from the floor into his hand and up his sleeve
  if (ghi && lift > 0) {
    const sh = [ghi.x - ghi.h * .14, ghi.y - ghi.h * .4], [cx, cy] = P(CUSH[0] + .2, .2 + lift * .3, CUSH[1] - .1), back = seg(p, .714, .726);
    const hand = [mix(cx, ghi.x - ghi.h * .05, back), mix(cy, ghi.y - ghi.h * .3, back)];
    arm(g, Fk, sh, hand, ghi.h, Fk.rgb(gc));
    UNDER.forEach(([dx, dz], i) => {
      const k = seg(p, .69 + i * .0008, .7 + i * .0008); if (k <= 0 || k >= 1) return;
      const [x0, y0] = P(CUSH[0] + dx, 0, CUSH[1] + dz), e = ease.io(k), x = mix(x0, hand[0], e), y = mix(y0, hand[1], e) - Math.sin(e * Math.PI) * ghi.h * .08;
      g.globalCompositeOperation = 'lighter'; Fk.glow(g, x, y, ghi.h * .05, '255,206,120', .6); g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#ffd98a'; g.beginPath(); g.ellipse(x, y, Math.max(1, ghi.h * .012), Math.max(.8, ghi.h * .007), 0, 0, TAU); g.fill();
    });
  }
}
function tray(g, C, x, y, z, onFloor) { // a round brass tray: bread, a bowl, dates
  const s = C.f / z, rx = s * .34, ry = rx * .38;
  g.fillStyle = '#6a4a22'; g.beginPath(); g.ellipse(x, y + (onFloor ? 0 : ry * .3), rx, ry, 0, 0, TAU); g.fill();
  g.fillStyle = '#b08440'; g.beginPath(); g.ellipse(x, y - ry * .1, rx * .96, ry * .9, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,226,160,.25)'; g.beginPath(); g.ellipse(x - rx * .3, y - ry * .3, rx * .45, ry * .3, 0, 0, TAU); g.fill();
  g.fillStyle = '#c9a26a'; g.beginPath(); g.ellipse(x - rx * .4, y - ry * .2, rx * .26, ry * .3, 0, 0, TAU); g.fill(); // bread
  g.fillStyle = '#4a2c1a'; g.beginPath(); g.ellipse(x + rx * .15, y - ry * .32, rx * .24, ry * .36, 0, 0, TAU); g.fill(); // a bowl
  g.fillStyle = '#7a3a1a'; g.beginPath(); g.ellipse(x + rx * .15, y - ry * .42, rx * .18, ry * .2, 0, 0, TAU); g.fill();
  g.fillStyle = '#3a1a0e'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + rx * (.45 + (i % 3) * .1), y + ry * (.05 + Math.floor(i / 3) * .25), rx * .05, ry * .1, .4, 0, TAU); g.fill(); } // dates
}
function cushion(g, C, lift) { // a square floor cushion, tasselled; lifted and tipped toward al-Ghifari
  const { P } = C, [x, z] = CUSH, w = .3, dz = .24, y0 = lift * .34, hgt = .2;
  const tip = lift * .5, cxp = P(x + w, y0, z)[0], cyp = P(x + w, y0, z)[1];
  g.save(); g.translate(cxp, cyp); g.rotate(-tip); g.translate(-cxp, -cyp);
  const top = [P(x - w, y0 + hgt, z - dz), P(x + w, y0 + hgt, z - dz), P(x + w, y0 + hgt, z + dz), P(x - w, y0 + hgt, z + dz)];
  const fr = [P(x - w, y0, z - dz), P(x - w, y0 + hgt, z - dz), P(x + w, y0 + hgt, z - dz), P(x + w, y0, z - dz)];
  fillPoly(g, fr, lin(g, 0, fr[1][1], 0, fr[0][1], [[0, '#8a2e22'], [1, '#4a1610']]));
  fillPoly(g, top, '#a63a2a');
  g.strokeStyle = 'rgba(230,190,120,.45)'; g.lineWidth = Math.max(.8, C.f * .012 / z); g.beginPath(); poly(g, top); g.stroke();
  line(g, P(x - w * .6, y0 + hgt, z - dz * .6), P(x + w * .6, y0 + hgt, z + dz * .6), Math.max(.6, C.f * .01 / z), 'rgba(230,190,120,.3)');
  for (const [tx, ty] of [fr[0], fr[3], fr[1], fr[2]]) { g.fillStyle = '#d0a050'; g.beginPath(); g.ellipse(tx, ty + C.f * .02 / z, C.f * .02 / z, C.f * .035 / z, 0, 0, TAU); g.fill(); }
  g.restore();
}

function frameD(g, Fk, p, T, C, Z) {
  const { P, f } = C, on = smooth(seg(p, .768, .79)), [lx, ly] = flame(g, Fk, C, 'g', T, 0); // the flame is drawn last, over the dark
  const gc = GHI;
  const ghi = sitter(g, Fk, C, GHI_D[0], GHI_D[1], 0, gc, lx, 0, 1.72, GTURB);
  const sh = [ghi.x - ghi.h * .14, ghi.y - ghi.h * .4];
  // the dinars: poured from his sleeve, counted into rows, the one that shines lifted to the lamp, the rest parted
  const pour = (i) => seg(p, .788 + i * .0003, .794 + i * .0003), cnt = (i) => ease.io(seg(p, .806 + i * .00088, .8125 + i * .00088)), part = ease.io(seg(p, .944, .968));
  const pos = (i) => {
    const pk = pour(i); if (pk <= 0) return null;
    const [hx, hz] = HEAP[i], ck = cnt(i);
    let x = mix(hx, SLOT[i][0], ck), z = mix(hz, SLOT[i][1], ck), y = mix(.38, 0, ease.in(pk)) + Math.sin(ck * Math.PI) * .05;
    if (pk < 1) { x = mix(.08, hx, pk); z = mix(4.55, hz, pk); }
    if (part > 0 && i !== SH) { x = mix(x, SPLIT[i][0], part); z = mix(z, SPLIT[i][1], part); }
    return [x, y, z];
  };
  let n = 0;
  for (let i = 0; i < 48; i++) {
    if (cnt(i) >= 1) n++;
    if (i === SH && p > .875) continue;
    const q = pos(i); if (!q) continue;
    const c = coinFlat(g, C, q[0], q[1], q[2], .032, .35 + .65 * on);
    if (i === SH && p > .846) { // it shines: a small star over it
      const tw = reduced ? 1 : .7 + .3 * Math.sin(T * 5.3), s = c[2] * (3 + 2 * seg(p, .846, .862)) * tw;
      g.globalCompositeOperation = 'lighter'; Fk.glow(g, c[0], c[1], s * 1.6, '255,226,150', .8); star(g, c[0], c[1], s); g.globalCompositeOperation = 'source-over';
    }
  }
  // his arm: over the cloth while he pours, after the coin being counted, then up with the one that shines
  let hand = null;
  const lift = ease.io(seg(p, .875, .905)), turn = ease.io(seg(p, .905, .94));
  if (p > .784 && p < .806) hand = P(.08, .4, 4.55);
  else if (p >= .806 && p < .852) { const i = Math.min(47, Math.max(0, Math.floor((p - .806) / .00088))), q = pos(i); if (q) hand = P(q[0], q[1] + .06, q[2]); }
  const [s0x, s0y] = P(SLOT[SH][0], 0, SLOT[SH][1]), [h1x, h1y] = P(HELD[0], HELD[1], HELD[2]);
  let held = null;
  if (p > .862) {
    const reach = seg(p, .862, .875), hx = mix(s0x, h1x, lift), hy = mix(s0y, h1y, lift) - Math.sin(lift * Math.PI) * ghi.h * .1;
    hand = reach < 1 ? [mix(sh[0], s0x, reach), mix(sh[1], s0y, reach)] : [hx, hy];
    if (p > .875) held = [hx, hy];
  }
  if (hand) arm(g, Fk, sh, hand, ghi.h, Fk.rgb(gc));
  // the dark before the lamp: everything under night, a little moonlight from the door
  if (on < 1) { g.fillStyle = `rgba(4,5,10,${(.84 * (1 - on)).toFixed(3)})`; g.fillRect(-W1(g), -H1(g), W1(g) * 3, H1(g) * 3); }
  flame(g, Fk, C, 'g', T, on);
  // the counter, and the twenty-eight once they part
  const ca = seg(p, .806, .812) * (1 - seg(p, .866, .876));
  if (ca > 0 && n > 0) { const [tx, ty] = P(1.02, .05, 4.15); Fk.label(g, enNum(n), tx, ty, Math.max(13, f * .1 / 4.15), ca); }
  if (part > .3) { const [tx, ty] = P(-.44, 0, 3.66); Fk.label(g, enNum(28), tx, ty, Math.max(13, f * .1 / 3.66), seg(part, .3, .7)); }
  // the one that shines, held to the lamp: it grows as it comes near and turns its face to us
  if (held) {
    const M = Math.min(C.W, C.H), r = mix(f * .032 / SLOT[SH][1], M * .058 / Z, lift), sq = mix(.42, 1, turn);
    g.globalCompositeOperation = 'lighter'; Fk.glow(g, held[0], held[1], r * 2.6, '255,214,140', .4 + .25 * turn); g.globalCompositeOperation = 'source-over';
    dinar(g, held[0], held[1], r, sq, T, turn);
    g.globalCompositeOperation = 'lighter'; star(g, held[0] - r * .62, held[1] - r * .6 * sq, r * (.5 + .12 * (reduced ? 1 : Math.sin(T * 3.1)))); g.globalCompositeOperation = 'source-over';
    // the fingers over its edge
    g.fillStyle = Fk.rgb(Fk.mixc(gc, [255, 178, 110], .25)); g.beginPath(); g.ellipse(held[0] + r * .78, held[1] + r * .5 * sq, r * .3, r * .22, -.5, 0, TAU); g.fill();
  }
}
const W1 = (g) => g.canvas.width, H1 = (g) => g.canvas.height;
function star(g, x, y, s) { // a four-pointed glint
  g.fillStyle = rad(g, x, y, 0, s, [[0, 'rgba(255,250,230,.95)'], [.25, 'rgba(255,230,170,.5)'], [1, 'rgba(255,220,150,0)']]);
  g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s, y); g.fill();
}
// the dinar's face: gold, a raised rim, a ring of beads, a plain field with a sheen. No letters: its words are the caption.
function dinar(g, x, y, r, sq, T, turn) {
  g.save(); g.translate(x, y); g.scale(1, sq);
  g.fillStyle = '#7a5216'; g.beginPath(); g.arc(0, r * .06 / sq, r, 0, TAU); g.fill(); // the edge
  g.fillStyle = rad(g, -r * .3, -r * .35, r * .05, r * 1.1, [[0, '#fff4c4'], [.45, '#f2cc6a'], [.85, '#c79632'], [1, '#9a6a1c']]); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(110,70,16,.7)'; g.lineWidth = Math.max(.8, r * .045); g.beginPath(); g.arc(0, 0, r * .86, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(255,240,190,.6)'; g.lineWidth = Math.max(.6, r * .025); g.beginPath(); g.arc(0, 0, r * .9, 0, TAU); g.stroke();
  if (r > 10) { g.fillStyle = 'rgba(120,80,20,.55)'; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; g.beginPath(); g.arc(Math.cos(a) * r * .76, Math.sin(a) * r * .76, Math.max(.6, r * .022), 0, TAU); g.fill(); } }
  g.strokeStyle = 'rgba(110,70,16,.45)'; g.lineWidth = Math.max(.6, r * .03); g.beginPath(); g.arc(0, 0, r * .5, 0, TAU); g.stroke();
  const sw = reduced ? .3 : (T * .25 + turn * .6) % 1.6 - .3; // a sheen passing over the face
  g.save(); g.beginPath(); g.arc(0, 0, r * .98, 0, TAU); g.clip();
  g.fillStyle = lin(g, -r + sw * 2 * r - r * .4, -r, -r + sw * 2 * r + r * .4, r, [[0, 'rgba(255,255,240,0)'], [.5, `rgba(255,255,240,${(.18 + .3 * turn).toFixed(3)})`], [1, 'rgba(255,255,240,0)']]); g.fillRect(-r, -r, r * 2, r * 2);
  g.restore();
  g.restore();
}

S.dinar = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.hisn && S.hisn.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, act = p < .502 ? 'x' : p < .742 ? 'c' : 'g', key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.CX = camX(W, H); st.CC = { ...camI(W, H, 'c'), W, H }; st.CG = { ...camI(W, H, 'g'), W, H }; st.SM = st.SD = st.LM = st.LD = st.RC = st.RG = null; }
    if (act === 'x' && !st.LM) { st.SM = paintSky(W, H, d, st.CX, LIGHT.m); st.SD = paintSky(W, H, d, st.CX, LIGHT.d); st.LM = paintLand(W, H, d, st.CX, LIGHT.m); st.LD = paintLand(W, H, d, st.CX, LIGHT.d); }
    if (act === 'c' && !st.RC) st.RC = paintRoom(W, H, d, st.CC, 'c');
    if (act === 'g' && !st.RG) st.RG = paintRoom(W, H, d, st.CG, 'g');
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0c0907'; g.fillRect(0, 0, W, Hc);
    if (act === 'x') {
      const C = st.CX, Z = 1 + .035 * ease.io(seg(p, -.05, .5));
      g.setTransform(d * Z, 0, 0, d * Z, d * C.vx * (1 - Z), d * (oy + C.vy * (1 - Z)));
      frameX(g, Fk, p, T, C, st, W, H);
    } else if (act === 'c') {
      const C = st.CC, Z = 1 + .05 * ease.io(seg(p, .5, .74)), [fx, fy] = C.P(-.6, .5, 5.6);
      g.setTransform(d * Z, 0, 0, d * Z, d * fx * (1 - Z), d * (oy + fy * (1 - Z)));
      g.drawImage(st.RC, 0, 0, W, H);
      frameC(g, Fk, p, T, C);
    } else {
      const C = st.CG, Z = 1 + .03 * ease.io(seg(p, .74, .875)) + .52 * ease.io(seg(p, .875, .94)), [fx, fy] = C.P(-.85, .6, 4.2);
      g.setTransform(d * Z, 0, 0, d * Z, d * fx * (1 - Z), d * (oy + fy * (1 - Z)));
      g.drawImage(st.RG, 0, 0, W, H);
      frameD(g, Fk, p, T, C, Z);
    }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // the cuts between the acts: a dip to dark
    const dip = reduced ? 0 : Math.max(smooth(seg(p, .482, .502)) * (1 - smooth(seg(p, .502, .522))), smooth(seg(p, .722, .742)) * (1 - smooth(seg(p, .742, .762))));
    if (dip > 0) { g.fillStyle = `rgba(8,6,5,${dip.toFixed(3)})`; g.fillRect(0, 0, W, Hc); }
  },
};
})();
