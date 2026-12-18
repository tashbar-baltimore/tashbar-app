# V2FIX-1 HANDOFF (Prompt A, steps 1, 3, 4, 6) · claim branch `claude/claim-v2fix-1` · session_01JPKZXGJnQ59BzEAjkVWuiZ

Why this seat (2026-12-18 18:40 UTC): the review queue in LANES.md has a result on every row; launch1, Royal Road, Kriyah Kingdom and K1M were all pushed to in the last 2 hours.

## Done
- **Step 1, the game banks (J1's "Next 3"):** `docs/v2-all/program/game-mistakes.js` + `v2/tests/game-mistakes.js` + `game-mistakes-baseline.json`.
  8 banks, 344 levels, ~32,700 items, under a second. Checks MISTAKES 0b/43, 3/3b, 3d/94, 118, 7c, 3f, 3c/97. Planted-mistake test: all 7 fire.
  Found (written on the owners' files, not fixed here): Case Files F1, W2 right tile longest; Word Tower R3-5 right lantern longest; Builders' Yard 19 repeated orders (X1 14, Q2 2, Q7 2, R2 1). Page: `docs/v2-all/GAME-MISTAKE-CHECKS.md`.
  Decided: Switch Yard two-track lines are not two-choice (game.js cutLine() deals them as a group, MISTAKES 43); fixed buttons (same labels every car) are not counted for "longest"; Market errands are drawn as the game draws them (errand k of 8).
- **Step 3 (reading fails):** nothing to do here: J3 (`claude/happy-keller-38a0vn`) has 51 of 52 ready and all 8 HoS reading notes in the player; only T-0002 (Grade 1) is draft.

## Exact next step
1. Step 1, still open from Prompt A: Midbar Dash and Quiz Show have no `bank.js` shape like the others (midbar-dash/data.js, quiz-show/boards); add their adapters to `game-mistakes.js`.
2. Step 6 TIDY: mark each QUIET job in `docs/v2-all/STATUS.md` "finish" or "superseded" with one reason (never delete another piece's files).
3. Step 4 ENGINE: only with the Reading owner (J3) agreeing; the Review Rooms are theirs.

## How to check
`node docs/v2-all/program/game-mistakes.js -v` · `node v2/tests/game-mistakes.js` · after an owner fixes: `node docs/v2-all/program/game-mistakes.js --md docs/v2-all/GAME-MISTAKE-CHECKS.md` and lower the baseline (never raise it).
