/* ============================================================
   THE NEST
   Woven from ribbons. Every word you know is written on one of them,
   so the nest only grows when your French does. Today's words are the
   eggs lying in it.
   ============================================================ */

/* ---------- KNOBS ---------- */
const NEST_KNOBS = {
  straw: ["#dcbd80", "#cfa765", "#e6cd98", "#b98a4a", "#c99c58", "#a87a40", "#ead8ae"], // ribbon colours
  ink: "#2c1a0c",       // lettering on the ribbons
  bare: 190,            // plain ribbons that are there from day one
  fullAt: 420,          // number of known words at which the nest is full size
  ribbon: 15,           // ribbon width
  pixel: true,          // false = the smooth woven nest
  across: 210           // squares across the pixel nest
};

class Nest {
  constructor(canvas) { this.cv = canvas; this.words = []; this.eggs = []; this.fresh = []; }

  /* words: [{id, fr, strong}], eggs: [{deck, id}], fresh: ids woven in with an animation */
  set(words, eggs, fresh = []) {
    this.words = words; this.eggs = eggs; this.fresh = fresh; this.paint();
  }

  // one ribbon's path. s = 0..1 seed values, layer: "back" (far rim), "in" (inside wall) or "front"
  path(R, layer, len) {
    const { cx, cy, rx, ry, deep, grow } = this.g, L = len / rx;                    // length as an angle
    let a, dir, lift, r0, r1;
    if (R.fix) { const [a, lv] = R.fix, q = 1.01 - .3 * lv * lv; return this.curve(i => { const t = a + (.5 - i) * L / q; return [cx + Math.cos(t) * rx * q, cy + Math.sin(t) * ry * q + lv * deep]; }); }
    const drift = (R() - .5) * .16, poke = R() < .16 ? .07 + R() * .1 : 0;
    if (layer === "front") {
      const lv = Math.pow(R(), .8), sag = lv * deep, sh = 1 - .3 * lv * lv;
      a = Math.PI * (.06 + .88 * R()); a = Math.max(L * .5, Math.min(Math.PI - L * .5, a));
      return this.curve(i => { const t = a + (.5 - i) * L, q = sh * (1 + drift * (i - .5)) + poke * Math.max(0, i - .7) * 2; return [cx + Math.cos(t) * rx * q, cy + Math.sin(t) * ry * q + sag + (i - .5) * drift * 60 * this.k]; });
    }
    if (layer === "in") {
      const lv = R(), sh = .93 - .33 * lv; a = Math.PI * (1.04 + .92 * R());
      return this.curve(i => { const t = a + (i - .5) * L, q = sh * (1 + drift * .5 * (i - .5)); return [cx + Math.cos(t) * rx * q, cy + Math.sin(t) * ry * q + lv * deep * .42]; });
    }
    const up = R() * grow; a = Math.PI * (1 + R());
    return this.curve(i => { const t = a + (i - .5) * L, q = 1 - .06 + .1 * up * R.keep + drift * (i - .5) + poke * Math.max(0, i - .7) * 2.4; return [cx + Math.cos(t) * rx * q, cy + Math.sin(t) * ry * q - up * 16 * this.k]; });
  }
  curve(f) { const p = []; for (let i = 0; i <= 12; i++) p.push(f(i / 12)); return p; }

  ribbon(g, p, colour, width, text, dark, upto = 1) {
    if (NEST_KNOBS.pixel) return this.pixelRibbon(null, p, colour, width, text, dark);
    const n = Math.max(2, Math.ceil(p.length * upto)), trace = () => { g.beginPath(); for (let i = 0; i < n; i++) i ? g.lineTo(p[i][0], p[i][1]) : g.moveTo(p[i][0], p[i][1]); };
    const body = dark ? blend(colour, "#2a1708", dark) : colour; g.lineCap = "butt"; g.lineJoin = "round";
    trace(); g.strokeStyle = "rgba(38,20,8,.55)"; g.lineWidth = width + 2.2 * this.k; g.stroke();
    trace(); g.strokeStyle = body; g.lineWidth = width; g.stroke();
    g.save(); g.translate(0, -width * .33); trace(); g.strokeStyle = "rgba(255,246,220,.28)"; g.lineWidth = width * .16; g.stroke(); g.restore();
    if (text && upto > .98) this.letter(g, p, text, width);
  }
  letter(g, p, text, width) {
    // walk along the ribbon and set one letter at a time
    const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    g.font = "700 " + width * .8 + "px 'Averia Serif Libre', Georgia, serif"; g.fillStyle = NEST_KNOBS.ink; g.textAlign = "center"; g.textBaseline = "middle";
    let at = (d[d.length - 1] - g.measureText(text).width) / 2, j = 1;
    for (const ch of text) { const w = g.measureText(ch).width, c = at + w / 2; while (j < d.length - 1 && d[j] < c) j++; const f = (c - d[j - 1]) / (d[j] - d[j - 1] || 1), x = p[j - 1][0] + (p[j][0] - p[j - 1][0]) * f, y = p[j - 1][1] + (p[j][1] - p[j - 1][1]) * f; g.save(); g.translate(x, y); g.rotate(Math.atan2(p[j][1] - p[j - 1][1], p[j][0] - p[j - 1][0])); g.fillText(ch, 0, width * .04); g.restore(); at += w; }
  }
  measure(text, width) { if (NEST_KNOBS.pixel) return wordWidth(9, text) + 11; const g = this.cv.getContext("2d"); g.font = "700 " + width * .8 + "px 'Averia Serif Libre', Georgia, serif"; return g.measureText(text).width + width * 1.3; }

  layout() {
    const dpr = Math.min(2.5, devicePixelRatio || 1), w = this.cv.clientWidth, h = this.cv.clientHeight; this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr);
    let W = this.cv.width, H = this.cv.height - 26 * dpr; this.z = 1;
    if (NEST_KNOBS.pixel) { this.z = Math.max(1, Math.round(Math.min(W, H * 1.36) / NEST_KNOBS.across)); W = Math.ceil(W / this.z); H = H / this.z; this.sheet = newSheet(W, Math.ceil(this.cv.height / this.z)); }
    const u = Math.min(W, H * 1.36), grow = Math.min(1, .3 + .7 * Math.sqrt(this.words.length / NEST_KNOBS.fullAt)); this.k = u / 420;
    this.g = { cx: W / 2, cy: H * .43 - grow * u * .015, rx: u * (.395 + .055 * grow), ry: u * (.165 + .012 * grow), deep: u * (.14 + .11 * grow), grow }; this.dpr = dpr;
    return this.g;
  }

  paint() {
    if (!this.cv.clientWidth) return; const G = this.layout(), g = this.cv.getContext("2d"), { cx, cy, rx, ry, deep } = G, k = this.k, day = today(); this.hit = [];
    const px = NEST_KNOBS.pixel, layers = { back: [], in: [], front: [] };
    // plain ribbons
    for (let i = 0; i < NEST_KNOBS.bare; i++) { const R = rng(i * 7919 + 5); R.keep = R(); const l = i % 10 < 6 ? "front" : i % 10 < 8 ? "in" : "back"; layers[l].push({ R, len: (60 + R() * 90) * k, w: px ? 3 + Math.floor(R() * 4) : (4 + R() * 7) * k, col: NEST_KNOBS.straw[Math.floor(R() * 7)], z: R() - 1.2 }); }
    // one ribbon per word; which ones lie on top changes from day to day
    const w = px ? 11 : NEST_KNOBS.ribbon * k * (this.cv.clientWidth < 420 ? 1 : .86);
    for (const x of this.words) { const R = rng(seedOf(x.id)); R.keep = R(); const l = R() < .8 ? "front" : "back", z = rng(seedOf(x.id) + day)(); layers[l].push({ R, word: x, len: this.measure(x.fr, w), w, col: NEST_KNOBS.straw[Math.floor(R() * 7)], z: this.fresh.includes(x.id) ? 2 + z : z }); }
    g.clearRect(0, 0, this.cv.width, this.cv.height);
    // ground shadow
    if (px) setShadow(this.sheet, cx, cy + ry + deep * .82, rx * 1.02, rx * .17, 0x55140a10); else {
    g.save(); g.translate(cx, cy + ry + deep * .82); g.scale(1, .2); const sh = g.createRadialGradient(0, 0, rx * .3, 0, 0, rx * 1.08); sh.addColorStop(0, "rgba(0,0,0,.5)"); sh.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, rx * 1.1, 0, 7); g.fill(); g.restore(); }
    // the top ribbons are picked so they don't cover each other: those are the words you can read today
    // in pixels the readable ones are laid in rows, so more of them fit
    const rows = list => { const words = list.filter(s => s.word).sort((a, b) => b.z - a.z), lvs = [], sag = v => ry * (1.01 - .3 * v * v) + v * deep; for (let v = .02, y = -99; v <= 1.02; v += .01) if (sag(v) - y >= 12.6) { lvs.push(v); y = sag(v); }
      for (let r = 0; r < lvs.length; r++) { const lv = lvs[r], q = 1.01 - .3 * lv * lv, R = rng(day * 31 + r); let a = Math.PI * (.86 - R() * .1); for (let tries = 0; tries < words.length;) { const s = words[tries], L = s.len / rx / q; if (a - L < Math.PI * .14) { tries++; if (tries > 40) break; continue; } words.splice(tries, 1); s.R.fix = [a - L / 2, lv]; s.p = this.path(s.R, "front", s.len); s.z = (this.fresh.includes(s.word.id) ? 2 : 0) + 5 + r * .01; a -= L + (R() < .3 ? 5 + R() * 9 : 1) / rx; } } return list.sort((a, b) => a.z - b.z); };
    const order = list => { list.forEach(s => s.p = this.path(s.R, s.layer, s.len)); if (px && list === layers.front) return rows(list); list.sort((a, b) => a.z - b.z); const top = [];
      for (let i = list.length - 1; i >= 0; i--) { const s = list[i]; if (!s.word || s.layer === "in" || px && (Math.abs(s.p[12][1] - s.p[0][1]) > Math.abs(s.p[12][0] - s.p[0][0]) * .5 || Math.abs(s.p[12][0] - s.p[0][0]) < s.len - 7)) continue; const pts = [1, 4, 8, 11].map(q => s.p[q]), m = s.p[6]; s.near = list.length - i; if (top.length < 60 && top.every(o => Math.abs(o.m[1] - m[1]) > 90 * this.k || Math.abs(o.m[0] - m[0]) > 160 * this.k || o.pts.every(a => pts.every(b => Math.abs(a[1] - b[1]) > s.w * (px ? 1.12 : .92) || Math.abs(a[0] - b[0]) > s.len * .17)))) { top.push({ pts, m }); s.z += 5; } }
      return list.sort((a, b) => a.z - b.z); };
    const lay = (list, dark) => order(list).forEach(s => { const p = s.p; if (s.word && this.fresh.includes(s.word.id)) { this.late.push({ ...s, p }); return; } this.ribbon(g, p, s.col, s.w, s.word && (px ? s.z > 4 : s.z > 4 || s.near < 260) && s.word.fr, dark); /* words buried deep are ribbons only */ if (s.word && s.layer !== "in") this.hit.push({ p, w: s.w, id: s.word.id }); });
    this.late = []; for (const l in layers) layers[l].forEach(s => s.layer = l);
    lay(layers.back, .06);
    // the hollow
    if (px) { this.oval(cx, cy + deep * .05, rx * .94, ry * .96, "#3a2210"); this.keepIn = (x, y) => ((x - cx) / (rx * .95)) ** 2 + ((y - cy - deep * .05) / (ry * .98)) ** 2 < 1; lay(layers.in, .5); this.keepIn = null; this.oval(cx, cy + ry * .42, rx * .72, ry * .6, "#2a170c", true); } else {
    g.fillStyle = "#3a2210"; g.beginPath(); g.ellipse(cx, cy + deep * .05, rx * .94, ry * .96, 0, 0, 7); g.fill();
    g.save(); g.beginPath(); g.ellipse(cx, cy + deep * .05, rx * .95, ry * .98, 0, 0, 7); g.clip(); lay(layers.in, .42);
    const dim = g.createRadialGradient(cx, cy + ry * .5, 0, cx, cy + ry * .5, rx * .8); dim.addColorStop(0, "rgba(24,12,4,.72)"); dim.addColorStop(1, "rgba(24,12,4,0)"); g.fillStyle = dim; g.fillRect(cx - rx, cy - ry * 2, rx * 2, ry * 4); g.restore(); }
    // eggs
    const n = Math.min(7, this.eggs.length), spots = { 0: [], 1: [[0, .1, .12]], 2: [[-.2, .06, -.3], [.2, .12, .25]], 3: [[-.3, .02, -.4], [.29, .03, .42], [0, .2, .06]], 4: [[-.38, 0, -.5], [.02, -.12, .1], [.4, .02, .5], [.04, .24, -.12]], 5: [[-.24, -.16, -.2], [.22, -.17, .25], [-.44, .12, -.55], [.45, .14, .5], [0, .26, .08]] }, many = [[-.3, -.2, -.25], [.02, -.27, .08], [.33, -.19, .3], [-.5, .06, -.6], [.52, .08, .58], [-.2, .26, -.14], [.2, .28, .2]];
    (spots[n] || many.slice(0, n)).forEach(([x, y, a], i) => {
      const e = this.eggs[i], size = rx * (n > 5 ? .52 : .58), N = px ? Math.round(size) : 44, z = px ? 1 : Math.max(1, Math.round(size / N)), im = eggThumb(e.deck, i % 3, N, -Math.round(a * 8) / 8, false), X = Math.round(cx + x * rx * 1.02 - im.width * z / 2), Y = Math.round(cy + y * ry * 1.5 - size * .08 - im.height * z / 2);
      if (px) { setShadow(this.sheet, cx + x * rx * 1.02 + size * .05, cy + y * ry * 1.5 + size * .24, size * .42, size * .2, packed("#1d0f08")); return this.sheet.add(im, X, Y); }
      g.save(); g.translate(X + im.width * z / 2 + size * .05, Y + im.height * z / 2 + size * .3); g.scale(1, .5); g.fillStyle = "rgba(16,7,2,.45)"; g.beginPath(); g.arc(0, 0, size * .42, 0, 7); g.fill(); g.restore();
      g.imageSmoothingEnabled = false; g.drawImage(im, X, Y, im.width * z, im.height * z); g.imageSmoothingEnabled = true; });
    if (px) this.bowl("#5a3818"); else {
    g.fillStyle = "#6b4520"; g.beginPath(); g.moveTo(cx - rx * .97, cy); g.ellipse(cx, cy, rx * .97, ry * 1.0, 0, Math.PI, 0, true); g.lineTo(cx + rx * .97, cy); g.bezierCurveTo(cx + rx * .95, cy + deep * .8 + ry * .5, cx + rx * .6, cy + deep * .9 + ry * .8, cx, cy + deep * .93 + ry * .8); g.bezierCurveTo(cx - rx * .6, cy + deep * .9 + ry * .8, cx - rx * .95, cy + deep * .8 + ry * .5, cx - rx * .97, cy); g.fill("evenodd"); }
    lay(layers.front, 0);
    if (px) this.sheetOut(g);
    if (this.late.length) this.weave();
  }

  /* ---------- the same nest, square by square ---------- */
  sheetOut(g) { g.imageSmoothingEnabled = false; g.drawImage(this.sheet.show(), 0, 0, this.sheet.w * this.z, this.sheet.h * this.z); }
  oval(cx, cy, rx, ry, colour, chequer) { const { w, d } = this.sheet, c = packed(colour); for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const e = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2; if (e < 1 && (!chequer || e < .5 || (x + y) & 1)) d[y * w + x] = c; } }
  bowl(colour) {
    const { cx, cy, rx, ry, deep } = this.g, { w, h, d } = this.sheet, c = packed(colour);
    for (let x = Math.ceil(cx - rx * .95); x <= cx + rx * .95; x++) { const q = Math.min(1, Math.abs(x - cx) / (rx * .97)), top = cy + ry * Math.sqrt(1 - q * q), end = cy + (deep * .93 + ry * .8) * Math.sqrt(1 - q ** 2.6); for (let y = Math.round(top); y <= end && y < h; y++) d[y * w + x] = c; }
  }
  // one ribbon: walk along it and set a column of squares at each step
  pixelRibbon(s, p, colour, width, text, dark, lift = 0) {
    const { w, h, d } = this.sheet, body = dark ? blend(colour, "#2a1708", dark) : colour, line = packed(blend(body, "#1a0a1e", .72)), tones = [blend(body, "#fff6dc", .5), body, blend(body, "#5a2a3a", .26)].map(packed), W = Math.round(width), top = -(W >> 1), put = (x, y, c) => { if (x >= 0 && y >= 0 && x < w && y < h && (!this.keepIn || this.keepIn(x, y))) d[y * w + x] = c; };
    const n = p.length, a = p[0], b = p[n - 1], flat = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]), u = flat ? 0 : 1, v = 1 - u, pts = a[u] <= b[u] ? p : [...p].reverse(), from = Math.round(pts[0][u]), to = Math.round(pts[n - 1][u]);
    const at = q => { let i = 1; while (i < n - 1 && pts[i][u] < q) i++; const f = Math.max(0, Math.min(1, (q - pts[i - 1][u]) / (pts[i][u] - pts[i - 1][u] || 1))); return Math.round(pts[i - 1][v] + (pts[i][v] - pts[i - 1][v]) * f) + (flat ? lift : 0); };
    for (const pass of [0, 1]) for (let q = from; q <= to; q++) { const m = at(q), end = q === from || q === to; for (let j = -1; j <= W; j++) { const edge = j < 0 || j === W || end; if (edge !== !pass) continue; if (end && (j < 0 || j === W)) continue; const c = edge ? line : j === 0 && W > 2 ? tones[0] : j >= W - (W > 7 ? 2 : 1) ? tones[2] : tones[1]; flat ? put(q, m + top + j, c) : put(m + top + j, q + lift, c); } }
    // words only go on ribbons that lie flat enough to read
    const tw = text ? wordWidth(9, text) : 0; if (!text || !flat || to - from < tw + 1 || Math.abs(b[1] - a[1]) > (to - from) * .85) return;
    const ink = packed(NEST_KNOBS.ink); let x = Math.round((from + to) / 2 - wordWidth(9, text) / 2); for (const ch of text) { const g = glyphOf(9, ch), y = at(x + (g[0] >> 1)) + top + (W >= 11 ? 8 : 7); setLetters(9, ch, x, y, (X, Y) => put(X, Y, ink)); x += g[3]; }
  }
  // new words slide into place one after the other
  weave() {
    if (NEST_KNOBS.pixel) return this.weavePixels();
    const base = document.createElement("canvas"); base.width = this.cv.width; base.height = this.cv.height; base.getContext("2d").drawImage(this.cv, 0, 0);
    const g = this.cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now(), list = this.late, me = this.job = {};
    const step = now => { if (me !== this.job) return; const t = still ? 99 : (now - t0) / 1000; g.clearRect(0, 0, base.width, base.height); g.drawImage(base, 0, 0); let busy = false;
      list.forEach((s, i) => { const q = Math.max(0, Math.min(1, (t - .25 - i * .11) / .5)), e = 1 - (1 - q) ** 3; if (q < 1) busy = true; if (!q) return; g.save(); g.translate(0, (e - 1) * 70 * this.k); g.globalAlpha = Math.min(1, q * 2); this.ribbon(g, s.p, blend(s.col, "#fff6dc", .45), s.w * 1.06, s.word.fr, 0); g.restore(); });
      if (busy) requestAnimationFrame(step); else list.forEach(s => this.hit.push({ p: s.p, w: s.w, id: s.word.id })); };
    requestAnimationFrame(step);
  }
  weavePixels() {
    const g = this.cv.getContext("2d"), s = this.sheet, base = s.d.slice(), still = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now(), list = this.late, me = this.job = {};
    const step = now => { if (me !== this.job) return; const t = still ? 99 : (now - t0) / 1000; s.d.set(base); let busy = false;
      list.forEach((r, i) => { const q = Math.max(0, Math.min(1, (t - .25 - i * .11) / .5)), e = 1 - (1 - q) ** 3; if (q < 1) busy = true; if (q) this.pixelRibbon(null, r.p, blend(r.col, "#fff6dc", .45), r.w, r.word.fr, 0, Math.round((e - 1) * 34)); });
      g.clearRect(0, 0, this.cv.width, this.cv.height); this.sheetOut(g); if (busy) requestAnimationFrame(step); else list.forEach(r => this.hit.push({ p: r.p, w: r.w, id: r.word.id })); };
    requestAnimationFrame(step);
  }
  // which word is under the finger?
  at(x, y) { x *= this.dpr / this.z; y *= this.dpr / this.z; for (let i = (this.hit || []).length - 1; i >= 0; i--) { const h = this.hit[i]; for (const q of h.p) if (Math.hypot(q[0] - x, q[1] - y) < h.w * .75) return h.id; } return null; }
}
