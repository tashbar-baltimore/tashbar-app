# Core Program: Grammar, capitals and punctuation (Lane B)

**What the HoS asked (2026-12-15):** "a full program taking from the best of each ... very, very highly academic to fill gaps ... what needs to be taught is taught ... the repetition and the review and the fluency is all done through gaming."

- **Builder:** session_0185JPkybiQZSNyHXFoCChjU, from 2026-12-16. Branch `claude/v2-all`.
- **Skill map:** done, Grades 2-6 (33 / 72 / 40 / 68 / 40 skills) in `docs/v2-all/program/program.json`. Grade 3 and 5 follow her books lesson by lesson (`docs/v2-all/khaver-core/sources/grammar-order.md`); where the book has a teaching lesson and then a review lesson on the same skill, the map keeps one lesson and the review goes to the game (The Switch Yard / The Case Files). Grades 2, 4, 6: her books follow the same order at their level; the exact page order is to check against the books.
- **Engine:** `v2/app/grammar/gr-unit.js` (one maker for every grammar lesson) + one data file per lesson (`g2-1.js` ...). Method: code and rules (SYSTEM.md section 2): say the rule, light up the parts of a real sentence, practice with feedback, build sentences by hand (new kind `wbuild`). Our own sentences, Shmuli and Eli's family (her rule: never the books' sentences).
- **Pictures:** only from `art/` (the Grade 1 sukkah storybook pages and the cast). No new art ordered yet.

## Lessons
| # | Skill | Code | Page | Status |
|---|---|---|---|---|
| G2-1 | Sentences and fragments | GRAM.L02.01 | `/grammar/g2-1.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; not yet independently reviewed |
| G2-2 | Statements and questions | GRAM.L02.02 | `/grammar/g2-2.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; not yet independently reviewed |
| G2-3 | Commands and exclamations | GRAM.L02.03 | `/grammar/g2-3.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; not yet independently reviewed |
| G2-4 | Subjects: the naming part | GRAM.L02.04 | `/grammar/g2-4.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; not yet independently reviewed |
| G2-5 | Predicates: the telling part | GRAM.L02.05 | `/grammar/g2-5.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; not yet independently reviewed |

**Batch 1 (2026-12-16):** lessons 1-5. Each: hook, 2 warm-ups, 3 "Watch me" screens where the parts of a real sentence light up, 4 together screens (one "Who's right?"), an 18-item practice ladder (sort, tap the words, pick, build the sentence from word tiles), a big moment (fix a boy's note, step by step), What went wrong?, mixed review, a check of 6 (pass at 5) with a second set.

**Codes:** `GRAM.L<grade>.<n>` and `MECH.L<grade>.<n>` (new 2.0 codes; the 1.0 `LANG.GRAM` codes mean other things). The game seats (3G The Switch Yard, 3G2 The Case Files) add a level per code; then each lesson gets its `HALF.map` line.

## Next
Batch 2: Grade 2 lessons 6-10 (joining with and; nouns; plural nouns -s/-es; proper nouns; irregular plurals).

## Rules still to meet (honest)
- Independent review (score 3+ on all 9 points) not yet done.
- Real art: uses the sukkah storybook pages; a grammar world kit is not ordered.
- The HoS's 2.0 REVIEW NOTES: none yet.
