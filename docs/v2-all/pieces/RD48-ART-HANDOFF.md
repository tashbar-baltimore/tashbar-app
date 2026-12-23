# RD48-ART handoff (seat RD48-ART, session_01T5wrcn9Az6Q7L7Qn7Kvx3j)

| Field | Value |
|---|---|
| Seat / session | RD48-ART / session_01T5wrcn9Az6Q7L7Qn7Kvx3j |
| Work branch | `claude/dazzling-ptolemy-hewic7` (not yet merged into `claude/v2-all`) |
| Base commit of `claude/v2-all` | 3af9b16 |
| Ask, Meir's words | "Place the art already delivered (READY TO PLACE)"; "a fresh check he does alone on something new. No filler, no repeated answers." |
| Files I own | `v2/app/reading/r4-8.js`; rows RD34-15..17 in `docs/art-orders/RD34.md`; 3 catalog rows |
| Shared files NOT edited | `v2/app/reading/rd-unit.js` (RD-NEWCHECK2 is working in reading/), `stage/*` |

## Done
- **Cause of the r4-8 phone stall found.** Not the pictures. The check deals two sets of 6 (A, and B after a fail). r4-8 had 6 new-story tap questions and 0 own-story tap questions, so set B ran out and the maker fell back to `C.check[4]`/`C.check[5]`, asking the same question twice in one set (11 of 20 deals). The robot (and a boy) saw the same question again: "no new question at check (390px)".
- **Fix (lesson only):** 2 more new-story questions in the r4-8 check (who poured the sand; who came to the gym), each saying a summary can skip that detail. Now 40 of 40 deals: 0 repeats within a set, 0 overlap between A and B.
- Checked every other `checkStory` page (r3-1 r3-2 r3-4 r4-1..5 r6-2): 25 deals each, 0 repeats. Only r4-8 had the hole.
- **Placed RD34-15..17:** `rd4-lemonade-rain` (story pages 0-3, hook), `rd4-cocoa-porch` (pages 4-6, the summary card), `rd4-gift-to-gold` (page 7); catalog rows from 1b0531df2. Looked at all three against the picture rules: boys and men only, kippot, no words.

## Tests run
- Robot play `G2ONLY=reading/r4-8 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`: 6 of 6 runs FAILS 0 (Done at 1366, 3 stars; at 390 with misses, 2 stars). Before the fix: 2 of 6 failed.
- `node docs/v2-all/program/mistakes.js reading/r4-8`: 0 found.
- `audit.py`: r4-8 meets every rule.
- Deal check: `/tmp/.../sets.js` (in this handoff's commit message; deals the check 40 times and counts repeats).

## Review
- rev-rd48-art-1 (fresh reviewer agent): Fix first, 3 must-fix (two right answers in one blank; Then filed under 'the end'; rain picture beside the fire and planning pages). All fixed in bf6e47f8.
- rev-rd48-art-2: **Pass**, teaches 4, correct 5, words 4, fit 4, appeal 4, pictures 4, 0 wrong. Still arguable: the porch "Who's right?" (page 5).
- My own look at 1366 and 390 (robot screenshots, not stored): pictures match their pages, nothing cut off, Done reached.
- Found in the maker: a word tap on the lesson's own story kept the last picture. One-line fix proven on r4-8, r4-2, r3-1 (robot FAILS 0), left as `docs/v2-all/pieces/RD48-WORDPIC.patch` for the owner of `rd-unit.js` (RD-CORE / RD-NEWCHECK2) to apply.
- Art asked: RD34-18 `rd4-sale-plan.webp` (OPEN) for pages 0-2.

## Next step
1. The owner of `rd-unit.js` applies RD48-WORDPIC.patch.
2. Merge into `claude/v2-all` (waits on the user's OK: this session may push only its own branch).
3. A person's look (1366 and 390) and a `look.js` record by a non-builder.

## Waiting on
- Merge into `claude/v2-all`: the user's OK.
