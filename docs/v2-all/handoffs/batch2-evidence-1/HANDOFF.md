# BATCH2-EVIDENCE-1 (Enterprise, session_01JPKZXDSYPw7HZBdZUg2t7c, DEC26 06:22 UTC)

Candidate `25c62f989`, lock `claude/claim-batch2-evidence-1`. Follows RELEASE-MATRIX-1 (batch 1 = the 14 first lessons). Evidence only: no lesson approved, no deploy, no data, no Grade 7/8 Grammar invented.

## Batch 2: the next 4 lessons per subject for Grades 5-8 (56 lessons), in the server's own order
Order from `src/V2Boys.js` `v2bNext_` on `src/V2Ladder.js` (approved + candidate), starting after batch 1 (`b2.js`, output `b2.json`, n = 2..5):

| Grade | Math | Spelling | Grammar | Reading |
|---|---|---|---|---|
| 5 | g5-math-mul6 (yard), g5-math-div6a (yard), g5-math-ord6 (yard), g5-math-expr6 (yard) | g5-words-ws2 (snowline), g5-words-ws3 (snowline), g5-words-ws4 (snowline), g5-words-ws5 (snowline) | grammar-g5-2 (switch-yard), grammar-g5-3 (switch-yard), grammar-g5-4 (switch-yard), grammar-g5-5 (case) | reading-r5-2 (word-tower), reading-r5-3 (word-tower), reading-r5-4 (word-tower), reading-r5-5 (word-tower) |
| 6 | g6-math-prop7 (sky-bridges), g6-math-dec7 (harbour), g6-math-gcf7 (yard), g6-math-fdp7 (harbour) | g6-words-ws2 (snowline), g6-words-ws3 (snowline), g6-words-ws4 (snowline), g6-words-ws5 (snowline) | grammar-g6-2 (switch-yard), grammar-g6-3 (switch-yard), grammar-g6-4 (switch-yard), grammar-g6-5 (switch-yard) | reading-r6-2 (word-tower), reading-r6-3 (word-tower), reading-r6-4 (word-tower), reading-r6-5 (word-tower) |
| 7 | g7-math-rat8b (sky-bridges), g7-math-dec8 (harbour), g7-math-simp8 (sky-bridges), g7-math-eq8 (sky-bridges) | g7-words-ws2 (snowline), g7-words-ws3 (snowline), g7-words-ws4 (snowline), g7-words-ws5 (snowline) | (no ladder) | reading-r7-2 (word-tower), reading-r7-3 (word-tower), reading-r7-4 (word-tower), reading-r7-5 (word-tower) |
| 8 | g8-math-slope9 (sky-bridges), g8-math-solve9 (sky-bridges), g8-math-line9 (sky-bridges), g8-math-exp9 (sky-bridges) | g8-words-ws2 (snowline), g8-words-ws3 (snowline), g8-words-ws4 (snowline), g8-words-ws5 (snowline) | (no ladder) | reading-r8-2 (word-tower), reading-r8-3 (word-tower), reading-r8-4 (word-tower), reading-r8-5 (word-tower) |

## Checks (all 56)
- **Cleared:** every one is 'ready' (ledger DONE: rules, robot at both sizes, independent look) in `V2_CANDIDATE` and CANDIDATE.json. None is gated, and none is on a resync 'closed' list.
- **Not stale:** each lesson's own html/js is the same on candidate `25c62f989` and board `baa92f895`.
- **Game map:** each lesson has its line in `v2/app/games/half.js` HALF.map with the same game the server names (70 of 70 for batches 1 and 2), so none ends on 'Coming soon'. `node v2/tests/half.js` on the candidate: EXIT 0 (every map level is in its game's bank).
- **Game opens as the lesson opens it** (`b2open.js`: the URL half.js builds, `?skill=…&lv=…&from=lesson`, built candidate site), at 1366 and at 390 touch: **56 of 56 open, 0 page errors, 0 'Coming soon' or 'no level', 0 sideways scroll**, and each shows its level (a counter such as '0 of 20', LOCK 1 OF 12, its first question, or the game's opening story). At 1366, 7 timeouts were my probe's own click on Switch Yard's animated 'Start the line'; the game had opened with its first sentence shown. Per-lesson results: `b2open-1366.json`, `b2open-390.json`.
- Games used: yard, sky-bridges, harbour, snowline, switch-yard, case (grammar-g5-5 → The Case Files, MECH.L05.01), word-tower. The batch-1 journeys played yard, sky-bridges, snowline, switch-yard and word-tower to the end with every server save accepted. **Harbour** (g6-math-dec7, g6-math-fdp7, g7-math-dec8) and **Case Files** (grammar-g5-5) have no older-grade journey play with server saves: open only here.

## Limits
Games opened, not played to the end; lessons not replayed here (their DONE covers it); emulation, not a Chromebook; money not exercised.

## For COORD and the HoS: batch 2 and what still gates it
- **Batch 2 = the 56 above.** Quickest safe split: **2a = 52** (all but the 4 on Harbour and Case Files) can follow batch 1 as soon as its gates clear. **2b = 4**: g6-math-dec7, g6-math-fdp7, g7-math-dec8 (Harbour) and grammar-g5-5 (Case Files), after one played older-grade round of each with server saves accepted (a JOURNEY-G57-GAMES-style run of just those 4).
- Same gates as batch 1: the HoS approves each lesson; a full kit pass on the candidate that carries them; a physical Chromebook look; money off; rollback = remove the rows.
- Grade 7 and 8 Grammar: no ladder and no 2.0 lessons (RELEASE-MATRIX-1). Not in any batch until a builder makes them.
