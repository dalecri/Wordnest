/* ============================================================
   WORDNEST: words, quizzes and memory (no drawing in this file)
   ============================================================ */

/* ---------- KNOBS: change these first ---------- */
const COMES_BACK = [1, 3, 10, 30, 90]; // days before a word returns: after a miss, then after the 1st, 2nd, 3rd right answer, then a last check
const HATCH_AT = 4;                    // right answers (on different days) before a word is yours for good
const OUT_AT = 10;                     // words to know before a section's cat comes out of its box and you get its tag
const QUIZ = 10;                       // questions in one quiz
const VOICE_SPEED = .82;               // 1 is normal talking speed

/* Hints for Spanish speakers. "g" = the gender flips, "faux" = looks like a Spanish word but isn't.
   Add your own: the French word exactly as on the card, then the hint. */
const SPANISH = {
  "la mer": "Spanish flips it: el mar.", "le lait": "Spanish flips it: la leche.", "le sang": "Spanish flips it: la sangre.",
  "le nuage": "Spanish flips it: la nube.", "le nez": "Spanish flips it: la nariz.", "la dent": "Spanish flips it: el diente.",
  "le sel": "Spanish flips it: la sal.", "la minute": "Spanish flips it: el minuto.", "le fruit": "Spanish flips it: la fruta.",
  "attendre": "It means esperar, not atender.", "entendre": "It means oír, not entender.", "demander": "It means pedir or preguntar, not demandar.",
  "le sol": "It means suelo, not sol.", "le gâteau": "It means pastel, not gato.", "large": "It means ancho, not largo.",
  "j'ai faim": "Like tengo hambre: avoir, not être.", "j'ai soif": "Like tengo sed: avoir, not être.", "il fait beau": "Like hace buen tiempo: faire, not être."
};

// time words come without a gender in the word list, so it is spelled out here
const GENDER_FIX = { "le temps":"m","le jour":"m","la journée":"f","la nuit":"f","la soirée":"f","la semaine":"f","le mois":"m","l'année":"f","l'an":"m","l'heure":"f","la minute":"f","la seconde":"f","la date":"f","le moment":"m","le début":"m","la fin":"f","le retard":"m","l'avance":"f","le rendez-vous":"m" };

/* ---------- 20 hand-made cards ---------- */
const CURATED = [
  {fr:"Bonjour", en:"Hello", type:"greeting", ipa:"/bɔ̃.ʒuʁ/", say:"bohn-ZHOOR", ex:"Bonjour, comment allez-vous ?", exEn:"Hello, how are you?"},
  {fr:"La mer", en:"The sea", type:"noun", g:"f", un:"une mer", pl:"les mers", rule:"+s", ipa:"/la mɛʁ/", say:"lah MEHR", trap:{k:"es", t:"Spanish flips it: el mar is masculine."}, ex:"On va à la mer cet été.", exEn:"We're going to the sea this summer."},
  {fr:"Merci", en:"Thank you", type:"courtesy", ipa:"/mɛʁ.si/", say:"mehr-SEE", ex:"Merci pour votre aide.", exEn:"Thank you for your help."},
  {fr:"Le journal", en:"The newspaper", type:"noun", g:"m", un:"un journal", pl:"les journaux", rule:"-al → -aux", ipa:"/lə ʒuʁ.nal/", say:"luh zhoor-NAL", ex:"Je lis le journal le matin.", exEn:"I read the newspaper in the morning."},
  {fr:"J'ai faim", en:"I'm hungry", type:"literally: I have hunger", ipa:"/ʒe fɛ̃/", say:"zhay FAN (nasal)", trap:{k:"es", t:"Like tengo hambre: French uses avoir, not être."}, ex:"J'ai faim. On mange ?", exEn:"I'm hungry. Shall we eat?"},
  {fr:"Le lait", en:"Milk", type:"noun", g:"m", un:"du lait", pl:"", rule:"", ipa:"/lə lɛ/", say:"luh LEH", trap:{k:"es", t:"Spanish flips it: la leche is feminine."}, ex:"Un café au lait, s'il vous plaît.", exEn:"A coffee with milk, please."},
  {fr:"À gauche", en:"To the left", type:"direction", ipa:"/a ɡoʃ/", say:"ah GOHSH", ex:"La gare est à gauche.", exEn:"The station is on the left."},
  {fr:"La couleur", en:"The colour", type:"noun", g:"f", un:"une couleur", pl:"les couleurs", rule:"+s", ipa:"/la ku.lœʁ/", say:"lah koo-LUHR", trap:{k:"es", t:"Spanish flips it: el color is masculine."}, ex:"Quelle est ta couleur préférée ?", exEn:"What's your favourite colour?"},
  {fr:"Je voudrais…", en:"I would like…", type:"polite request", ipa:"/ʒə vu.dʁɛ/", say:"zhuh voo-DREH", ex:"Je voudrais un thé.", exEn:"I would like a tea."},
  {fr:"Fier / fière", en:"Proud", type:"adjective", adj:["fier","fière","fiers","fières"], ipa:"/fjɛʁ/", say:"FYEHR (both forms)", note:"Same sound, different spelling.", ex:"Elle est fière de son travail.", exEn:"She's proud of her work."},
  {fr:"L'addition", en:"The bill", type:"noun", g:"f", un:"une addition", pl:"les additions", rule:"+s", ipa:"/la.di.sjɔ̃/", say:"lah-dee-SYOHN", trap:{k:"faux", t:"At a restaurant it's the bill (la cuenta), not just maths."}, ex:"L'addition, s'il vous plaît.", exEn:"The bill, please."},
  {fr:"Le bateau", en:"The boat", type:"noun", g:"m", un:"un bateau", pl:"les bateaux", rule:"-eau → -eaux", ipa:"/lə ba.to/", say:"luh bah-TOH", ex:"Le bateau part à midi.", exEn:"The boat leaves at noon."},
  {fr:"Il fait beau", en:"The weather is nice", type:"weather", ipa:"/il fɛ bo/", say:"eel feh BOH", trap:{k:"es", t:"Like hace buen tiempo: faire, not être."}, ex:"Il fait beau aujourd'hui.", exEn:"The weather is nice today."},
  {fr:"La dent", en:"The tooth", type:"noun", g:"f", un:"une dent", pl:"les dents", rule:"+s", ipa:"/la dɑ̃/", say:"lah DAHN", trap:{k:"es", t:"Spanish flips it: el diente is masculine."}, ex:"J'ai mal à une dent.", exEn:"I have a toothache."},
  {fr:"Demain", en:"Tomorrow", type:"time", ipa:"/də.mɛ̃/", say:"duh-MAN (nasal)", ex:"À demain !", exEn:"See you tomorrow!"},
  {fr:"Attendre", en:"To wait", type:"verb", aux:"avoir", pp:"attendu", fut:"attendr-", ipa:"/a.tɑ̃dʁ/", say:"ah-TAHN-dr", trap:{k:"faux", t:"Means esperar, not atender. To attend is assister à."}, ex:"J'attends le bus depuis vingt minutes.", exEn:"I've been waiting for the bus for twenty minutes."},
  {fr:"Je comprends", en:"I understand", type:"verb · comprendre", aux:"avoir", pp:"compris", fut:"comprendr-", ipa:"/ʒə kɔ̃.pʁɑ̃/", say:"zhuh kohm-PRAHN", ex:"Oui, je comprends.", exEn:"Yes, I understand."},
  {fr:"D'accord", en:"Okay / Agreed", type:"everyday phrase", ipa:"/da.kɔʁ/", say:"dah-KOR", ex:"D'accord, à demain.", exEn:"Okay, see you tomorrow."},
  {fr:"La réunion", en:"The meeting", type:"noun", g:"f", un:"une réunion", pl:"les réunions", rule:"+s", ipa:"/la ʁe.y.njɔ̃/", say:"lah ray-ew-NYOHN", ex:"La réunion commence à neuf heures.", exEn:"The meeting starts at nine."},
  {fr:"Bonne journée", en:"Have a good day", type:"farewell", g:"f", un:"une journée", note:"bonne agrees with journée (f).", ipa:"/bɔn ʒuʁ.ne/", say:"bun zhoor-NAY", ex:"Merci, bonne journée !", exEn:"Thank you, have a good day!"}
];

const GRAMMAR = window.WN_GRAMMAR || { rules: {}, collections: [], cards: [] };
const PRACTICE = window.WN_RULE_PRACTICE;

// ---------- collections ----------
// collection names, in the order the home page shows them
const COLLECTIONS = [
  { id: "mdj",          name: "Hand-picked" },
  { id: "basics",       name: "First words" },
  { id: "daily",        name: "Everyday life" },
  { id: "out",          name: "Out & about" },
  { id: "work",         name: "At work" },
  { id: "people",       name: "People & family" },
  { id: "home",         name: "Home" },
  { id: "food",         name: "Food & drink" },
  { id: "body",         name: "Body & health" },
  { id: "clothes",      name: "Clothes" },
  { id: "places",       name: "Places & travel" },
  { id: "nature",       name: "Nature & weather" },
  { id: "time",         name: "Time & calendar" },
  { id: "adjectives",   name: "Adjectives & colours" },
  { id: "adverbs",      name: "Adverbs" },
  { id: "verbs",        name: "Everyday verbs" },
  { id: "grammar",      name: "Small words" },
  { id: "workwords",    name: "Work & study" },
  { id: "numbers",      name: "Numbers" },
  { id: "conjugations", name: "Être & avoir" },
  ...GRAMMAR.collections
];

// ---------- card helpers ----------
function genderOf(type){ return /^masculine noun/.test(type) ? "m" : /^feminine noun/.test(type) ? "f" : ""; }
function kindLabel(d){
  const t = d.type || "";
  if(d.ruleId) return "Grammar rule";
  if(d.g) return d.g === "f" ? "Feminine noun" : "Masculine noun";
  if(/^pronoun/.test(t)) return "Small word";
  if(/^plural noun/.test(t)) return "Plural noun";
  if(/noun/.test(t)) return "Noun";
  if(/^adjective/.test(t)) return "Adjective";
  if(/^adverb/.test(t)) return "Adverb";
  if(/^(être|avoir)/.test(t)) return "Conjugation";
  if(/^verb/.test(t) || d.aux) return "Verb";
  if(/^number/.test(t)) return "Number";
  return "Expression";
}
function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const k = Math.floor(Math.random()*(i+1)); [a[i],a[k]] = [a[k],a[i]]; } return a; }
function norm(s){ return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""); }
// split the example so the word being learned can be highlighted (matches on a short stem so "attendre" finds "attends")
function highlight(d){
  const ex = d.ex || "", words = d.fr.replace(/…/g,"").split(/[\s/']+/).filter(w => w.length > 1);
  const last = norm(words[words.length - 1] || ""), key = last.slice(0, Math.max(3, Math.min(5, last.length - 1))), n = norm(ex);
  const at = key ? n.indexOf(key) : -1;
  if(at < 0) return { pre: ex, hit: "", post: "" };
  let s = at, e = at + key.length;
  while(s > 0 && /[\p{L}]/u.test(ex[s-1])) s--;
  while(e < ex.length && /[\p{L}]/u.test(ex[e])) e++;
  return { pre: ex.slice(0, s), hit: ex.slice(s, e), post: ex.slice(e) };
}

// ---------- data ----------
const VOCAB = window.WN_VOCAB || { categories: [], cards: [] };
const CARDS = {};   // collection id -> cards
COLLECTIONS.forEach(c => { CARDS[c.id] = []; });
CURATED.forEach((d, i) => CARDS.mdj.push({ ...d, id: "mdj" + i, deck: "mdj" }));
VOCAB.cards.forEach(d => {
  const list = CARDS[d.deck]; if(!list) return;
  list.push({ ...d, g: genderOf(d.type) || GENDER_FIX[d.fr] || "" });
});
GRAMMAR.cards.forEach(d => {
  CARDS[d.deck].push({ ...d });
});
// Offer a related rule alongside ordinary vocabulary cards too.
function ruleFor(card){
  if(card.ruleId) return GRAMMAR.rules[card.ruleId];
  if(/\b(?:ne|pas|jamais)\b|n['’]/.test(card.ex || "")) return GRAMMAR.rules.negatives;
  const text = card.fr + " " + (card.ex || "");
  if(/(?:beaucoup|combien|pas)\s+d(?:e\b|['’])|(?:mange|bois|boit|manger|boire)\s+(?:du\b|des\b|de la\b|de l['’])/i.test(text)) return GRAMMAR.rules.quantity;
  if(/(?:^|\s)(?:(?:au|aux|à la)\s|à l['’])/i.test(text)) return GRAMMAR.rules.a;
  if(/(?:^|\s)(?:(?:du|des|de la)\s|de l['’])/i.test(text)) return GRAMMAR.rules.de;
  if(/\?/.test(card.ex || "")) return /\b(?:qui|quand|pourquoi|comment|combien|quel|quelle|quels|quelles)\b|où|qu['’]est-ce/i.test(text) ? GRAMMAR.rules.questionWords : GRAMMAR.rules.questions;
  if(card.g || /^adjective/.test(card.type || "")) return GRAMMAR.rules.agreement;
  if(/^(verb|être|avoir)/.test(card.type || "") || card.aux) return GRAMMAR.rules.verbs;
  return null;
}
const ALL = [].concat(...COLLECTIONS.map(c => CARDS[c.id]));

// ---------- quiz ----------
const ARTICLE = /^(le |la |les |l'|l’|un |une )/i;
function bare(fr){ return fr.replace(ARTICLE, "").replace(/…/g, "").trim(); }
function meanings(en){ return en.toLowerCase().split(/[\/;(),]/).map(s => s.replace(/^to /, "").trim()).filter(Boolean); }
function sameMeaning(a, b){ const x = meanings(a.en); return meanings(b.en).some(m => x.includes(m)); }
function capLike(word, model){ return /^\p{Lu}/u.test(model) ? word.charAt(0).toUpperCase() + word.slice(1) : word; }
// sentence -> word tiles: trailing punctuation dropped, elisions (l'orange, J'ai) stay one tile
function tilesOf(ex){ return ex.trim().replace(/\s*[.!?…]+$/, "").split(/\s+/).filter(Boolean); }
function pickOthers(pool, card, n, test){
  const out = [], seen = new Set();
  for(const c of shuffle(pool)){
    if(out.length >= n) break;
    if(c.id === card.id || sameMeaning(c, card) || !test(c)) continue;
    // some words are in two collections: never offer the same one twice
    if(seen.has(norm(bare(c.fr))) || seen.has(norm(c.en))) continue;
    seen.add(norm(bare(c.fr))); seen.add(norm(c.en)); out.push(c);
  }
  return out;
}
const FORMATS = {
  gender: {
    label: "Gender",
    ok: c => !!c.g && ARTICLE.test(c.fr) && !/^les /i.test(c.fr),
    make: c => ({ prompt: bare(c.fr), sub: c.en, ask: "Is it le or la?", big: true,
      options: [{ t: "le", note: "masculine", ok: c.g === "m" }, { t: "la", note: "feminine", ok: c.g === "f" }],
      reveal: c.fr })
  },
  fill: {
    label: "Fill the blank",
    ok: c => !!c.ex && !!highlight(c).hit,
    make: (c, pool) => {
      const h = highlight(c), kind = kindLabel(c);
      let others = pickOthers(pool, c, 3, o => kindLabel(o) === kind && norm(bare(o.fr)) !== norm(h.hit));
      if(others.length < 3) others = others.concat(pickOthers(pool, c, 3 - others.length, o => !others.some(x => norm(bare(x.fr)) === norm(bare(o.fr))) && norm(bare(o.fr)) !== norm(h.hit)));
      const opts = shuffle([{ t: h.hit, ok: true }].concat(others.map(o => ({ t: capLike(bare(o.fr).toLowerCase(), h.hit), ok: false }))));
      return { prompt: h.pre + "____" + h.post, sub: c.exEn || "", ask: "Pick the missing word", big: false, options: opts, reveal: c.ex };
    }
  },
  build: {
    label: "Build the sentence",
    ok: c => !!c.ex && !!c.exEn && tilesOf(c.ex).length >= 3 && tilesOf(c.ex).length <= 8,
    make: (c, pool) => {
      const target = tilesOf(c.ex), have = new Set(target.map(norm));
      const decoys = [];
      for(const o of shuffle(pool)){
        if(decoys.length >= 2) break;
        if(o.id === c.id || !o.ex) continue;
        const w = shuffle(tilesOf(o.ex)).find(t => t.length > 1 && !/[,;:]/.test(t) && !have.has(norm(t)) && !decoys.includes(t.toLowerCase()));
        if(w) decoys.push(w.toLowerCase());
      }
      return { prompt: c.exEn, sub: "", ask: "Build it in French", big: false, target,
        bank: shuffle(target.concat(decoys)).map((t, i) => ({ t, i })), reveal: c.ex };
    }
  },
  mc: {
    label: "Meaning",
    ok: c => true,
    make: (c, pool) => {
      const toEn = Math.random() < .6, others = pickOthers(pool, c, 3, () => true);
      const opts = shuffle([{ t: toEn ? c.en : c.fr, ok: true }].concat(others.map(o => ({ t: toEn ? o.en : o.fr, ok: false }))));
      return toEn
        ? { prompt: c.fr, sub: c.say || c.ipa || "", ask: "What does it mean?", big: true, options: opts, speak: true, reveal: c.fr + " = " + c.en }
        : { prompt: c.en, sub: "", ask: "How do you say it in French?", big: true, options: opts, reveal: c.en + " = " + c.fr };
    }
  }
};
const ROTATION = ["gender", "fill", "build", "mc", "fill", "build", "gender", "mc", "build", "fill"];
function makeRuleQuestion(card, variant = 0){
  const exercises = [card.exercise, ...(card.exercise.variants || [])], e = exercises[variant];
  return { card, variant, kind: "rule", label: "Apply the rule", prompt: e.prompt,
    sub: e.hint || "", ask: "Choose the correct form", big: false,
    options: shuffle([{ t: e.answer, ok: true }, ...e.wrong.map(t => ({ t, ok: false }))]),
    reveal: e.ex || card.ex, explanation: e.explanation };
}
function makeQuiz(cards, pool){
  return cards.map((c, i) => {
    if(c.exercise) return makeRuleQuestion(c);
    let kind = ROTATION[i % ROTATION.length];
    if(!FORMATS[kind].ok(c)) kind = shuffle(Object.keys(FORMATS).filter(k => FORMATS[k].ok(c)))[0];
    return { card: c, kind, label: FORMATS[kind].label, ...FORMATS[kind].make(c, pool) };
  });
}

// ---------- saved progress (this device only) ----------
// ---------- preferences (set during onboarding, editable from the streak sheet) ----------
const PREFS = "wordnest.prefs.v1";
function loadPrefs(){ try { const p = JSON.parse(localStorage.getItem(PREFS)); if(p && p.done) return p; } catch(e) {} return null; }
function savePrefs(p){ try { localStorage.setItem(PREFS, JSON.stringify(p)); } catch(e) {} }
const WHY = [
  { id: "life",    title: "Everyday life", sub: "Living, shopping and chatting in Quebec",
    order: ["daily","basics","food","home","people","out","time","places","numbers","clothes","body"] },
  { id: "travel",  title: "Travel",        sub: "Getting around, eating out, asking for help",
    order: ["basics","out","places","food","numbers","time","nature","daily","clothes"] },
  { id: "work",    title: "Work or a language test", sub: "Writing, connectors and solid grammar",
    order: ["grammar","conjugations","verbs","workwords","work","adverbs","adjectives","time"] },
  { id: "curious", title: "Just curious",  sub: "A little French, a little every day", order: [] }
];
const LEVELS = [
  { id: "new",   title: "Brand new",     sub: "Start from the very first words" },
  { id: "some",  title: "Some basics",   sub: "I know greetings and a few words",
    pool: ["basics","daily","food","people","home","numbers"] },
  { id: "good",  title: "Comfortable",   sub: "I can hold a simple conversation",
    pool: ["verbs","adverbs","adjectives","grammar","workwords","time"] }
];
const GOALS = [
  { id: 5,  title: "5 cards",  sub: "Light · about 2 minutes" },
  { id: 12, title: "12 cards", sub: "Steady · about 5 minutes" },
  { id: 20, title: "20 cards", sub: "Intense · about 8 minutes" }
];
const ACCENTS = [
  { id: "qc", title: "Quebec French", sub: "Canadian voice, déjeuner · dîner · souper" },
  { id: "fr", title: "France French", sub: "European voice and usage" }
];
function isQuebec(c){ return /\(canada\)|quebec|in canada/i.test(c.en + " " + (c.type || "")); }
function collectionOrder(prefs){
  const why = WHY.find(w => w.id === (prefs && prefs.why));
  if(!why || !why.order.length) return COLLECTIONS;
  const first = why.order.map(id => COLLECTIONS.find(c => c.id === id)).filter(Boolean);
  return first.concat(COLLECTIONS.filter(c => !why.order.includes(c.id)));
}

const STORE = "wordnest.progress.v2";
function loadProgress(){ try { const p = JSON.parse(localStorage.getItem(STORE)); if(p && p.m && p.days) return p; } catch(e) {} return { m: {}, days: [] }; }
function saveProgress(p){ try { localStorage.setItem(STORE, JSON.stringify(p)); } catch(e) {} }
function dayKey(d){ return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
function addDays(d, n){ const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function streakOf(days){
  const set = new Set(days); let d = new Date(), n = 0;
  if(!set.has(dayKey(d))) d = addDays(d, -1);
  while(set.has(dayKey(d))){ n++; d = addDays(d, -1); }
  return n;
}
function bestOf(days){
  const sorted = [...new Set(days)].sort(); let best = 0, run = 0, prev = null;
  sorted.forEach(k => { const d = new Date(k + "T12:00"); run = prev && dayKey(addDays(prev, 1)) === k ? run + 1 : 1; best = Math.max(best, run); prev = d; });
  return best;
}


/* ============================================================
   MEMORY: when each word comes back
   progress.m  = words you last got right (same as the first Wordnest)
   nest.w      = id -> [right answers in a row, day it returns, last day seen]
   Both live only on this device.
   ============================================================ */
const NEST = "wordnest.nest.v1", MINE = "wordnest.mine.v1", TAGS = "wordnest.cats.v1";
const today = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
function loadNest(){
  const out = { w: {}, n: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(NEST)); if(!s || typeof s.w !== "object") return out;
    for(const id in s.w){ const v = s.w[id]; if(Array.isArray(v) && v.length === 3 && v.every(Number.isFinite)) out.w[id] = [Math.max(0, Math.min(HATCH_AT, v[0])), v[1], v[2]]; }
    out.n = Number.isFinite(s.n) ? s.n : 0;
  } catch(e) {}
  return out;
}
function saveNest(n){ try { localStorage.setItem(NEST, JSON.stringify(n)); } catch(e) {} }
function loadMine(){ try { const l = JSON.parse(localStorage.getItem(MINE)); return Array.isArray(l) ? l.filter(c => c && c.id && c.fr && c.en).map(mineCard) : []; } catch(e) { return []; } }
function mineCard(c){
  const fr = String(c.fr), g = c.g || (/^(le|un) /i.test(fr) ? "m" : /^(la|une) /i.test(fr) ? "f" : "");
  return { id: String(c.id), fr, en: String(c.en), ex: String(c.ex || ""), exEn: String(c.exEn || ""), type: g ? "" : "my word", g, deck: "mine" };
}
function saveMine(l){ try { localStorage.setItem(MINE, JSON.stringify(l.map(({ id, fr, en, ex, exEn, g }) => ({ id, fr, en, ex, exEn, g })))); } catch(e) {} }

// "new" never answered · "warm" on its way · "known" for good (or learned in the first Wordnest)
function stateOf(id, prog, nest){
  const w = nest.w[id]; if(w && w[0] < HATCH_AT) return "warm";
  return prog.m[id] ? "known" : w ? "warm" : "new";
}
// what one answer does to a word. peeked = looked at the English first. slipped = missed earlier in this sitting.
function answer(id, good, prog, nest, { peeked = false, slipped = false, day = today() } = {}){
  const was = stateOf(id, prog, nest), w = nest.w[id], n = w ? w[0] : 0;
  let step, due, hatched = false;
  if(!good){ step = 0; due = day + COMES_BACK[0]; }
  else if(slipped){ step = 1; due = day + COMES_BACK[0]; }
  else if(was === "known"){ step = HATCH_AT; due = day + COMES_BACK[HATCH_AT]; }
  else if(w && w[1] > day){ step = n; due = w[1]; if(!step){ step = 1; due = day + COMES_BACK[1]; } } // practised early: nothing to gain yet
  else { step = was === "new" && !peeked ? 2 : n + 1; due = day + COMES_BACK[Math.min(step, HATCH_AT)]; hatched = step >= HATCH_AT; }
  const m = { ...prog.m }; if(good) m[id] = 1; else delete m[id];
  return { prog: { ...prog, m }, nest: { ...nest, w: { ...nest.w, [id]: [Math.min(step, HATCH_AT), due, day] } }, hatched, days: due - day };
}
// today's cards: what is due first, then new words from the collections that suit you
function todaysCards({ prog, nest, prefs, mine, size, day = today() }){
  const byId = {}; ALL.concat(mine).forEach(c => byId[c.id] = c);
  const due = Object.keys(nest.w).filter(id => byId[id] && nest.w[id][1] <= day).sort((a, b) => nest.w[a][1] - nest.w[b][1] || nest.w[a][0] - nest.w[b][0]);
  const list = due.slice(0, size).map(id => byId[id]);
  // words learned in the first Wordnest have no return date yet, so two of them drop by each day
  const old = Object.keys(prog.m).filter(id => byId[id] && !nest.w[id]);
  for(let i = 0; i < Math.min(2, old.length) && list.length < size; i++){ const c = byId[old[(day * 7 + i * 13) % old.length]]; if(!list.includes(c)) list.push(c); }
  const seen = new Set(ALL.concat(mine).filter(c => stateOf(c.id, prog, nest) !== "new").map(c => norm(c.fr))); list.forEach(c => seen.add(norm(c.fr)));
  const fresh = [...mine]; collectionOrder(prefs).filter(c => !c.id.startsWith("rules-")).forEach(c => fresh.push(...CARDS[c.id]));
  // take turns between the first four collections so a sitting is never all one kind
  const lanes = {}; for(const c of fresh){ if(stateOf(c.id, prog, nest) !== "new" || seen.has(norm(c.fr))) continue; seen.add(norm(c.fr)); (lanes[c.deck] = lanes[c.deck] || []).push(c); }
  // comfortable already? then skip the je, tu, il order and mix the harder words in
  if(prefs && prefs.level === "good") for(const k in lanes) if(k !== "mine") lanes[k].sort((a, b) => mixUp(a.id, day) - mixUp(b.id, day));
  const L = Object.values(lanes); let row = 0;
  while(list.length < size && L.some(l => l.length)){ const wide = L.filter(l => l.length).slice(0, 4), l = wide[row++ % wide.length]; list.push(l.shift()); }
  return { list, due: due.length };
}
/* ============================================================
   CATS AND TAGS: which sections have been unlocked
   Nothing is ever locked away: every section can be opened from the first day. What gets unlocked is its cat.
   tags.t = section -> [day the cat came out (silver), day every word was known (gold, 0 = not yet)]
   A tag you earned stays yours, even when a word slips later.
   ============================================================ */
function loadTags(){
  try { const s = JSON.parse(localStorage.getItem(TAGS)); if(s && typeof s.t === "object"){ const t = {}; for(const id in s.t){ const v = s.t[id]; if(Array.isArray(v) && Number.isFinite(v[0])) t[id] = [v[0], Number.isFinite(v[1]) ? v[1] : 0]; } return { t }; } } catch(e) {}
  return null;
}
function saveTags(x){ try { localStorage.setItem(TAGS, JSON.stringify(x)); } catch(e) {} }
const outAt = total => total >= 5 ? Math.min(OUT_AT, total) : OUT_AT;
// counts = section -> [words known, words in it]. Gives back the tags and the ones that are new
function earnTags(tags, counts, day = today()){
  const t = { ...(tags ? tags.t : {}) }, fresh = [];
  for(const id in counts){
    const [known, total] = counts[id]; if(!total) continue; const had = t[id], all = known >= total && total >= 5;
    if(!had && known >= outAt(total)) { t[id] = [day, all ? day : 0]; fresh.push({ id, gold: all }); }
    else if(had && !had[1] && all) { t[id] = [had[0], day]; fresh.push({ id, gold: true }); }
  }
  return { tags: { t }, fresh };
}
function mixUp(id, day){ let h = 7 + (Math.floor(day / 7) | 0); for(let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619); return h >>> 0; }
function hintFor(c){ return c.trap ? c.trap.t : SPANISH[c.fr.toLowerCase().replace(/’/g, "'")] || ""; }
