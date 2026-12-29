/* ============================================================
   EGGS
   Every collection is the egg of a real bird that lives in Quebec.
   This file draws them: the shell patterns, the little eggs in the
   lists and the nest, and the big 3D egg you study with.
   Egg colours follow the "Egg Description" on allaboutbirds.org.
   ============================================================ */

/* ---------- KNOBS ---------- */
const EGG_KNOBS = {
  width: .75,        // how fat an egg is (0.65 slim, 0.85 round)
  turnStiffness: 95, // how fast an egg turns over when you tap it
  shine: .16         // how glossy the shells are (0 = chalky)
};

/* The birds. base = shell colour, marks = spots on it, ink = lettering colour,
   field = the screen colour behind that egg, point = how pointy (0 round, .25 pointy). */
const BIRDS = {
  robin:     { fr: "Merle d'Amérique",      en: "American robin",       base: "#5fb4bd", base2: "#7cc7c9", ink: "#10292e", field: "#b9653a", point: .13, marks: [] },
  chickadee: { fr: "Mésange à tête noire",  en: "Black-capped chickadee", base: "#f3eee4", base2: "#fbf8f1", ink: "#2b1c16", field: "#5f7f8f", point: .12, marks: [["dot", ["#9c4f34", "#b56a4b"], 330, .008, .026, .55]] },
  killdeer:  { fr: "Pluvier kildir",        en: "Killdeer",             base: "#d3bd93", base2: "#c5ac80", ink: "#1d1409", field: "#6f7a4a", point: .24, marks: [["blotch", ["#2a1d14", "#3a291b"], 90, .02, .075, .35], ["dot", ["#2a1d14"], 130, .008, .022, .2], ["blotch", ["#8d7a68"], 26, .03, .06, .3]] },
  crow:      { fr: "Corneille d'Amérique",  en: "American crow",        base: "#8fae9a", base2: "#7f9f86", ink: "#141b12", field: "#3d4a5c", point: .15, marks: [["blotch", ["#4c4a33", "#5d5a40"], 100, .02, .07, .7], ["blotch", ["#7d8078"], 40, .02, .06, .5], ["dot", ["#46422c"], 170, .008, .02, .4]] },
  goose:     { fr: "Bernache du Canada",    en: "Canada goose",         base: "#efe6d2", base2: "#f6efe0", ink: "#2a2118", field: "#4e6b52", point: .1,  marks: [] },
  swallow:   { fr: "Hirondelle rustique",   en: "Barn swallow",         base: "#f5e9e0", base2: "#fbf3ec", ink: "#2c1a14", field: "#33517a", point: .17, marks: [["dot", ["#8a4a30", "#a15f3d"], 230, .009, .032, .6], ["dot", ["#9a8fae", "#8f8c92"], 90, .012, .034, .6]] },
  jay:       { fr: "Geai bleu",             en: "Blue jay",             base: "#a9bfb8", base2: "#b8c6b4", ink: "#1b2016", field: "#c98a3c", point: .13, marks: [["dot", ["#6b5337", "#7c6343"], 320, .009, .034, .35], ["blotch", ["#8c8a7a"], 24, .02, .05, .4]] },
  catbird:   { fr: "Moqueur chat",          en: "Gray catbird",         base: "#1f8f8a", base2: "#2ba19a", ink: "#041e1e", field: "#c7a06a", point: .12, marks: [] },
  oriole:    { fr: "Oriole de Baltimore",   en: "Baltimore oriole",     base: "#dfe5e6", base2: "#e9ecea", ink: "#22191a", field: "#cf7a2e", point: .16, marks: [["scrawl", ["#33241f", "#4a342b"], 34, .008, .016, .55], ["blotch", ["#8f85a3"], 26, .02, .05, .5], ["dot", ["#3a2a24"], 60, .008, .02, .5]] },
  loon:      { fr: "Plongeon huard",        en: "Common loon",          base: "#6b5836", base2: "#7a6640", ink: "#f4ead2", field: "#8fb0b8", point: .17, marks: [["blotch", ["#241a10", "#2f2214"], 70, .018, .06, .2], ["dot", ["#1f160d"], 110, .008, .02, .2]] },
  blackbird: { fr: "Carouge à épaulettes",  en: "Red-winged blackbird", base: "#a5cfc9", base2: "#b4d8d0", ink: "#17120f", field: "#7a3b2e", point: .16, marks: [["scrawl", ["#1f1614", "#33211c"], 46, .008, .017, .8], ["blotch", ["#7f7391"], 20, .02, .05, .8], ["dot", ["#1f1614"], 50, .008, .024, .7]] },
  peregrine: { fr: "Faucon pèlerin",        en: "Peregrine falcon",     base: "#d9a478", base2: "#c98a5c", ink: "#24100a", field: "#5d7488", point: .08, marks: [["blotch", ["#8a3a22", "#a04a2b"], 130, .02, .09, .3], ["dot", ["#6f2b1a"], 260, .006, .02, .1]] },
  murre:     { fr: "Guillemot marmette",    en: "Common murre",         base: "#2f8a86", base2: "#419c92", ink: "#f2f6ea", field: "#d0b072", point: .3,  marks: [["scrawl", ["#0f1a1a", "#14211f"], 52, .009, .022, .1], ["blotch", ["#101c1b"], 34, .02, .06, .3]] },
  waxwing:   { fr: "Jaseur d'Amérique",     en: "Cedar waxwing",        base: "#a9bccb", base2: "#b7c7d2", ink: "#171b22", field: "#8a6a3a", point: .14, marks: [["dot", ["#22242a", "#3b3c42"], 90, .01, .03, .3], ["dot", ["#7d8792"], 60, .012, .03, .3]] },
  osprey:    { fr: "Balbuzard pêcheur",     en: "Osprey",               base: "#eedcc2", base2: "#f3e4cd", ink: "#25100a", field: "#2f6f78", point: .12, marks: [["blotch", ["#6f2c1c", "#86391f"], 130, .03, .11, .85], ["dot", ["#7a3320"], 170, .008, .024, .4]] },
  chipping:  { fr: "Bruant familier",       en: "Chipping sparrow",     base: "#93c6d3", base2: "#a5d1da", ink: "#141a1e", field: "#a8503a", point: .14, marks: [["scrawl", ["#241c22"], 14, .006, .012, .9], ["dot", ["#2a1f26", "#5a3a4a"], 80, .008, .026, .92]] },
  canadajay: { fr: "Mésangeai du Canada",   en: "Canada jay",           base: "#dfe4d6", base2: "#d3dac9", ink: "#20200f", field: "#6a5a7a", point: .13, marks: [["dot", ["#6a6338", "#7e6a3c", "#8a5a34"], 420, .007, .022, .3]] },
  tern:      { fr: "Sterne pierregarin",    en: "Common tern",          base: "#c2b287", base2: "#b3a478", ink: "#1c130b", field: "#3f7f8c", point: .15, marks: [["blotch", ["#38261a", "#4a3322"], 85, .018, .062, .35], ["blotch", ["#857c70"], 34, .02, .05, .35], ["dot", ["#33231a"], 90, .008, .018, .3]] },
  kestrel:   { fr: "Crécerelle d'Amérique", en: "American kestrel",     base: "#ecd6bb", base2: "#e4c8a8", ink: "#27130f", field: "#4f6a8a", point: .08, marks: [["dot", ["#a4553c", "#8f4a4f", "#9a7a72"], 620, .006, .024, .15], ["blotch", ["#a65f48"], 40, .02, .06, .3]] },
  razorbill: { fr: "Petit Pingouin",        en: "Razorbill",            base: "#ece7da", base2: "#f2eee4", ink: "#17110d", field: "#54524c", point: .2,  marks: [["blotch", ["#241813", "#3a251b"], 62, .03, .1, .9], ["dot", ["#2a1c15"], 90, .01, .026, .55]] },
  sandpiper: { fr: "Chevalier grivelé",     en: "Spotted sandpiper",    base: "#e3d3b6", base2: "#dccaa9", ink: "#20130b", field: "#5b7a66", point: .23, marks: [["dot", ["#6a3f26", "#7d4e30", "#4f2f1e"], 300, .009, .036, .45]] },
  song:      { fr: "Bruant chanteur",       en: "Song sparrow",         base: "#a6ccc0", base2: "#b4d3c4", ink: "#1f110c", field: "#9a7b32", point: .15, marks: [["blotch", ["#7a402a", "#8a4c33"], 110, .016, .055, .6], ["dot", ["#74392a", "#8d7c98"], 240, .008, .024, .4]] },
  thrush:    { fr: "Grive solitaire",       en: "Hermit thrush",        base: "#79b9cf", base2: "#8cc6d6", ink: "#0f2029", field: "#4a5a3c", point: .14, marks: [["dot", ["#7a5a48"], 26, .008, .018, .6]] },
  grackle:   { fr: "Quiscale bronzé",       en: "Common grackle",       base: "#b7c3c2", base2: "#a3b6ba", ink: "#1a120e", field: "#4d3f6b", point: .16, marks: [["scrawl", ["#3a271d", "#51382a"], 26, .009, .02, .3], ["blotch", ["#5a4030"], 46, .015, .05, .4], ["blotch", ["#93877f"], 22, .02, .05, .4]] },
  merlin:    { fr: "Faucon émerillon",      en: "Merlin",               base: "#b0623c", base2: "#9c5330", ink: "#fbecd8", field: "#86a08c", point: .08, marks: [["dot", ["#6b2c18", "#7c3620"], 520, .007, .026, .15], ["blotch", ["#74301b"], 50, .02, .07, .3]] },
  throat:    { fr: "Bruant à gorge blanche", en: "White-throated sparrow", base: "#bcd9d6", base2: "#c8dfda", ink: "#22131a", field: "#a5682f", point: .15, marks: [["dot", ["#7b4350", "#8a4a34", "#9c8fae"], 420, .008, .028, .5], ["blotch", ["#84483c"], 26, .02, .05, .7]] },
  cardinal:  { fr: "Cardinal rouge",        en: "Northern cardinal",    base: "#e2e2d2", base2: "#ebe9dc", ink: "#211a14", field: "#8c3f35", point: .13, marks: [["dot", ["#8a7a66", "#6f5c49", "#a49a8c"], 380, .009, .034, .45], ["blotch", ["#8c7f70"], 30, .02, .05, .7]] },
  owl:       { fr: "Harfang des neiges",    en: "Snowy owl",            base: "#f3f3ee", base2: "#fbfbf8", ink: "#20242a", field: "#34404f", point: .05, marks: [] }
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

/* ---------- shell pattern: a flat map of the shell, wrapped round the egg later ---------- */
function shellMap(bird, seed, W, plain) {
  const H = W / 2, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), R = rng(seed), k = bird.point;
  g.fillStyle = bird.base; g.fillRect(0, 0, W, H);
  // soft clouds of the second shell colour
  for (let i = 0; i < 26; i++) {
    const x = R() * W, y = R() * H, r = W * (.05 + R() * .12);
    for (const dx of [-W, 0, W]) { const f = g.createRadialGradient(x + dx, y, 0, x + dx, y, r); f.addColorStop(0, bird.base2 + "88"); f.addColorStop(1, bird.base2 + "00"); g.fillStyle = f; g.fillRect(x + dx - r, y - r, 2 * r, 2 * r); }
  }
  const spot = (kind, colours, smin, smax, wreath) => {
    // wreath = how much the marks crowd round the blunt end
    let t; if (R() < wreath) t = -.62 + (R() + R() - 1) * .55; else t = Math.asin(R() * 2 - 1);
    const u = R(), front = Math.min(Math.abs(u - .5), Math.min(u, 1 - u));      // 0 in the middle of either face
    if (!plain && Math.abs(t) < .34 && front < .16 && R() < .8) return;                  // keep the lettering area calm
    const s = (smin + (smax - smin) * R() * R()) * (kind === "blotch" ? 1.55 : kind === "dot" ? 1.25 : 1.1), rad = Math.max(.12, eggRadius(t, k));
    const sx = s / (2 * Math.PI * rad) * W, sy = s / 2.45 * H, x = u * W, y = (.5 - t / Math.PI) * H;
    g.fillStyle = g.strokeStyle = colours[Math.floor(R() * colours.length)]; g.globalAlpha = .62 + R() * .38;
    const a = R() * Math.PI, n = kind === "blotch" ? 9 : 6, wob = []; for (let i = 0; i < n; i++) wob.push(kind === "blotch" ? .55 + R() * .6 : .82 + R() * .3);
    const turn = R() * 6.28, bend = (R() - .5) * 5, len = .12 + R() * .3;
    for (const dx of [-W, 0, W]) {
      if (x + dx < -W * .2 || x + dx > W * 1.2) continue;
      if (kind === "scrawl") {                                                   // thin wandering pen lines
        g.lineWidth = s / 2.45 * H * 1.2; g.lineCap = "round"; g.beginPath(); let px = x + dx, py = y, d = turn; g.moveTo(px, py);
        for (let i = 0; i < 28; i++) { d += bend * .06 + Math.sin(i * .62 + turn) * .22; px += Math.cos(d) * len / 28 / (2 * Math.PI * rad) * W; py += Math.sin(d) * len / 28 / 2.45 * H; g.lineTo(px, py); }
        g.stroke();
      } else {
        g.beginPath();
        const pt = i => { const p = i / n * 6.2832, w = wob[(i + n) % n], qx = Math.cos(p) * w, qy = Math.sin(p) * w * .8; return [x + dx + (qx * Math.cos(a) - qy * Math.sin(a)) * sx, y + (qx * Math.sin(a) + qy * Math.cos(a)) * sy]; };
        for (let i = 0; i <= n; i++) { const A = pt(i), B = pt(i + 1), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; i ? g.quadraticCurveTo(A[0], A[1], M[0], M[1]) : g.moveTo(M[0], M[1]); }
        g.fill();
      }
    }
    g.globalAlpha = 1;
  };
  for (const [kind, colours, n, a, b, w] of bird.marks) for (let i = 0; i < n; i++) spot(kind, colours, a, b, w);
  return c;
}

/* ---------- little eggs (lists, nest). Painted pixel by pixel once, then reused ---------- */
const thumbs = {};
function eggThumb(deck, variant) {
  const px = 270, key = deck + variant; if (thumbs[key]) return thumbs[key];
  const bird = birdFor(deck), map = shellMap(bird, seedOf(deck + variant), 512, true), md = map.getContext("2d").getImageData(0, 0, 512, 256).data;
  const H = px, W = Math.ceil(px * .82), c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), im = g.createImageData(W, H), d = im.data, S = H / 2 - 1, k = bird.point;
  for (let j = 0; j < H; j++) {
    const y = -(j + .5 - H / 2) / S; if (Math.abs(y) >= 1) continue;
    const t = Math.asin(y), r = eggRadius(t, k), ct = Math.cos(t);
    const dr = -EGG_KNOBS.width * (Math.sin(t) * (1 - k * y) + k * ct * ct);
    for (let i = 0; i < W; i++) {
      const x = (i + .5 - W / 2) / S, edge = (r - Math.abs(x)) * S; if (edge < -.5) continue;
      const q = Math.max(-.999, Math.min(.999, x / r)), z = Math.sqrt(1 - q * q), th = Math.asin(q);
      let nx = q * ct, ny = -dr, nz = z * ct; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
      const mx = Math.floor(((th / 6.2832 + .5) % 1) * 512) & 511, my = Math.min(255, Math.max(0, Math.floor((.5 - t / Math.PI) * 256))), o = (my * 512 + mx) * 4;
      const key1 = Math.max(0, (nx * -.42 + ny * .68 + nz * .6 + .3) / 1.3), sky = .5 + .5 * ny, li = .3 + .18 * sky + .56 * key1 * key1 + .14 * key1;
      const sp = Math.max(0, nx * -.25 + ny * .4 + nz * .88) ** 40 * EGG_KNOBS.shine * 255 * 1.1, p = (j * W + i) * 4;
      for (let n = 0; n < 3; n++) d[p + n] = Math.min(255, md[o + n] * li + sp);
      d[p + 3] = 255 * Math.min(1, edge + .5);
    }
  }
  g.putImageData(im, 0, 0); return thumbs[key] = c;
}

/* ---------- lettering: words are drawn on a small sheet that the shell then wears ---------- */
const SHEET_W = 1280, SHEET_H = 800;
function letterSheet(text, small, ink, forShell) {
  const c = document.createElement("canvas"); c.width = SHEET_W; c.height = SHEET_H; const g = c.getContext("2d");
  if (!text) return c;
  const words = text.split(/\s+/), font = s => "700 " + s + "px 'Averia Serif Libre', Georgia, serif", maxW = SHEET_W * .74;
  let best = { size: 0, lines: [text] };
  // try every number of lines and keep the one that allows the biggest letters
  for (let n = 1; n <= Math.min(5, words.length); n++) {
    g.font = font(100); const width = s => g.measureText(s).width; let lo = 0, hi = width(text), lines = [text];
    for (let it = 0; it < 14; it++) { const mid = (lo + hi) / 2, L = [""]; for (const w of words) { const t = L[L.length - 1] ? L[L.length - 1] + " " + w : w; if (width(t) <= mid || !L[L.length - 1]) L[L.length - 1] = t; else L.push(w); } if (L.length <= n && Math.max(...L.map(width)) <= mid + .01) { hi = mid; lines = L; } else lo = mid; }
    const size = Math.min(text.length < 5 ? 320 : 225, 100 * maxW / Math.max(...lines.map(width)), SHEET_H * .72 / lines.length / 1.02);
    if (size > best.size + 4) best = { size, lines };
  }
  g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle"; g.font = font(best.size);
  const lh = best.size * .98, top = SHEET_H / 2 - lh * (best.lines.length - 1) / 2 - (small ? 30 : 0);
  if (forShell) {   // red = the letters, green = a soft calm patch around them, so spots never sit under a word
    g.fillStyle = "#000"; g.fillRect(0, 0, SHEET_W, SHEET_H); g.globalCompositeOperation = "lighter"; g.fillStyle = "#0f0"; g.shadowColor = "#0f0"; g.shadowOffsetX = 3000;
    for (const blur of [16, 34]) { g.shadowBlur = blur; best.lines.forEach((l, i) => g.fillText(l, SHEET_W / 2 - 3000, top + i * lh)); }
    g.shadowColor = "transparent"; g.shadowOffsetX = 0; g.shadowBlur = 0; g.fillStyle = "#f00";
  }
  best.lines.forEach((l, i) => g.fillText(l, SHEET_W / 2, top + i * lh));
  if (small) { g.font = "400 58px 'Averia Serif Libre', Georgia, serif"; g.globalAlpha = .82; g.fillText(small, SHEET_W / 2, Math.min(SHEET_H - 50, top + (best.lines.length - .5) * lh + 58)); }
  return c;
}

/* ============================================================
   THE BIG EGG (WebGL). If a browser has no WebGL, it falls back to
   a still egg with ordinary lettering on top.
   ============================================================ */
const VERT = `attribute vec3 p;attribute vec3 n;attribute vec2 a;uniform mat3 m;uniform vec2 at,res;uniform float s;varying vec3 vn;varying vec2 va;
void main(){vec3 q=m*p;vn=m*n;va=a;vec2 c=(at+q.xy*s)/res*2.;gl_Position=vec4(c.x-1.,c.y-1.,-q.z*.4,1.);}`;
const FRAG = `precision highp float;varying vec3 vn;varying vec2 va;uniform sampler2D shell,front,back;uniform vec3 bounce,ink,base;uniform float alpha,shine,crack,cut;
float tri(float x){return abs(fract(x)*2.-1.)*2.-1.;}
void main(){float th=va.x,t=va.y,y=sin(t);
float jag=.14+.075*tri(th*1.12+.2)+.04*tri(th*2.7+.6);
if(cut>.5&&cut<1.5&&y>jag)discard;if(cut>1.5&&y<jag)discard;
vec3 N=normalize(vn);
if(!gl_FrontFacing){float d=.55+.3*max(0.,-N.y*.6-N.z*.4);gl_FragColor=vec4(vec3(.97,.94,.88)*d,1.)*alpha;return;}
vec3 c=texture2D(shell,vec2(th/6.28318531+.5,.5+t/3.14159265)).rgb;
vec2 fs=vec2(th/2.79252680+.5,y/1.32+.5);float bt=th>0.?th-3.14159265:th+3.14159265;vec2 bs=vec2(bt/2.79252680+.5,fs.y);
vec2 tg=vec2(0.);if(fs.x>0.&&fs.x<1.&&fs.y>0.&&fs.y<1.)tg=texture2D(front,fs).rg;if(bs.x>0.&&bs.x<1.&&bs.y>0.&&bs.y<1.)tg=max(tg,texture2D(back,bs).rg);float tx=tg.r;c=mix(c,base,min(1.,tg.g*1.15)*.94);
c=mix(c,ink,tx*.93);
float line=abs(y-jag);if(crack>0.&&abs(th)<crack*3.3)c=mix(c,vec3(.12,.08,.05),smoothstep(.016,.004,line)*.9);
c=pow(c,vec3(2.2));
vec3 L=normalize(vec3(-.42,.68,.6));float k=max(0.,(dot(N,L)+.3)/1.3);
vec3 light=vec3(.115)+vec3(.15,.16,.17)*(.5+.5*N.y)+bounce*max(0.,.25-N.y)*.32+vec3(1.02,.98,.92)*k*k*.92;
c*=light;float sp=pow(max(0.,dot(N,normalize(vec3(-.25,.42,.88)))),46.);c+=sp*shine*.7*(1.-tx*.6);
c+=pow(1.-max(0.,N.z),3.)*.05*bounce;
gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.)*alpha;}`;
const SVERT = `attribute vec2 p;uniform vec2 at,res,sz;varying vec2 v;void main(){v=p;vec2 c=(at+p*sz)/res*2.;gl_Position=vec4(c-1.,.9,1.);}`;
const SFRAG = `precision mediump float;varying vec2 v;uniform float alpha;void main(){float d=length(v);float a=pow(max(0.,1.-d),1.7)*.62+smoothstep(.62,0.,length(v*vec2(1.5,1.7)))*.3;gl_FragColor=vec4(0.02,.02,.015,1.)*a*alpha;}`;

class EggStage {
  constructor(canvas) {
    this.cv = canvas; this.eggs = []; this.raf = 0; this.last = 0; this.look = 0; this.lookT = 0; this.meshes = {};
    this.still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // try the 3D on a spare canvas first: if this browser can't do it, the egg falls back to a still picture
    try { const t = document.createElement("canvas").getContext("webgl"), p = t.createProgram(); for (const [ty, src] of [[t.VERTEX_SHADER, VERT], [t.FRAGMENT_SHADER, FRAG]]) { const s = t.createShader(ty); t.shaderSource(s, src); t.compileShader(s); t.attachShader(p, s); } t.linkProgram(p); if (!t.getProgramParameter(p, t.LINK_STATUS)) throw 0; const e = t.getExtension("WEBGL_lose_context"); if (e) e.loseContext(); } catch (e) { return; }
    try { this.gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true }); } catch (e) {}
    if (this.gl) { this.setup(); canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener("webglcontextrestored", () => { this.lost = false; this.setup(); this.eggs.forEach(e => this.load(e)); this.wake(); }); }
  }
  setup() {
    const gl = this.gl, prog = (v, f) => { const p = gl.createProgram(); for (const [ty, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); } gl.linkProgram(p); const o = { p }, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const u = gl.getActiveUniform(p, i).name; o[u] = gl.getUniformLocation(p, u); } return o; };
    this.P = prog(VERT, FRAG); this.S = prog(SVERT, SFRAG); this.meshes = {};
    this.quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  mesh(k) {
    if (this.meshes[k]) return this.meshes[k];
    const gl = this.gl, A = 84, B = 56, v = [], ix = [];
    for (let j = 0; j <= B; j++) { const t = (j / B - .5) * Math.PI, y = Math.sin(t), ct = Math.cos(t), r = eggRadius(t, k), dr = -EGG_KNOBS.width * (y * (1 - k * y) + k * ct * ct);
      for (let i = 0; i <= A; i++) { const th = (i / A - .5) * 2 * Math.PI; let nx = Math.sin(th) * ct, ny = -dr, nz = Math.cos(th) * ct; if (j === 0 || j === B) { nx = nz = 0; ny = j ? 1 : -1; } const L = Math.hypot(nx, ny, nz); v.push(r * Math.sin(th), y, r * Math.cos(th), nx / L, ny / L, nz / L, th, t); } }
    for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, b = a + A + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
    const vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    return this.meshes[k] = { vb, ib, n: ix.length };
  }
  tex(canvas, wrap) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return t; }
  load(e) { if (!this.gl) return; const b = e.bird; e.tx = [this.tex(shellMap(b, seedOf(e.id), 1024), true), this.tex(letterSheet(e.front, e.frontSmall, b.ink, true)), this.tex(letterSheet(e.back, e.backSmall, b.ink, true))]; }
  free(e) { if (this.gl && e.tx) e.tx.forEach(t => this.gl.deleteTexture(t)); e.tx = null; }

  /* put a new egg on the stage. from: -1 rolls in from the left, 1 from the right, 0 drops in */
  show(o, from) {
    const e = { ...o, bird: o.bird, x: 0, vx: 0, tx0: 0, yaw: 0, vyaw: 0, yawT: 0, hop: 0, vhop: 0, alpha: 1, drag: false, crack: 0, open: 0 };
    this.eggs.filter(q => !q.leaving).forEach(q => { q.leaving = true; q.gone = true; });
    if (!this.still) { if (from) e.x = from * 2.6; else { e.hop = .16; e.alpha = 0; } }
    this.load(e); this.eggs.push(e); this.cur = e; this.wake(); return e;
  }
  prep(o) { return o; }
  relabel(front, back, bs) { const e = this.cur; if (!e) return; this.free(e); e.front = front; e.back = back; e.backSmall = bs || ""; this.load(e); this.wake(); }
  turn(back) { const e = this.cur; if (!e) return; e.yawT = back ? Math.PI : 0; if (this.still) e.yaw = e.yawT; else e.vhop = 1.5; this.wake(); }
  dragTo(px) { const e = this.cur; if (!e) return; e.drag = true; e.x = px / this.S0; this.wake(); }
  release() { const e = this.cur; if (e) e.drag = false; this.wake(); }
  leave(dir) { const e = this.cur; if (!e) return; e.leaving = true; e.dir = dir; e.drag = false; e.vx = dir * 5.5; if (this.still) e.gone = true; this.cur = null; this.wake(); }
  shake() { const e = this.cur; if (e && !this.still) { e.vx = 3.4; this.wake(); } }
  jump() { const e = this.cur; if (e && !this.still) { e.vhop = 1.9; this.wake(); } }
  hatch(done) { const e = this.cur; if (!e || this.still || !this.gl) { this.leave(1); return done(); } e.hatch = 0; e.onHatch = done; e.leaving = true; this.cur = null; this.wake(); }
  clear() { this.eggs.forEach(e => this.free(e)); this.eggs = []; this.cur = null; this.draw(); }
  wake() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(t => this.tick(t)); } }

  tick(now) {
    this.raf = 0; let dt = Math.min(.034, (now - this.last) / 1000) || .016; this.last = now; let busy = false;
    this.look += (this.lookT - this.look) * Math.min(1, dt * 7); if (Math.abs(this.look - this.lookT) > .002) busy = true;
    for (const e of this.eggs) {
      if (e.hatch != null) {
        e.hatch += dt; const h = e.hatch; e.crack = Math.min(1, h / .55); if (h < .6) { e.x = Math.sin(h * 34) * .03 * (1 - h); } e.open = Math.max(0, h - .6);
        if (h > .72 && e.onHatch) { const f = e.onHatch; e.onHatch = null; f(); } e.alpha = Math.max(0, Math.min(1, (1.35 - h) / .35)); if (h > 1.35) e.gone = true; busy = true; continue;
      }
      if (e.leaving) { e.vx += e.dir * 16 * dt; e.x += e.vx * dt; if (Math.abs(e.x) > this.reach) e.gone = true; busy = true; continue; }
      if (!e.drag) { const f = -90 * e.x - 13 * e.vx; e.vx += f * dt; e.x += e.vx * dt; if (Math.abs(e.x) + Math.abs(e.vx) > .002) busy = true; else e.x = e.vx = 0; }
      const fy = EGG_KNOBS.turnStiffness * (e.yawT - e.yaw) - 14.5 * e.vyaw; e.vyaw += fy * dt; e.yaw += e.vyaw * dt; if (Math.abs(e.yawT - e.yaw) + Math.abs(e.vyaw) > .002) busy = true; else { e.yaw = e.yawT; e.vyaw = 0; }
      if (e.hop > 0 || e.vhop > 0) { e.vhop -= 13 * dt; e.hop += e.vhop * dt; if (e.hop <= 0) { e.hop = 0; e.vhop = e.vhop < -1.6 ? -e.vhop * .28 : 0; } busy = true; }
      if (e.alpha < 1) { e.alpha = Math.min(1, e.alpha + dt * 6); busy = true; }
    }
    this.eggs = this.eggs.filter(e => { if (e.gone) this.free(e); return !e.gone; });
    this.draw(); if (busy) this.raf = requestAnimationFrame(t => this.tick(t));
  }
  size() {
    const dpr = Math.min(3, devicePixelRatio || 1), w = this.cv.clientWidth, h = this.cv.clientHeight, W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    this.S0 = Math.max(20, Math.min(h * .415, w * .54)); this.dpr = dpr; this.reach = w / 2 / this.S0 + 1.2;
  }
  draw() {
    this.size(); const W = this.cv.width, H = this.cv.height; if (!this.gl) return this.drawStill(W, H); if (this.lost) return;
    const gl = this.gl, S = this.S0 * this.dpr, ground = H * .5 - S * .97;
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const e of this.eggs) {
      if (!e.tx) continue; const k = e.bird.point, roll = -e.x / .84;
      // how high the middle of the egg sits while it rolls over its uneven shape
      let low = 9; for (let i = 0; i <= 24; i++) { const t = (i / 24 - .5) * Math.PI, r = eggRadius(t, k), y = Math.sin(t); low = Math.min(low, y * Math.cos(roll) - Math.abs(r * Math.sin(roll))); }
      const cx = W / 2 + e.x * S, cy = ground - low * S + e.hop * S;
      // shadow
      gl.disable(gl.CULL_FACE); gl.useProgram(this.S.p); gl.disable(gl.DEPTH_TEST); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); const sp = gl.getAttribLocation(this.S.p, "p"); gl.enableVertexAttribArray(sp); gl.vertexAttribPointer(sp, 2, gl.FLOAT, false, 0, 0);
      const wide = (.8 + .22 * Math.abs(Math.sin(roll))) * S * (1 + e.hop * .5); gl.uniform2f(this.S.at, cx + S * .13, ground + S * .02); gl.uniform2f(this.S.res, W, H); gl.uniform2f(this.S.sz, wide, wide * .27); gl.uniform1f(this.S.alpha, e.alpha / (1 + e.hop * 3)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      // shell
      const P = this.P, M = this.mesh(k); gl.useProgram(P.p); gl.enable(gl.DEPTH_TEST); gl.bindBuffer(gl.ARRAY_BUFFER, M.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, M.ib);
      [["p", 3, 0], ["n", 3, 12], ["a", 2, 24]].forEach(([n, c, o]) => { const l = gl.getAttribLocation(P.p, n); if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 32, o); } });
      ["shell", "front", "back"].forEach((n, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, e.tx[i]); gl.uniform1i(P[n], i); });
      const f3 = h => rgbOf(h).map(v => v / 255); gl.uniform3fv(P.bounce, f3(this.field || "#888888")); gl.uniform3fv(P.ink, f3(e.bird.ink)); gl.uniform3fv(P.base, f3(blend(e.bird.base, e.bird.base2, .4))); gl.uniform1f(P.shine, EGG_KNOBS.shine); gl.uniform1f(P.alpha, e.alpha); gl.uniform1f(P.crack, e.crack); gl.uniform2f(P.res, W, H); gl.uniform1f(P.s, S);
      const pass = (cut, dx, dy, dz) => { gl.uniform1f(P.cut, cut); gl.uniform2f(P.at, cx + dx * S, cy + dy * S); gl.uniformMatrix3fv(P.m, false, this.spin(e.yaw + this.look * (e.leaving ? 0 : 1), roll + dz)); gl.drawElements(gl.TRIANGLES, M.n, gl.UNSIGNED_SHORT, 0); };
      // a whole egg shows only its outside; a hatching one shows the inside too
      if (e.open > 0) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE);
      if (e.open > 0) { const o = e.open; pass(1, 0, -.05 * o, o * .1); gl.clear(gl.DEPTH_BUFFER_BIT); pass(2, .75 * o, 1.5 * o - 1.5 * o * o, -1.5 * o); } else pass(0, 0, 0, 0);
      gl.clear(gl.DEPTH_BUFFER_BIT);
    }
  }
  // turn (left-right), then roll (like a wheel), then lean a touch toward the viewer
  spin(yaw, roll) { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(roll), s = Math.sin(roll), u = Math.cos(.1), v = Math.sin(.1);
    const m = [[c * a, -s, c * b], [s * a, c, s * b], [-b, 0, a]], r = [m[0], m[1].map((q, i) => q * u - m[2][i] * v), m[1].map((q, i) => q * v + m[2][i] * u)];
    return new Float32Array([r[0][0], r[1][0], r[2][0], r[0][1], r[1][1], r[2][1], r[0][2], r[1][2], r[2][2]]); }
  drawStill(W, H) {
    const g = this.g2 || (this.g2 = this.cv.getContext("2d")); g.clearRect(0, 0, W, H); const e = this.eggs[this.eggs.length - 1]; if (!e) return;
    const h = this.S0 * 2 * this.dpr, im = eggThumb(e.deck || "mine", 0), w = h * im.width / im.height, x = W / 2 + e.x * this.S0 * this.dpr; g.drawImage(im, x - w / 2, H / 2 - h / 2, w, h);
    const back = Math.abs(e.yawT) > 1, s = letterSheet(back ? e.back : e.front, back ? e.backSmall : e.frontSmall, e.bird.ink); g.drawImage(s, x - w * .54, H / 2 - w * .33, w * 1.08, w * .675);
  }
}
