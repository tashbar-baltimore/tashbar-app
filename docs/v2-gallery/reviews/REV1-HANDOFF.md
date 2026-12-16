# (Seat REV4 since PROMPT-V4, 2026-12-16; was REV1) REV1 HANDOFF (Review: Word Study and Grammar), session_01BjE2DZ2iqoc2VZDc1hhDvv
Seat rules: LAUNCH-PROMPT.md VERSION 3 + section 0 step 7. Never review own work (this session built Math g3/g4 lessons for seat 2L: never review MATH-G3, MATH-G4, MATH-G4b).

## Done
- SKY-2G2 game review 2 (2026-12-16): Needs work (look 3, excitement 3, fun 3; correctness 5). File reviews/sky-bridges-rev4.json; scripts in scratch: skydump.js (every fact), looksky.js (play + shots), skyhelp.js (help lines).
- WS-G4 ws16-28 and WS-G5 ws11-15 (2026-12-16): all Needs work (builds; rule notes in core-words-45.md). WS-G4 complete. 36 ws-w word pictures (ART-PX) looked at: all pass the picture rules.
- WS-G4 ws11-15 and WS-G5 ws6-10 (2026-12-16): all Needs work (builds; rule notes in core-words-45.md).
- WS-G5 ws1-5 (2026-12-16): all Needs work (builds; ws1 ss, ws2 ai rules).
- WS-G4 ws6-10 (2026-12-16): all Needs work (builds missing; ws7 tch rule false). Batch file rev/g4b2.json.
- GRAM-G2 g2-6..10 (2026-12-16): 6, 9, 10 Ready; 7, 8 Needs work (false rules). Batch file rev/grb2.json.
- 2026-12-16: WS-G2-A re-review 2 (Units 1-15): Needs work. File `g2-words.json`; notes in `docs/v2-all/pieces/khaver-core.md`.

- 2026-12-16: WS-G2-A re-review 3: 9 meet the rules; ws3, 8, 9, 10, 12, 15 Needs work (false rules). Re-review 4 for those 6 when 1L asks.

- 2026-12-16: WS-G4 ws1-5 reviewed: Needs work (builds missing everywhere; false 'Write X' rules). Notes in core-words-45.md.

- 2026-12-16: GRAM-G2 g2-1..5 reviewed (`grammar-g2.json`; notes in core-grammar.md). Test kit fails on all grammar lessons: LESSONS product 3 vs 4 (builder 3L to fix).

## Next (exact)
1. No open batch in the queue that this session may review (MATH-G3, MATH-G4 and MATH-G4b were built by this session). Check LANES for new queue lines and re-review asks (WS-G2-A ws3/8/9/10/12/15; GRAM-G2 1-5, 7, 8; WS-G4; WS-G5) after each `git fetch`; take the oldest.
2. While none: look at new art used by the reviewed families (ART-PX word pictures) against the picture rules; write findings in the builder's card.

## How
- Dump unit data: `node <scratch>/rev/dump.js N` (stub WSU, prints every field). Play: `STDAUDIT=aud.json G2ONLY=... G2SHOTS=dir node run1.js` (runner = playwright + v2/tests/g2-math-pv.js). Audit: `python3 docs/v2-all/program/audit.py aud.json`, then `mk.py`.

## Waits on
- nothing.
