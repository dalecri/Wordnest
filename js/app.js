const CURATED = [
  {fr:"Bonjour", en:"Hello", type:"greeting", ipa:"/bɔ̃.ʒuʁ/", say:"bohn-ZHOOR", ex:"Bonjour, comment allez-vous ?", exEn:"Hello, how are you?", p:["#f5aa84","#ff7256","#0b310c","#3c7918","#ffe0bd"]},
  {fr:"La mer", en:"The sea", type:"noun", g:"f", un:"une mer", pl:"les mers", rule:"+s", ipa:"/la mɛʁ/", say:"lah MEHR", trap:{k:"es", t:"Spanish flips it: el mar is masculine."}, ex:"On va à la mer cet été.", exEn:"We're going to the sea this summer.", p:["#7fd3e8","#1c7fa6","#062334","#0e4f6b","#c8f3ff"]},
  {fr:"Merci", en:"Thank you", type:"courtesy", ipa:"/mɛʁ.si/", say:"mehr-SEE", ex:"Merci pour votre aide.", exEn:"Thank you for your help.", p:["#83f8b4","#11b6ab","#00336c","#0062a2","#c9ffc8"]},
  {fr:"Le journal", en:"The newspaper", type:"noun", g:"m", un:"un journal", pl:"les journaux", rule:"-al → -aux", ipa:"/lə ʒuʁ.nal/", say:"luh zhoor-NAL", ex:"Je lis le journal le matin.", exEn:"I read the newspaper in the morning.", p:["#e8d9b0","#a88a4a","#2b2112","#5e4a25","#fff1c9"]},
  {fr:"J'ai faim", en:"I'm hungry", type:"literally: I have hunger", ipa:"/ʒe fɛ̃/", say:"zhay FAN (nasal)", trap:{k:"es", t:"Like tengo hambre: French uses avoir, not être."}, ex:"J'ai faim. On mange ?", exEn:"I'm hungry. Shall we eat?", p:["#f4a0b8","#de0759","#36051e","#790937","#f6c3f0"]},
  {fr:"Le lait", en:"Milk", type:"noun", g:"m", un:"du lait", pl:"", rule:"", ipa:"/lə lɛ/", say:"luh LEH", trap:{k:"es", t:"Spanish flips it: la leche is feminine."}, ex:"Un café au lait, s'il vous plaît.", exEn:"A coffee with milk, please.", p:["#f3e9d6","#c9b48f","#3a2c1c","#7a6242","#fff6e6"]},
  {fr:"À gauche", en:"To the left", type:"direction", ipa:"/a ɡoʃ/", say:"ah GOHSH", ex:"La gare est à gauche.", exEn:"The station is on the left.", p:["#428bff","#005ff1","#0b1016","#1c3026","#80daff"]},
  {fr:"La couleur", en:"The colour", type:"noun", g:"f", un:"une couleur", pl:"les couleurs", rule:"+s", ipa:"/la ku.lœʁ/", say:"lah koo-LUHR", trap:{k:"es", t:"Spanish flips it: el color is masculine."}, ex:"Quelle est ta couleur préférée ?", exEn:"What's your favourite colour?", p:["#ffb3e1","#c443a8","#2a0b2e","#6d1f73","#ffe0a8"]},
  {fr:"Je voudrais…", en:"I would like…", type:"polite request", ipa:"/ʒə vu.dʁɛ/", say:"zhuh voo-DREH", ex:"Je voudrais un thé.", exEn:"I would like a tea.", p:["#ffc987","#f3933b","#58201d","#a43c2e","#ffe8a7"]},
  {fr:"Fier / fière", en:"Proud", type:"adjective", adj:["fier","fière","fiers","fières"], ipa:"/fjɛʁ/", say:"FYEHR (both forms)", note:"Same sound, different spelling.", ex:"Elle est fière de son travail.", exEn:"She's proud of her work.", p:["#ffd27a","#e2861b","#3d1a05","#8a3f0e","#fff0c2"]},
  {fr:"L'addition", en:"The bill", type:"noun", g:"f", un:"une addition", pl:"les additions", rule:"+s", ipa:"/la.di.sjɔ̃/", say:"lah-dee-SYOHN", trap:{k:"faux", t:"At a restaurant it's the bill (la cuenta), not just maths."}, ex:"L'addition, s'il vous plaît.", exEn:"The bill, please.", p:["#db8bf0","#7455de","#18082b","#34205c","#ffa48d"]},
  {fr:"Le bateau", en:"The boat", type:"noun", g:"m", un:"un bateau", pl:"les bateaux", rule:"-eau → -eaux", ipa:"/lə ba.to/", say:"luh bah-TOH", ex:"Le bateau part à midi.", exEn:"The boat leaves at noon.", p:["#9ad0ff","#3b6fd6","#0b1638","#223f8a","#dff1ff"]},
  {fr:"Il fait beau", en:"The weather is nice", type:"weather", ipa:"/il fɛ bo/", say:"eel feh BOH", trap:{k:"es", t:"Like hace buen tiempo: faire, not être."}, ex:"Il fait beau aujourd'hui.", exEn:"The weather is nice today.", p:["#b8f1de","#43cbb6","#003f43","#07695b","#e7f5bb"]},
  {fr:"La dent", en:"The tooth", type:"noun", g:"f", un:"une dent", pl:"les dents", rule:"+s", ipa:"/la dɑ̃/", say:"lah DAHN", trap:{k:"es", t:"Spanish flips it: el diente is masculine."}, ex:"J'ai mal à une dent.", exEn:"I have a toothache.", p:["#e6e1f5","#9c93c9","#221c3a","#4d4577","#fbf8ff"]},
  {fr:"Demain", en:"Tomorrow", type:"time", ipa:"/də.mɛ̃/", say:"duh-MAN (nasal)", ex:"À demain !", exEn:"See you tomorrow!", p:["#e9f3a0","#b8c165","#253c11","#427044","#ffecd2"]},
  {fr:"Attendre", en:"To wait", type:"verb", aux:"avoir", pp:"attendu", fut:"attendr-", ipa:"/a.tɑ̃dʁ/", say:"ah-TAHN-dr", trap:{k:"faux", t:"Means esperar, not atender. To attend is assister à."}, ex:"J'attends le bus depuis vingt minutes.", exEn:"I've been waiting for the bus for twenty minutes.", p:["#b6e3c3","#4f9a6f","#0f2a1b","#2a5c3f","#e9ffe0"]},
  {fr:"Je comprends", en:"I understand", type:"verb · comprendre", aux:"avoir", pp:"compris", fut:"comprendr-", ipa:"/ʒə kɔ̃.pʁɑ̃/", say:"zhuh kohm-PRAHN", ex:"Oui, je comprends.", exEn:"Yes, I understand.", p:["#a2b2cb","#8b83af","#1e2435","#42465d","#e4e1cf"]},
  {fr:"D'accord", en:"Okay / Agreed", type:"everyday phrase", ipa:"/da.kɔʁ/", say:"dah-KOR", ex:"D'accord, à demain.", exEn:"Okay, see you tomorrow.", p:["#ffbbb3","#e67588","#592047","#8b295d","#fff1ce"]},
  {fr:"La réunion", en:"The meeting", type:"noun", g:"f", un:"une réunion", pl:"les réunions", rule:"+s", ipa:"/la ʁe.y.njɔ̃/", say:"lah ray-ew-NYOHN", ex:"La réunion commence à neuf heures.", exEn:"The meeting starts at nine.", p:["#ff5735","#e6070c","#100313","#4d0024","#ffb778"]},
  {fr:"Bonne journée", en:"Have a good day", type:"farewell", g:"f", un:"une journée", note:"bonne agrees with journée (f).", ipa:"/bɔn ʒuʁ.ne/", say:"bun zhoor-NAY", ex:"Merci, bonne journée !", exEn:"Thank you, have a good day!", p:["#54053a","#8d0028","#0b0414","#270317","#f04431"]}
];

const GRAMMAR = window.WN_GRAMMAR || { rules: {}, collections: [], cards: [] };
const PRACTICE = window.WN_RULE_PRACTICE;

// ---------- collections ----------
// collection names; each card on the home page also shows a sample French word as a chip
const COLLECTIONS = [
  { id: "mdj",          name: "Daily picks" },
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
const SWATCHES = ["#cdb4f5","#dff07a","#4b5fd6","#f2683a","#8fe0c0","#f5a3c7","#8cc8f5","#f6d873","#ff8a7a","#b9d39b","#a993f0","#7fd1d8"];
const SESSION = 12;

const G = { m:{ label:"masculin", ink:"#b9d98a" }, f:{ label:"féminin", ink:"#f4b77a" } };

// ---------- colour helpers ----------
function hexToRgb(h){ const n = parseInt(h.slice(1,7),16); return [n>>16&255, n>>8&255, n&255]; }
function lum(hex){
  const ch = hexToRgb(hex).map(v => { v/=255; return v<=.03928 ? v/12.92 : Math.pow((v+.055)/1.055,2.4); });
  return .2126*ch[0] + .7152*ch[1] + .0722*ch[2];
}
function mix(a, b, t){ const x = hexToRgb(a), y = hexToRgb(b); return "#" + x.map((v,i) => Math.round(v + (y[i]-v)*t).toString(16).padStart(2,"0")).join(""); }
// lift a colour toward white until it's light enough for dark text on top
function lighten(c, minLum){ let t = 0, out = c; while(lum(out) < minLum && t < .95){ t += .08; out = mix(c, "#ffffff", t); } return out; }
function toHsl(hex){
  let [r,g,b] = hexToRgb(hex).map(v => v/255); const mx = Math.max(r,g,b), mn = Math.min(r,g,b), l = (mx+mn)/2;
  if(mx === mn) return [0,0,l];
  const d = mx-mn, s = l > .5 ? d/(2-mx-mn) : d/(mx+mn);
  const h = mx === r ? (g-b)/d + (g<b?6:0) : mx === g ? (b-r)/d + 2 : (r-g)/d + 4;
  return [h*60, s, l];
}
function hsl(h, s, l){
  const k = n => (n + h/30) % 12, a = s * Math.min(l, 1-l);
  const f = n => l - a * Math.max(-1, Math.min(k(n)-3, 9-k(n), 1));
  return "#" + [f(0),f(8),f(4)].map(v => Math.round(v*255).toString(16).padStart(2,"0")).join("");
}
// a five-stop palette (same shape as the hand-made CURATED ones) drifting around a collection's colour
function paletteFor(hex, i){
  const [h0, s0] = toHsl(hex), h = (h0 + ((i*47) % 36) - 18 + 360) % 360, s = Math.max(.5, s0);
  return [hsl(h,s,.68), hsl(h,s,.52), hsl(h,s*.8,.16), hsl(h,s*.75,.30), hsl((h+20)%360,s,.86)];
}
// pastel card surface: pale top-left, richer bottom-right
// dark glow card: the word's colour pools at the top and sinks into near-black, with a second soft orb low on the right
function glowFor(p, dim){
  const k = dim ? .55 : 1, a = h => h + Math.round(255 * k).toString(16).padStart(2, "0");
  return "radial-gradient(120% 75% at 30% -10%, " + a(lighten(p[0], .32)) + " 0%, " + p[0] + "00 62%)," +
         "radial-gradient(70% 55% at 95% 105%, " + a(p[1]) + " 0%, " + p[1] + "00 70%)," +
         "radial-gradient(60% 45% at 15% 75%, " + p[3] + "aa 0%, " + p[3] + "00 75%)," +
         "linear-gradient(180deg, " + mix(p[2], "#000000", .2) + " 0%, #0b0b0e 85%)";
}
// ring glow, like the reference tiles: a deep inner colour in the middle, a brighter second hue around the
// edges, and a soft blend between them (plus an inset glow set in the markup)
function ringFor(p, opts){
  const o = opts || {}, [h, s] = toHsl(p[1]), sat = Math.max(.55, s);
  const inner = hsl((h + 38) % 360, sat * .9, .14), mid = hsl((h + 18) % 360, sat, .3), edge = hsl(h, sat, o.dim ? .42 : .58);
  const shape = o.wide ? "ellipse 70% 95% at 50% 55%" : "ellipse 78% 72% at 50% 48%";
  return "radial-gradient(" + shape + ", " + inner + " 0%, " + inner + " 38%, " + mid + " 66%, " + edge + " 100%)";
}
function edgeOf(p){ const [h, s] = toHsl(p[1]); return hsl(h, Math.max(.55, s), .62); }
function paperFor(p){
  const top = lighten(mix(p[4], "#ffffff", .45), .78), bot = lighten(p[0], .42);
  return "linear-gradient(155deg, " + top + " 0%, " + mix(top, bot, .45) + " 48%, " + bot + " 100%)";
}
function artFor(p){
  return "radial-gradient(70% 55% at 22% 14%, " + p[4] + "cc 0%, " + p[4] + "00 62%)," +
         "radial-gradient(62% 48% at 78% 86%, " + p[2] + "e6 0%, " + p[2] + "00 70%)," +
         "radial-gradient(52% 44% at 46% 52%, " + p[3] + " 0%, " + p[3] + "00 78%)," + p[1];
}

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
function fitSize(text){ const longest = Math.max(...text.split(/\s+/).map(w => w.length)); return Math.max(30, Math.min(56, Math.floor(290 / (longest * .6)))) + "px"; }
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
COLLECTIONS.forEach((c, ci) => { c.color = c.color || SWATCHES[ci % SWATCHES.length]; CARDS[c.id] = []; });
CURATED.forEach((d, i) => CARDS.mdj.push({ ...d, id: "mdj" + i, deck: "mdj" }));
VOCAB.cards.forEach(d => {
  const list = CARDS[d.deck]; if(!list) return;
  const coll = COLLECTIONS.find(c => c.id === d.deck);
  list.push({ ...d, g: genderOf(d.type), p: paletteFor(coll.color, list.length) });
});
GRAMMAR.cards.forEach(d => {
  const coll = COLLECTIONS.find(c => c.id === d.deck), list = CARDS[d.deck];
  list.push({ ...d, p: paletteFor(coll.color, list.length) });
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
const QUIZ = 10;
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
    out.push(c);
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
      if(others.length < 3) others = others.concat(pickOthers(pool, c, 3 - others.length, o => !others.includes(o) && norm(bare(o.fr)) !== norm(h.hit)));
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
const ONB_COLORS = ["#a993f0", "#8cc8f5", "#f6d873", "#8fe0c0", "#f5a3c7", "#ff8a7a"];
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

// tablet (iPad mini/Air portrait) and up get the grid home and wider study column
const WIDE_MIN = 700;
// keyboard hints only make sense with a mouse/trackpad, not on touch tablets
const FINE_POINTER = typeof matchMedia !== "undefined" && matchMedia("(pointer:fine)").matches;

class Component extends DCLogic {
  constructor(props){
    super(props);
    this.state = {
      wide: typeof window !== "undefined" && window.innerWidth >= WIDE_MIN, vw: typeof window !== "undefined" ? window.innerWidth : 400, vh: typeof window !== "undefined" ? window.innerHeight : 800,
      prefs: loadPrefs(), ob: { step: 0, why: "", level: "", goal: 12, accent: "qc", check: [], ci: 0, peek: false },
      screen: loadPrefs() ? "home" : "onboard", coll: "mdj", session: [], idx: 0, done: 0, history: [],
      revealed: false, showEx: true, panelTab: "example", stats: false, confirmReset: false, noAudio: false,
      mode: "cards", quiz: [], qi: 0, picked: [], status: "", results: [], flip: 0, prog: loadProgress(), grammarStats: PRACTICE.load()
    };
    this.cardRef = React.createRef(); this.panelRef = React.createRef(); this.btnRef = React.createRef();
    this.noRef = React.createRef(); this.yesRef = React.createRef(); this.obCardRef = React.createRef();
    this.drag = null; this.flying = false; this.raf = 0;
  }
  componentDidMount(){
    this.syncPanel();
    // desktop: track the window width for the wider layouts, and listen for keyboard shortcuts
    this.onResize = () => { if(this.rz) return; this.rz = requestAnimationFrame(() => { this.rz = 0; const w = window.innerWidth, h = window.innerHeight; if(w !== this.state.vw || h !== this.state.vh) this.setState({ wide: w >= WIDE_MIN, vw: w, vh: h }); }); };
    window.addEventListener("resize", this.onResize);
    window.addEventListener("keydown", this.onKey);
    // Chrome loads voices asynchronously; ask early so they're ready by the first tap
    if("speechSynthesis" in window) speechSynthesis.getVoices();
  }
  componentDidUpdate(){ this.syncPanel(); }
  componentWillUnmount(){ window.removeEventListener("resize", this.onResize); window.removeEventListener("keydown", this.onKey); }

  // keyboard: ← again, → got it, space flip, ↓/↑ show/hide example, S speak, Z undo, 1–4 answer, Enter continue, Esc back
  onKey = (e) => {
    if(e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test((e.target && e.target.tagName) || "")) return;
    const s = this.state, k = e.key, hit = (fn) => { e.preventDefault(); fn(); };
    if(s.stats){ if(k === "Escape") hit(this.closeStats); return; }
    if(s.screen === "onboard"){
      const step = this.obSteps(s.ob)[s.ob.step];
      if(step === "check"){ if(k === "ArrowRight") hit(this.obKnow); else if(k === "ArrowLeft") hit(this.obNotYet); else if(k === " ") hit(this.obPeek); }
      else if(step === "welcome" && k === "Enter") hit(this.obNext);
      return;
    }
    if(s.screen === "done"){ if(k === "Enter" && !s.empty) hit(this.again12); else if(k === "Escape") hit(this.goHome); return; }
    if(s.screen !== "study") return;
    if(k === "Escape") return hit(this.goHome);
    if(s.mode === "quiz"){
      const q = s.quiz[s.qi]; if(!q) return;
      if(/^[1-4]$/.test(k) && q.options && q.options[+k - 1]) return hit(() => this.choose(+k - 1));
      if(k === "Enter") return hit(s.status ? this.next : this.check);
      if(k === "Backspace" && q.bank && s.picked.length) return hit(() => this.dropTile(s.picked[s.picked.length - 1]));
      return;
    }
    if(k === "ArrowRight") hit(this.gotIt);
    else if(k === "ArrowLeft") hit(this.again);
    else if(k === " " || k === "Enter") hit(() => this.setState(t => ({ revealed: !t.revealed })));
    else if(k === "ArrowDown" || k === "ArrowUp"){ const show = k === "ArrowDown"; hit(() => { this.placePanel(show ? 1 : 0, true); if(show !== s.showEx) this.setState({ showEx: show }); }); }
    else if(k === "s" || k === "S") hit(() => this.speak());
    else if(k === "z" || k === "Z") hit(this.undo);
  };
  // the runtime doesn't pass previous state, so remember what was last applied to the panel
  syncPanel(){
    const key = this.state.showEx + "|" + this.state.screen + "|" + this.state.mode + "|" + this.state.panelTab + "|" + this.state.idx;
    if(key === this.lastPanel) return;
    const same = this.lastScreen === this.state.screen + this.state.mode;
    this.lastPanel = key; this.lastScreen = this.state.screen + this.state.mode;
    this.placePanel(this.state.showEx ? 1 : 0, same);
  }

  card(){ return this.state.session[this.state.idx] || ALL[0]; }

  say(word){
    const text = word.replace(/…/g,"").trim();
    const fr = (this.state.prefs && this.state.prefs.accent === "fr") ? "fr-FR" : "fr-CA";
    // In the Capacitor app, speak through the native TTS plugin (Android's WebView has no speechSynthesis)
    const cap = window.Capacitor;
    if(cap && cap.isNativePlatform && cap.isNativePlatform() && cap.registerPlugin){
      if(!this.tts) this.tts = cap.registerPlugin("TextToSpeech");
      // fall back to the other French when the device has no voice for the chosen one
      const other = fr === "fr-CA" ? "fr-FR" : "fr-CA";
      this.tts.isLanguageSupported({ lang: fr })
        .then(r => this.tts.speak({ text, lang: r && r.supported === false ? other : fr, rate: .82 }))
        .catch(err => console.warn("WordNest TTS:", err));
      return;
    }
    // some Android browsers (Arc and others built on WebView) have no speech at all
    if(!("speechSynthesis" in window)){
      clearTimeout(this.noAudioTimer);
      this.setState({ noAudio: true });
      this.noAudioTimer = setTimeout(() => this.setState({ noAudio: false }), 3500);
      return;
    }
    // Chrome on Android can drop an utterance spoken straight after cancel(), so only cancel when busy
    if(speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = fr; u.rate = .82;
    // Android names voices fr_CA rather than fr-CA
    const norm = l => (l || "").replace("_", "-").toLowerCase();
    const voices = speechSynthesis.getVoices(), v = voices.find(v => norm(v.lang) === fr.toLowerCase()) || voices.find(v => norm(v.lang).startsWith("fr"));
    if(v) u.voice = v;
    u.onerror = e => console.warn("WordNest speech:", e.error);
    speechSynthesis.speak(u);
  }
  speak = (e) => { if(e) e.stopPropagation(); this.say(this.card().fr); };

  // ---- sessions ----
  open(id){
    if(id === "review") return this.openReview();
    clearTimeout(this.nextTimer);
    this.setState({ panelTab: id.startsWith("rules-") ? "rule" : "example", showEx: true });
    const m = this.state.prog.m;
    let pool;
    // Daily picks and Shuffle all skip mastered words entirely; other collections top up with them for review
    if(id === "all") pool = shuffle(ALL.filter(c => !m[c.id])).slice(0, 20);
    else if(id === "mdj") pool = shuffle(CARDS.mdj.filter(c => !m[c.id])).slice(0, this.goal());
    else {
      const cards = CARDS[id];
      pool = shuffle(cards.filter(c => !m[c.id])).concat(shuffle(cards.filter(c => m[c.id]))).slice(0, this.goal());
    }
    if(!pool.length) return this.setState({ screen: "done", coll: id, empty: true, stats: false });
    if(this.state.mode === "quiz"){
      const src = id === "all" ? ALL : CARDS[id];
      const quiz = makeQuiz(pool.slice(0, QUIZ), src);
      clearTimeout(this.nextTimer);
      return this.setState(s => ({ screen: "study", empty: false, coll: id, quiz, qi: 0, picked: [], status: "", results: [], flip: 1 - s.flip, stats: false }));
    }
    this.setState(s => ({ screen: "study", empty: false, coll: id, session: pool, idx: 0, done: 0, history: [], revealed: false, flip: 1 - s.flip, stats: false }));
  }
  setCards = () => { if(this.state.coll === "review") return; if(this.state.mode !== "cards"){ this.state.mode = "cards"; this.setState({ mode: "cards" }); this.open(this.state.coll); } };
  setQuiz = () => { if(this.state.mode !== "quiz"){ this.state.mode = "quiz"; this.setState({ mode: "quiz" }); this.open(this.state.coll); } };

  toggleExample = () => this.setState(s => ({ showEx: !s.showEx }));
  showExample = () => this.setState({ panelTab: "example", showEx: true });
  showRule = () => this.setState({ panelTab: "rule", showEx: true });

  openReview = () => {
    clearTimeout(this.nextTimer);
    const cards = PRACTICE.queue(this.state.grammarStats, ALL).slice(0, QUIZ);
    if(!cards.length) return this.setState({ screen: "home" });
    const quiz = cards.map(c => makeRuleQuestion(c, PRACTICE.nextVariant(this.state.grammarStats, c)));
    this.setState(s => ({ screen: "study", mode: "quiz", coll: "review", quiz, qi: 0,
      picked: [], status: "", results: [], empty: false, stats: false, flip: 1 - s.flip }));
  };

  // ---- quiz ----
  q(){ return this.state.quiz[this.state.qi]; }
  choose(i){
    const q = this.q(); if(!q || this.state.status) return;
    this.finish(!!q.options[i].ok, [i]);
  }
  pickTile(i){ if(this.state.status) return; this.setState(s => s.picked.includes(i) ? null : { picked: s.picked.concat(i) }); }
  dropTile(i){ if(this.state.status) return; this.setState(s => ({ picked: s.picked.filter(p => p !== i) })); }
  check = () => {
    const q = this.q(); if(!q || this.state.status || !this.state.picked.length) return;
    const said = this.state.picked.map(i => norm(q.bank.find(b => b.i === i).t)).join(" ");
    this.finish(said === q.target.map(norm).join(" "), this.state.picked);
  };
  finish(ok, picked){
    const q = this.q();
    this.setState(s => {
      const m = { ...s.prog.m };
      if(ok) m[q.card.id] = 1; else delete m[q.card.id];
      const prog = { ...s.prog, m }; saveProgress(prog);
      const grammarStats = q.kind === "rule"
        ? PRACTICE.record(s.grammarStats, q.card.id, q.variant, ok, s.coll === "review") : s.grammarStats;
      if(q.kind === "rule") PRACTICE.save(grammarStats);
      return { status: ok ? "right" : "wrong", picked, prog, grammarStats, results: s.results.concat(ok) };
    });
    if(ok && q.kind !== "rule") this.nextTimer = setTimeout(this.next, 900);
  }
  next = () => {
    clearTimeout(this.nextTimer);
    const s = this.state;
    if(!s.status) return;
    if(s.qi + 1 >= s.quiz.length){
      const k = dayKey(new Date()), days = s.prog.days.includes(k) ? s.prog.days : s.prog.days.concat(k).slice(-400);
      const prog = { ...s.prog, days }; saveProgress(prog);
      return this.setState({ screen: "done", prog });
    }
    this.setState(t => ({ qi: t.qi + 1, picked: [], status: "", flip: 1 - t.flip }));
  };
  speakQ = (e) => { if(e) e.stopPropagation(); const q = this.q(); if(q) this.say(q.card.fr); };
  goal(){ return (this.state.prefs && this.state.prefs.goal) || SESSION; }
  shuffleAll = () => this.open("all");

  // ---- onboarding ----
  obSteps(ob){ return ["welcome", "why", "level"].concat(ob.level && ob.level !== "new" ? ["check"] : []).concat(["goal", "accent"]); }
  obGo(delta){ this.setState(s => { const steps = this.obSteps(s.ob), i = Math.max(0, Math.min(steps.length - 1, s.ob.step + delta)); return { ob: { ...s.ob, step: i } }; }); }
  obNext = () => this.obGo(1);
  obBack = () => this.obGo(-1);
  obPick(key, val){
    if(this.obTimer) return;
    this.setState(s => {
      const ob = { ...s.ob, [key]: val };
      if(key === "level" && val !== "new"){
        const lv = LEVELS.find(l => l.id === val), pool = [].concat(...lv.pool.map(id => CARDS[id] || []));
        ob.check = shuffle(pool.filter(c => !s.prog.m[c.id])).slice(0, 10); ob.ci = 0; ob.peek = false; ob.known = [];
      }
      return { ob };
    });
    // brief pause so the choice visibly lands, then move on (the last step finishes)
    this.obTimer = setTimeout(() => { this.obTimer = 0; key === "accent" ? this.obFinish() : this.obNext(); }, 260);
  }
  obAnswer(known){
    const el = this.obCardRef.current, ob = this.state.ob, card = ob.check[ob.ci];
    if(!card || this.obFlying) return;
    this.obFlying = true;
    if(el){ el.style.transition = "transform .28s cubic-bezier(.5,0,.75,0), opacity .28s"; el.style.transform = "translate3d(" + (known ? 480 : -480) + "px,-20px,0) rotate(" + (known ? 14 : -14) + "deg)"; el.style.opacity = 0; }
    setTimeout(() => {
      this.setState(s => {
        const ob = { ...s.ob, ci: s.ob.ci + 1, peek: false, known: known ? s.ob.known.concat(card.id) : s.ob.known };
        return { ob };
      }, () => {
        if(el){ el.style.transition = "none"; el.style.transform = "none"; el.style.opacity = 1; }
        this.obFlying = false;
        if(this.state.ob.ci >= this.state.ob.check.length) this.obNext();
      });
    }, 280);
  }
  obKnow = () => this.obAnswer(true);
  obNotYet = () => this.obAnswer(false);
  obPeek = () => this.setState(s => ({ ob: { ...s.ob, peek: !s.ob.peek } }));
  obDown = (e) => { if(e.target.closest("button")) return; this.obDrag = { id: e.pointerId, x: e.clientX, dx: 0, moved: false }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch(err) {} };
  obMove = (e) => {
    const d = this.obDrag; if(!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.x; if(Math.abs(d.dx) > 8) d.moved = true;
    const el = this.obCardRef.current;
    if(el && d.moved){ el.style.transition = "none"; el.style.transform = "translate3d(" + d.dx + "px,0,0) rotate(" + (d.dx * .04) + "deg)"; }
  };
  obUp = (e) => {
    const d = this.obDrag; if(!d || d.id !== e.pointerId) return;
    this.obDrag = null;
    if(!d.moved) return this.obPeek();
    if(Math.abs(d.dx) > 80) return this.obAnswer(d.dx > 0);
    const el = this.obCardRef.current; if(el){ el.style.transition = "transform .4s cubic-bezier(.22,1,.36,1)"; el.style.transform = "none"; }
  };
  obFinish = () => {
    const ob = this.state.ob, prefs = { done: true, why: ob.why || "curious", level: ob.level || "new", goal: ob.goal || 12, accent: ob.accent || "qc" };
    savePrefs(prefs);
    const m = { ...this.state.prog.m }; (ob.known || []).forEach(id => { m[id] = 1; });
    const prog = { ...this.state.prog, m }; saveProgress(prog);
    const start = collectionOrder(prefs)[0];
    this.setState({ prefs, prog, mode: "cards" }, () => this.open(start.id));
  };
  obSkip = () => {
    const prefs = this.state.prefs || { done: true, why: "curious", level: "new", goal: 12, accent: "qc" };
    savePrefs(prefs); this.setState({ prefs, screen: "home" });
  };
  redoSetup = () => {
    const p = this.state.prefs || {};
    this.setState({ stats: false, screen: "onboard", ob: { step: 1, why: p.why || "", level: "", goal: p.goal || 12, accent: p.accent || "qc", check: [], ci: 0, peek: false, known: [] } });
  };
  again12 = () => this.open(this.state.coll);
  goHome = () => { clearTimeout(this.nextTimer); this.setState({ screen: "home", revealed: false }); };

  // ---- direct-to-DOM motion: drags and slides only touch transform/opacity, no re-render per frame ----
  placePanel(p, animate){
    const panel = this.panelRef.current, btn = this.btnRef.current;
    if(!panel) return;
    const h = panel.offsetHeight + 12, y = -(1 - p) * h;
    const t = animate ? "transform .45s cubic-bezier(.22,1,.36,1), opacity .35s cubic-bezier(.22,1,.36,1)" : "none";
    panel.style.transition = t; panel.style.transform = "translate3d(0," + y + "px,0)"; panel.style.opacity = p;
    if(btn){ btn.style.transition = t; btn.style.transform = "translate3d(0," + y + "px,0)"; }
  }
  moveCard(dx){
    const el = this.cardRef.current; if(!el) return;
    el.style.transition = "none";
    el.style.transform = "translate3d(" + dx + "px,0,0) rotate(" + Math.max(-16, Math.min(16, dx * .045)) + "deg)";
    const a = Math.min(1, Math.max(0, (Math.abs(dx) - 12) / 70));
    if(this.noRef.current) this.noRef.current.style.opacity = dx < 0 ? a : 0;
    if(this.yesRef.current) this.yesRef.current.style.opacity = dx > 0 ? a : 0;
  }
  resetCard(animate){
    const el = this.cardRef.current; if(!el) return;
    el.style.transition = animate ? "transform .45s cubic-bezier(.22,1,.36,1)" : "none";
    el.style.transform = "translate3d(0,0,0)"; el.style.opacity = 1;
    if(this.noRef.current) this.noRef.current.style.opacity = 0;
    if(this.yesRef.current) this.yesRef.current.style.opacity = 0;
  }

  rate(got){
    if(this.flying || this.state.screen !== "study") return;
    this.flying = true;
    const el = this.cardRef.current;
    if(el){
      el.style.transition = "transform .3s cubic-bezier(.5,0,.75,0), opacity .3s";
      el.style.transform = "translate3d(" + (got ? 560 : -560) + "px,-30px,0) rotate(" + (got ? 18 : -18) + "deg)";
      el.style.opacity = 0;
    }
    setTimeout(() => this.setState(s => {
      const card = s.session[s.idx], m = { ...s.prog.m }, had = !!m[card.id];
      if(got) m[card.id] = 1; else delete m[card.id];
      const done = s.done + 1, finished = done >= s.session.length;
      const days = finished && !s.prog.days.includes(dayKey(new Date())) ? s.prog.days.concat(dayKey(new Date())).slice(-400) : s.prog.days;
      const prog = { m, days };
      saveProgress(prog);
      return {
        prog, revealed: false, flip: 1 - s.flip,
        history: [{ idx: s.idx, done: s.done, id: card.id, had }, ...s.history].slice(0,5),
        idx: finished ? s.idx : s.idx + 1, done,
        screen: finished ? "done" : "study"
      };
    }, () => { this.resetCard(false); this.flying = false; }), 300);
  }
  again = () => this.rate(false);
  gotIt = () => this.rate(true);

  undo = () => this.setState(s => {
    if(!s.history.length) return null;
    const [h, ...rest] = s.history, m = { ...s.prog.m };
    if(h.had) m[h.id] = 1; else delete m[h.id];
    const prog = { ...s.prog, m }; saveProgress(prog);
    return { idx: h.idx, done: h.done, prog, history: rest, revealed: false, screen: "study", flip: 1 - s.flip };
  });

  openStats = () => this.setState({ stats: true });
  closeStats = () => { clearTimeout(this.resetTimer); this.setState({ stats: false, confirmReset: false }); };
  // two taps: the first arms it for a few seconds, the second wipes mastered words (streak days are kept)
  resetMastered = () => {
    clearTimeout(this.resetTimer);
    if(!this.state.confirmReset){
      this.setState({ confirmReset: true });
      this.resetTimer = setTimeout(() => this.setState({ confirmReset: false }), 3500);
      return;
    }
    this.setState(s => { const prog = { ...s.prog, m: {} }; saveProgress(prog); return { prog, confirmReset: false, history: [] }; });
  };

  // gestures: tap flips, drag down shows the example, drag up hides it, left = again, right = got it
  onDown = (e) => {
    if(this.flying || e.target.closest("button")) return;
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: "", dx: 0, dy: 0 };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch(err) {}
  };
  onMove = (e) => {
    const d = this.drag; if(!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.x; d.dy = e.clientY - d.y;
    if(!d.axis){
      if(Math.max(Math.abs(d.dx), Math.abs(d.dy)) < 8) return;
      d.axis = Math.abs(d.dx) > Math.abs(d.dy) ? "x" : "y";
    }
    if(this.raf) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0;
      const g = this.drag; if(!g) return;
      if(g.axis === "x") this.moveCard(g.dx);
      else {
        const h = (this.panelRef.current ? this.panelRef.current.offsetHeight : 100) + 12;
        this.placePanel(Math.max(0, Math.min(1, (this.state.showEx ? 1 : 0) + g.dy / h)), false);
      }
    });
  };
  onUp = (e) => {
    const d = this.drag; if(!d || d.id !== e.pointerId) return;
    this.drag = null;
    if(this.raf){ cancelAnimationFrame(this.raf); this.raf = 0; }
    if(d.axis === "x"){ if(Math.abs(d.dx) > 80) this.rate(d.dx > 0); else this.resetCard(true); return; }
    if(d.axis === "y"){
      const show = d.dy > 36 ? true : d.dy < -36 ? false : this.state.showEx;
      this.placePanel(show ? 1 : 0, true);
      if(show !== this.state.showEx) this.setState({ showEx: show });
      return;
    }
    this.setState(s => ({ revealed: !s.revealed }));
  };

  renderVals(){
    const s = this.state, m = s.prog.m;
    const masteredIn = list => list.filter(c => m[c.id]).length;

    // home: overlapping collection cards
    const ordered = collectionOrder(s.prefs), startId = s.prefs && s.prefs.why && s.prefs.why !== "curious" ? ordered[0].id : "";
    const colls = ordered.map((c, i) => {
      const list = CARDS[c.id], pal = paletteFor(c.color, 0);
      return {
        id: c.id,
        title: c.name, en: list[0] ? list[0].fr : "", count: list.length + (c.id.startsWith("rules-") ? " rules" : " words"),
        pct: Math.round(100 * masteredIn(list) / Math.max(1, list.length)) + "%",
        // same dark glow as the study cards, tuned for a short wide tile: colour pours in from the top-left
        bg: ringFor(pal, { wide: true }), edge: edgeOf(pal),
        fg: "#f4f1ec", line: "#ffffff2e", accent: lighten(pal[0], .45),
        arrowBg: "#ffffff1f", arrowFg: "#ffffff",
        z: i + 1, top: i && !s.wide ? "-30px" : "0", padB: s.wide ? "20px" : "46px", delay: (i * 28) + "ms",
        start: c.id === startId,
        open: () => this.open(c.id)
      };
    });
    const totalM = masteredIn(ALL), reviewCount = PRACTICE.queue(s.grammarStats, ALL).length;
    const grammarAccuracy = PRACTICE.accuracy(s.grammarStats, ALL);
    const accuracyLine = ({ attempts, correct }) => attempts ? Math.round(100 * correct / attempts) + "% accuracy · " + correct + "/" + attempts + " correct" : "No quiz answers yet";

    // study
    const d = this.card(), h = highlight(d), rule = ruleFor(d), sess = s.session, n = sess.length || 1;
    const nxt = k => sess.length ? sess[(s.idx + k) % sess.length] : d;
    const coll = COLLECTIONS.find(c => c.id === s.coll);
    const days = s.prog.days, today = new Date(), mon = addDays(today, -((today.getDay() + 6) % 7));
    const week = ["M","T","W","T","F","S","S"].map((label, i) => {
      const k = dayKey(addDays(mon, i)), done = days.includes(k), isToday = k === dayKey(today);
      return { label, done, fill: done ? "#24261f" : "#1a1a1d", ring: isToday ? "#cbd4a6" : "#ffffff0d",
               dot: done ? "#cbd4a6" : (isToday ? "#cbd4a666" : "#2e2e34") };
    });
    const streak = streakOf(days), best = Math.max(streak, bestOf(days));

    // quiz view
    const isReview = s.coll === "review", isQuiz = s.mode === "quiz", q = s.quiz[s.qi], qc = q ? q.card : d;
    const GOOD = "#77ce9c", BAD = "#f16b73";
    const qOptions = q && q.options ? q.options.map((o, i) => {
      const chosen = s.picked.includes(i), show = !!s.status;
      const bg = show && o.ok ? "#16271d" : show && chosen ? "#2a1416" : "#17171a";
      const bd = show && o.ok ? GOOD : show && chosen ? BAD : "#ffffff17";
      return { t: o.t, note: o.note || "", hasNote: !!o.note, bg, bd, fg: show && !o.ok && !chosen ? "#6d6d74" : "#eeeae7", pick: () => this.choose(i) };
    }) : [];
    const qSel = q && q.bank ? s.picked.map(i => ({ t: q.bank.find(b => b.i === i).t, drop: () => this.dropTile(i) })) : [];
    const qBank = q && q.bank ? q.bank.map(b => ({ t: b.t, vis: s.picked.includes(b.i) ? "hidden" : "visible", pick: () => this.pickTile(b.i) })) : [];
    const qn = s.quiz.length || 1;

    // onboarding view
    const ob = s.ob, steps = this.obSteps(ob), stepName = steps[ob.step] || "welcome";
    const tile = (list, key, sel) => list.map((o, i) => {
      const pal = paletteFor(ONB_COLORS[i % ONB_COLORS.length], 0), on = sel === o.id;
      return { title: o.title, sub: o.sub, bg: ringFor(pal, { wide: true }), edge: edgeOf(pal),
               ring: on ? "inset 0 0 0 2px #ffffffd0" : "inset 0 0 0 1px #ffffff1c", check: on ? 1 : 0,
               pick: () => this.obPick(key, o.id) };
    });
    const ck = ob.check[ob.ci] || ob.check[ob.check.length - 1] || ALL[0];
    const hour = new Date().getHours();

    return {
      isOnboard: s.screen === "onboard",
      obWelcome: stepName === "welcome", obWhy: stepName === "why", obLevel: stepName === "level",
      obCheck: stepName === "check", obGoal: stepName === "goal", obAccent: stepName === "accent",
      obCanBack: ob.step > 0, obBack: this.obBack, obNext: this.obNext, obSkip: this.obSkip,
      obDashes: steps.slice(1).map((_, i) => ({ bg: i < ob.step ? "#eeeae7" : "#ffffff1c", grow: i === ob.step - 1 ? 2 : 1 })),
      obWhyList: tile(WHY, "why", ob.why), obLevelList: tile(LEVELS, "level", ob.level),
      obGoalList: tile(GOALS, "goal", ob.goal), obAccentList: tile(ACCENTS, "accent", ob.accent),
      obCardRef: this.obCardRef, obDown: this.obDown, obMove: this.obMove, obUp: this.obUp,
      obKnow: this.obKnow, obNotYet: this.obNotYet,
      obWord: ob.peek ? ck.en : ck.fr, obWordSize: fitSize(ob.peek ? ck.en : ck.fr), obSide: ob.peek ? "EN" : "FR",
      obPaper: ringFor(ck.p), obEdge: edgeOf(ck.p), obIpa: ob.peek ? ck.fr : (ck.say || ck.ipa || ""),
      obCheckDashes: ob.check.map((_, i) => ({ bg: i < ob.ci ? "#eeeae7" : (i === ob.ci ? "#eeeae7" : "#ffffff1c"), grow: i === ob.ci ? 2 : 1 })),
      greeting: hour < 5 ? "Bonne nuit" : hour < 17 ? "Bonjour" : "Bonsoir",
      redoSetup: this.redoSetup,
      prefLine: s.prefs ? (WHY.find(w => w.id === s.prefs.why) || WHY[3]).title + " · " + (s.prefs.goal || 12) + " cards · " + (s.prefs.accent === "fr" ? "France" : "Quebec") : "",
      isQc: isQuebec(d),
      isCards: !isQuiz, isQuiz, cardsBg: isQuiz ? "transparent" : "#eeeae6", cardsFg: isQuiz ? "#8d8d95" : "#1b1b1e",
      quizBg: isQuiz ? "#eeeae6" : "transparent", quizFg: isQuiz ? "#1b1b1e" : "#8d8d95", setCards: this.setCards, setQuiz: this.setQuiz,
      qLabel: q ? q.label : "", qKind: kindLabel(qc), qKindDot: qc.g ? G[qc.g].ink : "#ffffff55",
      qPaper: ringFor(qc.p), qEdge: edgeOf(qc.p), qBadge: (() => { let c = qc.p[3]; if(lum(c) > .12) c = mix(qc.p[3], qc.p[2], .55); return c; })(),
      qPrompt: q ? q.prompt : "", qPromptSize: q && q.big ? fitSize(q.prompt) : "23px", qPromptWeight: q && q.big ? 700 : 600,
      qSub: q ? q.sub : "", qAsk: q ? q.ask : "", qSpeak: !!(q && (q.speak || q.kind === "gender")), speakQ: this.speakQ,
      isChoice: !!(q && q.options), isBuild: !!(q && q.bank), qOptions, qOptCols: q && q.options && q.options.length === 2 ? "1fr 1fr" : "1fr",
      qSel, qBank, qHasSel: qSel.length > 0, qCanCheck: !!(q && q.bank) && !s.status, qCheckOp: s.picked.length && !s.status ? 1 : .35, check: this.check,
      qAnswered: !!s.status, qRight: s.status === "right", qWrong: s.status === "wrong",
      qFeedBg: s.status === "right" ? "#16271d" : "#2a1416", qFeedBd: s.status === "right" ? GOOD + "66" : BAD + "66", qFeedFg: s.status === "right" ? GOOD : BAD,
      isReview, notReview: !isReview,
      reviewHint: "Different sentences · two correct reviews clear a rule",
      reviewCount, hasReview: reviewCount > 0, openReview: this.openReview,
      reviewLabel: reviewCount ? "Review mistakes · " + reviewCount : "No mistakes to review",
      grammarAccuracyLine: accuracyLine(grammarAccuracy),
      qExplanation: q ? q.explanation || "" : "", qHasExplanation: !!(q && q.explanation),
      qFeedTitle: s.status === "right" ? "Correct!" : "Not quite", qReveal: q ? q.reveal : "",
      qGlow: s.status === "right" ? "0 0 0 2px " + GOOD + ", 0 28px 50px -22px #000" : s.status === "wrong" ? "0 0 0 2px " + BAD + ", 0 28px 50px -22px #000" : "0 28px 50px -22px #000, inset 0 0 0 1px #ffffff1f, inset 0 0 34px -6px " + edgeOf(qc.p),
      next: this.next,
      qDashes: Array.from({length: qn}, (_,i) => ({ bg: i < s.results.length ? (s.results[i] ? GOOD : BAD) : (i === s.qi ? "#eeeae7" : "#ffffff1c"), grow: i === s.qi && !s.status ? 2 : 1 })),
      qCount: "Question " + Math.min(s.qi + 1, qn) + " of " + qn,
      wide: s.wide, rootMax: !s.wide ? "480px" : s.screen === "home" ? "1120px" : s.screen === "onboard" ? "980px" : (s.vw >= 1100 && s.vh >= 860 ? "760px" : "640px"),
      cardMax: !s.wide ? "380px" : s.vh >= 1000 ? "540px" : s.vh >= 860 ? "480px" : "420px",
      listDisplay: s.wide ? "grid" : "flex", listGap: s.wide ? "16px" : "0", brDisp: s.wide ? "none" : "inline",
      deskHint: s.wide && FINE_POINTER,
      isHome: s.screen === "home", isStudy: s.screen === "study", isDone: s.screen === "done",
      colls: colls.filter(c => !c.id.startsWith("rules-")), grammarColls: colls.filter(c => c.id.startsWith("rules-")).map(c => ({ ...c,
        accuracy: accuracyLine(PRACTICE.accuracy(s.grammarStats, CARDS[c.id])) })),
      shuffleAll: this.shuffleAll, totalLine: totalM + " / " + ALL.length + " cards mastered",
      collTitle: isReview ? "Review mistakes" : s.coll === "all" ? "All cards" : (coll ? coll.name : ""),
      cardRef: this.cardRef, panelRef: this.panelRef, btnRef: this.btnRef, noRef: this.noRef, yesRef: this.yesRef,
      paper: ringFor(d.p), edge: edgeOf(d.p), back1: ringFor(nxt(1).p, { dim: true }), back2: ringFor(nxt(2).p, { dim: true }), accent: lighten(d.p[0], .4), art: artFor(d.p),
      kind: kindLabel(d), kindDot: d.g ? G[d.g].ink : "#ffffff55",
      badgeBg: (() => { let c = d.p[3]; if(lum(c) > .12) c = mix(d.p[3], d.p[2], .55); return c; })(),
      word: d.fr, wordSize: d.ruleId && d.fr.length > 16 ? "32px" : fitSize(d.fr), meaning: d.en, enSize: d.ruleId ? "28px" : fitSize(d.en), ipa: d.say || d.ipa || "",
      footMeta: s.showEx ? "tap to flip" : "tap to flip · swipe down for example",
      faceT: "rotateY(" + (s.revealed ? 180 : 0) + "deg)", enter: s.flip ? "wn-inA" : "wn-inB",
      hasRule: !!rule, ruleTab: !!rule && s.panelTab === "rule", exampleTab: !rule || s.panelTab !== "rule",
      ruleTitle: rule ? rule.title : "", ruleIntro: rule ? rule.intro : "", ruleNote: rule ? rule.note : "",
      ruleRows: rule ? rule.rows.map(([label, form, example]) => ({ label, form, example })) : [],
      exampleTranslation: d.exEn || "", showExample: this.showExample, showRule: this.showRule,
      exampleTabBg: s.panelTab === "example" || !rule ? "#ffffff16" : "transparent",
      ruleTabBg: s.panelTab === "rule" && rule ? "#ffffff16" : "transparent",
      panelExpanded: s.showEx, panelHidden: !s.showEx, panelVisibility: s.showEx ? "visible" : "hidden",
      panelTabIndex: s.showEx ? 0 : -1, toggleExample: this.toggleExample,
      panelToggleLabel: s.showEx ? "Hide example & rule ↑" : "Show example & rule ↓",
      exPre: h.pre, exHit: h.hit, exPost: h.post, hitColor: lighten(d.p[4], .55),
      gotBg: lighten(d.p[4], .6), gotFg: "#141414",
      count: Math.min(s.done + 1, n) + " of " + n,
      dashes: Array.from({length: n}, (_,i) => ({ bg: i < s.done ? "#eeeae7" : (i === s.done ? lighten(d.p[4], .55) : "#ffffff1c"), grow: i === s.done ? 2 : 1 })),
      dashMax: Math.min(300, n * 17) + "px",
      undoOp: s.history.length ? 1 : .3,
      isEmpty: !!s.empty, notEmpty: !s.empty && (!isReview || reviewCount > 0),
      doneTitle: s.empty ? "All mastered!" : isQuiz ? s.results.filter(Boolean).length + " / " + s.results.length + " correct" : (s.coll === "all" ? "All done." : "Nice work."),
      doneKicker: isReview ? "Mistake review" : s.coll === "all" ? "All cards" : (coll ? coll.name : ""),
      doneLine: isReview ? (reviewCount ? reviewCount + " rules still to review. Get each right in two different reviews to clear it." : "All caught up. Your missed rules are cleared.") : s.empty ? "You know every word here. Reset mastered words from the streak sheet, or pick another collection." : (isQuiz ? (s.results.length && s.results.every(Boolean) ? "Perfect round." : "Missed words go back to learning.") : s.done + " cards practised.") + " Streak: " + streak + (streak === 1 ? " day." : " days."),
      againLabel: isReview ? (reviewCount ? "Review again · " + reviewCount : "All caught up") : isQuiz ? "Another quiz" : s.coll === "all" ? "Another 20 at random" : "Another " + Math.min(this.goal(), (CARDS[s.coll] || []).length),
      week, weekLine: week.filter(w => w.done).length + " / 7 days this week",
      streak, bestLine: "best: " + best + (best === 1 ? " day" : " days"),
      mastered: totalM, learning: ALL.length - totalM, masteredPct: Math.round(100 * totalM / ALL.length) + "%",
      sheetY: s.stats ? "0" : "105%", sheetBg: s.stats ? "#00000080" : "#00000000", sheetPE: s.stats ? "auto" : "none",
      speak: this.speak, undo: this.undo, again: this.again, gotIt: this.gotIt,
      resetLabel: s.confirmReset ? "Tap again to reset all " + totalM + " mastered words" : "Reset mastered words",
      noAudio: s.noAudio, resetBg: s.confirmReset ? "#3a1416" : "transparent", resetFg: s.confirmReset ? "#ff9a9f" : "#9a9aa2",
      resetBorder: s.confirmReset ? "#f16b7366" : "#ffffff14", hasMastered: totalM > 0, resetMastered: this.resetMastered,
      goHome: this.goHome, again12: this.again12, openStats: this.openStats, closeStats: this.closeStats,
      onDown: this.onDown, onMove: this.onMove, onUp: this.onUp
    };
  }
}
