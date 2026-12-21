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

## 2026-12-21: rebuilt as THE DOWNHILL RUN
- Builder: "this game seems very boring ... not what [older] boys would want to play"; "it doesn't need to be Jewish. it should be exciting".
  Decided with the builder: keep Grade 3 times facts and the lessons; make it a downhill race against his own best run.
- Done: 12-gate races, 3-2-1-GO, race clock, ahead/behind his best at every gate, his best run as a see-through kart (par pace before
  he has one), boost on a right gate (streaks, glow, road kick, shake), skid on a wrong one (time runs on), medals by time, new best kept
  per level, 5 courses (Pine Pass, Eagle Ridge with the eagle, Gold Rush with gold gates on any gate, Sunset Drop with the fading fact,
  Night Run with boss music). Everything else kept: look-alikes, pressure, Learn it, money for right answers only, calm way.
- WAITING FOR ART: order FOCUS-RACE-1 (docs/art-orders/FOCUS-RACE-1.md, emailed 2026-12-21): the kart sheet, gates with blank boards,
  a ramp, 3 opening scenes. Until then the racer is the Fruit Cart boy and the gates are dash-card boards; medals are CSS discs.
- Next: when FOCUS-RACE-1 arrives, swap BOX.walk/cheer/oops to the kart cells (boost/skid/jump), BOX.board to the gate cells, the
  opening to game-race-open-1..3; then a fresh review (the Fruit Cart reviews below no longer describe the game).

## Reviews so far (of The Fruit Cart, before the rebuild)
- Reviews 1-5 not ready; every fix is in (docs/v2-all/reviews/focus-cart.md). FOCUS-CART-1 art arrived and is in the game.
- **Review 6: READY** (every GREAT-GAMES ingredient 4, 11 a-f all 4, Words 4, Feel 4, FOCUS-TRAINING checklist 7/7, no wrong answers).
  Its non-blocking notes done after it: any fact with a 0 uses "Times 0 is always 0." (no "00" for 10 × 0), plainer "again" row line,
  first road says "Tap a lane to move the cart.". Not done: a second picture for the roadside friend (stand, then jump).

## Next step (exact)
1. Look page for the HoS: a private artifact copy of the game (https://claude.ai/artifact/WMhKPJ7sr2UdPDmUf3bUXK, owner shares it), because the
   claude/v2-all-look mirror (refreshed, step 7) times out in its test kit (the last 4 runs were cancelled at about 90 minutes), so #1479 posts no link. Tell the HoS:
   "The Fruit Cart is in the one spot: /all/ → The Fruit Cart."
2. What the HoS sends back is fixed in the next pass.
3. Going live: its own pull request to main (v2/ and art/ only) is opened only by a 2.0 seat allowed to (UPGRADE prompt says this
   seat never opens one to main); the BOARD.md C-FOCUS row on main still says "no money": fix it in that pull request.
4. Optional: a second friend picture (stand / jump on a right catch) for movement.

## Decisions
- Side view road with 3 lanes; the fact is one row of baskets; what is in his lane when the row reaches the cart is caught.
- Pressure knobs: speed, look-alikes (1 or 2), closeness (1-3), fact card fades at the top two steps. The skill never moves.
- Lessons' numbers: T2/T3 use the other factor 3-9 (review 1: 2 × 7 is a times2 fact, not times3).
- Money: the stage jar (server rates, PREVIEW), same as Sky Bridges.

## How to check
`V2_OUT=/tmp/site node v2/build.js`, serve it, open `/games/focus-cart/index.html?lv=T3&fresh=1` (`&skip=1` skips the story, `&ms=60000` a 1-minute session).
