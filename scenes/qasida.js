(() => {
// مدارسُ آيات: Di'bil recites before al-Rida at Marw ('Uyun 2:294–295, al-Saduq ← al-Husayn b. Ibrahim al-Mu'addib and
// 'Ali b. 'Abdallah al-Warraq ← 'Ali b. Ibrahim ← his father ← Abu al-Salt al-Harawi; a clean chain). Di'bil comes in
// and asks leave; «هاتها»; he recites; at three verses al-Rida answers: he weeps and says «صدقت يا خزاعيّ», he turns
// his hands over and says «أجل والله منقبضات», he says «آمنك الله يوم الفزع الأكبر»; at «وقبرٌ ببغداد» he adds two
// verses of his own, «وقبرٌ بطوسٍ…», and when Di'bil asks whose grave that is: «قبري». He rises, tells Di'bil not to
// leave his place, and goes into the house; after an hour his servant brings a hundred Radawi dinars; Di'bil sends them
// back and asks for a garment of his; the servant brings a jubba of khazz with the purse. Here the scene stops: the
// robbers, Qum and the 600-dinar variant stay in the host prose.
// al-Rida only by Holy.draw (who 'rida'); Di'bil and the servant faceless men (S.hisn.F.manM, with an arm of our own).
// The verses are HTML captions (qasida.html), set as hemistichs; the canvas carries only his spoken words, cut from the
// captions. A lamp-lit hall in one-point perspective, its back wall opening onto the far plain at Tus for his verses.
//   -.04–.1   afternoon: Di'bil walks in and asks leave; «هاتها» (.07–.1)
//   .1–.52    the four verses: Di'bil's hand up and the voice going out while he recites; the answers:
//             weeping .25–.3 (a sleeve to the veil), the turned hands .36–.41 (the two sleeves), the blessing .47–.51
//             (a light settles on Di'bil); the sun sets through the arch, the lamp is lit, night by .52
//   .52–.73   «وقبرٌ ببغداد», his offer; .556–.612 the back wall thins away onto the plain at Tus, a gold line on it
//             (.59–.62, the turba scene's line, art); «قبري» .652–.706; the wall comes back .7–.73
//   .71–.79   he rises, his sleeve toward Di'bil («أن لا يبرح»), walks to the door and goes in
//   .8–.9     the servant brings the purse; Di'bil's hand refuses it; the servant takes it back in
//   .9–1      the servant comes again with the jubba over his arm and the purse; Di'bil takes them and bows
// Invented: the hall and its arch, door, niche, frieze, beams, rug, cushion and bolster; the hour and the fall of night;
// the sun and the town through the arch; the lamps; Di'bil standing, his raised hand and the voice's arcs; the sleeve to
// the veil and the moving sleeves (holy.js draws no face and no hands); the blessing light; the far plain at Tus, its
// hills and the gold line (no dome); the servant's walks; the purse's shape; the jubba's colour and fold.
const R = rng(294);
const STARS = Array.from({ length: 170 }, () => ({ x: R(), y: R() ** 1.3, r: .4 + R() * .9, a: .2 + R() * .55, sp: .4 + R(), ph: R() * TAU }));
const MOTES = Array.from({ length: 46 }, () => ({ u: R(), v: R(), sp: .2 + R() * .5, ph: R() * TAU, r: .6 + R() }));
const ROOFS = Array.from({ length: 16 }, (_, i) => ({ u: (i + R() * .5) / 16 - .1, w: .06 + R() * .07, h: .25 + R() * .55 }));
const TREES = Array.from({ length: 12 }, (_, i) => ({ u: (i + R()) / 12 - .1, h: .7 + R() * .9, pop: R() < .6 }));
const RIDGE = Array.from({ length: 11 }, (_, i) => [i / 10, .2 + R() * .8]);
// p marks (see the timeline above)
const RECITE = [[.106, .196], [.21, .244], [.318, .354], [.428, .464], [.528, .548]];
const SAYS = [['«هاتها»', .07, .1], ['«صدقت يا خزاعيّ»', .252, .304], ['«أجل والله منقبضات»', .362, .414], ['«آمنك الله يوم الفزع الأكبر»', .472, .514]];

const win = (p, a, b, f = .01) => seg(p, a, a + f) * (1 - seg(p, b - f, b));
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));
function layout(W, H) {
  const wide = W > 640, M = Math.min(W, H);
  const bw = wide ? Math.min(W * .27, M * .44) : W * .64, vx = wide ? W * .31 : W * .5;
  const bh = wide ? M * .6 : Math.min(H * .4, W * .92), by = wide ? H * .73 : H * .79, vpy = by - bh * .42;
  const P = (u, s) => [vx + u * bw * s, vpy + (by - vpy) * s];
  return { wide, M, bw, vx, bh, by, vpy, x0: vx - bw, x1: vx + bw, top: by - bh, P, k: bh * .42,
    // the arch: jambs (u), sill, spring and apex (y); the door: jambs (u) and the spring of its head
    au0: 0, au1: .66, sill: by - bh * .07, spr: by - bh * .6, apex: by - bh * .84, du0: -.92, du1: -.66, dspr: by - bh * .5 };
}
function arch(c, a, b, yb, ys, ya) {
  const m = (a + b) / 2;
  c.beginPath(); c.moveTo(a, yb); c.lineTo(a, ys);
  c.bezierCurveTo(a, ys - (ys - ya) * .62, m - (m - a) * .34, ya + (ys - ya) * .1, m, ya);
  c.bezierCurveTo(m + (b - m) * .34, ya + (ys - ya) * .1, b, ys - (ys - ya) * .62, b, ys);
  c.lineTo(b, yb); c.closePath();
}
function layer(W, H, d) {
  const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(W * d)); cv.height = Math.max(1, Math.round(H * d));
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round';
  return { cv, c };
}
// the back wall, by day (n 0) or night (n 1), with the arch cut out: the view lies behind it
function paintWall(F, L, n, W, H, d) {
  const { cv, c } = layer(W, H, d), { rgb } = F;
  const { x0, x1, top, by, bh, bw, vx } = L, ww = x1 - x0;
  let q = c.createLinearGradient(0, top, 0, by);
  q.addColorStop(0, rgb(n ? [26, 19, 15] : [128, 94, 64])); q.addColorStop(.5, rgb(n ? [42, 30, 22] : [176, 132, 88])); q.addColorStop(1, rgb(n ? [34, 24, 17] : [150, 106, 68]));
  c.fillStyle = q; c.fillRect(x0 - 1, top - 1, ww + 2, by - top + 2);
  const lx = n ? vx - bw * .1 : vx + bw * .34, ly = n ? by - bh * .52 : by - bh * .36;
  q = c.createRadialGradient(lx, ly, 0, lx, ly, bw * 1.25);
  q.addColorStop(0, n ? 'rgba(255,170,96,.26)' : 'rgba(255,230,176,.4)'); q.addColorStop(1, 'rgba(255,200,140,0)');
  c.fillStyle = q; c.fillRect(x0, top, ww, by - top);
  q = c.createLinearGradient(x0, 0, x1, 0); q.addColorStop(0, 'rgba(0,0,0,.4)'); q.addColorStop(.14, 'rgba(0,0,0,0)'); q.addColorStop(.86, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.34)');
  c.fillStyle = q; c.fillRect(x0, top, ww, by - top);
  q = c.createLinearGradient(0, top, 0, top + bh * .3); q.addColorStop(0, 'rgba(0,0,0,.45)'); q.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = q; c.fillRect(x0, top, ww, bh * .3);
  // the dado, a shade darker, and its moulding
  const dy = by - bh * .17;
  c.fillStyle = n ? 'rgba(0,0,0,.2)' : 'rgba(70,34,12,.2)'; c.fillRect(x0, dy, ww, by - dy);
  c.fillStyle = n ? 'rgba(255,190,120,.07)' : 'rgba(255,238,200,.28)'; c.fillRect(x0, dy - 2, ww, 2);
  // the frieze under the beams: interlaced lozenges, a pattern only (no writing)
  const fy0 = top + bh * .05, fh = Math.max(8, bh * .055), step = fh * 1.3;
  c.fillStyle = n ? 'rgba(8,5,3,.4)' : 'rgba(96,56,28,.42)'; c.fillRect(x0, fy0, ww, fh);
  c.strokeStyle = n ? 'rgba(220,160,96,.16)' : 'rgba(252,228,184,.5)'; c.lineWidth = 1; c.beginPath();
  for (let x = x0; x < x1; x += step) { c.moveTo(x, fy0 + fh / 2); c.lineTo(x + step / 2, fy0 + 2); c.lineTo(x + step, fy0 + fh / 2); c.lineTo(x + step / 2, fy0 + fh - 2); c.closePath(); }
  c.moveTo(x0, fy0); c.lineTo(x1, fy0); c.moveTo(x0, fy0 + fh); c.lineTo(x1, fy0 + fh); c.stroke();
  // the door into the house (the report: «فدخل الدار»), dark within
  const da = vx + L.du0 * bw, db = vx + L.du1 * bw, dw = db - da, dap = L.dspr - dw * .55;
  c.fillStyle = n ? '#2a1c12' : '#6e4a2c'; arch(c, da - dw * .08, db + dw * .08, by, L.dspr, dap - dw * .1); c.fill();
  q = c.createLinearGradient(0, dap, 0, by); q.addColorStop(0, '#070504'); q.addColorStop(1, n ? '#120b07' : '#1a110b');
  c.fillStyle = q; arch(c, da, db, by, L.dspr, dap); c.fill();
  c.fillStyle = n ? 'rgba(255,170,90,.05)' : 'rgba(255,220,170,.06)'; c.fillRect(da, by - bh * .04, dw, bh * .04);
  // a small niche for a lamp, between his seat and the arch
  const na = vx - bw * .2, nb = vx - bw * .1, nw = nb - na;
  c.fillStyle = n ? '#120c08' : '#4a301c'; arch(c, na, nb, by - bh * .3, by - bh * .44, by - bh * .44 - nw * .55); c.fill();
  // the arch: a stucco band around it, then the opening cut through; the right jamb's depth and the sill's top
  const xa = vx + L.au0 * bw, xb = vx + L.au1 * bw, aw = xb - xa, band = Math.max(5, bw * .04);
  c.fillStyle = n ? '#3a2a1e' : '#c9a476'; arch(c, xa - band, xb + band, L.sill + 2, L.spr, L.apex - band * 1.3); c.fill();
  c.strokeStyle = n ? 'rgba(0,0,0,.4)' : 'rgba(90,56,26,.5)'; c.lineWidth = 1; arch(c, xa - band * .45, xb + band * .45, L.sill + 2, L.spr, L.apex - band * .6); c.stroke();
  c.globalCompositeOperation = 'destination-out'; arch(c, xa, xb, L.sill, L.spr, L.apex); c.fill(); c.globalCompositeOperation = 'source-over';
  c.fillStyle = n ? '#22170f' : '#8a6440'; c.beginPath(); c.moveTo(xb, L.sill); c.lineTo(xb, L.spr); c.lineTo(xb - aw * .05, L.spr + bh * .02); c.lineTo(xb - aw * .05, L.sill - bh * .012); c.closePath(); c.fill();
  c.fillStyle = n ? '#2c1f15' : '#d6b88c'; c.beginPath(); c.moveTo(xa, L.sill); c.lineTo(xb, L.sill); c.lineTo(xb - aw * .05, L.sill - bh * .012); c.lineTo(xa + aw * .02, L.sill - bh * .012); c.closePath(); c.fill();
  return cv;
}
// the shell and floor: beamed ceiling, side walls, brick floor and the rug; the back wall's rectangle is left clear
function paintBase(F, L, n, W, H, d) {
  const { cv, c } = layer(W, H, d), { rgb } = F;
  const { x0, x1, top, by, bw, vx, vpy, P } = L, S = 60;
  const C = (u, s) => [vx + u * bw * s, vpy + (top - vpy) * s];
  const poly = (pts, fill) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } };
  c.fillStyle = rgb(n ? [14, 10, 8] : [46, 30, 20]); c.fillRect(0, 0, W, top + 2);
  for (let i = -9; i <= 9; i++) { // the beams, running from the back wall toward us
    const u = i / 6, w = .035;
    poly([C(u - w, 1), C(u + w, 1), C(u + w, S), C(u - w, S)], rgb(n ? [24, 16, 11] : [78, 50, 30]));
    c.strokeStyle = n ? 'rgba(255,170,100,.06)' : 'rgba(255,214,160,.16)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(...C(u - w, 1)); c.lineTo(...C(u - w, S)); c.stroke();
  }
  c.fillStyle = rgb(n ? [20, 13, 9] : [70, 44, 26]); c.fillRect(x0 - 2, top - L.bh * .03, x1 - x0 + 4, L.bh * .03 + 1); // the wall plate
  // side walls: plaster, darker than the back wall, darkest toward us
  for (const sd of [-1, 1]) {
    const e = sd < 0 ? x0 : x1;
    poly([[e, top], [e, by], P(sd, S), C(sd, S)]);
    const q = c.createLinearGradient(e, 0, sd < 0 ? 0 : W, 0);
    q.addColorStop(0, rgb(n ? [32, 23, 17] : [140, 102, 68])); q.addColorStop(1, rgb(n ? [10, 7, 5] : [62, 42, 28]));
    c.fillStyle = q; c.fill();
    c.strokeStyle = n ? 'rgba(0,0,0,.5)' : 'rgba(40,22,10,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(e, top); c.lineTo(e, by); c.stroke();
  }
  // a wooden lattice window in the right wall (art): light through it by day, a dim blue at night
  const Rw = (s, f) => [vx + bw * s, vpy + ((by - f * L.bh) - vpy) * s], s0 = 1.3, s1 = 1.74, f0 = .14, f1 = .5;
  poly([Rw(s0 - .03, f0 - .03), Rw(s1 + .03, f0 - .03), Rw(s1 + .03, f1 + .03), Rw(s0 - .03, f1 + .03)], rgb(n ? [16, 11, 8] : [58, 38, 24]));
  poly([Rw(s0, f0), Rw(s1, f0), Rw(s1, f1), Rw(s0, f1)], rgb(n ? [22, 24, 36] : [214, 166, 104]));
  c.save(); c.clip(); c.strokeStyle = rgb(n ? [14, 10, 7] : [64, 42, 26]); c.lineWidth = Math.max(2, bw * .008); c.beginPath();
  for (let i = -6; i <= 12; i++) { const a = i / 6; c.moveTo(...Rw(mix(s0, s1, a), f0)); c.lineTo(...Rw(mix(s0, s1, a + .5), f1)); c.moveTo(...Rw(mix(s0, s1, a), f0)); c.lineTo(...Rw(mix(s0, s1, a - .5), f1)); }
  c.stroke(); c.restore();
  // the floor: fired brick, its courses and joints in perspective
  poly([[x0, by], [x1, by], P(1, S), P(-1, S)]);
  let q = c.createLinearGradient(0, by, 0, H); q.addColorStop(0, rgb(n ? [40, 28, 20] : [150, 104, 68])); q.addColorStop(1, rgb(n ? [14, 10, 7] : [82, 54, 34]));
  c.fillStyle = q; c.fill();
  c.save(); c.clip();
  c.strokeStyle = n ? 'rgba(0,0,0,.28)' : 'rgba(60,30,12,.22)'; c.lineWidth = 1; c.beginPath();
  for (let s = 1.06; s < 4; s *= 1.06) { const y = P(0, s)[1]; c.moveTo(0, y); c.lineTo(W, y); }
  for (let u = -4; u <= 4; u += .2) { c.moveTo(...P(u, 1)); c.lineTo(...P(u, S)); }
  c.stroke();
  q = c.createLinearGradient(0, by, 0, by + L.bh * .08); q.addColorStop(0, 'rgba(0,0,0,.4)'); q.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = q; c.fillRect(0, by, W, L.bh * .08);
  // the rug: a madder field, an indigo border, ivory guards, a medallion (a pattern; no writing)
  const r0 = 1.15, r1 = 1.96, ua = -.7, ub = .64;
  const quad = (a, b, s0, s1) => [P(a, s0), P(b, s0), P(b, s1), P(a, s1)];
  poly(quad(ua, ub, r0, r1), rgb(n ? [40, 16, 16] : [118, 38, 30]));
  poly(quad(ua + .05, ub - .05, r0 + .05, r1 - .06), rgb(n ? [18, 18, 30] : [38, 42, 76]));
  poly(quad(ua + .12, ub - .12, r0 + .12, r1 - .14), rgb(n ? [46, 18, 16] : [132, 40, 30]));
  c.strokeStyle = n ? 'rgba(220,190,150,.16)' : 'rgba(236,214,172,.6)'; c.lineWidth = 1;
  for (const [a, b, s0, s1] of [[ua + .03, ub - .03, r0 + .03, r1 - .035], [ua + .1, ub - .1, r0 + .1, r1 - .115]]) { poly(quad(a, b, s0, s1)); c.stroke(); }
  const [mx, my] = P((ua + ub) / 2, (r0 + r1) / 2 + .04), mry = (P(0, (r0 + r1) / 2 + .2)[1] - P(0, (r0 + r1) / 2 - .12)[1]) / 2, mrx = (ub - ua) * .2 * bw * ((r0 + r1) / 2);
  c.fillStyle = rgb(n ? [20, 20, 32] : [40, 46, 82]); c.beginPath(); c.ellipse(mx, my, mrx, mry, 0, 0, TAU); c.fill(); c.stroke();
  c.fillStyle = rgb(n ? [70, 54, 34] : [196, 156, 92]); c.beginPath(); c.ellipse(mx, my, mrx * .32, mry * .32, 0, 0, TAU); c.fill();
  c.fillStyle = n ? 'rgba(200,170,120,.18)' : 'rgba(236,214,172,.55)'; // lozenges along the border
  for (let s = r0 + .1; s < r1 - .08; s += .09) for (const u of [ua + .075, ub - .075]) { const [x, y] = P(u, s), r = bw * s * .015; c.beginPath(); c.moveTo(x - r, y); c.lineTo(x, y - r * .5); c.lineTo(x + r, y); c.lineTo(x, y + r * .5); c.closePath(); c.fill(); }
  c.restore();
  c.clearRect(x0 + 1, top + 1, x1 - x0 - 2, by - top - 2);
  return cv;
}
// an arm for the kit's man (manM has none): from the shoulder down along the body (k 0) out to a hand held forward
// (k 1; up 0..1 raises it), turning with the bow as manM's upper body does. Returns the hand point in px.
function arm(F, g, x, y, h, dir, bow, k, up, col, rim) {
  const hand = [F.L(.07, .29, k), F.L(-.47, -.6 - up * .42, k)], elb = [F.L(.1, .19, k), F.L(-.63, -.69 - up * .17, k)];
  const pts = [[.05, -.8], elb, hand], wd = [.047, .04, .031];
  const cb = Math.cos(bow * .9), sb = Math.sin(bow * .9), ly = hand[1] + .48, at = [x + (hand[0] * cb - ly * sb) * h * dir, y + (hand[0] * sb + ly * cb - .48) * h];
  if (k < .03) return at;
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(0, -.48); g.rotate(bow * .9); g.translate(0, .48);
  if (rim && k > .3) { g.save(); g.translate(-.018, -.012); g.fillStyle = rim; g.beginPath(); F.limb(g, pts, wd); g.fill(); g.restore(); }
  g.fillStyle = col; g.beginPath(); F.limb(g, pts, wd); g.fill();
  g.restore();
  return at;
}
// the purse («الصرّة»): a cloth bag tied at the neck, hanging from (x, y); s its height
function purse(g, x, y, s, n) {
  g.save(); g.translate(x, y);
  g.fillStyle = `rgb(${Math.round(L3(196, 78, n))},${Math.round(L3(158, 60, n))},${Math.round(L3(100, 40, n))})`;
  g.beginPath(); g.moveTo(-s * .12, s * .14); g.bezierCurveTo(-s * .52, s * .36, -s * .5, s, 0, s); g.bezierCurveTo(s * .5, s, s * .52, s * .36, s * .12, s * .14); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-s * .1, s * .15); g.lineTo(-s * .24, -s * .06); g.lineTo(0, s * .04); g.lineTo(s * .24, -s * .06); g.lineTo(s * .1, s * .15); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(243,217,143,.9)'; g.lineWidth = Math.max(1, s * .07); g.beginPath(); g.moveTo(-s * .14, s * .15); g.lineTo(s * .14, s * .15); g.stroke();
  g.fillStyle = 'rgba(255,236,190,.22)'; g.beginPath(); g.ellipse(-s * .14, s * .55, s * .09, s * .22, .3, 0, TAU); g.fill();
  g.restore();
}
const L3 = (a, b, k) => a + (b - a) * k;
// the jubba of khazz, folded over the forearm and hanging from (x, y); s its hanging length (colour and fold are art)
function jubba(g, x, y, s, n) {
  const c0 = `rgb(${Math.round(L3(84, 34, n))},${Math.round(L3(92, 38, n))},${Math.round(L3(122, 52, n))})`, c1 = `rgb(${Math.round(L3(58, 24, n))},${Math.round(L3(64, 27, n))},${Math.round(L3(88, 38, n))})`;
  g.fillStyle = c1; g.beginPath(); g.moveTo(x - s * .3, y - s * .02); g.lineTo(x + s * .24, y - s * .05);
  g.quadraticCurveTo(x + s * .34, y + s * .5, x + s * .27, y + s); g.lineTo(x - s * .31, y + s * .96); g.quadraticCurveTo(x - s * .36, y + s * .45, x - s * .3, y - s * .02); g.fill();
  g.fillStyle = c0; g.beginPath(); g.moveTo(x - s * .32, y - s * .06); g.quadraticCurveTo(x, y - s * .14, x + s * .27, y - s * .07);
  g.quadraticCurveTo(x + s * .32, y + s * .35, x + s * .22, y + s * .7); g.quadraticCurveTo(x - s * .04, y + s * .76, x - s * .3, y + s * .68); g.quadraticCurveTo(x - s * .37, y + s * .3, x - s * .32, y - s * .06); g.fill();
  g.strokeStyle = `rgba(214,222,244,${(.32 - .2 * n).toFixed(3)})`; g.lineWidth = Math.max(1, s * .02); g.beginPath();
  g.moveTo(x - s * .18, y); g.quadraticCurveTo(x - s * .22, y + s * .35, x - s * .16, y + s * .66); g.moveTo(x + s * .08, y - s * .04); g.quadraticCurveTo(x + s * .12, y + s * .3, x + s * .08, y + s * .68); g.stroke();
}

// the far plain at Tus by night (art): sky and stars, low hills on the horizon, the plain falling away to the wall's foot
function tus(F, c, L, T, W) {
  const { bw, bh, vpy, by, x0, x1, P } = L;
  let q = c.createLinearGradient(0, 0, 0, vpy); q.addColorStop(0, '#05060d'); q.addColorStop(.72, '#141424'); q.addColorStop(1, '#2c2330');
  c.fillStyle = q; c.fillRect(0, 0, W, vpy + 1);
  F.stars(c, STARS, W, vpy * .96, T, 1);
  c.fillStyle = '#18121a'; c.beginPath(); c.moveTo(x0 - bw * .5, vpy + 1);
  RIDGE.forEach(([u, h], i) => c.lineTo(mix(x0 - bw * .5, x1 + bw * .6, u), vpy - bh * .11 * h * (i % 3 ? .65 : 1)));
  c.lineTo(x1 + bw * .6, vpy + 1); c.closePath(); c.fill();
  q = c.createLinearGradient(0, vpy, 0, by); q.addColorStop(0, '#3c2e2c'); q.addColorStop(.22, '#251b18'); q.addColorStop(1, '#0f0a08');
  c.fillStyle = q; c.fillRect(0, vpy, W, by - vpy + 1);
  c.fillStyle = 'rgba(190,170,190,.07)'; c.fillRect(0, vpy - 2, W, bh * .035);
  c.strokeStyle = 'rgba(200,170,140,.05)'; c.lineWidth = 1; c.beginPath();
  for (const s of [.18, .3, .44, .6, .78, .95]) { const y = P(0, s)[1]; c.moveTo(x0 - bw, y + (s * 7) % 3); c.lineTo(x1 + bw, y); }
  c.stroke();
}

S.qasida = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.hisn && S.hisn.F; if (!F) return;
    const { glow, manM, label, stars, mixc, rgb } = F;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the hall keeps one screen at the stage's foot
    g.fillStyle = '#0d0907'; g.fillRect(0, 0, W, Hc);
    g.translate(0, oy);
    const key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      st.key = key; st.L = layout(W, H);
      st.wall = [paintWall(F, st.L, 0, W, H, d), paintWall(F, st.L, 1, W, H, d)];
      st.base = [paintBase(F, st.L, 0, W, H, d), paintBase(F, st.L, 1, W, H, d)];
      st.v = layer(W, H, d);
    }
    const L = st.L, { wide, M, bw, bh, vx, by, vpy, P } = L;
    const T = reduced && t === 0 ? 1.3 : t;
    // ----- the hour and the light, from p -----
    const nk = smooth(seg(p, .03, .52));                  // afternoon → night (art)
    const sunK = 1 - smooth(seg(p, .02, .38));            // the sun's light through the arch
    const lampK = smooth(seg(p, .22, .42));               // the lamps lit as it darkens
    const vis = smooth(seg(p, .556, .612)) * (1 - smooth(seg(p, .7, .73)));
    const fl = reduced ? 1 : .9 + .06 * Math.sin(T * 6.1) + .04 * Math.sin(T * 13.7);
    // ----- through the arch: Marw in the afternoon, dusk, night -----
    const k1 = seg(nk, 0, .55), k2 = seg(nk, .55, 1), sky3 = (a, b, c) => mixc(mixc(a, b, k1), c, k2);
    let q = g.createLinearGradient(0, L.apex - bh * .1, 0, vpy);
    q.addColorStop(0, rgb(sky3([128, 128, 146], [74, 50, 72], [8, 10, 22]))); q.addColorStop(1, rgb(sky3([246, 204, 136], [232, 118, 56], [34, 26, 40])));
    g.fillStyle = q; g.fillRect(0, 0, W, vpy + 1);
    stars(g, STARS, W, vpy * .96, T, seg(nk, .62, 1) * (1 - vis));
    const sunX = vx + bw * .12, sunY = mix(vpy - bh * .3, vpy + bh * .06, smooth(seg(p, 0, .4))), sunA = 1 - seg(p, .34, .42);
    if (sunA > 0) {
      g.globalCompositeOperation = 'lighter'; glow(g, sunX, sunY, M * .2, '255,186,110', .5 * sunA); g.globalCompositeOperation = 'source-over';
      g.fillStyle = rgb(mixc([255, 240, 200], [255, 170, 90], k1), sunA); g.beginPath(); g.arc(sunX, sunY, bh * .028, 0, TAU); g.fill();
    }
    const farC = rgb(sky3([150, 112, 90], [76, 40, 40], [14, 11, 14]));
    q = g.createLinearGradient(0, vpy, 0, by); q.addColorStop(0, rgb(sky3([176, 136, 96], [110, 58, 40], [22, 16, 16]))); q.addColorStop(1, rgb(sky3([128, 96, 64], [62, 34, 24], [12, 9, 8])));
    g.fillStyle = q; g.fillRect(0, vpy, W, by - vpy + 1);
    g.fillStyle = farC; // the town beyond: flat roofs and trees (art)
    const xa = vx + L.au0 * bw, xb = vx + L.au1 * bw, aw = xb - xa;
    for (const r of ROOFS) { const x = xa + r.u * aw * 1.2, w = r.w * aw, h = r.h * bh * .09; g.fillRect(x, vpy - h, w, h + 1); }
    for (const tr of TREES) { // poplars, and low orchard trees as clusters of leaves
      const x = xa + tr.u * aw * 1.2, h = tr.h * bh * .12; g.beginPath();
      if (tr.pop) g.ellipse(x, vpy - h * .55, h * .09, h * .55, 0, 0, TAU);
      else for (const [ox, oy, r] of [[-.16, -.2, .13], [.12, -.24, .12], [0, -.36, .12], [.02, -.12, .14]]) { g.moveTo(x + ox * h + r * h, vpy + oy * h * .6); g.arc(x + ox * h, vpy + oy * h * .6, r * h * .6, 0, TAU); }
      g.fill();
    }
    // ----- the hall's back wall, day under night -----
    if (nk < .999) g.drawImage(st.wall[0], 0, 0, W, H);
    if (nk > .001) { g.globalAlpha = nk; g.drawImage(st.wall[1], 0, 0, W, H); g.globalAlpha = 1; }
    // ----- the vision: the wall dissolves from the middle outward onto the far plain at Tus under the night, a gold
    // line on it (the turba scene's line, art); no dome. Painted aside, masked by a soft round edge, laid over the wall
    if (vis > 0) {
      const c = st.v.c; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
      tus(F, c, L, T, W);
      c.globalCompositeOperation = 'destination-in';
      const cx = vx + bw * .05, rr = mix(bw * .2, bw * 1.42, vis); // the wall's corners stay faintly
      q = c.createRadialGradient(cx, vpy, 0, cx, vpy, rr); q.addColorStop(0, '#000'); q.addColorStop(.6, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = q; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
      g.globalAlpha = Math.min(1, vis * 1.5); g.drawImage(st.v.cv, 0, 0, W, H); g.globalAlpha = 1;
      const ln = reduced ? 1 : ease.io(seg(p, .59, .62)), [lx0, ly] = P(-.2, .62), [lx1] = P(.02, .62);
      if (ln > 0) {
        const xe = mix(lx0, lx1, ln), pulse = reduced ? 1 : .82 + .18 * Math.sin(T * 1.6);
        g.globalCompositeOperation = 'lighter'; glow(g, (lx0 + xe) / 2, ly, Math.abs(xe - lx0) * .8 + 10, '243,200,110', .45 * pulse * vis); g.globalCompositeOperation = 'source-over';
        g.strokeStyle = `rgba(243,217,143,${(.95 * pulse * vis).toFixed(3)})`; g.lineWidth = Math.max(1.5, M * .0035); g.beginPath(); g.moveTo(lx0, ly); g.lineTo(xe, ly); g.stroke();
      }
    }
    // ----- the shell and the floor -----
    if (nk < .999) g.drawImage(st.base[0], 0, 0, W, H);
    if (nk > .001) { g.globalAlpha = nk; g.drawImage(st.base[1], 0, 0, W, H); g.globalAlpha = 1; }
    // ----- light: the sun's patch on the floor and its dusty beam; the lamps -----
    g.globalCompositeOperation = 'lighter';
    if (sunK > 0) {
      const sf = mix(1.5, 2.4, seg(p, 0, .36)), du = .14 * (sf - 1), u0 = L.au0 + .03, u1 = L.au1 - .03;
      const A = P(u0, 1), B = P(u1, 1), Cc = P(u1 + du, sf * .9), Dd = P((u0 + u1) / 2 + du, sf), E = P(u0 + du, sf * .9);
      q = g.createLinearGradient(0, A[1], 0, Dd[1]); q.addColorStop(0, `rgba(255,214,150,${(.5 * sunK).toFixed(3)})`); q.addColorStop(1, 'rgba(255,190,120,0)');
      g.fillStyle = q; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...Cc); g.lineTo(...Dd); g.lineTo(...E); g.closePath(); g.fill();
      q = g.createLinearGradient(0, L.apex, 0, by); q.addColorStop(0, `rgba(255,220,160,${(.1 * sunK).toFixed(3)})`); q.addColorStop(1, 'rgba(255,200,140,0)');
      g.fillStyle = q; g.beginPath(); g.moveTo(xa, L.spr); g.lineTo(xb, L.spr); g.lineTo(Cc[0], Cc[1]); g.lineTo(E[0], E[1]); g.closePath(); g.fill();
      for (const m of MOTES) { // dust in the beam
        const yy = mix(L.spr, (A[1] + Dd[1]) / 2, m.v), xx = mix(xa, xb, m.u) + (m.v * (E[0] - xa)) * .8 + (reduced ? 0 : Math.sin(T * m.sp + m.ph) * bw * .02);
        g.fillStyle = `rgba(255,230,180,${(.35 * sunK * (.5 + .5 * Math.sin(T * m.sp * 2 + m.ph))).toFixed(3)})`; g.fillRect(xx, yy - (reduced ? 0 : (T * m.sp * 6) % (bh * .1)), m.r, m.r);
      }
    }
    const lamp = P(-.08, 1.22), lampY = vpy + ((by - bh * .6) - vpy) * 1.22, ceilY = vpy + (L.top - vpy) * 1.22;
    const niche = [vx - bw * .15, by - bh * .35];
    if (lampK > 0) {
      glow(g, lamp[0], lampY + bh * .02, M * .62, '240,160,80', .3 * lampK * fl * (1 - .7 * vis));
      glow(g, lamp[0], lampY, M * .14, '255,210,140', .35 * lampK * fl);
      glow(g, niche[0], niche[1], M * .12, '255,190,110', .3 * lampK * fl * (1 - vis));
    }
    g.globalCompositeOperation = 'source-over';
    // the hanging lamp: its chain from the beams, a brass bowl, the flame (art)
    g.strokeStyle = rgb(mixc([110, 80, 46], [70, 50, 30], nk)); g.lineWidth = 1; g.beginPath(); g.moveTo(lamp[0], ceilY); g.lineTo(lamp[0], lampY - bh * .015); g.stroke();
    g.fillStyle = rgb(mixc([150, 112, 60], [96, 70, 38], nk)); g.beginPath(); g.ellipse(lamp[0], lampY, bh * .028, bh * .011, 0, 0, Math.PI); g.fill();
    g.fillRect(lamp[0] - bh * .028, lampY - bh * .003, bh * .056, bh * .004);
    if (lampK > 0) { g.fillStyle = `rgba(255,226,160,${(lampK * fl).toFixed(3)})`; g.beginPath(); g.ellipse(lamp[0] + bh * .01, lampY - bh * .012, bh * .004, bh * .011, 0, 0, TAU); g.fill(); g.globalAlpha = 1 - vis; g.beginPath(); g.ellipse(niche[0], niche[1] - bh * .01, bh * .003, bh * .009, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
    // ----- the people -----
    const amb = mix(.95, .5, nk), shadow = (x, y, w) => { g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x, y + 1, w, w * .2, 0, 0, TAU); g.fill(); };
    // his seat: a low cushion on the floor, a bolster against the wall (art)
    const sR = 1.18, [rX, rY] = P(-.38, sR), hR = L.k * sR;
    const cu = [P(-.6, 1.1), P(-.17, 1.1), P(-.17, 1.26), P(-.6, 1.26)];
    g.fillStyle = rgb(mixc([86, 30, 30], [34, 14, 14], nk)); g.beginPath(); g.moveTo(...cu[0]); cu.slice(1).forEach((c) => g.lineTo(...c)); g.closePath(); g.fill();
    g.fillStyle = rgb(mixc([120, 46, 40], [48, 20, 18], nk)); g.fillRect(cu[3][0], cu[3][1] - bh * .012, cu[2][0] - cu[3][0], bh * .014);
    g.fillStyle = rgb(mixc([200, 160, 96], [80, 62, 40], nk)); g.fillRect(cu[3][0], cu[3][1] + bh * .002, cu[2][0] - cu[3][0], Math.max(1, bh * .003));
    const bol = P(-.58, 1), bor = P(-.18, 1);
    g.fillStyle = rgb(mixc([96, 36, 34], [38, 15, 15], nk)); g.beginPath(); g.ellipse((bol[0] + bor[0]) / 2, by - bh * .045, (bor[0] - bol[0]) / 2, bh * .05, 0, 0, TAU); g.fill();
    g.strokeStyle = rgb(mixc([200, 160, 96], [80, 62, 40], nk)); g.lineWidth = 1; g.beginPath(); g.ellipse((bol[0] + bor[0]) / 2, by - bh * .045, (bor[0] - bol[0]) / 2 * .96, bh * .045, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    // Di'bil: in from the right, then in his place before the arch to the end («أن لا يبرح من موضعه»)
    const sD = 1.32, inK = reduced ? 1 : ease.io(seg(p, -.04, .055)), [dX, dY] = P(mix(2.6, .3, inK), sD), hD = L.k * sD * .97;
    const dcol = rgb(mixc([46, 33, 24], [17, 12, 9], nk)), drim = `rgba(255,${Math.round(mix(214, 176, nk))},${Math.round(mix(150, 104, nk))},${(.1 + .16 * sunK + .08 * lampK).toFixed(3)})`, dtc = rgb(mixc([176, 156, 122], [76, 62, 46], nk));
    // al-Rida: seated; rises (.714), turns to Di'bil, walks to the door (.738–.778) and goes in
    const rise = p >= .714 && !reduced, wk = ease.io(seg(p, .738, .778)), gone = seg(p, .766, .79);
    const doorX = vx + (L.du0 + L.du1) / 2 * bw, rxW = mix(rX, doorX, wk), ryW = mix(rY, by + 2, wk), rhW = L.k * mix(sR, 1, wk);
    // his hands («يقلّب كفّيه»: holy.js draws sleeves, no hands; the veil is drawn over them, so they stay at its edge or below it)
    const os = reduced ? .6 : Math.sin(T * 2.6), oc = reduced ? .5 : Math.cos(T * 2.6);
    const hk = bell(p, .064, .104), wpK = smooth(seg(p, .248, .262)) * (1 - smooth(seg(p, .296, .308)));
    const pk = smooth(seg(p, .358, .37)) * (1 - smooth(seg(p, .404, .416))), bk = smooth(seg(p, .468, .48)) * (1 - smooth(seg(p, .508, .52)));
    let aL = [-.17, -.1], aR = [mix(.17, .25, hk), mix(-.1, -.28, hk)];
    aL = [mix(aL[0], -.135, wpK), mix(aL[1], -.43, wpK)]; aR = [mix(aR[0], .135, wpK), mix(aR[1], -.43, wpK)]; // both sleeves to the face
    aL = [mix(aL[0], -.15 + .03 * oc, pk), mix(aL[1], -.2 + .03 * os, pk)];
    aR = [mix(aR[0], .15 - .03 * oc, pk), mix(aR[1], -.2 - .03 * os, pk)];
    aR = [mix(aR[0], .36, bk), mix(aR[1], -.36, bk)];
    if (window.Holy && gone < 1) {
      shadow(rxW, ryW, rhW * .3);
      if (!rise) Holy.draw(g, { who: 'rida', pose: 'sit', x: rX, y: rY, h: hR, t: T, amb, arms: [aL, aR] });
      else {
        const tell = bell(p, .716, .742); // «وأمره أن لا يبرح من موضعه»: his sleeve toward Di'bil
        Holy.draw(g, { who: 'rida', pose: wk > 0 && wk < 1 ? 'walk' : 'stand', x: rxW, y: ryW, h: rhW, t: T, phase: (T * .8) % 1, amb, alpha: 1 - gone, arms: tell > 0 ? [[mix(.18, .4, tell), mix(-.45, -.62, tell)]] : undefined });
      }
    }
    // the blessing settles on Di'bil («آمنك الله يوم الفزع الأكبر»): a soft light on him, not a beam from al-Rida
    const blK = bell(p, .47, .53);
    if (blK > 0) { g.globalCompositeOperation = 'lighter'; glow(g, dX, dY - hD * .35, hD * .5, '255,226,160', .3 * blK); g.globalCompositeOperation = 'source-over'; }
    // the servant: out of the door with the purse, refused, back in; out again with the jubba and the purse
    const sS = 1.3, hS = L.k * sS * .92, tX = dX - .28 * (hS + hD) - hD * .02, tY = P(0, sS)[1], dY0 = by + 2, hS0 = L.k * .92;
    let sv = null;
    if (!reduced && p > .796 && p < .9) {
      const out = ease.io(seg(p, .8, .83)), back = ease.io(seg(p, .868, .896));
      const kk = back > 0 ? 1 - back : out;
      sv = { k: kk, dir: back > 0 ? -1 : 1, walk: (out > 0 && out < 1) || (back > 0 && back < 1), a: seg(p, .796, .81) * (1 - seg(p, .884, .898)), arm: back > 0 ? .4 : mix(.4, 1, seg(p, .83, .846)), hold: 'purse' };
    } else if (!reduced && p >= .9) {
      const out = ease.io(seg(p, .9, .932)), stepB = ease.io(seg(p, .962, .99));
      sv = { k: out - stepB * .25, dir: 1, walk: (out > 0 && out < 1) || (stepB > 0 && stepB < 1), a: seg(p, .9, .912), arm: mix(.4, 1, seg(p, .934, .948)) * (1 - stepB * .6), hold: 'both' };
    }
    const giveK = reduced ? 0 : ease.io(seg(p, .946, .962));
    let sHand = null;
    if (sv && sv.a > 0) {
      const x = mix(doorX, tX, sv.k), y = mix(dY0, tY, sv.k), h = mix(hS0, hS, sv.k);
      g.save(); g.globalAlpha = sv.a;
      shadow(x, y, h * .16);
      const scol = rgb(mixc([66, 50, 34], [30, 22, 16], nk)), srim = `rgba(255,190,120,${(.08 + .1 * lampK).toFixed(3)})`;
      manM(g, x, y, h, sv.dir, { pose: sv.walk ? 1 : 0, ph: T * 5, rx: -.012, ry: -.01 }, scol, srim);
      sHand = arm(F, g, x, y, h, sv.dir, 0, sv.arm, .02, scol, srim);
      if (sv.hold === 'both' && giveK <= 0) jubba(g, sHand[0] - h * .02 * sv.dir, sHand[1] + h * .01, h * .3, nk);
      if (sv.hold === 'purse' || giveK <= 0) purse(g, sHand[0], sHand[1], h * .1, nk * .7);
      g.restore();
    }
    // Di'bil: walking in, his greeting bow, his hand for «هاتها», the hand raised while he recites, his hand refusing the
    // purse and asking for a garment, then receiving the jubba and the purse and bowing with them
    const rec = Math.max(...RECITE.map(([a, b]) => win(p, a, b, .008)));
    const refuse = bell(p, .846, .872), ask = bell(p, .866, .89), recv = smooth(seg(p, .938, .952));
    let dk = Math.max(.55 * bell(p, .056, .1), rec, .85 * refuse, .7 * ask, recv * (1 - .35 * smooth(seg(p, .962, .98))));
    const dup = rec > .01 ? .6 * rec : refuse > .01 ? .32 : 0;
    if (reduced) dk = 0;
    const dbow = .2 * bell(p, .05, .085) + .18 * bell(p, .47, .53) + .12 * bell(p, .716, .742) + .16 * smooth(seg(p, .962, .985)) - .06 * refuse;
    shadow(dX, dY, hD * .17);
    manM(g, dX, dY, hD, -1, { pose: !reduced && inK > 0 && inK < 1 ? 1 : 0, ph: T * 5, bow: dbow, tc: dtc, rx: -.012, ry: -.01 }, dcol, drim);
    const dHand = arm(F, g, dX, dY, hD, -1, dbow, dk, dup, dcol, drim);
    if (sv && sv.hold === 'both' && giveK > 0 && sHand) { // the jubba and the purse pass from hand to hand
      const hx = mix(sHand[0], dHand[0], giveK), hy = mix(sHand[1], dHand[1], giveK);
      jubba(g, hx + hD * .02, hy + hD * .01, hD * .3, nk); purse(g, hx, hy, hD * .1, nk * .7);
    }
    // the voice: soft arcs from Di'bil toward al-Rida while he recites (art)
    const hx0 = dX - hD * .02, hy0 = dY - hD * .9, dist = Math.max(40, dX - rX);
    if (rec > 0) for (let j = 0; j < 4; j++) {
      const f = reduced ? (j + 1) / 4.4 : (T * .32 + j / 4) % 1;
      g.strokeStyle = `rgba(243,217,143,${((1 - f) * .36 * rec).toFixed(3)})`; g.lineWidth = 1.3;
      g.beginPath(); g.arc(hx0, hy0, f * dist * .85 + 6, Math.PI * .88, Math.PI * 1.12); g.stroke();
    }
    // ----- his spoken words, cut from the captions; «قبري» over the line on the plain -----
    const fs = Math.max(15, Math.min(26, M * .03)), sayAt = (txt, x, y, size, a) => {
      if (a <= .01) return;
      g.font = `${size.toFixed(1)}px ${FONT.naskh}`; const w = g.measureText(enTr(txt)).width / 2;
      label(g, txt, Math.max(w + 10, Math.min(W - w - 10, x)), y, size, a);
    };
    const hy = rY - hR * .76;
    for (const [txt, a, b] of SAYS) sayAt(txt, rX + hR * .06, hy, fs, reduced ? 0 : win(p, a, b, .008));
    const [qx0, qy] = P(-.2, .62), [qx1] = P(.02, .62);
    sayAt('«قبري»', (qx0 + qx1) / 2, qy - fs * .75, fs * 1.08, (reduced ? 1 : win(p, .652, .706, .008)) * vis);
    // ----- grain and a vignette -----
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(vx, by - bh * .3, M * .3, vx, by - bh * .3, Math.hypot(W, H) * .78);
    q.addColorStop(0, 'rgba(6,4,3,0)'); q.addColorStop(1, 'rgba(6,4,3,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    if (!wide) { q = g.createLinearGradient(0, 0, 0, H * .5); q.addColorStop(0, 'rgba(8,6,4,.5)'); q.addColorStop(1, 'rgba(8,6,4,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H * .5); }
  },
};
})();
