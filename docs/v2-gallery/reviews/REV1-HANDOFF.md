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
- 2026-12-16: CASE-1-FIX2 (The Case Files 2.0 re-review 2): Needs work (look 4, correctness 5, excitement 4, fun 4, feel 4; 0 wrong in 536; all 4 fixes in). `case-files-rev4.json`, notes in case-files.md.
- 2026-12-16: SNOW-2 (Snowline review 2): Needs work (look 3, correctness 5, excitement 3, fun 3, feel 4; 0 wrong in 707). `snowline-rev2.json`, notes in snowline.md. Scripts: scratch snowdump.js, snowc.js, looksnow.js.
- 2026-12-16: MATH-G5 (times0, share0, sq1, div3, div4) reviewed: `math-g5.json`; sq1 has a wrong answer (oops 6 x 2 = 12 is also right). Notes in math.md. A re-review of sq1 after the fix is fine for this session (different batch from MATH-G3/G4).

## Next (exact)
0. 2026-12-16 11:16 UTC: 3 empty check-ins in a row (09:39, 10:25, 11:16): check-ins stopped (save credits). When this session or its credits come back: `git fetch`, read only the LANES queue rows, take the oldest open review this session may review; then set check-ins again.
1. After SNOW-2 (2026-12-16) the queue had nothing open this session may review (MATH-G4d re-reviews col3/pv10k, built by this session, and 1G has it). A check-in is set; on it: `git fetch`, read only the LANES queue rows; take the oldest row with an empty reviewer column or a RE-REVIEW ask. Never: MATH-G3/G4/G4b/G3-FIX/G4d, SKY-2G2-FIX/FIX2, CASE re-reviews after CASE-1-FIX2 or SNOW-2 re-reviews (a new reviewer each round), anything built by this session. Stop check-ins after 3 empty ones.
2. Scripts (scratch, may be gone): rev/dump.js, mkg4.py, mkg5.py, mkgr.py, run1.js; skydump.js, looksky.js, skyhelp.js; casedump.js, casedup.js, lookcase.js; snowdump.js, snowc.js, looksnow.js. If gone, rebuild from the "How" notes below.

## How
- Dump unit data: `node <scratch>/rev/dump.js N` (stub WSU, prints every field). Play: `STDAUDIT=aud.json G2ONLY=... G2SHOTS=dir node run1.js` (runner = playwright + v2/tests/g2-math-pv.js). Audit: `python3 docs/v2-all/program/audit.py aud.json`, then `mk.py`.

## Waits on
- nothing.
