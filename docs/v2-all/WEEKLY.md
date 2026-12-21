# 2.0 weekly review (CONTINUE-PROMPT section 5)

One short entry a week, newest first. Numbers come from `docs/v2-all/LEDGER.md` (run `node docs/v2-all/program/ledger.js` first).

## Week of 2026-12-14 to 2026-12-21 (written 2026-12-21 by seat LEDGER)

**What went in:** about 3,400 commits on `claude/v2-all`. Math: all of K-8 on the ladder, every lesson opening its game level (Sky Bridges, Bakery, Market, Builders' Yard, Valley Flight, Cedar Peak Cup). Word Study: Levels 1, 2, 4-8 built, Kindergarten reading K-R1..K-R15, Snowline as its game. Grammar Grades 2-6 built. Shared fixes: audit leads (trade words, spelling boxes, pictures moving buttons), the send-back (same mistake twice), the outage saving.

**Ledger numbers:** 781 rungs on the ladder · 684 built · 536 meet LESSON-STAGE section 0 (with a fresh review, none below 3) · 595 open their game half · 562 with pictures on every screen · 569 reach Done in the robot play at 1366x768 and 390x844.

**What failed:** the play test of all 599 lessons in the test list (commit dca802540): 598 passed at both sizes; `g8-math/data9` stopped at practice at 1366. Not reproduced at 22e3687a3: L-68's later commit fixed it.

**Top gaps:**
1. No person has looked at any row at both sizes on record (501 rows wait only on that).
2. 70 built lessons were never counted by the rules check (`audit.py`), mostly the newest rebuilds; 26 fail it (Grade 3 grammar adverbs/prepositions/complex sentences, Grade 5 grammar pronouns/clauses, 4 Grade 6-8 math lessons, 2 Grade 3 math).
3. 97 rungs not built: Word Study Level 3 (28, seat WS3), Kindergarten Word Study (16), Grade 5 grammar (38), reading rungs still planned (about 15).
4. 52 reading lessons are Review Room files, not yet on the shared stage.
5. Grammar, Writing, Science, History and Financial literacy have no seat.
6. Picture orders still marked "not sent": CASE3, GAME-E3-5, GAME6-1, RD-READING-L1-L2, WS-KIT-2 (each owner seat should send or retire it).
7. No real Chromebook measurement yet (needs a device).

**HoS questions open (one line each):**
- HOS QUESTION: After a wrong answer in practice, should the student fix the answer (one more try) before seeing the right one?
- HOS QUESTION: Should a Grade 4-8 student who is weak in phonics also get Snowline, or only Grades 2-3?
- HOS QUESTION: Where is the "Core Program green condition" written (LAUNCH.md cannot be checked against it)?
- HOS QUESTION: Should v2-gate check who posted an approval line before trusting it?
- HOS QUESTION: Is the Alef-Beis chant voice an adult (the rebbe) or a child? If a child, who gives consent?
- HOS QUESTION: When students cannot sign in at all, should they keep doing 2.0 lessons that are not recorded, or switch to paper?
