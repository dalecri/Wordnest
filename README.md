# Miette

Little crumbs of French. A café table, a paper bakery bag, jars on the counter, and a tin for the words you keep. Tap a crumb card to turn it to English. Works offline, no account.

This is the `miette` redesign branch of Wordnest, for review. It does not replace the live app.

## Change things
Edit a file, then run `python3 build.py`. It makes one file, `index.html`.

| File | What's in it |
| --- | --- |
| `js/app.js` | words, quizzes, how often words come back, Spanish hints |
| `js/screens.js` | café table, crumb cards, jars, every screen |
| `css/app.css` | cream paper, butter, jam, layout |
| `js/grammar.js`, `js/grammar-review.js` | recipe cards, mistakes list |
| `vocabulary.json` | the word list |

## How words come back
Got it: 3 days, then 10, then 30, then into the tin (last check after 90). Again: later in the same sitting, then tomorrow.

## Saved on the device
Miette keys only, separate from Wordnest: `miette.progress.v1`, `miette.prefs.v1`, `miette.grammar.v1`, `miette.crumbs.v1`, `miette.mine.v1`.

Fonts: Averia Serif Libre and Albert Sans (SIL OFL).
