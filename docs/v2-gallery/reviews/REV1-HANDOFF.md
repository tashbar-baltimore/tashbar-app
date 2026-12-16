# REV1 HANDOFF (Review: Word Study and Grammar), session_01BjE2DZ2iqoc2VZDc1hhDvv
Seat rules: LAUNCH-PROMPT.md VERSION 3 + section 0 step 7. Never review own work (this session built Math g3/g4 lessons for seat 2L: never review MATH-G3, MATH-G4, MATH-G4b).

## Done
- WS-G4 ws6-10 (2026-12-16): all Needs work (builds missing; ws7 tch rule false). Batch file rev/g4b2.json.
- GRAM-G2 g2-6..10 (2026-12-16): 6, 9, 10 Ready; 7, 8 Needs work (false rules). Batch file rev/grb2.json.
- 2026-12-16: WS-G2-A re-review 2 (Units 1-15): Needs work. File `g2-words.json`; notes in `docs/v2-all/pieces/khaver-core.md`.

- 2026-12-16: WS-G2-A re-review 3: 9 meet the rules; ws3, 8, 9, 10, 12, 15 Needs work (false rules). Re-review 4 for those 6 when 1L asks.

- 2026-12-16: WS-G4 ws1-5 reviewed: Needs work (builds missing everywhere; false 'Write X' rules). Notes in core-words-45.md.

- 2026-12-16: GRAM-G2 g2-1..5 reviewed (`grammar-g2.json`; notes in core-grammar.md). Test kit fails on all grammar lessons: LESSONS product 3 vs 4 (builder 3L to fix).

## Next (exact)
1. WS-G5 ws1-5: batch written (rev/g5b1.json; keys are unit numbers), play running (rev/play8.log, aud8.json). Then `python3 <scratch>/rev/mkg5.py g5b1.json`, audit, mk, card note in core-words-45.md, WS-G5 queue row. Then WS-G4 ws11-15 (DIR=g4-words dump.js, mkg4.py), then WS-G5-B 6-10.
2. Then alternate WS-G4 (11-28) and WS-G5 (B, C, D), five units at a time.
3. Re-reviews when builders ask (WS-G2-A ws3,8,9,10,12,15; GRAM-G2 1-5, 7, 8; WS-G4 1-5).

## How
- Dump unit data: `node <scratch>/rev/dump.js N` (stub WSU, prints every field). Play: `STDAUDIT=aud.json G2ONLY=... G2SHOTS=dir node run1.js` (runner = playwright + v2/tests/g2-math-pv.js). Audit: `python3 docs/v2-all/program/audit.py aud.json`, then `mk.py`.

## Waits on
- nothing.
