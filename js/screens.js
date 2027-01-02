/* ============================================================
   SCREENS: home, studying, quiz, word list, settings
   ============================================================ */
const $ = (q, el = document) => el.querySelector(q);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plural = (n, one, many) => n + " " + (n === 1 ? one : many);
const STILL = matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
  back: icon("M15 5l-7 7 7 7"), undo: icon("M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12"), voice: icon("M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"),
  search: icon("M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20"), close: icon("M6 6l12 12M18 6L6 18"), plus: icon("M12 5v14M5 12h14"), more: icon("M4 7h10M18 7h2M4 17h2M10 17h10M14 4.5v5M6 14.5v5"), shuffle: icon("M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3M18 4.5L20.5 7 18 9.5M18 14.5l2.5 2.5-2.5 2.5"), rule: icon("M6 4h12v16H6zM9.5 9h5M9.5 13h5"), tag: icon("M12 8.5a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 8.5V6.4M12 2.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z")
};

/* ---------- everything the app remembers while it is open ---------- */
const S = {
  screen: "", mode: "cards", coll: "today",
  prefs: loadPrefs(), prog: loadProgress(), nest: loadNest(), mine: loadMine(), grammar: PRACTICE.load(), tags: loadTags(), fresh: [],
  queue: [], total: 0, done: 0, peeked: false, side: false, history: [], woven: [], missed: [], hatched: 0,
  quiz: [], qi: 0, picked: [], status: "", results: [], find: "", filter: "all", ob: null
};
const goal = () => (S.prefs && S.prefs.goal) || 12;
const spanishOn = () => !S.prefs || S.prefs.es !== false;
const everything = () => ALL.concat(S.mine);
const cardsOf = id => id === "mine" ? S.mine : CARDS[id] || [];
const collName = id => id === "today" ? "Today" : id === "all" ? "Shuffle" : id === "review" ? "Mistakes" : id === "mine" ? "My words" : (COLLECTIONS.find(c => c.id === id) || {}).name || "";
const state = c => stateOf(c.id, S.prog, S.nest);
const knownWords = () => everything().filter(c => !c.ruleId && S.prog.m[c.id]);
const keep = () => { saveProgress(S.prog); saveNest(S.nest); };
const catOf = id => CATS[id] || CATS.mine, hostToday = () => HOSTS[today() % HOSTS.length];
const sections = () => COLLECTIONS.map(c => c.id).concat(S.mine.length ? ["mine"] : []);
const countOf = id => { const l = cardsOf(id); return [l.filter(c => S.prog.m[c.id]).length, l.length]; };
const counts = () => Object.fromEntries(sections().map(id => [id, countOf(id)]));
const tagOf = id => S.tags && S.tags.t[id];
/* looks for newly earned tags. The very first time, it hands out every tag for words you already knew */
function checkTags() {
  const first = !S.tags, e = earnTags(S.tags, counts()); S.tags = e.tags; if (first || e.fresh.length) saveTags(S.tags);
  e.fresh.forEach(f => { S.fresh = S.fresh.filter(x => x.id !== f.id).concat(f); }); return first;
}
const dateOf = n => new Date(n * 864e5 + 432e5).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/* ---------- KNOBS: what lies behind a card while you practise. Deep, so the cards stand out ---------- */
const HUES = { violet: { deep: "#4e4299" }, clay: { deep: "#8a381a" }, fern: { deep: "#3e642f" } };
const FIRST_HUE = "violet";   // the colour a new visitor gets
const hue = () => HUES[document.documentElement.dataset.hue] || HUES[FIRST_HUE];
const fieldOf = () => hue().deep;

/* ---------- look: follows the device unless you pick one ---------- */
function applyLook() {
  const l = S.prefs && S.prefs.look, r = document.documentElement;
  if (l === "light" || l === "dark") r.dataset.look = l; else delete r.dataset.look;
  r.dataset.hue = HUES[S.prefs && S.prefs.hue] ? S.prefs.hue : FIRST_HUE;
}
const isDark = () => { const r = document.documentElement; const l = r.dataset.look || r.dataset.theme; return l ? l === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
function setField(colour) {
  const r = document.documentElement.style;
  if (!colour) { ["--field", "--on"].forEach(v => r.removeProperty(v)); }
  else { const c = isDark() ? blend(colour, getComputedStyle(document.documentElement).getPropertyValue("--D1").trim(), .66) : colour; r.setProperty("--field", c); r.setProperty("--on", lightness(c) > .24 ? "#17130d" : "#fbf6ea"); }
  const t = $("meta[name=theme-color]"); if (t) t.content = getComputedStyle(document.documentElement).getPropertyValue("--field").trim();
}

/* ---------- voice ----------
   The app has no sounds of its own: it asks the browser (or the phone) to say the word.
   To keep that clean: it picks a proper French voice instead of the first one on the list, hands it a finished
   sentence, and closes the browser's voice as soon as the word is over, so nothing is left running. */
let tts, talkTimer, hush;
// the robot voices that newer Macs and iPads list beside the good ones, and old joke voices
const ROBOTS = /\b(eddy|flo|grandma|grandpa|jacques|reed|rocko|sandy|shelley|espeak)\b/i;
const NICE = /natural|neural|premium|enhanced|amélie|amelie|chantal|thomas|audrey|aurélie|aurelie|marie|google/i;
function frenchVoice(fr) {
  const code = v => (v.lang || "").replace("_", "-").toLowerCase(), score = v => (code(v) === fr.toLowerCase() ? 4 : 0) + (ROBOTS.test(v.name + " " + v.voiceURI) ? -6 : 0) + (NICE.test(v.name) ? 1 : 0);
  return speechSynthesis.getVoices().filter(v => /^fr\b/.test(code(v))).sort((a, b) => score(b) - score(a))[0];
}
function say(word) {
  const fr = S.prefs && S.prefs.accent === "fr" ? "fr-FR" : "fr-CA", cap = window.Capacitor;
  let text = word.replace(/…/g, "").replace(/\s*[→+·/]\s*/g, ", ").trim(); if (!/[.!?]$/.test(text)) text += ".";   // a full stop lets the voice finish instead of cutting off
  // in the phone app, use the phone's own voice (Android's web view has none)
  if (cap && cap.isNativePlatform && cap.isNativePlatform() && cap.registerPlugin) {
    if (!tts) tts = cap.registerPlugin("TextToSpeech"); const other = fr === "fr-CA" ? "fr-FR" : "fr-CA";
    tts.isLanguageSupported({ lang: fr }).then(r => tts.speak({ text, lang: r && r.supported === false ? other : fr, rate: VOICE_SPEED })).catch(e => console.warn("Wordnest voice:", e)); return;
  }
  if (!("speechSynthesis" in window)) return toast("This browser can't speak. Try Safari or Chrome.");
  clearTimeout(hush); if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text), v = frenchVoice(fr); u.lang = v ? v.lang.replace("_", "-") : fr; u.rate = VOICE_SPEED; if (v) u.voice = v;
  const quiet = after => { clearTimeout(hush); hush = setTimeout(() => speechSynthesis.cancel(), after); };
  u.onend = () => { if (say.now === u) quiet(250); }; u.onerror = e => { if (say.now !== u) return; quiet(250); console.warn("Wordnest voice:", e.error); };
  say.now = u; speechSynthesis.speak(u); quiet(6000 + text.length * 160);   // and if the browser never says it has finished, close it anyway
}
addEventListener("pagehide", () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); });
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(talkTimer); talkTimer = setTimeout(() => el.classList.remove("on"), 3200); }

/* ---------- the big cat and the card are made once and moved between screens ---------- */
const bedCanvas = document.createElement("canvas"); bedCanvas.className = "bed"; let stage = null, bedSpots = [], petted = 0, awake = 0;
function getStage() { if (!stage) stage = new CardStage(); return stage; }
function drawBed() {
  const b = S.bed; if (!b || !bedCanvas.isConnected) return; const host = hostToday(), list = b.words.length ? b.words.map((_, i) => b.words[(i + petted * 29) % b.words.length]) : [];
  if (b.lit) list.sort((x, y) => b.lit.includes(y.id) - b.lit.includes(x.id));
  draw(bedCanvas, (g, w, h) => { bedSpots = paintSleeper(g, w, h, { host, words: list, cards: b.cards, lit: b.lit, mood: awake ? "wow" : "calm", dots: awake ? "mrrp?" : "" }); });
}
/* the words you know, in another order every day */
const furWords = l => { const d = today() * 7; return l.map(c => ({ id: c.id, fr: c.fr })).sort((a, b) => mixUp(a.id, d) - mixUp(b.id, d)); };
/* stroking the cat turns its fur: other words you know come up */
function pet() { petted++; awake = 1; drawBed(); clearTimeout(pet.t); pet.t = setTimeout(() => { awake = 0; drawBed(); }, 1400); }
const drawCat = (c, mood) => {
  const [id, kind] = c.dataset.cat.split(":"), cat = catOf(id);
  if (kind === "box") { const [k, n] = countOf(id), need = outAt(n); return draw(c, (g, w, h, m) => paintBox(g, id, w, h, k / need, need - k, m || "wow")); }
  const b = buildCat(kind === "head" ? headOf(id) : cat, { word: c.dataset.word || cat.name }); const corner = kind !== "head" && c.closest(".tile") ? 14 : 0;   // leaves room for the rank in the corner
  draw(c, (g, w, h, m) => { g.save(); g.translate(corner, 0); fitCat(g, b, w - corner, h - (kind === "head" ? 0 : 2), { mood: m || cat.mood || "calm", least: kind === "head" ? 17 : 27, floor: 1 }); g.restore(); });
};
function fillThumbs(root = document) {
  const list = [...root.querySelectorAll("canvas[data-cat]:not([data-drawn])")];
  // a few cats per frame, so the screen itself shows at once
  const some = () => { const t = performance.now(); while (list.length && performance.now() - t < 24) { const c = list.shift(); if (!c.isConnected) continue; drawCat(c); c.dataset.drawn = 1; } if (list.length) requestAnimationFrame(some); }; some(); shineOn(root);
}
/* now and then, one cat you can see blinks */
if (!STILL) setInterval(() => {
  if (document.hidden) return; const l = [...document.querySelectorAll("canvas[data-drawn]")].filter(c => c.paint && !/head/.test(c.dataset.cat) && (r => r.bottom > 0 && r.top < innerHeight)(c.getBoundingClientRect()));
  const top = S.screen === "study" && stage && !stage.mood && !stage.side && stage.card, c = top ? { isConnected: true, paint: m => stage.faces(m) } : l[Math.random() * l.length | 0]; if (!c || !c.paint) return; c.paint("blink"); setTimeout(() => { if (c.isConnected && c.paint && !(top && stage.mood)) c.paint(); }, 150);
}, CAT_KNOBS.blink);
function go(screen) {
  closeSheet(true); clearTimeout(S.timer); S.screen = screen; document.body.dataset.screen = screen;
  if (screen !== "study" && screen !== "quiz" && screen !== "onboard") { if (stage) stage.clear(); setField(null); }
  ({ home: drawHome, study: drawStudy, quiz: drawQuiz, done: drawDone, words: drawWords, onboard: drawOnboard, tags: drawTags })[screen]();
  if (screen !== "words") scrollTo(0, 0);
}
function put(html) { const m = $("#screen"); m.innerHTML = html; fillThumbs(m); return m; }

/* ============================================================ HOME */
function plan() { return todaysCards({ prog: S.prog, nest: S.nest, prefs: S.prefs, mine: S.mine, size: goal() }); }
function catTile(id) {
  const [k, n] = countOf(id), t = tagOf(id), cat = catOf(id), left = outAt(n) - k, name = collName(id);
  const spoken = `${name}. ${k} of ${n} known. ` + (t ? `${cat.name} is out, with a ${t[1] ? "gold" : "silver"} tag.` : `${cat.name} comes out of the box after ${plural(left, "more word", "more words")}.`);
  return `<button class="tile ${SUITS[suitOf(id)].red ? "red" : ""}" data-open="${id}" style="--card:${cat.card}" aria-label="${esc(spoken)}"><canvas data-cat="${id}:${t ? "all" : "box"}" aria-hidden="true"></canvas><span class="idx" aria-hidden="true">${cornerHTML(sectionRank(id), id)}</span><b>${esc(name)}</b><span>${k}<i>/${n}</i></span>${t ? `<canvas class="hung" data-tag="${id}" data-gold="${t[1] ? 1 : 0}" aria-hidden="true"></canvas>` : ""}</button>`;
}
function drawHome() {
  const first = checkTags(), { list, due } = plan(), rested = S.nest.n === today(), known = knownWords(), streak = streakOf(S.prog.days), mistakes = PRACTICE.queue(S.grammar, ALL).length, done = rested && !due, order = collectionOrder(S.prefs).map(c => c.id), won = Object.keys(S.tags.t).length;
  put(`<div class="home">
    <section class="perch">
      <header class="bar"><h1>Wordnest</h1><button class="round" data-do="words" aria-label="Find a word">${I.search}</button><button class="round ${won ? "pill" : ""}" data-do="tags" aria-label="Tags, ${won} of ${sections().length}">${I.tag}${won ? `<b>${won}</b>` : ""}</button><button class="round" data-do="stats" aria-label="Streak and settings, ${plural(streak, "day", "days")}">${streak ? `<b>${streak}</b>` : I.more}</button></header>
      <div class="bedbox" role="img" aria-label="${hostToday().name} the cat, asleep on ${done ? "the floor" : plural(list.length, "card", "cards")}. Its fur is made of the ${plural(known.length, "word", "words")} you know"></div>
      <div class="gorow"><button class="go" data-do="start">${done ? "More" : "Start"} <span>${list.length}</span></button><div class="switch" role="group" aria-label="How to practise"><button data-mode="cards" aria-pressed="${S.mode === "cards"}">Cards</button><button data-mode="quiz" aria-pressed="${S.mode === "quiz"}">Quiz</button></div></div>
    </section>
    <section class="shelf">
      <div class="head"><h2>Collections</h2><button class="text" data-open="all">${I.shuffle}Shuffle</button></div>
      <div class="tiles">${S.mine.length ? catTile("mine") : ""}${order.filter(id => !id.startsWith("rules-")).map(catTile).join("")}<button class="tile add" data-do="add"><span class="hole">${I.plus}</span><b>Add a word</b><span></span></button></div>
      <div class="head"><h2>Grammar</h2>${mistakes ? `<button class="text" data-open="review">Mistakes <b>${mistakes}</b></button>` : ""}</div>
      <div class="tiles">${order.filter(id => id.startsWith("rules-")).map(catTile).join("")}</div>
    </section></div>`);
  S.bed = { words: furWords(known), cards: done ? [] : list.map(c => catOf(c.deck).card) }; $(".bedbox").append(bedCanvas); drawBed();
  if (S.fresh.length) tagsWonSheet(first);
}
bedCanvas.addEventListener("click", e => {
  const r = bedCanvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, spot = bedSpots.find(s => x > s.x - 5 && x < s.x + s.w + 5 && y > s.y - 2 && y < s.y + s.h + 2), c = spot && everything().find(q => q.id === spot.id);
  if (c) { say(c.fr); return wordSheet(c); } pet();
});
{ let way = 0, from = 0; bedCanvas.addEventListener("pointermove", e => { if (Math.abs(e.clientX - from) > 90) { from = e.clientX; if (++way % 2) pet(); } }, { passive: true }); }
/* ============================================================ STARTING A SITTING */
function openColl(id) {
  if (id === "review") return openReview();
  S.coll = id; const m = S.prog.m; let pool;
  if (id === "today") pool = plan().list;
  else if (id === "all") pool = shuffle(ALL.filter(c => !m[c.id])).slice(0, 20);
  else { const l = cardsOf(id), day = today(), rank = c => { const s = state(c), w = S.nest.w[c.id]; return w && w[1] <= day ? 0 : s === "new" ? 1 : s === "warm" ? 2 : 3; }; pool = shuffle(l).sort((a, b) => rank(a) - rank(b)).slice(0, goal()); }
  Object.assign(S, { history: [], woven: [], missed: [], hatched: 0, results: [], done: 0 });
  if (!pool.length) return go("done");
  if (S.mode === "quiz") { const src = id === "today" || id === "all" || cardsOf(id).length < 6 ? everything() : cardsOf(id); S.quiz = makeQuiz(pool.slice(0, QUIZ), src); S.qi = 0; return go("quiz"); }
  S.queue = pool.map(card => ({ card, slipped: 0 })); S.total = pool.length; go("study");
}
function openReview() {
  const cards = PRACTICE.queue(S.grammar, ALL).slice(0, QUIZ); if (!cards.length) return go("home");
  S.quiz = cards.map(c => makeRuleQuestion(c, PRACTICE.nextVariant(S.grammar, c)));
  Object.assign(S, { coll: "review", qi: 0, history: [], woven: [], missed: [], hatched: 0, results: [], done: 0 }); go("quiz");
}
function finishSitting() {
  const k = dayKey(new Date()); if (!S.prog.days.includes(k)) S.prog = { ...S.prog, days: S.prog.days.concat(k).slice(-400) };
  if (S.coll === "today") S.nest = { ...S.nest, n: today() };
  keep(); go("done");
  // ask the browser not to clear saved words (Firefox would show a pop-up for this, so it is left alone there)
  if (navigator.storage && navigator.storage.persist && !/firefox/i.test(navigator.userAgent)) navigator.storage.persist().catch(() => {});
}
const back = d => d === 1 ? "tomorrow" : d < 45 ? d + " days" : Math.round(d / 30) + " months";
function grade(card, good, how) {
  const had = S.prog.m[card.id], r = answer(card.id, good, S.prog, S.nest, how); S.prog = r.prog; S.nest = r.nest; keep();
  if (good && !had && !card.ruleId && !S.woven.includes(card.id)) S.woven.push(card.id);
  if (!good) { S.woven = S.woven.filter(i => i !== card.id); if (!S.missed.includes(card.id)) S.missed.push(card.id); }
  if (r.hatched) S.hatched++;
  return r;
}
const topBar = (dots, extra = "") => `<header class="bar study"><button class="round" data-do="home" aria-label="Back to your cats">${I.back}</button><div class="where"><b>${esc(collName(S.coll))}</b><div class="dots" aria-hidden="true">${dots}</div></div>${extra}</header>`;
const modeButton = () => S.coll === "review" ? `<span class="round ghost"></span>` : `<button class="text flip" data-do="flipmode">${S.mode === "cards" ? "Quiz" : "Cards"}</button>`;

/* ============================================================ CARDS */
/* 10 is new, then jack, queen and king as it sticks, and an ace is yours for good */
const rankOf = c => { const w = S.nest.w[c.id]; return state(c) === "known" ? "A" : !w ? "10" : ["10", "J", "Q", "K"][Math.min(3, w[0])]; };
/* a section shows how many words you know up to 10, then climbs: a quarter, half, three quarters, all */
const sectionRank = id => { const [k, n] = countOf(id), p = n ? k / n : 0; return p === 1 && n >= 5 ? "A" : k < outAt(n) ? (k ? String(k) : "") : p >= .75 ? "K" : p >= .5 ? "Q" : p >= .25 ? "J" : "10"; };
/* what is written on the two sides. The French and English are ordinary letters, easy to read */
function sides(c) {
  const h = highlight(c), hint = spanishOn() ? hintFor(c) : "", gender = c.g && !c.ruleId ? (c.g === "f" ? "feminine" : "masculine") : "", forms = [gender, c.un, c.pl, c.adj && c.adj.join(", "), c.pp && (c.aux + " " + c.pp), c.note].filter(Boolean).join(" · ");
  return { cat: c.deck, word: c.fr, rank: rankOf(c), front: `<h2 class="big-word" lang="fr">${esc(c.fr)}</h2>${c.say ? `<p class="pron">${esc(c.say)}</p>` : ""}${c.ex ? `<p class="ex" lang="fr">${esc(h.pre)}<b>${esc(h.hit)}</b>${esc(h.post)}</p>` : ""}`,
    back: `<h2 class="big-word">${esc(c.en)}</h2>${forms ? `<p class="forms">${esc(forms)}</p>` : ""}${c.exEn ? `<p class="ex">${esc(c.exEn)}</p>` : ""}${hint ? `<p class="hint">${esc(hint)}</p>` : ""}` };
}
function drawStudy() {
  put(`<div class="sit">${topBar(dots(), modeButton())}
    <div class="stage" tabindex="0" role="button" aria-label="Turn the card"></div><p class="sr" aria-live="polite"></p>
    <div class="info"></div>
    <footer class="acts"><button class="round" data-do="undo" aria-label="Undo">${I.undo}</button><button class="again" data-do="again">Again</button><button class="got" data-do="got">Got it <span></span></button></footer></div>`);
  $(".stage").append(getStage().el); wireStage(getStage()); showCard(0);
}
const dots = () => { let h = ""; for (let i = 0; i < S.total; i++) h += `<i class="${i < S.done ? "on" : ""}"></i>`; return h; };
function showCard(from) {
  const q = S.queue[0]; S.peeked = S.side = false; setField(fieldOf());
  getStage().show({ ...sides(q.card), next: S.queue.slice(1, 3).map(x => catOf(x.card.deck).card) }, from); drawInfo(); $(".dots").innerHTML = dots();
}
function drawInfo() {
  const q = S.queue[0], c = q.card, rule = ruleFor(c);
  $(".info").innerHTML = `<button class="round" data-do="voice" aria-label="Hear it">${I.voice}</button><button class="text" data-do="turn">Turn</button>${rule ? `<button class="text" data-do="rule">Rule</button>` : ""}${isQuebec(c) ? `<em title="Quebec word">QC</em>` : ""}`;
  tellCard();
}
/* what a screen reader hears: the words, never the letters the cat is made of */
function tellCard() {
  const q = S.queue[0], c = q.card, side = S.side, clean = t => t.replace(/<\/(h2|p)>/g, ". ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/([.!?])\s*\. /g, "$1 ").trim();
  $(".stage").setAttribute("aria-label", (side ? c.en : c.fr) + ". Turn the card."); $(".sit .sr").textContent = clean(side ? sides(c).back : sides(c).front);
  const r = answer(c.id, true, S.prog, S.nest, { peeked: S.peeked, slipped: q.slipped > 0 }); $(".got span").textContent = r.hatched ? "for good" : back(r.days); $("[data-do=undo]").disabled = !S.history.length;
}
function turnCard() { S.side = !S.side; if (S.side) S.peeked = true; getStage().turn(S.side); tellCard(); }
function rate(good) {
  if (S.busy || !S.queue.length) return; const q = S.queue[0], st = getStage();
  S.history.unshift({ prog: S.prog, nest: S.nest, queue: S.queue.map(x => ({ ...x })), done: S.done, woven: [...S.woven], missed: [...S.missed], hatched: S.hatched }); S.history.length = Math.min(8, S.history.length);
  const r = grade(q.card, good, { peeked: S.peeked, slipped: q.slipped > 0 }); S.queue.shift();
  if (good) S.done++; else if (q.slipped < 2) S.queue.splice(Math.min(3, S.queue.length), 0, { card: q.card, slipped: q.slipped + 1 }); else S.done++;
  const next = from => { S.busy = false; if (S.queue.length) showCard(from); else finishSitting(); };
  if (r.hatched && !STILL) { S.busy = true; $(".sit").classList.add("keeping"); $(".dots").innerHTML = dots(); st.keep(() => { if (S.screen !== "study") { S.busy = false; return; } $(".sit").classList.remove("keeping"); st.leave(1); S.queue.length ? next(-1) : S.timer = setTimeout(next, 330); }); return; }
  st.leave(good ? 1 : -1); if (S.queue.length) next(good ? -1 : 1); else S.timer = setTimeout(next, STILL ? 0 : 330);
}
function undo() { const h = S.history.shift(); if (!h || S.busy) return; Object.assign(S, h); keep(); showCard(0); }

// touch and mouse on the card: tap turns it, dragging throws it
function wireStage(st) {
  const el = $(".stage"); let d = null;
  el.onpointerdown = e => { if (e.button) return; d = { id: e.pointerId, x: e.clientX, t: performance.now(), dx: 0 }; try { el.setPointerCapture(e.pointerId); } catch (_) {} };
  el.onpointermove = e => { if (!d) return; if (e.pointerId !== d.id) return; d.dx = e.clientX - d.x; if (Math.abs(d.dx) > 6) { d.moved = true; if (!STILL) st.dragTo(d.dx); el.dataset.pull = Math.abs(d.dx) > 70 ? d.dx > 0 ? "yes" : "no" : ""; } };
  const up = e => { if (!d || e.pointerId !== d.id) return; const { dx, moved, t } = d, fast = Math.abs(dx) / (performance.now() - t) > .55; d = null; el.dataset.pull = ""; st.release(); if (e.type === "pointercancel") return; if (!moved) return el.onTurn ? el.onTurn() : turnCard(); if (Math.abs(dx) > 90 || fast && Math.abs(dx) > 34) (el.onRate || rate)(dx > 0); };
  el.onpointerup = up; el.onpointercancel = up;
}

/* ============================================================ QUIZ */
function drawQuiz() {
  const dotsQ = S.quiz.map((_, i) => `<i class="${i < S.results.length ? S.results[i] ? "on" : "off" : ""}"></i>`).join("");
  put(`<div class="sit quiz">${topBar(dotsQ, modeButton())}<div class="stage" aria-hidden="true"></div><div class="ask"></div></div>`);
  $(".stage").append(getStage().el); S.picked = []; S.status = ""; showQuestion(0);
}
const quizWord = t => `<h2 class="big-word" data-most="38">${esc(t)}</h2>`;
const onShell = q => q.kind === "gender" || q.kind === "mc";
function showQuestion(from) {
  const q = S.quiz[S.qi]; setField(fieldOf());
  // until you answer, the fur says the cat's own name, so it never gives the answer away
  getStage().show({ cat: q.card.deck, word: catOf(q.card.deck).name, rank: rankOf(q.card), front: onShell(q) ? quizWord(q.prompt) : "", next: S.quiz.slice(S.qi + 1, S.qi + 3).map(x => catOf(x.card.deck).card) }, from); drawAsk();
}
function drawAsk() {
  const q = S.quiz[S.qi], done = !!S.status; let h = "";
  if (!onShell(q)) h += `<p class="prompt">${esc(q.prompt).replace("____", '<span class="gap">&nbsp;</span>')}</p>`;
  h += `<p class="sub">${esc(q.kind === "gender" || q.kind === "fill" || q.kind === "rule" ? q.sub : q.kind === "mc" ? q.ask : "")}${q.speak || q.kind === "gender" ? ` <button class="round" data-do="voice" aria-label="Hear it">${I.voice}</button>` : ""}</p>`;
  if (q.bank) h += `<div class="line" aria-label="Your sentence">${S.picked.map(i => `<button class="strip" data-drop="${i}">${esc(q.bank.find(b => b.i === i).t)}</button>`).join("")}</div><div class="bank">${q.bank.map(b => `<button class="strip" data-pick="${b.i}" ${S.picked.includes(b.i) ? "disabled" : ""}>${esc(b.t)}</button>`).join("")}</div>`;
  else h += `<div class="opts ${q.options.length === 2 ? "two" : ""}">${q.options.map((o, i) => `<button data-choose="${i}" class="${done ? o.ok ? "right" : S.picked.includes(i) ? "wrong" : "rest" : ""}" ${done ? "disabled" : ""}>${esc(o.t)}</button>`).join("")}</div>`;
  if (done && (S.status === "wrong" || q.kind === "rule")) h += `<div class="told" role="status"><b>${S.status === "right" ? "Right." : "Not quite."}</b> ${esc(q.reveal)}${q.explanation ? `<p>${esc(q.explanation)}</p>` : ""}</div><button class="go wide" data-do="next">Continue</button>`;
  else if (q.bank && !done) h += `<button class="go wide" data-do="check" ${S.picked.length ? "" : "disabled"}>Check</button>`;
  else if (done) h += `<span class="sr" role="status">Right</span>`;
  $(".ask").innerHTML = h;
}
function settle(ok, picked) {
  const q = S.quiz[S.qi]; S.status = ok ? "right" : "wrong"; S.picked = picked; grade(q.card, ok, { peeked: true }); getStage().rank(rankOf(q.card));
  if (q.kind === "rule") { S.grammar = PRACTICE.record(S.grammar, q.card.id, q.variant, ok, S.coll === "review"); PRACTICE.save(S.grammar); }
  S.results.push(ok); const st = getStage(); st.relabel(q.card.fr, onShell(q) ? quizWord(q.kind === "mc" ? q.prompt : q.card.fr) : "");
  ok ? st.jump() : st.shake(); drawAsk(); $(".dots").children[S.qi].className = ok ? "on" : "off";
  if (ok && q.kind !== "rule") S.timer = setTimeout(nextQuestion, 950); else { const n = $("[data-do=next]"); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: "nearest", behavior: STILL ? "auto" : "smooth" }); } }
}
function choose(i) { const q = S.quiz[S.qi]; if (!S.status && q.options && q.options[i]) settle(!!q.options[i].ok, [i]); }
function checkLine() { const q = S.quiz[S.qi]; if (S.status || !S.picked.length) return; settle(S.picked.map(i => norm(q.bank.find(b => b.i === i).t)).join(" ") === q.target.map(norm).join(" "), S.picked); }
function nextQuestion() { clearTimeout(S.timer); if (!S.status || S.screen !== "quiz") return; const ok = S.status === "right"; getStage().leave(ok ? 1 : -1); S.status = ""; S.picked = []; S.qi++; if (S.qi >= S.quiz.length) finishSitting(); else showQuestion(ok ? -1 : 1); }

/* ============================================================ AFTER A SITTING */
function drawDone() {
  checkTags(); const won = S.fresh.splice(0), quiz = S.results.length, right = S.results.filter(Boolean).length, n = S.woven.length, by = id => everything().find(c => c.id === id), left = S.coll === "review" ? PRACTICE.queue(S.grammar, ALL).length : 1, known = knownWords();
  const title = quiz ? right + " / " + quiz : S.done || S.missed.length ? (S.hatched ? plural(S.hatched, "word", "words") + " yours for good" : n ? plural(n, "new word", "new words") : "All done") : "You know them all";
  put(`<div class="home done"><section class="perch"><header class="bar"><button class="round" data-do="home" aria-label="Back to your cats">${I.back}</button></header>${won.length ? wonHTML(won) : `<div class="bedbox" role="img" aria-label="${hostToday().name} the cat, with your new words in its fur"></div>`}</section>
    <section class="shelf"><h2 class="big">${title}</h2>${quiz && n ? `<p class="lead">${plural(n, "new word", "new words")}</p>` : ""}
    ${S.missed.length ? `<h3>Back tomorrow</h3><div class="strips">${S.missed.map(by).filter(Boolean).map(c => `<button class="strip" data-word="${esc(c.id)}">${esc(c.fr)}</button>`).join("")}</div>` : ""}
    <div class="gorow"><button class="go" data-do="home">Done</button>${left ? `<button class="again" data-do="more">${S.coll === "review" ? "Mistakes " + left : "Another " + (quiz ? QUIZ : S.coll === "all" ? 20 : Math.min(goal(), S.coll === "today" ? 99 : cardsOf(S.coll).length))}</button>` : ""}</div></section></div>`);
  if (!won.length) { S.bed = { words: furWords(known), cards: [], lit: S.woven }; $(".bedbox").append(bedCanvas); drawBed(); }
}

/* ============================================================ TAGS */
const wonLine = f => f.gold ? `You know all of ${collName(f.id)}` : `${catOf(f.id).name} is out of the box`;
/* the moment a cat comes out: the cat, and its tag swinging in front */
function wonHTML(won) {
  const f = won[0], more = won.slice(1);
  return `<div class="won" role="status" style="--card:${catOf(f.id).card}"><div class="pop"><canvas class="wonCat" data-cat="${f.id}:all" aria-hidden="true"></canvas><canvas class="wonTag" data-tag="${f.id}" data-gold="${f.gold ? 1 : 0}" aria-hidden="true"></canvas></div><h2 class="big">${esc(wonLine(f))}</h2><p class="lead">${esc(f.gold ? catOf(f.id).name + ", gold tag" : collName(f.id) + ", silver tag")}</p>${more.length ? `<div class="also">${more.map(tagButton).join("")}</div>` : ""}</div>`;
}
const tagButton = f => `<button class="tagged" data-tagged="${f.id}" aria-label="${esc(catOf(f.id).name)}, ${f.gold ? "gold" : "silver"} tag, ${esc(collName(f.id))}"><canvas data-tag="${f.id}" data-gold="${f.gold ? 1 : 0}" aria-hidden="true"></canvas></button>`;
function tagsWonSheet(first) {
  const won = S.fresh.splice(0), best = won.slice().sort((a, b) => b.gold - a.gold);
  if (won.length === 1) openSheet(wonHTML(won) + `<div class="gorow mid"><button class="go" data-do="close">Done</button></div>`, "party");
  else openSheet(`<h2 class="big">${plural(won.length, "cat is", "cats are")} out of the box</h2><p class="lead">${first ? "From words you already know" : ""}</p><div class="also">${best.map(tagButton).join("")}</div><div class="gorow mid"><button class="go" data-do="close">Done</button></div>`, "party");
}
/* a tag you don't have yet is only its outline */
function outlineTag(c) { const cat = catOf(c.dataset.shape); draw(c, (g, w) => { g.scale(w / 100, w / 100); g.translate(4, 4); g.scale(.92, .92); g.strokeStyle = getComputedStyle(c).color; g.globalAlpha = .6; g.lineWidth = 4.4; g.setLineDash([5, 5]); g.beginPath(); TAG_SHAPES[cat.tag](g); if (!/cross|flower/.test(cat.tag)) g.closePath(); g.stroke(); g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; g.fill(); g.globalCompositeOperation = "source-over"; }); }
function drawTags() {
  const list = collectionOrder(S.prefs).map(c => c.id); if (S.mine.length) list.unshift("mine"); const has = list.filter(tagOf), not = list.filter(id => !tagOf(id)), gold = has.filter(id => tagOf(id)[1]).length;
  const item = id => { const t = tagOf(id), [k, n] = countOf(id), left = outAt(n) - k, cat = catOf(id); return `<button class="tagitem" data-tagged="${id}" aria-label="${esc(cat.name)}, ${esc(collName(id))}. ${t ? (t[1] ? "Gold tag" : "Silver tag") : plural(left, "word", "words") + " to go"}">${t ? `<canvas data-tag="${id}" data-gold="${t[1] ? 1 : 0}" aria-hidden="true"></canvas>` : `<canvas data-shape="${id}" aria-hidden="true"></canvas>`}<b>${esc(collName(id))}</b>${t ? "" : `<span>${left} to go</span>`}</button>`; };
  put(`<div class="wall"><header class="bar"><button class="round" data-do="home" aria-label="Back to your cats">${I.back}</button><h1>Tags</h1><p class="tally"><b>${has.length}</b>/${list.length}${gold ? `<i></i><b>${gold}</b> gold` : ""}</p></header><div class="hooks">${has.map(item).join("")}${not.map(item).join("")}</div></div>`);
  document.querySelectorAll("canvas[data-shape]").forEach(outlineTag);
}
function tagSheet(id) {
  const t = tagOf(id), cat = catOf(id), [k, n] = countOf(id), left = outAt(n) - k;
  openSheet(`<div class="pop ${t ? "bare" : ""}" style="--card:${cat.card}">${t ? `<canvas class="held" data-tag="${id}" data-gold="${t[1] ? 1 : 0}" role="img" aria-label="${t[1] ? "Gold" : "Silver"} tag. Drag it to catch the light"></canvas>` : `<canvas class="wonCat" data-cat="${id}:box" aria-hidden="true"></canvas>`}</div>
    <div class="named"><h2 class="big" lang="fr">${esc(cat.name)}</h2><button class="round" data-say="${esc(cat.name)}" aria-label="Hear ${esc(cat.name)}">${I.voice}</button></div><p class="lead">${esc(cat.means)}</p>
    <p class="when">${t ? `${esc(collName(id))}, ${dateOf(t[0])}` : `${plural(left, "more word", "more words")} in ${esc(collName(id))} and ${esc(cat.name)} comes out`}</p>${t ? `<p class="when">${t[1] ? "Gold, " + dateOf(t[1]) : n - k > 0 ? plural(n - k, "more word", "more words") + " for gold" : ""}</p>` : ""}
    <div class="gorow"><button class="go" data-open="${id}">Practise</button></div>`);
  const h = $(".held"); if (!h) return; let d = null;
  h.onpointerdown = e => { d = { x: e.clientX, y: e.clientY, a: h.lx || 0, b: h.ly || 0 }; try { h.setPointerCapture(e.pointerId); } catch (_) {} };
  h.onpointermove = e => { if (!d) return; h.lx = d.a + (e.clientX - d.x) / 220; h.ly = d.b + (e.clientY - d.y) / 220; if (STILL) paintOne(h); else { h.style.transform = `perspective(700px) rotateY(${Math.max(-28, Math.min(28, (e.clientX - d.x) / 5))}deg) rotateX(${Math.max(-24, Math.min(24, (d.y - e.clientY) / 5))}deg)`; LIGHT.dirty = true; light(); } };
  h.onpointerup = h.onpointercancel = () => { d = null; h.style.transform = ""; };
}
/* ============================================================ ALL WORDS */
const FILTERS = [["all", "All"], ["warm", "On the way"], ["known", "Known"], ["new", "New"]];
function drawWords() {
  put(`<div class="words"><header class="bar"><button class="round" data-do="home" aria-label="Back to your cats">${I.back}</button><input id="find" type="search" placeholder="Français or English" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(S.find)}" aria-label="Find a word"><button class="round" data-do="add" aria-label="Add a word">${I.plus}</button></header>
    <div class="filters" role="group">${FILTERS.map(([id, t]) => `<button data-filter="${id}" aria-pressed="${S.filter === id}">${t}</button>`).join("")}</div><div class="list"></div></div>`);
  $("#find").oninput = e => { S.find = e.target.value; drawList(); }; drawList();
}
function drawList() {
  const f = norm(S.find.trim()), hit = c => (S.filter === "all" || state(c) === S.filter) && (!f || norm(c.fr + " " + c.en).includes(f)), order = [{ id: "mine", name: "My words" }].concat(collectionOrder(S.prefs)); let h = "", n = 0;
  for (const c of order) { const l = cardsOf(c.id).filter(hit); if (!l.length) continue; n += l.length; const b = catOf(c.id);
    h += `<section style="contain-intrinsic-size:auto ${l.length * 52 + 70}px"><div class="group"><canvas data-cat="${c.id}:head" aria-hidden="true"></canvas><h2>${esc(c.name)}</h2><button class="text" data-say="${esc(b.name)}" title="${esc(b.means)}">${esc(b.name)}</button></div>${l.map(x => `<button class="row" data-word="${esc(x.id)}"><b>${esc(x.fr)}</b><span>${esc(x.en)}</span><i class="${state(x)}" title="${{ new: "New", warm: "On the way", known: "Known" }[state(x)]}"></i></button>`).join("")}</section>`; }
  const el = $(".list"); el.innerHTML = n ? h : `<p class="none">${f ? `Nothing for “${esc(S.find)}”. <button class="text" data-do="add">Add it</button>` : "Nothing here yet."}</p>`; fillThumbs(el);
}

/* ============================================================ SHEETS */
let sheetBack = null;
function openSheet(html, cls = "") {
  const s = $("#sheet"); if (s.hidden) sheetBack = document.activeElement; s.innerHTML = `<div class="veil" data-do="close"></div><div class="paper ${cls}" role="dialog" aria-modal="true" tabindex="-1"><button class="round shut" data-do="close" aria-label="Close">${I.close}</button>${html}</div>`; s.hidden = false; fillThumbs(s); $(".paper").focus({ preventScroll: true });
}
function closeSheet(quiet) { const s = $("#sheet"); if (s.hidden) return; s.hidden = true; s.innerHTML = ""; if (!quiet && sheetBack && sheetBack.isConnected) sheetBack.focus({ preventScroll: true }); }

function wordSheet(c) {
  const w = S.nest.w[c.id], st = state(c), hint = spanishOn() ? hintFor(c) : "", d = w ? w[1] - today() : 0;
  const when = st === "new" ? "" : !w ? "Known" : (st === "known" ? "Yours for good. " : "") + (d <= 0 ? "Back today" : "Back " + (d === 1 ? "tomorrow" : "in " + back(d)));
  openSheet(`<div class="pop small-pop" style="--card:${catOf(c.deck).card}"><canvas class="hero" data-cat="${c.deck}:all" data-word="${esc(c.fr)}" aria-hidden="true"></canvas></div><h2 class="big">${esc(c.fr)}</h2><p class="lead">${esc(c.en)}</p>
    <div class="say"><button class="round" data-say="${esc(c.fr)}" aria-label="Hear it">${I.voice}</button><span>${esc(c.say || "")}</span></div>
    ${c.ex ? `<p class="ex">${esc(c.ex)}</p>` : ""}${c.exEn ? `<p>${esc(c.exEn)}</p>` : ""}${[c.g && !c.ruleId ? (c.g === "f" ? "feminine" : "masculine") : "", c.un, c.pl, c.adj && c.adj.join(", ")].filter(Boolean).length ? `<p class="forms">${esc([c.g ? (c.g === "f" ? "feminine" : "masculine") : "", c.un, c.pl, c.adj && c.adj.join(", ")].filter(Boolean).join(" · "))}</p>` : ""}${hint ? `<p class="hint">${esc(hint)}</p>` : ""}${when ? `<p class="when">${when}</p>` : ""}
    <div class="gorow">${d <= 0 && w ? "" : `<button class="again" data-today="${esc(c.id)}">Put in today's cards</button>`}${c.deck === "mine" ? `<button class="again" data-edit="${esc(c.id)}">Edit</button>` : ""}</div>`);
}
function ruleSheet(c) { const r = ruleFor(c); if (!r) return; openSheet(`<h2 class="big">${esc(r.title)}</h2><p>${esc(r.intro)}</p><dl class="rows">${r.rows.map(([a, b, e]) => `<div><dt>${esc(a)}</dt><dd><b>${esc(b)}</b><span>${esc(e)}</span></dd></div>`).join("")}</dl><p>${esc(r.note)}</p>`); }
function addSheet(id) {
  const c = S.mine.find(x => x.id === id) || { fr: S.screen === "words" && !id ? S.find : "", en: "", ex: "", exEn: "" };
  openSheet(`<h2 class="big">${id ? "Edit" : "Add a word"}</h2><form id="word"><label>Français<input id="w-fr" name="fr" required maxlength="60" autocomplete="off" autocapitalize="none" lang="fr" placeholder="la formation" value="${esc(c.fr)}"></label><label>English<input id="w-en" name="en" required maxlength="80" autocomplete="off" placeholder="training" value="${esc(c.en)}"></label><label>Example, if you have one<input id="w-ex" name="ex" maxlength="140" autocomplete="off" lang="fr" value="${esc(c.ex)}"></label><label>Example in English<input id="w-exen" name="exEn" maxlength="140" autocomplete="off" value="${esc(c.exEn)}"></label><div class="gorow"><button class="go">Save</button>${id ? `<button type="button" class="again" data-remove="${esc(id)}">Delete</button>` : ""}</div></form>`);
  const f = $("#word"); f.onsubmit = e => { e.preventDefault(); const v = n => f.elements[n].value.trim().replace(/\s+/g, " "); if (!v("fr") || !v("en")) return; const card = mineCard({ id: id || "mine-" + Date.now().toString(36), fr: v("fr"), en: v("en"), ex: v("ex"), exEn: v("exEn") }); S.mine = id ? S.mine.map(x => x.id === id ? card : x) : [card, ...S.mine]; saveMine(S.mine); closeSheet(); go(S.screen === "words" ? "words" : "home"); toast(id ? "Saved" : card.fr + " is in your cards"); };
  if (matchMedia("(pointer:fine)").matches) $("#w-fr").focus();
}

function statsSheet() {
  const days = S.prog.days, now = new Date(), mon = addDays(now, -((now.getDay() + 6) % 7)), t = today(), streak = streakOf(days), best = Math.max(streak, bestOf(days)), known = everything().filter(c => state(c) === "known").length, warm = everything().filter(c => state(c) === "warm").length;
  const ids = new Set(everything().map(c => c.id)), load = Array.from({ length: 7 }, (_, i) => Object.keys(S.nest.w).filter(id => ids.has(id) && (i ? S.nest.w[id][1] === t + i : S.nest.w[id][1] <= t)).length), top = Math.max(4, ...load), p = S.prefs || {};
  const acc = PRACTICE.accuracy(S.grammar, ALL), pick = (key, now, list) => `<div class="switch" role="group">${list.map(([v, l]) => `<button data-set="${key}:${v}" aria-pressed="${String(now) === String(v)}">${l}</button>`).join("")}</div>`;
  openSheet(`<h2 class="big">${plural(streak, "day", "days")}</h2>
    <div class="week">${["M", "T", "W", "T", "F", "S", "S"].map((l, i) => { const k = dayKey(addDays(mon, i)); return `<span class="${days.includes(k) ? "on" : ""} ${k === dayKey(now) ? "now" : ""}"><i></i>${l}</span>`; }).join("")}</div>
    <dl class="nums"><div><dt>Longest</dt><dd>${best}</dd></div><div><dt>Known</dt><dd>${known}</dd></div><div><dt>On the way</dt><dd>${warm}</dd></div><div><dt>Grammar</dt><dd>${acc.attempts ? Math.round(100 * acc.correct / acc.attempts) + "%" : "0%"}</dd></div></dl>
    <h3>Words coming back</h3><div class="load">${load.map((n, i) => `<div><b>${n || ""}</b><i style="height:${Math.round(n / top * 56) + 3}px"></i><span>${i ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][addDays(now, i).getDay()] : "Today"}</span></div>`).join("")}</div>
    <h3>Settings</h3><div class="sets"><label>Cards a day</label>${pick("goal", goal(), [[5, 5], [12, 12], [20, 20]])}<label>French</label>${pick("accent", p.accent || "qc", [["qc", "Quebec"], ["fr", "France"]])}<label>Spanish hints</label>${pick("es", spanishOn(), [[true, "On"], [false, "Off"]])}<label>Colour</label>${pick("hue", document.documentElement.dataset.hue, [["violet", "Violet"], ["clay", "Clay"], ["fern", "Fern"]])}<label>Look</label>${pick("look", p.look || "auto", [["auto", "Auto"], ["light", "Day"], ["dark", "Night"]])}</div>
    <div class="gorow small"><button class="again" data-do="save">Save a backup</button><button class="again" data-do="load">Load a backup</button><button class="again" data-do="redo">Redo setup</button><button class="again" data-do="reset">Forget known words</button></div><input id="file" type="file" accept=".json,application/json" hidden>`);
}
function backup() { return JSON.stringify({ app: "wordnest", v: 1, saved: dayKey(new Date()), progress: S.prog, nest: S.nest, mine: S.mine, prefs: S.prefs, grammar: S.grammar, cats: S.tags }); }
async function saveBackup() {
  const text = backup(), name = "wordnest-" + dayKey(new Date()) + ".json", file = typeof File === "function" ? new File([text], name, { type: "application/json" }) : null;
  if (file && matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === "AbortError") return; } }
  if (window.Capacitor || window.WN_PREVIEW) { try { await navigator.clipboard.writeText(text); toast("Backup copied. Paste it into a note."); } catch (e) { toast("Couldn't copy the backup here."); } return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function loadBackup(text) {
  try {
    const b = JSON.parse(text); if (b.app !== "wordnest" || !b.progress || typeof b.progress.m !== "object" || !Array.isArray(b.progress.days)) throw 0;
    localStorage.setItem(STORE, JSON.stringify({ m: b.progress.m, days: b.progress.days.filter(d => /^\d{4}-\d\d-\d\d$/.test(d)) })); if (b.nest) localStorage.setItem(NEST, JSON.stringify(b.nest)); if (Array.isArray(b.mine)) localStorage.setItem(MINE, JSON.stringify(b.mine)); if (b.prefs) savePrefs({ ...b.prefs, done: true }); if (b.grammar) PRACTICE.save(b.grammar); localStorage.removeItem(TAGS); if (b.cats) saveTags(b.cats);
    Object.assign(S, { prefs: loadPrefs(), prog: loadProgress(), nest: loadNest(), mine: loadMine(), grammar: PRACTICE.load(), tags: loadTags() || { t: {} }, fresh: [] }); applyLook(); go("home"); toast("Backup loaded");
  } catch (e) { toast("That file isn't a Wordnest backup."); }
}

/* ============================================================ FIRST VISIT */
const obSteps = o => ["welcome", "why", "level"].concat(o.level && o.level !== "new" ? ["check"] : []).concat(["goal", "accent"]);
function drawOnboard() { if (!S.ob) S.ob = { step: 0, why: "", level: "", goal: 12, accent: "qc", check: [], ci: 0, known: [] }; obDraw(); }
function obDraw() {
  const o = S.ob, name = obSteps(o)[o.step], ask = { why: ["What's it for?", WHY, "why"], level: ["How's your French?", LEVELS, "level"], goal: ["Cards a day?", GOALS.map(g => ({ id: g.id, title: String(g.id), sub: g.sub.split("· ")[1] })), "goal"], accent: ["Which French?", ACCENTS.map(a => ({ id: a.id, title: a.title })), "accent"] }[name];
  const bar = `<header class="bar study">${o.step ? `<button class="round" data-do="obback" aria-label="Back">${I.back}</button>` : `<span></span>`}<button class="text" data-do="obskip">Skip</button></header>`;
  if (ask) { if (stage) stage.clear(); const cats = { why: ["daily", "places", "work", "rules-questions"], level: ["grammar", "basics", "workwords"], accent: ["clothes", "rules-agreement"] }; setField(fieldOf());
    put(`<div class="sit ob">${bar}<h1>${ask[0]}</h1><div class="picks">${ask[1].map((x, i) => `<button data-ob="${ask[2]}:${x.id}" aria-pressed="${String(o[ask[2]]) === String(x.id)}">${name === "goal" ? `<span class="heap">${["food", "nature", "clothes"].slice(0, i + 1).map(d => `<i style="background:${CATS[d].card}"></i>`).join("")}</span>` : `<canvas data-cat="${cats[name][i]}:head" aria-hidden="true"></canvas>`}<b>${esc(x.title)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ""}</button>`).join("")}</div></div>`); return; }
  const c = name === "check" ? o.check[o.ci] : null; setField(fieldOf()); S.side = false;
  if (!$(".ob .stage")) { put(`<div class="sit ob">${bar}<h1></h1><div class="stage" tabindex="0" role="button"></div><footer class="acts"></footer></div>`); $(".stage").append(getStage().el); wireStage(getStage()); }
  $(".ob h1").textContent = c ? "Know this one?" : "Wordnest"; const el = $(".stage");
  $(".acts").innerHTML = c ? `<button class="again" data-do="obno">Not yet</button><button class="got" data-do="obyes">I know it</button>` : `<button class="go wide" data-do="obnext">Let's go</button>`;
  el.setAttribute("aria-label", (c ? c.fr : "Bonjour") + ". Turn the card.");
  getStage().show(c ? { ...sides(c), next: o.check.slice(o.ci + 1, o.ci + 3).map(x => catOf(x.deck).card) } : { cat: "basics", word: "bonjour", rank: "A", front: `<h2 class="big-word" data-most="56" lang="fr">Bonjour</h2>`, back: `<h2 class="big-word" data-most="56">Hello</h2>`, next: [CATS.nature.card, CATS.clothes.card] }, c && o.ci ? S.obDir : 0);
  el.onTurn = () => { S.side = !S.side; getStage().turn(S.side); }; el.onRate = good => c ? obAnswer(good) : obGo(1);
}
function obGo(d) { S.ob.step = Math.max(0, Math.min(obSteps(S.ob).length - 1, S.ob.step + d)); obDraw(); }
function obAnswer(k) { const o = S.ob; if (o.ci >= o.check.length) return; if (k) o.known.push(o.check[o.ci].id); getStage().leave(k ? 1 : -1); S.obDir = k ? -1 : 1; o.ci++; if (o.ci >= o.check.length) setTimeout(() => obGo(1), STILL ? 0 : 300); else obDraw(); }
function obPick(key, val) {
  const o = S.ob; o[key] = key === "goal" ? +val : val;
  if (key === "level" && val !== "new") { const lv = LEVELS.find(l => l.id === val); o.check = shuffle([].concat(...lv.pool.map(id => CARDS[id] || [])).filter(c => !S.prog.m[c.id])).slice(0, 10); o.ci = 0; o.known = []; }
  document.querySelectorAll("[data-ob]").forEach(b => b.setAttribute("aria-pressed", b.dataset.ob === key + ":" + val));
  setTimeout(() => key === "accent" ? obFinish() : obGo(1), STILL ? 0 : 220);
}
function obFinish() {
  const o = S.ob; S.prefs = { ...(S.prefs || {}), done: true, why: o.why || "curious", level: o.level || "new", goal: o.goal || 12, accent: o.accent || "qc" }; savePrefs(S.prefs);
  const m = { ...S.prog.m }; o.known.forEach(id => m[id] = 1); S.prog = { ...S.prog, m }; keep(); S.ob = null; go("home");
}
function obSkip() { if (!S.prefs) { S.prefs = { done: true, why: "curious", level: "new", goal: 12, accent: "qc" }; savePrefs(S.prefs); } S.ob = null; go("home"); }

/* ============================================================ BUTTONS AND KEYS */
let armed = 0;
const DO = {
  home: () => go("home"), words: () => { S.find = ""; S.filter = "all"; go("words"); }, stats: statsSheet, tags: () => go("tags"), turn: turnCard, start: () => openColl("today"), more: () => openColl(S.coll), close: () => closeSheet(), add: () => addSheet(),
  again: () => rate(false), got: () => rate(true), undo, voice: () => say(S.screen === "quiz" ? S.quiz[S.qi].card.fr : S.queue[0].card.fr), rule: () => ruleSheet(S.queue[0].card), flipmode: () => { S.mode = S.mode === "cards" ? "quiz" : "cards"; openColl(S.coll); },
  check: checkLine, next: nextQuestion, save: saveBackup, load: () => $("#file").click(), redo: () => { const p = S.prefs || {}; S.ob = { step: 1, why: p.why || "", level: "", goal: p.goal || 12, accent: p.accent || "qc", check: [], ci: 0, known: [] }; go("onboard"); },
  reset: b => { if (Date.now() - armed > 3500) { armed = Date.now(); b.textContent = "Tap again to forget " + Object.keys(S.prog.m).length; b.classList.add("warn"); return; } armed = 0; S.prog = { ...S.prog, m: {} }; S.nest = { w: {}, n: 0 }; S.tags = { t: {} }; saveTags(S.tags); S.fresh = []; keep(); go("home"); toast("Starting fresh. Your streak is kept."); },
  obnext: () => obGo(1), obback: () => obGo(-1), obskip: obSkip, obyes: () => obAnswer(true), obno: () => obAnswer(false)
};
document.addEventListener("click", e => {
  const b = e.target.closest("button,[data-do]"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.do) return DO[d.do](b); if (d.open) { closeSheet(true); return openColl(d.open); } if (d.tagged) return tagSheet(d.tagged); if (d.word) return wordSheet(everything().find(c => c.id === d.word)); if (d.say) return say(d.say); if (d.choose) return choose(+d.choose);
  if (d.pick) { S.picked.push(+d.pick); return drawAsk(); } if (d.drop) { if (!S.status) { S.picked = S.picked.filter(i => i !== +d.drop); drawAsk(); } return; }
  if (d.mode) { S.mode = d.mode; document.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x.dataset.mode === S.mode)); return; }
  if (d.filter) { S.filter = d.filter; document.querySelectorAll("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b)); return drawList(); }
  if (d.ob) { const [k, v] = d.ob.split(":"); return obPick(k, v); }
  if (d.set) { const [k, v] = d.set.split(":"), p = S.prefs = { ...(S.prefs || { done: true, why: "curious", level: "new", goal: 12, accent: "qc" }) }; p[k] = k === "goal" ? +v : k === "es" ? v === "true" : v; savePrefs(p); applyLook(); const y = $(".paper").scrollTop; if (S.screen === "home") { drawHome(); setField(null); } statsSheet(); $(".paper").scrollTop = y; return; }
  if (d.today) { const w = S.nest.w[d.today] || [S.prog.m[d.today] ? HATCH_AT : 0, 0, 0]; S.nest = { ...S.nest, w: { ...S.nest.w, [d.today]: [w[0], today(), w[2]] } }; keep(); closeSheet(); if (S.screen === "home") drawHome(); toast("In today's cards"); return; }
  if (d.edit) return addSheet(d.edit);
  if (d.remove) { if (!b.classList.contains("warn")) { b.classList.add("warn"); b.textContent = "Tap again to delete"; return; } S.mine = S.mine.filter(c => c.id !== d.remove); saveMine(S.mine); const m = { ...S.prog.m }, w = { ...S.nest.w }; delete m[d.remove]; delete w[d.remove]; S.prog = { ...S.prog, m }; S.nest = { ...S.nest, w }; keep(); return go(S.screen); }
});
document.addEventListener("change", e => { if (e.target.id === "file" && e.target.files[0]) { const r = new FileReader(); r.onload = () => loadBackup(r.result); r.readAsText(e.target.files[0]); } });
// keys: arrows again / got it, space turns, S speaks, Z undoes, R rule, 1 to 4 answer, Enter continues, Esc back
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key, hit = f => { e.preventDefault(); f(); }, open = !$("#sheet").hidden;
  if (open) { if (k === "Escape") hit(closeSheet); if (k === "Tab") { const f = [...$(".paper").querySelectorAll("button,input:not([hidden])")].filter(x => !x.disabled); const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) hit(() => f[e.shiftKey ? f.length - 1 : 0].focus()); } return; }
  if (/input|textarea/i.test(e.target.tagName)) { if (k === "Escape") hit(() => go("home")); return; }
  const onButton = e.target.closest && e.target.closest("button") && (k === "Enter" || k === " ");
  if (S.screen === "onboard") { const st = $(".stage"); if (!st) return; if (k === " " && !onButton) hit(st.onTurn); else if (k === "ArrowRight") hit(() => st.onRate(true)); else if (k === "ArrowLeft" && S.ob.step) hit(() => st.onRate(false)); return; }
  if (k === "Escape" && S.screen !== "home") return hit(() => go("home"));
  if (S.screen === "study") { if (k === "ArrowRight") hit(() => rate(true)); else if (k === "ArrowLeft") hit(() => rate(false)); else if ((k === " " || k === "Enter") && !onButton) hit(turnCard); else if (/^s$/i.test(k)) hit(DO.voice); else if (/^z$/i.test(k)) hit(undo); else if (/^r$/i.test(k)) hit(DO.rule); }
  if (S.screen === "quiz") { const q = S.quiz[S.qi]; if (/^[1-4]$/.test(k)) hit(() => choose(+k - 1)); else if (k === "Enter" && !onButton) hit(S.status ? nextQuestion : checkLine); else if (k === "Backspace" && q.bank && !S.status) hit(() => { S.picked.pop(); drawAsk(); }); else if (/^s$/i.test(k)) hit(DO.voice); }
});
let sizing; addEventListener("resize", () => { cancelAnimationFrame(sizing); sizing = requestAnimationFrame(() => { drawBed(); document.querySelectorAll("canvas[data-drawn]").forEach(c => drawCat(c)); document.querySelectorAll("canvas[data-shape]").forEach(outlineTag); if (stage && stage.el.isConnected) stage.wake(); shineOn(document); }); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (/study|quiz|onboard/.test(S.screen)) setField(fieldOf()); setTimeout(drawBed, 60); });

/* ---------- start ---------- */
function start() {
  applyLook(); if ("speechSynthesis" in window) speechSynthesis.getVoices();
  const boot = $("#atout-boot"), screen = $("#screen");
  const skipBoot = STILL || !boot || document.hidden;
  const finishBoot = () => { boot?.remove(); screen.removeAttribute("inert"); clearTimeout(window.atoutBootGuard); };
  if (skipBoot) finishBoot();
  else {
    // Keep this first surface stable if onboarding switches the field colour.
    boot.style.background = getComputedStyle(document.documentElement).getPropertyValue("--field").trim();
    screen.setAttribute("inert", "");
  }
  const ready = document.fonts && document.fonts.load ? Promise.all(["700 20px 'Averia Serif Libre'", "400 20px 'Averia Serif Libre'", "700 20px 'Albert Sans'", "700 20px 'Cat Mono'"].map(f => document.fonts.load(f))).catch(() => {}) : Promise.resolve();
  Promise.race([ready, new Promise(r => setTimeout(r, 1500))]).then(() => {
    go(S.prefs ? "home" : "onboard");
    if (skipBoot || !boot.isConnected || document.hidden) { finishBoot(); return; }
    try {
      const cat = CATS.mdj, art = buildCat(cat, { word: "merci" });
      // Same pink Chouchou from the Atout icon, mirrored like a court card.
      boot.querySelectorAll("canvas").forEach(c => draw(c, (g, w, h) => {
        g.save(); g.translate(6, 0); fitCat(g, art, w - 12, h - 5, { mood: "happy", floor: .94 }); g.restore();
      }));
      boot.classList.add("deal");
      setTimeout(() => {
        boot.classList.add("open");
        screen.removeAttribute("inert");
        setTimeout(finishBoot, 300);
      }, 1160);
    } catch (_) { finishBoot(); }
  });
}
start();
