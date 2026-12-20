# HANDOFF: The Fruit Cart (row C-FOCUS), session_01RHWB46e2iEGSeWXz5Xef8t

Claim: lock branch `claude/claim-game-C-FOCUS`. Work lands on `claude/v2-all` (and `claude/jolly-ride-gd29hw`).

## Done
- `v2/app/stage/focus.js` (window.FOCUS): the shared focus-training parts for C-SKI and every later game: `lures` (real mistakes with a
  one-line reason, for ×, +, −, ÷), `pick` (as close as the pressure asks), `pressure` (warm-up 8 of 10, then every 4 answers up or down,
  `stuck` after 3 of 5 missed at the easiest step), `session` (15 minutes a day, ends by itself), `note`/`report`, `prefs` (steering, speed).
- `v2/app/games/focus-cart/`: bank.js (CARTBANK: levels T1-T4 = g3-math times1-4, Sky Bridges fact items, SKYBANK.judge), game.js, cart.css.
  Plays at 1366x768 and 390x844 (first look, scratch screenshots only).

## Also done (step 2)
- half.js: g3-math times1-4 open The Fruit Cart (was Sky Bridges); `focus-cart` in HALF.games. `node v2/tests/half.js`: the times lines pass;
  2 FAILs belong to other pieces (switch-yard A1 not in HALF.map for grammar/g3-66; g2-math/pv1 missed SHOW ME shows "Learn it again").
- `v2/tests/focus-cart.js` (bank, lures, pressure, words, page at 1366, 390 and the calm way): all ok.
- `docs/v2-all/program/game-mistakes.js` adapter: focus-cart 310 items clean.
- `docs/games/FOCUS-TRAINING.md` (brought into v2-all from main): money line fixed (HoS 2026-12-20), shared-code section.
- Card `docs/v2-all/pieces/focus-cart.md` with the checklist; STATUS.md B11; /all/ button.

## Reviews so far
- Review 1 and 2 (docs/v2-all/reviews/focus-cart.md): not ready; no wrong answers; checklist passes. Every review-1 and review-2 fix is in
  (zoom on a quick steer with tricks, named repeat mistakes in the last 5, picture drawn for the factor the reason line names, phone n/10,
  phone reason box full width, T2/T3 other factor 3-9, rising stretch line, the town scene: the cart rolls in and his 10 baskets go up
  onto the stall, a strip of today's towns at each town and at the end, a camera push every 5 in a row).

## Next step (exact)
1. Fresh review 3 (GREAT-GAMES 1-11 + words + feel), appended to docs/v2-all/reviews/focus-cart.md; fix every score under 4 not capped by art.
2. When FOCUS-CART-1 arrives (Tashbar Art Inbox, issue #1489; order sent, Gmail thread 1a2948242f739f97): check each against the order,
   add to art/pics with catalog rows (node tools/art-catalog.js), swap into BOX in game.js (cart boy sheet, fruit baskets, cart load).
   Until then graphics are "waiting for art".
3. Look page for the HoS (claude/v2-all-look mirror or an artifact).
4. The BOARD.md C-FOCUS row on main still says "no money": fix it in the pull request to main when the piece goes live.

## Decisions
- Side view road with 3 lanes; the fact is one row of baskets; what is in his lane when the row reaches the cart is caught.
- Pressure knobs: speed, look-alikes (1 or 2), closeness (1-3), fact card fades at the top two steps. The skill never moves.
- Lessons' numbers: T2/T3 use the other factor 3-9 (review 1: 2 × 7 is a times2 fact, not times3).
- Money: the stage jar (server rates, PREVIEW), same as Sky Bridges.

## How to check
`V2_OUT=/tmp/site node v2/build.js`, serve it, open `/games/focus-cart/index.html?lv=T3&fresh=1` (`&skip=1` skips the story, `&ms=60000` a 1-minute session).
