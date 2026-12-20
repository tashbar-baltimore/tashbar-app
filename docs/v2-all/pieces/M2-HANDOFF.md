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
All 12 lessons of the seat are built and PASSED fresh review. Their game halves are Sky Bridges levels: M6 built BX (vol7), ES (est9), PY (pyth9); M2 built the other 9 (bank.js M2 block, help.js M2 block, half.js lines, program rows "The Sky Bridges, level XX").
Next: a fresh GREAT-GAMES review of M2's 9 levels (CH QU SI RD MV PA CS BP TW). Fix anything below 4. Play each lesson to its "On to The Sky Bridges" at both sizes. Then write MATH SEAT M2 DONE in STATUS.md and on the math card, and take over a math seat that is not done.
Waits: int8 and its level SI wait on a rebbe's look for ribbis (HOS QUESTION in STATUS.md). The work goes on.
How to check: N=300 node docs/v2-all/program/l6-checks/chkl6d.js; N=300 node docs/v2-all/program/l8-checks/chkl8d.js; N=300 node docs/v2-all/program/l8-checks/chkl8e.js; node docs/v2-all/program/mistakes.js <pages>; node docs/v2-all/program/game-mistakes.js sky-bridges; node docs/v2-all/program/run-test.js $PWD/v2/tests/sky-bridges.js; G2ONLY=<pages> G2SHOTS=<dir> STDAUDIT=<json> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js

## Log
- 2026-12-20 02:40 UTC: MATH-L6-C (ratio7, fdp7, pct7, stat7, area7) and MATH-L8-C (nonlin9, root9, real9) rows set reviewed; their small review notes fixed (ratio7 "1 hamantasch", area7 "square inches", stat7 picture core-math-stat0401-today (a sticker chart), nonlin9 picture core-math-meas0401-today (mats on a sukkah floor), real9 three word lines). Grade 5's 2 empty rows removed (the same skills as cgrid6, conv6). Board + /all/ list Levels 5-8 (14, 14, 12, 9). Audit: 0 fails in Grades 5-8 (517 of 540 overall).
- mistakes.js on all 49 Grade 5-8 lessons found 15; all fixed (0 found): nonlin9, real9, solve9, sys9 practice slots drew one kind each (now a bag of the three kinds); root9 and fdp7 mixed ended on the check's first maker; mdec6 place and exp7 rep had the right number always in the middle; dfr6, div6b, fn9 right choice too often the longest (decoys now as long: no flip / first flipped; 'Over the ones: b fits in n'; the step and start swapped). Answer checkers 0 bad (chkl5a, chkl6c, chkl8a, chkl8b). Play test of all changed pages: RUNNING.
- 2026-12-20 05:30 UTC: Level 6 batch 4 (vol7, prob7, quad7) and Level 8 est9, rep9, pyth9 BUILT. Checkers: chkl6d 0 bad, chkl8d 0 bad (planted mistakes caught); mistakes.js 0 found on all six; play test 0 FAILS at 1366 and 390 for all six; every 390 screen looked at (contact sheets). Fresh review (math-l6-d-rev.json): every key right; one 'How to do it' wrong in rep9 (1/12 needs x100 and x1000) and notes: all fixed; re-review of rep9 + first review of pyth9 asked. Rows set 'built: review asked'.
- 2026-12-20 06:10 UTC: MATH-L6-D + L8-D PASSED fresh review (every answer right, lowest score 3: quad7 skill = two skills, est9 picture is a long rug). pyth9 grid distance now uses 6 triples. Rows lesson + reviewed; board Level 6 = 17, Level 8 = 12; /all/ list; mk.py; audit: all six 0 fails (525 of 556 overall).
- 2026-12-20: MATH-L8-E review: tran9, ang9, vol9, data9 Pass. table9 had a wrong item: link tables could show half boys (25 x 10%). Fixed: whole cells only, and chkl8e now fails any count that is not whole. Column percent added to teach3. Re-review: table9 Pass, int8 Pass (5 4 5 5 5 5 5 5 5 5 5 4 5). No line breaks the savings-only frame.
- 2026-12-20: rows set reviewed; board Level 7 = 13, Level 8 = 17; /all/ rebuilt; audit 0 fails on all six.
- 2026-12-20: game halves: 12 Sky Bridges levels, 20-26 written facts each, whole answers, the likely mistake as the friend's beam. game-mistakes sky-bridges: 80 levels, 2702 items, clean. Told M4/M6 (same session) so they do not build them twice.
- 2026-12-20: merge: M6 had built BX, ES, PY for vol7, est9, pyth9 at the same time. Kept theirs and dropped mine; M2 keeps 9 levels. game-mistakes sky-bridges: 84 levels, 2804 items, clean.
- 2026-12-20: fresh GREAT-GAMES review of M2's 9 Sky levels (docs/v2-gallery/reviews/sky-m2-levels-rev.json): every answer right; SI and CS pass. Every fix below 4 is done: CH plain words + new example; QU clockwise-count beam, shuffled points, examples not the card's; RD duplicates gone, real beams (over 10, first digit), 7/{in} cards; MV cards for the coordinate that stays + y-axis example + 'the point zero, zero'; PA no repeated 120, real beams; CS 7, 2; BP lists out of order + 'more spread out' cards; TW no repeated 75%. sky test FAILS 0. Next: a re-review of those 7 levels, then (HoS 2026-12-20) docs/v2-all/UPGRADE-PROMPT-2026-12-20.md.
