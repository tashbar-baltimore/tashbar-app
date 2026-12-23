# M8-FIX2 handoff (Grade 8 math: REV-M8's open findings)

| Field | Value |
|---|---|
| Seat / session | M8-FIX2 / session_01DTZeS745NFLKV4QaWMyq9Y |
| Lock branch | `claude/claim-m8-fix2`; work branch `claude/pensive-brahmagupta-ca5xg3` (merged into `claude/v2-all`) |
| Base commit of `claude/v2-all` | 988d91a8 |
| HoS ask, his words | "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone on something new. No filler." |
| Files I own | `v2/app/g8-math/*.js` (17 lessons), my lines in `v2/tests/g2-math-pv.js` LESSONS |
| Shared files I do not edit | `v2/app/stage/pv.js`, `stage.js`, `g4.js`, `games/` |

## Plan (from rev-m8-1..5)
1. TEACH-PRACTICE-DEEPEN 1b shape (warm-up, each way shown then done together, a short try of 6, the check; no big moment, What went wrong, mixed): slope9, line9, fn9, sys9, solve9, root9, real9 (exp9 and nonlin9 were done by REV-M8).
2. Plot fixes: x numbers cut off, readout, grid off busy spots (slope9, line9, fn9, sys9, nonlin9).
3. Small mustFix: est9 labels, pyth9 runline, tran9 which-move, data9 IQR pad, table9 I.rel, solve9 A.like, exp9 feel (pads in a row).
4. Fresh review (not me) of every changed lesson; robot play both sizes; mistakes.js.

## Done
- slope9: 1b shape (Watch me on the mountain: the car 1 across; Together after each way; try 6; check). BOX raised so x numbers show; readout "The car is at (x, y)"; no A-to-B line in climb. Robot Done 1366 + 390, mistakes 0.

## Next step
line9 the same way.

## Checks
```
G2ONLY=g8-math/slope9 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js -v | grep -A3 g8-math
```
