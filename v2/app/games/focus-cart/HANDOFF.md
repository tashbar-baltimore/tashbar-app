# HANDOFF: The Fruit Cart (row C-FOCUS), session_01RHWB46e2iEGSeWXz5Xef8t

Claim: lock branch `claude/claim-game-C-FOCUS`. Work lands on `claude/v2-all` (and `claude/jolly-ride-gd29hw`).

## Done
- `v2/app/stage/focus.js` (window.FOCUS): the shared focus-training parts for C-SKI and every later game: `lures` (real mistakes with a
  one-line reason, for ×, +, −, ÷), `pick` (as close as the pressure asks), `pressure` (warm-up 8 of 10, then every 4 answers up or down,
  `stuck` after 3 of 5 missed at the easiest step), `session` (15 minutes a day, ends by itself), `note`/`report`, `prefs` (steering, speed).
- `v2/app/games/focus-cart/`: bank.js (CARTBANK: levels T1-T4 = g3-math times1-4, Sky Bridges fact items, SKYBANK.judge), game.js, cart.css.
  Plays at 1366x768 and 390x844 (first look, scratch screenshots only).

## Next step (exact)
1. Hook times1-4 to `focus-cart` in `v2/app/games/half.js` (+ GAMES entry), run `node v2/tests/half.js`.
2. `v2/tests/focus-cart.js` (bank: one right per row, lures never right, no ADHD words; page: plays a road at both sizes).
3. Adapter in `docs/v2-all/program/game-mistakes.js` for focus-cart; FOCUS-TRAINING.md money line fix; card `docs/v2-all/pieces/focus-cart.md`
   with the checklist; STATUS.md section B seat; /all/ button.
4. Picture order FOCUS-CART-1 (student pulling a fruit cart, side view walk sheet; fruit baskets with a blank tag) by email.
5. Fresh review (GREAT-GAMES 1-11), fix, look page for the HoS.

## Decisions
- Side view road with 3 lanes; the fact is one row of baskets; what is in his lane when the row reaches the cart is caught.
- Pressure knobs: speed, look-alikes (1 or 2), closeness (1-3), fact card fades at the top two steps. The skill never moves.
- Lessons' numbers: T2/T3 use the other factor 2-10 (no 1 × 8 in times3).
- Money: the stage jar (server rates, PREVIEW), same as Sky Bridges.

## How to check
`V2_OUT=/tmp/site node v2/build.js`, serve it, open `/games/focus-cart/index.html?lv=T3&fresh=1` (`&skip=1` skips the story, `&ms=60000` a 1-minute session).
