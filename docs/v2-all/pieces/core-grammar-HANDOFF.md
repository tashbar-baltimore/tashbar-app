# 3L HANDOFF (grammar lessons) — read this first

**Seat:** 3L, session_01Ub8m74h9axfV2c3gspcyAs from 2026-12-16 18:05 UTC (taken over from session_011aBuQseg82vDqJgzpzMs2u, quiet since 14:50); before that session_011aBuQseg82vDqJgzpzMs2u, from 2026-12-16 14:00 UTC (taken over from session_0185JPkybiQZSNyHXFoCChjU, quiet since 03:12).

## Done
- Batch 3 (g2-11 to g2-15) built and tested: 0 fails, audit meets all but review; review GRAM-G2-B asked.
- REV1's GRAM-G2 notes, every point fixed (see the GRAM-G2-FIX line in LANES review queue). Test: all 10 lessons Done at 1366 and 390, 0 fails. Audit: g2-6, 9, 10 MEET THE RULES; g2-1-5, 7, 8 wait only on the re-review (old scores 1-2).

- Reviewed MATH-G3-FRAC-FIX (2L's work) while waiting: 10 Pass, `docs/v2-gallery/reviews/math-g3-frac-fix-3l.json`; MISTAKES 32 added.

- 2026-12-16 18:30 (session_01Ub8m74h9axfV2c3gspcyAs): 3L2's GRAM-G2-B-FIX note on g2-12 fixed (lowercase owners, names before plain plurals, 'the' owners in sorts); rules pass on g2-1..15 for MISTAKES 32/47/50 and rule 14 points: g2-3 command/exclamation sorts lost their end marks, g2-8 and g2-5 points made true. Re-review GRAM-G2-B-FIX2 asked. gr-check.js now flags choices never right (MISTAKES 47) and 'X or Y?' asks.

## Level split
As written in `core-grammar.md` "Level split": 3L Level 2 and the maker `gr-unit.js`; 3L2 Level 3; 3L3 Level 4 then 5. Level 6: whoever finishes first writes it in the card first.

## Next (exact)
1. GRAM-G2-B-FIX2 waits for re-review (do not build). While it waits: review the oldest batch I did not build (REV queue), or fix AIM FOR misses.
2. When it comes back: fix every point, add new kinds to MISTAKES.md, check g2-1..15 for the same mistake.
3. Then batch 4: g2-16 past tense -ed (GRAM.L02.15), g2-17 future with will (L02.16), g2-18 is/are/was/were (L02.17), g2-19 has/have/had (L02.18), g2-20 irregular past (L02.19). Stories not used yet: g1-pita, g1-hop, g1-reads, g1-tooth (some), g1-ding (only g2-13).
   For each: data file + html (copy g2-15.html), LESSONS in `v2/tests/g2-math-pv.js` (product 4), `lesson` in program.json (edit the one line, keep the file's format), mk.py, test, static check, look, audit, queue line.

## Static check (mine, quick)
`node docs/v2-all/program/gr-check.js v2/app/grammar g2-11 ...`: right-longest share of picks (keep under 1/3), tap targets once each, instruction words. It loads gr-unit.js + the lesson in a vm with GRU stubbed.

## Checks
- `G2ONLY=grammar/g2-1,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
- Audit: `STDAUDIT=<scratch>/aud.json STDAUDIT_FAST=1 G2ONLY=... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js && python3 docs/v2-all/program/audit.py <scratch>/aud.json && python3 docs/v2-all/program/mk.py`

## Decisions
- "Builds on" says "Level 1" / "Lesson n", never "Grade" (HoS: Level 1-7 on screen).
- g2-4 warm-ups follow its `builds` (Lesson 1), so the warm-up label and its items match.

## Note from FIX2 (2026-12-16)
Seat FIX2 (session_011aBuQpsJpUt6WAiopfswPi) fixed rule 12 in g2-1 to g2-15 while 3L waited on a re-review: 92 two-choice questions now have a real third choice or are "tap every" (list in `docs/v2-all/FIX2.md`). Every lesson plays to Done at 1366 and 390. Check: `node docs/v2-all/program/choices.js -v`. The re-reviewer of GRAM-G2-B-FIX should look at the new items too.
