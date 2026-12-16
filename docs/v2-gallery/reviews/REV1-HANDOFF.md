# (Seat REV3 since PROMPT-V4, 2026-12-16; was REV1) REV1 HANDOFF (Review: Word Study and Grammar), session_01BjE2DZ2iqoc2VZDc1hhDvv
Seat rules: LAUNCH-PROMPT.md VERSION 3 + section 0 step 7. Never review own work (this session built Math g3/g4 lessons for seat 2L: never review MATH-G3, MATH-G4, MATH-G4b).

## Done
- WS-G5 ws1-5 (2026-12-16): all Needs work (builds; ws1 ss, ws2 ai rules).
- WS-G4 ws6-10 (2026-12-16): all Needs work (builds missing; ws7 tch rule false). Batch file rev/g4b2.json.
- GRAM-G2 g2-6..10 (2026-12-16): 6, 9, 10 Ready; 7, 8 Needs work (false rules). Batch file rev/grb2.json.
- 2026-12-16: WS-G2-A re-review 2 (Units 1-15): Needs work. File `g2-words.json`; notes in `docs/v2-all/pieces/khaver-core.md`.

- 2026-12-16: WS-G2-A re-review 3: 9 meet the rules; ws3, 8, 9, 10, 12, 15 Needs work (false rules). Re-review 4 for those 6 when 1L asks.

- 2026-12-16: WS-G4 ws1-5 reviewed: Needs work (builds missing everywhere; false 'Write X' rules). Notes in core-words-45.md.

- 2026-12-16: GRAM-G2 g2-1..5 reviewed (`grammar-g2.json`; notes in core-grammar.md). Test kit fails on all grammar lessons: LESSONS product 3 vs 4 (builder 3L to fix).

## Next (exact)
1. Play running for g4 ws11-15 + g5 ws6-10 (scratch rev/play9.log, aud9.json). Batch files written in scratch: rev/g4b3.json (g4 11-15), rev/g5b2.json (g5 6-10), rev/g5b3.json (g5 11-15; not yet played). If the scratch is gone, the findings are: g4 ws11 'after w, or says /er/' (worn, sword) teach 2; ws13 'short vowel, then dge' (cabbage, village) teach 2; g5 ws6 oi/ou/au 'inside a word' false (royal, town, lawn, dawdle) teach 1; ws7 'consonant before o: es' false (pianos, photos) teach 1; ws8 doubling ignores x (fixing) teach 2; ws10 'one /n/ sound: double it' false (lemon, seven) mistakes 1; ws13 'au middle, aw end' false (lawyer, flawless) mistakes 1; ws15 'most job words end in or' (teacher, baker) teach 2; all others hold; no wrong answers; all lack builds.
2. Write: `python3 <scratch>/rev/mkg4.py g4b3.json`, `mkg5.py g5b2.json`; audit; mk; card notes in core-words-45.md; LANES rows; push. Then play g5 11-15 and write g5b3.
3. Then g4 ws16-20, 21-25, 26-28 and g5 ws16-20 (WS-G5-D); then the oldest unreviewed batch in the queue (never MATH-G3/G4/G4b: this session built them).

## How
- Dump unit data: `node <scratch>/rev/dump.js N` (stub WSU, prints every field). Play: `STDAUDIT=aud.json G2ONLY=... G2SHOTS=dir node run1.js` (runner = playwright + v2/tests/g2-math-pv.js). Audit: `python3 docs/v2-all/program/audit.py aud.json`, then `mk.py`.

## Waits on
- nothing.
