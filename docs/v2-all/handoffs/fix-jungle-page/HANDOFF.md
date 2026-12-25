# FIX-JUNGLE-PAGE — HANDOFF

Seat: FIX-JUNGLE-PAGE (lock `claude/claim-fix-jungle-page`), session_01CJTs1dqhHAdFw7VBeF1pj8.
Branch: `claude/fix-jungle-page` (from claude/v2-all). For COORD to integrate into the candidate.

## The fail
Candidate run 5 (51682227404, 11a66644c) shard 9: `FAIL jungle.js: Jungle Rescue page: page.waitForFunction: Timeout 40000ms exceeded.`
Bank, Stage 1, 2, 3 passed; the throw came in the "teach again" block (Stage 3).

## Cause (a real game bug, not only the test)
`#skip` on a "Watch me" / "NEW: ..." / "Watch me again" demo only set `R.skipModel`; `showMe` read it after each
`W.autoTo` flight leg had landed. The world caps a frame's step at 0.05 s, so where a machine draws few frames
(GitHub's runners about 5 a second; a busy Chromebook too) one leg takes 20-40+ s of real time. The boy pressed
Skip and still watched the whole flight. Reproduced locally at 4x and 6x CPU throttle: stuck 40 s on
"NEW: THE MIRROR POINT", still on its first step ("Start at (1, 3)"), after Skip was clicked.

Note: COORD's held-arrow fix 1e670860c is also not in candidate 11a66644c; it is a separate Stage 1 timing fix, keep it.

## Fix (1a8595338)
- `world.js`: `stopAuto()` ends the flight now (resolves the leg promise), exported on `W`.
- `game.js`: Skip calls `W.stopAuto()`; the flare demo also checks the skip after its 2.2 s step.
- `v2/tests/jungle.js` (teach again): every Skip must leave the demo within 8 s; the ok line reports the slowest.

## Evidence
- Unthrottled: jungle.js 7 ok, 0 fail (209 s).
- 6x CPU, teach-again block x2: before, a Skip took 22.6 s and one hung > 40 s (FAIL); after, every Skip < 6 s, 2/2 pass.
- 4x CPU full file, old game vs fixed game: see board post.

## Next step
COORD: integrate 1a8595338 (and 1e670860c) into the candidate.
- 4x CPU full jungle.js: old game FAIL "Jungle Rescue teach again: Skip did not end the demo in 8 s" (x2), now a named fail
  instead of a 40 s throw; fixed game 7 ok, 0 fail (340 s).
- As a boy, Stage 1 first demo, Skip at 1366 (mouse) and 390 (touch): back on his own point in 2.4 s / 1.1 s, helicopter at
  the start, 0 page errors, nothing wider than the screen.
- Seen, not mine (G-JUNGLE owner): "earned preview" under the money is cut off at both sizes; at 390 the first-time
  "Drag anywhere to fly" bubble covers part of the mini-map.
