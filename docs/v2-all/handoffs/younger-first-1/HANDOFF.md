# YOUNGER-FIRST-1 — first lesson and game in each empty K-4 cell (evidence only)

Session session_01JPKZXDSYPw7HZBdZUg2t7c. Candidate `77a714a33` (run 15). Read-only: real `src/V2Ladder.js` lists and `v2/app/games/half.js` from that commit; no server, no students, no deploy.
Re-run: copy V2Ladder.js, CANDIDATE.json, half.js from the candidate next to `yf.js`, then `node yf.js`.

## The 7 empty cells: first lesson = first rung of the grade (rung index 0 in every cell)
| Cell | First lesson | Game (HALF.map) | Status | Changed since receipt? | Receipt |
|---|---|---|---|---|---|
| K Math | g0-math-look5 | k-numbers, K Numbers: Peek (MATH.NUM.L01.01) | ready | no (vs de78e9bcf) | JOURNEY-K1: FAILS 0, saved, next say10 |
| K Word study | k-read-r1 | k-abc, The Picture Train (WS.GK.R01) | ready | no (vs de78e9bcf) | JOURNEY-K1: **1 MUST, K ABC Home counts as playing** |
| G1 Math | g1-math-add1 | sky-bridges (MATH.OPS.L02.01, A5,A6) | ready | no | JOURNEY-K1: FAILS 0 |
| G1 Reading | reading-r1-1 | word-tower (RDG.L01.01) | ready | no | JOURNEY-K1: FAILS 0 |
| G2 Reading | reading-r2-1 | word-tower (RDG.L02.01) | ready | no (vs 4bf441eb4) | JOURNEY-G24-GAMES 390: FAILS 0 |
| G3 Spelling | g3-words-ws1 | snowline (WS.G3.U01) | ready | no (vs 4bf441eb4) | JOURNEY-G24-GAMES: **M1 money-off end card** |
| G4 Reading | reading-r4-1 | word-tower (RDG.L04.01) | ready | no (vs 4bf441eb4) | JOURNEY-G24-GAMES 390: FAILS 0 |

`git diff --stat de78e9bcf 77a714a33` and `4bf441eb4 77a714a33` over these pages, their games, half.js, V2Boys.js and V2Ladder.js: **empty**. So the receipts still hold. **No new first-game proof was needed, and none was run.**

## What blocks two cells: fixes that passed review but are NOT in the candidate
- **K Word study (K ABC Home):** REV-KABC-HOME-EXIT PASSED with 1 added condition, exact `509e1cf` on `claude/rev-kabc-home-exit`. It is not an ancestor of 77a714a33, and k-abc/play.html has no `'exit'`. The raw KABC-HOME-EXIT.patch applies clean. **Owner: COORD adopts 509e1cf (the patch + the condition), not the raw patch.**
- **G3 Spelling and every money-off end card (M1):** REV-NOMONEY-END PASSED with 1 added line, exact `ea14e94` on `claude/rev-nomoney-end`. It is not in the candidate, and NOMONEY-END.patch still applies clean. **Owner: COORD adopts ea14e94.**

## The 3 shared ladder rungs vs owner fix 32154519e (FIX-SLICE-GAPS, REV PASSED)
- 32154519e (DEC25 20:00 UTC) is **not** an ancestor of 77a714a33. That is why the 3 rungs (`/g5-math/div6b.html#2`, `/reading/t0044.html#2`, `/g1-words/ws9.html` on the G1 Reading ladder) still have no row of their own.
- Its V2Give.js and tools/v2-ladder.js parts apply clean. Its **generated src/V2Ladder.js part does NOT apply** (`patch failed: src/V2Ladder.js:565`). Adopt by applying the two source parts and re-running tools/v2-ladder.js, not by hand-editing V2Ladder.js.
- No wrong level was seen in a boy's journey, beyond the missing rows. **Owner: session_016N866vSEKwa5PjJEundMbN / COORD. Not built again here.**
