/* ============================================================
   CATS: every cat in Wordnest, typed by hand on a grid of letters
   ============================================================
   How a cat is made: a BODY, then a HEAD, then a PROP, laid on top of each other.
   Each is a little block of typed lines you can edit right here. In a block:
     E  an eye (it blinks, closes, gets big)      M  the mouth
     #  fur with no line on it, and % fur with a line under it (closes the top of a body, where the head sits)
     a space inside the lines is filled with fur, a space outside is see-through
   The second block ("zones") says which bit of fur is which, so a coat can colour it:
     e ears   c cap   m muzzle and chest   p paws   t tail   . the rest
   The letters in the fur are the letters of the word on the card.
   ============================================================ */

/* ---------- KNOBS ---------- */
const CAT_KNOBS = {
  font: "'Cat Mono'",      // the typewriter letters
  tall: 1.86,              // how tall one letter's box is next to its width. 1.86 makes the slashes meet
  blink: 2600,             // about how often a cat blinks (thousandths of a second)
  ink: "#1b1338"           // the colour of the lines
};

/* ---------- coats: the colour of each bit of fur ----------
   base, then any zone. mark = the colour of the word's letters in the fur. eye = eye colour. line = lines inside the cat.
   look: stripes, spots, patches, or plain */
const COATS = {
  ginger:  { base: "#f0913c", m: "#fdeed6", p: "#fdeed6", mark: "#a84c12", look: "stripes" },
  grey:    { base: "#a9adc0", m: "#eceaf2", mark: "#585b78", look: "stripes" },
  brown:   { base: "#b98a5c", m: "#f1dfc4", mark: "#573316", look: "stripes" },
  black:   { base: "#3a3157", mark: "#8f7fc4", eye: "#ffd84d", line: "#8f7fc4", look: "plain" },
  tuxedo:  { base: "#3a3157", m: "#fbf6ea", p: "#fbf6ea", mark: "#8f7fc4", eye: "#a8ef7d", line: "#8f7fc4", look: "plain" },
  white:   { base: "#fbf6ea", e: "#f6c9cf", mark: "#c3b6d8", eye: "#2276c9", look: "plain" },
  cream:   { base: "#f7e2b8", mark: "#c99a4e", look: "stripes" },
  point:   { base: "#f6ead6", e: "#6b4a3c", c: "#a98368", p: "#6b4a3c", t: "#6b4a3c", mark: "#7d5b45", eye: "#2276c9", look: "plain" },
  blue:    { base: "#8497bd", mark: "#3d4b78", eye: "#ffd84d", look: "plain" },
  calico:  { base: "#fbf6ea", patches: ["#ee8f3a", "#3a3157"], mark: "#b9a9c9", words: "#6d5a86", look: "patches" },
  bengal:  { base: "#e0a14c", m: "#fbe9c8", mark: "#5b2c0c", look: "spots" },
  savannah:{ base: "#d9b06a", m: "#fbefd2", mark: "#33220f", look: "spots" },
  capped:  { base: "#fbf6ea", e: "#7a6a58", c: "#9a8771", t: "#9a8771", mark: "#c9bda9", words: "#75654f", look: "plain" },
  rose:    { base: "#f3b7b4", e: "#d98487", mark: "#b25b66", look: "plain" }
};

/* ---------- the blocks ---------- */
const PARTS = {
  /* ----- heads, 17 wide ----- */
  front: [String.raw`
  /\         /\
 /  \_______/  \
(               )
(   E   M   E   )
 \             /
  '-._______.-'`, `
  ee         ee
 eeee.......eeee
.....ccccc.......
......mmmmm......
....mmmmmmmmm....
   .mmmmmmmm.`],
  asleep: [String.raw`
  /\         /\
 /  \_______/  \
(               )
(               )
 \  Z   M   Z  /
  '-._______.-'`, `
  ee         ee
 eeee.......eeee
.....ccccc.......
.......mmm.......
....mmmmmmmmm....
   .mmmmmmmm.`],
  flat: [String.raw`
__   _______   __
\ '-'       '-' /
 (    \   /    )
(   E   M   E   )
 \             /
  '-._______.-'`, `
ee             ee
eeeee.......eeeee
 ....ccccccc....
......mmmmm......
....mmmmmmmmm....
   .mmmmmmmm.`],
  little: [String.raw`
 /\_____/\
(         )
(  E M E  )
 '._____.'`, `
 eeccccceee
...ccccc...
....mmm....
..mmmmmmm..`],
  behind: [String.raw`
  /\         /\
 /  \_______/  \
(               )
(               )
 \             /
  '-._______.-'`, `
  ee         ee
 eeee.......eeee
.....ccccc.......
.....ccccc.......
.....ccccc.......
   ..ccccc...`],
  /* ----- bodies ----- */
  sit: [String.raw`
  /###########\
 (             )
 (   |     |   )
 (   |     |   )
  \__)\___/(__/`, `
  ..mmmmmmmmm..
 ...mmmmmmmmm...
 ....mmmmmmm....
 ....mmmmmmm....
  ppp.......ppp`],
  wave: [String.raw`
  /###########\
 (             )
 (   |         )
 (   |         )
  \__)\_______/`, `
  ..mmmmmmmmm..
 ...mmmmmmmmm...
 ....mmmmmmm....
 ....mmmmmmm....
  ppp.......pp.`],
  loaf: [String.raw`
  .-###########-.
 /               \
(                 )
(   __       __   )
 '-(__)-----(__)-'`, `
  ...mmmmmmmmm...
 .....mmmmmmm.....
......mmmmmmm......
....pp.......pp....
 ...pppp...pppp...`],
  /* lying on the belly, legs out the back */
  flop: [String.raw`
      _______________
  ###'               '.
 ####                  )__
 ####                     )
 '-(__)--(__)------(____)'`, `
      ...............
  ....................
 .....................ppp
 ....................ppppp
 ..pppp..pppp......ppppppp`],
  kit: [String.raw`
 /#######\
(         )
 \_)___(_/`, `
 ..mmmmm..
...mmmmm...
 pp.....pp`],
  /* the big one asleep on the deck. Its fur is typed from the words you know */
  curl: [String.raw`
           .-----------------------.
       .--'                         '--.
     .'                                 '.
    /                                     \
   /                                       \
  (                                         )
  (                                         )
  (                                         )
   \                                       /
    \_____________________________________/`, `
.............................................`],
  wrap: [String.raw`
   .-------------------------.
 .'                           \
(                              )
 '-.__________________________/`, `
tttttttttttttttttttttttttttttttt
tttttttttttttttttttttttttttttttt
tttttttttttttttttttttttttttttttt
tttttttttttttttttttttttttttttttt`],
  /* ----- tails ----- */
  tail: [String.raw`
   .-.
  (   )
  /  /
 (  (
  \  \
   )  )
#-'  /
#___/`, `
ttttttt
ttttttt
ttttttt
ttttttt
ttttttt
ttttttt
ttttttt
ttttttt`],
  ask: [String.raw`
  .---.
 /     \
(  .-.  )
 '-'/  /
   /  /
  (  (
   \  \
#--'  /
#____/`, `
ttttttttt
ttttttttt
ttttttttt
ttttttttt
ttttttttt
ttttttttt
ttttttttt
ttttttttt
ttttttttt`],
  comma: [String.raw`
   .---.
  (     )
   '-.   \
      )   )
     /   /
#---'   /
#______/`, `
tttttttttt
tttttttttt
tttttttttt
tttttttttt
tttttttttt
tttttttttt
tttttttttt`],
  spring: [String.raw`
 .----.
(%%%%%%)
 (%%%%%%)
(%%%%%%)
 (%%%%%%)
(%%%%%%)
#%%%)`, `
tttttttttt
tttttttttt
tttttttttt
tttttttttt
tttttttttt
tttttttttt
tttttttttt`],
  /* the tail as you see it from behind */
  backtail: [String.raw`
   ##
  ( (
   \ \
    ) )
 .-' /
(___/`, `
tttttttt
tttttttt
tttttttt
tttttttt
tttttttt
tttttttt`],
  paw: [String.raw`
 .--.
(  , )
 \   \
 /####\ `, `
 pppp
pppppp
 pp...
 ......`],
  /* one paw reaching out */
  reach: [String.raw`
##-----.
##      )
##-----'`, `
.....ppp
.....ppp
.....ppp`]
};

/* ---------- things a cat can have. paint: the colour of each zone ("." is the main one) ---------- */
const THINGS = {
  heart: { art: String.raw`
 _   _
( \_/ )
 \   /
  \ /
   v`, paint: { ".": "#e5405e" } },
  hi: { art: String.raw`
 .--------.
( allô  ! )
 '-.  .---'
    \/`, paint: { ".": "#fffaf0" } },
  mug: { art: String.raw`
  ) )
 ( (
.____.
|    |)
|    |)
'----'`, zones: `


......
......
......`, paint: { ".": "#e5405e" }, air: 2 },
  sign: { art: String.raw`
 .-------.
 | <ici> |
 '-------'
    ||
    ||
    ||`, paint: { ".": "#2f8f86" }, light: 1 },
  cap: { art: String.raw`
   .------.
  /        \
 (%%%%%%%%%%%%%)`, paint: { ".": "#2f5fc4" } },
  laptop: { art: String.raw`
.-------------.
|             |
|      *      |
|             |
'-------------'
(%%%%%%%%%%%%%)`, zones: `





bbbbbbbbbbbbbbb`, paint: { ".": "#cfd6e6", b: "#8b93ad" } },
  cushion: { art: String.raw`
  .--------------------.
 (                      )
  '--------------------'`, paint: { ".": "#d8553a" } },
  lamp: { art: String.raw`
  .--.
 /    \
/%%%%%%\
   ||
   ||
   ||
   ||
   ||
 .-''-.
(%%%%%%)`, zones: `
  yyyy
 yyyyyy
yyyyyyyy`, paint: { ".": "#8b5a33", y: "#ffe27a" } },
  bowl: { art: String.raw`
  /\|#/#\|/\
 (%%%%%%%%%%)
  \        /
   '------'`, zones: `
  ffffffffff
 `, paint: { ".": "#2f5fc4", f: "#ffe08a" } },
  /* the cone of shame */
  cone: { art: String.raw`
 \###################/
  \                 /
   \               /
    \             /
     \%%%%%%%%%%%/`, paint: { ".": "#eef8fa" } },
  tuque: { art: String.raw`
       (##)
   .--'    '--.
  /            \
 (______________)
 (_|__|__|__|__|_)`, zones: `
       bbbb
   ............
  ..............
 bbbbbbbbbbbbbbbb
 bbbbbbbbbbbbbbbbb`, paint: { ".": "#d33a2c", b: "#fff3e0" } },
  valise: { art: String.raw`
         ._____.
 .-------|_____|-------.
 |  |               |  |
 |  |               |  |
 |  |               |  |
 '--'---------------'--'`, zones: `
         bbbbbbb
 .......................
 .bb.................bb.
 .bb.................bb.
 .bb.................bb.
 .......................`, paint: { ".": "#a9552b", b: "#e9b25a" } },
  lid: { art: String.raw`
 .---------------------.
 |                     |
 |                     |
 |                     |
 |                     |
 #######################`, paint: { ".": "#7f3c1c" } },
  flake: { art: String.raw`
\|/
-*-
/|\ `, paint: {}, ink: "#fbfdff" },
  scarf: { art: String.raw`
(%%%%%%%%%%%)
      |   |
      |   |
      |%%%|
      '"'"'`, paint: { ".": "#d33a2c" } },
  moon: { art: String.raw`
  .---.
 /   .'
(   (
 \   '.
  '---'`, paint: { ".": "#ffe27a" } },
  clock: { art: String.raw`
  .----.
 /  |   \
(   '--  )
 \      /
  '----'`, paint: { ".": "#fffaf0" } },
  paint: { art: String.raw`
 .------.
 |~~~~~~|
 |      |
 '------'`, zones: `
 rrrrrrrr
 rrrrrrrr
 ........
 ........`, paint: { ".": "#cfd6e6", r: "#2f8f86" } },
  shelf: { art: String.raw`
.-----------------.
|%%%%%%%%%%%%%%%%%|
   ||         ||
   ||         ||
   ||         ||`, paint: { ".": "#a9652f" } },
  glass: { art: String.raw`
  .-.
 /  /
/%%/ `, paint: { ".": "#d8f2fa" } },
  specs: { art: String.raw`
.---.   .---.
(   )---(   )
'---'   '---'`, paint: {} },
  book: { art: String.raw`
 .--------.--------.
/  ~~~~~  |  ~~~~~  \
|  ~~~~   |  ~~~~   |
|_________|_________|`, paint: { ".": "#fffaf0" } },
  blocks: { art: String.raw`
     .---.
     | 3 |
 .---'---'---.
 | 1 |   | 2 |
 '---'   '---'`, paint: { ".": "#ffe27a" } },
  door: { art: String.raw`
 .-----------.
 |           |
 |           |
 |           |
 |           |
 |           |
 |         o |
 |           |
 |           |
 |           |
 '-----------'`, paint: { ".": "#2f8f86" } },
  wall: { art: String.raw`
|||
|||
|||
|||
|||
|||
|||
|||
|||
|||
|||`, paint: { ".": "#fff3e0" } },
  cake: { art: String.raw`
 .-----------.
(  *   *   *  )
|~~~~~~~~~~~~~|
|             |
'-------------'`, zones: `
 iiiiiiiiiiiii
iiiiiiiiiiiiiii
iiiiiiiiiiiiiii`, paint: { ".": "#e6a75a", i: "#fdeef0" } },
  slice: { art: String.raw`
   .
  /#\
 /   \
/%%%%%\
|     |
'-----'`, zones: `
   i
  iii
 iiiii
iiiiiii`, paint: { ".": "#e6a75a", i: "#fdeef0" } },
  phone: { art: String.raw`
.--.
|  |
|  |
|__|
'--'`, zones: `
....
.ss.
.ss.
....
....`, paint: { ".": "#3a3157", s: "#8ff0d2" }, light: 1 },
  bow: { art: String.raw`
 __   __
(  \_/  )
(__/ \__)`, paint: { ".": "#e5405e" } },
  no: { art: String.raw`
 .-------.
 | non ! |
 '-------'
    ||
    ||
    ||`, paint: { ".": "#c93350" }, light: 1 },
  pencil: { art: String.raw`
  /\
 /__\
 |  |
 |  |
 |  |
 |__|
 (__)`, zones: `
  ww
 wwww
 ....
 ....
 ....
 ....
 rrrr`, paint: { ".": "#ffcf3f", w: "#fdeed6", r: "#e5405e" } },
  /* the cardboard box a cat hides in. The dots in front of the name are filled as words are learned */
  box: { art: String.raw`
/%%%%%%%%%%%%%%%%%%%%%%%\
|                       |
|                       |
|                       |
|                       |
'-----------------------'`, zones: `
fffffffffffffffffffffffff`, paint: { ".": "#d6a466", f: "#ecc68f" } }
};

/* ---------- suits ----------
   Like a real deck: every section has a suit. Hearts: people and home. Diamonds: out in the world. Clubs: describing and doing. Spades: grammar. */
const SUITS = {
  heart:   { red: true,  path: "M10 18.2C4 13.4 1.4 10.3 1.4 6.9 1.4 4.3 3.4 2.4 5.8 2.4c1.8 0 3.3.9 4.2 2.6.9-1.7 2.4-2.6 4.2-2.6 2.4 0 4.4 1.9 4.4 4.5 0 3.4-2.6 6.5-8.6 11.3z" },
  diamond: { red: true,  path: "M10 1.2 17 10l-7 8.8L3 10z" },
  club:    { red: false, path: "M10 1.4a4.1 4.1 0 0 1 3.7 5.9 4.1 4.1 0 1 1-2.6 7.1c.1 1.7.7 3.1 1.9 4.2H7c1.2-1.1 1.8-2.5 1.9-4.2a4.1 4.1 0 1 1-2.6-7.1A4.1 4.1 0 0 1 10 1.4z" },
  spade:   { red: false, path: "M10 1.2c5.4 4.3 8.3 7.3 8.3 10.4 0 2.300-1.700 4-3.900 4-1.400 0-2.500-.6-3.300-1.700.1 1.800.7 3.200 1.900 4.700H7c1.200-1.500 1.800-2.900 1.900-4.700-.8 1.100-1.900 1.700-3.300 1.700-2.200 0-3.900-1.700-3.900-4C1.700 8.500 4.600 5.500 10 1.200z" }
};
const SUIT_OF = { mdj: "heart", basics: "heart", people: "heart", home: "heart", food: "heart", body: "heart", clothes: "heart", mine: "heart",
  daily: "diamond", out: "diamond", work: "diamond", places: "diamond", time: "diamond", workwords: "diamond", numbers: "diamond",
  nature: "club", adjectives: "club", adverbs: "club", verbs: "club", conjugations: "club" };   // everything else, the grammar, is a spade

/* ---------- the cats, one per section ----------
   name: on the tag. means: shown when you hold the name. card: the colour of its cards. tag: the shape of its tag.
   body: [block or thing, across, down], drawn back to front. Change a coat or a name and the whole section follows. */
const CATS = {
  mdj:          { name: "Chouchou", means: "teacher's pet", coat: "rose", card: "#f7d9a0", tag: "heart", body: [["heart", 18, 0], ["tail", 15, 5], ["sit", 1, 6], ["front", 0, 1]] },
  basics:       { name: "Minou", means: "kitty", coat: "ginger", card: "#8fd0d6", tag: "round", body: [["hi", 14, 0], ["wave", 1, 7], ["paw", 15, 6], ["front", 0, 2]] },
  daily:        { name: "Biscuit", means: "cookie", coat: "cream", card: "#ef8f6b", tag: "bone", body: [["loaf", 0, 7], ["front", 1, 2], ["mug", 19, 6]] },
  out:          { name: "Métro", means: "subway", coat: "grey", card: "#f3c64b", tag: "shield", body: [["sign", 16, 5], ["sit", 1, 6], ["front", 0, 1], ["cap", 2, 0]] },
  work:         { name: "Dossier", means: "file", coat: "tuxedo", card: "#a9c7ee", tag: "round", body: [["loaf", 1, 5], ["front", 2, 0], ["laptop", 3, 5]] },
  people:       { name: "Bisou", means: "kiss", coat: "calico", card: "#f2a9b8", tag: "heart", body: [["sit", 1, 5], ["front", 0, 0], ["kit", 15, 7, "ginger"], ["little", 14, 4, "ginger"]] },
  home:         { name: "Pantoufle", means: "slipper", coat: "brown", card: "#b6cf8a", tag: "house", body: [["lamp", 19, 1], ["cushion", -2, 8], ["loaf", 0, 4], ["asleep", 1, 0]] },
  food:         { name: "Poutine", means: "fries, gravy and cheese curds", coat: "ginger", card: "#f7d36b", tag: "fish", body: [["tail", 15, 2], ["sit", 1, 5], ["front", 0, 0], ["bowl", 3, 7]] },
  body:         { name: "Bobo", means: "a little hurt", coat: "white", card: "#9fd8c4", tag: "cross", body: [["tail", 17, 3], ["sit", 3, 6], ["cone", 0, 2], ["front", 2, 0]] },
  clothes:      { name: "Tuque", means: "winter hat", coat: "blue", card: "#f3e3c8", tag: "star", body: [["tail", 15, 5], ["sit", 1, 8], ["front", 0, 3], ["tuque", 0, 0]] },
  places:       { name: "Valise", means: "suitcase", coat: "point", card: "#86c5ea", tag: "shield", body: [["lid", 0, 1], ["front", 3, 2], ["valise", 0, 7]] },
  nature:       { name: "Flocon", means: "snowflake", coat: "white", card: "#7fb0e0", tag: "flower", body: [["flake", 18, 0], ["flake", 21, 5], ["tail", 15, 3], ["sit", 1, 6], ["front", 0, 1], ["scarf", 2, 6]] },
  time:         { name: "Minuit", means: "midnight", coat: "black", card: "#b9a3ec", tag: "cat", body: [["moon", 18, 0], ["tail", 15, 5], ["sit", 1, 6], ["front", 0, 1]] },
  adjectives:   { name: "Arlequin", means: "harlequin", coat: "calico", card: "#f5b04c", tag: "star", body: [["paint", 17, 9], ["sit", 1, 6], ["front", 0, 1]] },
  adverbs:      { name: "Presque", means: "almost", coat: "grey", card: "#e9b7d9", tag: "round", body: [["glass", 21, 7], ["shelf", -1, 8], ["loaf", -1, 4], ["reach", 12, 5], ["front", 0, 0]] },
  verbs:        { name: "Galipette", means: "somersault", coat: "bengal", card: "#9fd07f", tag: "bell", body: [["ask", 17, 1], ["flop", 2, 6], ["front", 0, 2]] },
  grammar:      { name: "Virgule", means: "comma", coat: "black", card: "#f3a37c", tag: "round", body: [["comma", 10, 2], ["kit", 2, 7], ["little", 1, 4]] },
  workwords:    { name: "Agrafe", means: "staple", coat: "brown", card: "#c5d9a4", tag: "shield", body: [["sit", 3, 5], ["front", 2, 0], ["specs", 4, 2], ["book", 0, 7]] },
  numbers:      { name: "Zéro", means: "zero", coat: "tuxedo", card: "#f7c9a8", tag: "round", body: [["sit", 1, 6], ["front", 0, 1], ["blocks", 14, 6]] },
  conjugations: { name: "Sosie", means: "look-alike", coat: "ginger", card: "#a6d4f2", tag: "heart", body: [["kit", 1, 5], ["little", 0, 2], ["kit", 13, 5], ["little", 12, 2]] },
  "rules-negatives":    { name: "Nenni", means: "nope", coat: "grey", card: "#f4a08f", tag: "cross", mood: "grump", body: [["no", 17, 5], ["sit", 2, 6], ["flat", 0, 1]] },
  "rules-prepositions": { name: "Peut-être", means: "maybe", coat: "cream", card: "#8fc9cf", tag: "house", body: [["door", 12, 0], ["tail", 15, 0], ["sit", 1, 6], ["front", 0, 1]] },
  "rules-de":           { name: "Morceau", means: "a piece", coat: "tuxedo", card: "#cdb4f5", tag: "fish", body: [["loaf", 0, 4], ["front", 1, 0], ["cake", -1, 7], ["slice", 17, 7]] },
  "rules-a":            { name: "Allô", means: "hello, on the phone", coat: "rose", card: "#8cc8f5", tag: "bell", body: [["~tail", -4, 2], ["wave", 1, 6], ["front", 0, 1], ["phone", 17, 3], ["paw", 15, 6]] },
  "rules-agreement":    { name: "Friponne", means: "little rascal", coat: "calico", card: "#f5a3c7", tag: "flower", body: [["tail", 15, 3], ["sit", 1, 6], ["front", 0, 1], ["bow", 9, 0]] },
  "rules-verbs":        { name: "Ressort", means: "spring", coat: "savannah", card: "#8fe0c0", tag: "star", body: [["spring", 15, 4], ["sit", 1, 6], ["front", 0, 1]] },
  "rules-questions":    { name: "Pourquoi", means: "why", coat: "blue", card: "#f6d873", tag: "cat", body: [["ask", 15, 1], ["sit", 1, 6], ["front", 0, 1]] },
  mine:         { name: "Moi", means: "me", coat: "cream", card: "#f3eefb", tag: "round", body: [["~tail", -4, 2], ["sit", 1, 6], ["front", 0, 1], ["pencil", 16, 5]] }
};

/* the cat asleep on the deck */
const SLEEPER = { coat: "calico", body: [["curl", 0, 0], ["wrap", 13, 7], ["asleep", 0, 3]] };

/* ---------- Cris's four, who take turns asleep on the deck ---------- */
const HOSTS = [
  { name: "Neo", coat: "capped" }, { name: "Cali", coat: "calico" }, { name: "Ramses", coat: "savannah" }, { name: "Diego", coat: "bengal" }
];
