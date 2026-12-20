# B3 The handoff (v2/app/games/half.js): HANDOFF

**Done (2026-12-20):** `node v2/tests/half.js` is green again.
- `grammar/g3-66` (adverbs that tell how, plan skill GRAM.L03.51) is in HALF.map on The Switch Yard; line A1 (LANG.GRAM.L03.05) opens it through its `also`.
- A missed SHOW ME: decided by the newest rule (UPGRADE-PROMPT-2026-12-20: "The same mistake twice sends him back to the teaching"). The lesson was right, the test was old. The test now checks: set A missed → set B; set B missed → "Learn it again" → the teaching starts again ("Show me"); set C missed → Finish, 1 star; never the game. The header comment in half.js says the same.
- `docs/games/GAME-HALVES.md` is new: made by `node v2/tests/half.js --doc` (no browser, a few seconds).

**Next step:** after each lesson or game batch lands on `claude/v2-all`: `node v2/tests/half.js` (map part fails on any built lesson whose ready rung is not in HALF.map; add the line), then `node v2/tests/half.js --doc` and commit the doc.

**Checks:** `node v2/tests/half.js` (about 3 minutes with the browser part); `node v2/tests/half.js --doc`.
