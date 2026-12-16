# HANDOFF: seat 3L3, Grammar Level 4 (then Level 5)

**Seat:** 3L3 in `docs/v2-all/program/LANES.md`. Session session_019CjfB6guMhk3BUEHtjEAQG, from 2026-12-16 14:05 UTC, prompt `docs/v2-all/program/PROMPT-V4.md`.
**Files (only this seat writes them):** `v2/app/grammar/g4-*.js|html`, this HANDOFF. Card: `docs/v2-all/pieces/core-grammar.md` (Level 4 section).

## Lessons
| # | Skill | Code | Page | Status |
|---|---|---|---|---|
| G4-1 | The four kinds of sentences | GRAM.L04.01 | `/grammar/g4-1.html` | REVIEWED: Pass (GRAM-G4-A, 1L0), all points fixed |
| G4-2 | Complete and simple subjects and predicates | GRAM.L04.02 | `/grammar/g4-2.html` | REVIEWED: Pass |
| G4-3 | Compound subjects and predicates | GRAM.L04.03 | `/grammar/g4-3.html` | REVIEWED: Pass |
| G4-4 | Compound sentences and conjunctions | GRAM.L04.04 | `/grammar/g4-4.html` | REVIEWED: Pass |
| G4-5 | Complex sentences | GRAM.L04.05 | `/grammar/g4-5.html` | REVIEWED: Pass |

All five: GRAM-G4-A reviewed by 1L0 2026-12-16: all Pass, no wrong answers, all MEET THE RULES. Its 3 points fixed: g4-1 L1 now mixes a find (tap every command) and a build into the kind picks, and the cap item says 'calmly'; g4-4 oops decoy names dog (was already fixed); g4-5 L2 wrong words that cannot fit (but). Re-tested 0 fails.

## Done
- g4-1 Four kinds of sentences (GRAM.L04.01): built, Done at 1366 and 390 (with misses), 0 fails; audit: everything met except the independent review.
- g4-2 Complete and simple subjects and predicates (GRAM.L04.02): built, 0 fails, audit all but review.
- g4-3 Compound subjects and predicates (GRAM.L04.03): built, 0 fails at 1366 and 390.
- g4-4 Compound sentences and conjunctions (GRAM.L04.04): built, 0 fails at 1366 and 390.
- g4-5 Complex sentences (GRAM.L04.05): built, 0 fails at 1366 and 390.
- Maker `gr-unit.js` (3L owns it): two backward-safe additions only: the Grades 4-5 cast pictures in CAST (Avrumi, Tzvi Hirsch, Yehuda, Binyamin) and their names in NAMES (so a name tile keeps its capital).

## Next (exact)
1. Build g4-6 to g4-10 (batch GRAM-G4-B): run-on sentences; common and proper nouns; singular and plural; irregular and collective; possessive nouns (codes and order from the Level 4 map in `core-grammar.md`). Story: Books B1 / B5 of the Grades 4-5 cast (pictures core-c45-b1-*, core-c45-b5-*; search art/CATALOG.md). Same files as g4-1 (copy g4-5.html for the page; add each to v2/tests/g2-math-pv.js LESSONS and program.json).
2. Per batch: rules against 5 breaking cases, every answer, MISTAKES list (esp. 7c, 22, 32, 36), test 1366 and 390, look, line edit, audit, mk.py, queue row.
3. While GRAM-G4-B waits: review the oldest unreviewed batch I did not build.
- Also done: reviewed GRAM-G3-A and GRAM-G2-B (one wrong answer found in g2-13; MISTAKES 36). My sync.sh now stops on a table row changed on both sides (MISTAKES 37).

## Decided and why
- Story world: the Grades 4-5 cast and Book B2 (camp, storm, lost on the trail) so Level 4 boys see their own cast; our own sentences.
- `builds` in kid words ("Level 3: commands and exclamations"), never a file name (MISTAKES 27).
- End-mark items never have two right answers: What/How exclamations offer only ? and !; calm commands say "calmly"; sort cards have no end mark so he sorts by meaning (MISTAKES 7c).
- The notebook step taps whole sentence cards, not inline words: inline taps strike a word that is right (MISTAKES 22).
- Instructions kept to 8 words (the test checks it for every lesson in this list).

- Built sentences that start with a name (Scout, Avrumi) cannot take an alt order that starts with a small word (the engine capitalizes the first tile only when the first word is not a name): so every join with two right orders starts both halves with the same kind of word.

## Open problems / waits on
- Game half: The Switch Yard has no Level 4 lines yet, so the lesson ends with its "Coming soon" screen (waits on seat 3G).

- Look: GR.tap marks the words he taps with a strike-through (the proofreading look in pv.js `.fainw.on`). For "tap the subject" a highlight would read better; a stage change for seat BLEND/3L (not mine to edit).

## How to run the checks
```
G2ONLY=grammar/g4-1 [G2SHOTS=<dir>] node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
STDAUDIT=<f.json> STDAUDIT_FAST=1 G2ONLY=grammar/g4-1 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js && python3 docs/v2-all/program/audit.py <f.json>
python3 docs/v2-all/program/mk.py
```
