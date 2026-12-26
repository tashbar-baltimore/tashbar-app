# JOURNEY-K1 (session_012D4Av6HF3r7TXAumKnNgpV, 2026-12-26)

The candidate `de78e9bcf` was checked with real server code (runtime + fakefs) and the real approved list. A made-up teacher signed up made-up K and Grade 1 boys (v2bSignUp).

## Result: 1 MUST (K ABC), otherwise FAILS 0
- **journey.js** (JOURNEY-G24's probe, which now also spots a game in any `/k-<name>/` folder): `JG=G0,G1 JW=1366` and `JW=390` each FAILS 0, 26 ok (run-j1366, run-j390).
  - **K boy:** his desk has 2 tiles, Math (Level K · See how many, 1 to 5) and Word Study (Kindergarten Reading · K-R1); Grammar and Reading say "Not part of your work yet".
    - Each lesson is answered by taps, then its game: K Numbers Peek for Math, K ABC The Picture Train for Word Study.
    - The server saves each lesson and moves him on (g0-math-say10, k-read-r2). A fresh sign-in shows the next lessons.
  - **G1 boy:** 3 tiles, Math add1 → Sky Bridges, Word Study ws1 → Snowline, Reading r1-1 → Word Tower. All three are saved and moved on, and survive a fresh sign-in.
- **play-k1.js (kit) on the candidate:** FAILS 0 when run alone on a full checkout (run-playk1-alone at the end: C castle 1366 and 390 ok).
  - My first runs failed 6. Two were the browser closing while two journeys ran at the same time. Four were the castle, because my light checkout had no `packs/` folder and kmMyMap reads a pack for a 1.0 boy's grade. Neither is a candidate fault.
- **MUST-1 (K ABC, `v2/app/k-abc/play.html`): Home in the game half counts as playing the game.**
  - From a lesson, both Home and Next send 'half-done', so half.js closes with 'done'. A K boy who taps the house 3 s after the game opens gets PV.log.game='played', the lesson Done with ★★★, v2bFinished, and K-R2 on his desk (run-jhome, `JHOME=1`).
  - The rule in half.js: an exit is never counted as playing.
  - Fix: **KABC-HOME-EXIT.patch** (one listener). Home before the end card sends `{half:'exit'}`, which the candidate's half.js already handles; Next, or Home on the end card, sends 'half-done'.
  - With the patch: game 'exit', "You passed the check! Play the game to finish." with Play the game, no v2bFinished, and K-R1 stays (run-jhome-fix; its 4 FAILs are what leaving the game should do).
  - kabc-msg.js: home mid-game → {half:'exit'}; home on the end card → 'half-done'; next on the end card → 'half-done'.
  - K Numbers Peek did not close on its home tap (no game key logged), so it is not affected.
- **NITs:**
  - The K Word Study tile reads "Kindergarten Reading · K-R1". "K-R1" means nothing to a 5-year-old, and Math says "Level K Math".
  - With money off, the K-R1 Done still says "$0.00 earned" (the stage line, M1 of JOURNEY-G24-GAMES, REV-NOMONEY-END).
  - v2Comeback is not defined (as before).

## How to run
From a full candidate checkout (with `packs/`): `JG=G0,G1 JW=1366 node docs/v2-all/handoffs/journey-k1/journey.js`. JHOME=1 taps the game's home 3 s in.
