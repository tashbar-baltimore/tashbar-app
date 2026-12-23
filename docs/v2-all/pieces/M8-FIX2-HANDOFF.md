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

- Fresh review 2 (`m8-fix2-rev2.json`, not me): slope9, real9, est9 pass (0 wrong; lowest 4, 3, 4). table9 failed (the cheer showed the percent the pad then asked): fixed, the cheer has no number.
- pyth9: the sums no longer show on every tap (he works a² + b² = c², the why shows them). data9: the compare item asks each team's IQR on a pad (Q1 and Q3 numbered on the plots), then which is more spread out; stale big-moment comment gone; its brick-sort robot hook no longer uses timers (the unchanged lesson stalled the robot on a slow machine, 2 of 2 runs; now 2 of 2 pass).

## Next step
Fresh review 3 of table9, data9, pyth9. Then tran9 which-move on the floor picture, exp9 feel (pads in a row), solve9 rev1 SHOULDs (counter demo shows its buttons; a Together between no-answer and every-number). Then ask a REV seat (not me) for person-look records.

## Open (not mine to fix here)
- Art: sys9 (bicycle photo), solve9 and others use stock stand-ins; Meir: Dot's art only. Needs an art order (docs/art-orders).
- Plot grid is small at 390 (engine `plot` box is a % of the picture); readout helps. Shared engine change: owner of stage/pv.js.

## Checks
```
G2ONLY=g8-math/slope9 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js -v | grep -A3 g8-math
```

## 2026-12-23 update
- tran9: "Which move takes blue to red?" now draws both shapes on the floor grid (drawn act, data-wm buttons). Robot Done 1366/390, FAILS 0; mistakes 0.
- solve9: weN Together (count) added.
- Fresh review 3 (docs/v2-gallery/reviews/m8-fix2-rev3.json): table9, data9, pyth9 pass, lowest 4, 0 wrong.
- NEXT: exp9 feel fix (4 of 6 try items same power-rule pad; trailing zeros like 3.84000). Then SHOULDs: data9 Together for reading unnumbered ticks; pyth9 model "between which two?"; table9 re-roll tables where column total = row total.
- Later 2026-12-23: exp9 already plays its power rules in the sky (feel fix done by REV-M8); only the we3 hint fixed (M8h). table9 row tables re-rolled so column total != row total. pyth9 teach5 Watch me + we5 Together for "between which two?". data9 we2r Together reads Q1/median/Q3 off the plot. All robot Done 1366/390, FAILS 0; mistakes 0.
- NEXT: fresh review 4 (tran9, pyth9, data9, table9, exp9) -> docs/v2-gallery/reviews/m8-fix2-rev4.json; then art order for sys9/solve9 stock stand-ins; ask a REV seat for person-look records.
- Fresh review 4 (docs/v2-gallery/reviews/m8-fix2-rev4.json): tran9, pyth9, data9, exp9 pass (lowest 4), table9 pass (lowest 3: Q1 warm-up off-topic). 0 wrong. Then fixed: table9 warm-up 2 is now a row total (9 + 11); exp9 weS Together for a small number. Robot Done 1366/390, mistakes 0.
- NEXT: art M8-SYS9 waits on Dot (place when READY TO PLACE). A REV seat (not me) records the as-a-boy look (look.js) for the 17 g8 lessons. Optional: data9 Watch me counting ticks.
