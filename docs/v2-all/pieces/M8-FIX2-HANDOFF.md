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

## Done (each: robot Done 1366 + 390, mistakes.js 0 found, looked at the Watch me and a Together screen)
- slope9: Watch me on the mountain (the car 1 across); BOX raised so x numbers show; readout; no A-to-B line in climb.
- line9: Watch me draws from b on the road grid; pale board under the grid (bus-stop dots no longer look like points); readout.
- fn9: Watch me jar 3 on the chart; "back to x" now taught before it is asked; pale board (no grid lines over faces).
- sys9: Watch me the bike where the lines cross; pale board over the photo.
- solve9: counter Watch me right after "x on both sides"; varied try; the box shows behind a small x tag.
- root9: Watch me a square of 36 tiles; x² number line done together; 4 of 6 try on the board.
- real9: Watch me sorts three cards; hook choice not longest-is-right.
- All 7: no big moment / What went wrong / mixed review (1b); `game:` in PV.run; test LESSONS lines now minPaid 12, product 0.

- Fresh review 1 (`docs/v2-gallery/reviews/m8-fix2-rev1.json`, not me): 0 wrong answers; line9 fn9 sys9 solve9 root9 pass; slope9 (table never taught) and real9 (−2 called whole) failed: both fixed (slope9: Learn + Together for the given-slope move and for a table, pale board, plainer warm-up and level names; real9: "a minus number is not whole", a worked decimal-to-fraction, 2π taught). Replayed 1366 + 390, mistakes 0.
- est9: "Tap the square N is closer to"; hook shows the scene; dead ROOMS gone. table9: he works every row percent himself (a pad after the taps); one slip-sort in the check.

## Next step
Fresh review 2 of slope9, real9, est9, table9 (running/next). Then pyth9 runline, tran9 which-move, data9 IQR pad, exp9 feel; solve9 SHOULDs from rev1 (counter demo shows its buttons, a Together between no-answer and every-number).

## Open (not mine to fix here)
- Art: sys9 (bicycle photo), solve9 and others use stock stand-ins; Meir: Dot's art only. Needs an art order (docs/art-orders).
- Plot grid is small at 390 (engine `plot` box is a % of the picture); readout helps. Shared engine change: owner of stage/pv.js.

## Checks
```
G2ONLY=g8-math/slope9 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js -v | grep -A3 g8-math
```
