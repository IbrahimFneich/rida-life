(() => {
// صلاة العيد بمرو (al-Kafi 1:489–490, 'Ali b. Ibrahim from Yasir al-Khadim and al-Rayyan b. al-Salt; al-Irshad 2:265 in
// the gloss). al-Ma'mun asks him to lead the Eid prayer; he asks to be excused, else he will go out as the Prophet and
// Amir al-Mu'minin went out. At sunrise he bathes, winds a white cotton turban, takes a staff and goes out barefoot, his
// household before him; he raises his head and says four takbirs; the sky and the walls seem to answer; Marw shakes with
// weeping; the commanders fall from their mounts and throw off their boots; he walks, halting every ten steps to say
// three takbirs. al-Fadl b. Sahl warns al-Ma'mun, who sends to ask him back: he calls for his boot, mounts, and returns.
// Ported from the approved draft (proto/preview/_script.js, drawEid). al-Rida only by Holy.draw (who 'rida'); every
// man a faceless silhouette with shoulders and a wound turban (S.hisn.F.manM / riderM); women on the roofs veiled.
//   0–1/3   (a) the sun rises; the people sit on the roofs; his household comes out of his door, then he, with the staff
//   1/3–2/3 (b) he halts at the door, his head up: the takbir rings and «الله أكبر»; the roofs stand; the commanders come
//            down off their mounts one by one and throw their boots down; he walks in three legs of ten steps, halting
//   2/3–1   (c) the voice falls; al-Ma'mun's messenger rides in; he mounts and rides back to his door
// Invented: the rings of the voice and where the «الله أكبر» labels sit, the people standing up, the lances, the number
// of commanders, his household's white turbans, the messenger on horseback, the mule he rides back, the wall and door.
const R = rng(489);
const HOUSES = Array.from({ length: 13 }, (_, i) => ({ u: i / 13, w: 1 / 13, h: .45 + R() * .6 }));
const ROOF = Array.from({ length: 54 }, () => { const u = R(), s = .8 + R() * .4, k = R(); return { u, s, kind: k < .45 ? 'm' : k < .78 ? 'w' : 'c', dir: R() < .5 ? 1 : -1 }; });
const CMD = Array.from({ length: 6 }, (_, i) => ({ i, dy: R(), lag: R() }));

S.eid = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.hisn && S.hisn.F; if (!Fk) return;
    const { glow, manM, sit, veiled, veiledSit, beast, riderM, label, mixc, rgb } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the street keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t;
    const ph = p < 1 / 3 ? 'a' : p < 2 / 3 ? 'b' : 'c';
    const a = seg(p, 0, 1 / 3), b = seg(p, 1 / 3, 2 / 3), c = seg(p, 2 / 3, 1);
    // wide screens: a lower, flatter skyline, so the roofs and their people stay low under the caption column
    const M = Math.min(W, H), hz = wide ? H * .65 : H * .58, py = wide ? H * .89 : H * .86, rh = M * (wide ? .05 : .1), rp = M * (wide ? .036 : .05);
    const sun = smooth(seg(p, 0, .5)); // «فلمّا طلعت الشمس»
    let q = g.createLinearGradient(0, 0, 0, oy + hz);
    q.addColorStop(0, rgb(mixc([14, 11, 13], [62, 56, 66], sun))); q.addColorStop(1, rgb(mixc([126, 60, 22], [236, 176, 100], sun)));
    g.fillStyle = q; g.fillRect(0, 0, W, oy + hz);
    g.translate(0, oy);
    const sx = wide ? W * .24 : W * .3, sy = mix(hz + M * .03, hz - M * .24, sun);
    g.globalCompositeOperation = 'lighter'; glow(g, sx, sy, M * .6, '255,190,110', .4); g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(255,234,184,.96)'; g.beginPath(); g.arc(sx, sy, M * .028, 0, TAU); g.fill();
    // the roofs of Marw and the people on them («في الطرقات والسطوح الرجال والنساء والصبيان»); they stand when he comes out (art)
    const roofCol = rgb(mixc([30, 18, 11], [92, 56, 31], sun)), ppl = rgb(mixc([9, 6, 5], [34, 21, 13], sun)), seated = ph === 'a' && !reduced;
    for (const hs of HOUSES) { g.fillStyle = roofCol; g.fillRect(hs.u * W - 1, hz - rh * hs.h, hs.w * W + 2, rh * hs.h + 2); }
    for (const r of ROOF) {
      const hs = HOUSES[Math.min(HOUSES.length - 1, Math.floor(r.u * HOUSES.length))], y = hz - rh * hs.h, x = r.u * W, hh = rp * r.s * (r.kind === 'c' ? .62 : 1);
      if (r.kind === 'w') (seated ? veiledSit : veiled)(g, x, y, hh, ppl);
      else if (seated) sit(g, x, y, hh, ppl);
      else manM(g, x, y, hh, r.dir, {}, ppl);
    }
    q = g.createLinearGradient(0, hz, 0, H); q.addColorStop(0, rgb(mixc([66, 40, 22], [164, 114, 68], sun))); q.addColorStop(1, rgb(mixc([18, 12, 8], [60, 40, 24], sun)));
    g.fillStyle = q; g.fillRect(0, hz, W, H - hz + 2);

    const fh = M * (wide ? .25 : .3), gx = wide ? W * .12 : W * .14, amb = .45 + .5 * sun;
    // where he is: out of the door (a), ten paces and a halt, three times (b), then mounted and back (c)
    const c0 = wide ? W * .58 : W * .7, cs = M * .13;
    const stopX = gx + M * .16, farX = Math.max(stopX + M * .08, c0 - cs * 1.4 - fh * .78);
    const k3 = Math.max(0, b * 3.4 - .4), leg = Math.min(2, Math.floor(k3)), fr = k3 - leg, moving = ph === 'b' && k3 > 0 && b < 1 && fr < .6;
    const xb = mix(stopX, farX, (leg + ease.io(c01(fr / .6))) / 3);
    const back = ease.io(seg(c, .42, .98));
    const X = ph === 'a' ? mix(gx - M * .14, stopX, ease.io(seg(a, .35, .85))) : ph === 'b' ? xb : mix(farX, gx - M * .2, back);
    const mounted = ph === 'c' && c > .36;
    const drawHim = () => {
      if (!window.Holy) return;
      if (mounted) { Holy.draw(g, { who: 'rida', pose: 'ride', mount: 'mule', x: X, y: py, h: fh, t: T, phase: (T * .9) % 1, amb, flip: true }); return; }
      const walking = !reduced && ((ph === 'a' && a > .35 && a < .85) || moving);
      Holy.draw(g, { who: 'rida', pose: walking ? 'walk' : 'stand', x: X, y: py, h: fh, t: T, phase: (T * .7) % 1, amb, arms: [[.2, -.55]] });
      // his bare feet at the hem («وهو حافٍ»), drawn beside the figure: holy.js has no feet
      const sway = walking ? Math.sin(((T * .7) % 1) * TAU) * fh * .035 : 0;
      g.fillStyle = rgb(mixc([84, 60, 44], [184, 142, 108], sun));
      for (const [dx, k] of [[-.05, 1], [.05, -1]]) { g.beginPath(); g.ellipse(X + dx * fh + sway * (1 + .5 * k), py + fh * .004, fh * .03, fh * .013, 0, 0, TAU); g.fill(); }
      // the staff in his hand («ثمّ أخذ بيده عكّازاً»)
      g.strokeStyle = rgb(mixc([120, 98, 70], [206, 184, 146], sun)); g.lineWidth = Math.max(1.5, fh * .016);
      g.beginPath(); g.moveTo(X + fh * .19, py - fh * .7); g.lineTo(X + fh * .235, py); g.stroke();
    };
    // his household before him («ونحن بين يديه»)
    const mw = rgb(mixc([12, 9, 7], [40, 27, 18], sun)), mrim = `rgba(255,214,150,${(.1 + .25 * sun).toFixed(3)})`, tc = rgb(mixc([120, 116, 108], [236, 230, 216], sun));
    const drawMawali = () => {
      for (let i = 0; i < 3; i++) {
        const mxx = X + fh * (mounted ? .5 : .36) + i * fh * .22, my = py + (i % 2 ? 5 : -3);
        if (mxx > gx + M * .04) manM(g, mxx, my, fh * .9, mounted ? -1 : 1, { pose: !reduced && (moving || (ph === 'a' && a < .85) || (mounted && back < 1)) ? 1 : 0, ph: T * 5 + i * 2, tc, rx: -.02, ry: -.012 }, mw, mrim);
      }
    };
    if (ph !== 'c') drawMawali();
    drawHim();
    if (ph === 'c') drawMawali();
    // the wall of his house and its door: they come out from behind it
    const wt = py - M * .52;
    g.fillStyle = rgb(mixc([40, 25, 15], [112, 72, 42], sun)); g.fillRect(-2, wt, gx + 2, py - wt + 3);
    g.fillStyle = rgb(mixc([54, 34, 20], [136, 90, 54], sun)); g.fillRect(gx - M * .02, wt - M * .02, M * .045, py - wt + M * .02 + 3);
    g.fillRect(-2, wt - M * .02, gx + 2, M * .025);
    // the takbir: rings off his voice, answered by the sky and the walls («فخُيّل إلينا أنّ السماء والحيطان تجاوبه»)
    const voice = ph === 'a' ? 0 : ph === 'b' ? seg(b, 0, .06) : 1 - seg(c, .05, .3);
    if (voice > 0 && !mounted) {
      const cx0 = X + fh * .02, cy0 = py - fh * 1.02, halt = ph === 'b' && !moving;
      for (let j = 0; j < 4; j++) {
        const f = reduced ? (j + 1) / 4.4 : ((T * (halt ? .32 : .22) + j / 4) % 1), r = f * M * .95;
        g.strokeStyle = `rgba(243,217,143,${((1 - f) * .42 * voice).toFixed(3)})`; g.lineWidth = 1.4; g.beginPath(); g.arc(cx0, cy0, r, Math.PI * 1.04, Math.PI * 1.96); g.stroke();
      }
      const fs = Math.max(14, Math.min(22, M * .034)), pul = (o) => (reduced ? 1 : .6 + .4 * Math.sin(T * 2.2 - o));
      label(g, 'الله أكبر', cx0, cy0 - fh * .2, fs, voice * (reduced ? 1 : .7 + .3 * Math.sin(T * 2.2)));
      label(g, 'الله أكبر', Math.min(W - fs * 3, cx0 + M * .34), hz - M * .2, fs * .8, voice * .5 * pul(1.2));
      label(g, 'الله أكبر', Math.max(fs * 2.4, gx * .5), wt - M * .05, fs * .72, voice * .42 * pul(2.1));
    }
    // the commanders at his door, mounted and armed (a); down off their mounts, their boots thrown down (b, c)
    const cc = rgb(mixc([10, 8, 7], [36, 24, 17], sun)), crim = `rgba(255,214,150,${(.08 + .2 * sun).toFixed(3)})`, mh = cs * 1.15;
    for (const cm of CMD) {
      const x = c0 + cm.i * cs * 1.25 + (cm.i % 2) * cs * .3, y = py + (cm.dy - .5) * M * .05 + (cm.i % 2 ? 6 : 0);
      const fall = ph === 'a' ? 0 : ph === 'c' || reduced ? 1 : ease.io(seg(b, .1 + cm.lag * .25, .26 + cm.lag * .25));
      const lance = 1 - smooth(seg(fall, 0, .3));
      if (lance > 0) { g.strokeStyle = `rgba(243,217,143,${(.5 * lance).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x + cs * .1, y - cs * .55); g.lineTo(x + cs * .16, y - cs * 1.55); g.stroke(); }
      if (fall <= 0) { riderM(g, x, y, cs, cc, -1, T, 0, crim); continue; }
      beast(g, x, y, cs, cc, -1, T, 0, true);
      // he comes down on the near side and stands facing the door; then the boots are thrown («ورموا بخفافهم»)
      const xm = mix(x - cs * .04, x - cs * .72, smooth(fall)), ym = mix(y - cs * .86 + .48 * mh, y + 2, ease.in(fall));
      manM(g, xm, ym, mh, -1, { bow: .18 * fall, rx: -.02, ry: -.012 }, cc, crim);
      const bk = seg(fall, .75, 1);
      if (bk > 0) {
        g.fillStyle = 'rgba(8,6,5,.88)';
        for (const dd of [0, .16]) {
          const ex = x - cs * (1.02 + dd), ey = y + 5 + dd * 14, bxx = mix(xm, ex, bk), byy = mix(y - 4, ey, bk) - Math.sin(bk * Math.PI) * cs * .35;
          g.beginPath(); g.ellipse(bxx, byy, cs * .075, cs * .032, .3 + (1 - bk) * 2, 0, TAU); g.fill();
        }
      }
    }
    // (c) al-Ma'mun's messenger rides in from the right (the report says only «فبعث إليه»; on horseback is art)
    // he stops behind the household, then rides off again once he has turned back
    if (ph === 'c') {
      const mk = ease.io(seg(c, .02, .3)), off = ease.io(seg(c, .55, .95)), ms2 = M * .15, stopM = Math.min(W - ms2 * .4, farX + fh * 1.7);
      const xm = off > 0 ? mix(stopM, W + ms2, off) : mix(W + ms2, stopM, mk);
      riderM(g, xm, py + M * .05, ms2, rgb(mixc([12, 9, 7], [30, 20, 14], sun)), off > 0 ? 1 : -1, T, (mk > 0 && mk < 1) || (off > 0 && off < 1) ? 1 : 0, crim);
    }
    q = g.createRadialGradient(W * .4, py - fh * .5, M * .35, W * .4, py - fh * .5, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(6,4,3,0)'); q.addColorStop(1, 'rgba(6,4,3,.4)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
