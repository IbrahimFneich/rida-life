(() => {
// هذه تربتي (Sanabad, 'Uyun 2:147 h1, Abu al-Salt; al-Irshad 2:271 in the gloss). On his way to Marw he leans against
// the mountain the cooking-pots are cut from, enters the house of Humayd b. Qahtaba al-Ta'i and the domed room with Harun
// al-Rashid's grave, draws with his hand beside it and says «هذه تربتي وفيها أُدفن…»; then he turns to the qibla, prays
// rak'as, makes du'a, and prostrates long; Abu al-Salt counted five hundred tasbihs in it; then he leaves. Ported from the
// approved draft (proto/preview/_script.js, drawTurba). al-Rida only by Holy.draw (who 'rida'); Abu al-Salt, who tells
// it in the first person («فأحصيت»), a faceless man (S.hisn.F.manM / sit). Harun's grave a plain box: no writing,
// nothing in it drawn.
//   0–.5  (a) night; he walks in at the door on the right, Abu al-Salt behind him; he bends and draws a line beside the
//         grave (.6–.86); «هذه تربتي» under it (.84–.94)
//   .5–1  (b) he faces the qibla (left): two rak'as, a seated du'a, then the long prostration (.66–.93 of p); the count
//         rises to ٥٠٠ over Abu al-Salt where he sits; he stands and leaves (.96–1)
// Invented: the lamp, the niche, the night and its stars, the room cut away, which side of the grave the line lies on,
// the number of rak'as and the du'a's posture, Abu al-Salt's place, the counter.
const R = rng(147);
const STARS = Array.from({ length: 150 }, () => ({ x: R(), y: R() ** 1.3, r: .4 + R(), a: .2 + R() * .5, sp: .5 + R(), ph: R() * TAU }));
// the prayer: [until b, pose]; then the long sujud, standing, leaving
const PRAYER = [[.03, 'stand'], [.06, 'ruku'], [.09, 'sujud'], [.12, 'stand'], [.15, 'ruku'], [.18, 'sujud'], [.21, 'stand'], [.24, 'ruku'], [.27, 'sujud'], [.33, 'sit'], [.86, 'sujud'], [.92, 'stand']]; // «ركعات»: three drawn

S.turba = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.hisn && S.hisn.F; if (!Fk) return;
    const { glow, manM, sit, label, stars, rgb } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the room keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t;
    const ph = p < .5 ? 'a' : 'b', a = seg(p, 0, .5), b = seg(p, .5, 1);
    const M = Math.min(W, H), py = wide ? H * .82 : H * .88, vx = wide ? W * .34 : W * .5, HW = wide ? Math.min(W * .54, M * 1.15) : W * .96;
    const x0 = vx - HW / 2, x1 = vx + HW / 2, wt = py - M * .4, wall = M * .03;
    let q = g.createLinearGradient(0, 0, 0, oy + py); q.addColorStop(0, '#07060a'); q.addColorStop(.7, '#1d1320'); q.addColorStop(1, '#5a2c18');
    g.fillStyle = q; g.fillRect(0, 0, W, oy + py);
    g.translate(0, oy);
    stars(g, STARS, W, py * .55, T);
    // the mountain the cooking-pots are cut from («الجبل الذي تُنحت منه القدور»), behind the house
    g.fillStyle = '#150e0c'; g.beginPath(); g.moveTo(x0 - M * .5, py); g.lineTo(x0 - M * .12, py - M * .5); g.lineTo(x0 + M * .06, py - M * .42); g.lineTo(x0 + M * .3, py - M * .58); g.lineTo(x0 + M * .62, py); g.closePath(); g.fill();
    q = g.createLinearGradient(0, py, 0, H); q.addColorStop(0, '#2a1a10'); q.addColorStop(1, '#0c0906');
    g.fillStyle = q; g.fillRect(0, py, W, H - py + 2);
    // the domed room in Humayd b. Qahtaba's house, cut away so we see in
    g.fillStyle = '#120c09'; g.fillRect(x0, wt, HW, py - wt);
    g.beginPath(); g.ellipse(vx, wt, HW * .3, M * .24, 0, Math.PI, TAU); g.fill();
    const lampx = vx + HW * .04, lampy = wt + M * .06, fl = reduced ? 1 : .92 + .08 * Math.sin(T * 5.3);
    g.globalCompositeOperation = 'lighter'; glow(g, lampx, lampy, M * .55, '240,170,90', .28 * fl); g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgba(120,84,44,.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(lampx, wt - M * .2); g.lineTo(lampx, lampy); g.stroke();
    g.fillStyle = `rgba(255,214,150,${(.9 * fl).toFixed(3)})`; g.beginPath(); g.arc(lampx, lampy, M * .009, 0, TAU); g.fill();
    g.strokeStyle = '#4a2f1c'; g.lineWidth = wall; g.beginPath(); g.ellipse(vx, wt, HW * .3, M * .24, 0, Math.PI, TAU); g.stroke();
    g.fillStyle = '#4a2f1c'; g.fillRect(x0 - wall, wt - wall / 2, HW * .2 + wall * 1.5, wall); g.fillRect(x1 - HW * .2 - wall / 2, wt - wall / 2, HW * .2 + wall * 1.5, wall);
    g.fillRect(x0 - wall, wt, wall, py - wt);                 // the qibla wall (left)
    g.fillRect(x1, wt, wall, (py - wt) * .34);                // over the door (right)
    g.fillStyle = '#0c0806'; g.beginPath(); g.moveTo(x0, py); g.lineTo(x0, py - M * .2); g.quadraticCurveTo(x0 + M * .035, py - M * .25, x0 + M * .05, py - M * .2); g.lineTo(x0 + M * .05, py); g.closePath(); g.fill(); // a niche toward the qibla (art)
    // Harun's grave: a plain box, no writing
    const gxx = vx + HW * .2, gw = HW * .2, gh = M * .06;
    g.fillStyle = '#231813'; g.fillRect(gxx - gw / 2, py - gh, gw, gh); g.fillStyle = '#35241b'; g.fillRect(gxx - gw / 2 - 3, py - gh - 4, gw + 6, 5);
    label(g, 'قبر هارون', gxx, py + Math.max(15, Math.min(22, M * .034)), Math.max(11, Math.min(14, M * .022)), .75, '162,156,150', FONT.ui);
    // the line he draws with his hand beside it («ثمّ خطّ بيده إلى جانبه»); its side of the grave is art
    const fh = M * (wide ? .25 : .28), amb = .5;
    const lx0 = gxx - gw / 2 - HW * .05, lx1 = lx0 - gw * .9, hx = lx1 - fh * .45, ln = reduced ? 1 : ph === 'a' ? ease.io(seg(a, .6, .86)) : 1;
    if (ln > 0) {
      const xe = mix(lx1, lx0, ln), pulse = reduced ? 1 : .8 + .2 * Math.sin(T * 1.6);
      g.globalCompositeOperation = 'lighter'; glow(g, (lx1 + xe) / 2, py, Math.abs(lx1 - xe) * .9 + 8, '243,200,110', .3 * pulse); g.globalCompositeOperation = 'source-over';
      g.strokeStyle = `rgba(243,217,143,${(.95 * pulse).toFixed(3)})`; g.lineWidth = Math.max(2, M * .005); g.beginPath(); g.moveTo(lx1, py + 2); g.lineTo(xe, py + 2); g.stroke();
    }
    const tsize = Math.max(15, Math.min(22, M * .034)), ty = py + Math.max(22, Math.min(34, M * .05));
    // English runs wider: the saying keeps clear of the grave's label on its right
    let tx = (lx0 + lx1) / 2;
    if (window.EN?.on) {
      g.font = `${Math.max(11, Math.min(14, M * .022)).toFixed(1)}px ${FONT.ui}`; const gl = gxx - g.measureText(enTr('قبر هارون')).width / 2;
      g.font = `${tsize.toFixed(1)}px ${FONT.naskh}`; tx = Math.min(tx, gl - 10 - g.measureText(enTr('«هذه تربتي»')).width / 2);
    }
    // Abu al-Salt: in behind him, then seated between the grave and the door while he prays (his place is art)
    const sal = rgb([26, 18, 14]), srim = 'rgba(255,200,140,.3)', salX = Math.min(x1 - fh * .3, gxx + gw * .5 + fh * .35), salH = fh * .92;
    if (ph === 'a') {
      const walk = ease.io(seg(a, .14, .58)), X = mix(x1 + fh * .5, hx, ease.io(seg(a, .08, .52))), sX = mix(x1 + fh * 1.1, salX, walk);
      if (sX < x1 + fh * .3) manM(g, sX, py, salH, -1, { pose: walk > 0 && walk < 1 && !reduced ? 1 : 0, ph: T * 5, rx: -.02, ry: -.012 }, sal, srim);
      const bend = seg(a, .58, .66) * (1 - seg(a, .86, .93)), inw = ease.io(seg(a, .08, .52));
      if (window.Holy) Holy.draw(g, { who: 'rida', pose: inw < 1 ? 'walk' : bend > .5 ? 'ruku' : 'stand', x: X, y: py, h: fh, t: T, phase: (T * .8) % 1, amb, flip: inw < 1 });
      label(g, '«هذه تربتي»', tx, ty, tsize, seg(a, .84, .94));
    } else {
      // he turns to the qibla: the rak'as, the du'a, then one long prostration; the count is the report's, the counter is art
      const step = PRAYER.find(([e]) => b < e), pose = reduced ? 'sujud' : step ? step[1] : 'stand', leave = reduced ? 0 : ease.io(seg(b, .92, 1));
      const X = hx + (pose === 'sujud' ? fh * .14 : 0);
      sit(g, salX - salH * .02, py - salH * .012, salH, srim); sit(g, salX, py, salH, sal); // a lamp-lit edge, then the man
      if (window.Holy) Holy.draw(g, { who: 'rida', pose: leave > 0 ? 'walk' : pose, x: mix(X, X + fh * .5, leave), y: py, h: fh, t: T, phase: (T * .8) % 1, amb, flip: leave <= 0, arms: pose === 'sit' ? [[-.09, -.42], [.09, -.42]] : undefined });
      const n = reduced ? 500 : Math.round(500 * seg(b, .36, .84)), cy = py - salH * .82;
      if (n > 0) {
        label(g, enNum(n), salX, cy, Math.max(20, Math.min(34, M * .05)), .95 * (1 - leave), '243,217,143', FONT.ui);
        label(g, 'تسبيحة', salX, cy + Math.max(14, Math.min(20, M * .028)), Math.max(11, Math.min(14, M * .022)), .8 * (1 - leave), '235,233,228', FONT.ui);
      }
      label(g, '«هذه تربتي»', tx, ty, tsize, 1);
    }
    q = g.createRadialGradient(vx, py - fh * .5, M * .3, vx, py - fh * .5, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(5,4,6,0)'); q.addColorStop(1, 'rgba(5,4,6,.45)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
