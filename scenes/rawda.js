(() => {
// وداع القبر ('Uyun 2:234, Muhawwal al-Sijistani: the chain is Imami down to Muhawwal, who has no entry in al-Najashi or
// al-Kashshi; 2:235, al-Hasan b. 'Ali al-Washsha', clean chain). When the post came to take him to Khurasan he went into
// the mosque to bid the Prophet farewell; he bade it farewell again and again, each time coming back to the grave, his
// voice rising in weeping; Muhawwal came up, greeted and congratulated him, and he said «ذرني …». And he told al-Washsha'
// that when they meant to take him out of Medina he gathered his household, bade them weep for him that he might hear,
// gave out twelve thousand dinars among them, and said he would never come back to them.
// al-Rida only by Holy.draw (who 'rida'); Muhawwal a faceless man (S.hisn.F.manM); the household veiled women and small
// veiled children, seated, no disc and no turbaned boy (the report names no one). al-Washsha' is not there: he was told.
// Each act is a pinhole camera in metres (x across, y up, z away), its set painted once per size into an offscreen canvas;
// a frame draws only the lamps, the dust, the people, the rings of voice, the purses and the cut.
//   A  the mosque at dusk, looking down the arcade to a door at its far end; the court and the sky through the arches on
//      the left; the walled chamber near on the right, a cloth over its face
//   -.05–.05 he stands at the chamber, a hand on the cloth and a sleeve to his face; rings of his voice
//   .05–.35  three times (.1 each) he walks away down the arcade, each time further, halts, and comes back to it
//   .35–.445 at the chamber, the voice at its loudest; .4–.445 Muhawwal comes up from his column
//   .445–.49 Muhawwal greets him (a bow, a hand raised); the voice falls   .515–.575 he walks down the arcade and out
//   .572–.628 a dip to dark
//   B  his household by night, one lamp on a stand, the door onto the court on the left
//   .6–.63 the room comes up   .63–.735 they weep (heads shake; rings go from each of them to him)
//   .738–.82 the purses go from his hand to each, one by one   .845–.86 he rises   .86–.95 he walks to the door
//   .95–   he stands in the doorway; they stay by the lamp
// Invented: the hours (dusk; night), the arcades, columns, arches, beams, pebbles and lamps, the door at the arcade's end,
// the court and its far arcade, the cloth's colour and folds, his hand on it and his sleeve to his face, three goings and
// comings (the report says only «مراراً»), the rings of voice, Muhawwal's column and raised hand, that he goes out by the
// door; the house, the rug, the lamp, the door, seven of the household and their places, the purses, his rising and the
// doorway, and that the farewell at the grave comes first. No dome on the chamber (it came centuries later), nothing in
// it, no writing anywhere, no words on the canvas.
const R = rng(234);
const PEB = Array.from({ length: 1500 }, () => [R(), R(), R()]);
const MOTES = Array.from({ length: 56 }, () => ({ x: -2.8 + R() * 5.2, y: .3 + R() * 4.4, z: 5 + R() * 27, sp: .1 + R() * .2, ph: R() * TAU, r: .6 + R() * .9 }));
const LAMPS = [6, 10, 14, 18, 22, 26, 30].map((z, i) => [i % 2 ? .62 : -.62, z]); // two staggered rows down the arcade
const HALL = [[5.4, 15], [8.6, 21], [5.8, 26], [10.4, 29], [12.6, 17]]; // lamps in the dark hall beyond the right arcade
// A: the arcade, the chamber, his marks
const XL = -3.5, XR = 3.5, YC = 5.5, ZN = 2.2, ZF = 33, CX = 2.2, CZ0 = 4.5, CZ1 = 12, CH = 3.45;
const G = [1.6, 6.8], DOOR = [.05, 33.4], MUH0 = [-1.75, 10.6], MUH1 = [.1, 7.75], MUH2 = [-.8, 8.5];
const CYC = [[.05, 12.5], [.15, 19], [.25, 26]], LV = [.5, .66, .82, 1];
// B: the room, the household (x, z, kind: w a woman, c a child), the lamp, his place, the door
const BXL = -4.2, BXR = 4.2, BYC = 3.5, BZN = 2.4, BZB = 9.6, LAMP = [-.45, 6.3], HIM = [1.6, 6.1], BDOOR = [-2.45, 9.4];
const HOUSE = [[-1.9, 4.9, 'w'], [-.8, 4.4, 'c'], [-2.5, 6.9, 'w'], [-1.25, 7.6, 'w'], [-.05, 8.05, 'c'], [.8, 7.7, 'w'], [.55, 4.75, 'c']]
  .map(([x, z, k], i) => ({ x, z, k, hh: k === 'w' ? 1.6 : 1.12, ph: i * 1.9 + .4, col: [[44, 30, 42], [52, 36, 26], [26, 34, 40], [48, 28, 26], [40, 36, 30], [30, 26, 36], [56, 40, 28]][i] }));
const PURSE = HOUSE.map((m, i) => i).sort((a, b) => Math.hypot(HOUSE[a].x - HIM[0], HOUSE[a].z - HIM[1]) - Math.hypot(HOUSE[b].x - HIM[0], HOUSE[b].z - HIM[1]));
const STARS = Array.from({ length: 26 }, () => [R(), R(), .5 + R() * .8, .3 + R() * .5]);

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, col) => { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };

// the camera of each act; phones squeeze the room of B across (xs) so the household stays in the frame
function cam(W, H, b) {
  const wide = W > 640, f = (wide ? Math.min(W * .56, H * .95) : Math.min(W * 1.15, H * .55)) * (b && wide ? 1.12 : 1);
  const vx = wide ? W * .33 : W * (b ? .5 : .4), vy = b ? (wide ? H * .43 : H * .62) : (wide ? H * .47 : H * .64), ey = b ? 1.5 : 1.6, xs = wide || !b ? 1 : .8;
  return { wide, f, vx, vy, ey, xs, P: (x, y, z) => [vx + f * x * xs / z, vy - f * (y - ey) / z] };
}
// an arched opening in the plane x = X0 between z0 and z1, springing at ys; points nearer than zmin are held at zmin
function archX(P, X0, z0, z1, ys, zmin) {
  const r = (z1 - z0) / 2, zm = (z0 + z1) / 2, pts = [P(X0, 0, Math.max(zmin, z0)), P(X0, ys, Math.max(zmin, z0))];
  for (let i = 1; i < 18; i++) { const a = Math.PI - i / 18 * Math.PI; pts.push(P(X0, ys + Math.sin(a) * r, Math.max(zmin, zm + Math.cos(a) * r))); }
  pts.push(P(X0, ys, z1), P(X0, 0, z1));
  return pts;
}
// the same in the plane z = Z0, between x0 and x1
function archZ(P, Z0, x0, x1, ys) {
  const r = (x1 - x0) / 2, xm = (x0 + x1) / 2, pts = [P(x0, 0, Z0), P(x0, ys, Z0)];
  for (let i = 1; i < 18; i++) { const a = Math.PI - i / 18 * Math.PI; pts.push(P(xm + Math.cos(a) * r, ys + Math.sin(a) * r, Z0)); }
  pts.push(P(x1, ys, Z0), P(x1, 0, Z0));
  return pts;
}
// a pool of light on the floor (y = 0) around (x, z), flattened by the perspective
function pool(q, C, x, z, r, col, a) {
  const [cx, cy] = C.P(x, 0, z), rx = C.f * r * C.xs / z, ry = Math.max(1, (C.P(x, 0, z - r * .8)[1] - C.P(x, 0, z + r * .8)[1]) / 2);
  q.save(); q.translate(cx, cy); q.scale(1, ry / rx);
  q.fillStyle = rad(q, 0, 0, 0, rx, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); q.fillRect(-rx, -rx, rx * 2, rx * 2);
  q.restore();
}
// a column (round shaft, capital, base) standing on the floor at (x, z); lit from the side lx (-1 left, 1 right)
function column(q, C, x, z, top, lit, sky) {
  const { P, f } = C, w = f * .27 / z, [cx, y0] = P(x, 0, z), y1 = P(x, top, z)[1];
  q.fillStyle = lin(q, cx - w, 0, cx + w, 0, [[0, sky], [.35, '#3a2b20'], [.8, lit], [1, '#5e4532']]);
  q.fillRect(cx - w, y1, w * 2, y0 - y1);
  q.fillStyle = '#8c7152'; q.fillRect(cx - w * 1.45, y1 - f * .3 / z, w * 2.9, f * .3 / z);           // the capital
  q.fillStyle = 'rgba(0,0,0,.35)'; q.fillRect(cx - w * 1.45, y1 - f * .02 / z, w * 2.9, f * .05 / z);
  q.fillStyle = '#6a543e'; q.fillRect(cx - w * 1.3, y0 - f * .22 / z, w * 2.6, f * .22 / z);           // the base
}
function grainOver(q, W, H, a) {
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = a; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore();
}

// ---------- A: the mosque at dusk ----------
function paintA(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(2340), { P, f, vx, vy } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  // the sky over the court, and the last of the sun low on the left
  q.fillStyle = lin(q, 0, 0, 0, vy + f * .04, [[0, '#120f1c'], [.4, '#2e2236'], [.74, '#83472f'], [1, '#e29d5c']]); q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'lighter';
  q.fillStyle = rad(q, vx * .2, vy, 0, f * .9, [[0, 'rgba(255,168,92,.42)'], [1, 'rgba(255,168,92,0)']]); q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'source-over';
  // the court: sand and pebbles running to the far arcades
  fillPoly(q, [P(XL, 0, ZN), P(XL, 0, 400), P(-60, 0, 400), P(-60, 0, ZN)], lin(q, 0, vy, 0, H, [[0, '#c08451'], [.12, '#8a5838'], [.5, '#4e3221'], [1, '#2a1b12']]));
  // the arcades across the court (the side one at x -30, the end one at z 100), arches dark, a few lamps in them
  const sideW = [P(-30, 0, 34), P(-30, 6.2, 34), P(-30, 6.2, 100), P(-30, 0, 100)], endW = [P(-30, 0, 100), P(-30, 6.2, 100), P(XL, 6.2, 100), P(XL, 0, 100)];
  q.beginPath(); poly(q, sideW); for (let z = 36; z < 98; z += 4) poly(q, archX(P, -30, z + .5, z + 3.5, 2.5, 34)); q.fillStyle = '#7b4c31'; q.fill('evenodd');
  q.beginPath(); poly(q, endW); for (let x = -29; x < XL - 3; x += 4) poly(q, archZ(P, 100, x + .5, x + 3.5, 2.5)); q.fillStyle = '#6e432c'; q.fill('evenodd');
  q.globalCompositeOperation = 'lighter';
  for (let z = 38; z < 98; z += 8) { const [x, y] = P(-30.3, 2.2, z); q.fillStyle = rad(q, x, y, 0, f * .5 / z, [[0, 'rgba(255,190,110,.5)'], [1, 'rgba(255,190,110,0)']]); q.fillRect(x - f / z, y - f / z, 2 * f / z, 2 * f / z); }
  q.globalCompositeOperation = 'source-over';
  // haze along the horizon
  q.fillStyle = lin(q, 0, vy - f * .2, 0, vy + f * .12, [[0, 'rgba(226,150,92,0)'], [.62, 'rgba(226,150,92,.34)'], [1, 'rgba(226,150,92,0)']]); q.fillRect(0, 0, W, H);
  // the dark hall beyond the right arcade: its floor, rows of columns, a few far lamps
  q.fillStyle = '#0e0a08'; q.fillRect(vx, 0, W - vx, H);
  fillPoly(q, [P(XR, 0, ZN), P(30, 0, ZN), P(30, 0, ZF), P(XR, 0, ZF)], lin(q, 0, vy, 0, H, [[0, '#2a1d14'], [1, '#120c08']]));
  for (const x of [7, 10.5, 14]) for (let z = 36; z > 9; z -= 4) column(q, C, x, z, 3.2, '#3a2a1d', '#120d0a');
  q.globalCompositeOperation = 'lighter';
  for (const [x, z] of HALL) { const [px, py] = P(x, 3.9, z); q.fillStyle = rad(q, px, py, 0, f * 1.4 / z, [[0, 'rgba(255,170,90,.32)'], [1, 'rgba(255,170,90,0)']]); q.fillRect(px - 2 * f / z, py - 2 * f / z, 4 * f / z, 4 * f / z); pool(q, C, x, z, 2, '255,160,80', .12); }
  q.globalCompositeOperation = 'source-over';
  // the ceiling of the arcade: boards and cross-beams
  fillPoly(q, [P(XL, YC, ZN), P(XR, YC, ZN), P(XR, YC, ZF), P(XL, YC, ZF)], lin(q, 0, 0, 0, P(0, YC, ZF)[1], [[0, '#140d09'], [1, '#2e2016']]));
  for (let z = ZN + .4; z < ZF; z += 1.1) { line(q, P(XL, YC, z), P(XR, YC, z), Math.max(1, f * .16 / z), '#3a2819'); line(q, P(XL, YC - .08, z + .05), P(XR, YC - .08, z + .05), Math.max(.5, f * .02 / z), 'rgba(214,150,90,.16)'); }
  // the far end: its wall and a door onto the dusk, the light coming in along the floor
  fillPoly(q, [P(XL, 0, ZF), P(XL, YC, ZF), P(XR, YC, ZF), P(XR, 0, ZF)], '#5b4330');
  const door = archZ(P, ZF, -.95, .95, 2.4);
  fillPoly(q, door, lin(q, 0, P(0, 3.35, ZF)[1], 0, P(0, 0, ZF)[1], [[0, '#ffe2a8'], [.5, '#f4b06c'], [1, '#c87a48']]));
  // the arcade's floor: beaten earth and pebbles, the door's light, a pool under each lamp
  const fy = P(0, 0, ZF)[1];
  fillPoly(q, [P(XL, 0, ZN), P(XR, 0, ZN), P(XR, 0, ZF), P(XL, 0, ZF)], lin(q, 0, fy, 0, H, [[0, '#6a4a31'], [.3, '#3e2c1f'], [1, '#160f0a']]));
  const floorA = [P(XL, 0, ZN), P(XR, 0, ZN), P(XR, 0, ZF), P(XL, 0, ZF)];
  q.save(); q.beginPath(); poly(q, floorA); q.clip();
  for (let i = 0; i < 60; i++) { // the beaten earth, mottled, flattened by the distance
    const z = 1 / (1 / ZN + r() * (1 / ZF - 1 / ZN)), [x, y] = P(XL + r() * (XR - XL), 0, z), rr = f * (.5 + r()) / z, a = .05 + r() * .07;
    q.save(); q.translate(x, y); q.scale(1, .35); q.fillStyle = rad(q, 0, 0, 0, rr, [[0, r() > .5 ? `rgba(240,200,150,${a})` : `rgba(10,6,4,${a * 1.6})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(-rr, -rr, rr * 2, rr * 2); q.restore();
  }
  for (const [u, v, s] of PEB) {
    const z = 1 / (1 / ZN + v * (1 / ZF - 1 / ZN)), [x, y] = P(XL + u * (XR - XL), 0, z), sz = Math.max(.6, f * .018 / z);
    q.fillStyle = s > .55 ? `rgba(232,200,158,${(.05 + s * .08).toFixed(3)})` : `rgba(0,0,0,${(.1 + s * .14).toFixed(3)})`;
    q.beginPath(); q.ellipse(x, y, sz, sz * .5, 0, 0, TAU); q.fill();
  }
  q.restore();
  q.globalCompositeOperation = 'lighter';
  fillPoly(q, [P(-.95, 0, ZF), P(.95, 0, ZF), P(2.6, 0, 9), P(-2.6, 0, 9)], lin(q, 0, fy, 0, P(0, 0, 9)[1], [[0, 'rgba(255,196,130,.34)'], [1, 'rgba(255,196,130,0)']]));
  for (const [x, z] of LAMPS) pool(q, C, x, z, 2.6, '255,168,92', .2);
  q.fillStyle = rad(q, P(0, 1.4, ZF)[0], P(0, 1.4, ZF)[1], 0, f * .22, [[0, 'rgba(255,200,130,.55)'], [1, 'rgba(255,200,130,0)']]); q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'source-over';
  // the arcades on either hand: a wall with arched bays, the columns between them; light from the court on the left
  const bays = (X0) => { const out = []; for (let z = 0; z < 32; z += 4) out.push(archX(P, X0, z + .3, z + 3.7, 3.1, ZN)); return out; };
  const wallX = (X0, col) => {
    q.beginPath(); poly(q, [P(X0, 0, ZN), P(X0, YC, ZN), P(X0, YC, ZF), P(X0, 0, ZF)]); bays(X0).forEach((b) => poly(q, b)); q.fillStyle = col; q.fill('evenodd');
    for (let z = 0; z < 32; z += 4) { // the soffit of each arch, catching the lamps
      const pts = archX(P, X0 + Math.sign(X0) * -.05, z + .3, z + 3.7, 3.1, ZN).slice(1, -1), zm = Math.max(ZN + .4, z + 2);
      q.strokeStyle = `rgba(222,170,110,${X0 < 0 ? .42 : .3})`; q.lineWidth = Math.max(1, f * .1 / zm); q.beginPath(); q.moveTo(pts[0][0], pts[0][1]); pts.forEach((pt) => q.lineTo(pt[0], pt[1])); q.stroke();
    }
  };
  wallX(XL, lin(q, 0, 0, P(XL, 0, ZF)[0], 0, [[0, '#4a3727'], [1, '#7a5c40']]));
  for (let z = 32; z >= 4; z -= 4) column(q, C, XL, z, 3.1, '#b48a5e', '#6b4a33');
  wallX(XR, lin(q, W, 0, P(XR, 0, ZF)[0], 0, [[0, '#3e2e21'], [1, '#6a4f38']]));
  for (let z = 32; z >= 12; z -= 4) column(q, C, XR, z, 3.1, '#2e2219', '#9c7652');
  // the chamber: its face toward the arcade, a plinth, the cloth hung from under the cornice; its near end turned away
  fillPoly(q, [P(CX, 0, CZ0), P(CX, CH, CZ0), P(CX, CH, CZ1), P(CX, 0, CZ1)], lin(q, P(CX, 0, CZ0)[0], 0, P(CX, 0, CZ1)[0], 0, [[0, '#8e765b'], [1, '#5a4837']]));
  fillPoly(q, [P(CX, 0, CZ0), P(CX, CH, CZ0), P(3.3, CH, CZ0), P(3.3, 0, CZ0)], '#2b2119');
  const hem = (z) => .64 + Math.sin(z * 5.3) * .03, cl = [];
  for (let z = CZ0; z <= CZ1 + .001; z += .25) cl.push(P(CX - .02, 3.13, z));
  for (let z = CZ1; z >= CZ0 - .001; z -= .25) cl.push(P(CX - .02, hem(z), z));
  fillPoly(q, cl, lin(q, P(CX, 0, CZ0)[0], 0, P(CX, 0, CZ1)[0], 0, [[0, '#2a5240'], [.5, '#1d3a2d'], [1, '#13261d']]));
  for (let z = CZ0 + .14, i = 0; z < CZ1 - .05; z += .29, i++) {
    line(q, P(CX - .02, 3.1, z), P(CX - .02, hem(z) + .03, z), Math.max(.6, f * .07 / z), i % 2 ? 'rgba(0,0,0,.3)' : 'rgba(170,220,180,.07)');
  }
  for (const [y0, y1] of [[.72, .79], [2.98, 3.04]]) { // two plain bands across the cloth, no writing
    const b = []; for (let z = CZ0; z <= CZ1 + .001; z += .5) b.push(P(CX - .03, y1 + (y0 < 1 ? hem(z) - .64 : 0), z));
    for (let z = CZ1; z >= CZ0 - .001; z -= .5) b.push(P(CX - .03, y0 + (y0 < 1 ? hem(z) - .64 : 0), z));
    fillPoly(q, b, 'rgba(196,168,104,.42)');
  }
  const nx0 = P(CX, 0, CZ0)[0], nx1 = P(3.3, 0, CZ0)[0];
  fillPoly(q, [P(CX, hem(CZ0), CZ0), P(CX, 3.13, CZ0), P(3.3, 3.13, CZ0), P(3.3, hem(CZ0), CZ0)], lin(q, nx0, 0, nx1, 0, [[0, '#1d3a2c'], [.5, '#10221a'], [1, '#0a140f']]));
  for (let x = CX + .12, i = 0; x < 3.28; x += .2, i++) line(q, P(x, 3.1, CZ0), P(x, hem(CZ0) + .02, CZ0), Math.max(.8, f * .05 / CZ0), i % 2 ? 'rgba(0,0,0,.32)' : 'rgba(150,200,160,.06)');
  for (const [y0, y1] of [[.72, .79], [2.98, 3.04]]) fillPoly(q, [P(CX, y0, CZ0), P(CX, y1, CZ0), P(3.3, y1, CZ0), P(3.3, y0, CZ0)], 'rgba(160,138,86,.3)');
  fillPoly(q, [P(CX - .07, 3.13, CZ0), P(CX - .07, CH, CZ0), P(3.3, CH, CZ0), P(3.3, 3.13, CZ0)], lin(q, nx0, 0, nx1, 0, [[0, '#6e5c46'], [1, '#3a2e22']]));
  fillPoly(q, [P(CX - .07, 3.13, CZ0), P(CX - .07, CH, CZ0), P(CX - .07, CH, CZ1), P(CX - .07, 3.13, CZ1)], lin(q, P(CX, 0, CZ0)[0], 0, P(CX, 0, CZ1)[0], 0, [[0, '#b29a78'], [1, '#7a6650']]));
  line(q, P(CX - .07, 3.13, CZ0), P(CX - .07, 3.13, CZ1), Math.max(.8, f * .03 / 6), 'rgba(20,12,8,.5)');
  q.globalCompositeOperation = 'lighter'; // the nearest lamps on the cloth
  for (const z of [6, 10]) { const [x, y] = P(CX, 2.4, z); q.fillStyle = rad(q, x, y, 0, f * 1.6 / z, [[0, 'rgba(255,170,96,.16)'], [1, 'rgba(255,170,96,0)']]); q.fillRect(x - 2 * f / z, y - 2 * f / z, 4 * f / z, 4 * f / z); }
  q.globalCompositeOperation = 'source-over';
  // the lamps: chains from the beams and glass bowls (their flames are drawn each frame)
  for (const [lx, z] of LAMPS) {
    line(q, P(lx, YC, z), P(lx, 4.12, z), Math.max(.6, f * .014 / z), 'rgba(150,118,78,.75)');
    const [x, y] = P(lx, 3.98, z), w = f * .17 / z;
    q.fillStyle = 'rgba(176,138,84,.6)'; q.beginPath(); q.moveTo(x - w, y - w * .35); q.quadraticCurveTo(x, y + w * 1.1, x + w, y - w * .35); q.closePath(); q.fill();
    q.fillStyle = 'rgba(222,190,130,.7)'; q.fillRect(x - w * 1.05, y - w * .42, w * 2.1, Math.max(.6, w * .14));
  }
  // a warm haze down the arcade toward the door, grain, and a vignette
  q.fillStyle = rad(q, P(0, 1.6, ZF)[0], P(0, 1.6, ZF)[1], f * .02, f * .75, [[0, 'rgba(236,166,100,.22)'], [1, 'rgba(236,166,100,0)']]); q.fillRect(0, 0, W, H);
  grainOver(q, W, H, .07);
  q.fillStyle = rad(q, vx, vy, Math.min(W, H) * .3, Math.hypot(W, H) * .78, [[0, 'rgba(6,4,3,0)'], [1, 'rgba(6,4,3,.55)']]); q.fillRect(0, 0, W, H);
  return c;
}

// where he is in A at p: x, z, walking, distance walked (for the stride), the voice, his hand on the cloth, alpha
function ridaA(p) {
  const o = { x: G[0], z: G[1], walk: false, dist: 0, voice: LV[0], hand: 1, alpha: 1 };
  for (let i = 0; i < CYC.length; i++) {
    const [s, zt] = CYC[i]; if (p < s) return o;
    const tx = mix(G[0], DOOR[0], (zt - G[1]) / (DOOR[1] - G[1])), len = Math.hypot(tx - G[0], zt - G[1]);
    const out = ease.io(seg(p, s, s + .042)), back = ease.io(seg(p, s + .05, s + .088)), k = out * (1 - back);
    o.x = mix(G[0], tx, k); o.z = mix(G[1], zt, k);
    o.walk = (out > 0 && out < 1) || (back > 0 && back < 1); o.dist = (out + back) * len;
    const away = seg(p, s, s + .005) * (1 - seg(p, s + .088, s + .094));
    o.hand = 1 - away; o.voice = (p < s + .088 ? LV[i] : LV[i + 1]) * (1 - away);
  }
  o.voice *= 1 - smooth(seg(p, .445, .48)); o.hand = Math.min(o.hand, 1 - seg(p, .44, .452));
  const ex = ease.io(seg(p, .515, .575));
  if (ex > 0) { o.x = mix(G[0], DOOR[0], ex); o.z = mix(G[1], DOOR[1], ex); o.walk = ex < 1; o.dist = ex * Math.hypot(DOOR[0] - G[0], DOOR[1] - G[1]); o.alpha = 1 - seg(o.z, 31.4, 33.2); }
  return o;
}

function frameA(g, Fk, p, T, C) {
  const { P, f } = C, { glow, manM } = Fk;
  // the lamps' flames, and the far lamps in the hall
  g.globalCompositeOperation = 'lighter';
  for (const [lx, z] of LAMPS) {
    const fl = reduced ? 1 : .86 + .09 * Math.sin(T * 7.3 + z) + .05 * Math.sin(T * 17.1 + z * 2), [x, y] = P(lx, 4.05, z);
    glow(g, x, y, f * 1.2 / z, '255,176,96', .55 * fl); glow(g, x, y, f * .3 / z, '255,226,170', .8 * fl);
  }
  for (const [hx, hz] of HALL) { const [x, y] = P(hx, 3.9, hz); glow(g, x, y, f * .5 / hz, '255,200,130', .5 * (reduced ? 1 : .8 + .2 * Math.sin(T * 5 + hz))); }
  // dust in the light
  for (const m of MOTES) {
    const [x, y] = P(m.x + .25 * Math.sin(T * m.sp + m.ph), m.y + .3 * Math.sin(T * m.sp * .7 + m.ph * 1.3), m.z), s = Math.max(.6, f * .016 * m.r / m.z);
    g.fillStyle = `rgba(255,214,160,${(.16 + .12 * Math.sin(T * .9 + m.ph)).toFixed(3)})`; g.fillRect(x, y, s, s);
  }
  g.globalCompositeOperation = 'source-over';
  // the people, far first
  const a = ridaA(p), mk2 = ease.io(seg(p, .4, .445)), ms2 = ease.io(seg(p, .494, .518)), l1 = Math.hypot(MUH1[0] - MUH0[0], MUH1[1] - MUH0[1]), l2 = Math.hypot(MUH2[0] - MUH1[0], MUH2[1] - MUH1[1]);
  const mu = { x: ms2 > 0 ? mix(MUH1[0], MUH2[0], ms2) : mix(MUH0[0], MUH1[0], mk2), z: ms2 > 0 ? mix(MUH1[1], MUH2[1], ms2) : mix(MUH0[1], MUH1[1], mk2), walk: ((mk2 > 0 && mk2 < 1) || (ms2 > 0 && ms2 < 1)) && !reduced, dist: mk2 * l1 + ms2 * l2 };
  const greet = Math.sin(seg(p, .445, .49) * Math.PI), hand = seg(p, .445, .456) * (1 - seg(p, .476, .49));
  let head = null;
  const drawRida = () => {
    if (!window.Holy || a.alpha <= 0) return;
    const [x, y] = P(a.x, 0, a.z), h = f * 1.78 / a.z, still = !a.walk || reduced;
    const arms = still && a.hand > .5 ? [[.3, -.6], [-.12, -.85]] : undefined; // a hand on the cloth; the other sleeve raised by the veil
    if (a.z > 26) { g.globalCompositeOperation = 'lighter'; glow(g, x, y - h * .5, h * 1.1, '255,196,130', .35 * seg(a.z, 26, 31) * a.alpha); g.globalCompositeOperation = 'source-over'; }
    head = Holy.draw(g, { who: 'rida', pose: still ? 'stand' : 'walk', x, y, h, t: T, phase: (a.dist / 1.35) % 1, amb: .55, arms, alpha: a.alpha });
  };
  const drawMuh = () => {
    const [x, y] = P(mu.x, 0, mu.z), h = f * 1.72 / mu.z;
    manM(g, x, y, h, 1, { pose: mu.walk ? 1 : 0, ph: mu.dist * 4.4, bow: .3 * greet, lamp: hand > 0, up: .55 * hand, rx: .024, ry: -.012 }, '#1a120d', 'rgba(255,196,130,.36)');
  };
  if (mu.z > a.z) { drawMuh(); drawRida(); } else { drawRida(); drawMuh(); }
  // the rings of his voice at the chamber, broken (weeping), toward the grave; louder at each return
  if (head && a.voice > .01) {
    const R0 = f * 1.5 / a.z;
    g.lineWidth = Math.max(1, R0 * .012); g.setLineDash([R0 * .07, R0 * .045]);
    for (let j = 0; j < 4; j++) {
      const fr = reduced ? (j + 1) / 4.6 : (T * .3 + j / 4) % 1, rr = head.r * 1.8 + fr * R0;
      g.strokeStyle = `rgba(238,226,204,${((1 - fr) * .5 * a.voice * Math.min(1, fr * 8)).toFixed(3)})`;
      g.beginPath(); g.arc(head.x, head.y, rr, -1.05, .55); g.stroke();
    }
    g.setLineDash([]);
  }
}

// ---------- B: the household by night ----------
function doorNight(q, C, r) {
  const { P } = C, pts = [P(-3, 0, BZB), P(-3, 2.25, BZB), P(-1.9, 2.25, BZB), P(-1.9, 0, BZB)];
  q.save(); q.beginPath(); poly(q, pts); q.clip();
  q.fillStyle = lin(q, 0, pts[1][1], 0, pts[0][1], [[0, '#0b1124'], [.6, '#18223a'], [1, '#1d2230']]); q.fillRect(0, 0, q.canvas.width, q.canvas.height);
  const x0 = pts[0][0], x1 = pts[3][0], y0 = pts[1][1], y1 = pts[0][1];
  for (const [u, v, s, a] of STARS) { q.fillStyle = `rgba(232,236,226,${a})`; q.fillRect(x0 + u * (x1 - x0), y0 + v * (y1 - y0) * .5, s, s); }
  const wy = P(0, 1.3, 18)[1]; q.fillStyle = '#0b0d14'; q.fillRect(x0, wy, x1 - x0, y1 - wy); // the court's far wall
  const [px, py] = P(-2.2, 1.3, 18), ph = C.f * 3.4 / 18; // a palm over it
  q.strokeStyle = '#0a0c12'; q.lineWidth = Math.max(1, ph * .05); q.beginPath(); q.moveTo(px, py); q.quadraticCurveTo(px + ph * .06, py - ph * .5, px - ph * .02, py - ph); q.stroke();
  q.fillStyle = '#0a0c12';
  for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .48, L = ph * (.42 + r() * .12); q.beginPath(); q.moveTo(px - ph * .02, py - ph); q.quadraticCurveTo(px + Math.cos(an) * L * .6, py - ph + Math.sin(an) * L * .6 - ph * .08, px + Math.cos(an) * L, py - ph + Math.sin(an) * L + ph * .12); q.lineTo(px + Math.cos(an) * L * .9, py - ph + Math.sin(an) * L * .9 + ph * .1); q.closePath(); q.fill(); }
  q.restore();
  q.strokeStyle = '#2a1b11'; q.lineWidth = Math.max(2, C.f * .1 / BZB); q.beginPath(); q.moveTo(pts[0][0], pts[0][1]); q.lineTo(pts[1][0], pts[1][1]); q.lineTo(pts[2][0], pts[2][1]); q.lineTo(pts[3][0], pts[3][1]); q.stroke();
}
function paintB(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(2350), { P, f } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  q.fillStyle = '#0b0807'; q.fillRect(0, 0, W, H);
  // ceiling and beams, the side walls, the back wall with its plaster and dado
  fillPoly(q, [P(BXL, BYC, BZN), P(BXR, BYC, BZN), P(BXR, BYC, BZB), P(BXL, BYC, BZB)], '#21160e');
  for (let z = BZN + .3; z < BZB; z += .55) line(q, P(BXL, BYC, z), P(BXR, BYC, z), Math.max(1, f * .1 / z), '#382618');
  fillPoly(q, [P(BXL, 0, BZN), P(BXL, BYC, BZN), P(BXL, BYC, BZB), P(BXL, 0, BZB)], '#4a3828');
  fillPoly(q, [P(BXR, 0, BZN), P(BXR, BYC, BZN), P(BXR, BYC, BZB), P(BXR, 0, BZB)], '#4f3b2a');
  const back = [P(BXL, 0, BZB), P(BXL, BYC, BZB), P(BXR, BYC, BZB), P(BXR, 0, BZB)];
  fillPoly(q, back, '#75604a');
  q.save(); q.beginPath(); poly(q, back); q.clip();
  for (let i = 0; i < 70; i++) { // soft mottling of the plaster
    const x = mix(back[0][0], back[3][0], r()), y = mix(back[1][1], back[0][1], r()), rr = f * (.05 + r() * .18), a = .05 + r() * .08;
    q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(255,236,206,${a})` : `rgba(50,36,24,${a})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  q.restore();
  for (const [X0, z0, z1] of [[BXL, BZN, BZB], [BXR, BZN, BZB]]) fillPoly(q, [P(X0, 0, z0), P(X0, .85, z0), P(X0, .85, z1), P(X0, 0, z1)], 'rgba(40,26,18,.7)');
  fillPoly(q, [P(BXL, 0, BZB), P(BXL, .85, BZB), P(BXR, .85, BZB), P(BXR, 0, BZB)], '#4a3222');
  line(q, P(BXL, .85, BZB), P(BXR, .85, BZB), Math.max(1, f * .03 / BZB), 'rgba(214,186,140,.5)');
  fillPoly(q, archZ(P, BZB - .01, 1.05, 1.6, 1.5).map((pt, i, A) => (i === 0 || i === A.length - 1 ? [pt[0], P(0, 1.05, BZB)[1]] : pt)), '#2a1d14'); // a niche (art), empty
  // the floor, and the rug in the lamp's circle
  fillPoly(q, [P(BXL, 0, BZN), P(BXR, 0, BZN), P(BXR, 0, BZB), P(BXL, 0, BZB)], lin(q, 0, P(0, 0, BZB)[1], 0, H, [[0, '#3a2b1f'], [1, '#17100b']]));
  const rug = (i) => [P(-3 + i, 0, 2.7 + i), P(2.9 - i, 0, 2.7 + i), P(2.9 - i, 0, 8.9 - i), P(-3 + i, 0, 8.9 - i)];
  fillPoly(q, rug(0), '#1f2442'); fillPoly(q, rug(.24), '#5c1d19');
  q.save(); q.beginPath(); poly(q, rug(.24)); q.clip(); q.fillStyle = 'rgba(214,180,120,.22)';
  for (let z = 3.15, n = 0; z < 8.6; z += .42, n++) for (let x = -2.6 + (n % 2) * .26; x < 2.6; x += .52) { const [px, py] = P(x, 0, z), s = f * .07 * C.xs / z, sy = Math.max(.6, s * 1.6 / z); q.beginPath(); q.moveTo(px - s, py); q.lineTo(px, py - sy); q.lineTo(px + s, py); q.lineTo(px, py + sy); q.fill(); }
  q.restore();
  q.fillStyle = 'rgba(222,200,160,.38)'; for (let x = -2.88; x < 2.8; x += .14) { const [px, py] = P(x, 0, 2.82); q.fillRect(px, py, Math.max(.8, f * .02 / 2.8), Math.max(.8, f * .012 / 2.8)); }
  // the lamp on its stand
  const [sx, sy0] = P(LAMP[0], 0, LAMP[1]), sy1 = P(LAMP[0], 1.02, LAMP[1])[1], u = f / LAMP[1];
  line(q, [sx, sy0], [sx, sy1], Math.max(1.2, u * .035), '#2a1d12');
  line(q, [sx - u * .14, sy0], [sx, sy0 - u * .12], Math.max(1, u * .025), '#2a1d12'); line(q, [sx + u * .14, sy0], [sx, sy0 - u * .12], Math.max(1, u * .025), '#2a1d12');
  q.fillStyle = '#6a4a2c'; q.beginPath(); q.ellipse(sx, sy1, u * .1, u * .035, 0, 0, TAU); q.fill();
  // night: everything away from the lamp goes dark; then the lamp's warmth; then the court through the door
  const [lx, ly] = P(LAMP[0], 1.12, LAMP[1]);
  q.fillStyle = rad(q, lx, ly, f * .04, f * 1.05, [[0, 'rgba(5,4,4,0)'], [.38, 'rgba(5,4,4,.32)'], [1, 'rgba(5,4,4,.86)']]); q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'lighter';
  q.fillStyle = rad(q, lx, ly, 0, f * .55, [[0, 'rgba(255,160,80,.26)'], [1, 'rgba(255,160,80,0)']]); q.fillRect(0, 0, W, H);
  pool(q, C, LAMP[0], LAMP[1], 2.4, '255,170,90', .18);
  q.globalCompositeOperation = 'source-over';
  doorNight(q, C, r);
  grainOver(q, W, H, .07);
  q.fillStyle = rad(q, C.vx, C.vy, Math.min(W, H) * .3, Math.hypot(W, H) * .78, [[0, 'rgba(6,4,3,0)'], [1, 'rgba(6,4,3,.5)']]); q.fillRect(0, 0, W, H);
  return c;
}
// a small leather purse, tied at the neck (no writing, no coin shown)
function purse(g, x, y, s) {
  g.fillStyle = '#7a4c28'; g.beginPath(); g.moveTo(x - s * .1, y - s * .26);
  g.quadraticCurveTo(x - s * .56, y - s * .12, x - s * .46, y + s * .22); g.quadraticCurveTo(x, y + s * .4, x + s * .46, y + s * .22);
  g.quadraticCurveTo(x + s * .56, y - s * .12, x + s * .1, y - s * .26); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(x - s * .1, y - s * .26); g.lineTo(x - s * .26, y - s * .46); g.lineTo(x - s * .06, y - s * .38); g.lineTo(x + s * .04, y - s * .5); g.lineTo(x + s * .24, y - s * .42); g.lineTo(x + s * .1, y - s * .26); g.closePath(); g.fill();
  g.fillStyle = 'rgba(226,184,110,.85)'; g.fillRect(x - s * .13, y - s * .3, s * .26, Math.max(.6, s * .06)); // the tie
  g.fillStyle = 'rgba(255,214,150,.28)'; g.beginPath(); g.ellipse(x - s * .16, y + s * .02, s * .16, s * .1, -.4, 0, TAU); g.fill();
}

function frameB(g, Fk, p, T, C) {
  const { P, f } = C, { glow, veiledSit } = Fk;
  // the flame
  const fl = reduced ? 1 : .86 + .09 * Math.sin(T * 6.7) + .05 * Math.sin(T * 15.3 + 1);
  const [lx, ly] = P(LAMP[0], 1.13, LAMP[1]);
  g.globalCompositeOperation = 'lighter';
  glow(g, lx, ly, f * .9 / LAMP[1], '255,170,90', .45 * fl); glow(g, lx, ly, f * .16 / LAMP[1], '255,232,180', .9 * fl);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(255,240,200,.95)'; g.beginPath(); g.ellipse(lx, ly - f * .01 / LAMP[1], f * .012 / LAMP[1], f * .028 / LAMP[1], 0, 0, TAU); g.fill();
  // the weeping, the purses, his rising
  const weep = reduced ? 0 : smooth(seg(p, .63, .66)) * mix(1, .55, seg(p, .735, .76)) * mix(1, .7, seg(p, .845, .87));
  const give = (j) => seg(p, .738 + j * .0105, .754 + j * .0105);
  const rise = seg(p, .845, .86), wk = ease.io(seg(p, .86, .95)), blen = Math.hypot(BDOOR[0] - HIM[0], BDOOR[1] - HIM[1]);
  const him = { x: mix(HIM[0], BDOOR[0], wk), z: mix(HIM[1], BDOOR[1], wk) };
  const hh0 = f * 1.78 / him.z, [hx0, hy0] = P(him.x, 0, him.z);
  const hisHead = window.Holy ? Holy.head({ who: 'rida', pose: rise < .5 ? 'sit' : 'stand', x: hx0, y: hy0, h: hh0 }) : { x: hx0, y: hy0 - hh0 * .5 };
  const items = [], heads = [];
  HOUSE.forEach((m, i) => items.push({ z: m.z, draw: () => {
    const [x, y] = P(m.x, 0, m.z), hh = f * m.hh / m.z, s = weep * Math.sin(T * 6.5 + m.ph), side = lx > x ? 1 : -1;
    g.save(); g.translate(x, y); g.rotate(s * .05); g.scale(1, 1 - Math.abs(s) * .025); g.translate(-x, -y);
    veiledSit(g, x + side * hh * .022, y - hh * .01, hh, 'rgba(255,184,116,.4)'); // the lamp's edge on her
    const lit = Fk.mixc(m.col, [255, 178, 110], .3), dk = Fk.mixc(m.col, [6, 4, 4], .55);
    veiledSit(g, x, y, hh, lin(g, x - side * hh * .26, 0, x + side * hh * .26, 0, [[0, Fk.rgb(dk)], [.55, Fk.rgb(m.col)], [1, Fk.rgb(lit)]]));
    g.strokeStyle = 'rgba(255,206,150,.16)'; g.lineWidth = Math.max(.8, hh * .012); g.beginPath(); // the edge of the veil falling on the lamp's side
    g.moveTo(x + side * hh * .07, y - hh * .5); g.quadraticCurveTo(x + side * hh * .15, y - hh * .3, x + side * hh * .21, y - hh * .04); g.stroke();
    g.restore();
    heads.push([x, y - hh * .52, hh]);
    const j = PURSE.indexOf(i);
    if (give(j) >= 1 || (reduced && p > .82)) purse(g, x + side * hh * .16, y - hh * .04, f * .125 / m.z);
  } }));
  items.push({ z: him.z, draw: () => {
    if (!window.Holy) return;
    const [x, y] = P(him.x, 0, him.z), h = f * 1.78 / him.z, giving = p > .735 && p < .82 && !reduced;
    if (rise < 1) Holy.draw(g, { who: 'rida', pose: 'sit', x, y, h, t: T, amb: .45, alpha: 1 - rise, arms: giving ? [[-.24, -.33]] : undefined });
    if (rise > 0) Holy.draw(g, { who: 'rida', pose: wk > 0 && wk < 1 && !reduced ? 'walk' : 'stand', x, y, h, t: T, phase: (wk * blen / 1.35) % 1, amb: .45, alpha: rise });
  } });
  items.sort((u, v) => v.z - u.z).forEach((it) => it.draw());
  // the weeping goes from each of them to him («حتّى أسمع»): broken rings that travel his way
  if (weep > .01) {
    g.setLineDash([2.4, 2.6]);
    for (const [x, y, hh] of heads) {
      const dx = hisHead.x - x, dy = hisHead.y - y, dist = Math.hypot(dx, dy), a0 = Math.atan2(dy, dx);
      g.lineWidth = Math.max(1, hh * .014);
      for (let j = 0; j < 2; j++) {
        const fr = (T * .34 + x * .0031 + j * .5) % 1, rr = mix(hh * .14, dist * .82, fr);
        g.strokeStyle = `rgba(240,214,176,${((1 - fr) * .34 * weep * Math.min(1, fr * 10)).toFixed(3)})`;
        g.beginPath(); g.arc(x, y, rr, a0 - .42, a0 + .42); g.stroke();
      }
    }
    g.setLineDash([]);
  }
  // the purses on their way, one to each, from his hand («ثمّ فرّقت فيهم»)
  if (!reduced) PURSE.forEach((i, j) => {
    const k = give(j); if (k <= 0 || k >= 1) return;
    const m = HOUSE[i], e = ease.io(k), side = LAMP[0] > m.x ? 1 : -1;
    const x = mix(HIM[0] - .38, m.x + side * .22 * m.hh / 1.6, e), z = mix(HIM[1] - .1, m.z - .05, e), y = mix(.62, .1, e) + Math.sin(e * Math.PI) * .55;
    const [px, py] = P(x, y, z);
    g.globalCompositeOperation = 'lighter'; glow(g, px, py, f * .3 / z, '255,206,140', .35); g.globalCompositeOperation = 'source-over';
    purse(g, px, py, f * .125 / z);
  });
}

S.rawda = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.hisn && S.hisn.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, B = p >= .6, key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.CA = cam(W, H, false); st.CB = cam(W, H, true); st.A = st.B = null; }
    const C = B ? st.CB : st.CA;
    if (!B && !st.A) st.A = paintA(W, H, d, C);
    if (B && !st.B) st.B = paintB(W, H, d, C);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0b0807'; g.fillRect(0, 0, W, Hc);
    // a slow push in through each act, toward him
    const Z = B ? 1 + .04 * ease.io(seg(p, .6, 1.05)) : 1 + .06 * ease.io(seg(p, -.05, .575));
    const fx = B ? mix(C.vx, C.P(HIM[0], 0, HIM[1])[0], .5) : mix(C.vx, C.P(G[0], 0, G[1])[0], .6), fy = C.vy;
    g.setTransform(d * Z, 0, 0, d * Z, d * fx * (1 - Z), d * (oy + fy * (1 - Z)));
    g.drawImage(B ? st.B : st.A, 0, 0, W, H);
    if (B) frameB(g, Fk, p, T, C); else frameA(g, Fk, p, T, C);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // the cut between the acts: a dip to dark
    const dip = reduced ? 0 : smooth(seg(p, .572, .6)) * (1 - smooth(seg(p, .6, .628)));
    if (dip > 0) { g.fillStyle = `rgba(8,6,5,${dip.toFixed(3)})`; g.fillRect(0, 0, W, Hc); }
  },
};
})();
