# Wordnest

A French flashcard app. The nest is woven from ribbons carrying the words you know, and today's words are the eggs in it. Tap an egg to turn it to English, roll it right if you got it, left if you didn't. Works offline, no account.

## Change things
Edit a file, then run `python3 build.py`. It makes one file, `index.html`.

| File | What's in it |
| --- | --- |
| `js/app.js` | words, quizzes, how often words come back, Spanish hints |
| `js/egg.js` | the birds and their pixel eggs |
| `js/nest.js` | the nest, in pixels or smooth ribbons |
| `js/letters.js` | the pixel letters (made once) |
| `js/screens.js` | every screen and button |
| `css/app.css` | the main colours (violet, clay, fern), sizes, layout |
| `js/grammar.js`, `js/grammar-review.js` | grammar lessons, mistakes list |
| `vocabulary.json` | the word list |

The knobs are at the top of each file.

## How words come back
Got it: 3 days, then 10, then 30, then the egg hatches (last check after 90). If you know a new word without turning the egg, it skips the first step. Again: later in the same sitting, then tomorrow.

## Saved on the device
Same keys as the first version: `wordnest.progress.v2`, `wordnest.prefs.v1`, `wordnest.grammar.v1`. New: `wordnest.nest.v1` (when words come back), `wordnest.mine.v1` (your own words). Going back to the old version loses nothing it had.

## Phone apps (Capacitor)
`npm run build` makes `index.html` and copies it into `www/`. App ID `com.twostorytails.wordnest`.

## Check
`node --test tests/grammar.test.cjs`

Fonts: Averia Serif Libre and Albert Sans (SIL OFL). The larger pixel letters are Averia Serif Libre set on a square grid; the smallest are drawn by hand. Egg colours follow the egg descriptions on All About Birds.
