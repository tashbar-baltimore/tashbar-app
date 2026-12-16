# HANDOFF: The Builders' Yard 2.0 (branch claude/v2-builders-yard)

## Done (2026-12-15)
- Claim `claude/claim-v2-builders-yard`. Code in `v2/app/games/yard/` (bank wraps 1.0 `src/GameYard.js` unchanged; help from 1.0 `GameYardUI.html`; new 3D yard, game, page). Builds with `v2/build.js`. Played B1 at 1366x768 (24 orders, 2 misses): no errors.
- Fixed: a wall that would not build (read-only position), the opening's pieces row, the plan's crowded labels, repeat orders in a run, endless re-asks.

## 2026-12-16 session_011aBuQrtDwMPFHzC3muQnsj (seat 2G, taken over; also REV3)
- Done: YARD-1 review 2 points 2 and 3. E1 Stretch it is a move: the load stands in three piles (slabs, beams, blocks) and he types what each pile is worth (300 + 40 + 5); zero piles take 0 and are left out of the sum the judge reads. J4 Which jump is a move: the pegs start at the first load, he turns it into the second, and the jump is read from what he did (+10, -100); on a right one the bubble says "That was +10!". Every How to do it line is 8 words or fewer; the WHY card leads with the picture; miss lines leave out 0 places. `node v2/tests/yard.js` plays E1 and J4 with the buttons: 8 OK, 0 FAIL. Looked at E1 and J4 at 1366 and 390 (a miss): no errors.
- Waits on: review point 1 (look: real characters) waits on art order GAME-E5-2 (Gmail thread 1a27b39219afceb6 is on the 03 school account, not reachable from this session). Re-review asked: YARD-1-FIX in LANES.
- Done 2026-12-16 (step 2): The Little Yard, chapter c0, the Level 1 rungs: A1 Count on (one more up to 120, ten more), A2 build tens and ones (some only spoken), A3 load the words (4 tens and 7 ones), A4 stretch (47 = 40 + 7, slabs pile hidden), A5 add tens and ones (30 + 6). Each uses a 1.0 kind and 1.0's own answer rule (bank.js `as`); 573 items recomputed by hand-arithmetic: 0 differ. Slabs are hidden on A2, A3, A5 (all below 100). HALF.map: g1-math count20, tens1 -> MATH.NUM.L02.01 (A1); tens2, tens3, tens4, pv1 -> MATH.PV.L02.01 (A2, then A3, A4); addt -> MATH.OPS.L02.10 (A5). The Little Yard is on the plan only for a boy who came from a Level 1 lesson or played it (`ladder()`), so a Level 2 boy starts at B1 as before.
- Decided: Level 1 levels reuse 1.0 kinds (no new answer rules) so the judge stays 1.0's; Level 1 rungs come before B1 in the bank (ladder order).
- Open: the review asks (YARD-1-FIX, then YARD-2 for The Little Yard) one at a time; YARD-2 is asked only after YARD-1-FIX comes back (one batch waiting at a time).
- YARD-1-FIX came back (3L3): points 2-3 pass; still Needs work only for the look (GAME-E5-2). Its two small notes fixed (J4 sign follows the load; 'none: type 0'). YARD-2 asked.
- YARD-2 came back (2L0, `yard-2-2l0.json`): Needs work, 0 wrong of 573: A1 '99 + 1' could not be built. Fixed: trades chain both ways in change() (99 + 1 = 100, 100 - 1 = 99), yard.js plays both with the buttons; upgrade done: A6 Add On (34 + 20, 34 + 5, no trade, below 100; 469 items, 0 wrong) for g1-math/addt (MATH.OPS.L02.10 now A5, A6). MISTAKES 46. Re-review YARD-2-FIX asked.
- EXACT NEXT STEP: when YARD-2-FIX comes back, fix every point; then YARD-3 below. (Old: when YARD-2 comes back, fix every point.) Then YARD-3 (planned 2026-12-16, not built while YARD-2 waits):
  1. A6 Compare (MATH.PV.L02.02, `g1-math/cmp`): kind cmp on 2-digit pairs (as C1: tens first, then ones, some equal, some with swapped digits 47/74); HALF.map line.
  2. Chapter c2 The Quarry (Level 3, `g3-math/pv10k` MATH.PV.L04.02; `est1` MATH.PV.L04.01): a fourth piece, the stone cart = 1000 (10 slabs make a cart); kinds build and place to 9,999 need a 2.0 answer rule (1.0's dig() is 3 places): write it in bank.js as its own small judge, tested two ways in yard.js. Rounding: a new move, "which yard is nearer?" (the load rolls to the nearer ten or hundred on a ramp), judged by its own rule.
  3. Level 4-5 (`g4-math/pv5a-d`, `g5-math/pv6a`, to a million and billions): only after c2 passes; pieces get too many to load one by one, so the move there is the place chart (tap a digit into its period), not loading. Old line: when YARD-1-FIX comes back, fix every point. While it waits: REV3 reviews (never this game). When GAME-E5-2 arrives: check it against the order, into art/ with catalog rows, replace game-boy/game-guide billboards.
- Decided: E1 keeps the slot per pile (not a free sum) so the place is the skill; the pile pictures show the pieces, he must turn 3 slabs into 300.

## NEXT (older, exact next step first) — taken over 2026-12-15 by session_0185JPkxckPduQExa89L85RN
Review 2026-12-15 (`docs/v2-all/reviews/builders-yard.md`, 8 must-fix). Done since: building is the move in B1/B2/E3/J1-J3 with trading; WHY/How-to hide the panel; next order waits for the camera; muted spoken order shows words; tally fix.
1. (done 2026-12-15) Must-fix 3: E2 loads the missing part; B4, C1, C2 answer on the wagons (no duplicate tiles); B3 answers with pieces. Left: E1 (stretch) and J4 (which jump) are still tiles; ideas: E1 = unload the wagon into three bins and the parts appear; J4 = watch the lift, tap the piece that came on or off.
2. (done 2026-12-15) Must-fix 6: on a phone 2-4 wagons stand in two rows, big signs.
3. (done in part 2026-12-15) Must-fix 7: every 5th order is a rush order (beat the bell in 25 s for a gold stone); every 4 stones a house of the new quarter rises beside the gate; a halfway moment at 10. Left: a mule that will not move until the load is right, a visitor, upgrades that change play. Was: an event every 5 orders (a rush order with a timer bell, a mule that will not move until the load is right, a visitor), a quarter that visibly grows during the run, upgrades that change play.
4. Must-fix 1-2 (art): waits on picture order GAME-E5-2 (Gmail thread 1a27b39219afceb6). When it comes: check it against the order, into art/ with catalog rows, billboards for Reb Avraham, workers, family, mule; replace the stand-in men. Until then: painted textures (game-tex-*) on every plain surface, painted pines instead of cones.
5. Must-fix 8: fewer words (WHY and Remember at most 8 words a sentence, pictures first).
6. A new fresh review after 1-5; G6 5-minute random tapping with CPU 4x.

## Decided (and why)
- Answers are BUILT (pegs, keypad, taps on wagons), never picked from a list, except 1.0's own tile kinds (which/has/stretch/cmp/hop).
- The proof of a right answer is the crane laying HIS load in the gate; the proof of a miss is his own load with the wrong places lit.

## How to run the checks
`V2_OUT=<scratch> node v2/build.js`; then play `/games/yard/index.html?lv=B1` (Playwright with swiftshader args, see `v2/tests/snowline.js`).
