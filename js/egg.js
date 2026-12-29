/* ============================================================
   EGGS
   Every collection is the egg of a real bird that lives in Quebec.
   This file draws them as pixel art: every egg is set square by square
   on one grid, from a few flat tones and little hand-drawn stamps. The
   same code draws the small eggs and the big one you study with. The word on
   the big egg is normal lettering, laid on top so it stays easy to read.
   Egg colours follow the "Egg Description" on allaboutbirds.org.
   ============================================================ */

/* ---------- KNOBS ---------- */
const EGG_KNOBS = {
  width: .75,        // how fat an egg is (0.65 slim, 0.85 round)
  turnStiffness: 95, // how fast an egg turns over when you tap it
  big: 104,          // squares from top to bottom in the big egg (fewer = chunkier)
  small: 32,         // the same for the eggs in the lists
  tiny: 22,          // and for the tiny ones
  font: "'Albert Sans', system-ui, sans-serif", // the words on the big egg: normal letters, not pixels
  biggest: 27,       // how large a short word gets, in squares
  shade: "#2b1a52",  // the shadows lean towards this colour
  glow: "#fff6dc"    // and the light towards this one
};

/* The birds. base = shell colour, marks = spots on it, ink = lettering colour,
   point = how pointy (0 round, .25 pointy). */
const BIRDS = {
  robin:     { fr: "Merle d'Amérique",      en: "American robin",       base: "#5fb4bd", base2: "#7cc7c9", ink: "#0a1a1e", point: .13, marks: [] },
  chickadee: { fr: "Mésange à tête noire",  en: "Black-capped chickadee", base: "#f3eee4", base2: "#fbf8f1", ink: "#2b1c16", point: .12, marks: [["dot", ["#9c4f34", "#b56a4b"], 330, .008, .026, .55]] },
  killdeer:  { fr: "Pluvier kildir",        en: "Killdeer",             base: "#d3bd93", base2: "#c5ac80", ink: "#1d1409", point: .24, marks: [["blotch", ["#2a1d14", "#3a291b"], 90, .02, .075, .35], ["dot", ["#2a1d14"], 130, .008, .022, .2], ["blotch", ["#8d7a68"], 26, .03, .06, .3]] },
  crow:      { fr: "Corneille d'Amérique",  en: "American crow",        base: "#8fae9a", base2: "#7f9f86", ink: "#0b100a", point: .15, marks: [["blotch", ["#4c4a33", "#5d5a40"], 100, .02, .07, .7], ["blotch", ["#7d8078"], 40, .02, .06, .5], ["dot", ["#46422c"], 170, .008, .02, .4]] },
  goose:     { fr: "Bernache du Canada",    en: "Canada goose",         base: "#efe6d2", base2: "#f6efe0", ink: "#2a2118", point: .1,  marks: [] },
  swallow:   { fr: "Hirondelle rustique",   en: "Barn swallow",         base: "#f5e9e0", base2: "#fbf3ec", ink: "#2c1a14", point: .17, marks: [["dot", ["#8a4a30", "#a15f3d"], 230, .009, .032, .6], ["dot", ["#9a8fae", "#8f8c92"], 90, .012, .034, .6]] },
  jay:       { fr: "Geai bleu",             en: "Blue jay",             base: "#a9bfb8", base2: "#b8c6b4", ink: "#1b2016", point: .13, marks: [["dot", ["#6b5337", "#7c6343"], 320, .009, .034, .35], ["blotch", ["#8c8a7a"], 24, .02, .05, .4]] },
  catbird:   { fr: "Moqueur chat",          en: "Gray catbird",         base: "#2aa39c", base2: "#38b2aa", ink: "#031516", point: .12, marks: [] },
  oriole:    { fr: "Oriole de Baltimore",   en: "Baltimore oriole",     base: "#dfe5e6", base2: "#e9ecea", ink: "#22191a", point: .16, marks: [["scrawl", ["#33241f", "#4a342b"], 34, .008, .016, .55], ["blotch", ["#8f85a3"], 26, .02, .05, .5], ["dot", ["#3a2a24"], 60, .008, .02, .5]] },
  loon:      { fr: "Plongeon huard",        en: "Common loon",          base: "#6b5836", base2: "#7a6640", ink: "#f4ead2", point: .17, marks: [["blotch", ["#241a10", "#2f2214"], 70, .018, .06, .2], ["dot", ["#1f160d"], 110, .008, .02, .2]] },
  blackbird: { fr: "Carouge à épaulettes",  en: "Red-winged blackbird", base: "#a5cfc9", base2: "#b4d8d0", ink: "#17120f", point: .16, marks: [["scrawl", ["#1f1614", "#33211c"], 46, .008, .017, .8], ["blotch", ["#7f7391"], 20, .02, .05, .8], ["dot", ["#1f1614"], 50, .008, .024, .7]] },
  peregrine: { fr: "Faucon pèlerin",        en: "Peregrine falcon",     base: "#d9a478", base2: "#c98a5c", ink: "#190a06", point: .08, marks: [["blotch", ["#8a3a22", "#a04a2b"], 130, .02, .09, .3], ["dot", ["#6f2b1a"], 260, .006, .02, .1]] },
  murre:     { fr: "Guillemot marmette",    en: "Common murre",         base: "#2b807d", base2: "#378a82", ink: "#f2f6ea", point: .3,  marks: [["scrawl", ["#0f1a1a", "#14211f"], 52, .009, .022, .1], ["blotch", ["#101c1b"], 34, .02, .06, .3]] },
  waxwing:   { fr: "Jaseur d'Amérique",     en: "Cedar waxwing",        base: "#a9bccb", base2: "#b7c7d2", ink: "#171b22", point: .14, marks: [["dot", ["#22242a", "#3b3c42"], 90, .01, .03, .3], ["dot", ["#7d8792"], 60, .012, .03, .3]] },
  osprey:    { fr: "Balbuzard pêcheur",     en: "Osprey",               base: "#eedcc2", base2: "#f3e4cd", ink: "#25100a", point: .12, marks: [["blotch", ["#6f2c1c", "#86391f"], 130, .03, .11, .85], ["dot", ["#7a3320"], 170, .008, .024, .4]] },
  chipping:  { fr: "Bruant familier",       en: "Chipping sparrow",     base: "#93c6d3", base2: "#a5d1da", ink: "#141a1e", point: .14, marks: [["scrawl", ["#241c22"], 14, .006, .012, .9], ["dot", ["#2a1f26", "#5a3a4a"], 80, .008, .026, .92]] },
  canadajay: { fr: "Mésangeai du Canada",   en: "Canada jay",           base: "#dfe4d6", base2: "#d3dac9", ink: "#20200f", point: .13, marks: [["dot", ["#6a6338", "#7e6a3c", "#8a5a34"], 420, .007, .022, .3]] },
  tern:      { fr: "Sterne pierregarin",    en: "Common tern",          base: "#c2b287", base2: "#b3a478", ink: "#1c130b", point: .15, marks: [["blotch", ["#38261a", "#4a3322"], 85, .018, .062, .35], ["blotch", ["#857c70"], 34, .02, .05, .35], ["dot", ["#33231a"], 90, .008, .018, .3]] },
  kestrel:   { fr: "Crécerelle d'Amérique", en: "American kestrel",     base: "#ecd6bb", base2: "#e4c8a8", ink: "#27130f", point: .08, marks: [["dot", ["#a4553c", "#8f4a4f", "#9a7a72"], 620, .006, .024, .15], ["blotch", ["#a65f48"], 40, .02, .06, .3]] },
  razorbill: { fr: "Petit Pingouin",        en: "Razorbill",            base: "#ece7da", base2: "#f2eee4", ink: "#17110d", point: .2,  marks: [["blotch", ["#241813", "#3a251b"], 62, .03, .1, .9], ["dot", ["#2a1c15"], 90, .01, .026, .55]] },
  sandpiper: { fr: "Chevalier grivelé",     en: "Spotted sandpiper",    base: "#e3d3b6", base2: "#dccaa9", ink: "#20130b", point: .23, marks: [["dot", ["#6a3f26", "#7d4e30", "#4f2f1e"], 300, .009, .036, .45]] },
  song:      { fr: "Bruant chanteur",       en: "Song sparrow",         base: "#a6ccc0", base2: "#b4d3c4", ink: "#1f110c", point: .15, marks: [["blotch", ["#7a402a", "#8a4c33"], 110, .016, .055, .6], ["dot", ["#74392a", "#8d7c98"], 240, .008, .024, .4]] },
  thrush:    { fr: "Grive solitaire",       en: "Hermit thrush",        base: "#79b9cf", base2: "#8cc6d6", ink: "#0a161d", point: .14, marks: [["dot", ["#7a5a48"], 26, .008, .018, .6]] },
  grackle:   { fr: "Quiscale bronzé",       en: "Common grackle",       base: "#b7c3c2", base2: "#a3b6ba", ink: "#1a120e", point: .16, marks: [["scrawl", ["#3a271d", "#51382a"], 26, .009, .02, .3], ["blotch", ["#5a4030"], 46, .015, .05, .4], ["blotch", ["#93877f"], 22, .02, .05, .4]] },
  merlin:    { fr: "Faucon émerillon",      en: "Merlin",               base: "#b0623c", base2: "#9c5330", ink: "#fbecd8", point: .08, marks: [["dot", ["#6b2c18", "#7c3620"], 520, .007, .026, .15], ["blotch", ["#74301b"], 50, .02, .07, .3]] },
  throat:    { fr: "Bruant à gorge blanche", en: "White-throated sparrow", base: "#bcd9d6", base2: "#c8dfda", ink: "#22131a", point: .15, marks: [["dot", ["#7b4350", "#8a4a34", "#9c8fae"], 420, .008, .028, .5], ["blotch", ["#84483c"], 26, .02, .05, .7]] },
  cardinal:  { fr: "Cardinal rouge",        en: "Northern cardinal",    base: "#e2e2d2", base2: "#ebe9dc", ink: "#211a14", point: .13, marks: [["dot", ["#8a7a66", "#6f5c49", "#a49a8c"], 380, .009, .034, .45], ["blotch", ["#8c7f70"], 30, .02, .05, .7]] },
  owl:       { fr: "Harfang des neiges",    en: "Snowy owl",            base: "#f3f3ee", base2: "#fbfbf8", ink: "#20242a", point: .05, marks: [] }
};

// which bird each collection gets
const BIRD_OF = {
  mdj: "cardinal", basics: "robin", daily: "chickadee", out: "killdeer", work: "crow", people: "goose", home: "swallow",
  food: "jay", body: "catbird", clothes: "oriole", places: "loon", nature: "blackbird", time: "peregrine", adjectives: "murre",
  adverbs: "waxwing", verbs: "osprey", grammar: "chipping", workwords: "canadajay", numbers: "tern", conjugations: "kestrel",
  "rules-negatives": "razorbill", "rules-prepositions": "sandpiper", "rules-de": "song", "rules-a": "thrush",
  "rules-agreement": "grackle", "rules-verbs": "merlin", "rules-questions": "throat", mine: "owl"
};

/* ---------- small helpers ---------- */
function seedOf(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rgbOf(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function blend(a, b, t) { const x = rgbOf(a), y = rgbOf(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); }
function lightness(h) { const c = rgbOf(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
function birdFor(deck) { return BIRDS[BIRD_OF[deck]] || BIRDS.owl; }

/* the egg's outline: t runs from the blunt end (-90 degrees) to the tip (+90) */
function eggRadius(t, k) { return EGG_KNOBS.width * Math.cos(t) * (1 - k * Math.sin(t)); }

/* ---------- stamps: the spots, drawn by hand. # is a square of colour ---------- */
const stampsOf = art => art.trim().split(/\n\s*\n/).map(a => a.split("\n").map(r => r.trim())).map(rows => ({ rows, size: Math.sqrt(rows.join("").replace(/[^#]/g, "").length) }));
const STAMPS = {
  dot: stampsOf(`
#

##

#
#

##
##

.#.
###

##.
###
.##

.##.
####
.##.

.##.
####
####
.##.`),
  blotch: stampsOf(`
##
##

.##
###

.##.
####
.###

.##..
#####
####.
.##..

..###.
.#####
######
.####.
..#...

.###...
######.
.######
..#####
...##..

..##....
.#####..
########
.#######
.######.
...###..

.###..##.
########.
#########
.########
..#######
..######.
....##...

....##....
.######.#.
.#########
##########
#########.
.########.
...#####..
....#..#..`)
};

/* ---------- the little pixel letters on the nest (see letters.js) ---------- */
const glyphOf = ch => LETTERS[ch] || LETTERS[({ "’": "'", "–": "-", "—": "-", " ": " ", "«": '"', "»": '"' })[ch]] || LETTERS[ch.normalize("NFD")[0]] || LETTERS["?"];
const wordWidth = text => { let w = 0; for (const ch of text) w += glyphOf(ch)[3]; return w - 1; };
function setLetters(text, x, y, dot) {
  for (const ch of text) { const [w, l, top, step, rows] = glyphOf(ch); if (w) rows.split(",").forEach((r, j) => { const b = parseInt(r, 36); for (let i = 0; i < w; i++) if (b >> (w - 1 - i) & 1) dot(x + l + i, y - top + j); }); x += step; }
}

/* ---------- the word on the big egg: normal letters, as large as fits, over as many lines as it takes.
   Sizes are in squares of the egg's grid, so the word grows with the egg ---------- */
const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
const penFont = size => "700 " + size + "px " + EGG_KNOBS.font;
function fitWords(text, bird) {
  const N = EGG_KNOBS.big, half = N / 2, k = bird.point; pen.font = penFont(100); const wide = t => pen.measureText(t).width / 100;
  const room = (y, size) => { let r = 99; for (const q of [y - size * .72, y + size * .12]) r = Math.min(r, eggRadius(Math.asin(Math.max(-1, Math.min(1, -q / half))), k) * half); return r * 2 - 9 - Math.max(0, size - 12) * .35; };
  const tokens = []; for (const w of text.split(/\s+/)) w.split(/(?<=-)/).forEach((q, i) => tokens.push({ t: q, glue: i > 0 }));
  for (let size = EGG_KNOBS.biggest; size >= 9; size -= .5) for (let n = 1; n <= 5; n++) {
    const lead = size * 1.06; if (n * lead > N * .62) break;
    const base = i => (i - (n - 1) / 2) * lead + size * .31 + N * .055, lines = [""]; let i = 0, ok = true;
    for (const { t, glue } of tokens) { const L = lines[i], next = L ? L + (glue ? "" : " ") + t : t; if (wide(next) * size <= room(base(i), size)) lines[i] = next; else if (L && i < n - 1 && wide(t) * size <= room(base(i + 1), size)) { lines.push(t); i++; } else { ok = false; break; } }
    if (ok && lines.length === n) return { size, lines: lines.map((t, i) => ({ t, y: base(i), w: wide(t) * size })) };
  }
  // one very long word: break it the way a French book would
  const w = text.split(/\s+/).sort((a, b) => b.length - a.length)[0], cut = /ment$/.test(w) ? w.length - 4 : Math.ceil(w.length / 2);
  if (w.length < 8) return { size: 9, lines: [{ t: text.slice(0, 16), y: 6, w: 60 }] };
  return fitWords(text.replace(w, w.slice(0, cut) + "- " + w.slice(cut)), bird);
}
/* write it on the canvas, on top of the egg. sides = the words on the front and the back, z = screen dots in one square */
function writeWord(g, bird, sides, x, y, z, o) {
  const N = EGG_KNOBS.big, half = N / 2, turn = Math.cos(o.yaw), side = sides[turn >= 0 ? 0 : 1];
  const write = (g, words) => { g.font = penFont(words.size); g.textAlign = "center"; g.fillStyle = bird.ink; for (const l of words.lines) g.fillText(l.t, 0, l.y); };
  g.save(); g.translate(x, y); g.rotate(-o.roll); g.scale(z, z); g.globalAlpha = o.seen;
  // while the shell is open, each half keeps its own part of the word
  if (o.cut) { g.beginPath(); for (let q = -half; q <= half; q++) g.lineTo(q, crackAt(q, N)); const far = o.cut === 1 ? N : -N; g.lineTo(half, far); g.lineTo(-half, far); g.clip(); }
  if (Math.abs(turn) > .999) { if (side) write(g, side); return g.restore(); }
  // while the egg turns, the word goes round the shell with it: each column of dots looks up the column it came from
  const W = N * z, R = half * .76, pics = sides.map(words => {
    if (!words) return null; if (words.pic && words.pic.W === W) return words.pic; const top = Math.max(0, Math.floor((half + words.lines[0].y - words.size) * z)), bottom = Math.min(W, Math.ceil((half + words.lines.at(-1).y + words.size * .35) * z));
    const c = document.createElement("canvas"); c.width = W; c.height = bottom - top; const w = c.getContext("2d", { willReadFrequently: true }); w.setTransform(z, 0, 0, z, half * z, half * z - top); write(w, words);
    return words.pic = { W, top, bottom, dots: new Uint32Array(w.getImageData(0, 0, W, bottom - top).data.buffer) };   // written once, then reused
  }), on = pics.filter(Boolean); if (!on.length) return g.restore();
  const top = Math.min(...on.map(p => p.top)), high = Math.max(...on.map(p => p.bottom)) - top; if (wrap.w !== W || wrap.h !== high) wrap = newSheet(W, high); wrap.d.fill(0);
  const from = new Int32Array(W), pic = []; for (let X = 0; X < W; X++) { const q = ((X + .5) / z - half) / R; if (Math.abs(q) >= 1) continue; const a = Math.asin(q) - o.yaw, n = Math.cos(a) >= 0 ? 0 : 1; pic[X] = pics[n]; from[X] = Math.floor((R * Math.sin(n ? a + Math.PI : a) + half) * z); }
  for (let Y = 0; Y < high; Y++) { const t = Math.asin(Math.max(-1, Math.min(1, 1 - (Y + top) / z / half))), r = (eggRadius(t, bird.point) * half - 1.5) * z, a = Math.max(0, Math.ceil(W / 2 - r)), b = Math.min(W, W / 2 + r); for (let X = a; X < b; X++) { const p = pic[X], y = Y + top; if (p && y >= p.top && y < p.bottom) wrap.d[Y * W + X] = p.dots[(y - p.top) * W + from[X]]; } }
  g.drawImage(wrap.show(), -half, top / z - half, N, high / z); g.restore();
}
let wrap = { w: 0 };

/* ---------- one face of an egg: which square holds a spot. The spots leave room for the word ---------- */
function eggFace(bird, seed, N, words) {
  const f = new Uint8Array(N * N), R = rng(seed), k = bird.point, half = N / 2, at = (x, y) => y >= 0 && y < N && x >= 0 && x < N ? y * N + x : -1;
  let colour = 0;
  for (const [kind, colours, many, smin, smax, wreath] of bird.marks) {
    const big = N > 60, n = Math.round(many * (kind === "dot" ? big ? .3 : N / 380 : kind === "blotch" ? big ? .5 : .28 : big ? .5 : .22));
    for (let i = 0; i < n; i++) {
      // wreath = how much the marks crowd round the blunt end
      const t = R() < wreath ? -.62 + (R() + R() - 1) * .55 : Math.asin(R() * 1.9 - .95), th = (R() - .5) * 2.9, r = eggRadius(t, k) * half, c = colour + 1 + Math.floor(R() * colours.length);
      let x = Math.round(half + r * Math.sin(th)), y = Math.round(half - Math.sin(t) * half);
      if (kind === "scrawl") {     // a thin wandering line, one square at a time
        let d = R() * 6.28, fx = x, fy = y; const bend = (R() - .5) * .5, len = Math.round((.1 + R() * .3) * N), fat = big && R() < .45;
        for (let q = 0; q < len; q++) { d += bend + Math.sin(q * .5 + i) * .2; fx += Math.cos(d); fy += Math.sin(d); const p = at(Math.round(fx), Math.round(fy)); if (p >= 0) f[p] = c; if (fat && q > len * .2 && q < len * .7) { const o = at(Math.round(fx), Math.round(fy) + 1); if (o >= 0) f[o] = c; } }
        continue;
      }
      const s = (smin + (smax - smin) * R() * R()) * N * (kind === "blotch" ? 1.15 : .95), set = STAMPS[kind], st = set.reduce((a, b) => Math.abs(b.size - s) < Math.abs(a.size - s) ? b : a), fx = R() < .5, fy = R() < .5, squeeze = Math.abs(Math.sin(th)) > .82 ? 2 : 1;
      const h = st.rows.length, w = st.rows[0].length; x -= w >> 1; y -= h >> 1;
      st.rows.forEach((row, j) => { for (let q = 0; q < w; q += squeeze) if (row[fx ? w - 1 - q : q] === "#") { const p = at(x + q / squeeze | 0, y + (fy ? h - 1 - j : j)); if (p >= 0) f[p] = c; } });
    }
    colour += colours.length;
  }
  if (words) {
    // write the word small, once, and wipe every spot that touches it
    pen.canvas.width = pen.canvas.height = N; pen.font = penFont(words.size); pen.textAlign = "center"; pen.lineJoin = "round"; pen.lineWidth = 9;
    for (const l of words.lines) { pen.strokeText(l.t, half, half + l.y); pen.fillText(l.t, half, half + l.y); }
    const a = pen.getImageData(0, 0, N, N).data; for (let i = 0; i < f.length; i++) if (a[i * 4 + 3] > 90) f[i] = 0;
  }
  return f;
}

/* ---------- colours: six flat tones per shell, and each spot in the same light ---------- */
const packed = h => { const c = rgbOf(h); return (255 << 24 | c[2] << 16 | c[1] << 8 | c[0]) >>> 0; };
const paints = new Map();
function paintOf(bird) {
  if (paints.has(bird)) return paints.get(bird);
  const K = EGG_KNOBS, b = blend(bird.base, bird.base2, .3), dim = lightness(b) < .2, pale = lightness(bird.ink) > .5, tone = h => [blend(h, K.glow, .72), blend(h, K.glow, pale ? .12 : .3), h, blend(h, K.shade, .2), blend(h, K.shade, .4), blend(h, K.shade, .6)];
  const p = { shell: tone(b).map(packed), line: packed(blend(b, "#170b2e", dim ? .78 : .74)), edge: packed(blend(b, "#170b2e", .5)), marks: [0] };
  for (const [, colours] of bird.marks) for (const c of colours) p.marks.push([blend(c, K.glow, .3), blend(c, K.glow, .12), c, blend(c, K.shade, .18), blend(c, K.shade, .36), blend(c, K.shade, .54)].map(packed));
  paints.set(bird, p); return p;
}
/* the glint on the shell, drawn by hand: one for the big egg, one for the little ones */
const GLINT = { big: ["....###", "..#####", ".#####.", "#####..", "####...", "###....", "##.....", ".......", "##.....", "##....."], small: [".##", "##.", "...", "#.."] };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);

/* the crack: how far it wanders from the middle, square by square */
const CRACK = [0, 1, 2, 3, 2, 1, 0, -1, -2, -1, 0, 1, 0, -1, -2, -3, -4, -3, -2, -1];
const crackAt = (x, N) => -.12 * N + CRACK[((Math.round(x) % 20) + 20) % 20] * N / 104;

/* ---------- set one egg into a sheet of squares ----------
   sheet {w, h, d: Uint32Array}; cx, cy = its middle; o = {yaw, roll, light, seen, cut, crack} */
function setEgg(sheet, cx, cy, N, bird, faces, o = {}) {
  const { w, h, d } = sheet, P = paintOf(bird), k = bird.point, half = N / 2, yaw = o.yaw || 0, roll = o.roll || 0, cr = Math.cos(roll), sr = Math.sin(roll), seen = o.seen == null ? 1 : o.seen, lx = -.46 + (o.light || 0), ln = Math.hypot(lx, .66, .6), M = Math.ceil(half) + 2, side = 2 * M + 1;
  const radius = y => { const q = y / half; return q <= -1 || q >= 1 ? -1 : eggRadius(Math.asin(q), k) * half; };
  const x0 = Math.floor(cx) - M, y0 = Math.floor(cy) - M, mask = new Uint8Array(side * side);
  const spot = (i, j) => { const sx = x0 + i + .5 - cx, sy = cy - (y0 + j + .5); return [sx * cr + sy * sr, -sx * sr + sy * cr]; };
  for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) { const [x, y] = spot(i, j); let on = Math.abs(x) < radius(y); if (on && o.cut) { const c = -crackAt(x, N); on = o.cut === 1 ? y < c : y >= c; } if (on) mask[j * side + i] = 1; }
  for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) {
    const X = x0 + i, Y = y0 + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const inside = mask[j * side + i];
    if (seen < 1 && BAYER[(Y & 3) * 4 + (X & 3)] > seen) continue;
    const [x, y] = spot(i, j);
    if (!inside) {        // looking into the open half: the far wall of the shell
      if (o.cut === 1 && y > 0) { const c = .12 * N, r = radius(c) - 1, e = (x / r) ** 2 + ((y - c) / (r * .3)) ** 2; if (e < 1) d[Y * w + X] = e > .8 ? P.line : packed(y - c > r * .1 ? "#e9d9bd" : "#b79c86"); }
      continue;
    }
    const r = radius(y), q = x / r, t = Math.asin(y / half), ct = Math.cos(t), z = Math.sqrt(Math.max(0, 1 - q * q)), dr = -EGG_KNOBS.width * (Math.sin(t) * (1 - k * Math.sin(t)) + k * ct * ct);
    const ex = q * ct, ey = -dr, ez = z * ct, L = Math.hypot(ex, ey, ez) || 1, nx = (ex * cr - ey * sr) / L, ny = (ex * sr + ey * cr) / L, nz = ez / L;
    // which tone: from the light, in clean steps, with a little chequering where two tones meet
    const li = (nx * lx + ny * .66 + nz * .6) / ln, b = BAYER[(Y & 1) * 10 + (X & 1) * 5] - .5, v = li + (N > 60 ? b * .05 : 0);
    let tone = v > .84 ? 1 : v > .5 ? 2 : v > (N > 60 ? .08 : .2) ? 3 : v > -.14 ? 4 : 5; if (tone === 5 && nz < .42) tone = 4;       // light bouncing back off the ground
    let c = P.shell[tone];
    // which spot: turn the shell and look up the square on the face it came from
    const a = Math.asin(Math.max(-1, Math.min(1, q))) - yaw, front = Math.cos(a) >= 0, face = faces[front ? 0 : 1], row = Math.floor(half - y); let f = 0;
    if (face && row >= 0 && row < N) {
      f = face[row * N + Math.floor(half + r * Math.sin(front ? a : a + Math.PI))] || 0;
    }
    if (f) c = P.marks[f][tone];
    const m = (a, b) => mask[(j + b) * side + i + a]; if (!m(1, 0) || !m(-1, 0) || !m(0, 1) || !m(0, -1)) c = tone < 2 && N > 60 ? P.edge : P.line;
    if (o.crack && !o.cut && Math.abs(x) < o.crack * half) { const g = -crackAt(x, N) - y; if (g >= 0 && g < 1.2) c = P.line; else if (g >= 1.2 && g < 2.3) c = P.shell[0]; }
    d[Y * w + X] = c;
  }
  if (o.cut) return;
  const G = N > 60 ? GLINT.big : GLINT.small, gx = Math.round(cx - half * (.4 - (o.light || 0) * -.55)), gy = Math.round(cy - half * .68);
  G.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === "#") { const X = gx + i, Y = gy + j, u = X - x0, v = Y - y0; if (X >= 0 && Y >= 0 && X < w && Y < h && u > 1 && v > 1 && u < side - 2 && v < side - 2 && mask[v * side + u] && mask[(v - 2) * side + u] && mask[v * side + u - 2] && !(seen < 1 && BAYER[(Y & 3) * 4 + (X & 3)] > seen)) d[Y * w + X] = P.shell[0]; } });
}
/* the shadow an egg throws: flat, with a chequered edge */
function setShadow(sheet, cx, cy, rx, ry, colour, seen = 1) {
  const { w, h, d } = sheet; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(h - 1, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(w - 1, cx + rx); x++) { const e = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2; if (e < 1 && (e < .62 || (x + y) & 1) && BAYER[(y & 3) * 4 + (x & 3)] < seen) d[y * w + x] = colour; }
}
const newSheet = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), im = g.createImageData(w, h); return { w, h, c, d: new Uint32Array(im.data.buffer), show() { g.putImageData(im, 0, 0); return c; },
  add(pic, X, Y) { const q = new Uint32Array(pic.getContext("2d").getImageData(0, 0, pic.width, pic.height).data.buffer), d = this.d; for (let y = 0; y < pic.height; y++) for (let x = 0; x < pic.width; x++) if (q[y * pic.width + x] && X + x >= 0 && Y + y >= 0 && X + x < w && Y + y < h) d[(Y + y) * w + X + x] = q[y * pic.width + x]; } }; };

/* ---------- little eggs (lists, nest). Set once, then reused ---------- */
const thumbs = {};
function eggThumb(deck, variant, N = EGG_KNOBS.small, roll = 0, shadow = true) {
  const key = [deck, variant, N, roll, shadow].join(); if (thumbs[key]) return thumbs[key];
  const s = shadow ? newSheet(N, Math.round(N * 1.1)) : newSheet(N + 4, N + 4), cx = s.w / 2 - (shadow ? 1 : 0), bird = birdFor(deck);
  if (shadow) setShadow(s, cx + N * .1, N * 1 - .5, N * .37, N * .095, 0x52180a14);
  setEgg(s, cx, shadow ? N / 2 : s.h / 2, N, bird, [eggFace(bird, seedOf(deck + variant), N)], { roll });
  return thumbs[key] = s.show();
}
/* put a little egg on a canvas in whole squares. h = about how tall it should be on the screen */
function placeEgg(canvas, deck, h) {
  const dpr = Math.min(4, devicePixelRatio || 1), im = eggThumb(deck, 0, h < 60 ? EGG_KNOBS.tiny : EGG_KNOBS.small), z = Math.max(1, Math.round(h * dpr / im.height));
  canvas.width = im.width * z; canvas.height = im.height * z; canvas.style.height = im.height * z / dpr + "px"; canvas.style.width = im.width * z / dpr + "px";
  const g = canvas.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, canvas.width, canvas.height);
}

/* ============================================================
   THE BIG EGG. Set on the same kind of grid, a whole square at a time,
   while it rolls, turns and hatches.
   ============================================================ */
class EggStage {
  constructor(canvas) {
    this.cv = canvas; this.g = canvas.getContext("2d"); this.eggs = []; this.bits = []; this.raf = 0; this.last = 0; this.look = 0; this.lookT = 0;
    this.still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  load(e) { const N = EGG_KNOBS.big; e.words = [e.front, e.back].map(t => t ? fitWords(t, e.bird) : null); e.faces = [eggFace(e.bird, seedOf(e.id), N, e.words[0]), eggFace(e.bird, seedOf(e.id + "back"), N, e.words[1])]; }

  /* put a new egg on the stage. from: -1 rolls in from the left, 1 from the right, 0 drops in */
  show(o, from) {
    const e = { ...o, x: 0, vx: 0, yaw: 0, vyaw: 0, yawT: 0, hop: 0, vhop: 0, alpha: 1, drag: false, crack: 0, open: 0 };
    this.eggs = this.eggs.filter(q => q.leaving);
    if (!this.still) { if (from) e.x = from * 2.6; else { e.hop = .16; e.alpha = 0; } }
    this.load(e); this.eggs.push(e); this.cur = e; this.wake(); return e;
  }
  relabel(front, back) { const e = this.cur; if (!e) return; e.front = front; e.back = back; this.load(e); this.wake(); }
  turn(back) { const e = this.cur; if (!e) return; e.yawT = back ? Math.PI : 0; if (this.still) e.yaw = e.yawT; else e.vhop = 1.5; this.wake(); }
  dragTo(px) { const e = this.cur; if (!e) return; e.drag = true; e.x = px / this.S0; this.wake(); }
  release() { const e = this.cur; if (e) e.drag = false; this.wake(); }
  leave(dir) { const e = this.cur; if (!e) return; e.leaving = true; e.dir = dir; e.drag = false; e.vx = dir * 5.5; if (this.still) e.gone = true; this.cur = null; this.wake(); }
  shake() { const e = this.cur; if (e && !this.still) { e.vx = 3.4; this.wake(); } }
  jump() { const e = this.cur; if (e && !this.still) { e.vhop = 1.9; this.wake(); } }
  hatch(done) { const e = this.cur; if (!e || this.still) { this.leave(1); return done(); } e.hatch = 0; e.onHatch = done; e.leaving = true; this.cur = null; this.wake(); }
  clear() { this.eggs = []; this.bits = []; this.cur = null; this.draw(); }
  wake() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(t => this.tick(t)); } }

  tick(now) {
    this.raf = 0; let dt = Math.min(.034, (now - this.last) / 1000) || .016; this.last = now; let busy = false;
    this.look += (this.lookT - this.look) * Math.min(1, dt * 7); if (Math.abs(this.look - this.lookT) > .002) busy = true;
    for (const e of this.eggs) {
      if (e.hatch != null) {
        e.hatch += dt; const h = e.hatch; e.crack = Math.min(1, h / .55); if (h < .6) { e.x = Math.sin(h * 34) * .03 * (1 - h); } if (!e.open && h > .6) this.burst(e); e.open = Math.max(0, h - .6);
        if (h > .72 && e.onHatch) { const f = e.onHatch; e.onHatch = null; f(); } e.alpha = Math.max(0, Math.min(1, (1.35 - h) / .35)); if (h > 1.35) e.gone = true; busy = true; continue;
      }
      if (e.leaving) { e.vx += e.dir * 16 * dt; e.x += e.vx * dt; if (Math.abs(e.x) > this.reach) e.gone = true; busy = true; continue; }
      if (!e.drag) { const f = -90 * e.x - 13 * e.vx; e.vx += f * dt; e.x += e.vx * dt; if (Math.abs(e.x) + Math.abs(e.vx) > .002) busy = true; else e.x = e.vx = 0; }
      const fy = EGG_KNOBS.turnStiffness * (e.yawT - e.yaw) - 14.5 * e.vyaw; e.vyaw += fy * dt; e.yaw += e.vyaw * dt; if (Math.abs(e.yawT - e.yaw) + Math.abs(e.vyaw) > .002) busy = true; else { e.yaw = e.yawT; e.vyaw = 0; }
      if (e.hop > 0 || e.vhop > 0) { e.vhop -= 13 * dt; e.hop += e.vhop * dt; if (e.hop <= 0) { e.hop = 0; e.vhop = e.vhop < -1.6 ? -e.vhop * .28 : 0; } busy = true; }
      if (e.alpha < 1) { e.alpha = Math.min(1, e.alpha + dt * 6); busy = true; }
    }
    for (const b of this.bits) { b.vy -= 5.2 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; busy = true; } this.bits = this.bits.filter(b => b.life > 0);
    this.eggs = this.eggs.filter(e => !e.gone); this.draw(); if (busy) this.raf = requestAnimationFrame(t => this.tick(t));
  }
  // crumbs of shell when an egg opens
  burst(e) { const P = paintOf(e.bird).shell; for (let i = 0; i < 22; i++) { const a = -.2 + Math.random() * 3.54, v = .7 + Math.random() * 1.5; this.bits.push({ x: Math.cos(a) * .6, y: .2, vx: Math.cos(a) * v, vy: Math.abs(Math.sin(a)) * v + .5, s: 1 + Math.random() * 2.6 | 0, c: P[1 + i % 3], life: .5 + Math.random() * .4 }); } }
  size() {
    const dpr = Math.min(4, devicePixelRatio || 1), w = this.cv.clientWidth, h = this.cv.clientHeight, W = Math.round(w * dpr), H = Math.round(h * dpr), N = EGG_KNOBS.big;
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    const want = Math.max(20, Math.min(h * .42, w * .54)) * 2 * dpr; this.z = Math.max(1, Math.round(want / N)); while (this.z > 1 && (N * this.z > H * .98 || N * this.z * .8 > W * .94)) this.z--; this.S0 = N * this.z / 2 / dpr; this.reach = w / 2 / this.S0 + 1.2;
    const gw = Math.ceil(W / this.z), gh = Math.ceil(H / this.z); if (!gw || !gh) return false; if (!this.sheet || this.sheet.w !== gw || this.sheet.h !== gh) this.sheet = newSheet(gw, gh); return true;
  }
  draw() {
    if (!this.size()) return; const s = this.sheet, N = EGG_KNOBS.big, half = N / 2, dark = 0x55140a10, g = this.g, z = this.z, X0 = Math.round((this.cv.width - s.w * z) / 2), Y0 = Math.round((this.cv.height - s.h * z) / 2);
    g.clearRect(0, 0, this.cv.width, this.cv.height); g.imageSmoothingEnabled = false; s.d.fill(0);
    const lay = () => { g.drawImage(s.show(), X0, Y0, s.w * z, s.h * z); s.d.fill(0); };
    const mid = Math.round(s.w / 2), ground = Math.round(s.h / 2 + half) - 1, snap = (v, n) => Math.round(v * n) / n;
    for (const e of this.eggs) {
      const k = e.bird.point, roll = snap(-e.x / .84, 8), yaw = e.yaw === e.yawT ? e.yaw : snap(e.yaw, 6);
      // how high the middle of the egg sits while it rolls over its uneven shape
      let low = 9; for (let i = 0; i <= 24; i++) { const t = (i / 24 - .5) * Math.PI, r = eggRadius(t, k), y = Math.sin(t); low = Math.min(low, y * Math.cos(roll) - Math.abs(r * Math.sin(roll))); }
      const cx = mid + Math.round(e.x * half), hop = Math.round(e.hop * half), cy = Math.round(ground + low * half) - hop, wide = (.8 + .2 * Math.abs(Math.sin(roll))) * half * (1 - e.hop * .35);
      setShadow(s, cx + 6, ground - 1, wide, wide * .17, dark, e.alpha);
      const o = { yaw, roll, light: -snap(this.look, 24) * 1.6, seen: e.alpha };
      const part = (x, y, more) => { const q = { ...o, ...more }; setEgg(s, x, y, N, e.bird, e.faces, q); lay(); writeWord(g, e.bird, e.words, X0 + x * z, Y0 + y * z, z, q); };
      if (e.open > 0) { const p = e.open; part(cx, cy, { cut: 1 }); part(cx + Math.round(.75 * p * half), cy - Math.round((1.5 * p - 1.5 * p * p) * half), { cut: 2, roll: snap(-1.5 * p, 8) }); }
      else part(cx, cy, { crack: e.crack });
    }
    for (const b of this.bits) { const x = Math.round(mid + b.x * half), y = Math.round(s.h / 2 - b.y * half); for (let j = 0; j < b.s; j++) for (let i = 0; i < b.s; i++) if (x + i >= 0 && x + i < s.w && y + j >= 0 && y + j < s.h) s.d[(y + j) * s.w + x + i] = b.c; }
    if (this.bits.length) lay();
  }
}
