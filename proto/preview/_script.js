(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const holy = (g, o) => (window.Holy ? window.Holy.draw(g, o) : null);
  const UI = '"IBM Plex Sans Arabic", "Geeza Pro", sans-serif', NASKH = 'Amiri, "Geeza Pro", serif';
  const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  // size a canvas to its box; never paint at 0×0 (thumbnail capture, hidden frames)
  function fit(cv) {
    const r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 2 || h < 2) return null;
    if (cv.width !== Math.round(w * DPR) || cv.height !== Math.round(h * DPR)) { cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); }
    const g = cv.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, w, h);
    return { g, w, h };
  }
  function progress(sec) { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? clamp(-r.top / span) : 1; }
  function visible(el) { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function glow(g, x, y, r, c, a) {
    if (r <= 0 || a <= 0) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // a faceless standing silhouette; lean shifts the head (a bow)
  function person(g, x, y, hh, col, lean = 0) {
    const r = hh * .07;
    g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .16, y);
    g.quadraticCurveTo(x - hh * .14, y - hh * .55, x - r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x - r * 1.35 + lean, y - hh + r * .1, x + lean, y - hh);
    g.quadraticCurveTo(x + r * 1.35 + lean, y - hh + r * .1, x + r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x + hh * .14, y - hh * .55, x + hh * .16, y);
    g.closePath(); g.fill();
  }
  // a faceless seated silhouette, cross-legged; hh is the standing height
  function sitter(g, x, y, hh, col) {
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
  function stars(g, list, w, hh, t, k = 1) {
    if (k <= 0) return;
    for (const s of list) {
      const a = s.a * k * (.65 + .35 * Math.sin(t * s.sp + s.ph));
      g.fillStyle = `rgba(232,236,226,${a})`; g.fillRect(s.x * w, s.y * hh, s.r, s.r);
    }
  }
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
    // neck and head, the head long and hanging forward
    const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * (horse ? .48 : .4);
    g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
    g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
    g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (horse ? .1 : el + .04)); g.stroke(); });
    g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * (horse ? .54 : .5), by + s * (horse ? .36 : .3)); g.stroke();
    g.restore();
  }
  function label(g, txt, x, y, size, a, col = '243,217,143', font = NASKH, align = 'center') {
    if (a <= 0) return;
    g.font = `${size}px ${font}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = 'rtl';
    g.fillStyle = `rgba(${col},${a})`; g.fillText(txt, x, y);
  }
  // a mounted silhouette (a commander, a messenger)
  function rider(g, x, y, s, col, dir, T, walk) {
    beast(g, x, y, s, col, dir, T, walk, true);
    g.fillStyle = col; g.beginPath(); g.ellipse(x - s * .04 * dir, y - s * 1.0, s * .1, s * .22, 0, 0, TAU); g.fill();
    g.beginPath(); g.arc(x - s * .04 * dir, y - s * 1.26, s * .07, 0, TAU); g.fill();
  }
  const bez = (A, B, C, k) => { const m = 1 - k; return [m * m * A[0] + 2 * m * k * B[0] + k * k * C[0], m * m * A[1] + 2 * m * k * B[1] + k * k * C[1]]; };

  // ---------- hero: Nishapur, «حصني» ('Uyun 2:143–145): the grey mule, the litter, the men at the bridle ----------
  const R0 = rng(203);
  const STARS = Array.from({ length: 120 }, () => ({ x: R0(), y: Math.pow(R0(), 1.4), r: .4 + R0(), a: .2 + R0() * .5, sp: .4 + R0() * 1.2, ph: R0() * TAU }));
  const SKYLINE = Array.from({ length: 11 }, (_, i) => ({ u: i / 11 + R0() * .04, w: .07 + R0() * .05, h: .35 + R0() * .6, dome: R0() > .6 }));
  const CHAIN = ['موسى بن جعفر', 'جعفر بن محمّد', 'محمّد بن عليّ', 'عليّ بن الحسين', 'الحسين بن عليّ', 'عليّ بن أبي طالب', 'رسول الله ﷺ', 'جبرئيل'];
  const CYC = 36;   // seconds: sunrise → his head out of the litter → the chain of names, link by link → the saying → the mule passes → «بشروطها»
  function drawHero(g, w, h, t) {
    const wide = w >= 820, H = Math.min(h, innerHeight - (wide ? 70 : 0));
    const U = wide ? Math.min(w * .42, H * .78) : Math.min(w * .95, Math.min(h * .36, innerHeight * .4) / 1.34);
    const vx = wide ? w * .27 : w * .52, gy = wide ? H * .84 : h * .955;
    const s = RM ? .74 : (window.__rdS ?? (t % CYC) / CYC), T = RM ? 0 : t;   // __rdS: a dev hook to freeze the cycle for stills
    const rise = ease(seg(s, 0, .5));
    let q = g.createLinearGradient(0, 0, 0, gy);
    q.addColorStop(0, rgb(mixc([9, 7, 8], [30, 24, 30], rise))); q.addColorStop(.6, rgb(mixc([44, 24, 12], [128, 68, 30], rise))); q.addColorStop(1, rgb(mixc([104, 52, 18], [222, 146, 68], rise)));
    g.fillStyle = q; g.fillRect(0, 0, w, gy);
    stars(g, STARS, w, gy * .5, T, 1 - rise * 1.4);
    const sunx = vx - U * .62, suny = gy - U * (.03 + .2 * rise);
    glow(g, sunx, suny, U * .8, '255,196,120', .3 + .2 * rise);
    g.fillStyle = 'rgba(255,230,176,.95)'; g.beginPath(); g.arc(sunx, suny, U * .042, 0, TAU); g.fill();
    // the town behind the square (art): flat roofs, a few domes
    g.fillStyle = rgb(mixc([20, 13, 8], [70, 40, 20], rise));
    for (const b of SKYLINE) { const bx = b.u * w, bw = b.w * w, bh = U * .15 * b.h; g.fillRect(bx, gy - bh, bw + 1, bh); if (b.dome) { g.beginPath(); g.arc(bx + bw / 2, gy - bh, bw * .3, Math.PI, TAU); g.fill(); } }
    q = g.createLinearGradient(0, gy, 0, h); q.addColorStop(0, rgb(mixc([34, 22, 13], [104, 66, 36], rise))); q.addColorStop(1, '#0c0906');
    g.fillStyle = q; g.fillRect(0, gy, w, h - gy);

    const out = RM ? 1 : ease(seg(s, .07, .15));                    // «فأخرج رأسه من العمّاريّة»
    const go = RM ? 0 : ease(seg(s, .8, .96));                      // «فلمّا مرّت الراحلة»
    const ms = U * .33, mx = vx + U * .2 - go * U * .62, sil = rgb(mixc([7, 5, 4], [30, 19, 12], rise));
    // the grey mule («بغلةً شهباء») and the litter on it; nothing of him is drawn but the veiled head and shoulders
    beast(g, mx, gy, ms, rgb(mixc([120, 116, 110], [206, 200, 190], rise)), -1, T, go > 0 && go < 1 ? 1 : 0);
    const bx = mx + ms * .04, by = gy - ms * .88, lw = ms * .66, lh = ms * .62;
    g.fillStyle = '#4a2c16'; g.fillRect(bx - lw / 2 - 2, by - ms * .05, lw + 4, ms * .08);
    g.fillStyle = '#17100a'; g.fillRect(bx - lw / 2, by - lh * .56, lw, lh * .54);
    g.save(); g.beginPath(); g.rect(bx - lw / 2, by - lh * 1.5, lw, lh * 1.46); g.clip();
    holy(g, { who: 'rida', pose: 'sit', x: bx - lw * .06 * out, y: by + lh * .36, h: lh * 1.4, t: T, amb: .5 + .4 * rise, alpha: out, glow: .5 });
    g.restore();
    const cw = lw / 2 * (1 - out * .86);                            // the curtain parts
    for (const sd of [-1, 1]) {
      const x0 = sd < 0 ? bx - lw / 2 : bx + lw / 2 - cw;
      g.fillStyle = '#7c3f1d'; g.fillRect(x0, by - lh * .56, cw, lh * .54);
      g.fillStyle = 'rgba(243,200,130,.28)'; for (let i = 1; i * 5 < cw; i += 2) g.fillRect(x0 + i * 5, by - lh * .56, 1.5, lh * .54);
    }
    g.fillStyle = '#5c3418'; g.beginPath(); g.moveTo(bx - lw / 2 - 3, by - lh * .54); g.quadraticCurveTo(bx, by - lh * 1.12, bx + lw / 2 + 3, by - lh * .54); g.closePath(); g.fill();
    g.fillRect(bx - lw / 2 - 2, by - lh * .56, 3, lh * .56); g.fillRect(bx + lw / 2 - 1, by - lh * .56, 3, lh * .56);
    // the men of learning at the bridle («قد تعلّقوا بلجام بغلته»); their number is art
    const hx = mx - ms * .72, hy = gy - ms * 1.0;
    for (let i = 0; i < 8; i++) {
      const px = vx - U * .12 - i * U * .082 - (i % 2) * U * .015, pyy = gy + 4 + (i % 3) * 4, phh = U * (.3 + ((i * 37) % 5) * .008);
      person(g, px, pyy, phh, sil, U * .01);
      g.strokeStyle = sil; g.lineCap = 'round'; g.lineWidth = Math.max(1.5, phh * .045);
      if (i < 3 && go < .15) { g.beginPath(); g.moveTo(px + phh * .08, pyy - phh * .62); g.quadraticCurveTo(px + phh * .2, pyy - phh * .8, lerp(px + phh * .3, hx, .55), lerp(pyy - phh * .8, hy, .55)); g.stroke(); }
    }
    if (go < .15) { g.strokeStyle = 'rgba(40,24,14,.9)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(hx, hy); g.lineTo(vx - U * .12 + U * .09, gy - U * .22); g.stroke(); }
    // the chain of those he heard it from, link by link, up to the saying (the gold links are art; the names are the report's)
    const A = [bx - lw * .1, by - lh * 1.2], Z = [vx - U * .34, Math.max(wide ? 74 : gy - U * 1.2, gy - U * 1.42)], C = [vx + U * .3, lerp(A[1], Z[1], .62)];
    const A0 = [vx + U * .2 + ms * .04 - lw * .1, A[1]], fs = clamp(U * .034, 11, 15), rr = clamp(U * .026, 6, 11), hold = 1 - seg(s, .965, .995);
    let last = A0;
    CHAIN.forEach((nm, i) => {
      const k = RM ? 1 : seg(s, .17 + i * .052, .2 + i * .052); if (k <= 0) return;
      const [x, y] = bez(A0, C, Z, (i + 1) / (CHAIN.length + 3.6));
      g.strokeStyle = `rgba(214,176,86,${.4 * k * hold})`; g.lineWidth = 1; g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(x, y); g.stroke();
      g.strokeStyle = `rgba(243,217,143,${.95 * k * hold})`; g.lineWidth = Math.max(1.5, rr * .3); g.beginPath(); g.ellipse(x, y, rr * (i % 2 ? .62 : 1), rr * (i % 2 ? 1 : .62), 0, 0, TAU); g.stroke();
      label(g, nm, x - rr * 1.9, y + fs * .34, fs, k * hold * .95, '235,233,228', UI, 'right');
      last = [x, y];
    });
    const say = RM ? 1 : seg(s, .6, .66);
    if (say > 0) {
      g.strokeStyle = `rgba(214,176,86,${.35 * say * hold})`; g.lineWidth = 1; g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(Z[0] + U * .04, Z[1] + clamp(U * .062, 17, 30) * 1.7); g.stroke();
      glow(g, Z[0], Z[1] - 6, U * .34, '243,200,110', .2 * say * hold);
      label(g, '«لا إله إلّا الله حصني»', Z[0], Z[1], clamp(U * .062, 17, 30), say * hold);
      label(g, '«فمن دخل حصني أمن من عذابي»', Z[0], Z[1] + clamp(U * .062, 17, 30) * 1.25, clamp(U * .04, 13, 20), say * hold * .9, '235,233,228');
    }
    label(g, '«بشروطها، وأنا من شروطها»', bx, by - lh * 1.42, clamp(U * .046, 14, 22), RM ? 1 : seg(s, .88, .92) * hold);
    const fade = RM ? 0 : 1 - Math.min(seg(s, 0, .035), 1 - seg(s, .975, 1));
    if (fade > 0) { g.fillStyle = `rgba(12,9,6,${fade * .9})`; g.fillRect(0, 0, w, h); }
  }

  // ---------- scene 1: the Eid prayer at Marw (al-Kafi 1:489–490) ----------
  const R1 = rng(489);
  const HOUSES = Array.from({ length: 13 }, (_, i) => ({ u: i / 13, w: 1 / 13, h: .45 + R1() * .6 }));
  const ROOF = Array.from({ length: 54 }, () => ({ u: R1(), s: .8 + R1() * .4, sit: R1() > .35 }));
  const CMD = Array.from({ length: 6 }, (_, i) => ({ i, dy: R1(), lag: R1() }));
  function drawEid(g, w, h, t, p, stage) {
    const ph = p < 1 / 3 ? 'a' : p < 2 / 3 ? 'b' : 'c'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), T = RM ? 1.3 : t;
    const a = seg(p, 0, 1 / 3), b = seg(p, 1 / 3, 2 / 3), c = seg(p, 2 / 3, 1);
    const hz = wide ? h * .62 : h * .6, py = wide ? h * .89 : h * .9, rh = M * (wide ? .07 : .1), rp = M * (wide ? .042 : .05);
    const sun = ease(seg(p, 0, .5));                                 // «فلمّا طلعت الشمس»
    let q = g.createLinearGradient(0, 0, 0, hz);
    q.addColorStop(0, rgb(mixc([14, 11, 13], [62, 56, 66], sun))); q.addColorStop(1, rgb(mixc([126, 60, 22], [236, 176, 100], sun)));
    g.fillStyle = q; g.fillRect(0, 0, w, hz);
    const sx = wide ? w * .24 : w * .3, sy = lerp(hz + M * .03, hz - M * .24, sun);
    glow(g, sx, sy, M * .55, '255,190,110', .42); g.fillStyle = 'rgba(255,234,184,.96)'; g.beginPath(); g.arc(sx, sy, M * .028, 0, TAU); g.fill();
    // the roofs of Marw, people on them («في الطرقات والسطوح»); they rise when he comes out (art)
    const roofCol = rgb(mixc([30, 18, 11], [92, 56, 31], sun)), ppl = rgb(mixc([9, 6, 5], [34, 21, 13], sun));
    for (const hs of HOUSES) { g.fillStyle = roofCol; g.fillRect(hs.u * w - 1, hz - rh * hs.h, hs.w * w + 2, rh * hs.h + 2); }
    for (const r of ROOF) { const hs = HOUSES[Math.min(HOUSES.length - 1, Math.floor(r.u * HOUSES.length))], y = hz - rh * hs.h; (ph === 'a' && r.sit ? sitter : person)(g, r.u * w, y, rp * r.s, ppl); }
    q = g.createLinearGradient(0, hz, 0, h); q.addColorStop(0, rgb(mixc([66, 40, 22], [164, 114, 68], sun))); q.addColorStop(1, rgb(mixc([18, 12, 8], [60, 40, 24], sun)));
    g.fillStyle = q; g.fillRect(0, hz, w, h - hz);

    const fh = M * .25, gx = wide ? w * .12 : w * .14, amb = .45 + .5 * sun;
    // where he is: out of the door (a), ten paces and a halt, three times (b), then mounted and back (c)
    const c0 = wide ? w * .58 : w * .7, cs = M * .13;
    const stopX = gx + M * .16, farX = Math.max(stopX + M * .08, c0 - cs * 1.4 - fh * .78);
    const k3 = b * 3, leg = Math.min(2, Math.floor(k3)), fr = k3 - leg, moving = ph === 'b' && b < 1 && fr < .6;
    const xb = lerp(stopX, farX, (leg + ease(clamp(fr / .6))) / 3);
    const back = ease(seg(c, .42, .98));
    const X = ph === 'a' ? lerp(gx - M * .14, stopX, ease(seg(a, .35, .85))) : ph === 'b' ? xb : lerp(farX, gx - M * .2, back);
    const mounted = ph === 'c' && c > .36;
    const drawHim = () => {
      if (mounted) holy(g, { who: 'rida', pose: 'ride', mount: 'mule', x: X, y: py, h: fh, t: T, phase: (T * .9) % 1, amb, flip: true });
      else {
        const walking = (ph === 'a' && a > .35 && a < .85) || moving;
        g.strokeStyle = `rgba(206,184,146,${.5 + .4 * sun})`; g.lineWidth = Math.max(1.5, fh * .016); g.lineCap = 'round';   // the staff («عكّازاً»)
        g.beginPath(); g.moveTo(X + fh * .17, py - fh * .66); g.lineTo(X + fh * .22, py); g.stroke();
        holy(g, { who: 'rida', pose: walking ? 'walk' : 'stand', x: X, y: py, h: fh, t: T, phase: (T * .7) % 1, amb });
      }
    };
    // his household before him («ونحن بين يديه»), dressed as he is
    const mw = rgb(mixc([12, 9, 7], [40, 27, 18], sun));
    const drawMawali = () => { for (let i = 0; i < 3; i++) { const mxx = X + fh * (mounted ? .5 : .34) + i * fh * .2, my = py + (i % 2 ? 5 : -3); if (mxx > gx + M * .04) person(g, mxx, my, fh * .82, mw, 0); } };
    if (ph !== 'c') drawMawali();
    drawHim();
    if (ph === 'c') drawMawali();
    // the wall of his house and its door: he comes out from behind it
    const wt = py - M * .52;
    g.fillStyle = rgb(mixc([40, 25, 15], [112, 72, 42], sun)); g.fillRect(0, wt, gx, py - wt + 3);
    g.fillStyle = rgb(mixc([54, 34, 20], [136, 90, 54], sun)); g.fillRect(gx - M * .02, wt - M * .02, M * .045, py - wt + M * .02 + 3);
    g.fillRect(0, wt - M * .02, gx, M * .025);
    // the takbir: rings off his voice, answered by the sky and the walls («فخُيّل إلينا أنّ السماء والحيطان تجاوبه»)
    const voice = ph === 'a' ? seg(a, .86, .97) : ph === 'b' ? 1 : 1 - seg(c, .05, .3);
    if (voice > 0 && !mounted) {
      const cx0 = X + fh * .02, cy0 = py - fh * 1.02, halt = ph === 'b' && !moving;
      for (let j = 0; j < 4; j++) {
        const f = RM ? (j + 1) / 4.4 : ((T * (halt ? .32 : .22) + j / 4) % 1), r = f * M * .95;
        g.strokeStyle = `rgba(243,217,143,${(1 - f) * .42 * voice})`; g.lineWidth = 1.4; g.beginPath(); g.arc(cx0, cy0, r, Math.PI * 1.04, Math.PI * 1.96); g.stroke();
      }
      const fs = clamp(M * .034, 14, 22);
      label(g, 'الله أكبر', cx0, cy0 - fh * .2, fs, voice * (RM ? 1 : .7 + .3 * Math.sin(T * 2.2)));
      label(g, 'الله أكبر', cx0 + M * .34, hz - M * .2, fs * .8, voice * .5 * (RM ? 1 : .6 + .4 * Math.sin(T * 2.2 - 1.2)));
      label(g, 'الله أكبر', Math.max(fs * 2.4, gx * .5), wt - M * .05, fs * .72, voice * .42 * (RM ? 1 : .6 + .4 * Math.sin(T * 2.2 - 2.1)));
    }
    // the commanders at his door, mounted and adorned (a); off their mounts, their boots thrown down (b, c)
    const cc = rgb(mixc([10, 8, 7], [36, 24, 17], sun));
    for (const cm of CMD) {
      const x = c0 + cm.i * cs * 1.25 + (cm.i % 2) * cs * .3, y = py + (cm.dy - .5) * M * .05 + (cm.i % 2 ? 6 : 0);
      const fall = ph === 'a' ? 0 : ph === 'c' ? 1 : ease(seg(b, .12 + cm.lag * .3, .34 + cm.lag * .3));
      beast(g, x, y, cs, cc, -1, T + cm.i, 0, true);
      if (fall < 1) {
        const rx = lerp(x + cs * .04, x - cs * .62, fall), ry = lerp(y - cs, y - cs * .3, fall);
        g.save(); g.translate(rx, ry); g.rotate(-fall * 1.1); g.fillStyle = cc; g.beginPath(); g.ellipse(0, 0, cs * .1, cs * .22, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, -cs * .26, cs * .07, 0, TAU); g.fill(); g.restore();
        g.strokeStyle = `rgba(243,217,143,${.5 * (1 - fall)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x + cs * .1, y - cs * 1.05); g.lineTo(x + cs * .14, y - cs * 1.5); g.stroke();   // a lance, upright (art)
      } else {
        person(g, x - cs * .62, y + 2, cs * 1.22, cc, -cs * .06);
        g.fillStyle = 'rgba(8,6,5,.85)'; for (const d of [.0, .16]) { g.beginPath(); g.ellipse(x - cs * (.95 + d), y + 5 + d * 14, cs * .07, cs * .03, .3, 0, TAU); g.fill(); }   // the boots («ورموا بخفافهم»)
      }
    }
    // (c) al-Ma'mun's messenger rides in from the right (art: the report says only «فبعث إليه»)
    if (ph === 'c') { const mk = ease(seg(c, .02, .32)), ms2 = M * .15; rider(g, lerp(w + ms2, farX + fh * 1.05, mk), py + M * .05, ms2, '#0d0a08', -1, T, mk < 1 ? 1 : 0); }
  }

  // ---------- scene 2: Sanabad, «هذه تربتي» ('Uyun 2:147; al-Irshad 2:271) ----------
  const R2 = rng(147);
  const STARS2 = Array.from({ length: 150 }, () => ({ x: R2(), y: Math.pow(R2(), 1.3), r: .4 + R2(), a: .2 + R2() * .5, sp: .5 + R2(), ph: R2() * TAU }));
  function drawTurba(g, w, h, t, p, stage) {
    const ph = p < .5 ? 'a' : 'b'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), T = RM ? 1.3 : t;
    const a = seg(p, 0, .5), b = seg(p, .5, 1);
    const py = wide ? h * .82 : h * .88, vx = wide ? w * .36 : w * .5, HW = wide ? Math.min(w * .6, M * 1.25) : w * .96;
    const x0 = vx - HW / 2, x1 = vx + HW / 2, wt = py - M * .4, wall = M * .03;
    let q = g.createLinearGradient(0, 0, 0, py); q.addColorStop(0, '#07060a'); q.addColorStop(.7, '#1d1320'); q.addColorStop(1, '#5a2c18');
    g.fillStyle = q; g.fillRect(0, 0, w, py);
    stars(g, STARS2, w, py * .55, T);
    // the mountain the cooking-pots are cut from («الجبل الذي تُنحت منه القدور»), behind the house
    g.fillStyle = '#150e0c'; g.beginPath(); g.moveTo(x0 - M * .5, py); g.lineTo(x0 - M * .12, py - M * .5); g.lineTo(x0 + M * .06, py - M * .42); g.lineTo(x0 + M * .3, py - M * .58); g.lineTo(x0 + M * .62, py); g.closePath(); g.fill();
    q = g.createLinearGradient(0, py, 0, h); q.addColorStop(0, '#2a1a10'); q.addColorStop(1, '#0c0906');
    g.fillStyle = q; g.fillRect(0, py, w, h - py);
    // the domed room in Humayd b. Qahtaba's house, cut away so we see in
    g.fillStyle = '#120c09'; g.fillRect(x0, wt, HW, py - wt);
    g.beginPath(); g.ellipse(vx, wt, HW * .3, M * .24, 0, Math.PI, TAU); g.fill();
    const lampx = vx + HW * .04, lampy = wt + M * .06, fl = RM ? 1 : .92 + .08 * Math.sin(T * 5.3);
    glow(g, lampx, lampy, M * .5, '240,170,90', .2 * fl);
    g.strokeStyle = 'rgba(120,84,44,.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(lampx, wt - M * .2); g.lineTo(lampx, lampy); g.stroke();
    g.fillStyle = `rgba(255,214,150,${.9 * fl})`; g.beginPath(); g.arc(lampx, lampy, M * .009, 0, TAU); g.fill();
    g.strokeStyle = '#4a2f1c'; g.lineWidth = wall; g.beginPath(); g.ellipse(vx, wt, HW * .3, M * .24, 0, Math.PI, TAU); g.stroke();
    g.fillStyle = '#4a2f1c'; g.fillRect(x0 - wall, wt - wall / 2, HW * .2 + wall * 1.5, wall); g.fillRect(x1 - HW * .2 - wall / 2, wt - wall / 2, HW * .2 + wall * 1.5, wall);
    g.fillRect(x0 - wall, wt, wall, py - wt);                                          // the qibla wall (left)
    g.fillRect(x1, wt, wall, (py - wt) * .34);                                         // over the door (right)
    g.fillStyle = '#0c0806'; g.beginPath(); g.moveTo(x0, py); g.lineTo(x0, py - M * .2); g.quadraticCurveTo(x0 + M * .035, py - M * .25, x0 + M * .05, py - M * .2); g.lineTo(x0 + M * .05, py); g.closePath(); g.fill();   // a niche toward the qibla (art)
    // Harun's grave
    const gxx = vx + HW * .2, gw = HW * .2, gh = M * .06;
    g.fillStyle = '#231813'; g.fillRect(gxx - gw / 2, py - gh, gw, gh); g.fillStyle = '#35241b'; g.fillRect(gxx - gw / 2 - 3, py - gh - 4, gw + 6, 5);
    label(g, 'قبر هارون', gxx, py + clamp(M * .034, 15, 22), clamp(M * .022, 11, 14), .75, '162,156,150', UI);
    // he comes in, and draws with his hand beside it, on the side of the qibla («ثمّ خطّ بيده إلى جانبه»)
    const fh = M * .25, amb = .5;
    const lx0 = gxx - gw / 2 - HW * .05, lx1 = lx0 - gw * .9, hx = lx1 - fh * .45, ln = ph === 'a' ? ease(seg(a, .6, .86)) : 1;
    if (ln > 0) {
      const xe = lerp(lx1, lx0, ln), pulse = RM ? 1 : .8 + .2 * Math.sin(T * 1.6);
      glow(g, (lx1 + xe) / 2, py, Math.abs(lx1 - xe) * .9 + 8, '243,200,110', .26 * pulse);
      g.strokeStyle = `rgba(243,217,143,${.95 * pulse})`; g.lineWidth = Math.max(2, M * .005); g.lineCap = 'round'; g.beginPath(); g.moveTo(lx1, py + 2); g.lineTo(xe, py + 2); g.stroke();
    }
    if (ph === 'a') {
      const walk = ease(seg(a, .08, .52)), X = lerp(x1 + fh * .5, hx, walk), bend = seg(a, .58, .66) * (1 - seg(a, .86, .93));
      holy(g, { who: 'rida', pose: walk < 1 ? 'walk' : bend > .5 ? 'ruku' : 'stand', x: X, y: py, h: fh, t: T, phase: (T * .8) % 1, amb, flip: walk < 1 });
      label(g, '«هذه تربتي»', (lx0 + lx1) / 2, py + clamp(M * .05, 22, 34), clamp(M * .034, 15, 22), seg(a, .84, .94));
    } else {
      // he turns to the qibla: prays, then one long prostration; the count is the report's, the counter is art
      const pose = b < .1 ? 'stand' : b < .2 ? 'ruku' : b < .86 ? 'sujud' : 'stand', leave = ease(seg(b, .92, 1));
      const X = hx + (pose === 'sujud' ? fh * .14 : 0);
      holy(g, { who: 'rida', pose: leave > 0 ? 'walk' : pose, x: lerp(X, X + fh * .5, leave), y: py, h: fh, t: T, phase: (T * .8) % 1, amb, flip: leave <= 0 });
      const n = Math.round(500 * seg(b, .24, .84));
      if (n > 0) { label(g, arNum(n), hx, py - fh * 1.22, clamp(M * .05, 20, 34), .95 * (1 - leave), '243,217,143', UI); label(g, 'تسبيحة', hx, py - fh * 1.22 + clamp(M * .028, 14, 20), clamp(M * .022, 11, 14), .8 * (1 - leave), '235,233,228', UI); }
      label(g, '«هذه تربتي»', (lx0 + lx1) / 2, py + clamp(M * .05, 22, 34), clamp(M * .034, 15, 22), 1);
    }
  }

  // ---------- figure studio: five poses, right to left to match the captions ----------
  function drawStudio(g, w, h, t) {
    const poses = ['stand', 'walk', 'ride', 'ruku', 'sujud'], col = w / 5, fh = Math.min(h * .62, col * .95), y = h * .88;
    g.strokeStyle = 'rgba(201,165,78,.22)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y + .5); g.lineTo(w, y + .5); g.stroke();
    poses.forEach((pose, i) => {
      const x = w - (i + .5) * col + (pose === 'sujud' ? fh * .32 : pose === 'ruku' ? fh * .1 : pose === 'ride' ? -fh * .1 : 0);
      holy(g, { who: 'rida', pose, mount: 'mule', x, y, h: pose === 'ride' ? fh * .8 : fh, t, phase: t * .9, amb: .45, flip: pose === 'sujud' || pose === 'ruku' });
    });
  }

  const eid = document.getElementById('eid'), tur = document.getElementById('turba');
  const scenes = [
    { cv: document.getElementById('cv-hero'), draw: drawHero },
    { cv: document.getElementById('cv-eid'), sec: eid, draw: (g, w, h, t, p) => drawEid(g, w, h, t, p, eid.querySelector('.stage')) },
    { cv: document.getElementById('cv-turba'), sec: tur, draw: (g, w, h, t, p) => drawTurba(g, w, h, t, p, tur.querySelector('.stage')) },
    { cv: document.getElementById('cv-studio'), draw: drawStudio },
  ];
  const t0 = performance.now();
  function paint(now) {
    const t = RM ? 0 : (now - t0) / 1000;
    for (const s of scenes) {
      if (!visible(s.cv)) continue;
      const f = fit(s.cv); if (!f) continue;
      s.draw(f.g, f.w, f.h, t, RM ? 1 : (s.sec ? progress(s.sec) : 0));
    }
  }
  function loop(now) { paint(now); requestAnimationFrame(loop); }
  const start = () => { if (RM) { paint(0); addEventListener('resize', () => paint(0)); addEventListener('scroll', () => paint(0), { passive: true }); } else requestAnimationFrame(loop); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start, start);
})();
