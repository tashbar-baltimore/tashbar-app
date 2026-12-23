# The 2.0 lesson core (HoS 2026-12-15, decision 4)

"The Math lesson engine is THE lesson engine for every 2.0 lesson." Every 2.0 lesson, in every subject, runs on the four files in this folder. Change how all lessons look or talk here, once, write it in `docs/v2-all/CHANGES.md`, and look at every piece on `/all/` before you push.

| File | What it does |
|---|---|
| `stage.js`, `stage.css` | The stage: the screen frame, the guide's speech bubble and voice (`STAGE.say`, `STAGE.speak`), the tray and the money (`STAGE.right`, `STAGE.wrong`, a lesson pays 50 cents a first-try right answer, $1 per 10 in a row and `STAGE.passed` for the check; a game 2 cents and 20 cents; amounts from `src/V2Money.js`, `docs/v2-all/MONEY.md`), the cheer, the Done screen (`STAGE.finish`). The look rules: `docs/LESSON-STAGE.md`. |
| `pv.js`, `pv.css` | The lesson player (`window.PV`): runs the screens in the fixed order, asks every kind of question, the practice ladder, the check with a second set, the "How to do it" line after a miss. |

## A lesson is two files

`<folder>/<id>.html` loads the core and the lesson (copy any lesson page and change its title and the last script):

```html
<link rel="stylesheet" href="../stage/stage.css"><link rel="stylesheet" href="../stage/pv.css">
<script src="../stage/stage.js"></script><script src="../stage/pv.js"></script><script src="<id>.js"></script>
```

`<folder>/<id>.js` is the lesson: `PV.run({ id, skill, grower, photos, screens })`. Copy the skeleton in `docs/v2-g2-math/LESSON-TEMPLATE.md`. The screen order is fixed: hook, review, teach (I do), together (we do, one "Who's right?"), practice (`PV.ladder`, 3 levels of 4), the big moment (3 steps, a wrong move shows its result), oops (find the mistake, then fix it), mixed, check (`PV.check`, a second set on a retry), done.

## Asking a question: `PV.ask(sc, item, mode, next)`

`item.kind` picks the tool. Every item has `say` (one short line), `n` (the answer), `why` (the "How to do it" line, which must show the answer), and `short` (for the check list).

- Tap or type: `pad` (keypad), `pick` (choices; the right one may be the longest in at most a third of a lesson's choice questions), `who` (two boys, who is right), `sign` (<, =, >), `findall` (tap every card that fits), `rank`, `story`.
- Build with your hands: `build` and `make` (the place-value mat), `count`, `group`, `deal` (share one at a time), `arr` (arrays, tap each row), `pairs` (odd and even), `dots`, `hop` (number line jumps), `round` (put the number on the line, tap the nearer end), `two` (a two-step plan), `hchart` (number chart patterns), `pay` (coins), `trace`, `shapes`, `shade`, `rcut`, `rmeas` (drag the ruler to 0, tap the end), `stretch`, `read`, `bset`, `tset`, `tread`, `digits`, `equal`, `compare`, `three`.
- Word study: `spell` (letter tiles into sound boxes; `n` the word, `hear` what the guide reads, `sent` a sentence with ___, `clue` a meaning), `sort` (`bins`, `cards: [[word, bin]]`), `findall` with `inline: true` (tap words inside a text).
- Fractions: `fcut` (cut a strip into equal parts, shade), `fline` (place or shade on a number line), `fbar` (equal fractions), `trays` (whole numbers as fractions), `fcmp` (compare two fractions).

A new kind is added here once, with its test step in `v2/tests/g2-math-pv.js`, so every lesson can use it.

## Checks

- One lesson: `G2ONLY=<folder>/<id> node v2/tests/g2-math-pv.js` style run (see the test file's header): plays it to Done at 1366x768 with every answer right, and at phone size with misses.
- Labels: `node v2/tests/math-status.js` (or `MATH_ONLY=<pages>`) writes `docs/v2-math/STATUS.md`. Only it may say "PREVIEW READY"; that needs 0 fails and a fresh reviewer's scores in `docs/v2-math/REVIEWS.json` (`docs/v2-math/REVIEW-HOW.md`).

## Moving a piece onto the core

A piece with its own engine (K Kriyah, K Numbers, K ABC, K Shapes, Grade 1 Math, the Reading Review Rooms, the Extras) moves one lesson at a time: rebuild the lesson as `<id>.js` on `PV.run`, add a kind here only when no kind fits, run its check, and say on the piece's card (`docs/v2-all/pieces/<piece>.md`) how many lessons are on the core.

## The send-back (F4): the same mistake twice in a game teaches it again
A game names each mistake by a short key it chooses (`'carry'`, `'slip'`, `'short1'`) and calls, on every miss:
```js
GKIT.sameTwice(key, { skill, line: 'You forgot to carry the 1.', onBack: how => resumeRun(), fallback: done => myOwnSteps(done) });
```
Pause the run (clock, world) when it returns `true`. From a lesson, `games/half.js` hides the game and the lesson teaches that mistake
(`PV.reteachFor`): `L.reteachFor[key](sc, back, m)` if the lesson has one, else `L.reteach(sc, back, m)`, else its learn and together
screens; then one gold "Back to the game" and `onBack('lesson')`. Played on its own: `fallback` (the game's own "How to do it"),
then `onBack('game')`. A lesson that knows its game's mistake keys adds `reteachFor: { carry: fn }` to `PV.run`. Every send-back is kept
on the device (`localStorage['tl2-sendback']`) for the comeback (F5) and the teacher view (F7). Test: `node v2/tests/sendback.js`.

## Chazara over days (F5, the review)
A skill he passed comes back in its game the next day, then about 3, 7, 14 and 28 days later (`src/V2Loop.js`). His day lists it as
"Review: <lesson>" and opens the game with `?skill=<rung>&back=<gap>&page=<lesson>&seen=<items he had>`. A game that can deal single
items should do what The Downhill Run does (`games/focus-cart/game.js`, `CB`): the first review item is a fresh one (not in `seen`);
right is "known"; a miss shows its short model, then a DIFFERENT fresh item with no help; then send at once
`TLS.comebackDone(page, gap, first, { item, first, item2, after })` and set `STAGE.cbSent = true`. A coached answer is never sent as known.
Any other game is counted by its whole run (`STAGE.finish`: 2 stars or more). Test: `tests/lib/v2loop.js`.
