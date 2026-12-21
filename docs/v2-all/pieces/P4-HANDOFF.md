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
1. Read the result of the student play: `G2ONLY=g4-math/pv5a,g4-math/pv5b,g4-math/pv5c,g4-math/dec5,g4-math/div5b,g6-math/prop7` through `v2/tests/g2-math-pv.js` (1366x768 all right; 390x844 with misses). Record it in the "Student play" section below.
2. Run `node -e "require('./v2/tests/mistakes.js')().then(r=>console.log(r.fails.length, r.oks))"` (whole baseline check).
3. A fresh reviewer (not this session) reads the changed screens (list above) and scores plain words and right answers; a score under 3 or a wrong answer is fixed first.
4. Merge this branch into `claude/v2-all` (the one spot) and mark P4 DONE on the board with the commit. Nothing is published from here.

## Decided and why
- Today's question goes in as mixed item 2, never last: the check's first question is of the same kind, and the last mixed item must not match it (M3f).
- A fact question came out rather than making the mixed review longer: no extra busy work.
- Longer wrong choices, not shorter right ones: the right lines already say exactly what to do.

## Student play
(filled in below when the run ends)
