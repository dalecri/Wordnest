/* ============================================================
   TAGS: the shiny badges. A collar tag is a little metal shape with coloured enamel inside,
   the cat's face and its name standing out in metal.
   Silver when the cat comes out of its box, gold when you know every word of the section.
   The shine is worked out dot by dot from where the light is, so it moves when you scroll, tilt or drag.
   ============================================================ */

/* ---------- KNOBS ---------- */
const TAG_KNOBS = {
  shine: 1,          // 0 = dull, 1 = shiny, 1.5 = blinding
  rainbow: .36,     // how much rainbow runs over a gold tag
  drift: 5200,       // how long one slow glint takes when nobody touches anything (thousandths of a second)
  rim: .05,          // how wide the metal edge is
  silver: [[.0, 74, 78, 104], [.28, 150, 156, 182], [.44, 236, 240, 250], [.5, 255, 255, 255], [.56, 222, 227, 242], [.74, 128, 134, 164], [1, 196, 201, 222]],
  gold:   [[.0, 112, 62, 12], [.28, 206, 140, 30], [.44, 255, 222, 112], [.5, 255, 253, 226], [.56, 255, 212, 92], [.74, 170, 100, 20], [1, 240, 180, 60]]
};

/* the shapes, drawn in a square from 0 to 100. The ring goes through the hole near the top */
const TAG_SHAPES = {
  round:  g => g.arc(50, 56, 40, 0, 7),
  heart:  g => { g.moveTo(50, 97); g.bezierCurveTo(20, 76, 5, 58, 8, 38); g.bezierCurveTo(11, 17, 38, 12, 50, 27); g.bezierCurveTo(62, 12, 89, 17, 92, 38); g.bezierCurveTo(95, 58, 80, 76, 50, 97); },
  cat:    g => { g.moveTo(14, 60); g.lineTo(13, 18); g.quadraticCurveTo(14, 12, 20, 16); g.lineTo(37, 27); g.quadraticCurveTo(50, 23, 63, 27); g.lineTo(80, 16); g.quadraticCurveTo(86, 12, 87, 18); g.lineTo(86, 60); g.bezierCurveTo(85, 84, 68, 96, 50, 96); g.bezierCurveTo(32, 96, 15, 84, 14, 60); },
  fish:   g => { g.moveTo(5, 57); g.bezierCurveTo(14, 26, 54, 16, 76, 44); g.lineTo(92, 29); g.quadraticCurveTo(98, 26, 96, 34); g.quadraticCurveTo(90, 57, 96, 80); g.quadraticCurveTo(98, 88, 92, 85); g.lineTo(76, 70); g.bezierCurveTo(54, 98, 14, 88, 5, 57); },
  bone:   g => { g.moveTo(24, 32); g.bezierCurveTo(22, 14, -2, 20, 5, 42); g.bezierCurveTo(-2, 46, -2, 66, 5, 70); g.bezierCurveTo(-2, 92, 22, 98, 24, 80); g.quadraticCurveTo(50, 86, 76, 80); g.bezierCurveTo(78, 98, 102, 92, 95, 70); g.bezierCurveTo(102, 66, 102, 46, 95, 42); g.bezierCurveTo(102, 20, 78, 14, 76, 32); g.quadraticCurveTo(50, 20, 24, 32); },
  shield: g => { g.moveTo(50, 12); g.quadraticCurveTo(68, 24, 89, 22); g.bezierCurveTo(92, 60, 82, 84, 50, 98); g.bezierCurveTo(18, 84, 8, 60, 11, 22); g.quadraticCurveTo(32, 24, 50, 12); },
  star:   g => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 35 : 47, x = 50 + r * Math.cos(a), y = 57 + r * Math.sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); } },
  house:  g => { g.moveTo(50, 10); g.lineTo(93, 46); g.quadraticCurveTo(95, 52, 86, 52); g.lineTo(86, 88); g.quadraticCurveTo(86, 95, 79, 95); g.lineTo(21, 95); g.quadraticCurveTo(14, 95, 14, 88); g.lineTo(14, 52); g.quadraticCurveTo(5, 52, 7, 46); },
  cross:  g => { g.roundRect(25, 13, 50, 84, 12); g.roundRect(6, 33, 88, 46, 12); },
  flower: g => { for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; g.moveTo(50 + 26 * Math.cos(a) + 19, 56 + 26 * Math.sin(a)); g.arc(50 + 26 * Math.cos(a), 56 + 26 * Math.sin(a), 19, 0, 7); } g.moveTo(80, 56); g.arc(50, 56, 30, 0, 7); },
  bell:   g => { g.moveTo(50, 12); g.bezierCurveTo(78, 14, 80, 40, 83, 62); g.quadraticCurveTo(85, 74, 95, 80); g.quadraticCurveTo(96, 86, 89, 86); g.lineTo(62, 86); g.arc(50, 86, 11, 0, Math.PI); g.lineTo(11, 86); g.quadraticCurveTo(4, 86, 5, 80); g.quadraticCurveTo(15, 74, 17, 62); g.bezierCurveTo(20, 40, 22, 14, 50, 12); }
};
const TAG_TEXT = { heart: 57, fish: 53, bone: 53, star: 54, house: 60, cross: 54, bell: 57, shield: 52, cat: 58, round: 56, flower: 55 }; // where the face sits, down from the top
const TAG_WIDE = { fish: 50, star: 50, heart: 58, house: 62, bell: 56, flower: 64, cross: 70 };                                       // how much room the name has
const TAG_X = { fish: 43 };

const canvasOf = (w, h = w) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const LUT = { silver: lut(TAG_KNOBS.silver), gold: lut(TAG_KNOBS.gold) };
function lut(stops) { const o = new Float32Array(257 * 3); for (let i = 0; i < 257; i++) { const t = i / 256; let k = 0; while (k < stops.length - 2 && stops[k + 1][0] < t) k++; const a = stops[k], b = stops[k + 1], m = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))), s = m * m * (3 - 2 * m); for (let j = 0; j < 3; j++) o[i * 3 + j] = a[j + 1] + (b[j + 1] - a[j + 1]) * s; } return o; }

/* the metal is worked out once per tag and size: which way every dot faces */
function forgeTag(cat, n, small) {
  const key = cat.name + n + small, kept = forgeTag.kept; if (kept[key]) return kept[key];
  const ink = (draw, px) => { const c = canvasOf(n), g = c.getContext("2d", { willReadFrequently: true }); g.scale(n / 100, n / 100); g.fillStyle = "#000"; g.strokeStyle = "#000"; draw(g); const d = g.getImageData(0, 0, n, n).data, o = new Float32Array(n * n); for (let i = 0; i < n * n; i++) o[i] = d[i * 4 + 3] / 255; return px ? blur(o, n, px) : o; };
  const body = ink(g => { g.beginPath(); TAG_SHAPES[cat.tag](g); g.fill("nonzero"); }), hole = ink(g => { g.beginPath(); g.arc(50, HOLE(cat.tag), 4.6, 0, 7); g.fill(); });
  const fx = TAG_X[cat.tag] || 50, fy = TAG_TEXT[cat.tag], wide = TAG_WIDE[cat.tag] || 68, size = Math.min(13.5, wide / cat.name.length / .6);
  const type = ink(g => { g.textAlign = "center"; g.textBaseline = "alphabetic"; g.font = "700 15px " + CAT_KNOBS.font; g.lineWidth = .9; const put = (t, x, y) => { g.fillText(t, x, y); g.strokeText(t, x, y); }; const eyes = "(" + (TAG_EYES[cat.name] || "o.o") + ")"; if (small) { g.font = "700 20px " + CAT_KNOBS.font; put("/\\_/\\", fx, fy + 3); put(eyes, fx, fy + 21); return; } put("/\\_/\\", fx, fy - 5); put(eyes, fx, fy + 9); g.font = "700 " + size + "px " + CAT_KNOBS.font; g.lineWidth = .5; put(cat.name, fx, fy + 13 + size * .8); });
  // how far each dot is from the edge, so the edge can be rounded
  const solid = body.map((v, i) => v > .5 && hole[i] < .5 ? 1 : 0), far = distance(solid, n), R = TAG_KNOBS.rim * n, H = new Float32Array(n * n), M = new Uint8Array(n * n);
  const softType = blur(type, n, Math.max(1, n * .006));
  for (let i = 0; i < n * n; i++) {
    const d = far[i]; if (!solid[i] && body[i] < .02) continue;
    const t = Math.min(1, d / (R * .55)), up = Math.sqrt(1 - (1 - t) * (1 - t)), down = d > R ? Math.min(1, (d - R) / (R * .35)) : 0;
    H[i] = up * 1.15 - down * .6 - softType[i] * .3; M[i] = d > R * 1.15 ? 2 : 1;
  }
  const sm = blur(H, n, Math.max(1, n * .012)), list = []; const k = n * .05;
  for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; if (body[i] < .02 || hole[i] > .98) continue; list.push(i, (sm[i - 1] - sm[i + 1]) * k, (sm[i - n] - sm[i + n]) * k, M[i], body[i] * (1 - hole[i]), type[i]); }
  return kept[key] = { n, px: new Float32Array(list), img: null };
}
forgeTag.kept = {};
const HOLE = s => ({ heart: 34, fish: 34, bone: 33, star: 23, house: 25, cross: 23, bell: 24, shield: 25, cat: 33, flower: 25 }[s] || 25);
const TAG_EYES = { Pantoufle: "-.-", Nenni: ">.<", Minuit: "O.O", Bobo: "T.T", Chouchou: "^.^", Bisou: "^.^", Presque: "o.O", Ressort: "^.^", Pourquoi: "?.?", "Zéro": "0.0", Friponne: "^.~", "Peut-être": "o.-" };
function blur(a, n, r) { r = Math.round(r); let s = a; for (let p = 0; p < 2; p++) { const o = new Float32Array(n * n), q = new Float32Array(n * n), w = 2 * r + 1; for (let y = 0; y < n; y++) { let t = 0; for (let x = -r; x < n; x++) { if (x + r < n) t += s[y * n + x + r]; if (x - r - 1 >= 0) t -= s[y * n + x - r - 1]; if (x >= 0) o[y * n + x] = t / w; } } for (let x = 0; x < n; x++) { let t = 0; for (let y = -r; y < n; y++) { if (y + r < n) t += o[(y + r) * n + x]; if (y - r - 1 >= 0) t -= o[(y - r - 1) * n + x]; if (y >= 0) q[y * n + x] = t / w; } } s = q; } return s; }
function distance(a, n) { const d = new Float32Array(n * n), D = 1.4142; for (let i = 0; i < n * n; i++) d[i] = a[i] ? 1e4 : 0; const t = (i, j, w) => { if (d[j] + w < d[i]) d[i] = d[j] + w; }; for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; if (d[i]) { t(i, i - 1, 1); t(i, i - n, 1); t(i, i - n - 1, D); t(i, i - n + 1, D); } } for (let y = n - 2; y > 0; y--) for (let x = n - 2; x > 0; x--) { const i = y * n + x; if (d[i]) { t(i, i + 1, 1); t(i, i + n, 1); t(i, i + n + 1, D); t(i, i + n - 1, D); } } return d; }

/* paints a tag with the light at lx, ly (each from -1 to 1) */
function paintTag(canvas, cat, gold, lx, ly, small = false) {
  const n = canvas.width, T = forgeTag(cat, n, small), g = canvas.getContext("2d"), img = T.img || (T.img = g.createImageData(n, n)), o = img.data, P = T.px, L = gold ? LUT.gold : LUT.silver, S = TAG_KNOBS.shine;
  const [er, eg, eb] = [1, 3, 5].map(i => parseInt(cat.card.slice(i, i + 2), 16)).map(v => Math.pow(v / 255, 1.35) * 235);
  for (let k = 0; k < P.length; k += 6) {
    const i = P[k], x = (i % n) / n - .5, y = ((i / n) | 0) / n - .5, nx = P[k + 1], ny = P[k + 2], metal = P[k + 3] === 1, j = i * 4; let r, q, b;
    // where this dot's reflection points. A flat face still gets a band of light that slides over it
    const u = (nx * .75 + ny * 1.05) * .3 + (x * .85 + y * .6) * .62 + lx * .55 + ly * .45;
    if (metal) {
      let t = u - Math.floor(u); t = t * 256 | 0; r = L[t * 3]; q = L[t * 3 + 1]; b = L[t * 3 + 2];
      if (gold && TAG_KNOBS.rainbow) { const h = (u * 2.2 + x) * 6.283, w = TAG_KNOBS.rainbow * 34; r += Math.cos(h) * w; q += Math.cos(h - 2.1) * w; b += Math.cos(h - 4.2) * w * 1.3; }
    } else {
      const f = u - Math.floor(u), band = Math.max(0, 1 - Math.abs(f - .5) * 7), edge = Math.max(0, 1 - Math.abs(f - .5) * 26), s = (band * band * 62 + edge * 92) * S, lo = .94 + (-y) * .22 + (nx + ny) * .12;
      r = er * lo + s; q = eg * lo + s; b = eb * lo + s;
      if (gold && TAG_KNOBS.rainbow) { const h = (x * 1.6 - y * 1.1 + lx * 1.3 + ly) * 6.283, w = TAG_KNOBS.rainbow * 40; r += Math.cos(h) * w; q += Math.cos(h - 2.1) * w; b += Math.cos(h - 4.2) * w; }
    }
    // a hard little sparkle where the edge faces the light
    const sp = nx * (-lx - .5) + ny * (-ly - .9); if (sp > .5) { const e = Math.min(1, (sp - .5) * 2.2) * 190 * S; r += e; q += e; b += e; }
    // the face and the name are cut in and filled with ink, so they stay easy to read
    const v = P[k + 5]; if (v) { r += (27 - r) * v; q += (19 - q) * v; b += (56 - b) * v; }
    o[j] = r; o[j + 1] = q; o[j + 2] = b; o[j + 3] = P[k + 4] * 255;
  }
  g.putImageData(img, 0, 0);
}
