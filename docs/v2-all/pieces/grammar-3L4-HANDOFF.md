# 3L4 HANDOFF (grammar Level 6) — read this first

**Seat:** 3L4, session_019CjfB6JFb5xSfSxYfqSP3S from 2026-12-17 04:42 UTC (PROMPT-V6, new seat). Files: `v2/app/grammar/g6-*`. Never write in g2/g3/g4/g5 files.

## Decisions (and why)
- **Story for Level 6: The Winter Newsletter.** The boys write the yeshiva newsletter about the chesed sale, the coat rack, the Chanukah concert and the book sale in the rain. Pictures from the library, no order needed: `lang-mech7-chesed-sale`, `lang-mech7-coat-rack`, `lang-mech7-choir-concert`, `lang-mech7-red-pen-proof`, `lang-use7-rain-hall`, `lang-use7-red-pen-cut`, `lang-mech-newsletter-desk` (Level 6-8 boys, already checked for 1.0).
- **Who's right? people:** Avrumi, Yehuda, Binyamin (the only grammar CAST names with their own Grades 4-5 card; `Tzvi` and `Nosson` fall back to the Grade 1 Dovid card).
- **Maker (3L's `gr-unit.js`), two backward-safe additions:** `C.per` (items per practice level; Level 6 uses 5, so the ladder is 15, the Grades 6-8 AIM in audit.py); NAMES + Ezra, Yisroel, Menachem, Rosen (so their build tiles keep the capital).
- **Builds on:** Level 5 has no lessons yet, so Level 6 names the Level 4 lesson of the same skill.
- **Game:** program.json says "The Switch Yard (level to come)": the stage shows Coming soon; 3G adds the Level 6 lines.

## Done
- g6-1..g6-5 built (kinds of sentences; fragments and run-ons; compound parts; kinds of nouns; possessives and appositives). Test 0 fails at 1366 and 390 with misses; looked at as a boy (1366: g6-1 all screens; 390: openings, big moments, Done). gr-check clean, focus.py clean, audit 309 -> 309 (the five meet all but the review).
- Two-right pass by a helper: 7 points, all fixed (did decoys, g6-2 fragment rule, g6-3 why, alts, appositive builds start with We, teach highlights). MISTAKES 79-80 added.
- Review GRAM-G6-A asked in LANES (2026-12-17).

## Next (exact)
1. While GRAM-G6-A waits: do NOT build g6-6. Review the oldest unclaimed batch I did not build (LANES review queue), or fix notes.
2. When it comes back: fix every point, add new kinds to MISTAKES.md, check g6-1..5 for the same mistake, re-run gr-check + test + audit + mk.py, two lines in docs/v2-all/CHANGES.md.
3. Then batch 2: g6-6 direct and indirect objects, g6-7 transitive and intransitive, g6-8 linking verbs (predicate nouns and adjectives), g6-9 principal parts, g6-10 perfect tenses (program.json Grammar grade 6 rows 6-10). Plan each rule against 5 breaking words first (MISTAKES 61: tense choices that are also right).

## Checks
- `node docs/v2-all/program/gr-check.js v2/app/grammar g6-1 g6-2 ...`
- `G2ONLY=grammar/g6-1,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (add G2SHOTS=<dir> for pictures)
