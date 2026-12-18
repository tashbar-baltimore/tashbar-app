# RD2: reading comprehension, Levels 6-8 (HANDOFF)

Seat RD2 (PROMPT-V6 section 2, step 4). RD keeps Levels 1-5 (`reading-HANDOFF.md`). Source: `docs/v2-all/khaver-core/sources/canva.md` section 4 (her *Expressions: Characters* chapter shape; her Story Map; her reading routines). Skill list: `program.json`, codes RDG.L06.01-06, L07.01-05, L08.01-05 (RD wrote them). Rules read at 2b1cf3675 (RULES.md, MISTAKES.md 1-104, PROMPT-V6 02:15).

## Done
- 2026-12-18 02:45, session_01NmKrTheSif6umrBhqSUiss: **r6-1 "The Friday Before Dawn"** (RDG.L06.01, before you read: key words and the word part pre). `v2/app/reading/r6-1.js` + `.html`, play-test entry, program.json row (built, waits for RD2-L6-A). gr-check: right longest 17%; choices.js: nothing guessable.

## Decided (and why)
- Same engine as RD: `../grammar/gr-unit.js` as it is (RULES: one engine; RD's reading lessons use it).
- Her book's text is never used (her rule); every story is our own, in her chapter shape: key words and a word part first (Tools for Literacy), then the story in chunks, questions that climb (detail, meaning from the words around it, why, the message).
- Level 6 stories use the C45 cast (Tzvi Hirsch, Abba, the Glen Avenue bakery) so the library's C45 pictures fit.
- Who's right? rotation across Level 6 (MISTAKES 85, 99): r6-1 Yehuda (we), Binyamin (L2), Avrumi (check); oops Chaim. Next lessons start with someone else right in "we" (r6-2: Avrumi, r6-3: Binyamin ...); keep each person right at least once and never wrong more than twice in five.
- The word part rule is said with both tests: the rest is a word AND "before" fits (present, pretend have a word after pre, but before does not fit).
- A fixed set of meanings (before / again / not) has each one right at least once (MISTAKES 47): "not" is right in the mixed review (unkind).

## Exact next step
1. Look at the r6-1 screens (1366, 390) from the play test, fix anything, then build r6-2..r6-5 (RDG.L06.02 character: what he wants and what stands in his way, from `reading-sages/06-doctors-challenge.md` or `12-akiva-fox.md`; L06.03 three kinds of beginnings; L06.04 show, don't tell; L06.05 a nonfiction connection). Each: two-right test on every item, gr-check (copy gr-unit.js and the lesson into a scratch dir: `node docs/v2-all/program/gr-check.js <dir> r6-N`), choices.js, the play test at 1366 and 390.
2. Send RD2-L6-A (r6-1..r6-5) to the review queue in LANES.md.

## How to check
- `G2ONLY=reading/r6-1 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (both sizes; FAILS 0).
- Audit: add `STDAUDIT=<file>`, then `python3 docs/v2-all/program/audit.py <file>`, `python3 docs/v2-all/program/mk.py`; the count must not go down.

## 2026-12-18 04:45 UTC update (session_01NmKrTheSif6umrBhqSUiss)
- Done: r6-1..r6-5 built, tested (1366 and 390 with misses, 0 fails), audited (only "independent review: none yet"), pushed. Review asked as **RD2-L6-A** in LANES.md.
- Decided: `per: 5` (Levels 6-8 aim 15 in the practice ladder); r6-5 is the nonfiction connection to r6-4 (her chapter shape ends with nonfiction); r6-3 teaches three beginnings (action, talking, a question); library pictures only (no Pixabay key in this environment); right answer longest at most 1/3 (gr-check).
- Exact next step: while RD2-L6-A waits (review gate), review others' batches or fix notes; when it passes, fix its notes, two lines in `docs/v2-all/CHANGES.md`, refresh the board, then plan r6-6..r6-10 from canva.md section 4 (her next Expressions chapters).
- Open: no Who's right? check for reading in whocheck.js (rotated by hand: Yehuda, Avrumi, Binyamin, Chaim, Naftali).
- How to check one lesson: `cp v2/app/reading/r6-N.js <dir with gr-unit.js> && node docs/v2-all/program/gr-check.js <dir> r6-N`; `G2ONLY=reading/r6-N STDAUDIT=a.json node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`; `python3 docs/v2-all/program/audit.py a.json`; `python3 docs/v2-all/program/mk.py`.

## 2026-12-18 07:00 UTC update (session_01NmKrTheSif6umrBhqSUiss)
- RD2-L6-A came back NEEDS WORK from REV4 (8 narrow wrong answers: taps with a second answer, a letters ask, a build with a shorter right line, a false sort why). All fixed; RD2-L6-A-FIX re-review asked in LANES.md.
- The Word Tower (seat GAME6, this session too) now has a floor for every r6 lesson: the lessons end in the game, not "Coming soon".
- Exact next step: when RD2-L6-A-FIX passes, two lines in docs/v2-all/CHANGES.md and refresh the board; then plan r6-6..r6-10 from canva.md section 4 and add their Word Tower floors in the same batch.

## 2026-12-18 05:20 UTC (session_01NmKrTheSif6umrBhqSUiss)
- RD2-L6-A PASSED (REV4 re-review 05:30, 0 wrong). Program rows r6-1..5 now "reviewed"; CHANGES lines written; board refreshed. REV4's one note done: r6-1 'Tap 4 words in a row: nobody knew.' (play 2 OK).
- Reviewed for others while waiting: BLEND-6 (NEEDS WORK, `reviews/blend-6-rd2.json`), YARD-CS3 (NEEDS WORK, 0 wrong, `reviews/yard-cs3-rd2.json`).
- Next: r6-6..r6-10 (RDG.L06.06-10, see the plan above), and add their floors to the Word Tower bank when GAME6-1 is scored (REV4 claimed it).

## Plan for r6-6..r6-10 (batch RD2-L6-B; written 2026-12-18 05:50 UTC while GAME6-1-FIX waits; build only when the gate opens)
Source: canva.md section 4 (Expressions chapter shape; her Reading routines). program.json has only RDG.L06.06 so far: add L06.07-10 rows with the batch.
- r6-6 RDG.L06.06 Two unknown words: guess from the words around them (her Context Words booklet). Story: Expressions frum story, next chapter (a boy and a lost siddur in shul, "The Missing Siddur" story map). Big moment: two hard words, tap the clue words around each, pick the meaning, check by putting it back in the sentence. Word Tower floor R6-6 ('word' items: tap the clue).
- r6-7 RDG.L06.07 Ask two questions from starter words (What, Why, How, Since when, Who): which question does this part answer? which question would help? Word Tower floor: 'pick' items (which question fits).
- r6-8 RDG.L06.08 Summarize in 5 steps (her routine): tap the key phrases, order them, choose the best summary, "which point is missing?". Floor: 'line' items (the sentence that is the main point).
- r6-9 RDG.L06.09 The message of a story and the middah in it (her "What is the message?"; middos, not SEL): which line shows the middah; which message fits. Floor: 'pick'.
- r6-10 RDG.L06.10 A nonfiction connection 2 (niflaos: how a woodpecker's head is built, or why honey is kosher, with the r6-9 story) plus her test-taking step: cross out what is surely wrong, then choose. Floor: 'pick' with 'cross out' in How to do it.
Every lesson: review, I do, we do, 18-item practice ladder (per 5), mixed review, check with a second set; the two-right test, work answers from the screen; library pictures (search art/CATALOG.md for B5 lighthouse chapters 7-12 and the cast) before ordering any.

## 2026-12-18 15:25 UTC, session_01NmKrTheSif6umrBhqSUiss: batch RD2-L6-B under way (Word Tower passed at 15:20, so the gate is open)
- Done: r6-6 (RDG.L06.06, The Missing Siddur: precious, vanished, crammed, pristine, dejected, grateful; big: misplace, diligent; her routine: find the word, read around it, clue words, guess, put it back). Files v2/app/reading/r6-6.js and .html; program.json row (building: RD2-L6-B); g2-math-pv.js LESSONS; half.js r6-6 -> word-tower; Word Tower floor R6-6 (8 messages). Checks: gr-check clean (right longest 0.23); tworight 0; G2ONLY reading/r6-6 1366 and 390 with misses 0 FAIL; audit: only the review missing.
- Who's right? so far in the batch: Binyamin (we), Dovid (L2), Yehuda (big), Naftali (check); oops Avrumi. Wrong: Avi, Dovid (we), Naftali, Chaim (L2), Avrumi, Binyamin (big), Avi, Yehuda (check).
- Exact next step: r6-7 (RDG.L06.07, two questions from starter words), then r6-8..r6-10 per the plan above; add program.json rows L06.07-10, LESSONS lines, half.js and a Word Tower floor for each; then section 4 checks and ask review (row RD2-L6-B).
