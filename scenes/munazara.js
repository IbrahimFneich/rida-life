(() => {
// مجلس أهل الأديان ('Uyun 1:139–157 = al-Tawhid p417 ff.; «حدّثني من سمع الحسن بن محمّد النوفليّ», and al-Najashi
// calls al-Nawfali weak: every caption carries the dashed weak chip). The FIRST sitting only. al-Fadl gathers «أصحاب
// المقالات»; at his house the day before he tells al-Nawfali «أتحبّ أن تعلم متى يندم المأمون…»; next morning the hall is
// full; al-Ma'mun, Muhammad b. Ja'far and Banu Hashim stand when he comes in and stay standing, he seated with al-Ma'mun,
// until told to sit; al-Ma'mun turns to the Jathaliq; Ra's al-Jalut «فلم يحر جواباً»; «فانقطع الهربذ مكانه»; «يا قوم…»;
// 'Imran rises from among the mutakallimun, the people press in; 'Imran «خرّ ساجداً نحو القبلة وأسلم»; evening, no one
// comes near him; he and al-Ma'mun rise and go in; the people leave.
// al-Rida only by Holy.draw (who 'rida'); al-Ma'mun only from behind (mamun() below: a plain wound turban, its tail down
// his back, no cap); everyone else a faceless man (S.hisn.F sit / manM, sajid() below). The seven gathered are told
// apart only by their seat and the name over it, cut from the first caption; no dress or sign tells them apart.
// One set, a pinhole camera in metres (x across, y up, z away), painted once per size; a frame lays the day's light over
// it (a tint, the sun through the west windows, the lamps), then the people, the names, the lines of speech.
//   -.05–.165 the hall in the morning, al-Ma'mun's back on the dais, Banu Hashim by it; the seven come in by turns and
//             sit, each name rising over its seat as it sits
//   .2–.4     his words to al-Nawfali: each people lights as he names it (التوراة, الإنجيل, الزبور, الصابئين, الهرابذة,
//             الروم, المقالات, with the word cut from the caption under its name); .37–.4 the lights run to his empty seat
//   .405–.44  he comes in by the door at the back and walks to his seat; .41–.425 al-Ma'mun and Banu Hashim rise;
//   .445–.455 he sits; .455–.465 al-Ma'mun sits; .485–.5 Banu Hashim sit; .5–.535 al-Ma'mun talks with him
//   .555–.66  al-Ma'mun's head turns to the Jathaliq; the Jathaliq lit; speech each way; .635–.655 the Jathaliq bows
//   .68–.715  Ra's al-Jalut lit, then cut     .72–.755 the Hirbadh lit, then cut     .757–.776 «يا قوم…»: rings over the hall
//   .772–.8   'Imran rises and comes into the middle      .792–.81 «فازدحم الناس»: the seats close in
//   .8–.866   'Imran and he speak in turn; the sun lowers   .866–.888 'Imran turns to the qibla (our left) and prostrates
//   .888–.93  evening: the lamps are lit      .925–.99 he and al-Ma'mun rise and go in by the back door
//   .955–1.03 the people rise and go out
// Invented (the last caption's gloss lists it): the hall, its iwan, hanging, windows, tiles, carpets and lamps; the sun
// through the west windows and its hours; the seats, their order, how many sit in each and their cloth; the lights on
// the seats and the lines of speech; al-Ma'mun's place and his back to us; the back door; the qibla on our left; the way
// in and out behind us. The Zabur has no named seat: its beat relights Ra's al-Jalut; the Hirbadh and the companions of
// Zardahusht light together for «الهرابذة». Canvas words: the seven names and «محمّد بن جعفر» and the seven words of
// the second caption, nothing else.
const R = rng(139);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mx3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));
const plat = (p, a, b, e = .008) => c01((p - a) / e) * c01((b - p) / e); // 1 inside [a, b], soft edges
// the hall (metres): walls, ceiling, the dais across the back, the seats
const XL = -4.6, XR = 4.4, YC = 7, ZN = 3, ZB = 14.8, DZ = 11.4, DH = .45;
const RIDA = [-.75, 12.9], MAM = [.75, 12.15], DOOR = [-3.5, 14.7], ENTRY = [-1, 3.3], IMR = [-.35, 8.2];
const IWAN = [-2.6, 1.9, 3.9], BDOOR = [-4.05, -2.95]; // the iwan's sides and springing; the back door's sides
const WIN = [8.6, 11, 13.4], LAMPS = [[-1.6, 7.2], [.7, 7.2], [-1.6, 9.8], [.7, 9.8], [-3.2, 13.2], [3, 13.4]];
// the seven, in the first caption's order: the name, the first man's seat (nearest the carpet), how many, the cloth
const GROUPS = [
  ['الجاثليق', -2.2, 10.3, 2, [46, 52, 68]], ['رأس الجالوت', -2.2, 8.75, 2, [72, 54, 38]], ['رؤساء الصابئين', 1.65, 6.75, 3, [62, 66, 52]],
  ['الهربذ الأكبر', 1.65, 9.9, 2, [86, 48, 36]], ['أصحاب زردهشت', 1.65, 8.3, 3, [78, 60, 42]], ['نسطاس الروميّ', -2.2, 7.2, 2, [52, 58, 66]],
  ['المتكلّمون', -2.15, 5.75, 4, [80, 68, 48]],
].map(([name, x, z, n, col], k) => ({ name, x, z, n, col, k, side: x < 0 ? -1 : 1 }));
const BEHIND = [[0, 0], [.5, .5], [.55, -.42], [.95, .1]]; // the others of a seat: outward (away from the carpet) and back
const TURB = [[226, 218, 200], [196, 186, 166], [150, 140, 122]];
const MEN = [];
GROUPS.forEach((G) => {
  for (let j = 0; j < G.n; j++) {
    const [ox, oz] = BEHIND[j], t0 = .004 + G.k * .0185 + j * .0052;
    MEN.push({ g: G, j, x: G.x + G.side * ox, z: G.z + oz, h: 1.7 + R() * .1, col: mx3(G.col, [R() * 40, R() * 34, R() * 30], .25), tc: TURB[(R() * 3) | 0], in0: t0, in1: t0 + .03, ph: R() * TAU, imran: G.k === 6 && j === 0 });
  }
});
// Muhammad b. Ja'far and Banu Hashim, on the dais to the right, behind al-Ma'mun (art: their place and number)
const HASH = [[1.95, 12.75], [2.65, 13.1], [3.35, 12.8], [2.3, 13.75], [3.05, 13.95]].map(([x, z], i) => ({ x, z, h: 1.72 + R() * .08, col: [[40, 34, 44], [34, 38, 46], [46, 38, 32], [38, 34, 30], [44, 40, 36]][i], tc: TURB[i % 2], hash: true, ph: R() * TAU }));
// leaving: the nearest to the way out go first
[...MEN, ...HASH].sort((a, b) => Math.hypot(a.x - ENTRY[0], a.z - ENTRY[1]) - Math.hypot(b.x - ENTRY[0], b.z - ENTRY[1])).forEach((m, i) => { m.out0 = .956 + i * .0024; m.out1 = m.out0 + .034; });
// his words at his house, each people lit as he names it (p window, the seats, the word cut from the caption)
const BEATS = [[.2, .228, [1], 'بتوراتهم'], [.226, .254, [0], 'بإنجيلهم'], [.252, .28, [1], 'بزبورهم'], [.278, .306, [2], 'بعبرانيّتهم'],
  [.304, .332, [3, 4], 'بفارسيّتهم'], [.33, .358, [5], 'بروميّتهم'], [.356, .384, [6], 'بلغاتهم']];
// the day's light: [p, tint multiplied over the hall, light on the people 0..1]
const DAY = [[-.05, [196, 206, 228], .82], [.3, [238, 236, 230], .92], [.55, [255, 250, 238], 1], [.8, [255, 226, 186], .95], [.87, [246, 178, 128], .8], [.905, [128, 98, 104], .52], [.95, [92, 78, 92], .42], [1.05, [86, 74, 88], .4]];
function dayAt(p) {
  let i = 0; while (i < DAY.length - 2 && p > DAY[i + 1][0]) i++;
  const [p0, c0, l0] = DAY[i], [p1, c1, l1] = DAY[i + 1], k = smooth(c01((p - p0) / (p1 - p0)));
  return { tint: mx3(c0, c1, k), lum: mix(l0, l1, k) };
}

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, col) => { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
function hull(pts) { // convex hull, monotone chain
  const Q = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of Q) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = Q.length - 1; i >= 0; i--) { const q = Q[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
// the camera; phones squeeze the hall across (xs) so both rows of seats stay in the frame
function cam(W, H) {
  const wide = W > 640, f = wide ? Math.min(W * .56, H * .95) : Math.min(W * 1.08, H * .5);
  const vx = wide ? W * .34 : W * .56, vy = wide ? H * .27 : H * .57, ey = 4.4, xs = wide ? 1 : .75;
  return { wide, f, vx, vy, ey, xs, P: (x, y, z) => [vx + f * x * xs / z, vy - f * (y - ey) / z] };
}
// an arched opening in the plane z = Z0 between x0 and x1, springing at ys from yb
function archZ(P, Z0, x0, x1, ys, yb = 0) {
  const r = (x1 - x0) / 2, xm = (x0 + x1) / 2, pts = [P(x0, yb, Z0), P(x0, ys, Z0)];
  for (let i = 1; i < 18; i++) { const a = Math.PI - i / 18 * Math.PI; pts.push(P(xm + Math.cos(a) * r, ys + Math.sin(a) * r * 1.15, Z0)); }
  pts.push(P(x1, ys, Z0), P(x1, yb, Z0));
  return pts;
}
// the same in the plane x = X0, between z0 and z1
function archX(P, X0, z0, z1, ys, yb = 0) {
  const r = (z1 - z0) / 2, zm = (z0 + z1) / 2, pts = [P(X0, yb, z0), P(X0, ys, z0)];
  for (let i = 1; i < 14; i++) { const a = Math.PI - i / 14 * Math.PI; pts.push(P(X0, ys + Math.sin(a) * r * 1.2, zm + Math.cos(a) * r)); }
  pts.push(P(X0, ys, z1), P(X0, yb, z1));
  return pts;
}
// a pool of light on a level (y) around (x, z), flattened by the perspective
function pool(q, C, x, z, r, col, a, y = 0) {
  if (a <= .003) return;
  const [cx, cy] = C.P(x, y, z), rx = C.f * r * C.xs / z, ry = Math.max(1, (C.P(x, y, z - r * .8)[1] - C.P(x, y, z + r * .8)[1]) / 2);
  q.save(); q.translate(cx, cy); q.scale(1, ry / rx);
  q.fillStyle = rad(q, 0, 0, 0, rx, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); q.fillRect(-rx, -rx, rx * 2, rx * 2);
  q.restore();
}
// a rug on the level y: a border, a field, plain diamonds down its middle (no writing, no sign)
function rug(q, C, x0, x1, z0, z1, y, field, border, line2) {
  const { P } = C, Q = (a, b, c, d) => [P(a, y, c), P(b, y, c), P(b, y, d), P(a, y, d)];
  fillPoly(q, Q(x0, x1, z0, z1), border);
  const bw = Math.min(.32, (x1 - x0) * .12);
  fillPoly(q, Q(x0 + bw, x1 - bw, z0 + bw, z1 - bw), field);
  q.strokeStyle = line2; q.lineWidth = Math.max(.6, C.f * .025 / ((z0 + z1) / 2));
  q.beginPath(); poly(q, Q(x0 + bw * .45, x1 - bw * .45, z0 + bw * .45, z1 - bw * .45)); q.stroke();
  const xm = (x0 + x1) / 2, hw = (x1 - x0) / 2 - bw * 1.8, step = Math.max(1.1, hw * 2.2);
  for (let z = z0 + bw + step / 2; z < z1 - bw - step / 2 + .01; z += step) {
    q.beginPath(); poly(q, [P(xm - hw, y, z), P(xm, y, z - step * .42), P(xm + hw, y, z), P(xm, y, z + step * .42)]); q.stroke();
    q.beginPath(); poly(q, [P(xm - hw * .4, y, z), P(xm, y, z - step * .17), P(xm + hw * .4, y, z), P(xm, y, z + step * .17)]); q.fillStyle = line2; q.fill();
  }
}
function grainOver(q, W, H, a) {
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = a; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore();
}
// a window in the west wall: its arch, at z centre zc
const winPts = (P, zc) => archX(P, XL, zc - .6, zc + .6, 5.6, 3.8);

// ---------- the hall, painted once per size ----------
function paintSet(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(1390), { P, f } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  q.fillStyle = '#1a120c'; q.fillRect(0, 0, W, H);
  // the ceiling: dark boards, cross-beams painted with a thin gold line
  fillPoly(q, [P(XL, YC, ZN), P(XR, YC, ZN), P(XR, YC, ZB), P(XL, YC, ZB)], lin(q, 0, 0, 0, P(0, YC, ZB)[1], [[0, '#120b07'], [1, '#2c1d13']]));
  for (let z = ZN + .5; z < ZB; z += 1.15) {
    line(q, P(XL, YC, z), P(XR, YC, z), Math.max(1, f * .2 / z), '#3d2a1a');
    line(q, P(XL, YC - .1, z + .1), P(XR, YC - .1, z + .1), Math.max(.5, f * .025 / z), 'rgba(222,178,104,.32)');
  }
  for (const x of [-2.6, .6]) line(q, P(x, YC, ZN), P(x, YC, ZB), Math.max(1, f * .14 / 10), '#2a1c12');
  // the back wall: lime plaster, the iwan with its tiled frame and a plain hanging, the back door on the left
  const back = [P(XL, 0, ZB), P(XL, YC, ZB), P(XR, YC, ZB), P(XR, 0, ZB)];
  fillPoly(q, back, lin(q, 0, back[1][1], 0, back[0][1], [[0, '#7a6448'], [.45, '#b49870'], [1, '#c6aa80']]));
  q.save(); q.beginPath(); poly(q, back); q.clip();
  for (let i = 0; i < 60; i++) { // the plaster's mottling
    const x = mix(back[0][0], back[3][0], r()), y = mix(back[1][1], back[0][1], r()), rr = f * (.04 + r() * .14) / 12, a = .04 + r() * .07;
    q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(255,240,210,${a})` : `rgba(60,40,24,${a})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  q.restore();
  const [ix0, ix1, iys] = IWAN, frame = [P(ix0 - .45, DH, ZB - .01), P(ix0 - .45, 7.0, ZB - .01), P(ix1 + .45, 7.0, ZB - .01), P(ix1 + .45, DH, ZB - .01)];
  fillPoly(q, frame, '#1f4a52'); // the pishtaq: a band of blue tile round the arch
  q.strokeStyle = 'rgba(214,226,214,.28)'; q.lineWidth = Math.max(.6, f * .02 / ZB);
  for (let y = DH + .25; y < 7; y += .25) { const a = P(ix0 - .45, y, ZB), b = P(ix1 + .45, y, ZB); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  for (let x = ix0 - .45; x < ix1 + .46; x += .25) { const a = P(x, DH, ZB), b = P(x, 7, ZB); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
  line(q, P(ix0 - .45, 7, ZB), P(ix1 + .45, 7, ZB), Math.max(1, f * .06 / ZB), '#c9a54e');
  const arch = archZ(P, ZB - .02, ix0, ix1, iys, DH);
  fillPoly(q, archZ(P, ZB - .02, ix0 - .12, ix1 + .12, iys, DH), '#d2b47e');
  fillPoly(q, arch, lin(q, 0, arch[9][1], 0, arch[0][1], [[0, '#0d1d22'], [.5, '#163038'], [1, '#1d3a40']])); // the recess
  // the hanging in the recess: deep teal, a gold border, a small plain lattice; no writing
  const hx0 = ix0 + .35, hx1 = ix1 - .35, hy1 = iys + .3, hang = [P(hx0, DH + .05, ZB - .05), P(hx0, hy1, ZB - .05), P(hx1, hy1, ZB - .05), P(hx1, DH + .05, ZB - .05)];
  fillPoly(q, hang, lin(q, 0, hang[1][1], 0, hang[0][1], [[0, '#1c4a46'], [1, '#12322f']]));
  q.save(); q.beginPath(); poly(q, hang); q.clip();
  q.strokeStyle = 'rgba(214,180,110,.22)'; q.lineWidth = Math.max(.5, f * .012 / ZB);
  for (let x = hx0 - 4; x < hx1 + 4; x += .42) { const a = P(x, DH, ZB - .05), b = P(x + 4, hy1, ZB - .05), c2 = P(x + 4, DH, ZB - .05), d2 = P(x, hy1, ZB - .05); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.moveTo(c2[0], c2[1]); q.lineTo(d2[0], d2[1]); q.stroke(); }
  q.restore();
  q.strokeStyle = '#c9a54e'; q.lineWidth = Math.max(1, f * .05 / ZB); q.beginPath(); poly(q, hang); q.stroke();
  for (let i = 0; i < 9; i++) { const a = P(mix(hx0, hx1, i / 8), hy1, ZB - .05), b = P(mix(hx0, hx1, i / 8), hy1 - .5, ZB - .05); line(q, a, b, Math.max(.5, f * .03 / ZB), 'rgba(0,0,0,.25)'); } // its folds
  // the back door: an arch onto a dark passage, a curtain drawn to one side
  const dr = archZ(P, ZB - .02, BDOOR[0], BDOOR[1], 2.5, DH);
  fillPoly(q, archZ(P, ZB - .02, BDOOR[0] - .14, BDOOR[1] + .14, 2.5, DH), '#5e4630');
  fillPoly(q, dr, lin(q, 0, dr[9][1], 0, dr[0][1], [[0, '#120c08'], [1, '#2a1c12']]));
  fillPoly(q, [P(BDOOR[1] - .45, DH, ZB - .04), P(BDOOR[1] - .3, 2.9, ZB - .04), P(BDOOR[1], 2.9, ZB - .04), P(BDOOR[1], DH, ZB - .04)], lin(q, P(BDOOR[1] - .45, 0, ZB)[0], 0, P(BDOOR[1], 0, ZB)[0], 0, [[0, '#4a1a16'], [1, '#2a0e0c']]));
  // a dado of blue tile along the back wall over the dais
  fillPoly(q, [P(XL, DH, ZB - .01), P(XL, DH + 1, ZB - .01), P(ix0 - .45, DH + 1, ZB - .01), P(ix0 - .45, DH, ZB - .01)], '#26505a');
  fillPoly(q, [P(ix1 + .45, DH, ZB - .01), P(ix1 + .45, DH + 1, ZB - .01), P(XR, DH + 1, ZB - .01), P(XR, DH, ZB - .01)], '#26505a');
  // the west wall (left): plaster, pilasters, blind arches, a tiled dado, the high windows
  const west = [P(XL, 0, ZN), P(XL, YC, ZN), P(XL, YC, ZB), P(XL, 0, ZB)];
  fillPoly(q, west, lin(q, P(XL, 0, ZN)[0], 0, P(XL, 0, ZB)[0], 0, [[0, '#5a4430'], [1, '#9c8060']]));
  for (let z = ZN + 1.4; z < ZB - .5; z += 2.8) {
    q.beginPath(); poly(q, archX(P, XL + .01, z - .9, z + .9, 2.6, 1.2)); q.fillStyle = 'rgba(30,20,12,.4)'; q.fill();
    const pz = z + 1.4; if (pz < ZB) fillPoly(q, [P(XL + .02, 0, pz - .16), P(XL + .02, YC, pz - .16), P(XL + .02, YC, pz + .16), P(XL + .02, 0, pz + .16)], 'rgba(222,196,150,.16)');
  }
  fillPoly(q, [P(XL + .01, 0, ZN), P(XL + .01, 1.1, ZN), P(XL + .01, 1.1, ZB), P(XL + .01, 0, ZB)], '#244a54');
  line(q, P(XL + .02, 1.1, ZN), P(XL + .02, 1.1, ZB), Math.max(1, f * .03 / 10), 'rgba(214,190,130,.6)');
  for (const zc of WIN) { // the windows: a deep reveal, then the lattice (its light is laid on each frame)
    fillPoly(q, archX(P, XL + .02, zc - .76, zc + .76, 5.6, 3.62), '#3a2a1c');
    const w = winPts(P, zc); fillPoly(q, w, '#c8d4dc');
    q.save(); q.beginPath(); poly(q, w); q.clip(); q.strokeStyle = 'rgba(60,44,30,.85)'; q.lineWidth = Math.max(1, f * .035 / zc);
    for (let y = 4.05; y < 6.6; y += .3) { const a = P(XL, y, zc - .6), b = P(XL, y, zc + .6); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
    for (let z = zc - .6; z < zc + .65; z += .3) { const a = P(XL, 3.7, z), b = P(XL, 6.6, z); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); }
    q.restore();
  }
  // the east wall (right): in shade, blind arches, the dado
  const east = [P(XR, 0, ZN), P(XR, YC, ZN), P(XR, YC, ZB), P(XR, 0, ZB)];
  fillPoly(q, east, lin(q, P(XR, 0, ZB)[0], 0, W, 0, [[0, '#7c6248'], [1, '#3a2a1c']]));
  for (let z = ZN + 1.4; z < ZB - .5; z += 2.8) {
    q.beginPath(); poly(q, archX(P, XR - .01, z - .95, z + .95, 4.2, .9)); q.fillStyle = 'rgba(24,16,10,.42)'; q.fill();
    q.beginPath(); poly(q, archX(P, XR - .01, z - .95, z + .95, 4.2, .9)); q.strokeStyle = 'rgba(226,200,150,.18)'; q.lineWidth = Math.max(.8, f * .03 / z); q.stroke();
  }
  fillPoly(q, [P(XR - .01, 0, ZN), P(XR - .01, .9, ZN), P(XR - .01, .9, ZB), P(XR - .01, 0, ZB)], '#1e3f48');
  // the floor: fired brick laid in squares, worn
  const floor = [P(XL, 0, ZN), P(XR, 0, ZN), P(XR, 0, ZB), P(XL, 0, ZB)];
  fillPoly(q, floor, lin(q, 0, P(0, 0, ZB)[1], 0, H, [[0, '#8a6444'], [.4, '#6a4a32'], [1, '#3a281b']]));
  q.save(); q.beginPath(); poly(q, floor); q.clip();
  for (let z = ZN; z < ZB; z += .7) line(q, P(XL, 0, z), P(XR, 0, z), Math.max(.5, f * .018 / z), 'rgba(30,18,10,.35)');
  for (let x = XL; x <= XR; x += .7) line(q, P(x, 0, ZN), P(x, 0, ZB), Math.max(.5, f * .012 / 8), 'rgba(30,18,10,.3)');
  for (let i = 0; i < 80; i++) {
    const z = 1 / (1 / ZN + r() * (1 / ZB - 1 / ZN)), [x, y] = P(XL + r() * (XR - XL), 0, z), rr = f * (.4 + r()) / z, a = .04 + r() * .06;
    q.save(); q.translate(x, y); q.scale(1, .32); q.fillStyle = rad(q, 0, 0, 0, rr, [[0, r() > .5 ? `rgba(240,200,150,${a})` : `rgba(10,6,4,${a * 1.5})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(-rr, -rr, rr * 2, rr * 2); q.restore();
  }
  q.restore();
  // the carpet down the middle, the mats under the seats, the mat of Banu Hashim
  rug(q, C, -1.35, .7, 3.6, DZ - .12, 0, '#7a2620', '#22264a', 'rgba(226,190,120,.42)');
  GROUPS.forEach((G, k) => { // a mat for each seat, apart from the next
    const xs = MEN.filter((m) => m.g === G).map((m) => m.x), zs = MEN.filter((m) => m.g === G).map((m) => m.z);
    const fc = [['#8c7444', '#5a4426'], ['#7a6a48', '#4e3e26'], ['#866a3e', '#56401f']][k % 3];
    rug(q, C, Math.min(...xs) - .5, Math.max(...xs) + .5, Math.min(...zs) - .55, Math.max(...zs) + .5, 0, fc[0], fc[1], 'rgba(60,40,20,.35)');
  });
  // the dais: its face carved in a band, its top carpeted; his place and al-Ma'mun's
  fillPoly(q, [P(XL, 0, DZ), P(XL, DH, DZ), P(XR, DH, DZ), P(XR, 0, DZ)], lin(q, 0, P(0, DH, DZ)[1], 0, P(0, 0, DZ)[1], [[0, '#5a3a22'], [1, '#2e1d10']]));
  for (let x = XL + .3; x < XR; x += .6) fillPoly(q, [P(x, .1, DZ - .01), P(x, DH - .1, DZ - .01), P(x + .4, DH - .1, DZ - .01), P(x + .4, .1, DZ - .01)], 'rgba(214,170,96,.14)');
  line(q, P(XL, DH, DZ), P(XR, DH, DZ), Math.max(1, f * .03 / DZ), 'rgba(236,200,130,.55)');
  rug(q, C, XL, XR, DZ, ZB, DH, '#262a52', '#1a1c36', 'rgba(214,180,110,.3)');
  rug(q, C, 1.6, 3.8, 12.3, 14.5, DH + .01, '#3e2a3a', '#2a1c26', 'rgba(214,180,120,.3)'); // Banu Hashim's
  rug(q, C, RIDA[0] - .75, RIDA[0] + .75, RIDA[1] - .7, RIDA[1] + .75, DH + .01, '#7c2a22', '#c9a54e', 'rgba(250,220,150,.45)'); // his rug
  // a bolster behind his place, plain
  { const a = P(RIDA[0] - .7, DH + .1, RIDA[1] + .8), b = P(RIDA[0] + .7, DH + .1, RIDA[1] + .8), hh = f * .4 / RIDA[1];
    q.fillStyle = lin(q, 0, a[1] - hh, 0, a[1], [[0, '#a04a36'], [1, '#5a2018']]); q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(a[0], a[1] - hh * .8); q.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - hh * 1.15, b[0], b[1] - hh * .8); q.lineTo(b[0], b[1]); q.closePath(); q.fill(); }
  rug(q, C, MAM[0] - .6, MAM[0] + .6, MAM[1] - .55, MAM[1] + .55, DH + .01, '#3a3428', '#6a5a3e', 'rgba(214,190,140,.3)');
  // the lamps' chains and bowls (their flames are laid on each frame)
  for (const [lx, z] of LAMPS) {
    line(q, P(lx, YC, z), P(lx, 4.72, z), Math.max(.6, f * .016 / z), 'rgba(150,118,78,.7)');
    const [x, y] = P(lx, 4.6, z), w = f * .2 / z;
    q.fillStyle = 'rgba(176,138,84,.75)'; q.beginPath(); q.moveTo(x - w, y - w * .35); q.quadraticCurveTo(x, y + w * 1.1, x + w, y - w * .35); q.closePath(); q.fill();
    q.fillStyle = 'rgba(222,190,130,.8)'; q.fillRect(x - w * 1.05, y - w * .42, w * 2.1, Math.max(.6, w * .14));
  }
  // a little haze toward the back, grain, a vignette
  q.fillStyle = rad(q, P(-.4, 2, ZB)[0], P(-.4, 2, ZB)[1], f * .02, f * .6, [[0, 'rgba(236,206,160,.12)'], [1, 'rgba(236,206,160,0)']]); q.fillRect(0, 0, W, H);
  grainOver(q, W, H, .07);
  q.fillStyle = rad(q, C.vx, C.vy + H * .1, Math.min(W, H) * .32, Math.hypot(W, H) * .78, [[0, 'rgba(6,4,3,0)'], [1, 'rgba(6,4,3,.55)']]); q.fillRect(0, 0, W, H);
  return c;
}

// ---------- the people ----------
// a seated man (S.hisn.F.sit) with a light edge on the window side and a turban of its own colour; bow 0..1 lowers him
function seated(F, g, x, y, h, col, tc, rim, bow = 0, a = 1) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a;
  if (bow) { g.translate(x, y); g.scale(1, 1 - bow * .12); g.translate(-x, -y); }
  if (rim) F.sit(g, x - h * .02, y - h * .012, h, rim);
  F.sit(g, x, y, h, col);
  g.fillStyle = tc; g.beginPath(); g.ellipse(x, y - h * .59, h * .088, h * .048, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = Math.max(.5, h * .008); g.beginPath(); g.ellipse(x, y - h * .575, h * .08, h * .022, 0, .2, Math.PI - .2); g.stroke();
  g.restore();
}
// al-Ma'mun from behind: seated (st 0) or standing (st 1); his back to us, the cloak's folds down it, a plain wound
// turban whose tail hangs down his back, no cap. turn 0..1 turns his head to our left. h = standing height
const MSIT = [[-.37, 0], [-.36, -.08], [-.29, -.15], [-.245, -.26], [-.235, -.36], [-.22, -.42], [-.18, -.465], [-.09, -.49], [.09, -.49], [.18, -.465], [.22, -.42], [.235, -.36], [.245, -.26], [.29, -.15], [.36, -.08], [.37, 0]];
const MSTAND = [[-.22, 0], [-.215, -.28], [-.19, -.56], [-.2, -.72], [-.17, -.8], [-.09, -.84], [.09, -.84], [.17, -.8], [.2, -.72], [.19, -.56], [.215, -.28], [.22, 0]];
function mamun(F, g, x, y, h, st, turn, col, tc, rim, arm = 0) {
  const one = (Pts, top, a) => {
    if (a <= .01) return;
    const hx = -turn * .045, hy = top - .058;
    g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(h, h);
    const shape = (fill, dx, dy) => {
      g.save(); g.translate(dx, dy); g.fillStyle = fill;
      g.beginPath(); F.blob(g, Pts); g.fill();
      g.beginPath(); g.ellipse(hx * .5, top + .005, .06, .034, 0, 0, TAU); g.fill();
      g.beginPath(); g.arc(hx, hy, .068, 0, TAU); g.fill();
      if (arm > .01) { g.beginPath(); F.limb(g, [[.17, top + .08], [.24 + arm * .06, top + .02 - arm * .05], [.3 + arm * .05, top - .06 - arm * .1]], [.04, .034, .028]); g.fill(); }
      g.restore();
    };
    if (rim) shape(rim, -.016, -.01);
    shape(col, 0, 0);
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .009; g.beginPath(); // the cloak's folds
    const b0 = Pts === MSIT ? -.02 : -.02;
    g.moveTo(-.02, top + .03); g.quadraticCurveTo(-.05, (top + b0) / 2, -.08, b0); g.moveTo(.09, top + .04); g.quadraticCurveTo(.13, (top + b0) / 2, .16, b0); g.moveTo(-.13, top + .06); g.quadraticCurveTo(-.19, (top + b0) / 2, -.23, b0); g.stroke();
    g.fillStyle = tc;
    g.beginPath(); g.ellipse(hx, hy - .036, .094, .055, -turn * .1, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(hx + .004, hy - .072, .064, .035, -turn * .1, 0, TAU); g.fill();
    g.beginPath(); F.limb(g, [[hx + .03, hy - .016], [hx + .045, hy + .05], [hx + .05, hy + .14]], [.028, .024, .017]); g.fill(); // its tail down his back
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = .008;
    for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(hx, hy - .024 - k * .018, .086 - k * .006, .03, -turn * .1, .15, Math.PI - .15); g.stroke(); }
    g.restore();
  };
  one(MSIT, -.49, 1 - st); one(MSTAND, -.84, st);
}
// a man prostrate, side view, facing +x (dir -1: our left), forehead to the ground; h = standing height
const SAJ = [[-.47, 0], [-.48, -.09], [-.45, -.24], [-.4, -.34], [-.33, -.37], [-.24, -.35], [-.08, -.3], [.06, -.25], [.15, -.19], [.13, -.1], [.06, -.03], [-.02, 0]];
function sajid(F, g, x, y, h, dir, col, tc, rim, a = 1) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(h * dir, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); F.blob(g, SAJ); g.fill();
    g.beginPath(); g.arc(.235, -.075, .066, 0, TAU); g.fill();
    g.beginPath(); F.limb(g, [[.04, -.28], [.16, -.13], [.3, -.012]], [.045, .036, .028]); g.fill(); // the arm to the ground, the hand flat
    g.beginPath(); g.ellipse(-.22, -.035, .2, .045, 0, 0, TAU); g.fill(); // the folded legs under him
    g.restore();
  };
  if (rim) shape(rim, -.012, -.012);
  shape(col, 0, 0);
  g.fillStyle = tc; g.save(); g.translate(.215, -.1); g.rotate(1.05); g.beginPath(); g.ellipse(0, -.03, .088, .05, 0, 0, TAU); g.fill(); g.restore();
  g.restore();
}
// a name over a seat (words cut from the captions only): naskh with a dark halo, so it reads over the people
function name(g, txt, x, y, size, a, col, weight = '700') {
  if (a <= .01) return;
  g.save(); g.font = `${weight}${weight ? ' ' : ''}${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), tx = enFit(g, s, x);
  g.lineJoin = 'round'; g.lineWidth = size * .34; g.strokeStyle = `rgba(14,9,6,${(.85 * Math.min(1, a)).toFixed(3)})`; g.strokeText(s, tx, y);
  g.fillStyle = `rgba(${col},${Math.min(1, a).toFixed(3)})`; g.fillText(s, tx, y); g.restore();
}
// speech: soft motes along an arc from one head to another (t only moves them along; p says who speaks)
function talk(F, g, a, b, k, T, col) {
  if (k <= .01 || !a || !b) return;
  const mxp = (a.x + b.x) / 2, myp = Math.min(a.y, b.y) - Math.hypot(b.x - a.x, b.y - a.y) * .2, r = Math.max(2.6, Math.hypot(b.x - a.x, b.y - a.y) * .02);
  g.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 11; j++) {
    const u = reduced ? (j + .5) / 11 : (T * .3 + j / 11) % 1, m = 1 - u;
    F.glow(g, m * m * a.x + 2 * m * u * mxp + u * u * b.x, m * m * a.y + 2 * m * u * myp + u * u * b.y, r * 2.6, col, Math.min(1, k) * .95 * Math.sin(u * Math.PI));
  }
  g.globalCompositeOperation = 'source-over';
}

// where a man of the seven is at p: x, z, standing 0..1, walking, distance walked, alpha
function manAt(m, p, crowd) {
  if (p < m.in0) return null;
  const sx = m.x - m.g.side * .42 * crowd, k = ease.io(seg(p, m.in0, m.in1));
  let x = mix(ENTRY[0], sx, k), z = mix(ENTRY[1], m.z, k), stand = 1 - seg(p, m.in1, m.in1 + .006), walk = k > 0 && k < 1, dist = k * Math.hypot(sx - ENTRY[0], m.z - ENTRY[1]);
  if (p > m.out0 - .006) {
    const o = ease.io(seg(p, m.out0, m.out1));
    stand = Math.max(stand, seg(p, m.out0 - .006, m.out0)); x = mix(sx, ENTRY[0], o); z = mix(m.z, ENTRY[1], o); walk = o > 0 && o < 1; dist = o * Math.hypot(sx - ENTRY[0], m.z - ENTRY[1]);
  }
  return { x, z, stand, walk, dist };
}
// how lit each of the seven is at p (0..1), and the word under its name (with its strength)
function lights(p) {
  const L = GROUPS.map(() => 0), word = GROUPS.map(() => null);
  GROUPS.forEach((G, k) => { const s = G.k === 6 ? .162 : .004 + k * .0185 + .036; L[k] = .45 * bell(p, s, s + .04); });
  for (const [a, b, gs, w] of BEATS) { const v = bell(p, a - .006, b + .012); for (const k of gs) { L[k] = Math.max(L[k], v); if (v > .02 && (!word[k] || word[k][1] < v)) word[k] = [w, v]; } }
  const all = .7 * bell(p, .366, .402); for (let k = 0; k < 7; k++) L[k] = Math.max(L[k], all);
  L[0] = Math.max(L[0], plat(p, .558, .652) * (1 - .5 * seg(p, .635, .652)));
  L[1] = Math.max(L[1], plat(p, .684, .71) * (1 - .7 * seg(p, .706, .714)));
  L[3] = Math.max(L[3], plat(p, .72, .749) * (1 - .7 * seg(p, .744, .752)));
  return { L, word };
}

S.munazara = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.hisn && S.hisn.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the hall keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.C = cam(W, H); st.set = paintSet(W, H, d, st.C); }
    const C = st.C, { P, f } = C, D = dayAt(p), lum = D.lum;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0d0a08'; g.fillRect(0, 0, W, Hc);
    // a slow push in toward the dais through the day
    const Z = 1 + .07 * ease.io(seg(p, -.05, .86)), fx = mix(C.vx, P(-.4, 0, 12)[0], .5), fy = C.vy + H * .12;
    g.setTransform(d * Z, 0, 0, d * Z, d * fx * (1 - Z), d * (oy + fy * (1 - Z)));
    g.drawImage(st.set, 0, 0, W, H);
    // the hour: a tint over the hall
    g.globalCompositeOperation = 'multiply'; g.fillStyle = css(D.tint); g.fillRect(-W, -H, W * 3, H * 3); g.globalCompositeOperation = 'source-over';
    // the windows' glass by the hour, and the sun through them all day, steep and pale in the morning, long and red at
    // the end of the afternoon (the west wall; art)
    const late = smooth(seg(p, .72, .9)), night = smooth(seg(p, .88, .94)), sun = (.55 + .45 * smooth(seg(p, .36, .5))) * (1 - smooth(seg(p, .87, .91)));
    const glass = mx3(mx3([214, 228, 244], [255, 238, 200], smooth(seg(p, .2, .55))), [255, 150, 90], late);
    g.globalCompositeOperation = 'lighter';
    for (const zc of WIN) { g.beginPath(); poly(g, winPts(P, zc)); g.fillStyle = css(glass, .55 * (1 - night)); g.fill(); }
    if (sun > .01) {
      const day = ease.io(seg(p, -.05, .9)), k = mix(2.5, .76, day), m = mix(.55, -.3, day), col = mx3(mx3([226, 236, 255], [255, 238, 200], smooth(seg(p, .2, .5))), [255, 140, 80], late);
      const hit = (y, z) => { let tt = y / k; const lv = z + m * tt > DZ ? DH : 0; tt = (y - lv) / k; return [XL + tt, lv, z + m * tt]; };
      for (const zc of WIN) {
        const z0 = zc - .6, z1 = zc + .6, Wn = [[3.8, z0], [3.8, z1], [6.2, z1], [6.2, z0]], Fl = Wn.map(([y, z]) => hit(y, z));
        const hp = hull([...Wn.map(([y, z]) => P(XL, y, z)), ...Fl.map((h) => P(...h))]);
        const a = P(XL, 5, zc), b = P(...hit(5, zc));
        g.beginPath(); poly(g, hp); g.fillStyle = lin(g, a[0], a[1], b[0], b[1], [[0, css(col, .2 * sun)], [.6, css(col, .09 * sun)], [1, css(col, .05 * sun)]]); g.fill();
        // the patch on the floor, in panes (the lattice's shadow)
        const q = (u, v) => { const A = Fl[0], B = Fl[1], Cc = Fl[2], Dd = Fl[3]; return P(mix(mix(A[0], B[0], u), mix(Dd[0], Cc[0], u), v), mix(mix(A[1], B[1], u), mix(Dd[1], Cc[1], u), v), mix(mix(A[2], B[2], u), mix(Dd[2], Cc[2], u), v)); };
        g.fillStyle = css(col, .34 * sun);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const u0 = i / 4 + .03, u1 = (i + 1) / 4 - .03, v0 = j / 8 + .02, v1 = (j + 1) / 8 - .02; g.beginPath(); poly(g, [q(u0, v0), q(u1, v0), q(u1, v1), q(u0, v1)]); g.fill(); }
        // dust in the beam
        for (let i = 0; i < 14; i++) {
          const ph = zc * 7.3 + i * 2.39, u = (i / 14 + (reduced ? 0 : T * .012)) % 1, y = mix(5, 0, u) + .35 * Math.sin(T * .4 + ph), zz = zc + Math.sin(ph * 3.1) * .5 + m * (5 - y) / k + .2 * Math.sin(T * .3 + ph);
          const [x2, y2] = P(XL + (5 - y) / k, y, zz);
          F.glow(g, x2, y2, Math.max(1.5, f * .05 / zz), '255,236,200', (.35 + .25 * Math.sin(T * .9 + ph)) * sun);
        }
      }
    }
    // the lamps: lit as evening comes
    const lamp = smooth(seg(p, .885, .925));
    for (const [lx, z] of LAMPS) {
      const fl = reduced ? 1 : .86 + .09 * Math.sin(T * 7.1 + z) + .05 * Math.sin(T * 16.3 + z * 2), [x, y] = P(lx, 4.66, z);
      F.glow(g, x, y, f * 1.5 / z, '255,170,90', .5 * fl * lamp); F.glow(g, x, y, f * .3 / z, '255,226,170', .85 * fl * lamp);
      pool(g, C, lx, z, 2.6, '255,160,80', .16 * lamp);
    }
    g.globalCompositeOperation = 'source-over';

    // ----- the people -----
    const crowd = ease.io(seg(p, .792, .81)) * (1 - seg(p, .95, .958)), { L, word } = lights(p);
    const amb = mix(.32, .78, lum), shade = (c) => css(mx3(c, [10, 8, 12], (1 - lum) * .72));
    const rimDay = `rgba(255,232,196,${(.3 * lum * (1 - night)).toFixed(3)})`, rimLamp = `rgba(255,178,104,${(.42 * night).toFixed(3)})`;
    const rimOf = (lit) => (lit > .02 ? `rgba(255,214,150,${(.3 + .5 * lit).toFixed(3)})` : night > .5 ? rimLamp : rimDay);
    const items = [], heads = {};
    // pools of light under the lit seats (behind everyone)
    g.globalCompositeOperation = 'lighter';
    GROUPS.forEach((G, k) => {
      if (L[k] <= .01) return;
      pool(g, C, G.x + G.side * .45, G.z + .1, 1.7 + G.n * .3, '255,206,140', .66 * L[k]);
      const [hx, hy] = P(G.x + G.side * .45, 1.1, G.z + .1); F.glow(g, hx, hy, f * 2.6 / G.z, '255,200,130', .5 * L[k]);
    });
    g.globalCompositeOperation = 'source-over';
    // the seven
    MEN.forEach((m) => {
      if (m.imran && p > .772) return; // 'Imran is drawn on his own once he rises
      const s = manAt(m, p, crowd); if (!s) return;
      const lit = L[m.g.k];
      items.push({ z: s.z, draw: () => {
        const [x, y] = P(s.x, 0, s.z), h = f * m.h / s.z, col = css(mx3(mx3(m.col, [10, 8, 12], (1 - lum) * .72), [176, 128, 78], .38 * lit)), rim = rimOf(lit), cut = m.j === 0 ? (m.g.k === 0 ? bell(p, .632, .66) : m.g.k === 1 ? seg(p, .708, .716) * (1 - seg(p, .74, .76)) : m.g.k === 3 ? seg(p, .746, .754) * (1 - seg(p, .78, .8)) : 0) : 0;
        const bow = Math.max(cut, .3 * crowd * (m.j === 0 ? 1 : .5));
        if (s.stand < 1) seated(F, g, x, y, h, col, css(mx3(m.tc, [20, 16, 18], (1 - lum) * .6)), rim, bow, 1 - s.stand);
        if (s.stand > 0) { g.save(); g.globalAlpha *= s.stand; F.manM(g, x, y, h, (s.x > ENTRY[0] ? 1 : -1) * (p > m.out0 ? -1 : 1), { pose: s.walk && !reduced ? 1 : 0, ph: s.dist * 4.2 + m.ph, rx: -.024, ry: -.012, tc: css(m.tc) }, col, rim); g.restore(); }
        if (m.j === 0) heads[m.g.k] = { x, y: y - h * .56 };
      } });
    });
    // Banu Hashim: seated from the start; they rise when he comes in and sit when bidden
    const hsUp = seg(p, .41, .425) * (1 - seg(p, .485, .5));
    HASH.forEach((m, i) => {
      const o = p > m.out0 - .006 ? ease.io(seg(p, m.out0, m.out1)) : 0, x0 = mix(m.x, ENTRY[0], o), z0 = mix(m.z, ENTRY[1], o);
      const up = Math.max(hsUp, seg(p, m.out0 - .006, m.out0));
      items.push({ z: z0, draw: () => {
        const [x, y] = P(x0, DH * c01((z0 - DZ + .3) / .6), z0), h = f * m.h / z0, col = shade(m.col);
        if (up < 1) seated(F, g, x, y, h, col, css(mx3(m.tc, [20, 16, 18], (1 - lum) * .6)), rimOf(0), 0, 1 - up);
        if (up > 0) { g.save(); g.globalAlpha *= up; F.manM(g, x, y, h, -1, { pose: o > 0 && o < 1 && !reduced ? 1 : 0, ph: o * 30 + m.ph, rx: -.024, ry: -.012, tc: css(m.tc) }, col, rimOf(0)); g.restore(); }
        if (i === 0) heads.hash = { x, y: y - h * (up > .5 ? .95 : .56), h };
      } });
    });
    // 'Imran, once he rises: to the middle, facing the dais; then he turns to the qibla (our left) and prostrates
    const im = MEN.find((mm) => mm.imran);
    if (p > .772) {
      const k = ease.io(seg(p, .778, .8)), out = ease.io(seg(p, .962, .995)), sx = im.x, z0 = im.z;
      let x = mix(sx, IMR[0], k), z = mix(z0, IMR[1], k);
      if (out > 0) { x = mix(IMR[0], ENTRY[0], out); z = mix(IMR[1], ENTRY[1], out); }
      const rise = seg(p, .772, .778), turn = p > .866 ? -1 : 1, bowK = seg(p, .866, .874), down = seg(p, .872, .881) * (1 - seg(p, .955, .962));
      items.push({ z, draw: () => {
        const [px, py] = P(x, 0, z), h = f * im.h / z, col = shade(im.col), tc = css(im.tc), lit = c01(seg(p, .772, .79) + .2) * (1 - seg(p, .93, .95)), rim = rimOf(.25 + .5 * lit);
        if (lit > .01) { g.globalCompositeOperation = 'lighter'; pool(g, C, x, z, 1.5, '255,214,150', .26 * lit); g.globalCompositeOperation = 'source-over'; }
        if (rise < 1) seated(F, g, px, py, h, col, tc, rim, 0, 1 - rise);
        if (rise > 0 && down < 1) { g.save(); g.globalAlpha *= rise * (1 - down); F.manM(g, px, py, h, out > 0 ? -1 : turn, { pose: ((k > 0 && k < 1) || (out > 0 && out < 1)) && !reduced ? 1 : 0, ph: (k + out) * 18, bow: .75 * bowK * (1 - down) * (1 - seg(p, .955, .962)), rx: -.024, ry: -.012, tc }, col, rim); g.restore(); }
        if (down > 0) sajid(F, g, px, py, h, -1, col, tc, rim, down);
        heads.imran = { x: px, y: py - h * (down > .5 ? .1 : .92) };
      } });
    }
    // al-Ma'mun: seated from behind; he rises when al-Rida comes in, sits with him, turns to the Jathaliq; at evening
    // he rises and goes in
    const mUp = Math.max(seg(p, .41, .425) * (1 - seg(p, .455, .465)), seg(p, .925, .94));
    const mGo = ease.io(seg(p, .945, .985)), mx0 = mix(MAM[0], DOOR[0] + .25, mGo), mz0 = mix(MAM[1], DOOR[1], mGo), mA = 1 - seg(p, .978, .992);
    const turn = p < .5 ? .5 : p < .552 ? mix(.5, .8, seg(p, .5, .51)) : mix(mix(.8, 1.15, seg(p, .552, .562)), .55, seg(p, .66, .675));
    items.push({ z: mz0, draw: () => {
      if (mA <= 0) return;
      const [x, y] = P(mx0, DH, mz0), h = f * 1.8 / mz0;
      g.save(); g.globalAlpha *= mA;
      mamun(F, g, x, y, h, mUp, mGo > 0 ? 0 : turn, shade([40, 44, 40]), css(mx3([206, 198, 180], [20, 16, 18], (1 - lum) * .6)), night > .5 ? rimLamp : `rgba(255,226,180,${(.35 * lum).toFixed(3)})`, bell(p, .474, .5));
      g.restore();
      heads.mamun = { x: x - h * turn * .045, y: y - h * (mUp > .5 ? .9 : .55) };
    } });
    // al-Rida: in by the back door, to his place; seated with al-Ma'mun through the day; at evening up and in again
    const wIn = ease.io(seg(p, .405, .44)), sitK = seg(p, .445, .455), upK = seg(p, .925, .94), wOut = ease.io(seg(p, .945, .985));
    if (p > .405 && p < .992) {
      const len = Math.hypot(RIDA[0] - DOOR[0], RIDA[1] - DOOR[1]);
      const rx = wOut > 0 ? mix(RIDA[0], DOOR[0], wOut) : mix(DOOR[0], RIDA[0], wIn), rz = wOut > 0 ? mix(RIDA[1], DOOR[1], wOut) : mix(DOOR[1], RIDA[1], wIn);
      const alpha = Math.min(seg(p, .405, .414), 1 - seg(p, .978, .992)), walking = ((wIn > 0 && wIn < 1) || (wOut > 0 && wOut < 1)) && !reduced;
      items.push({ z: rz, draw: () => {
        if (!window.Holy) return;
        const [x, y] = P(rx, DH, rz), h = f * 1.78 / rz, ss = Math.max(sitK * (1 - upK), 0);
        const speaking = bell(p, .5, .535) + bell(p, .595, .625) + bell(p, .684, .7) + bell(p, .722, .74) + bell(p, .757, .777) + bell(p, .815, .83) + bell(p, .845, .866);
        if (ss < 1) Holy.draw(g, { who: 'rida', pose: walking ? 'walk' : 'stand', x, y, h, t: T, phase: ((wIn + wOut) * len / 1.35) % 1, amb, alpha: alpha * (1 - ss) });
        if (ss > 0) Holy.draw(g, { who: 'rida', pose: 'sit', x, y, h, t: T, amb, alpha: alpha * ss, arms: speaking > .3 && !reduced ? [[.2, -.36]] : undefined });
        heads.rida = Holy.head({ who: 'rida', pose: ss > .5 ? 'sit' : 'stand', x, y, h });
        heads.ridaH = h;
      } });
    }
    items.sort((a, b) => b.z - a.z).forEach((it) => it.draw());

    // ----- the names over the seats, and the words of his saying under them -----
    const wide = C.wide;
    GROUPS.forEach((G, k) => {
      const first = MEN.find((m) => m.g === G && m.j === 0), sat = seg(p, first.in1, first.in1 + .012) * (1 - seg(p, first.out0 - .006, first.out0));
      if (sat <= 0 && !reduced) return;
      const gx = G.x + G.side * (.4 - .42 * crowd), [lx, ly] = P(gx, 1.34, G.z + .2), size = Math.max(wide ? 12.5 : 10.5, Math.min(wide ? 17 : 12.5, f * .2 / G.z));
      const base = wide ? .62 : .55, a = (reduced ? 1 : sat) * (base + (1 - base) * Math.min(1, L[k] * 1.4)) * (1 - .35 * night);
      name(g, G.name, lx, ly, size * (1 + .15 * Math.min(1, L[k])), a, L[k] > .3 ? '255,226,160' : '236,214,170');
      const w = word[k];
      if (w && !reduced) name(g, w[0], lx, ly - size * 1.15, size * .95, w[1], '255,206,130', '');
    });
    if (heads.hash) name(g, 'محمّد بن جعفر', heads.hash.x, heads.hash.y - heads.hash.h * .14, wide ? 13 : 10.5, bell(p, .405, .54) * .95, '236,214,170');

    // ----- the lines of speech -----
    const gold = '255,214,150', pale = '214,226,240';
    if (heads.mamun && heads.rida) { talk(F, g, heads.mamun, heads.rida, bell(p, .5, .518) + bell(p, .518, .535) * .0, T, pale); talk(F, g, heads.rida, heads.mamun, bell(p, .516, .535), T + .4, gold); }
    const pair = (who, a0, a1, b0, b1, c0 = 0, c1 = 0) => { if (!heads[who] || !heads.rida) return; talk(F, g, heads[who], heads.rida, bell(p, a0, a1) + (c1 ? bell(p, c0, c1) : 0), T, pale); talk(F, g, heads.rida, heads[who], bell(p, b0, b1), T + .4, gold); };
    pair(0, .565, .597, .595, .627, .627, .65);
    pair(1, .698, .712, .684, .7);
    pair(3, .735, .75, .722, .738);
    pair('imran', .8, .817, .815, .832, .83, .847);
    if (heads.imran && heads.rida) talk(F, g, heads.rida, heads.imran, bell(p, .845, .866), T + .4, gold);
    // «يا قوم…»: his voice goes out over the whole hall
    const call = bell(p, .757, .777);
    if (heads.rida && call > .01) {
      const R0 = f * 6 / RIDA[1];
      g.lineWidth = Math.max(1.4, R0 * .009); g.setLineDash([R0 * .03, R0 * .02]);
      for (let j = 0; j < 4; j++) {
        const fr = reduced ? (j + 1) / 4.6 : (T * .28 + j / 4) % 1, rr = heads.rida.r * 2 + fr * R0;
        g.strokeStyle = `rgba(255,226,170,${((1 - fr) * .75 * call * Math.min(1, fr * 8)).toFixed(3)})`;
        g.save(); g.translate(heads.rida.x, heads.rida.y); g.scale(1, .55); g.beginPath(); g.arc(0, 0, rr, .05, Math.PI - .05); g.stroke(); g.restore();
      }
      g.setLineDash([]);
    }
    // his words at his house: the lights of the seven run to his empty place
    const run = seg(p, .37, .4);
    if (run > 0 && run < 1 && !reduced) {
      const [tx, ty] = P(RIDA[0], DH + .9, RIDA[1]);
      g.globalCompositeOperation = 'lighter';
      GROUPS.forEach((G, k) => {
        const [sx, sy] = P(G.x + G.side * .4, 1.2, G.z), e = ease.io(run);
        for (let j = 0; j < 3; j++) { const u = c01(e - j * .08); F.glow(g, mix(sx, tx, u), mix(sy, ty, u) - Math.sin(u * Math.PI) * f * .08, f * .06 / G.z + 3, '255,214,150', .55 * Math.sin(u * Math.PI)); }
      });
      F.glow(g, tx, ty, f * .5 / RIDA[1], '255,214,150', .35 * bell(p, .375, .41));
      g.globalCompositeOperation = 'source-over';
    }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};
})();
