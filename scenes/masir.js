(() => {
// المسير (in the chapter الطريق): the road from Medina to Marw as a map. al-Kafi 1:488–489 ('Ali b. Ibrahim from Yasir
// and al-Rayyan): al-Ma'mun's letter «لا تأخذ على طريق الجبل وقمّ، وخذ على طريق البصرة والأهواز وفارس» … «حتّى وافى
// مرو». In Iraq two reports differ and are drawn as two branches, never merged: Abu al-Salt ('Uyun 2:152) has him carried
// to Kufa; al-Bazanti (al-Kashshi no. 1101) has him taken by al-Qadisiyya, not into Kufa, overland to Basra. Raja' b. Abi
// al-Dahhak ('Uyun 2:194–196, weak: Tamim al-Qurashi) gives the captions of the halts and of the long stretch. A place is
// labelled only where a checked text names it (the gloss in masir.html says which). An approximate equirectangular map
// (lon × cos 31°) over a relief painted once in map space; the camera follows the road and closes in where names crowd.
// al-Rida only by Holy.draw (who 'rida', pose 'above'); the two men behind him and the people at the halts are faceless
// men (S.hisn.F.manM) on their shadows.
//   -.05–.18  the whole map; the letter: الجبل and قمّ light dim with the road not taken, then البصرة، الأهواز، فارس
//   .185–.27  Medina → the edge of Iraq (no text names a station); the camera closes in on Iraq
//   .27–.39   the fork: he waits, faint; both branches draw at once (Abu al-Salt by Kufa, al-Bazanti by al-Qadisiyya);
//             he appears again at Basra, where the two reports meet
//   .385–.615 halts at Basra, al-Ahwaz and in Fars: people come to him and go («لا ينزل بلداً…»)
//   .62–.745  Fars → Nishapur: a faint dotted line, the stretch no text we read names
//   .745–.905 Nishapur, al-Hamra', Sanabad, Sarakhs, Marw, close on Khurasan
//   .92–1     the camera pulls back to the whole road (data-rest .99)
// Invented (art): coasts, rivers, mountains, deserts and their colours; the clouds; the road's course between named
// places; the dotted stretch; the halt in Fars; al-Hamra's spot; the people at the halts and their number; the two men
// behind him; the light on Marw.
const COSL = Math.cos(31 * Math.PI / 180);
const TX = { lon0: 33, lon1: 68, lat0: 18, lat1: 44 }; // the relief's extent; it fades out toward its edges
const R = rng(152);

// ---------- the land (all of it art): value noise, seas, ranges, deserts, green ----------
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const f5 = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), u = f5(x - xi), v = f5(y - yi), a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, n = 3) => { let s = 0, a = .5, X = x, Y = y; for (let o = 0; o < n; o++) { s += a * vn(X, Y); const nx = X * 1.6 - Y * 1.2 + 3.1; Y = X * 1.2 + Y * 1.6 + 1.7; X = nx; a *= .5; } return s / (1 - a * 2); }; // octaves turned between steps, so no grid shows in the light
const ridge = (n) => { const r = 1 - Math.abs(2 * n - 1); return r * r; };
const blobK = (lon, lat, cx, cy, rx, ry) => Math.exp(-(((lon - cx) / rx) ** 2 + ((lat - cy) / ry) ** 2));
const segDist = (P, x, y) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = (bx - ax) * COSL, dy = by - ay, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, (((x - ax) * COSL) * dx + (y - ay) * dy) / l)), ex = (x - ax) * COSL - dx * t, ey = y - ay - dy * t; m = Math.min(m, ex * ex + ey * ey); } return Math.sqrt(m); };
const bbox = (P, m) => [Math.min(...P.map((q) => q[0])) - m, Math.min(...P.map((q) => q[1])) - m, Math.max(...P.map((q) => q[0])) + m, Math.max(...P.map((q) => q[1])) + m];
const SEAS = [
  [[33.0, 31.1], [34.3, 31.3], [34.6, 31.9], [35.0, 33.0], [35.6, 34.6], [35.9, 35.6], [35.85, 36.3], [36.15, 36.65], [35.5, 36.6], [34.6, 36.8], [33.0, 36.3]], // the Mediterranean's eastern shore
  [[35.0, 29.6], [36.4, 28.2], [37.0, 27.4], [37.6, 26.6], [38.05, 24.1], [38.6, 23.3], [39.1, 22.3], [39.17, 21.5], [39.6, 20.6], [40.1, 19.9], [40.6, 19.0], [41.0, 17.5], [37.6, 17.5], [37.2, 19.6], [37.1, 21.0], [36.9, 22.0], [35.7, 23.9], [34.6, 25.6], [33.9, 27.0], [34.4, 28.6]], // the Red Sea
  [[48.5, 29.95], [48.0, 29.4], [48.4, 28.4], [49.3, 27.4], [50.1, 26.5], [50.5, 25.6], [50.8, 24.8], [51.2, 26.1], [51.6, 25.3], [51.6, 24.5], [52.6, 24.2], [54.4, 24.3], [55.3, 25.3], [56.1, 26.1], [56.35, 26.4], [56.4, 25.0], [56.6, 24.3], [57.8, 23.7], [58.6, 23.6], [59.8, 22.5], [58.8, 20.9], [57.8, 19.6], [56.8, 17.5], [69, 17.5], [69, 23.8], [66.6, 25.4], [64.0, 25.3], [61.6, 25.2], [60.6, 25.3], [58.9, 25.6], [57.8, 25.7], [57.2, 26.8], [56.3, 27.15], [55.0, 26.6], [53.6, 26.8], [52.5, 27.4], [51.4, 27.9], [50.8, 28.9], [50.3, 29.8], [49.5, 30.05], [48.9, 30.35]], // the Gulf and the sea beyond
  [[48.9, 38.4], [49.4, 37.5], [50.3, 37.1], [50.9, 36.8], [52.0, 36.65], [53.1, 36.8], [53.9, 36.9], [54.0, 37.4], [53.8, 38.6], [53.1, 39.3], [53.0, 40.0], [52.8, 41.0], [52.7, 42.0], [52.4, 42.9], [51.2, 43.3], [50.9, 44.6], [47.2, 44.6], [47.6, 43.0], [48.6, 41.8], [49.2, 40.8], [50.4, 40.4], [49.5, 40.0], [49.0, 39.0]], // the Caspian
  [[36.0, 41.3], [37.5, 41.1], [39.0, 41.0], [40.5, 41.0], [41.6, 41.6], [41.7, 42.5], [41.0, 43.0], [40.0, 43.4], [39.0, 44.6], [32.5, 44.6], [32.5, 42.0], [34.8, 42.0]], // the Black Sea
];
const EDGES = SEAS.flatMap((P) => P.map((a, i) => [a, P[(i + 1) % P.length]]));
const crossings = (lat) => { const xs = []; for (const [a, b] of EDGES) if ((a[1] > lat) !== (b[1] > lat)) xs.push(a[0] + (lat - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); return xs.sort((u, v) => u - v); };
const RANGES = [ // [line, half-width in degrees, height, the grain's direction in degrees (null: none), stretch]
  [[[44.3, 37.4], [45.8, 35.6], [47.4, 33.9], [49.3, 32.1], [51.3, 30.2], [53.4, 28.7], [55.8, 27.7], [57.6, 27.1]], 1.0, .75, -42, 3.2], // the Zagros: long folds
  [[[48.6, 37.6], [49.5, 36.9], [50.7, 36.25], [52.1, 35.95], [53.5, 36.3], [55.0, 36.8], [56.3, 37.2]], .36, .95, 10, 2], // the Alborz
  [[[55.6, 38.3], [57.2, 38.1], [58.6, 37.55], [60.0, 36.85], [61.0, 36.3]], .38, .6, -22, 2.6], // the Kopet Dagh
  [[[57.6, 36.6], [58.7, 36.5], [59.4, 36.05], [60.3, 35.5]], .28, .5, -25, 1.8], // the hills by Nishapur
  [[[50.2, 34.2], [51.8, 33.0], [53.6, 31.6], [55.4, 30.3], [57.4, 29.3]], .5, .42, -38, 1.6], // the inner ranges
  [[[36.3, 29.2], [37.4, 27.8], [38.5, 26.0], [39.2, 24.3], [39.9, 22.6], [40.5, 21.0], [41.2, 18.5]], .55, .55, null, 1], // the Hejaz scarp
  [[[34.0, 37.0], [35.8, 37.3], [38.2, 38.1], [40.8, 38.6], [43.2, 38.3], [44.4, 37.6]], .8, .7, null, 1], // Anatolia
  [[[37.5, 44.6], [40.0, 43.4], [42.5, 42.8], [45.0, 42.2], [47.5, 41.3], [49.3, 40.5]], .5, .95, -20, 2], // the Caucasus
  [[[61.6, 34.2], [63.2, 34.6], [65.6, 35.0], [68.5, 35.6]], .9, .7, null, 1], // east of Herat
].map(([P, w, h, ang, st]) => [P, w, h, ang == null ? null : [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180), st], bbox(P, w * 2.7)]);
const EUPH = [[38.0, 36.9], [38.6, 36.1], [39.6, 35.9], [40.2, 35.25], [40.9, 34.45], [41.2, 34.45], [42.2, 34.1], [42.6, 33.75], [43.5, 33.2], [44.05, 32.75], [44.33, 32.25], [44.5, 31.7], [45.1, 31.25], [45.9, 30.95], [46.7, 30.8], [47.3, 30.85], [47.45, 31.0]];
const TIGR = [[42.0, 37.4], [42.6, 36.9], [43.15, 36.35], [43.25, 35.4], [43.7, 34.6], [44.3, 33.4], [44.5, 33.1], [45.4, 32.5], [45.9, 32.2], [46.6, 31.6], [47.2, 31.1], [47.45, 31.0]];
const SHATT = [[47.45, 31.0], [47.8, 30.5], [48.1, 30.3], [48.5, 29.97]];
const KARUN = [[50.4, 32.2], [49.6, 32.1], [49.0, 31.8], [48.7, 31.3], [48.45, 30.75], [48.2, 30.4]];
const MURGHAB = [[63.9, 35.5], [63.2, 36.4], [62.6, 37.1], [62.2, 37.7], [61.9, 38.3], [61.6, 38.8]];
const HARI = [[62.3, 34.35], [61.3, 35.0], [61.15, 35.8], [61.2, 36.5], [60.8, 37.2], [60.4, 37.9], [60.1, 38.4]];
const RIVERS = [[EUPH, 1], [TIGR, .8], [SHATT, 1], [KARUN, .6], [MURGHAB, .55], [HARI, .5]].map(([P, w]) => [P, w, bbox(P, .7)]);
// a river as drawn: the line cut into short steps that wander a little to either side (its ends stay put)
const meander = (P, amp) => { const out = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], n = Math.max(2, Math.ceil(Math.hypot((bx - ax) * COSL, by - ay) / .07)), l = Math.hypot((bx - ax) * COSL, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) * COSL / l; for (let k = 1; k <= n; k++) { const u = k / n, x = mix(ax, bx, u), y = mix(ay, by, u), w = (i === P.length - 2 && k === n) ? 0 : (vn(x * 4.3, y * 4.3) - .5) * 2 * amp + (vn(x * 11, y * 11 + 9) - .5) * amp * .6; out.push([x + nx * w / COSL, y + ny * w]); } } return out; };
const RIVER_LINES = RIVERS.map(([P, w]) => [meander(P, .07), w]);
// one sample of the land on the coarse grid: [height, sand, salt, gravel, green, marsh]
function landAt(lon, lat) {
  const n = fbm(lon * 2.2, lat * 2.2), X = lon * COSL;
  let h = .05 + .1 * n + .2 * blobK(lon, lat, 55.5, 32.8, 4.6, 3.3) + .24 * blobK(lon, lat, 41.0, 39.8, 4.8, 1.7) + .08 * blobK(lon, lat, 43.2, 25.6, 3.6, 2.6)
    - .09 * blobK(lon, lat, 45.6, 32.2, 3.0, 1.3) - .07 * blobK(lon, lat, 61.5, 39.5, 3.6, 1.2);
  for (const [P, w, H, gr, b] of RANGES) {
    if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue;
    const dd = segDist(P, lon, lat) / w; if (dd > 2.7) continue;
    let tex;
    if (gr) { const u = X * gr[0] + lat * gr[1], v = -X * gr[1] + lat * gr[0]; tex = .7 * ridge(fbm(u * 1.1 + 5, v * 1.1 * gr[2])) + .3 * ridge(fbm(u * 2.6, v * 2.6 * gr[2] + 2)); } // ridges along the range
    else tex = .7 * ridge(fbm(lon * 2.6 + 7, lat * 2.6)) + .3 * ridge(fbm(lon * 5.3, lat * 5.3 + 4));
    h += H * Math.exp(-dd * dd) * (.3 + .7 * tex);
  }
  let rd = 9;
  for (const [P, , b] of RIVERS) if (lon > b[0] && lon < b[2] && lat > b[1] && lat < b[3]) rd = Math.min(rd, segDist(P, lon, lat));
  const green = Math.min(1, .8 * Math.exp(-((rd / .17) ** 2)) + .45 * blobK(lon, lat, 44.9, 32.5, 1.2, .7) + .8 * blobK(lon, lat, 62.2, 37.65, .55, .38) + .5 * blobK(lon, lat, 58.85, 36.25, .4, .22) + .7 * blobK(lon, lat, 51.6, 36.9, 2.6, .26) + .35 * blobK(lon, lat, 48.7, 31.5, .7, .5));
  const sand = Math.min(1, blobK(lon, lat, 41.1, 28.35, 1.7, .55) + .8 * blobK(lon, lat, 45.6, 26.2, .45, 1.6) + .85 * blobK(lon, lat, 58.7, 30.7, .75, 1.5) + .8 * blobK(lon, lat, 61.0, 39.6, 3.4, 1.0) + .9 * blobK(lon, lat, 50.5, 20.5, 3.8, 1.4)) * (.75 + .5 * n);
  const salt = Math.min(1, (blobK(lon, lat, 54.3, 34.55, 1.8, .5) + .7 * blobK(lon, lat, 51.8, 34.75, .35, .18) + .5 * blobK(lon, lat, 55.4, 32.4, .9, .35)) * (.5 + .7 * n));
  const gravel = Math.min(1, blobK(lon, lat, 40.3, 32.4, 2.6, 1.8) + .6 * blobK(lon, lat, 56.6, 33.6, 1.4, 1.0));
  const marsh = Math.min(1, blobK(lon, lat, 46.9, 31.15, .8, .33) + .5 * blobK(lon, lat, 47.7, 31.4, .3, .3));
  return [h, Math.min(1, sand), salt, gravel, green, marsh];
}
// relief(ppd): a job that paints the texture (ppd pixels per degree of latitude): the land on a coarse grid, then the
// height (bicubic, so the light has no seams) and the sea per pixel, then the light (from the north-west) and the
// colours. step(ms) works for about ms and returns true when done; init() runs it in the background and the first frame
// finishes it if it is not done.
const cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
function relief(ppd) {
  const w = Math.round((TX.lon1 - TX.lon0) * COSL * ppd), h = Math.round((TX.lat1 - TX.lat0) * ppd);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h), px = img.data;
  const CS = 3, CW = Math.ceil(w / CS) + 2, CH = Math.ceil(h / CS) + 2, CG = new Float32Array(CW * CH * 6), HT = new Float32Array(w * h), SEA = new Uint8Array(w * h);
  const lonOf = (i) => TX.lon0 + (i + .5) / ppd / COSL, latOf = (j) => TX.lat1 - (j + .5) / ppd;
  const bil = (i, j, ch) => { const x = i / CS, y = j / CS, x0 = Math.min(CW - 2, x | 0), y0 = Math.min(CH - 2, y | 0), fx = x - x0, fy = y - y0, o = (y0 * CW + x0) * 6 + ch, a = CG[o], b = CG[o + 6], e = CG[o + CW * 6], f = CG[o + CW * 6 + 6]; return a + (b - a) * fx + (e - a) * fy + (a - b - e + f) * fx * fy; };
  const H0 = (x, y) => CG[(Math.min(CH - 1, Math.max(0, y)) * CW + Math.min(CW - 1, Math.max(0, x))) * 6];
  const bic = (i, j) => { const x = i / CS, y = j / CS, x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, r = []; for (let k = -1; k < 3; k++) r.push(cr(H0(x0 - 1, y0 + k), H0(x0, y0 + k), H0(x0 + 1, y0 + k), H0(x0 + 2, y0 + k), fx)); return cr(r[0], r[1], r[2], r[3], fy); };
  const rowC = (j) => { const lat = latOf(j * CS); for (let i = 0; i < CW; i++) CG.set(landAt(lonOf(i * CS), lat), (j * CW + i) * 6); };
  const rowF = (j) => {
    const lat = latOf(j), xs = crossings(lat);
    for (let i = 0; i < w; i++) {
      const lon = lonOf(i), k = j * w + i, lt = lon + (vn(lon * 3, lat * 3) - .5) * .3 + (vn(lon * 9 + 5, lat * 9) - .5) * .09; // the coast wobbles
      let q = 0; while (q < xs.length && xs[q] < lt) q++;
      if (q & 1) { SEA[k] = 1; continue; }
      const hb = bic(i, j), sd = bil(i, j, 1);
      HT[k] = hb + (vn(lon * 10, lat * 10) - .5) * .022 * (.3 + hb)
        + (sd > .05 ? sd * .011 * Math.sin((lon * COSL * .7 - lat * .7) * 52 + vn(lon * 2, lat * 2) * 14) * (.4 + vn(lon * 6, lat * 6)) : 0); // dune ripples on the sand
    }
  };
  const rowS = (j) => {
    for (let i = 0; i < w; i++) {
      const k = j * w + i, o = k * 4, al = 255 * smooth(Math.min(1, i / ppd / 1.6)) * smooth(Math.min(1, (w - 1 - i) / ppd / 2.4)) * smooth(Math.min(1, j / ppd / 1.6)) * smooth(Math.min(1, (h - 1 - j) / ppd / 1.6));
      const near = (i > 1 ? SEA[k - 2] : 1) + (i < w - 2 ? SEA[k + 2] : 1) + (j > 1 ? SEA[k - 2 * w] : 1) + (j < h - 2 ? SEA[k + 2 * w] : 1);
      const tone = .86 + .28 * vn(i / ppd * .8, j / ppd * .8); // broad washes of light and shade, as in a painting
      if (SEA[k]) { // deep water, lighter over the shallows by the shore
        const n = vn(i * .04, j * .04), sh = near < 4 ? 1 : 0;
        px[o] = (11 + n * 6 + sh * 12) * tone; px[o + 1] = (22 + n * 8 + sh * 18) * tone; px[o + 2] = (28 + n * 9 + sh * 16) * tone; px[o + 3] = al; continue;
      }
      const hc = HT[k], hl = i > 0 ? HT[k - 1] : hc, hr = i < w - 1 ? HT[k + 1] : hc, hu = j > 0 ? HT[k - w] : hc, hd = j < h - 1 ? HT[k + w] : hc;
      const sh = Math.max(.5, Math.min(1.45, 1 + ((hr - hl) + (hd - hu)) * ppd * .2));
      const sd = bil(i, j, 1), sl = bil(i, j, 2), gv = bil(i, j, 3), gr = bil(i, j, 4), ms = bil(i, j, 5);
      const up = smooth(c01((hc - .12) / .25)), mt = smooth(c01((hc - .45) / .55));
      let r = 54 + 10 * up + 34 * mt, gg = 40 + 10 * up + 30 * mt, b = 29 + 9 * up + 27 * mt; // dun lowland, greyer plateau, pale rock
      r += (78 - r) * gv * .6; gg += (64 - gg) * gv * .6; b += (48 - b) * gv * .6;
      r += (96 - r) * sd; gg += (58 - gg) * sd; b += (34 - b) * sd;
      r += (126 - r) * sl * .85; gg += (118 - gg) * sl * .85; b += (102 - b) * sl * .85;
      r += (34 - r) * gr; gg += (45 - gg) * gr; b += (28 - b) * gr;
      r += (24 - r) * ms; gg += (38 - gg) * ms; b += (36 - b) * ms;
      if (near) { r += 18; gg += 14; b += 8; } // a pale strand by the water
      const gn = (.93 + .14 * vn(i * .6, j * .6)) * tone;
      px[o] = r * sh * gn; px[o + 1] = gg * sh * gn; px[o + 2] = b * sh * gn; px[o + 3] = al;
    }
  };
  let jc = 0, jf = 0, js = 0, done = false;
  return {
    c,
    step(ms) {
      if (done) return true;
      const t0 = performance.now();
      while (performance.now() - t0 < ms) {
        if (jc < CH) rowC(jc++);
        else if (jf < h) rowF(jf++);
        else if (js < h) rowS(js++);
        else { g.putImageData(img, 0, 0); done = true; return true; }
      }
      return false;
    },
  };
}

// ---------- the road ----------
const mk = (P) => { const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot((P[i][0] - P[i - 1][0]) * COSL, P[i][1] - P[i - 1][1])); return { P, cum, len: cum[cum.length - 1] }; };
const at = (L, f) => { const d = f * L.len; let i = 1; while (i < L.P.length - 1 && L.cum[i] < d) i++; const s = Math.min(1, Math.max(0, (d - L.cum[i - 1]) / ((L.cum[i] - L.cum[i - 1]) || 1))); return [mix(L.P[i - 1][0], L.P[i][0], s), mix(L.P[i - 1][1], L.P[i][1], s), i]; };
const part = (L, f) => { if (f >= 1) return L.P; if (f <= 0) return []; const [x, y, i] = at(L, f); return [...L.P.slice(0, i), [x, y]]; };
// a road as drawn: a Catmull-Rom curve through its points (so it still passes every named place)
const curve = (P, n = 6) => { const out = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 1; k <= n; k++) { const t = k / n; out.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); } } return out; };
const road = (P) => mk(curve(P));
const dirOf = (L, i) => { const a = L.P[i - 1], b = L.P[i], dx = (b[0] - a[0]) * COSL, dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; }; // screen direction (y down)
const TRUNK = road([[39.61, 24.47], [41.25, 25.15], [42.55, 27.95], [42.95, 28.75], [43.35, 29.35], [43.72, 30.22], [43.88, 30.92]]); // Medina → the edge of Iraq: no text names a station
const BR_A = road([[43.88, 30.92], [43.97, 31.5], [44.4, 32.0], [44.52, 31.7], [45.1, 31.25], [45.9, 30.95], [46.7, 30.8], [47.3, 30.62], [47.8, 30.5]]); // Abu al-Salt: to Kufa, then to Basra
const BR_B = road([[43.88, 30.92], [44.3, 31.6], [44.75, 30.95], [45.7, 30.45], [46.8, 30.15], [47.4, 30.22], [47.8, 30.5]]); // al-Bazanti: by al-Qadisiyya, overland to Basra
const KUFA_F = BR_A.cum[12] / BR_A.len, QAD_F = BR_B.cum[6] / BR_B.len; // the curve keeps every 6th point on a named place
const LEGS = [ // after Basra: [line, p from, p to, dotted]
  [road([[47.8, 30.5], [48.3, 30.95], [48.7, 31.3]]), .45, .49],
  [road([[48.7, 31.3], [49.6, 31.0], [50.5, 30.5], [51.5, 30.1], [52.25, 29.85]]), .53, .57],
  [road([[52.25, 29.85], [53.5, 30.6], [54.6, 31.6], [55.8, 32.8], [56.9, 34.0], [57.9, 35.2], [58.8, 36.2]]), .62, .745, 1],
  [road([[58.8, 36.2], [59.2, 36.1], [59.6, 36.3]]), .765, .81],
  [road([[59.6, 36.3], [60.2, 36.2], [60.8, 36.3], [61.2, 36.5]]), .83, .86],
  [road([[61.2, 36.5], [61.5, 37.0], [61.85, 37.4], [62.2, 37.7]]), .875, .905],
];
const NOT_TAKEN = road([[45.4, 33.7], [46.4, 34.3], [47.5, 34.6], [48.5, 34.8], [49.7, 34.75], [50.9, 34.6], [52.0, 35.2], [53.4, 35.7]]); // «طريق الجبل وقمّ»: its two ends fade, it leads nowhere drawn
const HALTS = [[[47.8, 30.5], .385, .45], [[48.7, 31.3], .49, .53], [[52.25, 29.85], .57, .615]]; // the halt in Fars is art
const FOLK = [96, 120, 144, 168, 192, 216].map((d, i) => ({ a: d * Math.PI / 180, r: 1.45 + .55 * (i % 3), from: 3.8 + R() * 1.4, lag: R() * .08 })); // they gather on his left (screen); the names sit on his right
// places a checked text names: appears at p (ap), reached at p (lp; 'A'/'B': when that branch reaches it), label offset in
// font sizes [dx, dy] for desktop (o) and phone (om), and the smallest scale (px per degree) at which the label shows
const PL = [
  { n: 'المدينة', at: [39.61, 24.47], ap: -1, lp: -1, big: 1, o: [.7, .95] },
  { n: 'مرو', at: [62.2, 37.7], ap: -1, lp: .905, big: 1, o: [.85, .35], om: [.75, -.95] },
  { n: 'قمّ', at: [50.9, 34.6], ap: .065, off: 1, o: [.6, .8] },
  { n: 'البصرة', at: [47.8, 30.5], ap: .088, lp: .375, o: [.8, .8], min: 14 },
  { n: 'الأهواز', at: [48.7, 31.3], ap: .102, lp: .49, o: [.8, -.75], min: 28 },
  { n: 'الكوفة', at: [44.4, 32.0], ap: .29, lp: 'A', o: [-.6, -.75], min: 14 },
  { n: 'القادسيّة', at: [44.3, 31.6], ap: .29, lp: 'B', o: [.65, .05], min: 60 },
  { n: 'نيسابور', at: [58.8, 36.2], ap: .72, lp: .745, o: [-.6, -.8], min: 14 },
  { n: 'قرية الحمراء', at: [59.2, 36.1], ap: .765, lp: .787, o: [0, 1.3], min: 65 },
  { n: 'سناباد', at: [59.6, 36.3], ap: .79, lp: .81, o: [.8, -.65], min: 48 },
  { n: 'سرخس', at: [61.2, 36.5], ap: .82, lp: .86, o: [.6, .85], min: 28 },
];
const REG = [ // regions: a name over the land, no point
  { n: 'الجبل', at: [48.0, 35.25], ap: .055, off: 1 },
  { n: 'فارس', at: [53.0, 29.05], ap: .115, lp: .57 },
];
// the camera: [p, box] for desktop (CAMD) and phone (CAMM); a box = [lon0, lat0, lon1, lat1] fitted into the map's part of
// the screen. On phones the camera follows the road more closely, so the names stay apart.
const FULL = [37.6, 22.8, 64.6, 39.0], IRAQ = [43.2, 29.7, 48.4, 32.5], FARS = [45.9, 28.6, 53.4, 32.4], PLAT = [51.0, 28.8, 60.4, 37.4], KHUR = [57.8, 35.2, 63.0, 38.4];
const CAMD = [[.17, FULL], [.235, [39.0, 24.0, 47.0, 32.4]], [.285, IRAQ], [.37, IRAQ], [.43, FARS], [.6, FARS], [.66, PLAT], [.735, PLAT], [.775, KHUR], [.915, KHUR], [.975, FULL]];
const CAMM = [
  [.17, [37.8, 23.0, 54.0, 36.6]], [.235, [39.0, 23.8, 46.4, 32.4]], [.285, [43.5, 29.6, 48.9, 33.4]], [.37, [43.5, 29.6, 48.9, 33.4]],
  [.43, [45.6, 28.9, 51.0, 32.6]], [.5, [45.6, 28.9, 51.0, 32.6]], [.57, [48.4, 28.2, 54.4, 32.4]], [.6, [48.4, 28.2, 54.4, 32.4]],
  [.66, [51.4, 28.8, 60.0, 37.6]], [.735, [51.4, 28.8, 60.0, 37.6]], [.775, [58.3, 35.3, 62.7, 38.6]], [.915, [58.3, 35.3, 62.7, 38.6]], [.975, [37.8, 22.6, 65.2, 39.4]],
];
const CLOUDS = Array.from({ length: 10 }, () => ({ lon: R() * 35, lat: 20 + R() * 22, r: 1.1 + R() * 1.6, sp: .5 + R() * .7, ry: .45 + R() * .25 }));
const GOLD = '243,217,143', TEAL = '159,214,201', SAFF = '236,150,70', ROSE = '222,168,158'; // the road all reports share is saffron; the two narrators' versions gold and teal

S.masir = {
  init(el, st) {
    st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d');
    st.job = relief(innerWidth > 640 ? 50 : 40); // painted in the background, a few ms at a time
    const tick = () => { if (!st.job.step(10)) setTimeout(tick, 30); };
    setTimeout(tick, 900);
  },
  frame(p, t, el, st) {
    const Fk = S.hisn && S.hisn.F; if (!Fk) return;
    const { glow, manM } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash([]);
    if (!st.tex) { st.job.step(1e9); st.tex = st.job.c; }
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the map keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t;
    g.fillStyle = '#0b0907'; g.fillRect(0, 0, W, Hc);
    g.translate(0, oy);
    // ----- the camera: the map's part of the screen (left of the caption column; under the captions on phones) -----
    const capW = wide ? Math.min(W * .45, 33 * 16 + W * .04 + 56) : 0;
    const ax0 = wide ? 24 : 10, ax1 = wide ? W - capW - 24 : W - 10, ay0 = wide ? H * .07 : H * .46, ay1 = wide ? H * .94 : H * .97;
    const AW = ax1 - ax0, AH = ay1 - ay0, cx = (ax0 + ax1) / 2, cy = (ay0 + ay1) / 2;
    const view = (b) => ({ lc: (b[0] + b[2]) / 2, ac: (b[1] + b[3]) / 2, s: Math.min(AW / ((b[2] - b[0]) * COSL), AH / (b[3] - b[1])) });
    const CAM = wide ? CAMD : CAMM; let ci = 0; while (ci < CAM.length - 1 && p >= CAM[ci + 1][0]) ci++;
    const VA = view(CAM[ci][1]), VB = view(CAM[Math.min(CAM.length - 1, ci + 1)][1]);
    const kc = ci < CAM.length - 1 ? ease.io(seg(p, CAM[ci][0], CAM[ci + 1][0])) : 0;
    const lonC = mix(VA.lc, VB.lc, kc), latC = mix(VA.ac, VB.ac, kc), sc = VA.s * (VB.s / VA.s) ** kc;
    const P = (lon, lat) => [cx + (lon - lonC) * COSL * sc, cy - (lat - latC) * sc];
    const path = (A) => { g.beginPath(); A.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); };
    const stroke = (A, lw, col, dash) => { if (A.length < 2) return; path(A); g.setLineDash(dash || []); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); g.setLineDash([]); };
    const fs = wide ? Math.max(13, Math.min(17.5, W * .0105 + 3)) : 12.5;
    const tag = (txt, x, y, size, align, col, a, font = FONT.naskh, weight = 400, sp = 0) => {
      if (wide) a *= 1 - seg(x, ax1 + 10, ax1 + 90); // nothing written under the caption column
      if (a <= .01) return;
      g.font = `${weight} ${size.toFixed(1)}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.direction = enDir(); g.letterSpacing = `${sp}px`;
      const s = enTr(txt), tx = align === 'center' ? enFit(g, s, x) : x, tw = g.measureText(s).width, lx = align === 'left' ? tx : align === 'right' ? tx - tw : tx - tw / 2;
      a *= c01((lx - 3) / 14) * c01((W - 3 - lx - tw) / 14); // a name the edge would cut fades instead
      if (a <= .01) { g.letterSpacing = '0px'; return; }
      g.globalAlpha = Math.min(1, a); g.lineWidth = Math.max(2.6, size * .24); g.strokeStyle = 'rgba(10,7,5,.82)'; g.strokeText(s, tx, y);
      g.fillStyle = col; g.fillText(s, tx, y); g.globalAlpha = 1; g.letterSpacing = '0px';
    };

    // ----- the land -----
    const [x0, y0] = P(TX.lon0, TX.lat1), [x1, y1] = P(TX.lon1, TX.lat0);
    g.imageSmoothingQuality = 'high'; g.drawImage(st.tex, x0, y0, x1 - x0, y1 - y0);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.restore();
    for (const c of CLOUDS) { // their shadows drift east (ambient)
      const [x, y] = P(TX.lon0 + ((c.lon + T * .03 * c.sp) % 35), c.lat), rx = c.r * COSL * sc;
      g.save(); g.translate(x, y); g.scale(1, c.ry);
      const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, 'rgba(8,6,4,.17)'); q.addColorStop(1, 'rgba(8,6,4,0)');
      g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore();
    }
    const rw = Math.max(.7, Math.min(2.2, sc * .012));
    for (const [A, w] of RIVER_LINES) { stroke(A, rw * 3 * w, 'rgba(110,160,170,.1)'); stroke(A, rw * w, `rgba(136,184,192,${(.28 + .26 * w).toFixed(2)})`); }

    // ----- the letter: the road he was told not to take, dim and dashed, its ends fading -----
    const nt = ease.io(seg(p, .05, .1));
    if (nt > 0) {
      const A = part(NOT_TAKEN, nt), [ax] = P(...NOT_TAKEN.P[0]), [bx] = P(...NOT_TAKEN.P[NOT_TAKEN.P.length - 1]);
      const q = g.createLinearGradient(ax, 0, bx, 0); q.addColorStop(0, `rgba(${ROSE},0)`); q.addColorStop(.22, `rgba(${ROSE},.6)`); q.addColorStop(.78, `rgba(${ROSE},.6)`); q.addColorStop(1, `rgba(${ROSE},0)`);
      stroke(A, 1.7, q, [6, 6]);
    }
    // ----- the road he travelled -----
    const drawRoad = (A, dotted) => {
      if (dotted) { stroke(A, 2.4, `rgba(${SAFF},.8)`, [.5, 7]); return; }
      stroke(A, 8, `rgba(${SAFF},.2)`); stroke(A, 2.6, `rgba(${SAFF},.97)`);
    };
    drawRoad(part(TRUNK, smooth(seg(p, .185, .27))));
    const fk = ease.io(seg(p, .29, .365)); // the fork: both branches at once
    if (fk > 0) {
      const A = part(BR_A, fk), B = part(BR_B, fk);
      stroke(A, 7, `rgba(${GOLD},.15)`); stroke(A, 2.2, `rgba(${GOLD},.95)`);
      stroke(B, 7, `rgba(${TEAL},.13)`); stroke(B, 2.2, `rgba(${TEAL},.95)`, [7, 5]);
    }
    for (const [L, a, b, dot] of LEGS) if (p > a) drawRoad(part(L, smooth(seg(p, a, b))), dot);

    // ----- regions, places, the two narrators -----
    for (const r of REG) {
      const a = seg(p, r.ap, r.ap + .02), lit = r.lp && p >= r.lp, [x, y] = P(...r.at);
      tag(r.n, x, y, fs * 1.3, 'center', r.off ? `rgba(${ROSE},.62)` : lit ? 'rgba(246,224,178,.85)' : `rgba(${GOLD},.58)`, a, FONT.kufi, 400, fs * .45);
    }
    for (const s of PL) {
      const [x, y] = P(...s.at);
      if (x < -80 || x > W + 80 || y < -40 || y > H + 40) continue;
      const a = (s.ap < 0 ? 1 : seg(p, s.ap, s.ap + .02)) * (s.min ? smooth(seg(sc, s.min * .8, s.min)) : 1);
      if (a <= .01) continue;
      const lit = s.lp === 'A' ? p >= .29 && fk >= KUFA_F : s.lp === 'B' ? p >= .29 && fk >= QAD_F : s.lp != null && p >= s.lp;
      const rr = s.big ? 5 : 3.8;
      g.globalAlpha = a;
      if (lit) { g.fillStyle = s.big ? '#f3d98f' : 'rgba(246,206,140,1)'; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill(); if (s.big) { g.strokeStyle = `rgba(${GOLD},.5)`; g.lineWidth = 1; g.beginPath(); g.arc(x, y, rr + 4.5, 0, TAU); g.stroke(); } }
      else { g.strokeStyle = s.off ? `rgba(${ROSE},.75)` : `rgba(${GOLD},.75)`; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, rr - .6, 0, TAU); g.stroke(); }
      g.globalAlpha = 1;
      if (s.ap > 0) { const k = seg(p, s.ap, s.ap + .035); if (k > 0 && k < 1) { g.strokeStyle = `rgba(${s.off ? ROSE : GOLD},${((1 - k) * .8).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, rr + 16 * k, 0, TAU); g.stroke(); } } // a ring as the letter names it
      const [ox, oy2] = (!wide && s.om) || s.o, al = ox > .1 ? 'left' : ox < -.1 ? 'right' : 'center';
      const size = s.big ? fs * 1.2 : fs;
      tag(s.n, x + ox * fs, y + oy2 * fs, size, al, lit ? '#f6ecdf' : s.off ? `rgba(${ROSE},.9)` : `rgba(${GOLD},.85)`, a, FONT.naskh, s.big ? 700 : 400);
    }
    if (fk > 0) { // who says which: the names as the caption gives them
      const a = seg(fk, .3, .7) * smooth(seg(sc, 50, 66));
      const [ax, ay] = P(45.2, 31.25), [bx, by] = P(45.85, 30.4);
      tag('أبو الصلت', ax + fs * .3, ay - fs * 1.05, fs * .86, 'left', `rgb(${GOLD})`, a, FONT.ui, 500);
      tag('البزنطيّ', bx, by + fs * 1.15, fs * .86, 'center', `rgb(${TEAL})`, a, FONT.ui, 500);
    }

    // ----- where he is -----
    let hd, tg, mv = false, fa = 1;
    if (p < .37) {
      const f = smooth(seg(p, .185, .27)), [x, y, i] = at(TRUNK, f); hd = [x, y]; tg = dirOf(TRUNK, i); mv = f > 0 && f < 1;
      fa = p < .27 ? 1 : mix(1, .4, seg(p, .27, .3)) * (1 - seg(p, .355, .37)); // at the fork he waits, faint, while the two reports draw
    } else {
      let L = null; for (const l of LEGS) if (p >= l[1]) L = l;
      if (!L) { hd = [47.8, 30.5]; tg = dirOf(BR_A, BR_A.P.length - 1); fa = seg(p, .37, .39); }
      else { const f = smooth(seg(p, L[1], L[2])), [x, y, i] = at(L[0], f); hd = [x, y]; tg = dirOf(L[0], i); mv = f > 0 && f < 1; }
    }
    const [hx, hy] = P(...hd), hh = wide ? Math.max(28, Math.min(40, H * .044)) : 26, hm = hh * .86, dir = tg[0] < -.2 ? -1 : 1;
    const arr = seg(p, .9, .93); // the light on Marw when he arrives (art)
    if (arr > 0) { const [mx, my] = P(62.2, 37.7); g.globalCompositeOperation = 'lighter'; glow(g, mx, my, 46 + 10 * arr, '243,200,120', .4 * arr * (reduced ? 1 : .85 + .15 * Math.sin(T * 1.3))); g.globalCompositeOperation = 'source-over'; }
    if (fa > 0) { g.globalCompositeOperation = 'lighter'; glow(g, hx, hy - hh * .4, hh * 2.6, '255,196,120', .2 * fa); g.globalCompositeOperation = 'source-over'; }
    // the figures, nearest last: him, the two men behind him, the people at a halt
    const figs = [];
    const man = (x, y, dr, walk, a, ph) => figs.push({ y, draw: () => {
      g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x, y, hm * .2, hm * .065, 0, 0, TAU); g.fill();
      manM(g, x, y, hm, dr, { pose: walk && !reduced ? 1 : 0, ph, rx: -.02, ry: -.012 }, 'rgb(27,19,13)', 'rgba(255,214,150,.38)'); g.globalAlpha = 1;
    } });
    if (fa > 0) {
      const bx = -tg[0], by = -tg[1], nx = -by, ny = bx;
      [[.85, .32], [1.5, -.3]].forEach(([k, s], i) => man(hx + (bx * k + nx * s) * hh, hy + (by * k + ny * s) * hh * .7, dir, mv, fa, T * 6 + i * 2.3));
      figs.push({ y: hy, draw: () => { if (window.Holy) Holy.draw(g, { who: 'rida', pose: 'above', x: hx, y: hy, h: hh, t: T, amb: .6, glow: .45, alpha: fa }); } });
    }
    for (const [pt, a, b] of HALTS) { // «لا ينزل بلداً إلّا قصده الناس»: they come, stay, and go (their number is art)
      const u = seg(p, a, b); if (u <= 0 || u >= 1) continue;
      const [px0, py0] = P(...pt);
      FOLK.forEach((m, i) => {
        const kin = ease.out(seg(u, m.lag, .3 + m.lag)), kout = ease.in(seg(u, .7 + m.lag * .5, 1)), r = hh * mix(mix(m.from, m.r, kin), m.from, kout);
        const x = px0 + Math.cos(m.a) * r, y = py0 + Math.sin(m.a) * r * .62, a2 = seg(u, 0, .06) * (1 - seg(u, .93, 1));
        const walk = (kin > 0 && kin < 1) || (kout > 0 && kout < 1), toward = kout > 0 ? x > px0 : x < px0;
        man(x, y, toward ? 1 : -1, walk, a2, T * 6 + i);
      });
    }
    figs.sort((u, v) => u.y - v.y).forEach((f) => f.draw());

    // ----- the caption column's side darkens; a vignette -----
    if (wide) { const q = g.createLinearGradient(ax1 - 30, 0, W, 0); q.addColorStop(0, 'rgba(11,9,7,0)'); q.addColorStop(1, 'rgba(11,9,7,.55)'); g.fillStyle = q; g.fillRect(ax1 - 30, 0, W - ax1 + 30, H); }
    const q = g.createRadialGradient(cx, cy, Math.min(W, H) * .32, cx, cy, Math.hypot(W, H) * .72); q.addColorStop(0, 'rgba(5,4,3,0)'); q.addColorStop(1, 'rgba(5,4,3,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
