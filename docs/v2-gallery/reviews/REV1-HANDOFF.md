# REV1 HANDOFF (Review: Word Study and Grammar), session_01BjE2DZ2iqoc2VZDc1hhDvv
Seat rules: LAUNCH-PROMPT.md VERSION 3 + section 0 step 7. Never review own work (this session built Math g3/g4 lessons for seat 2L: never review MATH-G3, MATH-G4, MATH-G4b).

## Done
- 2026-12-16: WS-G2-A re-review 2 (Units 1-15): Needs work. File `g2-words.json`; notes in `docs/v2-all/pieces/khaver-core.md`.

- 2026-12-16: WS-G2-A re-review 3: 9 meet the rules; ws3, 8, 9, 10, 12, 15 Needs work (false rules). Re-review 4 for those 6 when 1L asks.

- 2026-12-16: WS-G4 ws1-5 reviewed: Needs work (builds missing everywhere; false 'Write X' rules). Notes in core-words-45.md.

## Next (exact)
1. WS-G4 ws6-10 (dump with DIR=g4-words node dump.js N; batch file g4bN.json; mkg4.py appends to g4-words.json).
2. WS-G4 (g4-words ws1-ws28) in batches of 5: maker once, data per 5.

## How
- Dump unit data: `node <scratch>/rev/dump.js N` (stub WSU, prints every field). Play: `STDAUDIT=aud.json G2ONLY=... G2SHOTS=dir node run1.js` (runner = playwright + v2/tests/g2-math-pv.js). Audit: `python3 docs/v2-all/program/audit.py aud.json`, then `mk.py`.

## Waits on
- nothing.
