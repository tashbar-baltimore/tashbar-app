# HANDOFF: The Builders' Yard 2.0 (branch claude/v2-builders-yard)

## Done (2026-12-15)
- Claim `claude/claim-v2-builders-yard`. Code in `v2/app/games/yard/` (bank wraps 1.0 `src/GameYard.js` unchanged; help from 1.0 `GameYardUI.html`; new 3D yard, game, page). Builds with `v2/build.js`. Played B1 at 1366x768 (24 orders, 2 misses): no errors.
- Fixed: a wall that would not build (read-only position), the opening's pieces row, the plan's crowded labels, repeat orders in a run, endless re-asks.

## NEXT (exact next step first) — taken over 2026-12-15 by session_0185JPkxckPduQExa89L85RN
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
