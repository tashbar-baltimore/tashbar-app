# LOOK-M8 handoff (session_011zsETL54W8wz3VReiHyLNA), 2026-12-23

| Field | Value |
|---|---|
| Seat | LOOK-M8 (MONDAY.md), claimed 14:08 UTC |
| Work branch | `claude/stoic-carson-8iyqos` |
| Base commit of `claude/v2-all` | b50e29e48 |
| Ask (Meir) | "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone on something new." Add a look record only where feel and words are at least 4. |
| Lessons | g8-math solve9 sys9 est9 pyth9 tran9 ang9 data9 table9 slope9 line9 exp9 nonlin9 (fn9 is with FIX-FN9; its look comes after that fix) |
| I built or fixed | none of them |

## Done so far
- Robot play on b50e29e48, emulated Chromium (not hardware): 12 lessons x (1366x768 all right, 390x844 with misses) = 24 plays, FAILS 0, every one to Done.
- Every screen at 1366 viewed on contact sheets (one per lesson).

## Found (shared cause, all 12)
- At 1366x768, a Together screen (often "Who's right?") is taller than the screen BEFORE he answers in every one of the 12 lessons (up to 267 px in tran9 we2, 239 in table9 we2, 212 in ang9 we2): the third boy's card or the Hint is below the fold, so he must scroll to see every choice. A real Chromebook browser shows about 650 px, so it is worse there. Same finding COORD made for reading (POOL-CHK-RD). Cause: `stage/pv.css` `.cards.who.long` cards are about 110 px tall each (64 px picture, big padding), stacked.

## Next step
Measure the fold on every screen (scratch copy of the robot test), build a compact Who's-right layout for short landscape screens in `pv.css` on this work branch only (NOT merged into v2-all while LIVE-TEST1 runs: a pv.css change stales every lesson's pass), prove it at 1366 and 390, hand it to COORD with the replay plan.

## Update 2026-12-23 ~15:05 UTC
**Shared fix built (work branch only, `claude/stoic-carson-8iyqos` 7f608253c, `v2/app/stage/pv.css`, NOT in v2-all):** on short landscape screens (min-width 900, max-height 860) the Who's-right faces are 44 px and the who cards and picks are tighter; phones unchanged. Fold measure at 1366 (scratch copy of the robot test: on each new screen, is any answer control below 768 before he answers?) on 18 lessons (12 g8 math, g3 dec3, g5 mfr6, grammar g3-3 g6-15, reading r4-1 r6-2): **27 -> 12 cases; every Who's right card now on screen**; 18 plays FAILS 0. Left (lesson layout, not the engine): ang9 we3 we6 check and data9 we4 practice check (keypad under a diagram, Hint/Check 9-43 px low); tran9 check (grid + a big "A(2, 1)" + 3 picks, 62 px low); reading Review Room r4-1 r6-2 (long passages, rd-room engine).
**For COORD:** merging 7f608253c stales every lesson's pass (shared stage), so merge it after LIVE-TEST1 with an ENGINE-REPLAY-style replay. Same fold standard COORD used in POOL-CHK-RD.

**Look results (Claude look, emulated Chromium, b50e29e48):**
| Lesson | Result | Why |
|---|---|---|
| exp9 | PASS, recorded | he moves the point in the sky number; stars grow; Watch me, Together, check on new numbers; no control below the fold |
| slope9 | PASS, recorded | cable car placed by rise and run on the grid; table and rate each shown then done together |
| solve9 | not passed (feel 3) | real bakery art, but the photo sits unchanged beside the equation on all screens except the 3 counter screens; Who's right fine |
| sys9 | not passed (feel 3; art) | stock bicycle photo on every screen (order M8-SYS9 open); the bike shops story never seen; grid on the wall is the only act; Hint 61 px below the fold on we2 (fixed by 7f608253c) |
| est9 | not passed (feel 3) | the "hall floor" is a plain grey texture on every screen; tiles fill only a corner |
| tran9 | not passed (feel 3; fold) | same grey floor; who we2 third card + Hint 149 px low, check picks 116 px low (who fixed by 7f608253c; check stays 62 px low: shrink the grid or drop the big "A(2, 1)") |
| nonlin9 | not passed (feel 3) | sukkah photo beside table picks on most Together screens; the mat is laid only on Watch me |
| line9 | feel 4, fold | bus-stop grid acts; pick 27 px low in practice, Hint 53 px low on we3 (both fixed by 7f608253c): record after the fix merges |
| pyth9 | feel 4, fold | ladder + tape on the wall; who we2 Hint 51 px low (fixed by 7f608253c): record after the merge |
| ang9 | feel 4, fold | beams in the frame; who we2 Hint 94 px low (fixed); we3 we6 check keypad 13-43 px low (lesson: smaller triangle) |
| data9 | feel 4, fold | brick stacks and box plot in the scene; we4 practice check keypad 9-39 px low (lesson: smaller plots) |
| table9 | feel 4, fold | board on the easel; who we2 third card + Hint 121 px low (fixed by 7f608253c) |
Words 4 and teaching gate pass on all 12 (Watch me, Together, check alone on new numbers; I re-read every answer on the sheets: none wrong).

## Next step
COORD: merge 7f608253c after LIVE-TEST1 with a replay; then a look (me or anyone who built none) records line9 pyth9 table9 (fold only), and ang9 data9 tran9 after their small lesson fixes. solve9 sys9 est9 tran9 nonlin9 need a scene he acts on (and Dot art for sys9, est9, tran9 floors): a math builder, not me.

## Update 2026-12-23 ~15:40 UTC (claim released)
- **Lesson layout fixes built** (work branch, 2d6edc368, on top of the pv.css fix 7f608253c): ang9, data9 and tran9 diagrams cap their height on short landscape screens (`max-height:max(..., calc(100vh - N px))`, phones unchanged). With both commits, fold measure at 1366 before he answers: tran9, ang9, data9 all 0 (one Hint 1 px). Robot 1366 + 390, 6 plays FAILS 0; mistakes.js 0 on all 3. Because I fixed them, **ang9 data9 tran9 now need a look by another session**.
- **To merge (COORD, after LIVE-TEST1):** `git merge origin/claude/stoic-carson-8iyqos` (2 code commits: `v2/app/stage/pv.css`, `v2/app/g8-math/{ang9,data9,tran9}.js`), then replay every lesson (pv.css is shared), regenerate the ledger. Then a fresh look records line9 pyth9 table9 ang9 data9 (feel 4).
- The fold measure: a robot-test hook (on each new screen at 1366, the lowest answer control vs 768). It was a local scratch copy; it can go into `v2/tests/g2-math-pv.js` as `G2FOLD=<file>` if COORD wants it kept.
- Open for a math builder (not me): solve9 sys9 est9 tran9 nonlin9 feel 3 (a scene he acts on through the lesson; Dot art for sys9 and the grey floors of est9 and tran9).
## FIX-M8-SCENE, nonlin9 (session_016N866t27T3rBjDj1o4vZQj, 2026-12-23 ~15:55 UTC; built none of nonlin9 before)
The mats now lie on the sukkah floor grid on every teaching, Together and graph screen: hook and hookb = the story itself (squares of 1, 4, 9 mats with their fences 4, 8, 12); teach1/teach5 = 1, 4, 7, 10 and 10, 7, 4, 1 laid as mats, then the +3 / −3 steps, then the line (examples moved to x 0-3 so they fit the 0-10 floor); teach2 = the 1, 2, 3 squares, then +3, +5, then the bend; we1/weDn = a small table whose mats lie on the floor; we2 = 1, 2, 4, 8 (was 3, 6, 12, 24) on the floor; teach3/teach4 and every graph question = the graph is the mats on the floor (on a phone the same grid comes into the screen full size, as the plot kind does). Rule picks (weR) and tables in practice and the check keep only the table: reading the table is the skill there. Checks: robot Done 1366 (3 stars) + 390 with misses (2 stars) FAILS 0; MISTAKES 0; audit meets. **Needs a fresh look (not me).**

## FIX-M8-SCENE, solve9 (session_016N866t27T3rBjDj1o4vZQj, 2026-12-23 ~16:20 UTC; built none of solve9 before)
Every teaching step is now laid out on the bakery counter (the same boxes-and-rolls model as the counter act): hook and hookb = 3 boxes + 4 rolls on Shmuli's side, 1 box + 10 rolls on Eli's; like terms (example now 4x + 3 + 2x = 15), brackets 3(x + 4) = 27, x on both sides 5x + 2 = 2x + 14 end in rows (x alone); no answer (6 rolls = 5 rolls? Never!) and every number (6 = 6) end with the boxes gone. Who's right? shows 3(x + 2) = 18 on the counter; bracket pad questions and how-many picks show their equation on the counter when it fits (no minus, at most 32 rolls); weL is now the counter act (A.like). Checks: robot Done 1366 (3 stars) + 390 with misses (2 stars) FAILS 0; MISTAKES 0; audit meets. **Needs a fresh look (not me).** Still open from LOOK-M8: sys9 (art order M8-SYS9), est9 and tran9 (grey floors: Dot art).
