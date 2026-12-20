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
