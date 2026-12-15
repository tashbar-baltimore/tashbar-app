# Review: Reading Review Rooms, Grades 2-8 (outside audit, 15 Dec 2026)

Full audit with tables and prompts: https://claude.ai/artifact/Tpkjy2bVMueEozx7zBwtCy. Rules that came out of it, on main: `docs/review-room/MASTER-PROMPT.md`, `docs/review-room/STOP-THE-FAILS.md`.

How: `build-kit/check-lesson.js` on all 48 lesson files at the newest Review Room version (claude/focused-cerf-9arl4f, 0cc1646), plus an outside reviewer reading three sample lessons question by question (Main idea G5, Characters G4, Words G6). The other lessons were not read question by question, and nothing was played in a browser for this audit.

## What works
- The lesson shape teaches: a real text, a worked example, practice with hints that teach the move, a last case alone on an unseen text, the skill again the next day.
- Rebuilt lessons are real: Prove it G2-4 and How texts are built G5-8 have outside scores (3 or more, no wrong answers). The Characters G4 sample (feeling versus trait) scored 4 of 5.

## What to change
1. **The "ready" label is not true.** 39 lessons said "PREVIEW READY"; none had an outside reviewer's scores. Only the checks may say ready (STOP-THE-FAILS.md).
2. **26 of those 39 fail the checker.** They were built before the 14 Dec rules: no twin after a miss, no "because" step, no review from the grade before. Every Point of view and every Words and language lesson fails.
3. **Wrong choices too easy.** In 17 lessons the right answer is almost always the longest choice; many wrong choices are about things the story never mentions. Sample Main idea G5: about 3 of 18 questions truly need reading (3.5 of 5).
4. **Proof that does not prove.** Sample Words G6: the sentence he taps is often near the answer, not proof of it; 1-2 of 12 questions need reading (2.5 of 5).
5. **Grade 2 pages too long:** every Grade 2 lesson but one has pages of 25-35 words (HoS limit 20).
6. **Pictures that give the answer** before he answers: How texts G2 (caption), Comparing G2 (two pictures).
7. **Wrong room:** T-0002 (Grade 1, add the E) is a phonics lesson in the Prove it room.

## Ready or not
Not ready, except as drafts for review. Closest: Prove it, How texts are built G5-8, Comparing G5-8. Rebuild first: Words and language, Point of view, then the Grade 2 lessons.
