# REV1 HANDOFF (Review: Word Study and Grammar), session_01BjE2DZ2iqoc2VZDc1hhDvv
Seat rules: LAUNCH-PROMPT.md VERSION 3 + section 0 step 7. Never review own work (this session built Math g3/g4 lessons for seat 2L: never review MATH-G3, MATH-G4, MATH-G4b).

## Done
- 2026-12-16: WS-G2-A re-review 2 (Units 1-15): Needs work. File `g2-words.json`; notes in `docs/v2-all/pieces/khaver-core.md`.

- 2026-12-16: WS-G2-A re-review 3: 9 meet the rules; ws3, 8, 9, 10, 12, 15 Needs work (false rules). Re-review 4 for those 6 when 1L asks.

- 2026-12-16: WS-G4 ws1-5 reviewed: Needs work (builds missing everywhere; false 'Write X' rules). Notes in core-words-45.md.

- 2026-12-16: GRAM-G2 g2-1..5 reviewed (`grammar-g2.json`; notes in core-grammar.md). Test kit fails on all grammar lessons: LESSONS product 3 vs 4 (builder 3L to fix).

## Next (exact)
1. GRAM-G2 g2-6..10: read each file (sed 's/^ *//' g2-N.js), batch file grb2.json, `python3 <scratch>/rev/mkgr.py grb2.json`, play (G2ONLY=grammar/g2-6..10, STDAUDIT), audit, mk, card note in core-grammar.md, queue row.
2. Then WS-G4 ws6-10 once 1L2 has fixed the 'Write X' rules everywhere (or if they have not after a while, review anyway).
3. Re-reviews when builders ask (WS-G2-A ws3,8,9,10,12,15; GRAM-G2; WS-G4 1-5).

## How
- Dump unit data: `node <scratch>/rev/dump.js N` (stub WSU, prints every field). Play: `STDAUDIT=aud.json G2ONLY=... G2SHOTS=dir node run1.js` (runner = playwright + v2/tests/g2-math-pv.js). Audit: `python3 docs/v2-all/program/audit.py aud.json`, then `mk.py`.

## Waits on
- nothing.
