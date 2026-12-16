# Word Study Grades 4-5 (seat 1L2, docs/v2-all/program/LAUNCH-PROMPT.md)

Seat: session_012aQwkz9B1hYghUaQ3RKNTm, 2026-12-16. Pair: seat 1G (Snowline) adds a game level for each lesson here, same code.

## Skill map (done 2026-12-16)
`program.json` → Word Study → grades 4 and 5: all 28 units of each book in her order, codes `WS.G4.U01`-`WS.G4.U28` and `WS.G5.U01`-`WS.G5.U28` (from `docs/v2-all/khaver-core/sources/spelling-g4.md`, `spelling-g5.md`). Grade 3 waits for her Grade 3 book (PLAN.md S3: the file was too big to download).

## How the lessons are built
- Folder `v2/app/g4-words/` (then `g5-words/`), one data file per unit on the shared unit maker `v2/app/g2-words/ws-unit.js` (same screens as Grade 2: hook, warm-ups, 3 Watch me, 4 together, ladder, fix the note, What went wrong?, mixed review, spelling test, done).
- Words: hers first; where the source shows only part of her 20, the rest are words of the same pattern, marked "added" in the file's head.
- Our own sentences (frum life, boys' names, kosher food); pictures only from `art/`.

## Lessons done to unit: Grade 4 Unit 1 (ws1, tested 1366 + 390)
## Game levels done to unit: none (seat 1G)
## Next
Batch 1: Grade 4 Units 1-5 (short vowels; long a, e, i, o), tested with `G2ONLY=g4-words/wsN` in `v2/tests/g2-math-pv.js`.
