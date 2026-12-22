# GR-FIX handoff (CORE-28 seat: Grammar 2, 3, 4, 6 FIX)

Owner: session_019CjfB6LkQVzEZfxBe8PKG8 (claimed 2026-12-22). Branch: claude/v2-all.
Same job as MONDAY batches GR2-FIX, GR3-FIX, GR4-FIX, GR6-FIX (monday-batches.json owner GR-FIX).
Do not touch g5 files (GR-BUILD's).

## Done
- Claim (STATUS K, batches.json, monday.json, monday-batches.json).

## Next step
- Find the shared cause of MISTAKES S1 / M3c in `v2/app/grammar/gr-unit.js`; fix once; retest every g2/g3/g4/g6 lesson.

## Checks
- `node v2/tests/mistakes.js` (or `node docs/v2-all/program/mistakes.js -v grammar/g2-1 ...`)
- `G2ONLY=<pages> STDAUDIT=<file> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py <file>; python3 docs/v2-all/program/mk.py; node docs/v2-all/program/ledger.js`
- `node docs/v2-all/program/gr-check.js`
