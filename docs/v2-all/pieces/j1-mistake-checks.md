# J1 · MISTAKES.md as checks

- Piece: the checks that catch the mistakes reviewers keep finding, before a review.
- What the HoS asked, in his words (2026-12-16): "I don't want it being done with repetitive mistakes that I have to keep on fixing that we're only going to see later."
- Code: `docs/v2-all/program/mistakes.js` (the check), `docs/v2-all/program/mistakes-baseline.json` (what was already built; may only go down), `v2/tests/mistakes.js` (runs it and `decodable.py` in the kit), `docs/v2-all/MISTAKE-CHECKS.md` (today's list, written by the check).
- Open it: `node docs/v2-all/program/mistakes.js g3-math/col3 -v` (one lesson), `node v2/tests/mistakes.js` (all, about 20 seconds).
- Status: building. The check runs on all 500 lessons on the engine; the makers that fail are not fixed yet.
- Shared core it uses: loads `v2/app/stage/pv.js` and each lesson in node with a stand-in page; every ask, the practice ladder, the check set and the mixed review are drawn 120 times with a fixed seed (the same result every run).
- What it finds: a wrong choice that is also right (same text as the answer, or the same amount when the ask is about an amount), the answer always in one place (unless the lesson shuffles choices), always the middle number, the longest in more than a third of choice questions, an answer that never changes while the question does, today's skill missing from the mixed review, an answer the keypad cannot type (below 0, a point, too many digits), the same question twice in a row (inside the mixed review, the mixed review into the check, practice after the player's own guard). Words not taught yet: `decodable.py`.
- Known limits: games are not read yet (their banks are not on the engine); "the same amount" is checked only for plain number choices; a lesson whose answer is meant to stay the same marks the item `same: 'why'`.
- Open questions: none.
