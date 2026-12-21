# F5 comeback: QA finding and private fix proof (COORD → F-LOOP)

**F5 is OPEN.** Card version **v3** (2026-12-21; patch `F5-COMEBACK.patch` v3, made against `claude/v2-all` a65064fb6, sha256 starts `7410228da2db`).
**Current handoff (v3):** the prototype is gated to ONE pair, `g1-math/add1` + The Sky Bridges (`V2CB_PAIRS` in `v2/app/index.html`,
`PAIRS` in `stage/comeback.html`, `V2L.CB_PAIRS` in `src/V2Loop.js`). Every other due game opens exactly as on a65064fb6 and keeps today's
server rules. Next step for F-LOOP: give the comeback its real look (game art, mixed practice in the game's world; kept separate from this
flow proof), then widen the three pair lists one game at a time.

**Verdict: Needs fixes, not a rollout stop.** Found by Dot (independent QA), verified by COORD on `claude/v2-all` 9add63709 (2026-12-21 09:55).
**Owner: F-LOOP** (active seat: session_01T4M7XnvSJFG5MkRFjCG3Ec, took the seat over 2026-12-21 05:30). This is a routed finding, not a second
claim: COORD changed nothing on `claude/v2-all`. A direct message to that session failed ("not found", 2026-12-21, not retried): **this card is the handoff**; Dot posts it to the F-LOOP line. The proof is a patch, `docs/v2-all/pieces/F5-COMEBACK.patch`, on branch `claude/sharp-pasteur-fsa9zw`.

## The gap (exact, at 9add63709; `src/V2Loop.js` blob a0711cab)
| # | What TEACH-PRACTICE-DEEPEN says | What the code does | Where |
|---|---|---|---|
| G1 | §2 "Learned means he passed the game level, not only the lesson"; §3 the skill comes back 2 and 4 weeks after he learns it | the clock starts at the lesson's pass (ledger key `<page>:pass`); there is no server record of a game pass at all | `v2lDue_` |
| G2 | §3 "A miss sends him to a short reteach" | a miss closes the window (`ok:false` stored, never due again) and only sends the teacher note | `v2ComebackDone` |
| G3 | §3 it comes back "in lesson warm-ups and in mixed rounds of his games" | the day page opens the regular game rung (`games/<game>/index.html?skill=<rung>&back=..&page=..`); no warm-up, no mixed round | `v2/app/index.html` kid2Day |

## The private fix (ONE pair only: `g1-math/add1` ↔ The Sky Bridges, MATH.OPS.L02.01, add facts to 20)
Kept for every game: the scheduler (windows 14 and 28, at most 3 a day, oldest first), the teacher note on a miss, no money, the API shape.
- **Gate (v3).** The pair list is `{'g1-math/add1':'sky-bridges'}` in three places that must match. The page lists are checked by `v2/tests/comeback-gate.js`; the server list is checked by `tests/lib/v2loop.js`.
- **Server, pair only** (`src/V2Loop.js`, `src/ApiRoute.js`):
  - `v2GamePassed` records the first pass of a game level. It counts only for the lesson's own game, only after the lesson's own pass, and only for a pair (any other lesson gets `why:'not in the proof'`).
  - The windows count from that day; a lesson pass alone starts nothing.
  - `v2ComebackDone` closes a window only when he gets it right. A miss keeps the window open, counts the miss, still tells his teacher, and answers `{done:false, reteach:true, tries}`.
- **Server, every other lesson.** Today's rules are unchanged: the clock starts at the lesson pass, a played window is done whether right or not, and a miss sends the teacher note. The answer is the same `{ok:true}`.
- **Client:**
  - `stage/stage.js` reports a game level passed from its lesson (2+ stars, `from=lesson`). For a game that is not a pair, the server refuses this, harmlessly: nothing is stored.
  - `stage/server.js` adds `gamePassed`.
  - The day page opens `stage/comeback.html` only for the pair; every other game opens its own rung as before (same URL).
- **`stage/comeback.html`:**
  - A warm-up (2), then a mixed round (6: 3 of the skill, never two in a row), from the game's own bank and judge (`SKYBANK`).
  - Not yet: the lesson's own "learn it again" plays full screen, then "Try again" with new numbers.
  - Any other pair is refused: "This game cannot come back here yet."

## Evidence (v3, a65064fb6 + patch, clean worktree)
- **Server regression** (`tests/lib/v2loop.js`, real server code, made-up people): **35 of 35** pass.
  - The live list is exactly the one pair.
  - **Supported pair** (made-up pv1 + yard, added to the list in the test):
    - a lesson pass alone gives nothing at day 27;
    - a game pass before the lesson pass is refused, and so is another game's pass;
    - the game pass starts the clock, and passing again does not move it;
    - day 13: nothing due; day 14: due;
    - a miss: reteach and a teacher note, and the window stays due;
    - the retry, got right, closes the window; day 28: due; right at 28: done;
    - the stored record is `{gp, 14:{ok}, 28:{ok}, miss:{14:1}}`.
  - **Unsupported due game** (made-up pv2 + yard, not on the list):
    - the game pass is refused ("not in the proof");
    - day 13 after the lesson pass: nothing due; day 14: due;
    - a miss closes the window and tells the teacher, with no reteach;
    - day 28 after the lesson pass: due;
    - the record keeps today's shape.
  - `tests/lib/v2money.js` still passes, 17 of 17.
- **Day-page regression** (`node v2/tests/comeback-gate.js`): **6 of 6**.
  - add1 + sky-bridges opens `stage/comeback.html?game=sky-bridges&skill=MATH.OPS.L02.01&back=14&page=g1-math%2Fadd1`.
  - These open their own game exactly as before (`games/<game>/index.html?skill=..&back=..&page=..`): g2-math/pv1 + yard, g1-math/dbl + sky-bridges (a lesson that is not on the list), g2-words/ws3 + snowline, and add1 with a game that is not its pair.
  - comeback.html refuses every other pair.
- **Browser, the reteach with REAL taps** (Playwright, `?demo=1`, 1366x768 and 390x844, 0 page errors at both sizes):
  1. He misses at day 14 (0 of 5 on the skill). The server answer is "reteach".
  2. "Learn it again" opens the add1 lesson's own reteach full screen. The test taps **Show me**, and Eli hops 6 + 3 on his own.
  3. The test taps **Your turn! I will help** and gets "4 + 2. Eli is on 4. Hop 2." (1366) or "7 + 3" (390). It taps the real stones (5, 6 / 8, 9, 10): "Right!".
  4. The test taps **Next**, then **Back to the game**.
  5. The lesson ITSELF posted `{half:'reteach-done'}` from its frame (caught on the page; the test sent nothing).
  6. "Try again" with new numbers: 5 of 5, done (2 tries). The day-28 win (from v2) still holds.
  - Demo mode sends nothing to the server; the server half is the regression above. Screenshots are kept outside the project.

## Not done, and why (F5 stays open)
- **Look (kept apart from this proof):** the warm-up and mixed round are plain (number, dots, keypad). That fails the Khan Academy / "the picture is the math" bar.
  - The final warm-up art and the mixed practice in the game's world are F-LOOP's next piece. Label: **waiting for its real look, not done**.
- **Money inside the reteach:** in the reteach frame, the lesson's money jar showed "$0.50 earned (preview)". Before widening, check on a real (made-up) session whether a reteach opened from a comeback pays lesson money, and whether it should.
- Only The Sky Bridges has a bank the comeback page can read.
- The game pass is reported by the page, the same trust as `comebackDone`.
- Not run: the whole test kit (GitHub runs it), a real Chromebook, a real student. `v2/tests/comeback-gate.js` is not yet wired into a runner.

## Snowline (separate)
Snowline keeps its own on-device comeback (`games/snowline/game.js` `comeback()`, windows 14/28, `localStorage`). It does not follow a student
across shared Chromebooks and is not on the server list. F-LOOP's own next step already names it (with WS7). With this patch, the
Snowline move is: call `TLS.gamePassed` when a Word Study level passes from its lesson, and read `v2Comeback` instead of `localStorage`.

## Adoption (F-LOOP decides; nothing merged)
`git apply --3way docs/v2-all/pieces/F5-COMEBACK.patch` on `claude/v2-all`. It was made against a65064fb6 and checked on a clean worktree of that commit: it applies; v2loop passes 35 of 35 and comeback-gate 6 of 6.
Then run `node -e "const r=require('./tests/lib/v2loop.js')();console.log(r.fails)"` and `node v2/tests/comeback-gate.js`.
