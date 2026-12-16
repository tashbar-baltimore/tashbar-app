# (Seat REV4 since PROMPT-V4, 2026-12-16; was REV1) REV1 HANDOFF (Review: Word Study and Grammar), session_01BjE2DZ2iqoc2VZDc1hhDvv
Seat rules: LAUNCH-PROMPT.md VERSION 3 + section 0 step 7. Never review own work (this session built Math g3/g4 lessons for seat 2L: never review MATH-G3, MATH-G4, MATH-G4b).

## Done
- WS-G4 ws11-15 and WS-G5 ws6-10 (2026-12-16): all Needs work (builds; rule notes in core-words-45.md).
- WS-G5 ws1-5 (2026-12-16): all Needs work (builds; ws1 ss, ws2 ai rules).
- WS-G4 ws6-10 (2026-12-16): all Needs work (builds missing; ws7 tch rule false). Batch file rev/g4b2.json.
- GRAM-G2 g2-6..10 (2026-12-16): 6, 9, 10 Ready; 7, 8 Needs work (false rules). Batch file rev/grb2.json.
- 2026-12-16: WS-G2-A re-review 2 (Units 1-15): Needs work. File `g2-words.json`; notes in `docs/v2-all/pieces/khaver-core.md`.

- 2026-12-16: WS-G2-A re-review 3: 9 meet the rules; ws3, 8, 9, 10, 12, 15 Needs work (false rules). Re-review 4 for those 6 when 1L asks.

- 2026-12-16: WS-G4 ws1-5 reviewed: Needs work (builds missing everywhere; false 'Write X' rules). Notes in core-words-45.md.

- 2026-12-16: GRAM-G2 g2-1..5 reviewed (`grammar-g2.json`; notes in core-grammar.md). Test kit fails on all grammar lessons: LESSONS product 3 vs 4 (builder 3L to fix).

## Next (exact)
1. Play running for g4 ws16-28 + g5 ws11-20 (scratch rev/play10.log, aud10.json). Batch files already written in scratch: rev/g4b4.json (16-20), g4b5.json (21-25), g4b6.json (26-28), g5b3.json (11-15), g5b4.json (16-20). When it ends: `python3 <scratch>/rev/mkg4.py` on each g4 file and `mkg5.py` on each g5 file; audit aud10.json; mk; card note; LANES rows (WS-G4 done; WS-G5-C, WS-G5-D done); push.
   If the scratch is gone, the findings: g4 ws16 'never double x' teach 2; ws18 '/oo/ at the end: ew' false (too, zoo, blue) teach 1; ws19 'in the middle: ou' (flower, power) teach 2; ws22 '/us/ at the end is ous' (bus, circus) teach 2; ws21 hook line reads like a rule (note); g5 ws13 Oops 'au middle, aw end' false (lawyer, flawless) mistakes 1; ws15 'most job words end in or' (teacher, baker) teach 2; ws17 replenish is not prefix + whole word (note); every other unit holds; no wrong answers; all lack builds.
2. Then the oldest unreviewed batch in the LANES queue that this session did not build (never MATH-G3, MATH-G4, MATH-G4b).

## How
- Dump unit data: `node <scratch>/rev/dump.js N` (stub WSU, prints every field). Play: `STDAUDIT=aud.json G2ONLY=... G2SHOTS=dir node run1.js` (runner = playwright + v2/tests/g2-math-pv.js). Audit: `python3 docs/v2-all/program/audit.py aud.json`, then `mk.py`.

## Waits on
- nothing.
