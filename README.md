# Wordnest

A French flashcard app where every card is a cat, typed in ASCII letters. Tap a card to turn it over: English, and the cat from behind. Throw it right if you knew it, left if you didn't. Works offline, no account.

## Cats and tags
Each collection has its own cat, hiding in a cardboard box. Every collection is open from the first day. Know ten of its words (all of them, if it has fewer) and the cat comes out with a silver collar tag. Know every word and the tag turns gold. A tag stays yours once you have it.

The letters in a cat's fur are the letters of the word on the card. The big cat on the first screen wears words you know.

## Ranks and suits
The cards are double-ended like court cards. A word starts as a 10, then J, Q and K each time you get it right, and A when it's yours for good. A collection's corner counts its known words up to 10, then J (a quarter known), Q (half), K (three quarters), A (all). Suits are set in `SUIT_OF` in `js/cats.js`.

## Change things
Edit a file, then run `python3 build.py`. It makes one file, `index.html`.

| File | What's in it |
| --- | --- |
| `js/cats.js` | the cats: drawings, coats, names, card colours, tag shapes |
| `js/app.js` | words, quizzes, how often words come back, words needed for a tag, Spanish hints |
| `js/tags.js` | the shiny tags: metal, rainbow, shapes |
| `js/stage.js` | the card you turn and throw, and the light on the tags |
| `js/catdraw.js` | how typed letters become a picture |
| `js/screens.js` | every screen and button |
| `css/app.css` | the main colours (violet, clay, fern), sizes, layout |
| `js/grammar.js`, `js/grammar-review.js` | grammar lessons, mistakes list |
| `vocabulary.json` | the word list |

The knobs are at the top of each file.

## How words come back
Got it: 3 days, then 10, then 30, then it's yours for good (last check after 90). If you know a new word without turning the card, it skips the first step. Again: later in the same sitting, then tomorrow.

## Saved on the device
Same keys as before: `wordnest.progress.v2`, `wordnest.prefs.v1`, `wordnest.grammar.v1`, `wordnest.nest.v1` (when words come back), `wordnest.mine.v1` (your own words). New: `wordnest.cats.v1` (tags). Going back to an older version loses nothing it had.

## Phone apps (Capacitor)
`npm run build` makes `index.html` and copies it into `www/`. App ID `com.twostorytails.wordnest`.

## Check
`node --test tests/grammar.test.cjs`

Fonts: Averia Serif Libre, Albert Sans, and a small cut of JetBrains Mono for the cats (all SIL OFL). The cats are original drawings.
