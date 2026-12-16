# Word Study Grades 4-5 (seat 1L2, docs/v2-all/program/LAUNCH-PROMPT.md)

Seat: session_012aQwkz9B1hYghUaQ3RKNTm, 2026-12-16. Pair: seat 1G (Snowline) adds a game level for each lesson here, same code.

## Skill map (done 2026-12-16)
`program.json` → Word Study → grades 4 and 5: all 28 units of each book in her order, codes `WS.G4.U01`-`WS.G4.U28` and `WS.G5.U01`-`WS.G5.U28` (from `docs/v2-all/khaver-core/sources/spelling-g4.md`, `spelling-g5.md`). Grade 3 waits for her Grade 3 book (PLAN.md S3: the file was too big to download).

## How the lessons are built
- Folder `v2/app/g4-words/` (then `g5-words/`), one data file per unit on the shared unit maker `v2/app/g2-words/ws-unit.js` (same screens as Grade 2: hook, warm-ups, 3 Watch me, 4 together, ladder, fix the note, What went wrong?, mixed review, spelling test, done).
- Words: hers first; where the source shows only part of her 20, the rest are words of the same pattern, marked "added" in the file's head.
- Our own sentences (frum life, boys' names, kosher food); pictures only from `art/`.

## Lessons done to unit: Grade 4 Units 1-5 (`v2/app/g4-words/ws1-5`: short vowels; long a, e, i, o). Each reaches Done at 1366 (all right, 3 stars) and 390 (with misses, set B), 0 fails. DRAFT: not yet reviewed by an independent reviewer.
## Game levels done to unit: none (seat 1G)
## Next
1. Independent review of Grade 4 Units 1-5 (every answer right, no score below 3); her 3 passes (edit, line edit, proofread).
2. Batch 2: Grade 4 Units 6-10 (prefixes; digraphs; three-letter blends; r-controlled /är/ /ôr/; suffixes).
3. Seat 1G: Snowline levels for WS.G4.U01-U05, then `HALF.map` lines.

## Decisions
- Shared engine `ws-unit.js` takes `teams` per unit (Grade 4 letter teams: ea, ai, igh ...), so "say it slowly" keeps them together; Grade 2 units unchanged.
- `pv.css`: on phones the sound boxes are 38px and wrap, so 8-letter words fit at 390px (CHANGES.md).
- Where her source shows only part of a unit's 20 words, added words of the same pattern are listed in each file's head.

## How to test
`G2ONLY=g4-words/ws1,g4-words/ws2 node <runner>` with `v2/tests/g2-math-pv.js` (LESSONS has g4-words/ws1-5).
