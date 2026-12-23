# F-LOOP HANDOFF (math-finish seat F-LOOP: F4 send-back, F5 comeback, F7 teacher view)

- Piece: the rest of the loop in `docs/TEACH-PRACTICE-DEEPEN.md` (F4, F5, F7), shared by every game and lesson.
- What the HoS asked, in his words: "The same mistake twice sends him back." / "Two weeks and four weeks after he learns a skill, it comes back." / "A boy who keeps being sent back ... shows up for his rebbe or teacher on the staff side."
- Seat: session_01RHWB49YomLnnViMuGoqBnM, lock `claude/claim-math-finish-F-LOOP`, 2026-12-20. Works directly on `claude/v2-all`.
- Status: F4 built and tested; F7 first part built 2026-12-21 (server notes + the teacher's list); F5 not started.

## Done
- **F4 the send-back** (2026-12-20):
  - `v2/app/stage/game-kit.js`: `GKIT.sameTwice(key, o)`, `GKIT.sendBack(o)`, `GKIT.fromLesson`, `GKIT.mistakes`. Kept on the device in `localStorage['tl2-sendback']` (last 200: at, game, skill, mistake, how).
  - `v2/app/games/half.js`: `{half:'reteach'}` from the game hides the game, pauses the day's round timer, runs `HALF.reteach || PV.reteachFor`, then `{half:'resume'}`. A page that cannot teach answers `{half:'resume', none:true}`; a page that does not answer within 3 s gets the game's own steps.
  - `v2/app/stage/pv.js`: `PV.reteachFor(m, back)`: says the game's line + "Let's learn it again.", Show me, then the lesson's `reteachFor[key]`, else `L.reteach(sc, back, m)`, else learn + together; ends "Now you have it. Back to the game!" with one gold "Back to the game". `PV.reteach(sc, back, m)` (third argument new). `PV.log.sendBack`.
  - The Sky Bridges: its "same mistake twice" (`teachAgain`) now calls `GKIT.sendBack`; its old steps screen is the fallback when played on its own.
  - How to use: `v2/app/stage/README.md`, "The send-back". Test: `node v2/tests/sendback.js` (passes: lesson → game → same mistake twice → lesson teaches → back in the game → Done; and on its own).

## Taken over 2026-12-21 05:30 UTC by session_01T4M7XnvSJFG5MkRFjCG3Ec (seat MONEY; F-LOOP quiet since 12-20 17:29, no open pull request)
**Done (F7 first part):** `src/V2Loop.js` keeps each send-back (`GKIT.sendBack`, kind 'back') and each stuck check (PV set C not passed, kind 'stuck') for a 2.0 boy in its own tab `V2_Loop` (no money; a stuck note names the lesson from the server's own approved list; at most 40 notes a boy a day; a resend in a minute kept once). `v2Now` (staff only) lists today's, one row per boy and skill, stuck first, in sgNow's row shape; the teacher's Today screen ("Needs me now") shows them above the 1.0 rows: "still stuck after learning it again · <lesson>", "sent back to learn it again (2 times) · <lesson>". Client: `TLS.note` in `stage/server.js`, called from `game-kit.js` keep() and `pv.js` set C. Test `tests/lib/v2loop.js` (11 checks, in `tests/run.js`); looked at in the preview (staff 7777, Today) at 1366 and 390.
**Checks run:** `tests/lib/v2loop.js` 0 fails; `v2/tests/sendback.js`, `game-kit.js` pass; `v2/tests/half.js` has one failure that is there without this change too ("Learn it again" on g2-math/pv1, rebuilt by L-23 into the 1b shape): for L-23.
**F5 server half (2026-12-21):** `v2Comeback(token, sid)` gives a 2.0 boy's skills due back (2 and 4 weeks after the lesson's pass in the 2.0 ledger; the latest window past covers an earlier one; at most 3, oldest first; each with page, title, game and rung); `v2ComebackDone(token, sid, page, window, right)` marks it played, a miss also a note for his teacher. Tested in `tests/lib/v2loop.js` (17 checks).
**F5 client half BUILT (2026-12-21):** his day (`kid2Day` in `v2/app/index.html`) asks `v2Comeback` and puts each due skill first among the game pieces: "Play again: <game>", opening the game at its rung with `&back=<window>&page=<lesson>`; `STAGE.finish(stars)` on a game page with those calls `TLS.comebackDone(page, window, stars >= 2)`. Seen in the preview (8888, My Learning, Start; demo `v2Comeback`): "Play again: The Builders' Yard" then "Then: The Builders' Yard". At 1366 the game pieces sit where the Royal Road already puts a lesson's game (not changed here).
**Step 4 BUILT (2026-12-21):** a game opened on its own (`GKIT.sendBack` without `from=lesson`) finds the lesson that teaches the skill (`games/half.js`, by game and skill), opens it over the game with `?sendback=<mistake>&sbskill=&sbline=`; that lesson page runs only `PV.reteachFor` and says `{half:'reteach-done'}`; the game comes back where he was. No lesson for the skill, or no answer in 20 s: the game's own steps, as before. "Back to the game" always shows. Test: `v2/tests/sendback.js` (3 checks); looked at on The Sky Bridges at 1366 and 390.
**Fresh review (2026-12-21) done:** no money moves, no boy reaches another boy's data. Fixed: a send-back skill like "constructor" could break every teacher's "Needs me now" (the list's names are now a clean object; the server keeps only skills on its own list); "Back to the game" in the middle of learning it again now counts as not taught; a lesson with no game never comes back (it would block the list). Left as is, on purpose: every staff member sees every 2.0 boy's notes (as `v2bMine_`: staff see all 2.0 boys; narrow to his classes when 2.0 classes hold 2.0 boys); a boy could mark his own comeback done by hand (no money, only his own review).
**Next (exact):** move Snowline's own device comeback (WS7, `snowline/game.js` comeback()) onto the server list (`v2Comeback`), with WS7's owner; then a fresh review of F4/F5/F7 together.
**Was next before:** the client half: where a 2.0 boy starts his day (Royal Road Morning Door, owner: Royal Road seat) ask `v2Comeback` and put a due skill first, opening its game at its rung (`HALF.map`/`rung`) with `?back=<window>&from=<page>`; the game kit calls `v2ComebackDone` at the end of that run (right = the run passed). Snowline already does this on the device (WS7, `snowline/game.js` comeback()); move it onto the server list too. Then step 4.

## Taken over 2026-12-23 by session_015qUdthpe4i2AYwuwYiSV6B (F-LOOP quiet since 12-21; the HoS's request: finish the live-test workflow in the staff and F-LOOP seats)
**Done: chazara over days (MONDAY 8, HoS 2026-12-22 10:59 ET).** Tested build: `dc4bba183` on `claude/elegant-meitner-1qxs2r` (claude/v2-all at ab1672f40 + this work).
- `src/V2Loop.js`: the 14/28 comeback is now a schedule per skill (V2_PayState 'CB2'): due the day after he passes the lesson; right on his own: next step (1, 3, 7, 14, 28 days), counted from the day he really played; right but helped: same step, back the next day (a coached answer is never mastery); missed: one step back, back the next day, a note for his teacher ("Needs me now"); a skipped day stays due (most overdue first, at most 3 a day); mastered after 28 days. An old 'CB' 14/28 record carries on (14 played: next at 28).
- Helped: `GKIT.coached()` is true after a send-back or `GKIT.coach()` (new: a game calls it when it shows its worked steps; The Cedar Peak Cup's "How to do it" does). `STAGE.finish` sends it with the result; `TLS.comebackDone` tries once more if the network drops.
- His day: "Chazara: <lesson>" opens the lesson's game at its skill. Staff (and his parent) see each skill on his card in Boys' Levels: "1 of 5 reviews done · next Dec 29 · Dec 23 missed, Dec 26 right on his own".
- The HoS's proof (tests/lib/v2loop.js, 27 checks, 0 fails): he learns it; the next day he misses (his teacher sees it); helped is not mastery; he skips two days and it is still due; right alone moves it to 3 days; 1/3/7/14/28 right alone: mastered, it stops; a miss at 7 steps back to 3; staff see every review. In the browser: `docs/v2-all/pieces/live-staff/period.js` (days 2 and 5), 26/26 at 1366 and 390.

**Still open (owner):**
- Every action game that shows worked steps calls `GKIT.coach()` and calls `GKIT.sameTwice` on misses, or a helped chazara run counts as mastery: G-WATER (River), G-MOTO (Trail Riders), G-CART, G-FLIGHT, B2 Word Tower, Snowline (WS7). Cedar Peak done here.
- Fresh items each review depend on each game's dealing (the GFX-KIT checker, MONDAY 7).
- Snowline's own on-device comeback onto the server schedule (WS7 owner) — the old next step, still open.
- No robot plays a whole chazara run yet: the period run ends it by the game page's own `TLS.comebackDone`. One person-played run on a Chromebook is needed.

**Next (exact):** the action-game owners add `GKIT.coach()` to their "How to do it" (one line each, like `cedar-peak/game.js` howTo); then Snowline's comeback onto `v2Comeback`.
**Checks:** `node -e "Promise.resolve(require('./tests/lib/v2loop.js')()).then(r=>console.log(r.fails))"`; `node v2/tests/game-kit.js`, `sendback.js`, `cedar-peak.js` (all pass on dc4bba183).

## NEXT (exact, before 2026-12-23)
1. Tell the three action-game seats (G-SKI, G-WATER, G-MOTO) in STATUS section F: call `GKIT.sameTwice(key, ...)` on every miss with a mistake key from the item's near miss (e.g. the ski race: `'carry'` for 42 for 38 + 5, `'neighbour'` for 54 for 7 x 8).
2. F7 first part: send each send-back and each `PV.log.stuck` to the server (look at `v2/app/stage/server.js` TLS and `src/V2Lessons.js` for where a lesson sitting is saved; add a small `v2SendBack` call there, no money), then the staff view (grep `sgNow` in `v2/app/demo.js`: the staff side already has a "stuck" list shape).
3. F5 the comeback: on the server, per boy and skill, the day he passed the game level; at 14 and 28 days, the lesson warm-up and the game's mixed round take items of that skill (`HALF.map` gives skill → game level).
4. Standalone send-back (game opened from the Royal Road, not a lesson): open the lesson's teaching too (reverse look-up in `HALF.map` by game + skill, a lesson page with `?reteach=<key>` that runs `PV.reteachFor` and comes back). Today it shows the game's own steps.

## Decisions and why
- One small message protocol between game and lesson (`half: 'reteach' | 'reteach-ok' | 'resume'`) on top of the old `'half-done'`, so every game gets it by one call and old games keep working unchanged.
- The game is hidden, not closed, so he comes back exactly where he was (run, streak, world).
- Mistake keys belong to the game (its bank knows its near misses); a lesson names the ones it can teach in `reteachFor`. Without them it still teaches (its reteach, or learn + together).

## Open problems
- None for F4. `v2/tests/sky-bridges.js` passes after the change (8 runs at 1366 and 390, no errors).

## Checks
- `node v2/tests/sendback.js`, `node v2/tests/game-kit.js`, `node v2/tests/half.js`, `node v2/tests/sky-bridges.js`.
