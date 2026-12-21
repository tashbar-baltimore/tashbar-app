# F5 comeback: QA finding and private fix proof (COORD → F-LOOP)

**Verdict: Needs fixes, not a rollout stop.** Found by Dot (independent QA), verified by COORD on `claude/v2-all` 9add63709 (2026-12-21 09:55).
**Owner: F-LOOP** (active seat: session_01T4M7XnvSJFG5MkRFjCG3Ec, took the seat over 2026-12-21 05:30). This is a routed finding, not a second
claim: COORD changed nothing on `claude/v2-all`. A direct message to that session failed ("not found", 2026-12-21, not retried): **this card is the handoff**; Dot posts it to the F-LOOP line. The proof is a patch, `docs/v2-all/pieces/F5-COMEBACK.patch`, on branch `claude/sharp-pasteur-fsa9zw`.

## The gap (exact, at 9add63709; `src/V2Loop.js` blob a0711cab)
| # | What TEACH-PRACTICE-DEEPEN says | What the code does | Where |
|---|---|---|---|
| G1 | §2 "Learned means he passed the game level, not only the lesson"; §3 the skill comes back 2 and 4 weeks after he learns it | the clock starts at the lesson's pass (ledger key `<page>:pass`); there is no server record of a game pass at all | `v2lDue_` |
| G2 | §3 "A miss sends him to a short reteach" | a miss closes the window (`ok:false` stored, never due again) and only sends the teacher note | `v2ComebackDone` |
| G3 | §3 it comes back "in lesson warm-ups and in mixed rounds of his games" | the day page opens the regular game rung (`games/<game>/index.html?skill=<rung>&back=..&page=..`); no warm-up, no mixed round | `v2/app/index.html` kid2Day |

## The private fix (one existing pair: `g1-math/add1` ↔ The Sky Bridges, MATH.OPS.L02.01, add facts to 20)
Kept: the scheduler (windows 14 and 28, at most 3 a day, oldest first), the teacher note on a miss ("Needs me now"), no money, the API shape.
- **Server** (`src/V2Loop.js`, `src/ApiRoute.js`): new `v2GamePassed(token, sid, page, game)` records the first game-level pass, only for the
  lesson's own game and only after the lesson's own pass; `v2lDue_` counts from that day (a lesson pass alone starts nothing);
  `v2ComebackDone` closes a window only when right; a miss keeps it open, counts the miss, still sends the teacher note, and answers
  `{ done:false, reteach:true, tries }`.
- **Client**: `stage/stage.js` reports a game level passed from its lesson (`TLS.gamePassed`, 2+ stars, opened by half.js with
  `from=lesson`); `stage/server.js` adds `gamePassed` and returns the server's answer from `comebackDone`; the day page opens
  `stage/comeback.html` for a due skill.
- **`stage/comeback.html`**: warm-up (2 questions of that skill), then a mixed round (6: 3 of that skill and 3 of other skills of the same game,
  never two of the skill in a row); items and the judge are the game's own bank (`SKYBANK`), so skill and range match the game level.
  Got it = every question of that skill right but at most one. Not yet: the server keeps the window open; the lesson's own "learn it again"
  (`<lesson>.html?sendback=comeback`, F-LOOP step 4) plays full screen; then "Try again" with new numbers.

## Evidence
- **Server, real server code with made-up people** (`node -e "require('./tests/lib/v2loop.js')()"` with the patch): 28 of 28 pass (18 before).
  The new checks are: a lesson pass alone gives nothing at day 27; a game pass before the lesson pass is refused; another game's pass is refused;
  the game pass starts the clock, and passing again does not move it; day 13 nothing; **day 14 due**; a miss gives reteach,
  a teacher note, and the window stays due for a retry with no mastery logged; the retry got right closes it; day 27 nothing; **day 28 due**;
  right at 28 → done; the stored record is `{ gp:'2026-12-03', 14:{ok:true}, 28:{ok:true}, miss:{14:1} }`.
  `tests/lib/v2money.js` 17 of 17 and `bonustests` 1 of 1 still pass.
- **Browser** (Playwright on the worktree, `?demo=1`, 1366x768 and 390x844, 0 page errors at both sizes):
  - Win at 28: warm-up 2/2, mixed 6/6, "5 of 5 right · You still know it. Well learned!".
  - Miss at 14: 0/5 on the skill → "Learn it again" → the add1 lesson's own reteach full screen ("Some were hard. Let's learn it again.",
    then "8 + 3. Eli is on 8. Hop 3. Tap each stone he lands on.") → "Try again" with new numbers → 5/5 → done.
  - **Simulated:** the test did not solve the lesson's picture taps; after showing the reteach it sent the lesson's own end message
    (`{half:'reteach-done'}`, `pv.js` 290). The reteach screens themselves are F-LOOP step 4, tested by `v2/tests/sendback.js`.
  - Demo mode sends nothing to the server; the server half is the test above.
- Screenshots are kept outside the project (no screenshots in the repository).

## Not done, and why
- **Look:** the warm-up and mixed round are plain (number, dots, keypad). That fails the Khan Academy / "the picture is the math" bar. The mixed
  round belongs inside the game's world (The Sky Bridges run with the due level mixed in), and the warm-up inside the next lesson's
  warm-up screen (PV). This proves the flow, not the final look. Label: **waiting for its real look, not done**.
- Only The Sky Bridges has a bank the comeback page can read. Other games say "This game cannot come back here yet."
- The game pass is reported by the page (2+ stars), the same trust as `comebackDone` today; the server checks the lesson pass and the game name.
- Not run: the whole test kit (GitHub runs it), a real Chromebook, a real student.

## Snowline (separate)
Snowline keeps its own on-device comeback (`games/snowline/game.js` `comeback()`, windows 14/28, `localStorage`). It does not follow a student
across shared Chromebooks and is not on the server list. F-LOOP's own next step already names it (with WS7). With this patch, the
Snowline move is: call `TLS.gamePassed` when a Word Study level passes from its lesson, and read `v2Comeback` instead of `localStorage`.

## Adoption (F-LOOP decides; nothing merged)
`git apply --3way docs/v2-all/pieces/F5-COMEBACK.patch` on `claude/v2-all` (made against 9add63709; checked on a clean worktree of that commit: applies, `tests/lib/v2loop.js` 28 of 28), then
`node -e "const r=require('./tests/lib/v2loop.js')();console.log(r)"`.
