# HANDOFF: math seat M3 (The Builders' Yard: every level to GREAT-GAMES 4+)

Seat M3: session_01RHWB46NiU4vYH19YunJa2r, from 2026-12-20. Lock `claude/claim-math-M3`. Work on `claude/v2-all`, code `v2/app/games/yard/`.
Older history: `builders-yard-HANDOFF.md` (2G), `J2-HANDOFF.md` (pv levels), card `builders-yard.md`.

## Found at start (2026-12-20)
- 69 levels in 4 chapters (c00 Tiny Yard K1-K5, c0 Little Yard A1-A9, c1 B/E/C/J/D/W, c2 Quarry Q/R/X/V/M/N/Z/G/U). Owner 2G quiet since 2026-12-18 17:28.
- Last whole-game GREAT-GAMES score (J2 re-review on the 13 pv levels, `yard-pv-j2-fix.json`): all 4+ except graphics 3. The other 56 levels were reviewed one batch at a time for correctness (YARD-CS1..CS9, YARD-K, YARD-R, YARD-3A: PASS) but never scored on the 10 GREAT-GAMES ingredients.
- Graphics 3 waits on order GAME-E5-4 (DRAFT, not sent; this session's Gmail has no thread with the image account either). HOS QUESTION: please send `docs/art-orders/GAME-E5-4.md` from the image account (or tell a builder its address).

## Done
- 2026-12-20: game-mistakes G3f 19 -> 0: `bank.js items()` keeps one of two orders with the same words, answer and length (X1 14, Q2 2, Q7 2, R2 1 dropped; spoken-only orders kept). Baseline line for yard removed. yard-screen-check 7,671 keys 0 bad.

- 2026-12-20: M5/M6 (add and take away in columns past 9,999) now play on a COLUMN BOARD (GREAT-GAMES 10, the skill is the action): the two numbers stand in columns, he fills the answer from the ones column left (keypad), the column he works on is lit, a carried 1 flies up above the next column ("Ten tens make one hundred!"), a take-away trade crosses out the top digit and writes its new worth (across zeros each 0 becomes 9) when he reaches that column; the wagon's sign grows with his number. The trades come from the numbers, never from his digits. `yard.js taps` types column levels from the right and fails with no board. Looked at M5 1366, M6 1366 and 390. taps:M5,M6,M1 and play:M5,M6 ok.

## EXACT NEXT STEP
1. (asked 2026-12-20 03:00, running on the build BEFORE the column board) Fresh GREAT-GAMES review of ALL 69 levels (a reviewer that never built in the Yard), per chapter, scores 1-5 on the 10 ingredients, at 1366 and 390. File `docs/v2-gallery/reviews/yard-m3-all.json`.
2. Fix every score below 4 that code can fix, weakest first; re-review.
3. Graphics: when GAME-E5-4 arrives, put it in (`world.js` stand-ins listed in the order).

## How to run the checks
- `node docs/v2-all/program/game-mistakes.js yard -v` (0)
- `node docs/v2-all/program/yard-screen-check.js | tail -1` (bad 0)
- `YARD_ONLY=play:<ids> node v2/tests/yard.js` (each level with a miss at 390), `YARD_ONLY=taps:<ids>`, `YARD_ONLY=race`.
