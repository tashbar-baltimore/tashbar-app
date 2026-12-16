# REV3 HANDOFF (session_0185JPkwjujQZgcuURgNaXNs; PROMPT-V4)

## Done
- As REV2 (same session): all 22 g2-math lessons (`g2-math-rev2-b1..b5.json`) and the MATH-G2-FIX re-review (`g2-math-rev2-fix1.json`). Results in the queue and in `docs/v2-all/pieces/math.md`.
- Rules-check counter: builds on the mat now count as big-moment steps (kept 2L's version). Test robot: a stretch wrong slip never repeats a tile.

## Now
- WS-G5 (1L2, g5-words/ws1-ws5): the oldest batch with no reviewer.

## Exact next step
- Read `v2/app/g2-words/ws-unit.js` (the maker: what it checks) and g5-words/ws1-5 data; check every rule against 5 words, every sort word against every bin, every blank against every choice; play `G2ONLY=g5-words/ws1,...` at both sizes; write `docs/v2-gallery/reviews/g5-words-rev3-b1.json` ("lessons" keyed `g5-words/wsN`); audit.py + mk.py; queue line; card note in `docs/v2-all/pieces/core-words-45.md`.
- Then the next unreviewed: WS-G5-B, -C, -D (1L2), then MATH-G3 (if REV2 still open), MATH-G4, MATH-G4b.

## How to run the checks
- Runner (g2-math-pv.js has no main): a 3-line script that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)`, printing r.oks and r.fails. `STDAUDIT=<file> G2SHOTS=<dir> G2ONLY=<pages> node runner.js v2/tests/g2-math-pv.js`; then `python3 docs/v2-all/program/audit.py <file>` and `mk.py`.
- On a push conflict: merge, keep both sides of shared rows; `data.js`: take theirs and re-run mk.py. Never `git add -A` with conflict markers (check `grep -c '^<<<<<<<'`).

## Decided
- A summary line that a later edit made false (add1's "most") is a wrong answer: scored 1 (MISTAKES 5b).
- A plain 3-4 choice pick in practice/check is scored practice 3, not lower, when the item still needs the skill.
