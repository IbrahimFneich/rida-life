(() => {
// ---------- the figure kit: faceless silhouettes, beasts and labels for hisn, eid and turba (S.hisn.F; this file loads first) ----------
// blob/limb/man/manM/SIT/sit/glow/beast/label copied from kazim-life/scenes/sath.js (its kit F, itself from sadiq-life
// and the Kazim draft); veiled/veiledSit/stars from the approved Rida draft (proto/preview/_script.js: person, sitter,
// stars); riderM is ours. Units of man(): a man = 1 = his standing height; y up is negative; facing +x. No face is ever
// drawn; al-Rida is drawn only by Holy.draw (scenes/holy.js, who 'rida'), never by this kit.
const L = (a, b, k) => a + (b - a) * k;
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// a man on foot. pose 0 standing, 1 walking (ph); o.lamp: a hand held out and up (o.up 0..1 raises it; returns its
// point in px); o.bow 0..1 bends him forward from the hips; rim: a light edge laid under the fill, offset (o.rx, o.ry)
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const hx = .02, hy = -.92;
  if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  const up = [], P2 = () => { const q = new Path2D(); up.push(q); return q; };
  blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.14, -.5], [.14, -.5], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
  blob(P2(), [[-.15, -.46], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.46]]);
  P2().arc(hx, hy, .068, 0, TAU);
  blob(P2(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]);
  let lp = null;
  if (o.lamp) { const u = o.up || 0; limb(P2(), [[.06, -.8], [.2, -.7 - u * .14], [.29, -.62 - u * .3]], [.04, .035, .03]); lp = [.3, -.64 - u * .3]; }
  const bow = (o.bow || 0) * .9;
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const paint = (fill) => {
    g.fillStyle = fill; parts.forEach((q) => g.fill(q));
    g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); up.forEach((q) => g.fill(q)); g.restore();
  };
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.016); paint(rim); g.restore(); }
  paint(col);
  g.restore();
  if (!lp) return null;
  const c = Math.cos(bow), sn = Math.sin(bow), ly = lp[1] + .48;
  return [x + (lp[0] * c - ly * sn) * h * dir, y + (lp[0] * sn + ly * c - .48) * h];
}
// man() made to read as a man and not a veiled woman: broad shoulders, a turban wound over the head (the hood hangs as
// its tail) with the turn of its cloth, and a sash, all turning with the bow. o.tc: the turban's own colour.
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
const turbanOf = (g) => {
  g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); // the turban's wound band
  g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); // its crown
};
const clothOf = (g) => {
  g.strokeStyle = 'rgba(160,134,98,.78)'; g.lineWidth = .011; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
};
function manM(g, x, y, h, dir, o, col, rim) {
  const hp = man(g, x, y, h, dir, o, col, rim), sw = o.pose === 1 ? Math.sin(o.ph || 0) : 0;
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(0, -.48); g.rotate((o.bow || 0) * .9); g.translate(0, .48);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); blob(g, SHOULDERS); g.fill();
    turbanOf(g);
    g.restore();
  };
  if (rim) shape(rim, o.rx || 0, o.ry ?? -.016);
  shape(col, 0, 0);
  if (o.tc) { g.fillStyle = o.tc; turbanOf(g); }
  clothOf(g);
  g.fillStyle = '#3a2c1e'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .052); // the sash
  g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,214,150,.18)'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .008);
  g.restore();
  return hp;
}
// a seated man, cross-legged, one Path2D made once and placed by setTransform; h = standing height
const SIT = new Path2D();
blob(SIT, [[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
SIT.moveTo(.072, -.55); SIT.arc(0, -.55, .072, 0, TAU);
SIT.moveTo(.088, -.585); SIT.ellipse(0, -.585, .088, .05, 0, 0, TAU);
const sit = (g, x, y, h, col) => { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = col; g.fill(SIT); g.restore(); };
// a veiled woman standing, and seated (the draft's person and sitter; hh = standing height in px)
function veiled(g, x, y, hh, col) {
  const r = hh * .07;
  g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .16, y);
  g.quadraticCurveTo(x - hh * .14, y - hh * .55, x - r * 1.7, y - hh + r * 3.3);
  g.quadraticCurveTo(x - r * 1.35, y - hh + r * .1, x, y - hh);
  g.quadraticCurveTo(x + r * 1.35, y - hh + r * .1, x + r * 1.7, y - hh + r * 3.3);
  g.quadraticCurveTo(x + hh * .14, y - hh * .55, x + hh * .16, y);
  g.closePath(); g.fill();
}
function veiledSit(g, x, y, hh, col) {
  const r = hh * .072, top = y - hh * .58;
  g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .25, y);
  g.quadraticCurveTo(x - hh * .27, y - hh * .13, x - hh * .14, y - hh * .19);
  g.quadraticCurveTo(x - hh * .16, top + r * 3.2, x - r * 1.6, top + r * 2.5);
  g.quadraticCurveTo(x, top + r * 1.8, x + r * 1.6, top + r * 2.5);
  g.quadraticCurveTo(x + hh * .16, top + r * 3.2, x + hh * .14, y - hh * .19);
  g.quadraticCurveTo(x + hh * .27, y - hh * .13, x + hh * .25, y);
  g.closePath(); g.fill();
  g.beginPath(); g.ellipse(x, top + r * .9, r * 1.35, r * 1.12, 0, 0, TAU); g.fill();
}
// a soft round light, made once per colour, drawn with 'lighter' by the caller
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => { if (r <= 0 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
// a side-on equid (mule by default; horse: shorter ears, longer neck); faces +x, dir -1 mirrors; s = height at the withers
function beast(g, x, y, s, col, dir = 1, T = 0, walk = 0, horse = false) {
  g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  const legH = s * .52, by = -legH - s * .17;
  [[-.32, 0], [-.2, Math.PI], [.2, Math.PI], [.32, 0]].forEach(([lx, ph]) => {
    const sw = walk * Math.sin(T * 6 + ph) * s * .07;
    g.lineWidth = s * .075; g.beginPath(); g.moveTo(lx * s, by + s * .06); g.lineTo(lx * s + sw * .5, -legH * .45); g.stroke();
    g.lineWidth = s * .05; g.beginPath(); g.moveTo(lx * s + sw * .5, -legH * .45); g.lineTo(lx * s + sw, -s * .02); g.stroke();
  });
  g.beginPath(); g.ellipse(0, by, s * .46, s * .2, 0, 0, TAU); g.fill();
  const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * (horse ? .48 : .4);
  g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
  g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
  g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (horse ? .1 : el + .04)); g.stroke(); });
  g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * (horse ? .54 : .5), by + s * (horse ? .36 : .3)); g.stroke();
  g.restore();
}
// a mounted man (a commander, a messenger): a horse, and over its saddle the man's upper body in manM's shape (shoulders,
// wound turban), a leg down the flank. s = the horse's height at the withers; faces dir like beast()
function riderM(g, x, y, s, col, dir, T, walk, rim) {
  beast(g, x, y, s, col, dir, T, walk, true);
  const h = s * 1.15;
  g.save(); g.translate(x + s * .04 * dir, y - s * .86 + .48 * h); g.scale(h * dir, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); limb(g, [[0, -.46], [.07, -.32], [.04, -.16]], [.055, .045, .035]); g.fill(); // a leg down the flank
    g.beginPath(); blob(g, [[-.15, -.44], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.44]]); g.fill();
    g.beginPath(); blob(g, SHOULDERS); g.fill();
    g.beginPath(); g.arc(.02, -.92, .068, 0, TAU); g.fill();
    g.beginPath(); blob(g, [[-.02, -.98], [-.1, -.9], [-.1, -.78], [-.04, -.82], [0, -.89]]); g.fill();
    turbanOf(g);
    g.restore();
  };
  if (rim) shape(rim, -.02, -.012);
  shape(col, 0, 0);
  clothOf(g);
  g.restore();
}
// a canvas label (plain words from the draft, or words cut from a checked caption), with a soft dark shadow under it
function label(g, txt, x, y, size, a, col = '243,217,143', font = FONT.naskh, weight = '', align = 'center') {
  if (a <= .01) return;
  g.font = `${weight}${weight ? ' ' : ''}${size.toFixed(1)}px ${font}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), tx = align === 'center' ? enFit(g, s, x) : x;
  if (window.EN?.on && align === 'right') { const w = g.measureText(s).width; if (w > x - 6) g.font = g.font.replace(/([\d.]+)px/, (m, v) => `${(v * (x - 6) / w).toFixed(1)}px`); } // English runs wider: a right-set label stays inside the frame
  g.fillStyle = `rgba(0,0,0,${(.6 * Math.min(1, a)).toFixed(3)})`; g.fillText(s, tx + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${Math.min(1, a).toFixed(3)})`; g.fillText(s, tx, y);
}
function stars(g, list, w, hh, t, k = 1) {
  if (k <= 0) return;
  for (const s of list) { g.fillStyle = `rgba(232,236,226,${(s.a * k * (.65 + .35 * Math.sin(t * s.sp + s.ph))).toFixed(3)})`; g.fillRect(s.x * w, s.y * hh, s.r, s.r); }
}
const F = { L, mixc, rgb, blob, limb, man, manM, SIT, sit, veiled, veiledSit, glow, beast, riderM, label, stars };

// ---------- الغلاف «حصني»: Nishapur, the grey mule and the litter ('Uyun 2:143 h1, Abu al-Salt; 2:144–145 h4, Ishaq) ----------
// Abu al-Salt: he leaves Nishapur riding a grey mule; men of learning hold its bridle and ask, by his fathers, for a
// hadith he heard from his father; he puts his head out of the litter and narrates from his father Musa b. Ja'far, father
// by father, to the Prophet, from Jibra'il, from God: «من جاء منكم … دخل في حصني ومن دخل في حصني أمن من عذابي». In
// Ishaq b. Rahwayh's report (a Sunni narrator; its chip says so): «لا إله إلا الله حصني فمن دخل حصني أمن من عذابي»,
// and when the mount had passed he called «بشروطها وأنا من شروطها». A pinned cover: the morning runs on scroll progress.
//   -.05–.25 the title; before sunrise; the mule with the closed litter in the square, the men at the bridle
//   .25–.5   caption 1 (Abu al-Salt); .29–.37 the curtains part, his veiled head in the litter's window
//   .5–.74   caption 2 (the saying in Abu al-Salt's words); .5–.68 the names of his fathers rise link by link
//   .76–1    caption 3 (Ishaq): .76–.8 the saying in Ishaq's words lights at the top of the chain; .84–.96 the men let go
//            and the mule passes to the left; .9–.94 «بشروطها، وأنا من شروطها» over the litter, held to the end
//   the sky goes from before dawn to sunrise over -.02–.6
// Invented: the gold links and their thread, the number of men, their raised arms and reins, the town behind, the hour
// and the sun, the litter's shape and curtains, the camera's framing. Canvas words: the eight names and the three labels
// the brief lists, nothing else.
const R = rng(203);
const STARS = Array.from({ length: 120 }, () => ({ x: R(), y: R() ** 1.4, r: .4 + R(), a: .2 + R() * .5, sp: .4 + R() * 1.2, ph: R() * TAU }));
const SKYLINE = Array.from({ length: 11 }, (_, i) => ({ u: i / 11 + R() * .04, w: .07 + R() * .05, h: .35 + R() * .6, dome: R() > .6 }));
const CHAIN = ['موسى بن جعفر', 'جعفر بن محمّد', 'محمّد بن عليّ', 'عليّ بن الحسين', 'الحسين بن عليّ', 'عليّ بن أبي طالب', 'رسول الله ﷺ', 'جبرئيل'];
// the men: u = place in U from the square's centre (three at the bit, three behind them, two by the litter's far side)
const MEN = [-.1, -.21, -.31, -.43, -.54, -.66, .5, .62].map((u, i) => ({ u, h: .31 + ((i * 37) % 5) * .01, up: .35 + R() * .3, dir: u < 0 ? 1 : -1 }));
const bez = (A, B, C, k) => { const m = 1 - k; return [m * m * A[0] + 2 * m * k * B[0] + k * k * C[0], m * m * A[1] + 2 * m * k * B[1] + k * k * C[1]]; };

S.hisn = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0c0906'; g.fillRect(0, 0, W, Hc);
    // a still page lets the stage grow with its stacked captions: the square keeps one screen at the stage's foot
    const H = Math.min(Hc, innerHeight), oy = Hc - H;
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t;
    // ----- the morning, from p (a still page shows the whole report at once, the mule not yet gone) -----
    const rise = mix(.12, 1, smooth(seg(p, -.02, .6)));
    const out = reduced ? 1 : ease.io(seg(p, .29, .37));            // «فأخرج رأسه من العمّاريّة»
    const go = reduced ? 0 : ease.io(seg(p, .84, .96));             // «فلمّا مرّت الراحلة»
    const say = reduced ? 1 : smooth(seg(p, .76, .8));
    const shurut = reduced ? 1 : smooth(seg(p, .9, .94));
    // ----- the layout: the square on the left (desktop) or at the foot (phones) -----
    const U = wide ? Math.min(W * .42, H * .78) : Math.min(W * .95, H * .3);
    const vx = wide ? W * .27 : W * .52, gy = wide ? H * .84 : H * .86; // phones: clear of the dock at the foot
    // ----- the sky, before dawn to sunrise; the town behind (art) -----
    let q = g.createLinearGradient(0, 0, 0, gy);
    q.addColorStop(0, rgb(mixc([9, 7, 8], [30, 24, 30], rise))); q.addColorStop(.6, rgb(mixc([44, 24, 12], [128, 68, 30], rise))); q.addColorStop(1, rgb(mixc([104, 52, 18], [222, 146, 68], rise)));
    g.fillStyle = q; g.fillRect(0, -oy, W, gy + oy);
    stars(g, STARS, W, gy * .5, T, 1 - rise * 1.4);
    const sunx = vx + U * (wide ? .78 : .42), suny = gy - U * (.03 + (wide ? .2 : .36) * rise);
    g.globalCompositeOperation = 'lighter'; glow(g, sunx, suny, U * .9, '255,196,120', .22 + .22 * rise); g.globalCompositeOperation = 'source-over';
    g.fillStyle = `rgba(255,230,176,${(.5 + .45 * rise).toFixed(3)})`; g.beginPath(); g.arc(sunx, suny, U * .042, 0, TAU); g.fill();
    g.fillStyle = rgb(mixc([20, 13, 8], [70, 40, 20], rise));
    for (const b of SKYLINE) { const bx = b.u * W, bw = b.w * W, bh = U * .15 * b.h; g.fillRect(bx, gy - bh, bw + 1, bh); if (b.dome) { g.beginPath(); g.arc(bx + bw / 2, gy - bh, bw * .3, Math.PI, TAU); g.fill(); } }
    q = g.createLinearGradient(0, gy, 0, H); q.addColorStop(0, rgb(mixc([34, 22, 13], [104, 66, 36], rise))); q.addColorStop(1, '#0c0906');
    g.fillStyle = q; g.fillRect(0, gy, W, H - gy + 2);
    // ----- the men of learning at the bridle («قد تعلّقوا بلجام بغلته»), a step behind it: faceless, turbaned; their number is art -----
    const ms = U * .33, mx = vx + U * .2 - go * U * .62;
    const sil = rgb(mixc([7, 5, 4], [30, 19, 12], rise)), rimc = `rgba(255,200,140,${(.1 + .3 * rise).toFixed(3)})`;
    const bitx = mx - ms * .76, bity = gy - ms * .98, hold = go < .12;
    for (let i = MEN.length - 1; i >= 0; i--) {
      const m = MEN[i], px = vx + U * m.u, py = gy - 5 - (i % 3) * 3, ph = U * m.h, grip = i < 3 && hold;
      const hand = manM(g, px, py, ph, m.dir, { lamp: grip, up: m.up, rx: .025 * m.dir, ry: -.012 }, sil, rimc);
      if (hand) { g.strokeStyle = 'rgba(40,24,14,.95)'; g.lineWidth = Math.max(1.2, U * .004); g.beginPath(); g.moveTo(hand[0], hand[1]); g.quadraticCurveTo((hand[0] + bitx) / 2, Math.max(hand[1], bity) + U * .02, bitx, bity); g.stroke(); }
    }
    // ----- the grey mule («بغلةً شهباء») and the litter on it; of him only the veiled head and shoulders in its window -----
    beast(g, mx, gy, ms, rgb(mixc([120, 116, 110], [206, 200, 190], rise)), -1, T, go > 0 && go < 1 && !reduced ? 1 : 0);
    const bx = mx + ms * .04, by = gy - ms * .88, lw = ms * .66, lh = ms * .62;
    g.fillStyle = '#4a2c16'; g.fillRect(bx - lw / 2 - 2, by - ms * .05, lw + 4, ms * .08);
    g.fillStyle = '#17100a'; g.fillRect(bx - lw / 2, by - lh * .56, lw, lh * .54);
    if (window.Holy && out > 0) {
      g.save(); g.beginPath(); g.rect(bx - lw / 2, by - lh * 1.5, lw, lh * 1.46); g.clip();
      Holy.draw(g, { who: 'rida', pose: 'sit', x: bx - lw * .06 * out, y: by + lh * .36, h: lh * 1.4, t: T, amb: .5 + .4 * rise, alpha: out, glow: .5 });
      g.restore();
    }
    const cw = lw / 2 * (1 - out * .86); // the curtains part
    for (const sd of [-1, 1]) {
      const x0 = sd < 0 ? bx - lw / 2 : bx + lw / 2 - cw;
      g.fillStyle = '#7c3f1d'; g.fillRect(x0, by - lh * .56, cw, lh * .54);
      g.fillStyle = 'rgba(243,200,130,.28)'; for (let i = 1; i * 5 < cw; i += 2) g.fillRect(x0 + i * 5, by - lh * .56, 1.5, lh * .54);
    }
    g.fillStyle = '#5c3418'; g.beginPath(); g.moveTo(bx - lw / 2 - 3, by - lh * .54); g.quadraticCurveTo(bx, by - lh * 1.12, bx + lw / 2 + 3, by - lh * .54); g.closePath(); g.fill();
    g.fillRect(bx - lw / 2 - 2, by - lh * .56, 3, lh * .56); g.fillRect(bx + lw / 2 - 1, by - lh * .56, 3, lh * .56);
    // ----- the names of his fathers, link by link, up to the saying (the gold links are art; the names are the report's) -----
    const bx0 = vx + U * .2 + ms * .04, by0 = gy - ms * .88; // the litter where it stood
    const A0 = [bx0 - lw * .1, by0 - lh * 1.2], Z = [vx - U * .34, Math.max(wide ? 74 : gy - U * (window.EN?.on ? 1.08 : 1.2), gy - U * 1.42)], C = [vx + U * .3, mix(A0[1], Z[1], .62)];  // English on a phone: the longer captions end lower, so the chain tops out a little lower
    const fs = Math.max(11, Math.min(15, U * .034)), rr = Math.max(6, Math.min(11, U * .026));
    let last = A0;
    CHAIN.forEach((nm, i) => {
      const k = reduced ? 1 : seg(p, .5 + i * .022, .53 + i * .022); if (k <= 0) return;
      const [x, y] = bez(A0, C, Z, (i + 1) / (CHAIN.length + 3.6));
      g.strokeStyle = `rgba(214,176,86,${(.4 * k).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(x, y); g.stroke();
      g.strokeStyle = `rgba(243,217,143,${(.95 * k).toFixed(3)})`; g.lineWidth = Math.max(1.5, rr * .3); g.beginPath(); g.ellipse(x, y, rr * (i % 2 ? .62 : 1), rr * (i % 2 ? 1 : .62), 0, 0, TAU); g.stroke();
      label(g, nm, x - rr * 1.9, y + fs * .34, fs, k * .95, '235,233,228', FONT.ui, '', 'right');
      last = [x, y];
    });
    // the saying, in Ishaq's words, with caption 3 (Abu al-Salt's words are in caption 2 on the page)
    if (say > 0) {
      const big = Math.max(17, Math.min(30, U * .062));
      g.strokeStyle = `rgba(214,176,86,${(.35 * say).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(Z[0] + U * .04, Z[1] + big * 1.7); g.stroke();
      g.globalCompositeOperation = 'lighter'; glow(g, Z[0], Z[1] - 6, U * .34, '243,200,110', .24 * say); g.globalCompositeOperation = 'source-over';
      label(g, '«لا إله إلّا الله حصني»', Z[0], Z[1], big, say);
      label(g, '«فمن دخل حصني أمن من عذابي»', Z[0], Z[1] + big * 1.25, Math.max(13, Math.min(20, U * .04)), say * .9, '235,233,228');
    }
    const ss = Math.max(14, Math.min(22, U * .046));
    // on the ground under the passing litter: over it, the words would run into the chain's first names
    label(g, '«بشروطها، وأنا من شروطها»', Math.max(bx, ss * 6.2 + 8), gy + Math.max(28, U * (wide ? .07 : .13)), ss, shurut);
    // grain and a vignette
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(vx, gy - U * .3, Math.min(W, H) * .3, vx, gy - U * .3, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(6,4,3,0)'); q.addColorStop(1, 'rgba(6,4,3,.45)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
