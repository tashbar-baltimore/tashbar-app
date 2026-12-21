# HANDOFF: POOL lines P1, P2, P4 (g6 part), 2026-12-21

Session: https://claude.ai/code/session_01Ub8m76wGCZprPHxpr6263z · branch `claude/focused-mendel-oijw6y` (made from `claude/v2-all` at acab47725). Not merged into `claude/v2-all` yet: this session may push only its own branch.

## Done
- **P4-g6, g6-math/prop7 (W1):** "Work it out the smart way." → "Take the × out once. Then work it out." (matches teach4: "Take it out once."); Level 3 name "pick the smart way" → "pick your move". `mistakes-baseline.json` entry shrinks to `{"S1":1}`. Commit e72e92e98.
- **P1:** LEDGER.md re-run: 203 of 684 built lessons meet the rules (no excused lesson shown as "meets").
- **P2:** closed as not needed: pv1-pv4 now run on L-23's stone-yard world; the van pictures fit no screen (kept in the library).

## Checks run (version = this branch's newest commit)
- `node docs/v2-all/program/mistakes.js -v g6-math/prop7` → only S1 left.
- Play test: `G2ONLY=g6-math/prop7` with `v2/tests/g2-math-pv.js` (pass it a Playwright browser) → Done at 1366 (3 stars) and 390 with misses (2 stars), 0 fails. Looked at the Level 3 screens at both sizes.
- `node docs/v2-all/program/ledger.js`, then the baseline-vs-ledger check in the P1 line.

## Still needs
- A session that may push to `claude/v2-all` merges this branch (STATUS.md, LEDGER.md, prop7.js, baseline).
- A fresh review of prop7's two changed lines (not done here; writer may not review own work).
- prop7 S1 (no scene; 5 of 24 practice/check items are acts) stays with L-68's scene plan.
- The "Take the × out once" pad line is drawn at random; it was not caught in a screenshot this run.
