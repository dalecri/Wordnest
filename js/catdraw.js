/* ============================================================
   DRAWING: turns the typed blocks in cats.js into a picture
   Every letter is placed in its own box on a grid, so the lines meet on every phone and computer,
   whatever fonts it has. The font itself is inside the app.
   ============================================================ */
const rowsOf = s => s.replace(/^\n/, "").split("\n");
const LINES = "/\\|()[]{}_-=~.,'`\"<>^v";
/* reads one block: which letters are inside, and on which side of each line the fur lies */
function readPart(name) {
  const kept = readPart.kept[name]; if (kept) return kept;
  // "~tail" is the same block the other way round
  if (name[0] === "~") { const o = readPart(name.slice(1)); return readPart.kept[name] = { w: o.w, h: o.h, cells: o.cells.map(k => ({ ...k, x: o.w - 1 - k.x, c: MIRROR[k.c] || k.c, f: FLIP[k.f] || k.f })) }; }
  const src = PARTS[name] ? { art: PARTS[name][0], zones: PARTS[name][1] } : THINGS[name], art = rowsOf(src.art), zones = src.zones ? rowsOf(src.zones) : [], h = art.length, w = Math.max(...art.map(r => r.length)), at = (x, y) => (art[y] && art[y][x]) || " ";
  // pour water in from outside: whatever stays dry is inside
  const wet = new Uint8Array((w + 2) * (h + 2)), I = (x, y) => (y + 1) * (w + 2) + x + 1, todo = [[-1, -1]];
  while (todo.length) { const [x, y] = todo.pop(); if (x < -1 || y < -1 || x > w || y > h || wet[I(x, y)] || at(x, y) !== " ") continue; wet[I(x, y)] = 1; todo.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  const dry = (x, y) => x >= 0 && y >= 0 && x < w && y < h && ("#%".includes(at(x, y)) || at(x, y) === " " && !wet[I(x, y)]);
  const mark = (x, y) => at(x, y) !== " " && !LINES.includes(at(x, y)) && (dry(x - 1, y) || dry(x + 1, y) || dry(x - 2, y) || dry(x + 2, y) || dry(x, y - 1) || dry(x, y + 1));
  const fur = (x, y) => dry(x, y) || mark(x, y), cells = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let c = at(x, y), f = ""; const z = (zones[y] && zones[y][x]) || ".";
    if (c === " " && wet[I(x, y)]) continue;
    if (c === " " || c === "#") { f = "all"; c = " "; }
    else if (c === "%") { f = "all"; c = "_"; }
    else {
      const L = fur(x - 1, y), R = fur(x + 1, y), U = fur(x, y - 1), D = fur(x, y + 1);
      if (c === "/") f = (R || D) && (L || U) ? "all" : R || D ? "se" : L || U ? "nw" : "";
      else if (c === "\\") f = (R || U) && (L || D) ? "all" : R || U ? "ne" : L || D ? "sw" : "";
      else if ("|()[]{}<>".includes(c)) f = L && R ? "all" : L ? "w" : R ? "e" : U && D ? "all" : "";
      else if ("-=~".includes(c)) f = U && D ? "all" : U ? "n" : D ? "s" : L && R ? "all" : "";
      else if (c === "_") f = U ? "all" : "";
      else if (c === "." || c === ",") f = (L && R && U) ? "all" : U ? "n8" : "";
      else if (mark(x, y)) f = "all";
      else f = L && R || U && D ? "all" : "";
    }
    cells.push({ x, y, c, f, z: z === " " ? "." : z });
  }
  return readPart.kept[name] = { w, h, cells };
}
readPart.kept = {};

const MIRROR = { "/": "\\", "\\": "/", "(": ")", ")": "(", "[": "]", "]": "[", "<": ">", ">": "<", "{": "}", "}": "{" }, FLIP = { se: "sw", sw: "se", ne: "nw", nw: "ne", e: "w", w: "e" };
/* lays the blocks on one grid. opts.back turns the cat round: you see it from behind */
function buildCat(cat, { back = false, word = "miaou", coat, words = null } = {}) {
  const grid = new Map(), K = (x, y) => x + "," + y;
  let list = cat.body.map(([n, x, y, c]) => [n, x, y, c]), W = 0;
  if (back) {
    // same pose seen from the other side: everything swaps left and right, and heads show no face
    const w = Math.max(...list.map(([n, x]) => x + readPart(n).w)); W = w;
    const furless = list.filter(([n]) => !PARTS[n.replace("~", "")]), cats = list.filter(([n]) => PARTS[n.replace("~", "")]);
    list = furless.filter(([n]) => !/^(cap|tuque|bow|specs|scarf)$/.test(n)).concat(cats);
    list.push(...furless.filter(([n]) => /^(cap|tuque|scarf|cone)$/.test(n)));
    const sit = cats.find(([n]) => /^(sit|wave|loaf|kit)$/.test(n)); if (sit && !/kit/.test(sit[0])) { list = list.filter(([n]) => !/^~?(tail|comma|ask|spring|paw|reach)$/.test(n)); list.push(["backtail", sit[1] + (sit[0] === "loaf" ? 8 : 6), sit[2] + (sit[0] === "loaf" ? 0 : 0), sit[3]]); }
  }
  for (let [n, px, py, own] of list) {
    const nm = n.replace("~", ""), isCat = !!PARTS[nm], thing = THINGS[nm], C = COATS[own || coat || cat.coat], face = back && /^(front|asleep|flat|little)$/.test(n), part = readPart(n);
    for (const k of part.cells) {
      const x = back ? W - 1 - (px + k.x) : px + k.x, y = py + k.y; let c = k.c, f = k.f;
      if (face && "EMZ".includes(c)) c = " "; if (back && n !== "backtail") { c = MIRROR[c] || c; f = FLIP[f] || f; }
      if (back && !isCat && /[a-zà-ü0-9!]/i.test(c)) c = " ";
      const zone = back && k.z === "m" ? "." : k.z, colour = isCat ? furColour(C, zone, k.x, k.y, n) : thing.paint[k.z] || thing.paint["."];
      let g = grid.get(K(x, y)); if (!g) grid.set(K(x, y), g = { x, y, fills: [], c: " " });
      if (!colour) f = ""; if (f === "all") g.fills = []; if (f) g.fills.push([f, colour, zone + n]);
      if (c === " ") { if (f === "all") { g.c = isCat ? letterFor(C, zone, x, y, n, k) : " "; g.ink = C.patches && colour !== C.base ? (lightness(colour) < .1 ? "#b9a9ec" : "#7a3508") : n === "curl" ? C.words || C.mark : C.mark; g.small = g.c !== " "; g.role = ""; g.cat = isCat; g.part = nm; } }
      else { g.c = c; g.small = false; if (f === "all") g.cat = isCat; g.role = isCat && "EMZ".includes(c) ? c : ""; g.ink = !isCat ? thing.ink || (thing.light && f === "all" && !/[_|\-]/.test(c) ? "#fffaf0" : CAT_KNOBS.ink) : g.role && C.eye ? C.eye : f === "all" && C.line ? C.line : CAT_KNOBS.ink; }
    }
  }
  const cells = [...grid.values()], x0 = Math.min(...cells.map(c => c.x)), x1 = Math.max(...cells.map(c => c.x)), y0 = Math.min(...cells.map(c => c.y)), y1 = Math.max(...cells.map(c => c.y));
  // the fur is typed from the word, left to right, line by line
  const text = [...(word.toLowerCase().replace(/’/g, "'").replace(/[^\p{L}' -]/gu, "").trim().replace(/\s+/g, "-") || "miaou")]; let last = null, i = 0;
  cells.sort((a, b) => a.y - b.y || a.x - b.x);
  // the sleeper wears whole words, each in its own place, so they can be read and tapped
  const spots = [], big = words ? cells.filter(c => c.small && c.part === "curl") : [];
  if (words) {
    const lines = {}; big.forEach(c => { c.small = false; c.c = " "; (lines[c.y] = lines[c.y] || []).push(c); }); let w = 0;
    for (const y in lines) { const row = lines[y]; let at = y % 2 ? 1 : 2, tries = 0; while (w < words.length && at < row.length && tries < 6) { const t = [...words[w].fr.toLowerCase()]; if (at + t.length > row.length || t.length > 17) { if (t.length > 17) { w++; continue; } tries++; const j = words.findIndex((q, k) => k > w && [...q.fr].length + at <= row.length && k < w + 40); if (j < 0) break; [words[w], words[j]] = [words[j], words[w]]; continue; } t.forEach((l, k) => { row[at + k].c = l; }); spots.push({ id: words[w].id, x: row[at].x - x0, y: row[at].y - y0, w: t.length, cells: row.slice(at, at + t.length) }); at += t.length + 2; w++; } }
  }
  cells.forEach(c => { if (!c.small) return; if (!last || last.y !== c.y || c.x - last.x > 1) i = 0; c.c = text[i++ % (text.length + 1)] || "-"; last = c; });
  return { cells, x: x0, y: y0, w: x1 - x0 + 1, spots, h: y1 - y0 + 1 };
}
function furColour(C, z, x, y, n) {
  if (C.patches && z !== "m" && z !== "p") { const big = Math.sin(x * .55 + n.length) + Math.sin(y * 1.1 + x * .2 + n.length * 2); if (big > .75) return C.patches[0]; if (big < -.95) return C.patches[1]; }
  if (n === "wrap" && !C.patches) return shade(C.base, .9); // the tail lies in front, so it is a touch darker
  return C[z] || C.base;
}
function shade(hex, k) { return "#" + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join(""); }
function letterFor(C, z, x, y, n, k) {
  const head = /^(front|asleep|flat|little)$/.test(n); if (head && z !== "m" && k.y === (n === "little" ? 1 : 2)) return C.look === "spots" && k.x % 5 > 2 ? " " : "x"; // the forehead
  if (z === "m" || z === "p" || z === "t" || /^(front|asleep|flat|little)$/.test(n) && k.y > 2 || z === "e") return " ";
  if (n === "curl") return k.y > 0 && k.y < 7 && !(k.x < 19 && k.y > 2) && k.x < 43 - (k.y > 5 ? 2 : 0) ? "x" : " ";
  if (C.look === "stripes") return y % 2 ? "x" : " ";
  if (C.look === "spots") return (x + y * 3) % 5 < 2 ? "x" : " ";
  return y % 2 ? "x" : " ";
}

/* ---------- colours ---------- */
const rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function blend(a, b, t) { const x = rgbOf(a), y = rgbOf(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); }
function lightness(h) { const c = rgbOf(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }

/* ---------- onto the canvas ---------- */
const FACES = { calm: ["o", "w", "-"], blink: ["-", "w", "-"], happy: ["^", "w", "^"], wow: ["O", "o", "O"], grump: ["-", "~", "-"], sad: [";", "n", ";"] };
function paintCat(g, cat, { x = 0, y = 0, cw = 8, mood = "calm", clip = 0 }) {
  const ch = cw * CAT_KNOBS.tall, o = Math.max(.35, cw * .04), F = FACES[mood] || FACES.calm;
  for (const c of cat.cells) for (const [f, colour] of c.fills) {
    const a = x + (c.x - cat.x) * cw, b = y + (c.y - cat.y) * ch, r = a + cw, d = b + ch; g.fillStyle = colour;
    if (f === "all") g.fillRect(a - o, b - o, cw + o * 2, ch + o * 2); else if (f === "w") g.fillRect(a - o, b - o, cw * .5 + o, ch + o * 2); else if (f === "e") g.fillRect(a + cw * .5, b - o, cw * .5 + o, ch + o * 2);
    else if (f === "n") g.fillRect(a - o, b - o, cw + o * 2, ch * .56); else if (f === "n8") g.fillRect(a - o, b - o, cw + o * 2, ch * .74); else if (f === "s") g.fillRect(a - o, b + ch * .56, cw + o * 2, ch * .44 + o);
    else { g.beginPath(); ({ se: [[r, b], [r, d], [a, d]], sw: [[a, b], [r, d], [a, d]], ne: [[a, b], [r, b], [r, d]], nw: [[a, b], [r, b], [a, d]] })[f].forEach(([p, q], i) => i ? g.lineTo(p, q) : g.moveTo(p, q)); g.closePath(); g.fill(); }
  }
  // soften the corners where one colour of fur meets another
  const top = new Map(); for (const c of cat.cells) { const f = c.fills[c.fills.length - 1]; if (c.cat && f && f[0] === "all") top.set(c.x + "," + c.y, f[1]); }
  for (const c of cat.cells) { const me = top.get(c.x + "," + c.y); if (!me) continue; const n = (dx, dy) => top.get((c.x + dx) + "," + (c.y + dy)), a = x + (c.x - cat.x) * cw, b = y + (c.y - cat.y) * ch, r = a + cw, d = b + ch;
    for (const [dx, dy, px, py] of [[-1, -1, a, b], [1, -1, r, b], [-1, 1, a, d], [1, 1, r, d]]) { const u = n(dx, 0), v = n(0, dy); if (!u || u !== v || u === me) continue; g.fillStyle = u; g.beginPath(); g.moveTo(px - dx * -o, py - dy * -o); g.lineTo(px - dx * cw, py); g.lineTo(px, py - dy * ch); g.closePath(); g.fill(); } }
  const big = "700 " + cw / .6 + "px " + CAT_KNOBS.font; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.font = big;
  for (const c of cat.cells) { if (c.c === " ") continue; const t = c.role === "E" ? F[0] : c.role === "M" ? F[1] : c.role === "Z" ? F[2] : c.c; g.fillStyle = c.ink;
    const bigger = c.role === "E" && /[oO^]/.test(t) ? 1.5 : c.role ? 1.15 : 1; if (bigger > 1) g.font = "700 " + cw / .6 * bigger + "px " + CAT_KNOBS.font;
    g.fillText(t, x + (c.x - cat.x + .5) * cw, y + (c.y - cat.y + .74) * ch + (bigger > 1.2 ? cw * .18 : 0)); if (bigger > 1) g.font = big; }
}

/* ---------- ready-made pictures ---------- */
const HEADS = /^(front|asleep|flat|little|cap|tuque|bow|specs)$/;
/* just the head, for small places */
const headOf = id => { const c = CATS[id] || CATS.mine, b = c.body.filter(([n]) => HEADS.test(n)); return { ...c, body: id === "people" || id === "conjugations" ? b.slice(0, 1) : b }; };
/* fits a cat in a box, standing on the floor of it */
function fitCat(g, cat, w, h, { mood, least = 0, floor = 1 } = {}) {
  const cw = Math.min(w / Math.max(cat.w, least), h / (cat.h * CAT_KNOBS.tall));
  paintCat(g, cat, { x: (w - cat.w * cw) / 2, y: (h - cat.h * cw * CAT_KNOBS.tall) * floor, cw, mood });
  return cw;
}
/* the cat on a playing card: as big as fits, standing on the strip with the word. When there is less room it leans in from behind the strip, like a king on a card */
const faceEnd = c => Math.max(...c.body.filter(([n]) => HEADS.test(n)).map(([n, , y]) => y + readPart(n).h));
function courtCat(g, spec, cat, w, h, mood) {
  const T = CAT_KNOBS.tall, rows = Math.max(Math.min(cat.h, faceEnd(spec) - cat.y + 1), cat.h - 3), clear = Math.min(38, w * .13), cw = Math.min((w - clear - 14) / Math.max(cat.w, 21), (h - 10) / (rows * T)), H = cat.h * cw * T;
  paintCat(g, cat, { x: clear + (w - clear - cat.w * cw) / 2, y: Math.max(8, h - H - 3), cw, mood });   // clear = room for the corner
}
/* a cat still in its box. out = 0 (only the ears) to 1 (about to jump out). The box says how many words are left */
function paintBox(g, id, w, h, out, left, mood) {
  const cw = Math.min(w / 28, h / (12.6 * CAT_KNOBS.tall)), ch = cw * CAT_KNOBS.tall, box = buildCat({ coat: "ginger", body: [["box", 0, 0]] }), top = h - box.h * ch, cats = CATS[id].body.filter(([n]) => HEADS.test(n));
  const head = buildCat({ ...CATS[id], body: cats }, { word: CATS[id].name }), hats = cats.some(([n]) => n === "tuque") ? 3 : cats.some(([n]) => n === "cap" || n === "bow") ? 1 : 0, tiny = cats[0][0] === "little", seen = (tiny ? 1.6 : 2.2) + hats + out * (tiny ? 1.9 : 3.3);
  g.save(); g.beginPath(); g.rect(0, 0, w, top + ch * .8); g.clip(); paintCat(g, head, { x: (w - head.w * cw) / 2, y: top + ch * .8 - seen * ch, cw, mood }); g.restore();
  paintCat(g, box, { x: (w - box.w * cw) / 2, y: top, cw });
  g.fillStyle = CAT_KNOBS.ink; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.font = "700 " + cw * 2.5 + "px " + CAT_KNOBS.font; g.fillText(left + " to go", w / 2, top + ch * 3.75);
}
/* the big cat asleep on today's cards. cards = one colour per card. Returns where each word is, so it can be tapped */
function paintSleeper(g, w, h, { host, words, cards, mood = "calm", lit = null, dots = "" }) {
  const cat = buildCat(SLEEPER, { coat: host.coat, words: words.map(x => ({ ...x })) }), n = cards.length, thick = Math.max(5, Math.min(11, h * .024)), gap = Math.max(1.5, thick * .24), deck = Math.min(n * (thick + gap), h * .3), step = n ? deck / n : 0;
  const cw = Math.min((w - 20) / 47, (h - deck - 8) / (13.6 * CAT_KNOBS.tall)), W = cat.w * cw, H = cat.h * cw * CAT_KNOBS.tall, x = (w - W) / 2, y = Math.max(cw * 4.6, (h - deck - H) * .7), low = y + H - cw * .5;
  cards.forEach((c, i) => { const j = Math.sin(i * 7.3 + 1) * cw * .7; const a = x - cw * .6 + j, b = low + i * step, l = W + cw * 1.2, t = Math.max(3, step - gap * .6); g.fillStyle = "#fffdf7"; g.beginPath(); g.roundRect(a, b, l, t, Math.min(3, t * .4)); g.fill(); g.fillStyle = c; g.fillRect(a + 3, b + t * .34, l - 6, t * .44); });
  if (lit) cat.spots.forEach(s => { if (lit.includes(s.id)) s.cells.forEach(c => { c.fills.push(["all", "#ffe27a", "lit"]); c.ink = CAT_KNOBS.ink; }); });
  paintCat(g, cat, { x, y, cw, mood });
  g.fillStyle = getComputedStyle(document.body).color; g.textAlign = "left"; g.font = "700 " + cw / .6 * 1.1 + "px " + CAT_KNOBS.font; g.fillText(host.name, x, y + cw * 1.3);
  (dots ? [dots] : ["z", "z", "Z"]).forEach((z, i) => { g.font = "700 " + cw / .6 * (1 + i * .22) + "px " + CAT_KNOBS.font; g.fillText(z, x + cw * (dots ? 9 : 8 + i * 2.1), y - cw * (dots ? .6 : .2 + i * 1.05)); });
  return cat.spots.map(s => ({ id: s.id, x: x + s.x * cw, y: y + s.y * cw * CAT_KNOBS.tall, w: s.w * cw, h: cw * CAT_KNOBS.tall }));
}
