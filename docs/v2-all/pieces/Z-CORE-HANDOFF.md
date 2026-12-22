# Z-CORE HANDOFF: finish the 2.0 core by Monday 2026-12-28

Seat Z-CORE · session_01Ngf5sZsrrsVkQYshee8drd · branch `claude/tender-heisenberg-0re9hf` (on top of `claude/v2-all`; COORD merges it) · board: STATUS.md section Z · tracker: `BATCHES.md` (generated).

## Done
- Tracker regenerated from the shared build (`node docs/v2-all/program/ledger.js`): it now writes `BATCHES.md` with one ACTION per rung (BUILD / FIX / CONNECT GAME / VERIFY / PASS) and a batch (owner, independent reviewer, due) from `program/batches.json`. A robot pass is kept only if the page and every file it loads are unchanged since the pass commit (half.js: only the lesson's own line). Grade 2 robot results were never matched to their rungs (recorded as `add1`, not `g2-math/add1`): fixed.
- **Add to 20 → Sky Bridges (e67c3a7d9):** fact1 opened Sky Bridges C1 "Count on and back" first, where half the bridges are take-away. Now fact1 opens A3, A5, A2, A4, A1, A6 (adding only, the lesson's order) and fact2 opens C1 first. half.js 0 fails; the game opened as fact1 hands it off shows "Make 10: 9 + ? = 10" with 9 planks on the bridge (1366), as fact2 "Count on and back" (390); no page errors.
- r3-6..r3-9 linked on the ladder (built and passed RD-L3-B fix 3 on 12-18, never linked).

## Exact next step
1. When the replay ends: `node docs/v2-all/program/ledger.js --play <commit> <scratch>/out1.json ... out6.json` (commit 1aa50f4a8 for the pages; then `node docs/v2-all/program/ledger.js`), commit, push.
2. Ask COORD to merge this branch into `claude/v2-all`.
3. Watch the new seats Z-GRAM-S1, Z-GRAM-G5, Z-READ; daily report below.

## Decisions (and why)
- One action per rung, in this order: BUILD, FIX, CONNECT GAME, VERIFY. A rung shows the first gap that stops it; the other columns still show the rest.
- A lesson never rules-counted is VERIFY (count it), not FIX.
- The shared engine changed after every robot pass (money in `stage/stage.js`), so every old pass is stale and every page is replayed. This is the "fix shared problems once, retest every lesson" rule.
- S1 (one big scene, acts on it) fails on all 215 grammar and 26 reading lessons, which share one maker (`grammar/gr-unit.js`): fixed once there (seat Z-GRAM-S1), not 241 times.
- Reviewers are seats that are done and built none of the batch they review.

## How to run the checks
- Tracker: `node docs/v2-all/program/ledger.js` (seconds).
- Robot play: a runner that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)`, printing its `{fails, oks}` as JSON; `G2ONLY=<pages>` limits it. Whole set: 660 pages, about 25 minutes in 6 parallel parts.
- Hand-off: `node <runner> v2/tests/half.js`.
- Rules findings: `node docs/v2-all/program/mistakes.js -v <folder>`.

## Daily report
### 2026-12-22
- **Verified passes:** 0 robot passes on this build yet (all 599 earlier passes are stale: the engine changed after them). Replay of all 660 pages running.
- **Remaining:** 776 required rungs: BUILD 114, FIX 324, CONNECT GAME 29, VERIFY 309 (IDs in BATCHES.md).
- **Blockers / Monday threats (flagged now):**
  1. Grammar and reading: S1 fails on 241 built lessons; one maker fix (Z-GRAM-S1) is on the critical path for 241 lessons plus all new ones.
  2. Reading scope: 24 ladder lessons to build plus 52 Review Room lessons to move = 76 reading pages in 4 days. HOS QUESTION Z-Q2.
  3. The end-to-end test needs a person at school with the three Chromebooks on 12-27/28.
  4. Nothing goes live without Meir's approval: no RULES KEPT line is posted for this work.
