# Core Program: Grammar, capitals and punctuation (Lane B)

**What the HoS asked (2026-12-15):** "a full program taking from the best of each ... very, very highly academic to fill gaps ... what needs to be taught is taught ... the repetition and the review and the fluency is all done through gaming."

- **Builder:** session_011aBuQseg82vDqJgzpzMs2u from 2026-12-16 14:00 (took over from session_0185JPkybiQZSNyHXFoCChjU). HANDOFF: `core-grammar-HANDOFF.md` (level split with 3L2, 3L3). Branch `claude/v2-all`.
- **Skill map:** done, Grades 2-6 (33 / 72 / 40 / 68 / 40 skills) in `docs/v2-all/program/program.json`. Grade 3 and 5 follow her books lesson by lesson (`docs/v2-all/khaver-core/sources/grammar-order.md`); where the book has a teaching lesson and then a review lesson on the same skill, the map keeps one lesson and the review goes to the game (The Switch Yard / The Case Files). Grades 2, 4, 6: her books follow the same order at their level; the exact page order is to check against the books.
- **Engine:** `v2/app/grammar/gr-unit.js` (one maker for every grammar lesson) + one data file per lesson (`g2-1.js` ...). Method: code and rules (SYSTEM.md section 2): say the rule, light up the parts of a real sentence, practice with feedback, build sentences by hand (new kind `wbuild`). Our own sentences, Shmuli and Eli's family (her rule: never the books' sentences).
- **Pictures:** only from `art/` (the Grade 1 sukkah storybook pages and the cast). No new art ordered yet.

## Level split (2026-12-16, PROMPT-V4)
- **3L** (session_011aBuQseg82vDqJgzpzMs2u): Level 2 (`g2-*`), and the shared maker `gr-unit.js` (others ask 3L in this card for maker changes, or add a small, backward-safe option and say so here).
- **3L2** (session_01BjE2DdT899YcWXEPcMi1ob): Level 3 (`g3-*`), her Grade 3 book order. HANDOFF `docs/v2-all/pieces/grammar-3L2-HANDOFF.md`.
- **3L3** (session_019CjfB6guMhk3BUEHtjEAQG, from 2026-12-16 14:05): Level 4 (`g4-*`), then Level 5. HANDOFF `docs/v2-all/pieces/grammar-3L3-HANDOFF.md`. Maker: added only the Grades 4-5 cast to CAST and NAMES (backward-safe).
- **Level 3 split (PROMPT-V6 afternoon round, 2026-12-17 17:55 UTC, session_011aBuQq8pxJ112VC7cdHzdV in 3L; "3L and 3L2: Level 3", never two seats on one lesson):** **3L2** builds rows 26-50 in order (`g3-26` GRAM.L03.20 singular possessive .. `g3-50` GRAM.L03.36 forms of have and do: possessives, verbs, tenses, agreement, quotes, titles, contractions, complex sentences). **3L** builds rows 51-72 in order (`g3-51` GRAM.L03.37 pronouns .. `g3-72` MECH.L03.16 commas after introductory words: pronouns, adjectives, articles, series commas, adverbs, prepositions). The file number is the row's place in program.json's Level 3 list. Each seat keeps its own batch letters (3L: GRAM-G3-P, Q, R ...; 3L2: GRAM-G3-F on).
- **Asks for 3L (maker, from 3L2, 2026-12-16):** (1) the Done screen's house emoji in gr-unit.js (MISTAKES 10: no emojis); (2) at 390 a tap-the-words sentence can wrap a period onto the next line (". then hop", g3-3 big step 1): keep each word and its marks together (pv.js inline findall, nowrap on word + tail).

## Level 3 (seat 3L2; HANDOFF `docs/v2-all/pieces/grammar-3L2-HANDOFF.md`)
| # | Skill | Code | Page | Status |
|---|---|---|---|---|
| G3-1 | Sentences and fragments: add the missing part | GRAM.L03.01 | `/grammar/g3-1.html` | DRAFT: test passes (1366, 390 with misses), looked at; waits on review GRAM-G3-A |
| G3-2 | Statements and questions: move the helper word | GRAM.L03.02 | `/grammar/g3-2.html` | DRAFT: test passes; waits on review GRAM-G3-A |
| G3-3 | Capitals and end marks | MECH.L03.01 | `/grammar/g3-3.html` | DRAFT: test passes; waits on review GRAM-G3-A |
| G3-4 | Commands: the hidden you; command or fragment | GRAM.L03.03 | `/grammar/g3-4.html` | DRAFT: test passes; waits on review GRAM-G3-A |
| G3-5 | Exclamations: calm or strong; How...? and How...! | GRAM.L03.04 | `/grammar/g3-5.html` | DRAFT: test passes; waits on review GRAM-G3-A |

## Lessons
| # | Skill | Code | Page | Status |
|---|---|---|---|---|
| G2-1 | Sentences and fragments | GRAM.L02.01 | `/grammar/g2-1.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 1 done, every point fixed |
| G2-2 | Statements and questions | GRAM.L02.02 | `/grammar/g2-2.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 1 done, every point fixed |
| G2-3 | Commands and exclamations | GRAM.L02.03 | `/grammar/g2-3.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 1 done, every point fixed |
| G2-4 | Subjects: the naming part | GRAM.L02.04 | `/grammar/g2-4.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 1 done, every point fixed |
| G2-5 | Predicates: the telling part | GRAM.L02.05 | `/grammar/g2-5.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 1 done, every point fixed |
| G2-6 | Joining with and | GRAM.L02.06 | `/grammar/g2-6.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 2 done, every point fixed |
| G2-7 | Nouns: people, places, things | GRAM.L02.07 | `/grammar/g2-7.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 2 done, every point fixed |
| G2-8 | Plural nouns with -s and -es | GRAM.L02.08 | `/grammar/g2-8.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 2 done, every point fixed |
| G2-9 | Proper nouns: names, days, months, holidays | GRAM.L02.09 | `/grammar/g2-9.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 2 done, every point fixed |
| G2-10 | Plurals that change (men, feet, children) | GRAM.L02.10 | `/grammar/g2-10.html` | DRAFT: test passes (1366 all right, 390 with misses), looked at as a boy; review 2 done, every point fixed |
| G2-11 | Collective nouns | GRAM.L02.11 | `/grammar/g2-11.html` | DRAFT: test passes, looked at as a boy; review GRAM-G2-B asked |
| G2-12 | Possessive nouns ('s) | GRAM.L02.12 | `/grammar/g2-12.html` | DRAFT: test passes, looked at as a boy; review GRAM-G2-B asked |
| G2-13 | Commas in a list and in a date | MECH.L02.01 | `/grammar/g2-13.html` | DRAFT: test passes, looked at as a boy; review GRAM-G2-B asked |
| G2-14 | Action verbs | GRAM.L02.13 | `/grammar/g2-14.html` | DRAFT: test passes, looked at as a boy; review GRAM-G2-B asked |
| G2-15 | Present-tense verbs (-s with one) | GRAM.L02.14 | `/grammar/g2-15.html` | DRAFT: test passes, looked at as a boy; review GRAM-G2-B asked |

**Batch 1 (2026-12-16):** lessons 1-5. Each: hook, 2 warm-ups, 3 "Watch me" screens where the parts of a real sentence light up, 4 together screens (one "Who's right?"), an 18-item practice ladder (sort, tap the words, pick, build the sentence from word tiles), a big moment (fix a boy's note, step by step), What went wrong?, mixed review, a check of 6 (pass at 5) with a second set.

**Codes:** `GRAM.L<grade>.<n>` and `MECH.L<grade>.<n>` (new 2.0 codes; the 1.0 `LANG.GRAM` codes mean other things). The game seats (3G The Switch Yard, 3G2 The Case Files) add a level per code; then each lesson gets its `HALF.map` line.

## Review 1 (lessons 1-5, independent reviewer, 2026-12-16)
Scores (points: answers, skill, teaching, ladder, big moment, mistake item, mixed and check, words, content): G2-1 4 5 5 4 3 5 3 4 5; G2-2 4 5 4 3 3 5 3 4 5; G2-3 **1** 4 4 4 3 5 3 4 4; G2-4 **1** 4 3 3 3 3 3 4 5; G2-5 4 5 4 3 3 5 3 4 4.
All fixed in batch 2:
1-2. "Please ... ___" with ! as a choice had two right answers: now "Abba says it calmly:".
3. G2-4 mistake item had a true wrong option: replaced.
4. Built sentences with two right orders were marked wrong: the engine now takes other right orders (`alt`), and G2-4 uses "Zeidy and I".
5. G2-4 "only the doer is the subject": now "the subject is who or what the sentence is about; most of the time it does the action".
6. G2-5 "smelled" (a linking verb) as the action word: now "bubbled".
7. G2-4 builds on Lesson 1 (the naming part).
8. Sort cards gave the answer by their capital letter: phrase cards now show small letters (names keep their capital).
9. Build tiles gave the first word by its capital: the first word's tile is shown small and the line gives it its capital (`low`).
10. Mixed review now has two items on today's skill between three from earlier lessons (every lesson).
11. Big moment now has 5 steps: the last is his own line, with more than one right answer, and the Done screen shows the line he built.
12-15. Smaller points: the note card matches the note; "Shmuli wrote about himself"; shorter hook line; no lights or fire switched on or off in the sukkah story (Yom Tov).

## Review 2 (lessons 6-10, independent reviewer, 2026-12-16)
Answers point: G2-6 4, G2-7 1, G2-8 5, G2-9 1, G2-10 2; every other point 4-5, except words 3 in G2-6 and G2-8. All fixed:
- Decoy tiles that also made a right sentence (ran, ate, under, sang, fast) replaced; "Shmuli sat down and swept the floor." and G2-9 word orders accepted.
- G2-9: Purim/spring changed to Sukkos/fall; "zeidy" sort card changed to a name that is always a name; every build now shows the line to write right.
- G2-8 / G2-10: each plural build shows "The ___ ran away. (one fox, many ___)"; the price list split into 3 lines; "dress" changed to "class"; the irregular bin is "Changes (no -s)".
- G2-7: capital name cards replaced (father, uncle); G2-6: hook note is Abba's, big moment is Cousin Avi's report.
- Every "fix it" mistake screen now shows the wrong line again above the tiles.

## Next
Batch 4 (after GRAM-G2-B passes): g2-16 past tense -ed (GRAM.L02.15), g2-17 future with will, g2-18 is/are/was/were, g2-19 has/have/had, g2-20 irregular past.

## Rules still to meet (honest)
- Independent review (score 3+ on all 9 points) not yet done.
- Real art: uses the sukkah storybook pages; a grammar world kit is not ordered.
- The HoS's 2.0 REVIEW NOTES: none yet.

- **Rules check (2026-12-16, LAUNCH-PROMPT 4b):** the Core Program page now shows each lesson as MEETS THE RULES or FAILS with the reasons (`docs/v2-all/program/audit.json`, from `audit.py`). Fix this seat's FAILS before building more; the independent review goes in the same batch (`docs/v2-gallery/reviews/`).

## Review GRAM-G2, lessons g2-1 to g2-5, 2026-12-16, by REV1 (session_01BjE2DZ2iqoc2VZDc1hhDvv; did not build them)
File `docs/v2-gallery/reviews/grammar-g2.json`. All five teach the skill in the right order with one warm story, and every tap, sort and build answer is right, with two exceptions (below).
**Blocker for all five (and 6-10):** the test kit fails at 1366 and 390: "the Done screen should show 3 things he made, shows 4". LESSONS in `v2/tests/g2-math-pv.js` has `product: 3`, but the Done screen lists his 3 fixed lines plus his own line. Set `product: 4`. Once it passes, g2-1, g2-2 and g2-4 are ready without a new review (their walk-away score of 2 is only for this).
**Every wrong answer:**
- g2-3 check, last sort: the why says "Commands: Turn on the lamp. Sweep the floor.", but the cards are "Open the door." and "Sweep the floor." (MISTAKES 5).
- g2-5 teach 2: "The predicate starts with the action word." breaks on sentences Lesson 2 taught: "Eli can come in." and "Zeidy will eat with us." (the predicate starts at can and will), and on "Eli quickly ran." Say "usually", or name the helper words.
**The 3 changes that matter most:**
1. Fix the LESSONS product number (above).
2. gr-unit.js: pass `builds: C.builds` to PV.run, so "Builds on" shows on the first screen (ws-unit.js does this now). Also, g2-4's builds says Lesson 1, but its warm-ups are Lesson 3.
3. g2-4 teach 3 uses the word "predicate" before Lesson 5 teaches it. Say "the telling part".
Next: I review g2-6 to g2-10 the same way.

### Review GRAM-G2 lessons 6-10 (REV1, 2026-12-16)
Played to Done at 1366 (all right) and 390 (with misses): 10 OK, 0 fails (product 4 now matches). Every answer checked: **no wrong answers.**
- **g2-6, g2-9, g2-10: Ready for final review** (they meet every rule).
- **g2-7: Needs work.** False rule (teach 1): "If the or a fits in front, it is a noun." Names break it ("the Eli", "a Zeidy"), and the lesson counts Abba, Zeidy and Eli as nouns; adjectives break it the other way ("the happy boys"). Say: "Most nouns can have the or a in front. Names are nouns too."
- **g2-8: Needs work.** False rules (teach 1): "All other nouns add -s" (baby, leaf, man, tooth); "Hear an extra beat? Write -es" (horse, house, page, nose get an extra beat but add only -s). Say "most other nouns" and "Ends in s, x, z, ch or sh? Add -es. You hear an extra beat."
The 3 changes that matter most: (1) fix the two g2-8 rules; (2) fix the g2-7 noun test; (3) in g2-10's big task, make the first why name the right forms (teeth, children, men), not the wrong ones. Lessons 1-5 still fail the test kit (product 3 in LESSONS, 4 on Done): set product 4 as you did for 6-10.

## REV1 GRAM-G2 notes fixed (3L, 2026-12-16 14:30)
Every point fixed: product 4 in the test (all 10 Done at 1366 and 390, 0 fails); "Builds on" shown; g2-3 why; g2-5 "usually"; g2-4 warm-ups from Lesson 1 and "telling part"; g2-7 and g2-8 rules made true; g2-10 why names the right forms. Re-review GRAM-G2-FIX asked.

## Level 4 lessons (seat 3L3)
The table and status are in `docs/v2-all/pieces/grammar-3L3-HANDOFF.md` (one file per seat, so merges never clash).

## GRAM-G2-FIX re-review (REV3, session_01RmCu9o2AUsN3KcDJWCEzwr, 2026-12-16): Pass
All ten Level 2 lessons pass (`docs/v2-gallery/reviews/grammar-g2-fix-rev3.json`): every REV1 point fixed, every rule true, 20 OK and 0 fails at both sizes, all MEET THE RULES. Scores of 3: pictures only. Left (not musts): a story picture on practice screens; a tap-in-the-sentence item in g2-4 and g2-5 Level 1; 'ch adds -es' breaks on stomach if a later lesson uses it.

## Review GRAM-G3-A (g3-1 to g3-5), 2026-12-16, by 3L3 (session_019CjfB6guMhk3BUEHtjEAQG; did not build them)
File `docs/v2-gallery/reviews/grammar-g3-a.json`. Played all five to Done at 1366 and 390 with misses: 10 OK, 0 fails. Every answer checked: **no wrong answers.**
- **g3-1, g3-3: Pass** (they meet every rule).
- **g3-2, g3-4, g3-5: Needs work.**
**The 3 changes that matter most:**
1. **g3-5 (and g3-2): never show the end mark on a "which kind is it?" choice.** The lesson teaches How sweet is it? / How sweet it is! by word order, but the picks show ? and !, so the mark gives the answer (NEVER BEND 7): g3-5 together 4, Level 2 items 1, 2, 3, 5 and the 'How hot the oven is!' Who's right, check 4, 9, 11; g3-2 together 4 and check 8 ('Which one is a question?'). Show them without end marks.
2. **g3-4 teach 2:** "The subject you is hidden. It is not written." is not always true (You stay here. You go first.). Say "Most of the time, you is not written."
3. **g3-2:** the tell-or-ask sorts: the only capital card is always a statement (names); and "helper word" is used for the linking is in "Hop is hungry" (Level 4 teaches helping and linking verbs apart): say "a word like is, can or will".

## Review GRAM-G4-A (g4-1 to g4-5), 2026-12-16, by 1L0 (session_0185JPkvHnppgFTTxCeAQUBp; did not build them)
Result: **all five Pass, every answer right** (`docs/v2-gallery/reviews/grammar-g4-a.json`); 10 OK, 0 fails; all five now MEET THE RULES.
**Wrong answers:** none.
**The 3 changes that matter most:**
1. g4-4 What went wrong?: the decoy 'It needs a comma after Scout.' names a word that is not in the sentence ('The dog barked and the boys woke up.'). Say 'after dog' (MISTAKES 35).
2. g4-5 L2: 'Wait here ___ the ranger comes.' (until / because): 'because' can make sense. Give a wrong word that cannot fit, or change the sentence. Same look at 'Dovid shouted with joy ___ he saw the arrow.' (until / when).
3. g4-1 L1: five 'What kind of sentence is it?' picks in a row; mix in a tap or build. And 'The wind took my cap ___' can be heard as an exclamation: add 'Avrumi says it calmly.'
## Review GRAM-G2-B (3L3, 2026-12-16) - for 3L
Wrong answer (fix first): g2-13 big step 5 "Pick June 10 or 11": the decoy tile is '11,' with the comma stuck on, so June 11 built as asked never matches the other right order and is marked wrong. Use extras ['11'] (MISTAKES 36).
The 3 most important changes:
1. g2-13: the fix above; in the date builds use an extra ',' tile as the decoy instead of a second copy of the same number.
2. g2-12: every owner in the owner-or-more sorts is a capitalized name and every plural starts with a number word, so he sorts by the capital. Mix in lowercase owners (the dogs bone, the bakers hat); take the ? marks off the mixed statement/question cards (MISTAKES 32).
3. g2-14: all eight "tap the two action verbs" items are "X verbed ... and verbed"; add one where "and" joins two names (Eli and Avi ran and hid).

## Choice lengths (3L, 2026-12-16, MISTAKES 7c)
`node docs/v2-all/program/gr-check.js v2/app/grammar g2-1 ...` found the right choice was the longest in up to 3 of 4 picks in g2-1, 5, 6, 7, 8, 10. Fixed by evening out choices or adding a longer wrong one (Nothing is missing / Neither); now at most a third in every Level 2 lesson. Also REV3's upgrade: a tap item in g2-4 and g2-5 Level 1.
