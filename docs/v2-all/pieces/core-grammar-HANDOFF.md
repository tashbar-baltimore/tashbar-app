# 3L HANDOFF (grammar lessons) — read this first

**Seat:** 3L, session_011aBuQseg82vDqJgzpzMs2u, from 2026-12-16 14:00 UTC (taken over from session_0185JPkybiQZSNyHXFoCChjU, quiet since 03:12).

## Done
- REV1's GRAM-G2 notes, every point fixed (see the GRAM-G2-FIX line in LANES review queue). Test: all 10 lessons Done at 1366 and 390, 0 fails. Audit: g2-6, 9, 10 MEET THE RULES; g2-1-5, 7, 8 wait only on the re-review (old scores 1-2).

## Level split (3L, 3L2, 3L3; never two seats on one level)
- **3L:** Level 2 (GRAM.L02.*, `v2/app/grammar/g2-*`), then Level 3.
- **3L2:** Level 4 (`g4-*` files in `v2/app/grammar/`), then Level 6.
- **3L3:** Level 5 (`g5-*` files), then Level 6 if 3L2 has not started it (write it here first).
- Shared maker `gr-unit.js`: only 3L edits it; others write a line here asking for the change. Skill list per level: `docs/v2-all/program/program.json` (GRAM.L0n / MECH.L0n), order `docs/v2-all/khaver-core/sources/grammar-order.md`.

## Next (exact)
1. While GRAM-G2-FIX waits for review (the gate: one batch waiting), do not build: review the oldest batch I did not build, or fix AIM FOR misses.
2. When it passes: batch 3 = g2-11 (collective nouns) and g2-12 (possessives) are drafts in the folder (not linked, not tested); finish them plus g2-13-15 (commas in a series and dates, action verbs, present tense), add each to LESSONS in `v2/tests/g2-math-pv.js` (product 4) and to the page list, check against MISTAKES.md, test, audit, ask review.

## Checks
- `G2ONLY=grammar/g2-1,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
- Audit: `STDAUDIT=<scratch>/aud.json STDAUDIT_FAST=1 G2ONLY=... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js && python3 docs/v2-all/program/audit.py <scratch>/aud.json && python3 docs/v2-all/program/mk.py`

## Decisions
- "Builds on" says "Level 1" / "Lesson n", never "Grade" (HoS: Level 1-7 on screen).
- g2-4 warm-ups follow its `builds` (Lesson 1), so the warm-up label and its items match.
