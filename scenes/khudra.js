(() => {
// الخضرة: the bay'a as al-Irshad 2:260–262 tells it («وذكر جماعةٌ من أصحاب الأخبار…», chainless), ending on the whisper
// of 2:263 (al-Mada'ini's report, a Sunni chain; its chip says so). al-Fadl orders green and the bay'a on the next Thursday;
// that day the ranks ride in, in green; in al-Ma'mun's hall two great cushions raise al-Rida's seat to the level of
// al-Ma'mun's; he sits in green with a turban and a sword; al-'Abbas b. al-Ma'mun pledges first; he raises his hand,
// «هكذا كان يبايع», and the people pledge, his hand above theirs; the purses, the orators and poets, the prizes until the
// money ran out; his one sentence; the dirhams with his name; then the man he draws near: «لا تشغل قلبك بهذا الأمر…».
// al-Rida only by Holy.draw (who 'ridakh': green, at this bay'a only); seated, with a plain sword drawn here (holy.js draws
// no sword in 'sit'). al-Ma'mun only from behind: a plain wound turban, no cap, no black. Everyone else a faceless man in
// green (S.hisn.F manM / sit, and riderG below: riderM's shape with the horse and the man in their own colours).
// No black anywhere: al-Irshad names no dress before the green (the «وترك السواد» line is 'Uyun 2:159, al-Suli's report).
//   -.05–.31  A, outside: the Thursday morning over Marw; the ranks ride up the road in green into the palace gate;
//             «القوّاد»، «الحجّاب»، «القضاة» over each rank as it passes (.12–.245); .255–.31 in through the gate
//   .27–1     B, the hall: .31–.38 the two cushions; .375–.45 the level of al-Ma'mun's seat; .385–.43 he comes and sits;
//             .395–.44 the line forms; .43–.445 al-'Abbas steps up; .455–.475 his hand rises; .475–.5 al-Ma'mun turns
//             to him; .49–.565 «هكذا كان يبايع»; .505–.535 al-'Abbas's hand under his; .552–.615 six more, one by one;
//             .63–.665 the purses set down; .645–.7 the orators and poets; .69–.735 the purses taken one by one until none
//             is left; .755–.86 his sentence: the hall stills, the light gathers on him; .862–.936 the dirham turns to show
//             «الرضا»; .935– the camera goes in: a man before him; he beckons; the man comes close and bends to him
// Invented (the last caption's gloss says so): the sky and hour, the road, fields, orchards and town, the gate, the number
// of riders, their mounts, lances and staffs, the hall, its arch, windows, light and lamps, the carpets, al-Ma'mun's place
// and his back to us, where the cushions stand by his seat, the sword's place, the number in line, the purses' number and
// places and where they go, the coin's look and the heap under it, the dimming at the end, the man and his place.
const R = rng(261);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mx3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));
const GREENS = [[34, 88, 54], [46, 106, 62], [28, 76, 50], [60, 118, 70], [40, 96, 76], [52, 92, 46]];
const TURB = [[236, 230, 214], [216, 210, 194], [64, 124, 76]];
const pick = (a) => a[(R() * a.length) | 0];
// F.glow resets globalAlpha to 1: this one keeps the fade it is drawn under
const glowA = (F, g, x, y, r, c, a) => { const ga = g.globalAlpha; F.glow(g, x, y, r, c, a * ga); g.globalAlpha = ga; };
// the procession: rank by rank, in pairs; o = place back from the head of the column (in road lengths)
const COL = [];
let colLen = 0;
[['cmd', 2], ['haj', 2], ['qad', 2], ['foot', 3]].forEach(([kind, pairs], gi) => {
  for (let i = 0; i < pairs; i++) {
    for (const lane of [-1, 1]) COL.push({ gi, kind, o: colLen + (lane > 0 ? .024 : 0), lane, c: pick(GREENS), tc: R() < .75 ? TURB[R() < .5 ? 0 : 1] : TURB[2], ph: R() * 6 });
    colLen += kind === 'foot' ? .05 : .085;
  }
  colLen += .06;
});
const RANKS = [['القوّاد', .05], ['الحجّاب', .28], ['القضاة', .51]]; // labels cut from the caption, at each rank's middle
const CLOUDS = Array.from({ length: 9 }, () => ({ x: R() * 1.1 - .05, y: .1 + R() * .45, w: .16 + R() * .3, h: .016 + R() * .025, a: .35 + R() * .45 }));
const MOTES = Array.from({ length: 50 }, () => ({ k: R(), u: R(), s: .3 + R() * .9, ph: R() * TAU, w: (R() * 3) | 0 }));
const SEATED = Array.from({ length: 26 }, (_, i) => ({ side: i < 13 ? -1 : 1, u: (i % 13) / 13 + R() * .02, row: i % 2, c: pick(GREENS), tc: R() < .8 ? pick(TURB.slice(0, 2)) : TURB[2] }));
const LINE = Array.from({ length: 7 }, (_, j) => ({ c: j === 0 ? [44, 110, 70] : pick(GREENS), tc: j === 0 ? TURB[0] : pick(TURB), h: j === 0 ? .94 : .96 + R() * .05, dy: j % 2 ? .012 : 0 }));

// riderM (S.hisn.F) with the horse and the man in their own colours, the turban in its own, and a light edge on both
const SH = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
function riderG(F, g, x, y, s, hc, mc, tc, dir, ph, rim, mule) {
  if (rim) F.beast(g, x + s * .025, y - s * .015, s, rim, dir, ph, 1, !mule);
  F.beast(g, x, y, s, hc, dir, ph, 1, !mule);
  const h = s * 1.15;
  g.save(); g.translate(x + s * .04 * dir, y - s * .86 + .48 * h); g.scale(h * dir, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); F.limb(g, [[0, -.46], [.07, -.32], [.04, -.16]], [.055, .045, .035]); g.fill();
    g.beginPath(); F.blob(g, [[-.15, -.44], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.44]]); g.fill();
    g.beginPath(); F.blob(g, SH); g.fill();
    g.beginPath(); g.arc(.02, -.92, .068, 0, TAU); g.fill();
    g.beginPath(); F.blob(g, [[-.02, -.98], [-.1, -.9], [-.1, -.78], [-.04, -.82], [0, -.89]]); g.fill();
    g.restore();
  };
  if (rim) shape(rim, -.025, -.014);
  shape(mc, 0, 0);
  g.fillStyle = tc; g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill();
  g.fillStyle = 'rgba(40,28,18,.85)'; g.fillRect(-.15, -.56, .29, .045); // the sash
  g.restore();
}
// a seated man (F.sit) with a light edge and a turban of its own colour; h = standing height
function sitter(F, g, x, y, h, col, tc, rim) {
  if (rim) F.sit(g, x - h * .018, y - h * .012, h, rim);
  F.sit(g, x, y, h, col);
  g.fillStyle = tc; g.beginPath(); g.ellipse(x, y - h * .59, h * .09, h * .048, 0, 0, TAU); g.fill();
}
// al-Ma'mun from behind, seated: broad shoulders under the back of his cloak, his head turned (turn 0..1) toward
// al-Rida on our left, a plain wound turban with its tail down his back. h = standing height; y = the seat under him
const MBODY = [[-.37, 0], [-.36, -.08], [-.29, -.15], [-.245, -.26], [-.235, -.36], [-.225, -.42], [-.19, -.46], [-.1, -.485], [.1, -.485], [.19, -.46], [.225, -.42], [.235, -.36], [.245, -.26], [.29, -.15], [.36, -.08], [.37, 0]];
function mamun(F, g, x, y, h, turn, col, tc, rim) {
  const hx = -turn * .035;
  g.save(); g.translate(x, y); g.scale(h, h);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); F.blob(g, MBODY); g.fill();
    g.beginPath(); g.ellipse(hx * .5, -.49, .065, .035, 0, 0, TAU); g.fill(); // the neck
    g.beginPath(); g.arc(hx, -.548, .07, 0, TAU); g.fill();
    g.restore();
  };
  if (rim) shape(rim, -.014, -.009);
  shape(col, 0, 0);
  g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = .009; g.beginPath(); // the cloak's folds down his back
  g.moveTo(-.02, -.47); g.quadraticCurveTo(-.05, -.25, -.08, -.02); g.moveTo(.09, -.45); g.quadraticCurveTo(.13, -.22, .17, -.02); g.moveTo(-.13, -.43); g.quadraticCurveTo(-.2, -.2, -.24, -.02); g.stroke();
  g.fillStyle = tc;
  g.beginPath(); g.ellipse(hx, -.585, .096, .056, -turn * .1, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(hx + .004, -.622, .066, .036, -turn * .1, 0, TAU); g.fill();
  g.beginPath(); F.limb(g, [[hx + .03, -.565], [hx + .045, -.5], [hx + .05, -.41]], [.028, .024, .017]); g.fill(); // its tail down his back
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = .008;
  for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(hx, -.572 - k * .018, .088 - k * .006, .03, -turn * .1, .15, Math.PI - .15); g.stroke(); }
  g.restore();
}
// a purse («بدرة»): a sack tied at the neck; s = its height
function purse(g, x, y, s, a) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, a); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(10,6,4,.35)'; g.beginPath(); g.ellipse(.06, .01, .46, .07, 0, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(-.36, -.02); g.bezierCurveTo(-.52, -.3, -.38, -.64, -.1, -.7); g.lineTo(.1, -.7); g.bezierCurveTo(.38, -.64, .52, -.3, .36, -.02); g.quadraticCurveTo(0, .05, -.36, -.02); g.closePath();
  const q = g.createLinearGradient(-.45, -.5, .45, 0); q.addColorStop(0, '#d8b98a'); q.addColorStop(.45, '#a8865a'); q.addColorStop(1, '#5e4428');
  g.fillStyle = q; g.fill();
  g.strokeStyle = 'rgba(60,40,20,.5)'; g.lineWidth = .025; g.beginPath(); g.moveTo(-.08, -.66); g.quadraticCurveTo(-.2, -.3, -.12, -.04); g.moveTo(.1, -.66); g.quadraticCurveTo(.22, -.32, .16, -.04); g.stroke();
  g.beginPath(); g.moveTo(-.13, -.7); g.quadraticCurveTo(-.24, -.9, -.07, -.94); g.lineTo(.07, -.94); g.quadraticCurveTo(.24, -.9, .13, -.7); g.closePath(); g.fillStyle = '#9a7a50'; g.fill();
  g.fillStyle = '#7a2a1c'; g.fillRect(-.15, -.75, .3, .07); g.fillStyle = '#e0bc66'; g.fillRect(-.15, -.75, .3, .02); // its cord
  g.restore();
}
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function archPath(g, cx, base, hw, spring, apex) { // a pointed arch: sides up to the springing, two curves to the apex
  g.moveTo(cx - hw, base); g.lineTo(cx - hw, spring);
  g.quadraticCurveTo(cx - hw, apex + (spring - apex) * .25, cx, apex);
  g.quadraticCurveTo(cx + hw, apex + (spring - apex) * .25, cx + hw, spring);
  g.lineTo(cx + hw, base); g.closePath();
}
// Catmull-Rom through the road's points: [x, y, scale] at s = 0, 1/3, 2/3, 1
function roadAt(P, s) {
  const n = P.length - 1, u = Math.max(0, Math.min(n - 1e-6, s * n)), k = u | 0, f = u - k;
  const p0 = P[Math.max(0, k - 1)], p1 = P[k], p2 = P[k + 1], p3 = P[Math.min(n, k + 2)];
  return [0, 1, 2].map((i) => .5 * ((2 * p1[i]) + (-p0[i] + p2[i]) * f + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * f * f + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * f * f * f));
}

// ---------- layouts (CSS px), one per size ----------
function layout(W, H) {
  const wide = W > 640, M = Math.min(W, H);
  const o = { W, H, wide, M };
  // A: the road from the far town (s = 0) to the palace gate (s = 1)
  o.hz = wide ? H * .54 : H * .63;
  o.RS = wide ? H * .16 : Math.min(W * .3, H * .12);
  o.road = wide
    ? [[W * .7, o.hz + 3, .1], [W * .63, o.hz + H * .1, .38], [W * .45, o.hz + H * .26, .84], [W * .17, o.hz + H * .24, .74]]
    : [[W * .9, o.hz + 3, .1], [W * .82, o.hz + H * .07, .38], [W * .56, o.hz + H * .19, .84], [W * .2, o.hz + H * .17, .74]];
  o.sun = wide ? [W * .6, o.hz] : [W * .72, o.hz];
  // B: the hall
  o.vx = wide ? W * .3 : W * .46;
  o.fy = wide ? H * .8 : H * .88;
  o.fh = wide ? H * .28 : Math.min(W * .4, H * .19);
  const fh = o.fh;
  o.dh = fh * .14; o.yBW = o.fy - fh * .3; o.ch = fh * .13; o.cw = fh * .76;
  o.yc0 = o.fy - o.dh - fh * .04; o.seatY = o.yc0 - o.ch * 2;
  o.hm = fh * (wide ? 1.15 : 1.05); o.mx = wide ? Math.min(W * .53, W - 620 - o.hm * .4) : W * .85; // clear of the caption column
  o.cuff = [-.24, -.48]; // his raised hand, from his seat, in units of his height
  o.cuffX = o.vx + o.cuff[0] * fh; o.cuffY = o.seatY + o.cuff[1] * fh;
  o.xs = o.cuffX - fh * .29; // where each man stands to pledge
  o.win = [-1.7, -1.25, -.8].map((k) => [o.vx + k * fh, o.yBW - fh * 1.95]);
  return o;
}

// ---------- A: the land outside, painted once per size (the sky and the sun are drawn per frame) ----------
function paintLand(c, L) {
  const { W, H, hz, RS, road, sun } = L, R2 = rng(1612);
  const RP = Array.from({ length: 41 }, (_, i) => roadAt(road, i / 40));
  const nearRoad = (x, y, m) => RP.some(([rx, ry, k]) => Math.abs(rx - x) < RS * k * .5 + m && Math.abs(ry - y) < RS * k * .3 + m);
  // the near ground, a dusty plain darkening toward us
  let q = c.createLinearGradient(0, hz, 0, H); q.addColorStop(0, 'rgb(150,132,92)'); q.addColorStop(.3, 'rgb(164,134,90)'); q.addColorStop(1, 'rgb(96,70,44)');
  c.fillStyle = q; c.fillRect(0, hz, W, H - hz);
  // fields in strips toward the horizon, furrows running to a point on it
  for (let i = 0; i < 9; i++) {
    const y0 = hz + H * .11 * Math.pow(i / 9, 1.7), y1 = hz + H * .11 * Math.pow((i + 1) / 9, 1.7);
    c.fillStyle = ['rgba(118,120,74,.75)', 'rgba(150,132,86,.6)', 'rgba(104,112,66,.7)'][i % 3]; c.fillRect(0, y0, W, y1 - y0 + .5);
  }
  c.save(); c.beginPath(); c.rect(0, hz, W, H * .11); c.clip(); c.strokeStyle = 'rgba(60,48,28,.13)'; c.lineWidth = 1;
  for (let i = -30; i <= 30; i++) { c.beginPath(); c.moveTo(sun[0] + i * 6, hz); c.lineTo(sun[0] + i * W * .09, hz + H * .4); c.stroke(); }
  c.restore();
  // a canal catching the sky (art)
  c.strokeStyle = 'rgba(250,222,170,.55)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-5, hz + H * .06); c.bezierCurveTo(W * .3, hz + H * .035, W * .55, hz + H * .05, W + 5, hz + H * .02); c.stroke();
  // the far tree line, dark against the low sun, a lit rim along its top
  c.fillStyle = 'rgb(72,70,60)'; c.beginPath(); c.moveTo(0, hz + 3);
  const top = [];
  for (let x = 0; x <= W; x += 4) { const y = hz - 1 - Math.abs(Math.sin(x * .045) * Math.sin(x * .011 + 1)) * H * .014 - R2() * 1.5; top.push([x, y]); c.lineTo(x, y); }
  c.lineTo(W, hz + 3); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,206,150,.35)'; c.lineWidth = 1; c.beginPath(); top.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  // the town at the road's far end, and a mound with a citadel (art)
  const tx = road[0][0], tw = W * (L.wide ? .22 : .4);
  c.fillStyle = 'rgb(86,76,64)';
  for (let i = 0; i < 16; i++) { const x = tx - tw * .55 + i * tw / 15, h = H * (.01 + R2() * .02); c.fillRect(x, hz - h, tw / 15 + 1, h + 3); if (R2() > .65) { c.beginPath(); c.arc(x + tw / 30, hz - h, tw / 44, Math.PI, TAU); c.fill(); } if (R2() > .8) c.fillRect(x + tw / 40, hz - h - H * .018, tw / 70, H * .018); }
  c.fillStyle = 'rgb(96,84,70)'; c.beginPath(); c.moveTo(tx - tw * .05, hz + 2); c.quadraticCurveTo(tx + tw * .06, hz - H * .05, tx + tw * .22, hz - H * .045); c.lineTo(tx + tw * .34, hz + 2); c.closePath(); c.fill();
  c.fillRect(tx + tw * .05, hz - H * .072, tw * .13, H * .03); c.fillRect(tx + tw * .06, hz - H * .085, tw * .025, H * .015); c.fillRect(tx + tw * .15, hz - H * .085, tw * .025, H * .015);
  // orchards: clumps of round crowns, dark below, lit on the sun's side; poplars along the canal
  const crown = (x, y, r) => {
    c.fillStyle = 'rgba(30,24,14,.28)'; c.beginPath(); c.ellipse(x - r * .5, y + r * .1, r * 1.2, r * .25, 0, 0, TAU); c.fill();
    c.strokeStyle = 'rgb(48,38,26)'; c.lineWidth = Math.max(1, r * .12); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - r * .7); c.stroke();
    c.fillStyle = 'rgb(50,62,40)'; c.beginPath(); c.arc(x, y - r * 1.2, r, 0, TAU); c.fill();
    c.fillStyle = 'rgba(132,138,78,.55)'; c.beginPath(); c.arc(x + r * .3, y - r * 1.45, r * .6, 0, TAU); c.fill();
  };
  for (let i = 0; i < 18; i++) {
    const y = hz + H * (.01 + Math.pow(R2(), 1.6) * .1), x = R2() * W, r = H * (.006 + (y - hz) / H * .14);
    if (nearRoad(x, y, r * 3) || x < W * .25) continue;
    const n = 2 + (R2() * 4 | 0); for (let k = 0; k < n; k++) crown(x + (k - n / 2) * r * 1.5 + R2() * r, y + R2() * r * .4, r * (.8 + R2() * .4));
  }
  for (let i = 0; i < 22; i++) {
    const x = W * (.24 + i * .035 + R2() * .01), y = hz + H * (.055 - i * .0016), h = H * (.04 + R2() * .02);
    if (nearRoad(x, y, 8) || x > W) continue;
    c.fillStyle = 'rgb(44,56,36)'; c.beginPath(); c.ellipse(x, y - h * .55, h * .1, h * .55, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(150,150,86,.45)'; c.beginPath(); c.ellipse(x + h * .04, y - h * .6, h * .045, h * .45, 0, 0, TAU); c.fill();
  }
  // the road: a dusty ribbon widening as it comes near, two ruts in it
  const Lp = [], Rr = [], r1 = [], r2 = [];
  for (const [x, y, k] of RP) { const w = RS * k * .55; Lp.push([x - w * .25, y - w * .35]); Rr.push([x + w * .25, y + w * .35]); r1.push([x - w * .08, y - w * .12]); r2.push([x + w * .1, y + w * .14]); }
  q = c.createLinearGradient(0, hz, 0, road[2][1] + RS * .3); q.addColorStop(0, 'rgb(186,160,116)'); q.addColorStop(1, 'rgb(214,180,128)');
  c.fillStyle = q; poly(c, Lp.concat(Rr.slice().reverse())); c.fill();
  c.strokeStyle = 'rgba(110,82,50,.35)'; c.lineWidth = 2; c.stroke();
  c.strokeStyle = 'rgba(120,92,58,.3)'; c.lineWidth = 1.5;
  for (const P of [r1, r2]) { c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); }
  // tufts and stones on the near ground (more toward us)
  for (let i = 0; i < 420; i++) {
    const y = hz + H * .1 + Math.pow(R2(), .7) * (H - hz - H * .1), x = R2() * W, k = (y - hz) / (H - hz);
    if (nearRoad(x, y, 4)) continue;
    if (R2() < .7) { c.strokeStyle = `rgba(${70 + R2() * 40 | 0},${70 + R2() * 30 | 0},${36 + R2() * 20 | 0},.55)`; c.lineWidth = 1; c.beginPath(); for (let b = -1; b <= 1; b++) { c.moveTo(x, y); c.lineTo(x + b * 3 * k, y - (4 + R2() * 6) * k); } c.stroke(); }
    else { c.fillStyle = `rgba(${200 + R2() * 30 | 0},${176 + R2() * 30 | 0},${130 + R2() * 20 | 0},.5)`; c.beginPath(); c.ellipse(x, y, 2.5 * k + .5, 1.2 * k + .4, 0, 0, TAU); c.fill(); }
  }
  // shrubs along the bottom corners, near and dark, their tops lit (art)
  const shrub = (x, y, r) => {
    c.fillStyle = 'rgb(40,40,26)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.fillStyle = 'rgba(150,140,80,.35)'; c.beginPath(); c.arc(x + r * .28, y - r * .3, r * .62, 0, TAU); c.fill();
    c.fillStyle = 'rgb(34,34,22)'; c.beginPath(); c.arc(x - r * .2, y + r * .25, r * .8, 0, TAU); c.fill();
  };
  for (let i = 0; i < 9; i++) { const k = i / 8, x = W * (L.wide ? .78 : .62) + k * W * (L.wide ? .26 : .45), y = H * (1.02 - .07 * Math.sin(k * Math.PI)) + R2() * H * .02; shrub(x, y, H * (.04 + R2() * .03)); }
  for (let i = 0; i < 4; i++) shrub(W * (.02 + i * .06), H * (1.03 - R2() * .02), H * (.03 + R2() * .02));
  // the palace on the left: a dome behind, its wall with merlons, the gate's great frame (pishtaq) and the way in
  const [gx, gy] = road[3], u = RS * road[3][2] * (L.wide ? 1 : .82), ow = u * .62, oh = u * 1.95, fw = u * 1.3, fhh = u * 2.85, wh = u * 1.75;
  q = c.createLinearGradient(gx - fw * 2.7, 0, gx - fw * .5, 0); q.addColorStop(0, 'rgb(92,64,42)'); q.addColorStop(1, 'rgb(172,126,82)');
  c.fillStyle = q; c.fillRect(gx - fw * 2.45, gy - wh - u * .55, u * 1.9, u * .6); // the drum
  c.beginPath(); c.ellipse(gx - fw * 1.72, gy - wh - u * .5, u * .95, u * 1.05, 0, Math.PI, TAU); c.fill(); // the dome
  c.strokeStyle = 'rgba(255,214,160,.35)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(gx - fw * 1.72, gy - wh - u * .5, u * .95, u * 1.05, 0, Math.PI * 1.55, TAU); c.stroke();
  q = c.createLinearGradient(-10, 0, gx, 0); q.addColorStop(0, 'rgb(98,68,44)'); q.addColorStop(1, 'rgb(166,120,78)');
  c.fillStyle = q; c.fillRect(-10, gy - wh, gx + 10, wh + u * .12);
  for (let x = gx - fw - u * .2; x > -u * .3; x -= u * .3) { c.beginPath(); c.moveTo(x - u * .1, gy - wh + 1); c.lineTo(x - u * .1, gy - wh - u * .1); c.lineTo(x - u * .05, gy - wh - u * .15); c.lineTo(x + u * .05, gy - wh - u * .15); c.lineTo(x + u * .1, gy - wh - u * .1); c.lineTo(x + u * .1, gy - wh + 1); c.closePath(); c.fill(); } // merlons
  c.strokeStyle = 'rgba(70,46,28,.13)'; c.lineWidth = 1; for (let y = gy - u * .12; y > gy - wh; y -= u * .12) { c.beginPath(); c.moveTo(-10, y); c.lineTo(gx - fw, y); c.stroke(); }
  q = c.createLinearGradient(gx - fw, 0, gx + fw, 0); q.addColorStop(0, 'rgb(140,100,64)'); q.addColorStop(1, 'rgb(212,162,106)');
  c.fillStyle = q; c.fillRect(gx - fw, gy - fhh, fw * 2, fhh + u * .12);
  c.fillStyle = 'rgba(255,226,170,.2)'; c.fillRect(gx + fw - u * .08, gy - fhh, u * .08, fhh + u * .12); // its lit edge
  c.strokeStyle = 'rgba(70,46,28,.12)'; for (let y = gy - u * .12; y > gy - fhh; y -= u * .12) { c.beginPath(); c.moveTo(gx - fw, y); c.lineTo(gx + fw, y); c.stroke(); }
  const bw = u * .16; // a border band with lozenges round the frame
  c.fillStyle = 'rgba(96,62,36,.55)'; c.fillRect(gx - fw + u * .1, gy - fhh + u * .1, fw * 2 - u * .2, bw); c.fillRect(gx - fw + u * .1, gy - fhh + u * .1, bw, fhh - u * .1); c.fillRect(gx + fw - u * .1 - bw, gy - fhh + u * .1, bw, fhh - u * .1);
  c.fillStyle = 'rgba(236,204,140,.6)';
  const loz = (x, y) => { c.beginPath(); c.moveTo(x, y - bw * .32); c.lineTo(x + bw * .3, y); c.lineTo(x, y + bw * .32); c.lineTo(x - bw * .3, y); c.closePath(); c.fill(); };
  for (let x = gx - fw + u * .1 + bw * .5; x < gx + fw - u * .1; x += bw * .8) loz(x, gy - fhh + u * .1 + bw / 2);
  for (let y = gy - fhh + u * .1 + bw * 1.5; y < gy; y += bw * .8) { loz(gx - fw + u * .1 + bw / 2, y); loz(gx + fw - u * .1 - bw / 2, y); }
  c.fillStyle = 'rgba(80,52,30,.5)'; c.beginPath(); archPath(c, gx, gy + u * .1, ow * 1.22, gy - oh * .62, gy - oh * 1.1); c.fill(); // the stepped frame
  q = c.createLinearGradient(0, gy - oh, 0, gy); q.addColorStop(0, 'rgb(30,20,12)'); q.addColorStop(1, 'rgb(66,42,24)');
  c.fillStyle = q; c.beginPath(); archPath(c, gx, gy + u * .1, ow, gy - oh * .62, gy - oh); c.fill();
  c.strokeStyle = 'rgba(244,212,150,.55)'; c.lineWidth = Math.max(1, u * .025); c.beginPath(); archPath(c, gx, gy + u * .1, ow * 1.08, gy - oh * .62, gy - oh * 1.04); c.stroke();
  q = c.createLinearGradient(gx - fw * 1.6, 0, gx - fw, 0); q.addColorStop(0, 'rgba(40,26,16,0)'); q.addColorStop(1, 'rgba(40,26,16,.35)'); // the frame's shadow on the wall
  c.fillStyle = q; c.fillRect(gx - fw * 1.6, gy - wh, fw * .6, wh + u * .12);
  // two cypresses against the wall (art), lit on the sun's side
  for (const [dx, hh] of [[-1.85, 1.15], [-3.1, 1.3]]) {
    const x = gx + dx * fw; if (x < -u) continue;
    c.fillStyle = 'rgb(30,42,30)'; c.beginPath(); c.moveTo(x, gy - u * hh * 2.1); c.quadraticCurveTo(x + u * .28, gy - u * hh * 1.1, x + u * .16, gy); c.lineTo(x - u * .16, gy); c.quadraticCurveTo(x - u * .28, gy - u * hh * 1.1, x, gy - u * hh * 2.1); c.fill();
    c.fillStyle = 'rgba(150,150,90,.35)'; c.beginPath(); c.moveTo(x + u * .02, gy - u * hh * 2); c.quadraticCurveTo(x + u * .26, gy - u * hh * 1.1, x + u * .14, gy - u * .1); c.lineTo(x + u * .06, gy - u * .1); c.quadraticCurveTo(x + u * .14, gy - u * hh * 1.1, x + u * .02, gy - u * hh * 2); c.fill();
  }
}

// ---------- B: the hall, painted once per size ----------
function paintHall(c, L, F) {
  const { W, H, vx, fy, fh, dh, yBW, win } = L;
  // the back wall: lime plaster, warm, lit from the high windows on the left; dark up under the ceiling
  let q = c.createLinearGradient(0, 0, 0, yBW); q.addColorStop(0, 'rgb(40,28,20)'); q.addColorStop(.35, 'rgb(104,76,50)'); q.addColorStop(.7, 'rgb(132,98,64)'); q.addColorStop(1, 'rgb(112,80,52)');
  c.fillStyle = q; c.fillRect(0, 0, W, yBW + 1);
  q = c.createRadialGradient(win[1][0], win[1][1], 0, win[1][0], win[1][1], fh * 3.4); q.addColorStop(0, 'rgba(255,214,150,.24)'); q.addColorStop(1, 'rgba(255,214,150,0)');
  c.fillStyle = q; c.fillRect(0, 0, W, yBW);
  c.strokeStyle = 'rgba(50,32,20,.12)'; c.lineWidth = 1; for (let y = yBW - fh * .2; y > 0; y -= fh * .2) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // the ceiling's beams over the top of the wall, and a frieze of plain lozenges under them (no writing: art)
  const cy0 = yBW - fh * 2.55;
  if (cy0 > 0) { // a coffered ceiling: beams across, closer together as they go back toward the wall
    q = c.createLinearGradient(0, 0, 0, cy0); q.addColorStop(0, 'rgb(22,15,10)'); q.addColorStop(1, 'rgb(48,32,20)');
    c.fillStyle = q; c.fillRect(0, 0, W, cy0);
    for (let k = 0, y = cy0; y > -fh && k < 30; k++) {
      const gap = fh * .1 * Math.pow(1.35, k), bh = gap * .32;
      c.fillStyle = 'rgba(70,48,30,.9)'; c.fillRect(0, y - bh, W, bh); c.fillStyle = 'rgba(214,170,96,.22)'; c.fillRect(0, y - 1, W, 1);
      for (let x = (k % 2) * gap * .6; x < W; x += gap * 1.2) { c.strokeStyle = 'rgba(214,170,96,.12)'; c.lineWidth = 1; c.strokeRect(x + gap * .15, y - gap + bh * .2, gap * .9, gap - bh * 1.4); }
      y -= gap;
    }
  }
  c.fillStyle = 'rgb(84,58,38)'; c.fillRect(0, cy0, W, fh * .14);
  c.strokeStyle = 'rgba(226,186,112,.4)'; c.lineWidth = 1;
  for (let x = 0; x < W; x += fh * .14) { c.beginPath(); c.moveTo(x, cy0 + fh * .07); c.lineTo(x + fh * .07, cy0 + fh * .02); c.lineTo(x + fh * .14, cy0 + fh * .07); c.lineTo(x + fh * .07, cy0 + fh * .12); c.closePath(); c.stroke(); }
  // the great arch behind the dais (an iwan's frame), its recess and a hanging in it
  const aw = fh * .98, spring = yBW - fh * 1.05, apex = yBW - fh * 1.78;
  q = c.createLinearGradient(vx - aw * 1.4, 0, vx + aw * 1.4, 0); q.addColorStop(0, 'rgb(160,120,80)'); q.addColorStop(1, 'rgb(128,94,62)');
  c.fillStyle = q; c.fillRect(vx - aw * 1.36, apex - fh * .24, aw * 2.72, yBW - apex + fh * .24);
  c.strokeStyle = 'rgba(226,186,112,.6)'; c.lineWidth = Math.max(1.2, fh * .012); c.strokeRect(vx - aw * 1.26, apex - fh * .16, aw * 2.52, yBW - apex + fh * .16);
  q = c.createLinearGradient(0, apex, 0, yBW); q.addColorStop(0, 'rgb(34,22,14)'); q.addColorStop(1, 'rgb(70,48,30)');
  c.fillStyle = q; c.beginPath(); archPath(c, vx, yBW, aw, spring, apex); c.fill();
  c.strokeStyle = 'rgba(200,160,96,.35)'; c.lineWidth = 1; // a hint of muqarnas in the crown
  for (let r = 0; r < 3; r++) { const y = apex + fh * (.12 + r * .1), n = 3 + r * 2, w = aw * (.3 + r * .22); for (let i = 0; i < n; i++) { const x = vx - w + (i + .5) * (2 * w / n); c.beginPath(); c.arc(x, y, w / n, Math.PI, TAU); c.stroke(); } }
  const hx0 = vx - aw * .78, hx1 = vx + aw * .78, hy0 = spring - fh * .08;
  q = c.createLinearGradient(hx0, 0, hx1, 0); q.addColorStop(0, 'rgb(70,22,22)'); q.addColorStop(.5, 'rgb(112,34,30)'); q.addColorStop(1, 'rgb(64,20,20)');
  c.fillStyle = q; c.fillRect(hx0, hy0, hx1 - hx0, yBW - hy0);
  c.strokeStyle = 'rgba(222,178,96,.6)'; c.lineWidth = Math.max(1, fh * .01); c.strokeRect(hx0 + fh * .04, hy0 + fh * .04, hx1 - hx0 - fh * .08, yBW - hy0 - fh * .04);
  c.strokeStyle = 'rgba(222,178,96,.22)';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = mix(hx0, hx1, (i + .5) / 4), y = mix(hy0, yBW, (j + .5) / 3), w = (hx1 - hx0) / 10, h = (yBW - hy0) / 8; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + w, y); c.lineTo(x, y + h); c.lineTo(x - w, y); c.closePath(); c.stroke(); }
  // side niches (lamps hang in them; drawn per frame) and the high windows on the left
  for (const k of [-1, 1]) { const nx = vx + k * fh * 1.9; c.fillStyle = 'rgb(56,38,24)'; c.beginPath(); archPath(c, nx, yBW, fh * .32, yBW - fh * .7, yBW - fh * 1.02); c.fill(); c.strokeStyle = 'rgba(226,186,112,.3)'; c.stroke(); }
  for (const [x, y] of win) { c.fillStyle = 'rgb(255,236,196)'; c.beginPath(); archPath(c, x, y + fh * .2, fh * .07, y + fh * .02, y - fh * .08); c.fill(); c.strokeStyle = 'rgba(120,84,50,.8)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y - fh * .06); c.lineTo(x, y + fh * .2); c.moveTo(x - fh * .07, y + fh * .09); c.lineTo(x + fh * .07, y + fh * .09); c.stroke(); }
  // columns: engaged ones at the arch's frame
  for (const k of [-1, 1]) { const x = vx + k * aw * 1.4; q = c.createLinearGradient(x - fh * .08, 0, x + fh * .08, 0); q.addColorStop(0, 'rgb(84,60,40)'); q.addColorStop(.4, 'rgb(160,120,80)'); q.addColorStop(1, 'rgb(70,50,34)'); c.fillStyle = q; c.fillRect(x - fh * .08, apex - fh * .3, fh * .16, yBW - apex + fh * .3); c.fillStyle = 'rgba(226,186,112,.5)'; c.fillRect(x - fh * .1, apex - fh * .3, fh * .2, fh * .03); }
  // the floor beyond the dais, up to the wall
  q = c.createLinearGradient(0, yBW, 0, fy); q.addColorStop(0, 'rgb(64,46,32)'); q.addColorStop(1, 'rgb(88,64,44)');
  c.fillStyle = q; c.fillRect(0, yBW, W, fy - yBW + 1);
  // the seated people along both sides, in green (their number and rows are art)
  for (const s of SEATED) {
    const x = s.side < 0 ? vx - fh * (1.3 + s.u * 2.2 + s.row * .12) : vx + fh * (1.25 + s.u * 2.6 + s.row * .12);
    if (x < -fh * .3 || x > W + fh * .3) continue;
    const y = fy - fh * (s.row ? .17 : .09), h = fh * (s.row ? .66 : .74);
    sitter(F, c, x, y, h, css(mx3(s.c, [24, 18, 12], .42)), css(mx3(s.tc, [60, 44, 30], .3)), 'rgba(255,214,150,.35)');
  }
  // the dais: a carpet on its top, a riser with a gilt edge
  const d0 = vx - fh * 1.2, d1 = vx + fh * 1.2;
  c.fillStyle = 'rgb(84,58,38)'; poly(c, [[d0, fy - dh], [d1, fy - dh], [d1 - fh * .06, yBW], [d0 + fh * .06, yBW]]); c.fill();
  c.fillStyle = 'rgb(104,30,26)'; poly(c, [[d0 + fh * .1, fy - dh - fh * .01], [d1 - fh * .1, fy - dh - fh * .01], [d1 - fh * .14, yBW + fh * .02], [d0 + fh * .14, yBW + fh * .02]]); c.fill();
  c.strokeStyle = 'rgba(222,178,96,.55)'; c.lineWidth = Math.max(1, fh * .008); c.stroke();
  q = c.createLinearGradient(0, fy - dh, 0, fy); q.addColorStop(0, 'rgb(98,68,44)'); q.addColorStop(1, 'rgb(56,38,26)');
  c.fillStyle = q; c.fillRect(d0, fy - dh, d1 - d0, dh);
  c.fillStyle = 'rgba(226,186,112,.75)'; c.fillRect(d0, fy - dh, d1 - d0, Math.max(1.5, fh * .012));
  c.strokeStyle = 'rgba(226,186,112,.25)'; c.lineWidth = 1; for (let x = d0 + fh * .15; x < d1 - fh * .1; x += fh * .3) c.strokeRect(x, fy - dh * .7, fh * .2, dh * .45);
  // the floor before the dais, and a great carpet on it running toward us
  q = c.createLinearGradient(0, fy, 0, H); q.addColorStop(0, 'rgb(80,58,40)'); q.addColorStop(1, 'rgb(34,24,16)');
  c.fillStyle = q; c.fillRect(0, fy, W, H - fy);
  const k0 = fh * 1.35, k1 = fh * 2.4;
  c.fillStyle = 'rgb(38,40,66)'; poly(c, [[vx - k0, fy + fh * .02], [vx + k0, fy + fh * .02], [vx + k1, H + 2], [vx - k1, H + 2]]); c.fill();
  c.strokeStyle = 'rgba(222,178,96,.35)'; c.lineWidth = 1; // a running pattern in the border
  for (let i = 0; i < 26; i++) { const t0 = i / 26, yy = mix(fy + fh * .03, H, t0), lx = mix(vx - k0 * .93, vx - k1 * .93, t0), rx = mix(vx + k0 * .93, vx + k1 * .93, t0), s = mix(fh * .02, fh * .05, t0); for (const x of [lx, rx]) { c.beginPath(); c.moveTo(x, yy - s); c.lineTo(x + s, yy); c.lineTo(x, yy + s); c.lineTo(x - s, yy); c.closePath(); c.stroke(); } }
  c.fillStyle = 'rgb(110,32,26)'; poly(c, [[vx - k0 * .86, fy + fh * .045], [vx + k0 * .86, fy + fh * .045], [vx + k1 * .86, H + 2], [vx - k1 * .86, H + 2]]); c.fill();
  c.strokeStyle = 'rgba(222,178,96,.45)'; c.lineWidth = Math.max(1, fh * .006); c.stroke();
  const my = mix(fy, H, .5), md = (k, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(vx, my - fh * .32 * k); c.lineTo(vx + fh * .62 * k, my); c.lineTo(vx, my + fh * .42 * k); c.lineTo(vx - fh * .62 * k, my); c.closePath(); c.fill(); };
  md(1, 'rgba(70,18,16,.55)'); md(.72, 'rgba(36,40,70,.55)'); md(.42, 'rgba(150,52,34,.6)'); md(.16, 'rgba(222,178,96,.4)'); // a medallion at its heart
  c.strokeStyle = 'rgba(222,178,96,.3)';
  c.beginPath(); c.moveTo(vx, fy + fh * .1); c.lineTo(vx + fh * .5, my); c.lineTo(vx, H + fh * .3); c.lineTo(vx - fh * .5, my); c.closePath(); c.stroke();
  c.beginPath(); c.moveTo(vx, fy + fh * .2); c.lineTo(vx + fh * .32, my); c.lineTo(vx, H + fh * .1); c.lineTo(vx - fh * .32, my); c.closePath(); c.stroke();
  // a warm haze low in the room
  q = c.createLinearGradient(0, yBW - fh * .6, 0, fy + fh * .2); q.addColorStop(0, 'rgba(255,200,140,0)'); q.addColorStop(.6, 'rgba(255,200,140,.07)'); q.addColorStop(1, 'rgba(255,200,140,0)');
  c.fillStyle = q; c.fillRect(0, yBW - fh * .6, W, fh * 1.1);
  // grain over the whole room
  const pat = c.createPattern(grainTile(), 'repeat'); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .08; c.fillStyle = pat; c.fillRect(0, 0, W, H); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}

// a cached layer: painted at the canvas's own resolution, repainted when the size changes
function cached(st, key, cv, W, H, paint) {
  const d = cv.width / W, w = cv.width, h = Math.round(H * d);
  let c = st[key];
  if (!c || c.width !== w || c.height !== h) { c = st[key] = c || document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); paint(g); }
  return c;
}

S.khudra = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.hisn && S.hisn.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0d0907'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    if (!st.L || st.L.W !== W || st.L.H !== H) st.L = layout(W, H);
    const L = st.L, T = reduced && t === 0 ? 1.3 : t;
    g.translate(0, oy);
    const inA = 1 - seg(p, .275, .31), inB = seg(p, .275, .31);
    if (inA > 0 && !reduced) drawOut(g, L, F, p, T, inA, st, cv);
    if (inB > 0) drawHall(g, L, F, p, T, inB, st, cv);
    // grain and a vignette over both sets
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const vxV = inB > .5 ? L.vx : W * .4, q = g.createRadialGradient(vxV, H * .62, L.M * .35, vxV, H * .62, Math.hypot(W, H) * .78);
    q.addColorStop(0, 'rgba(6,4,3,0)'); q.addColorStop(1, 'rgba(6,4,3,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};

// ---------- A: the Thursday morning; the ranks ride to the gate in green ----------
function drawOut(g, L, F, p, T, alpha, st, cv) {
  const { W, H, hz, RS, road, sun: SU } = L;
  const rise = smooth(seg(p, -.05, .24)), zoom = ease.in(seg(p, .255, .31));
  const [gx, gy] = road[3], gu = RS * road[3][2], zc = [gx, gy - gu * .9];
  g.save(); g.globalAlpha = alpha;
  if (zoom > 0) { const z = 1 + zoom * 3.2; g.translate(zc[0], zc[1]); g.scale(z, z); g.translate(-zc[0], -zc[1]); }
  // the sky, before sunrise to morning, and the sun over the far town
  let q = g.createLinearGradient(0, 0, 0, hz + 4);
  q.addColorStop(0, css(mx3([16, 14, 28], [52, 66, 98], rise))); q.addColorStop(.55, css(mx3([70, 44, 48], [176, 140, 112], rise))); q.addColorStop(.85, css(mx3([132, 70, 38], [236, 186, 128], rise))); q.addColorStop(1, css(mx3([170, 90, 40], [252, 214, 150], rise)));
  g.fillStyle = q; g.fillRect(-W, -H, W * 3, hz + H + 4);
  const sx = SU[0], sy = hz - H * (.01 + .17 * rise);
  g.globalCompositeOperation = 'lighter'; glowA(F, g, sx, sy, H * .6, '255,190,110', .3 + .2 * rise); glowA(F, g, sx, sy, H * .16, '255,226,170', .55); g.globalCompositeOperation = 'source-over';
  g.fillStyle = `rgba(255,240,204,${(.75 + .25 * rise).toFixed(3)})`; g.beginPath(); g.arc(sx, sy, H * .022, 0, TAU); g.fill();
  for (const c of CLOUDS) { // long soft clouds, lit from below by the low sun
    const cx = c.x * W, cy = hz * (c.y + .2), rw = W * c.w * .5, sh = H * c.h / rw;
    for (const [dy, col, k] of [[0, mx3([54, 40, 52], [196, 160, 150], rise), .6], [H * c.h * .45, mx3([190, 100, 56], [255, 216, 168], rise), .55]]) {
      g.save(); g.translate(cx, cy + dy); g.scale(1, sh); glowA(F, g, 0, 0, rw, `${col[0] | 0},${col[1] | 0},${col[2] | 0}`, c.a * k); g.restore();
    }
  }
  // the land (cached), darkened before sunrise; a haze over the horizon
  g.drawImage(cached(st, 'land', cv, W, H, (c) => paintLand(c, L)), 0, 0, W, H);
  q = g.createLinearGradient(0, hz - 2, 0, hz + H * .05); q.addColorStop(0, 'rgba(20,12,24,0)'); q.addColorStop(1, `rgba(20,12,24,${(.55 * (1 - rise)).toFixed(3)})`);
  g.fillStyle = q; g.fillRect(-W, hz - 2, W * 3, H * .05 + 2); g.fillStyle = `rgba(20,12,24,${(.55 * (1 - rise)).toFixed(3)})`; g.fillRect(-W, hz + H * .05, W * 3, H);
  q = g.createLinearGradient(0, hz - H * .06, 0, hz + H * .07); q.addColorStop(0, 'rgba(250,214,160,0)'); q.addColorStop(.45, `rgba(250,214,160,${(.22 + .12 * rise).toFixed(3)})`); q.addColorStop(1, 'rgba(250,214,160,0)');
  g.fillStyle = q; g.fillRect(-W, hz - H * .06, W * 3, H * .13);
  g.globalCompositeOperation = 'lighter'; glowA(F, g, sx, hz, H * .35, '255,200,130', .25 + .15 * rise); g.globalCompositeOperation = 'source-over';
  // the gate's dark mouth glows a little: lamps within (art)
  g.globalCompositeOperation = 'lighter'; glowA(F, g, gx, gy - gu * .55, gu * 1.1, '255,180,100', .22); g.globalCompositeOperation = 'source-over';
  // the column: its head comes from the far town (p 0–.12, the caption's order), then the ranks pass and go in (to .27)
  const lead = p < .12 ? mix(-.1, .45, seg(p, 0, .12)) : mix(.45, 1 + colLen + .1, seg(p, .12, .27));
  const items = [];
  for (const r of COL) {
    const s = lead - r.o; if (s < 0 || s > 1.04) continue;
    const [x0, y0, k] = roadAt(road, Math.min(1, s)), sz = RS * k;
    items.push({ r, s, x: x0 + r.lane * sz * .14, y: y0 + r.lane * sz * .1, sz, a: c01(s / .06) * (1 - seg(s, .95, 1.04)) });
  }
  items.sort((a, b) => a.y - b.y);
  const sunlit = .45 + .55 * rise, rim = `rgba(255,214,150,${(.4 + .4 * rise).toFixed(3)})`;
  for (const it of items) { // their shadows toward us and the left, and the dust they raise (art)
    g.fillStyle = `rgba(50,32,18,${(.28 * it.a).toFixed(3)})`; g.beginPath(); g.ellipse(it.x - it.sz * .35, it.y + it.sz * .02, it.sz * .6, it.sz * .06, 0, 0, TAU); g.fill();
    g.globalCompositeOperation = 'lighter'; glowA(F, g, it.x + it.sz * .5, it.y - it.sz * .1, it.sz * .75, '200,160,110', .12 * it.a); g.globalCompositeOperation = 'source-over';
  }
  for (const it of items) {
    const { r, x, y, sz } = it; g.globalAlpha = alpha * it.a;
    const mc = css(mx3(r.c, [20, 26, 20], .55 - .35 * sunlit)), tc = css(mx3(r.tc, [40, 34, 30], .5 - .4 * sunlit)), ph = it.s * 70 + r.ph;
    if (r.kind === 'foot') { F.manM(g, x, y, sz * 1.12, -1, { pose: 1, ph: it.s * 120 + r.ph, tc, rx: -.025, ry: -.014 }, mc, rim); continue; }
    const hc = r.kind === 'qad' ? css(mx3([142, 136, 124], [46, 40, 36], .6 - .4 * sunlit)) : css(mx3(r.kind === 'cmd' ? [78, 52, 34] : [104, 68, 40], [24, 18, 14], .55 - .35 * sunlit));
    riderG(F, g, x, y, sz, hc, mc, tc, -1, ph, rim, r.kind === 'qad');
    if (r.kind === 'cmd') { g.strokeStyle = `rgba(232,206,150,${(.8 * it.a).toFixed(3)})`; g.lineWidth = Math.max(1, sz * .018); g.beginPath(); g.moveTo(x - sz * .12, y - sz * .62); g.lineTo(x - sz * .26, y - sz * 2.1); g.stroke(); g.fillStyle = g.strokeStyle; g.beginPath(); g.moveTo(x - sz * .26, y - sz * 2.2); g.lineTo(x - sz * .29, y - sz * 2.08); g.lineTo(x - sz * .235, y - sz * 2.09); g.closePath(); g.fill(); }
    if (r.kind === 'haj') { g.strokeStyle = `rgba(190,150,96,${(.9 * it.a).toFixed(3)})`; g.lineWidth = Math.max(1, sz * .022); g.beginPath(); g.moveTo(x - sz * .16, y - sz * .7); g.lineTo(x - sz * .2, y - sz * 1.62); g.stroke(); }
  }
  g.globalAlpha = alpha;
  // the ranks named over each as it passes, from the caption's own words
  const show = seg(p, .12, .14) * (1 - seg(p, .245, .26)), fs = Math.max(13, Math.min(19, L.M * .024));
  if (show > 0) for (const [nm, oc] of RANKS) {
    const s = lead - oc, a = show * bell(s, .3, 1); if (a <= 0) continue;
    const [x, y, k] = roadAt(road, Math.min(1, s));
    F.label(g, nm, x, y - RS * k * 1.75, fs, a, '243,217,143', FONT.ui);
  }
  g.restore();
}

// ---------- B: the hall ----------
function drawHall(g, L, F, p, T, alpha, st, cv) {
  const { W, H, vx, fy, fh, dh, ch, cw, yc0, seatY, mx, hm, cuffX, cuffY, xs, win, wide } = L;
  g.save(); g.globalAlpha = alpha;
  const zin = 1.12 - .12 * ease.out(seg(p, .275, .33)); // a slight settle as we come in
  const zw = ease.io(seg(p, .935, 1)), z = zin * (1 + .42 * zw), zc = [mix(vx, vx - fh * .25, zw), seatY - fh * .32];
  g.translate(zc[0], zc[1]); g.scale(z, z); g.translate(-zc[0], -zc[1]);
  g.drawImage(cached(st, 'hall', cv, W, H, (c) => paintHall(c, L, F)), 0, 0, W, H);
  // the day in the hall: full light, then the late light of the end (art)
  const late = seg(p, .93, 1), still = bell(p, .755, .86);
  // the shafts from the high windows, the pools they lay, the dust in them
  g.globalCompositeOperation = 'lighter';
  const sk = .5, shaftA = (reduced ? .9 : .8 + .2 * Math.sin(T * .3)) * (1 - .55 * late) * (1 - .45 * still);
  for (const [x, y] of win) {
    const len = (fy - y) * 1.05, ex = x + len * sk, w0 = fh * .07, w1 = fh * .2;
    const q = g.createLinearGradient(x, y, ex, y + len); q.addColorStop(0, `rgba(255,226,170,${(.2 * shaftA).toFixed(3)})`); q.addColorStop(1, `rgba(255,226,170,${(.03 * shaftA).toFixed(3)})`);
    g.fillStyle = q; poly(g, [[x - w0, y], [x + w0, y], [ex + w1, y + len], [ex - w1, y + len]]); g.fill();
    glowA(F, g, ex, y + len, fh * .5, '255,214,150', .16 * shaftA);
  }
  for (const m of MOTES) {
    const [x, y] = win[m.w], len = (fy - y) * 1.05, k = (m.k + (reduced ? 0 : T * .012 * m.s)) % 1, yy = y + len * k, xx = x + len * k * sk + (m.u - .5) * fh * (.1 + .25 * k) + Math.sin(T * .7 + m.ph) * fh * .02;
    g.fillStyle = `rgba(255,236,200,${(.45 * shaftA * Math.sin(k * Math.PI)).toFixed(3)})`; g.fillRect(xx, yy, 1.4, 1.4);
  }
  for (const k of [-1, 1]) { // the lamps in the side niches (art)
    const lx = vx + k * fh * 1.9, ly = L.yBW - fh * .5, fl = reduced ? 1 : .85 + .15 * Math.sin(T * 4.1 + k) * Math.sin(T * 2.3);
    glowA(F, g, lx, ly, fh * .45, '255,180,100', .3 * fl * (.6 + .6 * late));
  }
  g.globalCompositeOperation = 'source-over';
  for (const k of [-1, 1]) { const lx = vx + k * fh * 1.9, ly = L.yBW - fh * .5; g.strokeStyle = 'rgba(120,90,50,.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(lx, ly - fh * .45); g.lineTo(lx, ly - fh * .03); g.stroke(); g.fillStyle = '#e8c37a'; g.beginPath(); g.ellipse(lx, ly, fh * .03, fh * .018, 0, 0, TAU); g.fill(); }

  // ----- the two great cushions, set one on the other («وسادتين عظيمتين») -----
  const c1 = reduced ? 1 : ease.out(seg(p, .31, .345)), c2 = reduced ? 1 : ease.out(seg(p, .345, .38));
  const cushion = (y, k) => {
    if (k <= 0) return;
    const yy = y - (1 - k) * fh * .5, x0 = vx - cw / 2, x1 = vx + cw / 2, bulge = ch * .5;
    g.save(); g.globalAlpha *= k;
    g.beginPath(); g.moveTo(x0, yy - ch * .12);
    g.bezierCurveTo(x0 - bulge, yy - ch * .3, x0 - bulge, yy - ch * .75, x0 + ch * .05, yy - ch * .92);
    g.bezierCurveTo(vx - cw * .2, yy - ch * 1.2, vx + cw * .2, yy - ch * 1.2, x1 - ch * .05, yy - ch * .92);
    g.bezierCurveTo(x1 + bulge, yy - ch * .75, x1 + bulge, yy - ch * .3, x1, yy - ch * .12);
    g.bezierCurveTo(vx + cw * .2, yy + ch * .1, vx - cw * .2, yy + ch * .1, x0, yy - ch * .12); g.closePath();
    const q = g.createLinearGradient(0, yy - ch * 1.1, 0, yy); q.addColorStop(0, '#c4603e'); q.addColorStop(.45, '#94381f'); q.addColorStop(1, '#4e1c10');
    g.fillStyle = q; g.fill();
    g.strokeStyle = 'rgba(240,200,120,.85)'; g.lineWidth = Math.max(1, fh * .007);
    for (const f of [.3, .62]) { g.beginPath(); g.moveTo(x0 + ch * .1, yy - ch * f); g.bezierCurveTo(vx - cw * .2, yy - ch * (f + .14), vx + cw * .2, yy - ch * (f + .14), x1 - ch * .1, yy - ch * f); g.stroke(); }
    g.fillStyle = '#e0bc66'; for (const sd of [-1, 1]) { const tx = vx + sd * (cw / 2 + bulge * .55); g.beginPath(); g.moveTo(tx, yy - ch * .55); g.lineTo(tx + sd * ch * .2, yy - ch * .2); g.lineTo(tx + sd * ch * .02, yy - ch * .22); g.closePath(); g.fill(); g.beginPath(); g.arc(tx, yy - ch * .55, ch * .09, 0, TAU); g.fill(); } // the tassels
    g.restore();
  };
  g.fillStyle = 'rgba(20,10,6,.35)'; g.beginPath(); g.ellipse(vx, yc0, cw * .6, ch * .18, 0, 0, TAU); g.fill();
  cushion(yc0, c1); cushion(yc0 - ch, c2);
  // ----- al-Ma'mun's seat level with the top of the cushions: a gold line between them while it is told (art) -----
  const seatW = hm * .46, level = reduced ? 0 : seg(p, .375, .4) * (1 - seg(p, .44, .47));
  if (level > 0) {
    g.strokeStyle = `rgba(243,217,143,${(.95 * level).toFixed(3)})`; g.lineWidth = Math.max(1.8, fh * .009); g.setLineDash([fh * .035, fh * .022]);
    g.beginPath(); g.moveTo(vx + cw * .5 + ch * .3, seatY); g.lineTo(mx - seatW, seatY); g.stroke(); g.setLineDash([]);
    g.globalCompositeOperation = 'lighter'; glowA(F, g, vx + cw * .5 + ch * .3, seatY, fh * .12, '243,200,110', .5 * level); glowA(F, g, mx - seatW, seatY, fh * .12, '243,200,110', .5 * level); g.globalCompositeOperation = 'source-over';
  }

  // ----- he comes along the dais and sits; then the hand -----
  const walkIn = reduced ? 1 : ease.io(seg(p, .385, .415)), sitK = reduced ? 1 : seg(p, .412, .43);
  const raise = reduced ? 1 : ease.io(seg(p, .455, .475)) * (1 - ease.io(seg(p, .615, .635)));
  const beck = reduced ? 0 : bell(p, .942, .966);
  const amb = .78 - .18 * late;
  if (window.Holy && walkIn > 0) {
    const speak = reduced ? 0 : bell(p, .77, .845);
    const arms = raise > .02 ? [[mix(-.12, L.cuff[0], raise), mix(-.25, L.cuff[1], raise)]] : beck > .02 ? [[mix(-.12, -.2, beck), mix(-.25, -.34, beck)]] : speak > .02 ? [[mix(-.12, -.21, speak), mix(-.25, -.37, speak)]] : undefined;
    if (sitK < 1) { // walking in along the dais from the left, his sword at his side
      const X = mix(vx - fh * 1.05, vx, walkIn);
      g.save(); g.globalAlpha *= 1 - sitK;
      Holy.draw(g, { who: 'ridakh', pose: walkIn < 1 ? 'walk' : 'stand', x: X, y: fy - dh - fh * .04, h: fh, t: T, phase: (walkIn * 3) % 1, amb, sword: true, plain: true });
      g.restore();
    }
    if (sitK > 0) {
      g.save(); g.globalAlpha *= sitK;
      drawSword(g, vx, seatY, fh);
      Holy.draw(g, { who: 'ridakh', pose: 'sit', x: vx, y: seatY, h: fh, t: T, amb, arms });
      drawHilt(g, vx, seatY, fh);
      g.restore();
    }
  }
  // ----- al-'Abbas first, then the people, one by one: each steps up, his hand under his, and goes (their number is art) -----
  const tin = [.43].concat([0, 1, 2, 3, 4, 5].map((k) => .552 + k * .0105)), din = [.015, .003, .003, .003, .003, .003, .003];
  const tup = [.505, ...tin.slice(1).map((v) => v + .0032)], dup = [.022, .0025, .0025, .0025, .0025, .0025, .0025];
  const tout = [.535, ...tin.slice(1).map((v) => v + .0074)], dout = [.02, .006, .006, .006, .006, .006, .006];
  const fill = reduced ? 1 : smooth(seg(p, .395, .44)), gone = reduced ? 0 : seg(p, .615, .63);
  let adv = 0; for (let j = 0; j < LINE.length; j++) adv += reduced ? (j < 2 ? 1 : 0) : seg(p, tin[j], tin[j] + din[j]);
  const zz = (sg) => .5 - .5 * Math.cos(Math.PI * sg); // every other man a step nearer to us
  const qpos = (sg) => [xs - fh * .4 * sg, fy + fh * .035 * zz(sg), 1 + .04 * zz(sg)]; // the line along the front of the dais, to the left
  const men = [];
  for (let j = 0; j < LINE.length; j++) {
    const man = LINE[j], out = reduced ? (j === 0 ? 1 : 0) : seg(p, tout[j], tout[j] + dout[j]);
    if (out >= 1 || gone >= 1) continue;
    let x, y, k, a = 1 - gone, walk = 0, up = 0, lamp = false, dir = 1;
    if (out > 0) { // he turns and goes off to the left, nearer to us, fading
      x = xs - fh * 1.5 * out; y = fy + fh * .07 * Math.min(1, out * 3); k = 1 + .05 * out; a *= 1 - smooth(seg(out, .4, 1)); walk = 1; dir = -1;
    } else {
      const sg = (j + 1) - adv + 5 * (1 - fill), at = Math.max(0, sg);
      [x, y, k] = qpos(at);
      if (sg > 4.2) a *= 1 - seg(sg, 4.2, 5.2);
      walk = !reduced && (fill < 1 || (at > 0 && at < 1)) ? 1 : 0;
      up = reduced ? (j === 1 ? 1 : 0) : seg(p, tup[j], tup[j] + dup[j]) * (1 - seg(p, tout[j] - .001, tout[j] + .002));
      if (at < .05 && up > 0) lamp = true;
    }
    if (a <= 0) continue;
    men.push({ j, man, x, y, k, a, walk, up, lamp, dir });
  }
  const shake = []; // the hands that meet his: a gold touch
  men.sort((m1, m2) => m1.y - m2.y);
  const mcol = (c, kk = 0) => css(mx3(c, [26, 20, 14], .3 + kk + .15 * late));
  const mrim = `rgba(255,214,150,${(.38 - .2 * late).toFixed(3)})`;
  for (const m of men) {
    g.save(); g.globalAlpha *= m.a;
    const hgt = fh * m.man.h * m.k, ut = Math.max(0, Math.min(1, ((fy - (cuffY + fh * .035)) / hgt - .64) / .3));
    const hand = F.manM(g, m.x, m.y, hgt, m.dir, { pose: m.walk, ph: (m.x / fh) * 9, lamp: m.lamp, up: ut * m.up, tc: mcol(m.man.tc, -.25), rx: -.02 * m.dir, ry: -.012 }, mcol(m.man.c), mrim);
    if (hand && m.up > .85) shake.push(hand);
    g.restore();
  }
  if (shake.length) { g.globalCompositeOperation = 'lighter'; for (const [hx, hy] of shake) glowA(F, g, (hx + cuffX) / 2, (hy + cuffY) / 2, fh * .14, '243,200,110', .6); g.globalCompositeOperation = 'source-over'; }
  // ----- the orators and poets stand before the dais and speak, one after the other (two drawn; their places are art) -----
  const ORS = [[.645, .678, vx - fh * .78, fy + fh * .02, .95], [.668, .705, vx - fh * 1.3, fy - fh * .05, .9]];
  for (const [o0, o1, ox, oyy, ok] of ORS) {
    const on = reduced ? 0 : seg(p, o0, o0 + .008) * (1 - seg(p, o1, o1 + .008)); if (on <= 0 || ox < -fh * .2) continue;
    const sp = .5 + .5 * Math.sin((p - o0) * 260);
    g.save(); g.globalAlpha *= on;
    F.manM(g, ox, oyy, fh * ok, -1, { lamp: true, up: .8 + .2 * sp, tc: css([226, 220, 204]), rx: .02, ry: -.012 }, css([40, 92, 60]), mrim); // he faces the hall
    g.restore();
    for (let r = 0; r < 3; r++) { const f = ((p - o0) * 90 + r / 3) % 1, rr = fh * (.1 + .5 * f); g.strokeStyle = `rgba(243,217,143,${(.32 * on * (1 - f)).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.arc(ox - fh * ok * .02, oyy - fh * ok * .95, rr, Math.PI * .7, Math.PI * 1.3); g.stroke(); }
  }
  // ----- the purses set down on the carpet before him, then taken one by one, to either side, until none is left -----
  const NP = wide ? 10 : 8, rowN = NP / 2;
  for (let i = 0; i < NP; i++) {
    const row = i < rowN ? 0 : 1, col = i % rowN;
    const x = vx - fh * .2 + (col - (rowN - 1) / 2) * fh * (wide ? .2 : .19) + row * fh * .1, y = fy + fh * (.13 + row * .1), s = fh * (.15 + row * .02);
    const put = reduced ? 0 : ease.out(seg(p, .63 + i * .003, .64 + i * .003)), ti = (i * 7) % NP, take = reduced ? 0 : ease.io(seg(p, .69 + ti * .0042, .699 + ti * .0042));
    if (put <= 0 || take >= 1) continue;
    const side = ti % 2 ? 1 : -1, ax = mix(x, x + side * fh * 1.6, take), ay = y - Math.sin(take * Math.PI) * fh * .45 - (1 - put) * fh * .3;
    purse(g, ax, ay, s, put * (1 - smooth(seg(take, .45, 1))));
  }

  // ----- al-Ma'mun's seat and al-Ma'mun on it, from behind, nearest to us -----
  const turn = reduced ? .6 : .25 + .55 * bell(p, .47, .53) + .2 * seg(p, .53, .6);
  const front = seatY + hm * .3;
  let q = g.createLinearGradient(0, seatY, 0, front); q.addColorStop(0, '#5a321c'); q.addColorStop(1, '#2a180e');
  g.fillStyle = q; g.fillRect(mx - seatW, seatY - hm * .01, seatW * 2, front - seatY);
  g.fillStyle = 'rgb(116,34,28)'; poly(g, [[mx - seatW - hm * .03, seatY - hm * .015], [mx + seatW + hm * .03, seatY - hm * .015], [mx + seatW * .96, front - hm * .04], [mx - seatW * .96, front - hm * .04]]); g.fill(); // the carpet over it («وفرشه»)
  g.strokeStyle = 'rgba(226,186,112,.75)'; g.lineWidth = Math.max(1, fh * .008); g.stroke();
  g.fillStyle = 'rgba(226,186,112,.7)'; for (let x = mx - seatW * .94; x < mx + seatW * .94; x += hm * .025) g.fillRect(x, front - hm * .04, hm * .008, hm * .035); // its fringe
  mamun(F, g, mx, seatY, hm, turn, css(mx3([30, 50, 38], [10, 12, 10], .15 + .3 * late)), css([156, 148, 130]), `rgba(255,214,150,${(.55 - .25 * late).toFixed(3)})`);
  // a long bolster across the back of his seat, between us and him
  const by0 = seatY - hm * .075, by1 = seatY + hm * .025, bx0 = mx - seatW * .9, bx1 = mx + seatW * .9, br = (by1 - by0) / 2;
  q = g.createLinearGradient(0, by0, 0, by1); q.addColorStop(0, '#b0503a'); q.addColorStop(.5, '#7e2c1a'); q.addColorStop(1, '#3e160c');
  g.fillStyle = q; g.beginPath(); g.moveTo(bx0, by0); g.lineTo(bx1, by0); g.arc(bx1, by0 + br, br, -Math.PI / 2, Math.PI / 2); g.lineTo(bx0, by1); g.arc(bx0, by0 + br, br, Math.PI / 2, Math.PI * 1.5); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(240,200,120,.7)'; g.lineWidth = Math.max(1, fh * .006); for (let i = 1; i < 6; i++) { const x = mix(bx0, bx1, i / 6); g.beginPath(); g.moveTo(x, by0 + 1); g.lineTo(x, by1 - 1); g.stroke(); }

  // ----- canvas words: who is who, and his answer (cut from the captions) -----
  const fs = Math.max(12, Math.min(17, L.M * .022));
  F.label(g, 'المأمون', mx - hm * .02, seatY - hm * .76, fs, (reduced ? .8 : seg(p, .3, .33) * (1 - seg(p, .5, .53))) * .85, '235,233,228', FONT.ui);
  const abbas = men.find((m) => m.j === 0);
  if (abbas) F.label(g, 'العبّاس بن المأمون', abbas.x, abbas.y - fh * 1.06, fs, (reduced ? 0 : seg(p, .425, .44) * (1 - seg(p, .53, .545))) * abbas.a, '235,233,228', FONT.ui);
  const hk = reduced ? 1 : seg(p, .49, .505) * (1 - seg(p, .565, .58));
  if (hk > 0) F.label(g, '«هكذا كان يبايع»', wide ? vx : Math.max(fs * 4.5, vx - fh * .1), seatY - fh * 1.0, Math.max(15, Math.min(26, L.M * .032)), hk);

  // ----- his sentence: the hall stills and the light gathers on him; at the end the late light (art) -----
  const dim = Math.max(still * .5, late * .45);
  if (dim > 0) {
    const hx = mix(vx, vx - fh * .2, late), hy = seatY - fh * .3, q2 = g.createRadialGradient(hx, hy, fh * .25, hx, hy, fh * 2.4);
    q2.addColorStop(0, 'rgba(8,6,4,0)'); q2.addColorStop(1, `rgba(8,6,4,${(.75 * dim).toFixed(3)})`); g.fillStyle = q2; g.fillRect(-W, -H, W * 3, H * 3);
    g.globalCompositeOperation = 'lighter'; glowA(F, g, hx, hy, fh * .9, '255,214,150', .22 * dim); g.globalCompositeOperation = 'source-over';
  }
  if (still > 0 && !reduced) { // the sound of the one sentence, going out over the hall (art)
    for (let r = 0; r < 3; r++) { const f = ((p - .755) * 40 + r / 3) % 1, rr = fh * (.35 + 1.4 * f); g.strokeStyle = `rgba(243,217,143,${(.28 * still * (1 - f)).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath(); g.arc(vx, seatY - fh * .5, rr, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); }
  }
  // ----- the man of his own he draws near («فأومأ إليّ … فدنوت منه»), at the end -----
  const near = reduced ? 0 : seg(p, .948, .975), bow = reduced ? 0 : seg(p, .972, .99);
  if (late > 0) {
    const x = mix(xs - fh * .45, xs - fh * .04, ease.io(near)), y = fy - fh * .01;
    g.save(); g.globalAlpha *= smooth(seg(p, .93, .945));
    F.manM(g, x, y, fh * .97, 1, { pose: near > 0 && near < 1 ? 1 : 0, ph: near * 14, bow: .3 * bow, tc: css([230, 224, 208]), rx: -.02, ry: -.012 }, css([42, 98, 66]), 'rgba(255,214,150,.5)');
    g.restore();
  }
  g.restore();
  // ----- the dirham: «فضُربت له الدراهم وطُبع عليها اسم الرضا» (the name only; its look is art) -----
  const coinIn = reduced ? 0 : seg(p, .862, .88) * (1 - seg(p, .918, .936));
  if (coinIn > 0) drawCoin(g, L, F, p, coinIn, alpha);
}

// a plain sword in its scabbard at his left side (on our right), the hilt by his hip, the tip on the cushion; holy.js draws
// none in 'sit'. drawSword lays the scabbard under him; drawHilt puts the guard and grip over his cloak's edge.
const SW = (x, y, h) => { const hx = x + h * .245, hy = y - h * .21, tx = x + h * .4, ty = y + h * .03; return { hx, hy, ang: Math.atan2(ty - hy, tx - hx), len: Math.hypot(tx - hx, ty - hy) }; };
function drawSword(g, x, y, h) {
  const { hx, hy, ang, len } = SW(x, y, h);
  g.save(); g.translate(hx, hy); g.rotate(ang);
  g.fillStyle = '#22140c'; g.beginPath(); g.moveTo(0, -h * .019); g.lineTo(len, -h * .014); g.quadraticCurveTo(len + h * .028, 0, len, h * .014); g.lineTo(0, h * .019); g.closePath(); g.fill(); // the scabbard
  g.strokeStyle = 'rgba(240,206,130,.55)'; g.lineWidth = Math.max(.8, h * .004); g.stroke();
  g.fillStyle = '#d6b158'; g.fillRect(len * .3, -h * .019, h * .016, h * .038); g.fillRect(len * .62, -h * .017, h * .014, h * .034); g.beginPath(); g.moveTo(len - h * .03, -h * .016); g.lineTo(len + h * .03, 0); g.lineTo(len - h * .03, h * .016); g.closePath(); g.fill();
  g.restore();
}
function drawHilt(g, x, y, h) {
  const { hx, hy, ang } = SW(x, y, h);
  g.save(); g.translate(hx, hy); g.rotate(ang);
  g.fillStyle = '#d6b158'; g.fillRect(-h * .006, -h * .022, h * .03, h * .044); // the locket
  g.fillStyle = '#c9a54e'; g.fillRect(-h * .018, -h * .055, h * .016, h * .11); // the bar guard
  g.fillStyle = '#6e5224'; g.fillRect(-h * .09, -h * .013, h * .074, h * .026); // the grip
  g.fillStyle = '#e3c674'; g.beginPath(); g.arc(-h * .098, 0, h * .02, 0, TAU); g.fill(); // the pommel
  g.restore();
}
function drawCoin(g, L, F, p, a, alpha) {
  const { W, H, vx, fy, fh, wide, M } = L;
  g.save(); g.globalAlpha = a * alpha;
  g.fillStyle = 'rgba(8,6,4,.72)'; g.fillRect(0, 0, W, H);
  const cx = wide ? vx + fh * .15 : W * .5, cy = wide ? fy - fh * .62 : fy - fh * .72, Rr = wide ? M * .17 : Math.min(W * .27, H * .13);
  // the heap of new coins under it (art)
  for (let i = 0; i < 14; i++) {
    const hx = cx + (((i * 53) % 19) / 19 - .5) * Rr * 2.2, hy = cy + Rr * 1.35 + ((i * 7) % 5) * Rr * .05 - (i < 5 ? Rr * .1 : 0);
    const q0 = g.createLinearGradient(hx - Rr * .2, 0, hx + Rr * .2, 0); q0.addColorStop(0, '#8d8a84'); q0.addColorStop(.5, '#e2dfd8'); q0.addColorStop(1, '#9a968f');
    g.fillStyle = q0; g.beginPath(); g.ellipse(hx, hy, Rr * .2, Rr * .06, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(60,56,50,.6)'; g.lineWidth = 1; g.stroke();
  }
  const turn = ease.out(seg(p, .862, .9)), sx = Math.max(.02, Math.cos((1 - turn) * Math.PI / 2));
  g.globalCompositeOperation = 'lighter'; glowA(F, g, cx, cy, Rr * 2.2, '230,226,214', .18 * turn); g.globalCompositeOperation = 'source-over';
  g.save(); g.translate(cx, cy); g.scale(sx, 1);
  g.fillStyle = '#5e5b55'; g.beginPath(); g.arc(Rr * .03 / sx, Rr * .03, Rr, 0, TAU); g.fill(); // its edge
  const q = g.createRadialGradient(-Rr * .3, -Rr * .35, Rr * .1, 0, 0, Rr); q.addColorStop(0, '#f3f1ea'); q.addColorStop(.6, '#c4c0b6'); q.addColorStop(1, '#8e8a82');
  g.fillStyle = q; g.beginPath(); g.arc(0, 0, Rr, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(250,248,240,.8)'; g.lineWidth = Math.max(1.5, Rr * .03); g.beginPath(); g.arc(0, 0, Rr * .95, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(80,76,70,.55)'; g.lineWidth = Math.max(1, Rr * .015); g.beginPath(); g.arc(0, 0, Rr * .72, 0, TAU); g.stroke();
  g.beginPath(); g.arc(0, 0, Rr * .66, 0, TAU); g.stroke();
  if (sx > .35) { // the name, struck: a dark cut with a light lip (the coin's inscription: stays Arabic in English mode)
    const fsz = Rr * .4; g.font = `${fsz.toFixed(1)}px ${FONT.kufi}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    const txt = 'الرضا', ka = c01((sx - .35) / .3);
    g.fillStyle = `rgba(252,250,244,${(.8 * ka).toFixed(3)})`; g.fillText(txt, Rr * .015, Rr * .02);
    g.fillStyle = `rgba(78,74,68,${(.92 * ka).toFixed(3)})`; g.fillText(txt, 0, 0);
  }
  const sh = c01((p - .87) / .05); // a glint passing over it
  g.globalCompositeOperation = 'lighter'; const q3 = g.createLinearGradient(-Rr + sh * Rr * 2.6 - Rr * .5, -Rr, -Rr + sh * Rr * 2.6, Rr); q3.addColorStop(0, 'rgba(255,255,255,0)'); q3.addColorStop(.5, 'rgba(255,255,255,.22)'); q3.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q3; g.beginPath(); g.arc(0, 0, Rr, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over';
  g.restore();
  g.restore();
}
})();
