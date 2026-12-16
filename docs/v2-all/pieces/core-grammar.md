# Core Program: Grammar, capitals and punctuation (Lane B)

**What the HoS asked (2026-12-15):** "a full program taking from the best of each ... very, very highly academic to fill gaps ... what needs to be taught is taught ... the repetition and the review and the fluency is all done through gaming."

- **Builder:** session_0185JPkybiQZSNyHXFoCChjU, from 2026-12-16. Branch `claude/v2-all`.
- **Skill map:** done, Grades 2-6 (33 / 72 / 40 / 68 / 40 skills) in `docs/v2-all/program/program.json`. Grade 3 and 5 follow her books lesson by lesson (`docs/v2-all/khaver-core/sources/grammar-order.md`); where the book has a teaching lesson and then a review lesson on the same skill, the map keeps one lesson and the review goes to the game (The Switch Yard / The Case Files). Grades 2, 4, 6: her books follow the same order at their level; the exact page order is to check against the books.
- **Engine:** `v2/app/grammar/gr-unit.js` (one maker for every grammar lesson) + one data file per lesson (`g2-1.js` ...). Method: code and rules (SYSTEM.md section 2): say the rule, light up the parts of a real sentence, practice with feedback, build sentences by hand (new kind `wbuild`). Our own sentences, Shmuli and Eli's family (her rule: never the books' sentences).
- **Pictures:** only from `art/` (the Grade 1 sukkah storybook pages and the cast). No new art ordered yet.

## Lessons
| # | Skill | Page | Status |
|---|---|---|---|
| G2-1 | Sentences and fragments | `/grammar/g2-1.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; not yet independently reviewed |

## Next
Grade 2 lessons 2-5 (statements and questions; commands and exclamations; subjects; predicates), then batch 2 from lesson 6.

## Rules still to meet (honest)
- Independent review (score 3+ on all 9 points) not yet done.
- Real art: uses the sukkah storybook pages; a grammar world kit is not ordered.
- The HoS's 2.0 REVIEW NOTES: none yet.
