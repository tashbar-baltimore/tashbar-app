# GR5-FIX2 and GR4-FIX handoff (session_01CJTs1epcLF4T32djrnbZUq, 2026-12-22)

## Done
- **GR4-FIX:** all 40 Grade 4 grammar lessons (`grammar/g4-*`) are VERIFY (look). MISTAKES 0 on all 40; rules check 40 of 40 meet; robot Done at 1366 and 390 on all 40; fresh review `docs/v2-gallery/reviews/gr4fix-fresh.json` (0 wrong, lowest 3, its 7 MUSTs fixed).
- **GR5-FIX2 (taken from GR-BUILD, quiet since 02:48):**
  - Game halves: g5-16 → Switch Yard OG5 "Tomatoes and the Team" (bank rows made by Z-GRAM-G5 on `claude/z-gram-g5-build`, brought in); g5-17 → new level IP5 "Geese and Mice" (GRAM.L05.14); g5-18 → AP5 (appositives, made for g5-48) now `also: ["GRAM.L05.15"]`. `half.js` lines with `lv`. `game-mistakes.js switch-yard` clean; `v2/tests/half.js`: my lines pass (its one fail is g0-math/miss, MK-FIX's).
  - Scene rule (S1): g5-1, 5, 7, 8, 9, 11, 12, 14, 36, 39, 40, 45, 47 now have at least 3 hands-on items a level and 4 in the check (sorts, taps on the sentence, mark gaps, builds), appended to each pool. All 23 GR5-FIX2 lessons: MISTAKES 0, lines off the baseline.

## Next step
1. Robot play + rules at both sizes on the 23 (running at the time of writing; outputs merged with `ledger.js --play <commit>` and `audit.py`).
2. Fresh review `docs/v2-gallery/reviews/gr5fix2-fresh.json` (fresh agent): fix its MUSTs, re-run MISTAKES and the robot on what changed.

## Decisions
- `gr-unit.js` (the maker) is GR-A's: no edit here. Every fix is in the lesson's own data file.
- g5-37 stays with REV-GR3-FIX.
- Taps never use a word twice in their line (the tap finds by exact word); sorts avoid "only one kind has an end mark".

## How to run the checks
```
node docs/v2-all/program/mistakes.js grammar/g5-1 -v
STDAUDIT=a.json G2ONLY=grammar/g5-1 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
python3 docs/v2-all/program/audit.py a.json
node docs/v2-all/program/game-mistakes.js switch-yard
```
