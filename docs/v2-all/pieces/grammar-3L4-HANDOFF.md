# 3L4 HANDOFF (grammar Level 6) — read this first

**Seat:** 3L4, session_019CjfB6JFb5xSfSxYfqSP3S from 2026-12-17 04:42 UTC (PROMPT-V6, new seat). Files: `v2/app/grammar/g6-*`. Never write in g2/g3/g4/g5 files.

## Decisions (and why)
- **Story for Level 6: The Winter Newsletter.** The boys write the yeshiva newsletter about the chesed sale, the coat rack, the Chanukah concert and the book sale in the rain. Pictures from the library, no order needed: `lang-mech7-chesed-sale`, `lang-mech7-coat-rack`, `lang-mech7-choir-concert`, `lang-mech7-red-pen-proof`, `lang-use7-rain-hall`, `lang-use7-red-pen-cut`, `lang-mech-newsletter-desk` (Level 6-8 boys, already checked for 1.0).
- **Who's right? people:** Avrumi, Yehuda, Binyamin (the only grammar CAST names with their own Grades 4-5 card; `Tzvi` and `Nosson` fall back to the Grade 1 Dovid card).
- **Maker (3L's `gr-unit.js`), two backward-safe additions:** `C.per` (items per practice level; Level 6 uses 5, so the ladder is 15, the Grades 6-8 AIM in audit.py); NAMES + Ezra, Yisroel, Menachem, Rosen (so their build tiles keep the capital).
- **Builds on:** Level 5 has no lessons yet, so Level 6 names the Level 4 lesson of the same skill.
- **Game:** program.json says "The Switch Yard (level to come)": the stage shows Coming soon; 3G adds the Level 6 lines.

## Done
- g6-1 (four kinds of sentences; subject and predicate): test 0 fails at 1366 and 390 with misses; looked at as a boy at 1366.
- g6-2 (fragments and run-ons): test 0 fails at 1366 and 390 with misses.
- g6-3 (compound subjects, predicates, sentences): test 0 fails at 1366 and 390 with misses.
- g6-4 (common, proper, collective, compound nouns): test 0 fails at 1366 and 390 with misses.

## Next (exact)
1. Build g6-5 (possessive nouns and appositives), each with its file header (rules, breakers, two-right test) like g6-1.
2. Batch steps (PROMPT-V6 section 4) on g6-1..5, then ask review GRAM-G6-A in LANES.

## Checks
- `node docs/v2-all/program/gr-check.js v2/app/grammar g6-1 g6-2 ...`
- `G2ONLY=grammar/g6-1,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (add G2SHOTS=<dir> for pictures)
