# HANDOFF: math seat M2 (Grades 5-8 lessons)

Seat M2: session_01Ub8m78pXi2xXNNvttUtgyX, from 2026-12-20. Lock `claude/claim-math-M2`. Work on `claude/v2-all`.

## The job
Build the missing Grade 5-8 math lessons in ladder order (program.json Math grades 5-8) and fix the 3 failing Grade 8 lessons.

## Found at start (2026-12-20)
- The 3 failing Grade 8 lessons are nonlin9, root9, real9: they fail only "independent review: none yet". Their review (`docs/v2-gallery/reviews/math-l8-c-rev.json`, PASS, scores 3-4) exists; the audit was not re-run. Fix: its small notes, re-run play + audit.
- MATH-L6-C (ratio7, fdp7, pct7, stat7, area7) PASSED (REV5) but its rows still say "review asked": set reviewed, fix its 3 small notes.
- Grade 5's 2 empty rows ("Coordinate plane", "Convert measures") are the same skills as cgrid6 and conv6.
- Missing: Grade 6 vol7, prob7, quad7; Grade 7 int8 (interest: ribbis, a rebbe checks); Grade 8 est9, rep9, pyth9 (designed in `v2/app/g7-math/HANDOFF.md` "Batch 4 design"), tran9, ang9, vol9, data9, table9.

## Next step
(see the log below)

## Log
- 2026-12-20 02:40 UTC: MATH-L6-C (ratio7, fdp7, pct7, stat7, area7) and MATH-L8-C (nonlin9, root9, real9) rows set reviewed; their small review notes fixed (ratio7 "1 hamantasch", area7 "square inches", stat7 picture core-math-stat0401-today (a sticker chart), nonlin9 picture core-math-meas0401-today (mats on a sukkah floor), real9 three word lines). Grade 5's 2 empty rows removed (the same skills as cgrid6, conv6). Board + /all/ list Levels 5-8 (14, 14, 12, 9). Audit: 0 fails in Grades 5-8 (517 of 540 overall).
- mistakes.js on all 49 Grade 5-8 lessons found 15; all fixed (0 found): nonlin9, real9, solve9, sys9 practice slots drew one kind each (now a bag of the three kinds); root9 and fdp7 mixed ended on the check's first maker; mdec6 place and exp7 rep had the right number always in the middle; dfr6, div6b, fn9 right choice too often the longest (decoys now as long: no flip / first flipped; 'Over the ones: b fits in n'; the step and start swapped). Answer checkers 0 bad (chkl5a, chkl6c, chkl8a, chkl8b). Play test of all changed pages: RUNNING.
