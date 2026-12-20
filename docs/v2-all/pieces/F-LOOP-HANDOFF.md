# F-LOOP HANDOFF (math-finish seat F-LOOP: F4 send-back, F5 comeback, F7 teacher view)

- Piece: the rest of the loop in `docs/TEACH-PRACTICE-DEEPEN.md` (F4, F5, F7), shared by every game and lesson.
- What the HoS asked, in his words: "The same mistake twice sends him back." / "Two weeks and four weeks after he learns a skill, it comes back." / "A boy who keeps being sent back ... shows up for his rebbe or teacher on the staff side."
- Seat: session_01RHWB49YomLnnViMuGoqBnM, lock `claude/claim-math-finish-F-LOOP`, 2026-12-20. Works directly on `claude/v2-all`.
- Status: F4 built and tested; F5 and F7 not started.

## Done
- **F4 the send-back** (2026-12-20):
  - `v2/app/stage/game-kit.js`: `GKIT.sameTwice(key, o)`, `GKIT.sendBack(o)`, `GKIT.fromLesson`, `GKIT.mistakes`. Kept on the device in `localStorage['tl2-sendback']` (last 200: at, game, skill, mistake, how).
  - `v2/app/games/half.js`: `{half:'reteach'}` from the game hides the game, pauses the day's round timer, runs `HALF.reteach || PV.reteachFor`, then `{half:'resume'}`. A page that cannot teach answers `{half:'resume', none:true}`; a page that does not answer within 3 s gets the game's own steps.
  - `v2/app/stage/pv.js`: `PV.reteachFor(m, back)`: says the game's line + "Let's learn it again.", Show me, then the lesson's `reteachFor[key]`, else `L.reteach(sc, back, m)`, else learn + together; ends "Now you have it. Back to the game!" with one gold "Back to the game". `PV.reteach(sc, back, m)` (third argument new). `PV.log.sendBack`.
  - The Sky Bridges: its "same mistake twice" (`teachAgain`) now calls `GKIT.sendBack`; its old steps screen is the fallback when played on its own.
  - How to use: `v2/app/stage/README.md`, "The send-back". Test: `node v2/tests/sendback.js` (passes: lesson → game → same mistake twice → lesson teaches → back in the game → Done; and on its own).

## NEXT (exact)
1. Tell the three action-game seats (G-SKI, G-WATER, G-MOTO) in STATUS section F: call `GKIT.sameTwice(key, ...)` on every miss with a mistake key from the item's near miss (e.g. the ski race: `'carry'` for 42 for 38 + 5, `'neighbour'` for 54 for 7 x 8).
2. F7 first part: send each send-back and each `PV.log.stuck` to the server (look at `v2/app/stage/server.js` TLS and `src/V2Lessons.js` for where a lesson sitting is saved; add a small `v2SendBack` call there, no money), then the staff view (grep `sgNow` in `v2/app/demo.js`: the staff side already has a "stuck" list shape).
3. F5 the comeback: on the server, per boy and skill, the day he passed the game level; at 14 and 28 days, the lesson warm-up and the game's mixed round take items of that skill (`HALF.map` gives skill → game level).
4. Standalone send-back (game opened from the Royal Road, not a lesson): open the lesson's teaching too (reverse look-up in `HALF.map` by game + skill, a lesson page with `?reteach=<key>` that runs `PV.reteachFor` and comes back). Today it shows the game's own steps.

## Decisions and why
- One small message protocol between game and lesson (`half: 'reteach' | 'reteach-ok' | 'resume'`) on top of the old `'half-done'`, so every game gets it by one call and old games keep working unchanged.
- The game is hidden, not closed, so he comes back exactly where he was (run, streak, world).
- Mistake keys belong to the game (its bank knows its near misses); a lesson names the ones it can teach in `reteachFor`. Without them it still teaches (its reteach, or learn + together).

## Open problems
- `v2/tests/sky-bridges.js` is long (over 10 minutes here); its result for this change: see the commit after this one.

## Checks
- `node v2/tests/sendback.js`, `node v2/tests/game-kit.js`, `node v2/tests/half.js`, `node v2/tests/sky-bridges.js`.
