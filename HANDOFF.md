# HANDOFF: G7-READ.VOC batch 2 (claude/work-G7-READ.VOC-2)

Batch 1 is live on main (#1134, line-edited by #1225). This branch has origin/main merged in (2026-12-08); the unit file keeps main's .01-.04 and adds .05-.08.

## Done
- READ.VOC.L08.05 (allusions), .06 (denotation and connotation), .07 (synonym and antonym analogies), .08 (the parts of an argument) in `src/U_G7_READ_VOC.html`, with a HOW box for every check and re-teach question (24, keyed to the exact live text).
- Independent review round 1: all 8 must-fix items, the should-fix items and a line-edit pass (master prompt 5.2) are done. List: plan, "Batch 2 review round 1 and line edit".
- Show me fixes in the unit file's end-of-file block (BATCH2-SHOWME): .08 check 1 choices "Akiva's claim"/"Akiva's reasoning"; 7 questions with misleading word icons get real library pictures.
- Quality gate with QUALITY_V5=1 on the kid page: 0 fails. OBK.err clean. Flows valid.
- Played as a boy at 1366x768 and 390x844: all four mastered, 0 page errors. Sheets: `proof/G7-READ.VOC-2/` (take them out of the project in the last commit before the pull request; link them by commit address).

## Next
- Send only the fixed screens back to the same reviewer once; then the pull request "New Lessons G7-READ.VOC batch 2".
- Delete HANDOFF.md and proof/ in the last commit before the pull request.

## Problems / open
- .07 edit question is "Fix three wrong answers." (4 words), not the reviewer's longer ask: question + text may not pass 40 words (wordy rule) and the four analogies take 36. The full ask is in the NOW line and the caption.
- On a phone the floating "Show me" button covers lines of the edit texts (.06, .07): a player issue (for the kit owner).
- Automatic word icons on Show me questions come from src/Pictures.html (picFor/PIC_W, e.g. "times" draws a multiplication sign). This unit works around it per question; a kit fix (skip icons for words used in another sense) is for the kit owner.
- REBBE: review after live (.05 Tanach stories and Hillel).
