/* ============================================================
   THE CARD you turn and throw, and the light that runs over the tags
   ============================================================ */

/* ---------- KNOBS ---------- */
const CARD_KNOBS = { flip: 420, leave: 300, lean: .055 };   // thousandths of a second; how much a card tilts while you drag it

const SHARP = () => Math.min(2, window.devicePixelRatio || 1);
/* gives a canvas as many dots as the screen shows, then draws on it */
function draw(canvas, paint) {
  const w = canvas.clientWidth, h = canvas.clientHeight, d = SHARP(); if (!w || !h) return;
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
  const g = canvas.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); canvas.paint = mood => { g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return paint(g, w, h, mood); }; return canvas.paint();
}

class CardStage {
  constructor() {
    this.el = document.createElement("div"); this.el.className = "pile"; this.el.innerHTML = `<i></i><i></i>` + `<article class="card">${["front", "rear"].map(k => `<div class="side ${k}"><div class="panel"><canvas class="up" aria-hidden="true"></canvas><div class="txt"></div><canvas class="down" aria-hidden="true"></canvas></div><span class="idx"></span><span class="idx end"></span></div>`).join("")}</article>`.repeat(2);
    this.two = [...this.el.querySelectorAll(".card")]; this.under = [...this.el.querySelectorAll("i")]; this.i = 0; this.mood = ""; this.two.forEach(c => c.hidden = true);
  }
  get card() { return this.two[this.i]; }
  /* o: cat (section id), word (typed in the fur), front and back (ready html), next (colours of the cards below) */
  show(o, from = 0) {
    const old = this.card; if (!old.leaving) old.hidden = true; this.i ^= 1; const c = this.card, cat = CATS[o.cat] || CATS.mine;
    c.getAnimations && c.getAnimations().forEach(a => a.cancel()); c.leaving = false; c.hidden = false; c.style.transform = ""; c.style.zIndex = ""; c.classList.remove("turned", "gold"); c.style.setProperty("--card", cat.card); this.o = o; this.mood = ""; this.side = false;
    const [a, b] = c.querySelectorAll(".side"); a.querySelector(".txt").innerHTML = o.front; b.querySelector(".txt").innerHTML = o.back || ""; b.hidden = !o.back;
    this.el.classList.toggle("wordless", !o.front); this.under.forEach((u, i) => { const n = (o.next || [])[i]; u.hidden = !n; if (n) u.style.setProperty("--card", n); }); this.rank(o.rank);
    this.wake(); if (!STILL && c.animate) c.animate([{ transform: "translateY(12px) scale(.95)" }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" });
  }
  /* the corners: rank and suit, the right way up at the top and upside down at the bottom */
  rank(k) { const h = k ? cornerHTML(k, this.o.cat) : ""; this.card.querySelectorAll(".idx").forEach(x => { x.innerHTML = h; x.hidden = !k; }); this.card.classList.toggle("red", !!SUITS[suitOf(this.o.cat)].red); }
  wake() {
    const o = this.o, c = this.card; if (!o || c.hidden) return; const cat = CATS[o.cat] || CATS.mine;
    for (const s of c.querySelectorAll(".big-word")) fitWord(s);
    c.querySelectorAll(".side").forEach((side, i) => { if (i && !o.back) return; const b = buildCat(cat, { word: o.word, back: !!i }); side.querySelectorAll("canvas").forEach(k => draw(k, (g, w, h, m) => courtCat(g, cat, b, w, h, i ? "calm" : m || this.mood || cat.mood || "calm"))); });
  }
  faces(mood) { this.card.querySelectorAll(".front canvas").forEach(k => { if (k.paint && k.clientHeight) k.paint(mood); }); }
  feel(mood) { if (mood === this.mood) return; this.mood = mood; this.faces(mood); }
  turn(side) { this.side = side; this.card.classList.toggle("turned", side); }
  dragTo(dx) { const c = this.card; c.style.transition = "none"; c.style.transform = `translateX(${dx}px) rotate(${dx * CARD_KNOBS.lean}deg)`; this.feel(dx > 70 ? "happy" : dx < -70 ? "sad" : ""); }
  release() { const c = this.card; c.style.transition = ""; this.pulled = c.style.transform; c.style.transform = ""; this.feel(""); }
  leave(dir) {
    const c = this.card, from = this.pulled || "none"; this.pulled = ""; if (STILL || !c.animate) { c.hidden = true; return; } c.leaving = true; c.style.zIndex = 4;
    const a = c.animate([{ transform: from, opacity: 1 }, { transform: `translateX(${dir * Math.max(420, innerWidth * .7)}px) rotate(${dir * 24}deg)`, opacity: 1 }], { duration: CARD_KNOBS.leave, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" }); a.onfinish = () => { if (c.leaving) { c.hidden = true; c.leaving = false; a.cancel(); } };
  }
  clear() { this.two.forEach(c => { c.hidden = true; c.leaving = false; }); this.under.forEach(u => u.hidden = true); this.o = null; }
  /* a word that is yours for good: the card turns gold for a moment */
  keep(then) { const c = this.card; this.turn(false); this.rank("A"); c.classList.add("gold"); this.feel("happy"); this.timer = setTimeout(then, 1250); }
  jump() { this.feel("happy"); if (!STILL && this.card.animate) this.card.animate([{ transform: "none" }, { transform: "translateY(-16px) rotate(-1.5deg)" }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.3,1.4,.5,1)" }); }
  shake() { this.feel("sad"); if (!STILL && this.card.animate) this.card.animate([0, -9, 8, -5, 3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380 }); }
  relabel(word, html) { this.o.word = word; this.o.front = html; this.card.querySelector(".front .txt").innerHTML = html; this.el.classList.toggle("wordless", !html); const m = this.mood; this.wake(); this.mood = ""; this.feel(m); }
}
/* the biggest size at which a word fits the card: two lines at most, and no word is ever broken */
const ruler = document.createElement("canvas").getContext("2d");
function fitWord(el) {
  const w = el.clientWidth, most = +el.dataset.most || 46; if (!w) return; ruler.font = "700 100px 'Albert Sans', sans-serif"; const size = t => ruler.measureText(t).width / 100, all = el.textContent, long = Math.max(...all.split(/\s+/).map(size));
  el.style.fontSize = Math.max(19, Math.min(most, w / long * .97, w * (w > 420 ? 1.9 : 1.75) / size(all))).toFixed(1) + "px";
}

/* ---------- ranks: a card climbs as you learn it ---------- */
const suitOf = id => SUIT_OF[id] || "spade";
const pip = id => `<svg class="pip" viewBox="0 0 20 20"><path d="${SUITS[suitOf(id)].path}"/></svg>`;
const cornerHTML = (rank, id) => `${rank ? `<b>${rank}</b>` : ""}${pip(id)}`;   // nothing known yet: just the suit

/* ---------- the light on the tags ---------- */
const LIGHT = { x: -.2, y: 0, glint: 0, seen: new Set(), dirty: true, on: false };
const tagWatch = "IntersectionObserver" in window ? new IntersectionObserver(l => { l.forEach(e => e.isIntersecting ? LIGHT.seen.add(e.target) : LIGHT.seen.delete(e.target)); LIGHT.dirty = true; light(); }, { rootMargin: "30px" }) : null;
function shineOn(root) {
  for (const c of LIGHT.seen) if (!c.isConnected) LIGHT.seen.delete(c);
  root.querySelectorAll("canvas[data-tag]").forEach(c => { const d = SHARP(), n = Math.round((c.clientWidth || 64) * d); c.width = c.height = Math.min(560, n); if (tagWatch) tagWatch.observe(c); else LIGHT.seen.add(c); paintOne(c); }); light();
}
function paintOne(c) { const r = c.getBoundingClientRect(), off = ((r.left + r.width / 2) / innerWidth - .5) * .5 + (r.top / innerHeight) * .35; paintTag(c, CATS[c.dataset.tag] || CATS.mine, c.dataset.gold === "1", LIGHT.x + LIGHT.glint + (c.lx || 0) + off, LIGHT.y + (c.ly || 0), c.clientWidth < 90); }
/* runs only while a tag is in sight. Every few seconds one slow glint passes; the rest of the time it rests */
function light() {
  if (LIGHT.on) return; LIGHT.on = true; let last = 0;
  const step = t => {
    if (!LIGHT.seen.size || document.hidden) { LIGHT.on = false; return; }
    if (!STILL) { const k = (t % TAG_KNOBS.drift) / TAG_KNOBS.drift, g = k < .34 ? (1 - Math.cos(k / .34 * Math.PI)) / 2 : 0; if (g !== LIGHT.glint) { LIGHT.glint = g; LIGHT.dirty = true; } }
    if (LIGHT.dirty && t - last > 30) { last = t; LIGHT.dirty = false; for (const c of LIGHT.seen) c.isConnected ? paintOne(c) : LIGHT.seen.delete(c); }
    if (STILL) { LIGHT.on = false; return; } requestAnimationFrame(step);
  }; requestAnimationFrame(step);
}
const moveLight = (x, y) => { if (STILL) return; LIGHT.x = x; LIGHT.y = y; LIGHT.dirty = true; light(); };
addEventListener("pointermove", e => { if (e.pointerType === "mouse") moveLight((e.clientX / innerWidth - .5) * .9, (e.clientY / innerHeight - .5) * .6); }, { passive: true });
addEventListener("scroll", () => { if (!STILL) { LIGHT.dirty = true; light(); } }, { passive: true });
addEventListener("visibilitychange", () => light());
// phones that share how they are held without asking (Android) tilt the shine. Nothing is asked for and nothing is kept
if (window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) addEventListener("deviceorientation", e => { if (e.gamma != null && matchMedia("(pointer:coarse)").matches) { const x = Math.max(-1, Math.min(1, e.gamma / 45)), y = Math.max(-1, Math.min(1, (e.beta - 40) / 60)); if (Math.abs(x - LIGHT.x) + Math.abs(y - LIGHT.y) > .03) moveLight(x, y); } });
