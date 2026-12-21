# HANDOFF: POOL line P4 (small MISTAKES findings, Grade 4 and Grade 6 math)

Owner: POOL session_018i8rBujMV6rTUW7RjTYFG2, lock `claude/claim-pool-P4`, branch `claude/tender-brown-yccraz` (started from `claude/v2-all` a65064fb6). Board line: `docs/v2-all/STATUS.md`, section P, P4.

## Done (2026-12-21)
- **W1 g6-math/prop7:** "Work it out the smart way." → "Find the total. Join the parts first."; level name "pick the smart way" → "all the moves".
- **M7 g4-math/pv5a:** the mixed review now asks one of today's questions (`I.read()`: which words match this number) as item 2; the 64 ÷ 8 fact came out (still 4 items).
- **M7 g4-math/pv5c:** the mixed review now asks `I.most()` (which jar has the most) as item 2; the 81 ÷ 9 fact came out (still 4 items).
- **M7c g4-math/div5b:** a longer wrong choice in "Where does the answer start?" ("In the ones: start with the last digit") and in the oops ("He should have started in the tens.").
- **M7c g4-math/pv5b:** longer wrong choices: "<d> times as much", "The same amount", "He should just add 10: 315."
- **M7c g4-math/dec5:** oops wrong choice "0.29 has more digits, so it must be bigger. He is right."; the mixed angle question offers Acute / Straight / Obtuse (Right came out, so the right one is not the longest).
- **Baseline:** `mistakes-baseline.json` loses M7c (dec5, div5b, pv5b), M7 (pv5a, pv5c), W1 (prop7), and the whole cmp5, fact12, fact5 lines (0 found). Only S1 (no scene) remains on these 6 lessons: that is the seat's scene rebuild (L-45, L-68), not P4.
- `node docs/v2-all/program/mistakes.js -v <the 9 lessons>`: 6 found, all S1.

## NEXT (exact)
1. Merge `claude/tender-brown-yccraz` (commit after c42b55a53) into `claude/v2-all` (the one spot): `git fetch origin claude/v2-all claude/tender-brown-yccraz && git checkout -B v2all origin/claude/v2-all && git merge --no-edit origin/claude/tender-brown-yccraz`; rerun `node docs/v2-all/program/mistakes.js -v g4-math g6-math` (none of the P4 codes) and push. This session did not push to claude/v2-all (its run allowed only its own branch). Then mark P4 DONE on the board with the merge commit and delete lock `claude/claim-pool-P4`. Nothing is published from here.
2. Optional (fresh review nice-to-haves, no must-fix): prop7 "Join the parts first" could say more clearly what to join; pv5b "<d> times as much" is worded unlike "10 times"/"100 times" (keep it the longest wrong choice if changed, or M7c returns); dec5's long wrong choice could be trimmed the same way.

## Decided and why
- Today's question goes in as mixed item 2, never last: the check's first question is of the same kind, and the last mixed item must not match it (M3f).
- A fact question came out rather than making the mixed review longer: no extra busy work.
- Longer wrong choices, not shorter right ones: the right lines already say exactly what to do.

## Student play (version: branch claude/tender-brown-yccraz, commit c42b55a53, built from v2/ by v2/tests/g2-math-pv.js)
- Robot play as a made-up student, 1366x768 all right and 390x844 with misses: all 6 lessons (g4-math pv5a pv5b pv5c dec5 div5b, g6-math prop7) reach Done at both sizes (3 stars at 1366, 2 stars at 390 with misses).
- First run found a real phone bug in pv5a we2 ("Who's right?", 305,060): the stage's 34px number words ("thousand") spilled out of the three cards at 390. Fixed in the lesson only (font clamp 16-32px); replayed: 0 fails; looked at we2 at 390 and 1366: all three sentences fit.
- Looked at (390): pv5a mixed 2 (which words match 530,080), pv5c mixed 2 (which jar has the most), dec5 oops, div5b oops, pv5b oops: all readable, nothing cut off.
- `mistakes.js` on the 9 P4 lessons: only S1 left (scene rebuild, the seats' job). Whole baseline test `v2/tests/mistakes.js`: 2 fails, neither from P4 and both already on the base commit: grammar/g3-70 M7c (12 of 30), and Word Study Level 2 words not taught yet (MISTAKES 0a, units 1-27). Left for their owners (grammar seat; WS2).
- Fresh review (independent reviewer, 2026-12-21): right answers 5 on all 6 items, plain words 4-5, wrong choices 4-5; must-fix none.
- Not done: a person looking on a real Chromebook; the shared stage's "Who's right?" text size on phones may spill on other lessons with long sentences (a lead for the stage owner, not changed here).
