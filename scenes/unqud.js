(() => {
// ثلاث حبّات: the first half of Abu al-Salt's account ('Uyun 2:271–273: al-Saduq from seven of his shaykhs ← 'Ali b.
// Ibrahim ← his father ← Abu al-Salt al-Harawi, an Imami chain; al-Najashi: «ثقة صحيح الحديث»). It STOPS at «ومضى الرضا
// عليه السلام». No body is drawn and never pose 'lie': he is last seen walking in at the inner doorway of his house, and
// that room is seen only from the court (its doorway, a curtain, a lamp in a niche on its far wall; no bed in sight). The
// burial instructions, «هذا الفاجر», his son at the bedside, the foam and the washing onward are in the prose only.
// al-Rida only by Holy.draw (who 'rida'); his son only by Holy.draw (who 'jawad'), a youth at 0.8 of his father's height
// (the report says «شابّ»), never `child`; al-Ma'mun only from behind (khudra.js's mamun(), copied: a plain wound turban,
// no cap, no crown); Abu al-Salt and al-Ma'mun's servant faceless men (S.hisn.F.manM). The grapes are plain grapes. Words
// on the canvas: «قبر هارون» (cut from the first caption) and the count ١ ٢ ٣ (art).
//   A  -.05–.23  the domed room with Harun's grave (turba.js's look: cut away, night, its lamp). He stands outside its door
//                and sends Abu al-Salt in; four times Abu al-Salt goes in and brings soil: by the door, by the foot, by the
//                head (each smelled and thrown away), and the fourth from the qibla side, where turba draws his line (kept)
//   B  .23–.36   his house next morning: the court, his mihrab in its wall; he sits waiting, his cloak off; al-Ma'mun's
//                servant comes in at the gate; he rises in his cloak («فلبس نعله ورداءه») and goes, Abu al-Salt after him
//   C  .36–.612  al-Ma'mun's hall: al-Ma'mun from behind, the tray of grapes and fruit, the half-eaten bunch in his hand;
//                .37–.43 he comes in and sits; .465 the bunch handed over; .485 set down («تعفيني»); .5–.53 al-Ma'mun takes
//                it, eats from it, hands it back; .54–.572 three grapes, ١ ٢ ٣; .574 thrown down; .58 he rises and draws a
//                fold of his cloak over his turban («مغطّى الرأس»); .59–.61 he goes out, Abu al-Salt after him
//   D  .612–1.05 the court again, afternoon into dusk: .618–.665 he comes in with his head covered and goes in at the inner
//                doorway; .665–.68 the gate swings shut; Abu al-Salt alone; .705 the youth by the shut gate (the gate never
//                opens for him); Abu al-Salt hurries to him; .795–.842 the youth goes in to his father, Abu al-Salt after
//                him; .85– the empty court, the doorway, the lamp: its flame stills (.9–.96) and does not go out
// Invented (art): the night of A, its lamp, stars and mountain (turba's), the room cut away, where the four spots lie and
// that the fourth is where turba draws the line, Abu al-Salt's path, the thrown soil; the court, its walls, paving, rug,
// trees and mountain, the mihrab in the court wall, the gate and the inner doorway in one wall, the hours (morning;
// afternoon into dusk), the servant's bow; the hall, its windows, light, carpet, columns, cushions and door, the two seats
// across the tray, the fruit, al-Ma'mun's turned head and arm, the gestures of declining and eating, the bunch's fall onto
// the tray; the fold of the cloak over the turban, the youth's place by the gate, the curtain, the lamp in its niche and
// its stilling, the slow push in at the end.
const R = rng(271);
const STARS = Array.from({ length: 150 }, () => ({ x: R(), y: R() ** 1.3, r: .4 + R(), a: .2 + R() * .5, sp: .5 + R(), ph: R() * TAU }));
const SPRAY = Array.from({ length: 18 }, () => [-.15 - R() * .45, -.2 - R() * .35, .5 + R() * .9]); // the thrown soil: vx, vy (h per unit), size
const MOTES = Array.from({ length: 46 }, () => ({ x: -4 + R() * 8, y: .3 + R() * 3.4, z: 3 + R() * 4.8, sp: .1 + R() * .2, ph: R() * TAU, r: .6 + R() * .9 }));
const HMOTES = Array.from({ length: 40 }, () => ({ u: R(), v: R(), w: R(), sp: .1 + R() * .2, ph: R() * TAU }));
// a bunch of grapes in units of its length (stalk at 0,0, hanging down); `gone` were eaten before we see it
const GR = (() => {
  const r = rng(272), out = [];
  for (let row = 0; row < 8; row++) {
    const y = .17 + row * .102, w = .52 * (1 - row / 9) ** .8, n = Math.max(1, Math.round(5.2 - row * .62));
    for (let i = 0; i < n; i++) { const u = n === 1 ? 0 : (i / (n - 1) - .5) * w; out.push({ x: u + (r() - .5) * .05, y: y + (r() - .5) * .04, r: .074 + r() * .012, e: r() }); }
  }
  out.forEach((q) => { q.gone = (q.y < .56 && q.x < .06) || q.e < .1; }); // «قد أكل بعضه وبقي بعضه»
  return out;
})();
const THREE = GR.map((q, i) => i).filter((i) => !GR[i].gone).sort((a, b) => (GR[b].y + GR[b].x * .4) - (GR[a].y + GR[a].x * .4)).slice(1, 4); // the three he eats
const OTHER = Array.from({ length: 3 }, () => GR.map((q) => R() < .3)); // the bunches lying on the tray (different gaps)

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const poly = (q, pts) => { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); };
const fillPoly = (q, pts, fs) => { q.beginPath(); poly(q, pts); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, col) => { q.strokeStyle = col; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const lin = (q, x0, y0, x1, y1, stops) => { const gr = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r0, r1, stops) => { const gr = q.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const bell = (k) => Math.sin(c01(k) * Math.PI);
const lerp2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
function grainOver(q, W, H, a) {
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = a; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore();
}
// a pool of light on the floor (y = 0) around (x, z), flattened by the perspective (rawda.js)
function pool(q, C, x, z, r, col, a) {
  const [cx, cy] = C.P(x, 0, z), rx = C.f * r / z, ry = Math.max(1, (C.P(x, 0, z - r * .8)[1] - C.P(x, 0, z + r * .8)[1]) / 2);
  q.save(); q.translate(cx, cy); q.scale(1, ry / rx);
  q.fillStyle = rad(q, 0, 0, 0, rx, [[0, `rgba(${col},${a})`], [1, `rgba(${col},0)`]]); q.fillRect(-rx, -rx, rx * 2, rx * 2);
  q.restore();
}
// a column (round shaft, capital, base) on the floor at (x, z) (rawda.js)
function column(q, C, x, z, top, lit, dark) {
  const { P, f } = C, w = f * .25 / z, [cx, y0] = P(x, 0, z), y1 = P(x, top, z)[1];
  q.fillStyle = lin(q, cx - w, 0, cx + w, 0, [[0, lit], [.45, '#4a3424'], [1, dark]]); q.fillRect(cx - w, y1, w * 2, y0 - y1);
  q.fillStyle = '#7c6248'; q.fillRect(cx - w * 1.45, y1 - f * .3 / z, w * 2.9, f * .3 / z);
  q.fillStyle = 'rgba(0,0,0,.35)'; q.fillRect(cx - w * 1.45, y1 - f * .02 / z, w * 2.9, f * .05 / z);
  q.fillStyle = '#5e4836'; q.fillRect(cx - w * 1.3, y0 - f * .22 / z, w * 2.6, f * .22 / z);
}
// one pinhole camera in metres (x across, y up, z away) for the court and the hall
function cam(W, H) {
  const wide = W > 640, f = wide ? Math.min(W * .56, H * .95) : Math.min(W * 1.15, H * .55);
  const vx = wide ? W * .32 : W * .5, vy = wide ? H * .45 : H * .64;
  return { wide, f, vx, vy, P: (x, y, z) => [vx + f * x / z, vy - f * (y - 1.6) / z] };
}

// ---------- the people's own pieces ----------
// al-Ma'mun from behind, seated: khudra.js's mamun() (its body and turban, copied so the site has one al-Ma'mun), with an
// arm: a sleeve from his right shoulder to the hand point (hx, hy in px) when hand is given; turn > 0 turns his head left
function mamun(F, g, x, y, h, turn, col, tc, rim, hand) {
  const MB = [[-.37, 0], [-.36, -.08], [-.29, -.15], [-.245, -.26], [-.235, -.36], [-.225, -.42], [-.19, -.46], [-.1, -.485], [.1, -.485], [.19, -.46], [.225, -.42], [.235, -.36], [.245, -.26], [.29, -.15], [.36, -.08], [.37, 0]];
  const hx = -turn * .035;
  g.save(); g.translate(x, y); g.scale(h, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); F.blob(g, MB); g.fill();
    g.beginPath(); g.ellipse(hx * .5, -.49, .065, .035, 0, 0, TAU); g.fill();
    g.beginPath(); g.arc(hx, -.548, .07, 0, TAU); g.fill();
    g.restore();
  };
  if (rim) shape(rim, -.014, -.009);
  shape(col, 0, 0);
  g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = .009; g.beginPath();
  g.moveTo(-.02, -.47); g.quadraticCurveTo(-.05, -.25, -.08, -.02); g.moveTo(.09, -.45); g.quadraticCurveTo(.13, -.22, .17, -.02); g.moveTo(-.13, -.43); g.quadraticCurveTo(-.2, -.2, -.24, -.02); g.stroke();
  if (hand) { // the sleeve, a shade lighter than his back so it reads against it
    const ex = (hand[0] - x) / h, ey = (hand[1] - y) / h, sx = .19, sy = -.43;
    g.beginPath(); F.limb(g, [[sx, sy], [mix(sx, ex, .55) + .03, mix(sy, ey, .55) + .02], [ex, ey]], [.05, .04, .03]);
    g.fillStyle = rim || col; g.fill(); g.save(); g.translate(.006, .004); g.fillStyle = col; g.fill(); g.restore();
  }
  g.fillStyle = tc;
  g.beginPath(); g.ellipse(hx, -.585, .096, .056, -turn * .1, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(hx + .004, -.622, .066, .036, -turn * .1, 0, TAU); g.fill();
  g.beginPath(); F.limb(g, [[hx + .03, -.565], [hx + .045, -.5], [hx + .05, -.41]], [.028, .024, .017]); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = .008;
  for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(hx, -.572 - k * .018, .088 - k * .006, .03, -turn * .1, .15, Math.PI - .15); g.stroke(); }
  g.restore();
}
// «مغطّى الرأس»: holy.js cannot cover the head, so a fold of his cloak is laid over the turban, placed on Holy's head
// (hd = {x, y, r}); it falls to the shoulders outside the veil, which stays in front
const NIGHT = [6, 7, 12];
function fold(g, hd, amb, a) {
  if (!hd || a <= 0 || !window.Holy) return;
  const P0 = Holy.PAL.rida.cloak.map((s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16))), k = (1 - Math.max(.18, Math.min(1, amb))) * .9;
  const [c0, c1] = P0.map((c) => c.map((v, i) => Math.round(v + (NIGHT[i] - v) * k)));
  const { x, y, r } = hd;
  g.save(); g.globalAlpha *= a; g.beginPath();
  g.moveTo(x - r * 1.8, y + r * 2.5);
  g.bezierCurveTo(x - r * 1.85, y + r * .9, x - r * 1.7, y - r * .5, x - r * 1.3, y - r * 1.1);
  g.quadraticCurveTo(x, y - r * 1.95, x + r * 1.3, y - r * 1.1);
  g.bezierCurveTo(x + r * 1.7, y - r * .5, x + r * 1.85, y + r * .9, x + r * 1.8, y + r * 2.5);
  g.lineTo(x + r * 1.45, y + r * 2.5);
  g.bezierCurveTo(x + r * 1.42, y + r * 1.2, x + r * 1.3, y + r * .1, x + r * 1.05, y - r * .42);
  g.quadraticCurveTo(x, y - r * .95, x - r * 1.05, y - r * .42);
  g.bezierCurveTo(x - r * 1.3, y + r * .1, x - r * 1.42, y + r * 1.2, x - r * 1.45, y + r * 2.5);
  g.closePath();
  const q = g.createLinearGradient(x - r * 1.8, 0, x + r * 1.8, 0); q.addColorStop(0, `rgb(${c0})`); q.addColorStop(1, `rgb(${c1})`);
  g.fillStyle = q; g.fill();
  g.strokeStyle = `rgba(255,214,150,${(.35 * Math.min(1, k * 1.1 + .2)).toFixed(3)})`; g.lineWidth = Math.max(.7, r * .07); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = Math.max(.5, r * .06); g.beginPath(); // a fold in it
  g.moveTo(x - r * .9, y - r * 1.35); g.quadraticCurveTo(x - r * 1.45, y - r * .2, x - r * 1.6, y + r * 1.6);
  g.moveTo(x + r * .8, y - r * 1.4); g.quadraticCurveTo(x + r * 1.4, y - r * .3, x + r * 1.55, y + r * 1.4); g.stroke();
  g.restore();
}
// Holy's head for a standing or walking figure, with stand()'s bob (holy.js), so the fold rides with the head
const headAt = (x, y, h, walking, phase) => { const r = h * .072, b = walking ? Math.abs(Math.sin(phase * TAU)) * h * .012 : 0; return { x, y: y - b - h + r * 1.25, r }; };
// a bunch of grapes hanging from (x, y); s its length in px; ang tilts it; eat = how many of THREE are gone; skip: a gap list
function bunch(g, x, y, s, ang, eat = 0, skip = null) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.lineCap = 'round'; g.strokeStyle = '#7a6a3a'; g.lineWidth = .03;
  g.beginPath(); g.moveTo(-.02, -.08); g.quadraticCurveTo(.03, .3, 0, .92); g.stroke();
  g.lineWidth = .013; g.strokeStyle = '#8a7a48';
  for (const q of GR) { g.beginPath(); g.moveTo(q.x * .25, q.y - .06); g.lineTo(q.x, q.y); g.stroke(); }
  const gone = (q, i) => (skip ? skip[i] : q.gone) || THREE.indexOf(i) > -1 && THREE.indexOf(i) < eat;
  GR.forEach((q, i) => {
    if (gone(q, i)) { g.fillStyle = '#6e5e34'; g.beginPath(); g.arc(q.x, q.y, .018, 0, TAU); g.fill(); return; } // a bare stem
    const gr = g.createRadialGradient(q.x - q.r * .35, q.y - q.r * .4, q.r * .1, q.x, q.y, q.r);
    gr.addColorStop(0, '#8e5272'); gr.addColorStop(.45, '#4e1c3c'); gr.addColorStop(1, '#22091a');
    g.fillStyle = gr; g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.fill();
  });
  g.restore();
}
const soil = (g, x, y, s) => { // a handful of earth
  g.fillStyle = '#4e3524'; g.beginPath(); g.ellipse(x, y, s, s * .55, 0, Math.PI, TAU); g.fill();
  g.fillStyle = 'rgba(190,150,110,.5)'; for (let i = 0; i < 4; i++) g.fillRect(x - s * .6 + i * s * .35, y - s * (.15 + (i % 2) * .2), Math.max(.8, s * .12), Math.max(.8, s * .12));
};

// ---------- A: the domed room with Harun's grave (turba.js's look) ----------
function frameA(g, Fk, p, T, W, H, oy) {
  const { glow, manM, label, stars, rgb } = Fk;
  const wide = W > 640, M = Math.min(W, H), py = wide ? H * .82 : H * .88, vx = wide ? W * .255 : W * .37, HW = wide ? Math.min(W * .42, M * .86) : W * .62, DY = Math.min(M * .24, HW * .29);
  const x0 = vx - HW / 2, x1 = vx + HW / 2, wt = py - M * .4, wall = M * .03;
  let q = g.createLinearGradient(0, 0, 0, oy + py); q.addColorStop(0, '#07060a'); q.addColorStop(.7, '#1d1320'); q.addColorStop(1, '#5a2c18');
  g.fillStyle = q; g.fillRect(0, 0, W, oy + py);
  g.save(); g.translate(0, oy);
  stars(g, STARS, W, py * .55, T);
  g.fillStyle = '#150e0c'; g.beginPath(); g.moveTo(x0 - M * .5, py); g.lineTo(x0 - M * .12, py - M * .5); g.lineTo(x0 + M * .06, py - M * .42); g.lineTo(x0 + M * .3, py - M * .58); g.lineTo(x0 + M * .62, py); g.closePath(); g.fill();
  q = g.createLinearGradient(0, py, 0, H); q.addColorStop(0, '#2a1a10'); q.addColorStop(1, '#0c0906');
  g.fillStyle = q; g.fillRect(0, py, W, H - py + 2);
  g.fillStyle = '#120c09'; g.fillRect(x0, wt, HW, py - wt);
  g.beginPath(); g.ellipse(vx, wt, HW * .3, DY, 0, Math.PI, TAU); g.fill();
  const lampx = vx + HW * .04, lampy = wt + M * .06, fl = reduced ? 1 : .92 + .08 * Math.sin(T * 5.3);
  g.globalCompositeOperation = 'lighter'; glow(g, lampx, lampy, M * .55, '240,170,90', .28 * fl); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(120,84,44,.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(lampx, wt - DY * .83); g.lineTo(lampx, lampy); g.stroke();
  g.fillStyle = `rgba(255,214,150,${(.9 * fl).toFixed(3)})`; g.beginPath(); g.arc(lampx, lampy, M * .009, 0, TAU); g.fill();
  g.strokeStyle = '#4a2f1c'; g.lineWidth = wall; g.beginPath(); g.ellipse(vx, wt, HW * .3, DY, 0, Math.PI, TAU); g.stroke();
  g.fillStyle = '#4a2f1c'; g.fillRect(x0 - wall, wt - wall / 2, HW * .2 + wall * 1.5, wall); g.fillRect(x1 - HW * .2 - wall / 2, wt - wall / 2, HW * .2 + wall * 1.5, wall);
  g.fillRect(x0 - wall, wt, wall, py - wt);
  g.fillRect(x1, wt, wall, (py - wt) * .34);
  g.fillStyle = '#0c0806'; g.beginPath(); g.moveTo(x0, py); g.lineTo(x0, py - M * .2); g.quadraticCurveTo(x0 + M * .035, py - M * .25, x0 + M * .05, py - M * .2); g.lineTo(x0 + M * .05, py); g.closePath(); g.fill();
  const gxx = vx + HW * .2, gw = HW * .2, gh = M * .06;
  g.fillStyle = '#231813'; g.fillRect(gxx - gw / 2, py - gh, gw, gh); g.fillStyle = '#35241b'; g.fillRect(gxx - gw / 2 - 3, py - gh - 4, gw + 6, 5);
  label(g, 'قبر هارون', gxx, py + Math.max(15, Math.min(22, M * .034)), Math.max(11, Math.min(14, M * .022)), .75, '162,156,150', FONT.ui);
  // the four places the soil comes from: by the door, by the foot, by the head (the report's), the fourth on the qibla side
  // where turba.js draws his line (art)
  const lx0 = gxx - gw / 2 - HW * .05, lx1 = lx0 - gw * .9;
  const SPOT = [x1 - HW * .08, gxx + gw / 2 + HW * .03, gxx - gw / 2 - HW * .025, (lx0 + lx1) / 2];
  const fh = M * (wide ? .21 : .27), RX = x1 + fh * .72, SX0 = x1 + fh * .1, salH = fh * .92, mk0 = Math.max(3, fh * .05);
  const S0 = (i) => .04 + i * .042;
  SPOT.forEach((sx, i) => { // the scooped earth where a handful was taken
    if (p < S0(i) + .019 && !reduced) return;
    g.fillStyle = 'rgba(12,8,5,.5)'; g.beginPath(); g.ellipse(sx, py + 1.5, mk0, mk0 * .3, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(150,110,70,.25)'; g.beginPath(); g.ellipse(sx + mk0 * .25, py + 2.5, mk0 * .6, mk0 * .18, 0, 0, Math.PI); g.fill();
  });
  // where the trip is: Abu al-Salt's place and pose, the soil, his arm
  const HANG = [-.17, -.38], POINT = [-.36, -.6], RECV = [-.25, -.5], NOSE = [-.05, -.84], THROW = [-.42, -.36], KEEP = [-.15, -.56];
  let sX = SX0, sDir = 1, sWalk = false, sDist = 0, bow = 0, carry = false, up = .12, arm = HANG, heap = null, spray = null;
  const pt = seg(p, -.01, .02) * (1 - seg(p, .028, .04));
  arm = lerp2(HANG, POINT, ease.io(pt));
  if (reduced) arm = KEEP;
  for (let i = 0; i < 4 && !reduced; i++) {
    const s = S0(i); if (p < s) break;
    const sp = SPOT[i] + fh * .16, kin = ease.io(seg(p, s, s + .013)), kout = ease.io(seg(p, s + .019, s + .032));
    if (p < s + .019) { sX = mix(SX0, sp, kin); sDir = -1; sWalk = kin > 0 && kin < 1; sDist = kin * (SX0 - sp); bow = .6 * bell(seg(p, s + .013, s + .019)); }
    else { sX = mix(sp, SX0, kout); sDir = 1; sWalk = kout > 0 && kout < 1; sDist = kout * (SX0 - sp); carry = p < s + .035; }
    const give = seg(p, s + .032, s + .035), smell = ease.io(seg(p, s + .035, s + .038)), thr = ease.io(seg(p, s + .038, s + .042)), back = ease.io(seg(p, s + .042, s + .05));
    if (p >= s + .032) {
      up = .12 + .3 * bell(give);
      arm = lerp2(HANG, RECV, ease.io(give));
      if (smell > 0) arm = lerp2(RECV, NOSE, smell);
      if (thr > 0) arm = lerp2(NOSE, i < 3 ? THROW : KEEP, thr);
      if (back > 0 && i < 3) arm = lerp2(THROW, HANG, back);
      heap = give < 1 ? ['g', give] : (i === 3 || thr === 0) ? ['r'] : null;
      if (i < 3 && p > s + .038 && p < s + .052) spray = seg(p, s + .038, s + .052);
    }
  }
  const sal = rgb([26, 18, 14]), srim = 'rgba(255,200,140,.3)';
  const hp = manM(g, sX, py, salH, sDir, { pose: sWalk ? 1 : 0, ph: sDist / fh * 9, bow, lamp: carry || (heap && heap[0] === 'g'), up, rx: -.02, ry: -.012 }, sal, srim);
  const amb = .5, rh = window.Holy ? Holy.draw(g, { who: 'rida', pose: 'stand', x: RX, y: py, h: fh, t: T, amb, arms: [arm] }) : null;
  const hand = [RX + arm[0] * fh, py + arm[1] * fh], hs = Math.max(3, fh * .045);
  if (reduced) soil(g, hand[0], hand[1] - hs * .2, hs);
  else if (carry && hp) soil(g, hp[0], hp[1] - hs * .3, hs);
  else if (heap && heap[0] === 'g' && hp) { const k = ease.io(heap[1]); soil(g, mix(hp[0], hand[0], k), mix(hp[1], hand[1], k) - hs * .3, hs); }
  else if (heap) soil(g, hand[0], hand[1] - hs * .2, hs);
  if (spray !== null) { // thrown away: the earth falls and settles
    g.fillStyle = `rgba(92,66,44,${(1 - spray * .8).toFixed(3)})`;
    for (const [vx0, vy0, sz] of SPRAY) { const x = hand[0] + vx0 * fh * spray, y = Math.min(py, hand[1] + vy0 * fh * spray + fh * 1.1 * spray * spray); g.fillRect(x, y, sz * fh * .012 + .8, sz * fh * .012 + .8); }
  }
  q = g.createRadialGradient(vx, py - fh * .5, M * .3, vx, py - fh * .5, Math.hypot(W, H) * .75);
  q.addColorStop(0, 'rgba(5,4,6,0)'); q.addColorStop(1, 'rgba(5,4,6,.45)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.restore();
  return rh;
}

// ---------- the court of his house (B in the morning, D from afternoon into dusk) ----------
const CXW = 4.2, ZB = 8.2, ZN = 2.2, YW = 4.2, ZIN = ZB + 3.5;
const GATE = [-3.55, -2.05, 2.7], MIH = [-1.05, .15, 1.72, 2.35], DOOR = [1.6, 2.8, 2.3], LAMPP = [3.35, 1.42, ZIN - .06];
const MTN = (x) => 880 + 190 * Math.sin(x * .0011 + 1.3) + 120 * Math.sin(x * .0037 + .4) + 50 * Math.sin(x * .011 + 2); // metres at 3 km (art)
const TREES = [[-15, 31, 13, 1.5], [-10.5, 35, 12, 1.3], [-6, 26, 11, 3.2], [4.5, 30, 14, 1.5], [8.5, 24, 9.5, 3.4], [13, 34, 12, 1.3], [-20, 38, 10, 3.4], [1.2, 40, 13, 1.4]];
const gatePts = (P) => [P(GATE[0], 0, ZB), P(GATE[0], GATE[2], ZB), P(GATE[1], GATE[2], ZB), P(GATE[1], 0, ZB)];
const doorPts = (P) => [P(DOOR[0], 0, ZB), P(DOOR[0], DOOR[2], ZB), P(DOOR[1], DOOR[2], ZB), P(DOOR[1], 0, ZB)];
const mihPts = (P, z = ZB, ins = 0) => {
  const a = MIH[0] + ins, b = MIH[1] - ins, m = (a + b) / 2, out = [P(a, 0, z), P(a, MIH[2], z)];
  for (let i = 1; i <= 8; i++) { const t = i / 8 * Math.PI / 2; out.push(P(mix(a, m, 1 - Math.cos(t)), MIH[2] + (MIH[3] - ins - MIH[2]) * Math.sin(t), z)); }
  for (let i = 7; i >= 0; i--) { const t = i / 8 * Math.PI / 2; out.push(P(mix(b, m, 1 - Math.cos(t)), MIH[2] + (MIH[3] - ins - MIH[2]) * Math.sin(t), z)); }
  out.push(P(b, 0, z));
  return out;
};
function paintCourt(W, H, d, C, dusk) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(dusk ? 2732 : 2731), { P, f, vx, vy } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  const top = P(0, YW, ZB)[1];
  // the sky over the court
  q.fillStyle = lin(q, 0, 0, 0, top + f * .05, dusk ? [[0, '#0d1230'], [.45, '#2a2850'], [.78, '#74465a'], [1, '#d4865a']] : [[0, '#56789e'], [.5, '#97b3c8'], [.86, '#e2d4b4'], [1, '#f2dcae']]);
  q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'lighter';
  q.fillStyle = rad(q, dusk ? W * .9 : vx - f * .6, top, 0, f * .9, [[0, dusk ? 'rgba(255,150,90,.35)' : 'rgba(255,236,190,.4)'], [1, 'rgba(255,200,140,0)']]); q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'source-over';
  // the mountain beyond (turba's, art), in haze
  q.beginPath(); q.moveTo(0, H);
  for (let X = 0; X <= W + 4; X += 4) { const xm = (X - vx) * 3000 / f; q.lineTo(X, vy - f * (MTN(xm) - 1.6) / 3000); }
  q.lineTo(W, H); q.closePath(); q.fillStyle = dusk ? '#3a2e44' : '#9aa4b0'; q.fill();
  q.fillStyle = lin(q, 0, vy - f * .45, 0, top, [[0, dusk ? 'rgba(212,134,90,0)' : 'rgba(242,220,174,0)'], [1, dusk ? 'rgba(212,134,90,.25)' : 'rgba(242,220,174,.45)']]); q.fillRect(0, 0, W, top);
  // trees beyond the wall (art): crowns of leaf clusters, lit from the sky's bright side
  for (const [x, z, h, w] of TREES) {
    const [bx, by] = P(x, 0, z), s = f / z, tall = w < 2, n = tall ? 17 : 14;
    const dark = dusk ? '#221d2c' : '#4c5a40', mid = dusk ? '#2c2636' : '#64744e', hi = dusk ? 'rgba(170,110,110,.16)' : 'rgba(226,220,160,.4)';
    const blobs = Array.from({ length: n }, (_, i) => { const k = i / (n - 1); return tall ? [(r() - .5) * w * .6, mix(.3, .95, k) * h, w * (1.1 - .65 * k) * (.8 + r() * .3)] : [(r() - .5) * w * 1.5, mix(.42, .9, r()) * h, w * (.38 + r() * .4)]; });
    q.strokeStyle = dark; q.lineWidth = Math.max(1, s * .25); q.beginPath(); q.moveTo(bx, by - h * .1 * s); q.lineTo(bx, by - h * .5 * s); q.stroke();
    for (const [dx, y, rr] of blobs) { q.fillStyle = dark; q.beginPath(); q.ellipse(bx + dx * s, by - y * s, rr * s, rr * s * (tall ? 1.6 : .85), 0, 0, TAU); q.fill(); }
    for (const [dx, y, rr] of blobs) { q.fillStyle = mid; q.beginPath(); q.ellipse(bx + (dx - rr * .2) * s, by - (y + rr * .15) * s, rr * .7 * s, rr * .7 * s * (tall ? 1.2 : .8), 0, 0, TAU); q.fill(); }
    for (const [dx, y, rr] of blobs.filter((b, i) => i % 3 === 0)) { q.fillStyle = hi; q.beginPath(); q.ellipse(bx + (dx - rr * .35) * s, by - (y + rr * .35) * s, rr * .35 * s, rr * .3 * s, 0, 0, TAU); q.fill(); }
  }
  // the side walls
  const sideL = [P(-CXW, 0, ZN), P(-CXW, YW, ZN), P(-CXW, YW, ZB), P(-CXW, 0, ZB)], sideR = [P(CXW, 0, ZN), P(CXW, YW, ZN), P(CXW, YW, ZB), P(CXW, 0, ZB)];
  fillPoly(q, sideL, lin(q, P(-CXW, 0, ZB)[0], 0, 0, 0, dusk ? [[0, '#2a2636'], [1, '#17141f']] : [[0, '#a68a68'], [1, '#76604a']]));
  fillPoly(q, sideR, lin(q, P(CXW, 0, ZB)[0], 0, W, 0, dusk ? [[0, '#342e40'], [1, '#1c1824']] : [[0, '#d8c098'], [1, '#b59c78']]));
  // the back wall, with the gate and the inner doorway cut through it
  const back = [P(-CXW, 0, ZB), P(-CXW, YW, ZB), P(CXW, YW, ZB), P(CXW, 0, ZB)];
  q.beginPath(); poly(q, back); poly(q, gatePts(P)); poly(q, doorPts(P));
  q.fillStyle = lin(q, 0, top, 0, P(0, 0, ZB)[1], dusk ? [[0, '#3c3548'], [1, '#262030']] : [[0, '#ead2a6'], [.6, '#cdb28a'], [1, '#a88e6c']]); q.fill('evenodd');
  q.save(); q.beginPath(); poly(q, back); q.clip();
  for (let i = 0; i < 80; i++) { // the plaster, mottled
    const x = mix(back[0][0], back[3][0], r()), y = mix(back[1][1], back[0][1], r()), rr = f * (.03 + r() * .1), a = .04 + r() * .06;
    q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(255,240,214,${a})` : `rgba(60,40,30,${a})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  q.restore();
  fillPoly(q, [P(-CXW, YW - .22, ZB), P(-CXW, YW, ZB), P(CXW, YW, ZB), P(CXW, YW - .22, ZB)], dusk ? '#2c2230' : '#8a6a4a'); // the coping
  fillPoly(q, [P(-CXW, YW - .22, ZN), P(-CXW, YW, ZN), P(-CXW, YW, ZB), P(-CXW, YW - .22, ZB)], dusk ? '#241c28' : '#7a5c40');
  fillPoly(q, [P(CXW, YW - .22, ZN), P(CXW, YW, ZN), P(CXW, YW, ZB), P(CXW, YW - .22, ZB)], dusk ? '#2c2230' : '#8a6a4a');
  // a timber course across the wall, the rafter ends under the coping, a dado of fired brick (art)
  fillPoly(q, [P(-CXW, 3.0, ZB), P(-CXW, 3.12, ZB), P(CXW, 3.12, ZB), P(CXW, 3.0, ZB)], dusk ? '#221a24' : '#6a4a30');
  line(q, P(-CXW, 3.12, ZB), P(CXW, 3.12, ZB), Math.max(.6, f * .01 / ZB), dusk ? 'rgba(120,110,140,.25)' : 'rgba(255,236,200,.5)');
  for (let x = -CXW + .3; x < CXW; x += .62) { const [a0, b0] = P(x, 3.86, ZB), u = f * .1 / ZB; q.fillStyle = dusk ? '#1a1420' : '#5a3c24'; q.fillRect(a0 - u / 2, b0 - u / 2, u, u * .8); }
  fillPoly(q, [P(-CXW, 0, ZB), P(-CXW, .55, ZB), P(CXW, .55, ZB), P(CXW, 0, ZB)], dusk ? 'rgba(20,14,22,.45)' : 'rgba(120,80,50,.28)');
  // the gate's opening: the lane outside, a wall across it (its leaves are drawn each frame)
  const gp = gatePts(P);
  q.save(); q.beginPath(); poly(q, gp); q.clip();
  q.fillStyle = lin(q, 0, gp[1][1], 0, gp[0][1], dusk ? [[0, '#3c3448'], [1, '#2a2230']] : [[0, '#f0dcb4'], [1, '#d4b88e']]); q.fillRect(0, 0, W, H);
  fillPoly(q, [P(GATE[0] - 1, 0, ZB + .01), P(GATE[1] + 1, 0, ZB + .01), P(GATE[1] + 1, 0, ZB + 3), P(GATE[0] - 1, 0, ZB + 3)], dusk ? '#241c22' : '#b89c74');
  q.restore();
  // the inner doorway: the dark room, its far wall with the lamp's niche (the lamp is lit each frame), no bed in sight
  const dp = doorPts(P);
  q.save(); q.beginPath(); poly(q, dp); q.clip();
  q.fillStyle = dusk ? '#120c08' : '#1e150f'; q.fillRect(0, 0, W, H);
  fillPoly(q, [P(0, 0, ZIN), P(0, 3.2, ZIN), P(6, 3.2, ZIN), P(6, 0, ZIN)], dusk ? '#2a1d14' : '#3a2b20');
  fillPoly(q, [P(0, 0, ZB), P(6, 0, ZB), P(6, 0, ZIN), P(0, 0, ZIN)], dusk ? '#1a110b' : '#2a1d14');
  const [nx, ny] = P(LAMPP[0], LAMPP[1] - .08, ZIN), nw = f * .2 / ZIN;
  q.fillStyle = '#120b07'; q.beginPath(); q.moveTo(nx - nw, ny + nw * .9); q.lineTo(nx - nw, ny - nw * .6); q.quadraticCurveTo(nx, ny - nw * 1.9, nx + nw, ny - nw * .6); q.lineTo(nx + nw, ny + nw * .9); q.closePath(); q.fill();
  // a curtain hung on the left of the doorway, gathered (art)
  const cu = [P(DOOR[0], DOOR[2], ZB + .02)];
  for (let i = 0; i <= 10; i++) { const k = i / 10; cu.push(P(DOOR[0] + .42 + Math.sin(k * 9) * .03 - k * .06, DOOR[2] - k * DOOR[2] * .96, ZB + .02)); }
  cu.push(P(DOOR[0], .06, ZB + .02));
  fillPoly(q, cu, lin(q, cu[0][0], 0, P(DOOR[0] + .45, 0, ZB)[0], 0, dusk ? [[0, '#24120e'], [1, '#3e1c14']] : [[0, '#4a2018'], [.7, '#7a3424'], [1, '#5a2418']]));
  for (let i = 1; i < 4; i++) line(q, P(DOOR[0] + i * .1, DOOR[2] - .05, ZB + .02), P(DOOR[0] + i * .1 - .02, .1, ZB + .02), Math.max(.6, f * .012 / ZB), 'rgba(0,0,0,.3)');
  q.restore();
  // the frames: wooden posts and lintels
  for (const pts of [gp, dp]) { q.strokeStyle = dusk ? '#1c120c' : '#4a2e1a'; q.lineWidth = Math.max(2, f * .1 / ZB); q.beginPath(); q.moveTo(pts[0][0], pts[0][1]); q.lineTo(pts[1][0], pts[1][1]); q.lineTo(pts[2][0], pts[2][1]); q.lineTo(pts[3][0], pts[3][1]); q.stroke(); }
  // his mihrab: a niche in the wall, a moulded frame, a rug before it
  fillPoly(q, mihPts(P, ZB, -.1), dusk ? '#4a3c48' : '#e2cca2');
  fillPoly(q, mihPts(P), lin(q, 0, P(0, MIH[3], ZB)[1], 0, P(0, 0, ZB)[1], dusk ? [[0, '#201820'], [1, '#2c2228']] : [[0, '#6e5a44'], [.5, '#8a7256'], [1, '#9c8466']]));
  fillPoly(q, mihPts(P, ZB, .16), dusk ? 'rgba(10,8,12,.25)' : 'rgba(60,44,30,.25)');
  // the floor of the court: fired brick, its joints
  const floor = [P(-CXW, 0, ZN), P(CXW, 0, ZN), P(CXW, 0, ZB), P(-CXW, 0, ZB)];
  fillPoly(q, floor, lin(q, 0, P(0, 0, ZB)[1], 0, H, dusk ? [[0, '#2a2430'], [1, '#0e0b12']] : [[0, '#c4a47c'], [.5, '#a88660'], [1, '#7a5e42']]));
  q.save(); q.beginPath(); poly(q, floor); q.clip();
  for (let x = -CXW; x <= CXW; x += .5) line(q, P(x, 0, ZN), P(x, 0, ZB), Math.max(.5, f * .01 / 5), dusk ? 'rgba(0,0,0,.14)' : 'rgba(80,56,36,.13)');
  for (let z = ZN; z < ZB; z += .32) line(q, P(-CXW, 0, z), P(CXW, 0, z), Math.max(.5, f * .008 / z), dusk ? 'rgba(0,0,0,.1)' : 'rgba(80,56,36,.1)');
  for (let i = 0; i < 40; i++) {
    const z = 1 / (1 / ZN + r() * (1 / ZB - 1 / ZN)), [x, y] = P(-CXW + r() * 2 * CXW, 0, z), rr = f * (.4 + r()) / z, a = .04 + r() * .06;
    q.save(); q.translate(x, y); q.scale(1, .35); q.fillStyle = rad(q, 0, 0, 0, rr, [[0, r() > .5 ? `rgba(255,230,190,${a})` : `rgba(20,12,8,${a * 1.5})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(-rr, -rr, rr * 2, rr * 2); q.restore();
  }
  q.restore();
  const rug = (i) => [P(-1 + i, 0, ZB - 1 + i), P(.1 - i, 0, ZB - 1 + i), P(.1 - i, 0, ZB - .08 - i), P(-1 + i, 0, ZB - .08 - i)];
  fillPoly(q, rug(0), dusk ? '#241420' : '#5a2a22'); fillPoly(q, rug(.08), dusk ? '#3a1a1c' : '#8a3428');
  // light: the morning sun on the upper wall and the right; a shade along the foot of the walls
  if (!dusk) {
    q.globalCompositeOperation = 'lighter';
    q.fillStyle = lin(q, 0, top, 0, P(0, 1.4, ZB)[1], [[0, 'rgba(255,214,150,.18)'], [1, 'rgba(255,214,150,0)']]); q.beginPath(); poly(q, back); q.fill();
    q.globalCompositeOperation = 'source-over';
  }
  q.fillStyle = lin(q, 0, P(0, 0, ZB)[1] - f * .08, 0, P(0, 0, ZB)[1] + f * .03, [[0, 'rgba(0,0,0,0)'], [1, dusk ? 'rgba(0,0,0,.25)' : 'rgba(60,40,24,.22)']]);
  q.beginPath(); poly(q, back); q.fill();
  grainOver(q, W, H, .07);
  q.fillStyle = rad(q, vx, vy, Math.min(W, H) * .3, Math.hypot(W, H) * .8, [[0, 'rgba(6,4,3,0)'], [1, dusk ? 'rgba(6,4,8,.55)' : 'rgba(30,20,12,.35)']]); q.fillRect(0, 0, W, H);
  return c;
}
// the gate's two leaves, hinged at its posts; open 0 shut .. 1 swung into the court
function leaves(g, C, open, dk) {
  const { P, f } = C, w = (GATE[1] - GATE[0]) / 2, th = open * 1.3, wc = (a, b) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], dk))).join(',')})`;
  [[GATE[0], 1], [GATE[1], -1]].forEach(([hx, sx]) => {
    const fx = hx + sx * w * Math.cos(th), fz = ZB - w * Math.sin(th);
    const pts = [P(hx, 0, ZB), P(hx, GATE[2] - .02, ZB), P(fx, GATE[2] - .02, fz), P(fx, 0, fz)];
    fillPoly(g, pts, lin(g, pts[0][0], 0, pts[3][0], 0, [[0, wc([90, 56, 32], [42, 26, 16])], [1, wc([122, 80, 48], [58, 36, 22])]]));
    for (let k = 1; k < 4; k++) line(g, P(mix(hx, fx, k / 4), .05, mix(ZB, fz, k / 4)), P(mix(hx, fx, k / 4), GATE[2] - .08, mix(ZB, fz, k / 4)), Math.max(.6, f * .012 / ZB), 'rgba(0,0,0,.3)');
    for (const y of [.5, 2.1]) line(g, P(hx, y, ZB), P(fx, y, fz), Math.max(1, f * .03 / ZB), wc([150, 110, 60], [80, 60, 40]));
  });
}
// the lamp in the inner room's niche: lit through D; its flicker fades out over .9–.96 and the flame stays (k: how much
// the dusk lets it tell)
function lamp(g, C, p, T, k, glow) {
  const { P, f } = C, amp = reduced ? 0 : 1 - smooth(seg(p, .9, .96));
  const fl = 1 + amp * (.09 * Math.sin(T * 6.3) + .05 * Math.sin(T * 15.7 + 1.3));
  const [lx, ly] = P(...LAMPP), u = f / ZIN;
  g.save(); g.beginPath(); poly(g, doorPts(P)); g.clip();
  g.globalCompositeOperation = 'lighter';
  glow(g, lx, ly, u * 2.2, '255,160,80', (.35 + .3 * k) * fl); glow(g, lx, ly, u * .5, '255,214,150', .7 * fl);
  g.globalCompositeOperation = 'source-over';
  const fw = u * .035, fhh = u * .11 * (1 + amp * .12 * Math.sin(T * 9.1));
  g.fillStyle = 'rgba(255,236,190,.95)'; g.beginPath(); g.moveTo(lx - fw, ly); g.quadraticCurveTo(lx - fw, ly - fhh * .5, lx + amp * fw * .3 * Math.sin(T * 7), ly - fhh); g.quadraticCurveTo(lx + fw, ly - fhh * .5, lx + fw, ly); g.closePath(); g.fill();
  g.fillStyle = '#5a3a1c'; g.beginPath(); g.ellipse(lx, ly + u * .02, u * .09, u * .03, 0, 0, TAU); g.fill();
  g.restore();
  // its light out across the threshold onto the court, and on the wall round the doorway
  g.globalCompositeOperation = 'lighter';
  const [dcx, dcy] = P((DOOR[0] + DOOR[1]) / 2, 1.2, ZB);
  g.fillStyle = rad(g, dcx, dcy, 0, f * 2.4 / ZB, [[0, `rgba(255,160,80,${(.16 * k * fl).toFixed(3)})`], [1, 'rgba(255,160,80,0)']]); g.fillRect(dcx - f * 2.4 / ZB, dcy - f * 2.4 / ZB, f * 4.8 / ZB, f * 4.8 / ZB);
  fillPoly(g, [P(DOOR[0] + .4, 0, ZB), P(DOOR[1], 0, ZB), P(DOOR[1] + 1.1, 0, ZB - 3.4), P(DOOR[0] - .2, 0, ZB - 3.4)], lin(g, 0, P(0, 0, ZB)[1], 0, P(0, 0, ZB - 3.4)[1], [[0, `rgba(255,170,90,${(.26 * k * fl).toFixed(3)})`], [1, 'rgba(255,170,90,0)']]));
  pool(g, C, DOOR[1] - .25, ZB - .6, 1.1, '255,170,90', .14 * k * fl);
  g.globalCompositeOperation = 'source-over';
}

// a walk from a to b over [s, e] of p: {x, z, k, walking, dist}
const walk = (p, s, e, a, b) => { const k = ease.io(seg(p, s, e)); return { x: mix(a[0], b[0], k), z: mix(a[1], b[1], k), k, walking: k > 0 && k < 1 && !reduced, dist: k * Math.hypot(b[0] - a[0], b[1] - a[1]) }; };
// a figure past the back wall shows only through its opening, and fades as it goes
function through(g, P, pts, z, fn, zb = ZB) {
  const a = 1 - seg(z, zb - .15, zb + .75); if (a <= 0) return;
  g.save(); if (z > zb - .3) { g.beginPath(); poly(g, pts(P)); g.clip(); }
  g.globalAlpha = a; fn(); g.restore();
}
const MSEAT = [-.45, ZB - .42], GIN = [-2.8, ZB - .5], GOUT = [-2.8, ZB + 1.1], DIN = [2.2, ZB - .4], DGO = [2.2, ZB + .9], GIN2 = [-2.55, ZB - .75], GOUT2 = [-2.65, ZB + 1.1];
const SAL0 = [1.0, ZB - 1.8], SAL1 = [.25, ZB - 2.15], SAL2 = [-1.7, ZB - 1.45], GHUL = [-1.75, ZB - 1.15], YTH = [-2.75, ZB - .65], YTH0 = [-2.78, ZB - .45];

function frameCourt(g, Fk, p, T, C, dk) {
  const { P, f } = C, { manM, glow } = Fk, D = p >= .5, items = [];
  const amb = D ? mix(.8, .32, dk) : .85, srim = D ? `rgba(255,${Math.round(mix(226, 180, dk))},${Math.round(mix(180, 120, dk))},.32)` : 'rgba(255,236,200,.38)';
  const scol = D ? `rgb(${Math.round(mix(44, 22, dk))},${Math.round(mix(32, 16, dk))},${Math.round(mix(24, 14, dk))})` : '#33261c';
  const H_ = (z, m = 1.78) => f * m / z;
  if (!D) {
    // dust in the morning light
    g.globalCompositeOperation = 'lighter';
    for (const m of MOTES) { const [x, y] = P(m.x + .2 * Math.sin(T * m.sp + m.ph), m.y + .25 * Math.sin(T * m.sp * .7 + m.ph), m.z), s = Math.max(.6, f * .014 * m.r / m.z); g.fillStyle = `rgba(255,236,200,${(.12 + .1 * Math.sin(T * .9 + m.ph)).toFixed(3)})`; g.fillRect(x, y, s, s); }
    g.globalCompositeOperation = 'source-over';
    items.push({ z: ZB - .4, draw: () => leaves(g, C, 1, 0) });
    // he waits in his mihrab, his cloak off; rises in it; goes out at the gate, the servant ahead, Abu al-Salt after
    const rise = reduced ? 0 : seg(p, .305, .318), w1 = walk(p, .318, .345, MSEAT, GIN), w2 = walk(p, .345, .358, GIN, GOUT);
    const at = w2.k > 0 ? w2 : w1;
    items.push({ z: at.z, draw: () => through(g, P, gatePts, at.z, () => {
      if (!window.Holy) return;
      const [x, y] = P(at.x, 0, at.z), h = H_(at.z);
      if (rise < 1) Holy.draw(g, { who: 'rida', pose: 'sit', x, y, h, t: T, amb, rida: false, alpha: 1 - rise });
      if (rise > 0) Holy.draw(g, { who: 'rida', pose: at.walking ? 'walk' : 'stand', x, y, h, t: T, phase: (at.dist / 1.35) % 1, amb, alpha: rise });
    }) });
    const gi = walk(p, .262, .282, GOUT, GHUL), go = walk(p, .312, .346, GHUL, GOUT), gh = go.k > 0 ? go : gi, gb = .35 * bell(seg(p, .285, .3));
    if (p > .262 && !reduced) items.push({ z: gh.z, draw: () => through(g, P, gatePts, gh.z, () => {
      const [x, y] = P(gh.x, 0, gh.z), dir = go.k > 0 ? -1 : 1;
      manM(g, x, y, H_(gh.z, 1.72), dir, { pose: gh.walking ? 1 : 0, ph: gh.dist * 4.4, bow: gb, lamp: gb > .05, up: .3 * gb / .35, rx: .02, ry: -.012 }, '#20222c', srim);
    }) });
    const sw = walk(p, .325, .348, SAL0, GIN), so = walk(p, .348, .362, GIN, GOUT), sa = so.k > 0 ? so : sw;
    items.push({ z: sa.z, draw: () => through(g, P, gatePts, sa.z, () => { const [x, y] = P(sa.x, 0, sa.z); manM(g, x, y, H_(sa.z, 1.72), -1, { pose: sa.walking ? 1 : 0, ph: sa.dist * 4.4, rx: .02, ry: -.012 }, scol, srim); }) });
  } else {
    lamp(g, C, p, T, mix(.45, 1, dk), glow);
    // he comes in, his head covered, and goes in at the inner doorway; the gate is shut after Abu al-Salt
    const r1 = walk(p, .615, .628, GOUT, GIN), r2 = walk(p, .628, .652, GIN, DIN), r3 = walk(p, .652, .664, DIN, DGO), ra = r3.k > 0 ? r3 : r2.k > 0 ? r2 : r1;
    if (p > .612 && p < .665 && !reduced) items.push({ z: ra.z, draw: () => through(g, P, r3.k > 0 ? doorPts : gatePts, ra.z, () => {
      if (!window.Holy) return;
      const [x, y] = P(ra.x, 0, ra.z), h = H_(ra.z), ph = ((r1.dist + r2.dist + r3.dist) / 1.35) % 1;
      Holy.draw(g, { who: 'rida', pose: ra.walking ? 'walk' : 'stand', x, y, h, t: T, phase: ph, amb });
      fold(g, headAt(x, y, h, ra.walking, ph), amb, 1);
    }) });
    const open = reduced ? 0 : 1 - ease.io(seg(p, .667, .682));
    items.push({ z: open > .3 ? ZB - .4 : ZB - .05, draw: () => leaves(g, C, open, dk) });
    // Abu al-Salt: in after him; alone in the court; to the youth; in after him
    const s1 = walk(p, .632, .646, GOUT2, GIN2), s2 = walk(p, .646, .664, GIN2, SAL1), s3 = walk(p, .72, .735, SAL1, SAL2), s4 = walk(p, .805, .83, SAL2, DIN), s5 = walk(p, .83, .842, DIN, DGO);
    let sa = s5.k > 0 ? s5 : s4.k > 0 ? s4 : s3.k > 0 ? s3 : s2.k > 0 ? s2 : s1;
    if (reduced) sa = { x: SAL2[0], z: SAL2[1], walking: false, dist: 0 };
    const dir = s3.k > 0 && s3.k < 1 ? -1 : s4.k > 0 ? 1 : p > .705 && p < .805 ? -1 : 1; // toward the inner room; to the youth; after him
    const sbow = .22 * seg(p, .66, .69) * (1 - seg(p, .705, .72));
    if (p > .63 && p < .842 || reduced) items.push({ z: sa.z, draw: () => through(g, P, s5.k > 0 ? doorPts : gatePts, sa.z, () => {
      const [x, y] = P(sa.x, 0, sa.z), talk = p > .735 && p < .805 ? .16 * bell(seg(p, .745, .765)) : 0;
      manM(g, x, y, H_(sa.z, 1.72), dir, { pose: sa.walking ? 1 : 0, ph: (s1.dist + s2.dist + s3.dist + s4.dist + s5.dist) * 4.4, bow: sbow, lamp: talk > .02, up: talk * 2.5, rx: .02 * dir, ry: -.012 }, scol, srim);
    }) });
    // the youth: there, inside the shut gate (the gate never opens for him); then in to his father
    const yin = reduced ? 1 : ease.out(seg(p, .705, .722)), y1 = walk(p, .705, .722, YTH0, YTH), y2 = walk(p, .795, .815, YTH, DIN), y3 = walk(p, .815, .826, DIN, DGO);
    const ya = y3.k > 0 ? y3 : y2.k > 0 ? y2 : y1;
    if (p > .705 && p < .826 || reduced) items.push({ z: ya.z, draw: () => through(g, P, y3.k > 0 ? doorPts : gatePts, ya.z, () => {
      if (!window.Holy) return;
      const [x, y] = reduced ? P(YTH[0], 0, YTH[1]) : P(ya.x, 0, ya.z);
      g.globalAlpha *= yin;
      Holy.draw(g, { who: 'jawad', pose: ya.walking ? 'walk' : 'stand', x, y, h: H_(reduced ? YTH[1] : ya.z) * .8, t: T, phase: ((y2.dist + y3.dist) / 1.1) % 1, amb });
    }) });
  }
  items.sort((u, v) => v.z - u.z).forEach((it) => it.draw());
}

// ---------- C: al-Ma'mun's hall ----------
const HXW = 4.6, HZB = 11, HYC = 5.4;
const HDOOR = [2.45, 3.75, 2.75], HWIN = [[5.2, 6.4], [8, 9.2]];
const MAM = [-1.05, 4.15], TRAY = [-.2, 5.35, .3], RSEAT = [.85, 6.7], HIN = [3.1, 10.3], HOUT = [3.1, 12.1], SALH = [2.45, 9.5];
const hdoorPts = (P) => [P(HDOOR[0], 0, HZB), P(HDOOR[0], HDOOR[2], HZB), P(HDOOR[1], HDOOR[2], HZB), P(HDOOR[1], 0, HZB)];
const winHit = (z, y) => [-HXW + 2.3 * y / 3.6, 0, z + .5 * y / 3.6]; // where the sun through a window lands on the floor
function paintHall(W, H, d, C) {
  const c = mk(Math.ceil(W * d), Math.ceil(H * d)), q = c.getContext('2d'), r = rng(2733), { P, f, vx, vy } = C;
  q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  q.fillStyle = '#0d0907'; q.fillRect(0, 0, W, H);
  // the ceiling and its beams
  fillPoly(q, [P(-HXW, HYC, 2), P(HXW, HYC, 2), P(HXW, HYC, HZB), P(-HXW, HYC, HZB)], lin(q, 0, 0, 0, P(0, HYC, HZB)[1], [[0, '#1a100a'], [1, '#3a2618']]));
  for (let z = 2.4; z < HZB; z += .75) line(q, P(-HXW, HYC, z), P(HXW, HYC, z), Math.max(1, f * .12 / z), '#4a301c');
  // the walls: the left with two high windows on the day, the right in shade
  const L = [P(-HXW, 0, 2), P(-HXW, HYC, 2), P(-HXW, HYC, HZB), P(-HXW, 0, HZB)], Rw = [P(HXW, 0, 2), P(HXW, HYC, 2), P(HXW, HYC, HZB), P(HXW, 0, HZB)];
  const wins = HWIN.map(([z0, z1]) => [P(-HXW, 3.3, z0), P(-HXW, 4.6, z0), P(-HXW, 4.6, z1), P(-HXW, 3.3, z1)]);
  q.beginPath(); poly(q, L); wins.forEach((w) => poly(q, w)); q.fillStyle = lin(q, 0, 0, P(-HXW, 0, HZB)[0], 0, [[0, '#6a523a'], [1, '#9a7c5a']]); q.fill('evenodd');
  wins.forEach((w) => {
    fillPoly(q, w, lin(q, 0, w[1][1], 0, w[0][1], [[0, '#f4f2e6'], [1, '#e6d6b0']]));
    q.save(); q.beginPath(); poly(q, w); q.clip(); q.strokeStyle = 'rgba(70,46,28,.85)'; q.lineWidth = Math.max(1, f * .03 / 6);
    for (let k = 1; k < 4; k++) { const z = mix(HWIN[0][0], HWIN[0][1], k / 4) - HWIN[0][0]; q.beginPath(); q.moveTo(...P(-HXW, 3.3, w === wins[0] ? HWIN[0][0] + z : HWIN[1][0] + z)); q.lineTo(...P(-HXW, 4.6, w === wins[0] ? HWIN[0][0] + z : HWIN[1][0] + z)); q.stroke(); }
    for (let k = 1; k < 3; k++) { const y = mix(3.3, 4.6, k / 3), zz = w === wins[0] ? HWIN[0] : HWIN[1]; q.beginPath(); q.moveTo(...P(-HXW, y, zz[0])); q.lineTo(...P(-HXW, y, zz[1])); q.stroke(); }
    q.restore();
  });
  fillPoly(q, Rw, lin(q, P(HXW, 0, HZB)[0], 0, W, 0, [[0, '#5a4430'], [1, '#2e2218']]));
  // the back wall, its door on the right onto the bright court, a hanging behind his seat (plain bands, no writing)
  const back = [P(-HXW, 0, HZB), P(-HXW, HYC, HZB), P(HXW, HYC, HZB), P(HXW, 0, HZB)], hd = hdoorPts(P);
  q.beginPath(); poly(q, back); poly(q, hd); q.fillStyle = lin(q, P(-HXW, 0, HZB)[0], 0, P(HXW, 0, HZB)[0], 0, [[0, '#c8aa80'], [.6, '#a88a64'], [1, '#7a6248']]); q.fill('evenodd');
  q.save(); q.beginPath(); poly(q, back); q.clip();
  for (let i = 0; i < 70; i++) { const x = mix(back[0][0], back[3][0], r()), y = mix(back[1][1], back[0][1], r()), rr = f * (.03 + r() * .1), a = .04 + r() * .06; q.fillStyle = rad(q, x, y, 0, rr, [[0, r() > .5 ? `rgba(255,236,206,${a})` : `rgba(50,34,22,${a})`], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  q.restore();
  fillPoly(q, [P(-HXW, 0, HZB), P(-HXW, .9, HZB), P(HXW, .9, HZB), P(HXW, 0, HZB)], 'rgba(60,36,22,.55)'); // a dado
  q.save(); q.beginPath(); poly(q, hd); q.clip();
  q.fillStyle = lin(q, 0, hd[1][1], 0, hd[0][1], [[0, '#f2e0b8'], [1, '#d2b484']]); q.fillRect(0, 0, W, H);
  fillPoly(q, [P(HDOOR[0] - 1, 0, HZB + .01), P(HDOOR[1] + 1, 0, HZB + .01), P(HDOOR[1] + 1, 0, HZB + 4), P(HDOOR[0] - 1, 0, HZB + 4)], '#c4a478');
  q.restore();
  q.strokeStyle = '#3a2414'; q.lineWidth = Math.max(2, f * .1 / HZB); q.beginPath(); q.moveTo(...hd[0]); q.lineTo(...hd[1]); q.lineTo(...hd[2]); q.lineTo(...hd[3]); q.stroke();
  const hang = [P(-.35, .95, HZB - .02), P(-.35, 3.9, HZB - .02), P(2.05, 3.9, HZB - .02), P(2.05, .95, HZB - .02)];
  fillPoly(q, hang, lin(q, hang[0][0], 0, hang[3][0], 0, [[0, '#5a1c18'], [.5, '#7a2a20'], [1, '#4a1612']]));
  for (const [y0, y1] of [[1.12, 1.24], [3.62, 3.74]]) fillPoly(q, [P(-.35, y0, HZB - .03), P(-.35, y1, HZB - .03), P(2.05, y1, HZB - .03), P(2.05, y0, HZB - .03)], 'rgba(214,170,96,.55)');
  // the floor and the carpet
  const fl = [P(-HXW, 0, 2), P(HXW, 0, 2), P(HXW, 0, HZB), P(-HXW, 0, HZB)];
  fillPoly(q, fl, lin(q, 0, P(0, 0, HZB)[1], 0, H, [[0, '#4a3220'], [1, '#1c120a']]));
  const cp = (i) => [P(-3.2 + i, 0, 2.9 + i), P(3.2 - i, 0, 2.9 + i), P(3.2 - i, 0, 10.3 - i), P(-3.2 + i, 0, 10.3 - i)];
  fillPoly(q, cp(0), '#1c2240'); fillPoly(q, cp(.3), '#6a221a');
  q.save(); q.beginPath(); poly(q, cp(.3)); q.clip(); q.fillStyle = 'rgba(214,176,110,.22)';
  for (let z = 3.4, n = 0; z < 10; z += .5, n++) for (let x = -2.7 + (n % 2) * .3; x < 2.8; x += .6) { const [px, py] = P(x, 0, z), s = f * .08 / z, sy = Math.max(.6, s * 1.4 / z); q.beginPath(); q.moveTo(px - s, py); q.lineTo(px, py - sy); q.lineTo(px + s, py); q.lineTo(px, py + sy); q.fill(); }
  q.restore();
  // two columns each side (art)
  for (const z of [8.8, 5.6]) { column(q, C, -3.85, z, 4.9, '#b08a62', '#3a2818'); column(q, C, 3.85, z, 4.9, '#5a4230', '#1e140c'); }
  // the two seats across the tray: low cushions, gold-edged
  const seat = (x0, x1, z0, z1, hh, col) => {
    fillPoly(q, [P(x0, hh, z0), P(x1, hh, z0), P(x1, hh, z1), P(x0, hh, z1)], col[0]);
    fillPoly(q, [P(x0, 0, z0), P(x0, hh, z0), P(x1, hh, z0), P(x1, 0, z0)], col[1]);
    line(q, P(x0, hh, z0), P(x1, hh, z0), Math.max(1, f * .02 / z0), 'rgba(226,186,112,.7)');
  };
  seat(.2, 1.5, 6.4, 7.15, .2, ['#2a4a50', '#1a3036']); seat(-1.7, -.4, 3.9, 4.6, .22, ['#5a2418', '#3a160e']);
  // the sun through the windows: shafts and their patches on the floor
  q.globalCompositeOperation = 'lighter';
  HWIN.forEach(([z0, z1]) => {
    const a = winHit(z0, 4.6), b = winHit(z1, 4.6), c2 = winHit(z1, 3.3), d2 = winHit(z0, 3.3);
    fillPoly(q, [P(-HXW, 4.6, z0), P(-HXW, 4.6, z1), P(...b), P(...a)], lin(q, P(-HXW, 4.6, z0)[0], P(-HXW, 4.6, z0)[1], P(...a)[0], P(...a)[1], [[0, 'rgba(255,230,180,.16)'], [1, 'rgba(255,230,180,.03)']]));
    fillPoly(q, [P(...d2), P(...c2), P(...b), P(...a)], 'rgba(255,220,160,.16)');
  });
  q.fillStyle = rad(q, P(...hd[1])[0] || hd[1][0], hd[0][1], 0, f * .5, [[0, 'rgba(255,220,160,.18)'], [1, 'rgba(255,220,160,0)']]); q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'source-over';
  grainOver(q, W, H, .07);
  q.fillStyle = rad(q, vx, vy, Math.min(W, H) * .3, Math.hypot(W, H) * .8, [[0, 'rgba(6,4,3,0)'], [1, 'rgba(6,4,3,.5)']]); q.fillRect(0, 0, W, H);
  return c;
}
function tray(g, C) {
  const { P, f } = C, [tx, tz, ty] = TRAY, [cx, cy] = P(tx, ty, tz), rx = f * .55 / tz, ry = Math.max(2, Math.abs(P(tx, ty, tz - .55)[1] - P(tx, ty, tz + .55)[1]) / 2);
  const [, by] = P(tx, 0, tz);
  g.fillStyle = '#2a1a10'; g.fillRect(cx - rx * .35, cy, rx * .7, by - cy); // its low stand
  g.fillStyle = '#8a6a30'; g.beginPath(); g.ellipse(cx, cy + ry * .18, rx, ry, 0, 0, TAU); g.fill();
  g.fillStyle = lin(g, cx - rx, 0, cx + rx, 0, [[0, '#c9a050'], [.5, '#e8c878'], [1, '#a88038']]); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(90,60,20,.6)'; g.lineWidth = Math.max(.8, rx * .02); g.beginPath(); g.ellipse(cx, cy, rx * .86, ry * .86, 0, 0, TAU); g.stroke();
  // grapes on it, and two plates of fruit (art)
  bunch(g, cx - rx * .22, cy - ry * .45, rx * .5, 1.35, 0, OTHER[0]); bunch(g, cx - rx * .02, cy - ry * .2, rx * .48, 1.75, 0, OTHER[1]);
  [[-.58, -.05, ['#c9a23a', '#b8902a', '#d8b44a']], [.5, -.2, ['#9aa040', '#c8b04a', '#a88a34']]].forEach(([u, v, cols]) => {
    const px = cx + u * rx, pyy = cy + v * ry;
    g.fillStyle = '#d8ccb4'; g.beginPath(); g.ellipse(px, pyy, rx * .26, ry * .26, 0, 0, TAU); g.fill();
    cols.forEach((c, i) => { const fx = px + (i - 1) * rx * .1, fy = pyy - ry * .12 - (i === 1 ? ry * .14 : 0), rr = rx * .075; g.fillStyle = rad(g, fx - rr * .3, fy - rr * .3, rr * .1, rr, [[0, '#fff2c8'], [.4, c], [1, 'rgba(60,40,10,1)']]); g.beginPath(); g.arc(fx, fy, rr, 0, TAU); g.fill(); });
  });
  return { cx, cy, rx, ry };
}
function frameHall(g, Fk, p, T, C) {
  const { P, f } = C, { manM, label } = Fk;
  // dust in the shafts
  g.globalCompositeOperation = 'lighter';
  for (const m of HMOTES) {
    const [z0, z1] = HWIN[m.w < .5 ? 0 : 1], y = mix(.4, 4.4, m.v), pnt = winHit(mix(z0, z1, m.u), y);
    const [x, yy] = P(pnt[0] + .2 * Math.sin(T * m.sp + m.ph), y + .2 * Math.sin(T * m.sp * .8 + m.ph), pnt[2]);
    g.fillStyle = `rgba(255,232,190,${(.14 + .1 * Math.sin(T + m.ph)).toFixed(3)})`; g.fillRect(x, yy, 1.2, 1.2);
  }
  g.globalCompositeOperation = 'source-over';
  const amb = .7, rim = 'rgba(255,226,180,.34)', scol = '#2e2219';
  // he comes in at the door and sits; rises; goes out
  const w0 = walk(p, .365, .38, HOUT, HIN), w1 = walk(p, .38, .41, HIN, RSEAT), w2 = walk(p, .589, .603, RSEAT, HIN), w3 = walk(p, .603, .612, HIN, HOUT);
  const wa = reduced ? { x: RSEAT[0], z: RSEAT[1], k: 1, walking: false } : w3.k > 0 ? w3 : w2.k > 0 ? w2 : w1.k > 0 ? w1 : w0;
  const seated = reduced || (w1.k >= 1 && w2.k === 0), sitk = reduced ? 1 : seg(p, .41, .425), rise = reduced ? 0 : seg(p, .58, .589);
  const [rx0, ry0] = P(wa.x, 0, wa.z), rh = f * 1.78 / wa.z, armTo = (pt) => [(pt[0] - rx0) / rh, (pt[1] - ry0) / rh];
  // the bunch: where it is (px), its tilt, and whose hand has it
  const [mx, my] = P(MAM[0], .22, MAM[1]), mh = f * 1.74 / MAM[1], HM = [mx + mh * .36, my - mh * .36], MHEAD = [mx + mh * .02, my - mh * .54];
  const HR = [rx0 - rh * .14, ry0 - rh * .32];
  const T0 = P(TRAY[0] + .3, TRAY[2], TRAY[1] - .05), T1 = P(TRAY[0] + .12, TRAY[2], TRAY[1] + .14), bs = f * .2 / TRAY[1];
  const k1 = ease.io(seg(p, .465, .478)), k2 = ease.io(seg(p, .485, .493)), k3 = ease.io(seg(p, .5, .508)), k4 = ease.io(seg(p, .508, .515)), k5 = ease.io(seg(p, .52, .53)), k6 = seg(p, .574, .58);
  let B = HM, ang = 0, mHand = HM;
  if (reduced || p < .465) { /* in al-Ma'mun's hand */ }
  else if (p < .485) { B = lerp2(HM, HR, k1); mHand = lerp2(HM, B, 1 - seg(k1, .6, 1)); }                         // «ثمّ ناوله العنقود»
  else if (p < .5) { B = lerp2(HR, T0, k2); ang = 1.3 * k2; }                                                       // «تعفيني منه»: set down
  else if (p < .52) { B = k4 > 0 ? lerp2(T0, MHEAD, k4) : T0; ang = 1.3 * (1 - k4); mHand = k3 < 1 ? lerp2(HM, T0, k3) : B; } // «فتناول العنقود فأكل منه»
  else if (p < .574) { B = lerp2(MHEAD, HR, k5); mHand = k5 < .6 ? B : lerp2(HR, HM, seg(k5, .6, 1)); }              // «ثمّ ناوله»
  else { const e = ease.in(k6); B = lerp2(HR, T1, e); B = [B[0], B[1] - Math.sin(k6 * Math.PI) * rh * .06]; ang = 1.5 * k6; } // «ثمّ رمى به»
  // the three grapes: the hand that holds the bunch lifts it beside the veil and lowers it again, three times, a grape
  // gone each time; nothing is drawn on the veil
  const PICK = [.54, .552, .564], picks = PICK.map((s) => (reduced ? 0 : seg(p, s, s + .009)));
  const eat = picks.filter((k) => k >= .5).length, LIFT = [rx0 - rh * .17, ry0 - rh * .47];
  const j = picks.findIndex((k) => k > 0 && k < 1);
  if (j > -1 && p > .53 && p < .574) B = lerp2(HR, LIFT, ease.io(bell(picks[j])));
  let L = null, Rt = null;
  if (seated && rise === 0 && !reduced) {
    if ((p > .471 && p < .493) || (p > .525 && p < .577)) L = armTo(B);
    const dec = bell(seg(p, .485, .5)); if (dec > .02) Rt = [.13, mix(-.3, -.5, dec)];                              // declining
  }
  const rArms = [L, Rt].filter(Boolean);
  const rida = () => {
    if (!window.Holy) return;
    if (!seated) {
      const ph = ((w0.dist + w1.dist + w2.dist + w3.dist) / 1.35) % 1;
      through(g, P, hdoorPts, wa.z, () => { Holy.draw(g, { who: 'rida', pose: wa.walking ? 'walk' : 'stand', x: rx0, y: ry0, h: rh, t: T, phase: ph, amb }); if (w2.k > 0) fold(g, headAt(rx0, ry0, rh, wa.walking, ph), amb, 1); }, HZB);
      return;
    }
    if (sitk < 1) Holy.draw(g, { who: 'rida', pose: 'stand', x: rx0, y: ry0, h: rh, t: T, amb, alpha: 1 - sitk });
    if (rise < 1) Holy.draw(g, { who: 'rida', pose: 'sit', x: rx0, y: ry0, h: rh, t: T, amb, arms: rArms.length ? rArms : undefined, alpha: Math.min(sitk, 1 - rise) });
    if (rise > 0) { Holy.draw(g, { who: 'rida', pose: 'stand', x: rx0, y: ry0, h: rh, t: T, amb, alpha: rise }); fold(g, headAt(rx0, ry0, rh, false, 0), amb, rise * seg(p, .584, .594)); } // «فخرج … مغطّى الرأس»
  };
  // Abu al-Salt: in behind him, by the door; out after him
  const s0 = walk(p, .372, .385, HOUT, HIN), s1 = walk(p, .385, .405, HIN, SALH), s2 = walk(p, .598, .612, SALH, HOUT);
  const sa = reduced ? { x: SALH[0], z: SALH[1], walking: false } : s2.k > 0 ? s2 : s1.k > 0 ? s1 : s0;
  through(g, P, hdoorPts, sa.z, () => { const [x, y] = P(sa.x, 0, sa.z); manM(g, x, y, f * 1.72 / sa.z, s2.k > 0 ? 1 : -1, { pose: sa.walking ? 1 : 0, ph: ((s0.dist || 0) + (s1.dist || 0) + (s2.dist || 0)) * 4.4, rx: .02, ry: -.012 }, scol, rim); }, HZB);
  rida();
  // the tray, the bunch, a grape on its way, then al-Ma'mun nearest to us: his head turns to the door as he comes in
  tray(g, C);
  bunch(g, B[0], B[1], bs, ang, eat);
  const turn = reduced ? -.25 : -.6 * bell(seg(p, .37, .44)) - .25 * seg(p, .44, .5) * (1 - seg(p, .6, .61));
  mamun(Fk, g, mx, my, mh, turn, '#231b1c', '#9c9482', 'rgba(255,226,180,.4)', mHand);
  // the count ١ ٢ ٣ (art; the number is the report's), between them over the tray
  const tc = P(TRAY[0], TRAY[2], TRAY[1]), ls = Math.max(20, Math.min(34, f * .04)), la = 1 - seg(p, .585, .6), lx = tc[0], ly = tc[1] - rh * .42;
  picks.forEach((k, i) => { const a = seg(k, .8, 1) * la; if (a > 0) label(g, enNum(i + 1), lx + (1 - i) * ls * 1.4, ly, ls, a * .92, '243,217,143', FONT.ui); });
}

S.unqud = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.hisn && S.hisn.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, act = p < .23 ? 'A' : p < .36 ? 'B' : p < .612 ? 'C' : 'D', key = `${W}x${H}x${d}`;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0a0807'; g.fillRect(0, 0, W, Hc);
    if (act === 'A') frameA(g, Fk, p, T, W, H, oy);
    else {
      if (st.key !== key) { st.key = key; st.C = cam(W, H); st.am = st.pm = st.hall = null; }
      const C = st.C;
      // a slow push in through each act; at the end toward the doorway
      let Z = 1, fx = C.vx;
      if (act === 'B') { Z = 1 + .04 * ease.io(seg(p, .23, .36)); fx = C.P(MSEAT[0], 0, MSEAT[1])[0]; }
      if (act === 'C') { Z = 1 + .05 * ease.io(seg(p, .36, .6)); fx = C.P(TRAY[0], 0, TRAY[1])[0]; }
      if (act === 'D') { Z = 1 + .03 * ease.io(seg(p, .612, .84)) + .07 * ease.io(seg(p, .84, 1.05)); fx = C.P(DOOR[0] + .6, 0, ZB)[0]; }
      g.setTransform(d * Z, 0, 0, d * Z, d * fx * (1 - Z), d * (oy + C.vy * (1 - Z)));
      if (act === 'C') {
        if (!st.hall) st.hall = paintHall(W, H, d, C);
        g.drawImage(st.hall, 0, 0, W, H);
        frameHall(g, Fk, p, T, C);
      } else {
        if (!st.am) st.am = paintCourt(W, H, d, C, false);
        const dk = act === 'D' ? (reduced ? .62 : mix(.3, 1, smooth(seg(p, .612, .93)))) : 0;
        g.drawImage(st.am, 0, 0, W, H);
        if (dk > 0) { if (!st.pm) st.pm = paintCourt(W, H, d, C, true); g.globalAlpha = dk; g.drawImage(st.pm, 0, 0, W, H); g.globalAlpha = 1; }
        if (act === 'D' && p > .86 && !reduced) { // the first stars over the wall
          const top = C.P(0, YW, ZB)[1], k = seg(p, .88, 1);
          for (const s of STARS) { const y = s.y * top * .85; if (y < top - 4) { g.fillStyle = `rgba(232,236,226,${(s.a * k * (.7 + .3 * Math.sin(T * s.sp + s.ph))).toFixed(3)})`; g.fillRect(s.x * W, y, s.r, s.r); } }
        }
        frameCourt(g, Fk, p, T, C, dk);
      }
    }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // the cuts between the acts: a dip to dark
    if (!reduced) {
      const dip = Math.max(...[.23, .36, .612].map((b) => smooth(seg(p, b - .014, b)) * (1 - smooth(seg(p, b, b + .014)))));
      if (dip > 0) { g.fillStyle = `rgba(8,6,5,${dip.toFixed(3)})`; g.fillRect(0, 0, W, Hc); }
    }
  },
};
})();
