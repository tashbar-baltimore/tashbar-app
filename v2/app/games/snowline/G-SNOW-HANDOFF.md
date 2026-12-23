# G-SNOW handoff (Snowline upgrade, MONDAY section 2)

| Field | Value |
|---|---|
| Seat / session | G-SNOW / session_01GJ5WbA9FXJW8r1h6nzc8Bk |
| Lock / work branch | `claude/claim-g-snow` / `claude/admiring-lamport-s63kus` (merged into `claude/v2-all`) |
| HoS ask (his words) | "fast answers and fast feedback; real steering and jumping, all the time; varied challenges and changing ground; ... danger that suits his age, big bursts in the scene" + "humor, danger, suspense" |
| Files I own | `v2/app/games/snowline/game.js`, `snow.css`, and only the `poof()`/`qkey` lines in `world.js` (shared with Cedar Peak, seat G-SKI) |
| Not mine | `stage/*.js` (CHIZUK, GFX-KIT), `games/cedar-peak/*` (G-SKI) |

## Done (2026-12-22)
- Snowline now runs the shared slope (`createWorld(..., { ski: true })`, same as Cedar Peak): the GFX kit (adaptive quality, spray, sparks, fireworks), bends to steer, bump rows to jump (Space / Up / tap the middle), and **4 sections that change every 4 gates**: Patrol Bend, Bumpy Meadow, Twin Pines (S-turns), Icicle Run (faster). The section name flashes gold under the HUD; a first-time tip says how to steer/jump.
- Gates rise only after the stretch (`W.segActive()`), on a straight calm piece: no clock while he reads; the word is on its card during the stretch.
- Fireworks at 3, 6, 10, 15 ... clean gates in a row (never on a miss).
- Humor: once a run in Twin Pines a gust drops a puff of snow on his hat (harmless wobble, "Plop!", one of 4 Reb Nosson lines). Never over the gates, never in the race, never in Calm.
- Grade 1 mountain: turns 70%, 2 bump rows not 3, Icicle Run only 5% faster.
- Pace log (`R.pace`, `R.idle`, `P.plays`) on the device, as in Cedar Peak.
- Every gate is still a real phonics/spelling answer; money, retries, How to do it, twists, the final sled race unchanged.

## Checks
- `node v2/tests/snowline.js`: 0 fails (bank, 23 gates at 1366 with 2 misses, 5 gates at 390, final stretch, twist, sounds).
- `node v2/tests/cedar-peak.js`: 0 fails (world.js shared).
- Looked at 1366x768 and 390x844 (SwiftShader, simulated): bend + spray + "Patrol Bend" tag visible, the card never covered; plop puff lands on him.
- **Not yet:** a real Chromebook FPS (target 45+, never under 30), a person look, a fresh review (another seat).

## Next step
1. Fresh review by another seat (REV-G-SNOW): play a WS.G2 and a WS.G1 level at both sizes.
2. Real Chromebook FPS (Dot).

## 2026-12-22, later (same seat)
- **Fresh review REV-G-SNOW** (`docs/v2-gallery/reviews/snowline-gsnow-rev1.json`, session_01DTZeS9JBFNr38SzyewA2MM): passes the ship rule (no score below 3, 0 wrong); no MUST. SHOULD 2 (pace) done: stretches 30% shorter (bump rows keep 10 m each), and no stretch after a quick right gate unless a new section starts. World-clock seconds per gate at 1366 (SwiftShader, all right, 1.2 s think): before 4.6 average, after 4.0. Still open: SHOULD 1 bigger gate boards when they first rise (world.js is shared with Cedar Peak: ask G-SKI), SHOULD 3 the run's goal in the world, and a real Chromebook pace + FPS.
- **Praise:** a right gate passes `{ what }` to the shared praise ("You found the sound!", "You got the spelling!").
- **Bank:** `ws-bank.js` was stale on the shared build (Word Study units changed); remade. g7-words ws10's pile "compare, next or very" reads "small word" on a gate (was "compare/next/very", the test failed it 10 times).
- Checks: `snowline.js` bank 0 fails; full play (23 gates 1366, 5 gates 390) ok before the pace change; `half.js` EXIT 0.

## 2026-12-22 evening: GAME LOOP FIRST (session_015qUdti3RWUCMB5UbNoYZAh took the seat over at 18:55 UTC, quiet since 15:07; lock `claude/claim-g-snow-2`, work branch `claude/eloquent-darwin-7cjtp1`, merged into `claude/v2-all`)
Meir 11:58 ET: "a real normal racing game, not a quiz with effects". **Before** (v2-all 1d1e5f9 and earlier): the gates rose, he tapped one (or pressed 1-3) and the slope steered him through it. **Now he skis it:**
- Hold Left / Right (A / D, or a held side of the slope on touch) steers, between gates and across the gate line; the line is limited to the outer poles.
- Space / Up / W, or the gold **Go!** (bottom right, only while gates wait and he has not pushed on) pushes on. A boy still reading glides to a stop 8 m before the gates and they wait (no clock).
- **The gate his skis cross is his answer** (`world.js` `opt.free`, `onCross(lane, clipped)`): the judge decides, as before. Off the board's middle he clips a pole: a wobble and less speed ("Close one!"), never the answer. Near the line, still carving across, he slows so he reaches the gate he steers to.
- Skill = advantage: a right answer pushed on within 3.5 s of reading (`it.goAt`) gives the zoom and a trick; a miss the snowbank tumble (unchanged).
- A tap on a board, or 1-3, steers his line there and pushes on (keyboard and touch access); still decided at the line.
- Phone: while he steers the camera follows him 70% (was fixed at the middle), so he and all three boards stay in view.
- `world.js` is shared with Cedar Peak: all of this is behind `opt.free`; Cedar Peak is unchanged until its owner (G-SKI) adds `free: true` to its `createWorld` call and the same input block (game.js "input" section here).
Checks: `node docs/v2-all/program/run-test.js $PWD/v2/tests/snowline.js` (new: arrow-key steering at gate 1, every push must cross the gate it steered to); `v2/tests/cedar-peak.js`.
Fresh review rev1 (`docs/v2-gallery/reviews/snowline-loop-rev1.json`): 0 MUST; SHOULDs done (gate on his line grows, no aim while paused, phone hint at top 186 px). Cedar Peak switched on (`free: true`, same input block, hint, `goAt`): cedar-peak 0 fails.
Next: (1) SHOULD: random start x before the gates; check the send-back card's way off (reviewer's script stuck, likely its own click order); (2) a real Chromebook FPS; (3) person look at both sizes.

## 2026-12-23 ~14:35 UTC: G-SNOW 3, taken over by session_01CJTs1h99Monah3QwuiSVvB (seat quiet since 12-22 19:28, two-hour rule; built none of it)
Lock `claude/claim-g-snow-3`, work branch `claude/ecstatic-brahmagupta-99v4s3`. Ask (MEIR 00:59 ALL GAMES): play as a child, find and fix the next obvious defect; no answer by habit.
- **Played as a boy** (SwiftShader, simulated; NOT a Chromebook): 1366 and 390, a run with a miss. At the stop the gate words read about 36 px at 1366 and 22 px at 390 (fine); far off they are small by design (the zoom). SwiftShader runs about 6 fps here and the world clock is capped, so the seconds between gates measured here (7-16 s) say nothing about a Chromebook: a real pace and FPS look is still owed (Dot).
- **Tried and NOT shipped (loop-rev1 SHOULD 1, "random start x"):** between gate sets he always slides back to the middle (`world.js` line ~435 `st.tx = 0`), so the middle gate is the one he reaches with no steering. A Snowline-only `opt.drift` (a new line each set, left / middle / right, never the same twice; 15 gates measured: waiting line 1,0,1,0,0,1,2,1,1,1,0,1,2,0,2, independent of the right gate) made `v2/tests/snowline.js` flaky: about 1 run in 4 at 1366, "gate 16/17/19: steered to gate N but crossed another" (then payoff and pay counts follow). Guards tried, none enough: a long carve slowed to 0.4 m/s in the last 2.6 m; gates never rise while he is in the air off a ramp; no drift mid-air; no drift in the sled race (3 clean runs, then a fail at gate 16 again). Not reproduced by my own 22-gate script, so the cause is still unknown (suspect: the run's last gates, the ramp after 15 in a row, or the race stretch with the far-side start). **Reverted**; the game is as it was. Next owner: instrument `W.aim` and the cross in the test at gates 15-19 before trying again.
- Kept: `ws-bank.js` remade by `mk-ws.js` (the test failed it as not current with the Word Study units).
- Checks: `snowline.js` on the reverted game with the remade bank: FAILS 0, OKS 40; `cedar-peak.js` FAILS 0, OKS 9. Seat released 2026-12-23 ~16:00 UTC.
- **Next:** the random start x, with the cause above found first; a fresh review of the 12-22 GAME LOOP FIRST pass is on record (loop-rev1); real Chromebook pace/FPS (Dot); MEIR 00:59 asks still open here: routes that change (a fork around the pines opened by a clean streak), a replay reward a fluent boy wants.
