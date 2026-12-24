# J1 HANDOFF (MISTAKES.md as checks) · session_01BjtXCSUdUnmMw86uCQ6vpm

Done (2026-12-18):
- `mistakes.js` + `v2/tests/mistakes.js` + baseline (166 findings in 80 of 500 lessons). Recall: a planted bad lesson (minus answer, Yes/No always No, middle number, 4 + 4 next to 8, a repeat into the check) gave all 12 expected findings.
- MISTAKES.md says which lines the script checks. STATUS.md row J1 lists what fails.

Decided and why:
- Baseline, not a hard fail, for what is already built (same as tworight): active seats are not blocked, new lessons must be clean.
- Fixed seed per lesson: the kit never flips on luck.
- Two identical WRONG choices are not flagged (no second right answer); a picture choice's length is not counted for "longest".
- "Same amount" only when the ask is about an amount (not "primes only", "a double", "lined up", "expression").
- Times 0 / times 1 facts may keep one answer (the property is the skill).

Next (exact):
1. Grammar: 44 lessons have right answers always in one place. One shared fix: turn on shuffling for every grammar lesson in `v2/app/grammar/gr-unit.js` (`shufPicks: true` unless C.shufPicks === false; keep `keep:true` items), play two lessons at 1366 and 390, re-run, lower the baseline. Ask the grammar seat first if one is active (LANES.md).
2. Math makers with the middle number (M3e): draw the decoys so the answer is low, middle or high at random (col3, frac3a, pv10k, g0-math miss, ...).
3. Then the same checks on the game banks (Case Files, Switch Yard, Sky Bridges: two-choice, always-same answer, duplicates).

How to check: `node docs/v2-all/program/mistakes.js <folder or page> -v`; `node v2/tests/mistakes.js`; after a fix, regenerate: `node docs/v2-all/program/mistakes.js --md docs/v2-all/MISTAKE-CHECKS.md` and lower that page's numbers in the baseline (never raise one).
