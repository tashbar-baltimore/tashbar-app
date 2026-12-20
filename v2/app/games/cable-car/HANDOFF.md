# HANDOFF: The Last Cable Car (board row C-MEAS; lock branch claude/claim-game-C-MEAS)

Seat: session_018i8rBuPTtxk7ezJUKMibRk, 2026-12-20. Card: `docs/v2-all/pieces/cable-car.md`.

## Done
- The game, playable end to end (bank.js, game.js, cable.css, index.html): 9 stops (T1-T3 time, U1-U5 units, FN the last cable car).
- half.js: g3-math/time3 (lv T1,T2,T3), g3-math/unit3 (lv U1,U2), g4-math/unit5 (lv U3,U4,U5) open it; taken over from The Sky Bridges (its EL and UN levels stay in its bank, unmapped). program.json and mk.py (GID 'last cable car') changed; plan.js and data.js made again with `python3 docs/v2-all/program/mk.py`.
- No other measuring lesson is without a game (checked every g0-g8 lesson with clock, length, capacity, weight or unit words: all mapped).
- Tests: `v2/tests/cable-car.js` (bank worked twice; 1366 trip with the same slip twice → teaching; 390 miss layout; the map). game-mistakes.js adapter: clean.
- /all/ button. Picture order GAME-MEAS-1 emailed 2026-12-20 (`docs/art-orders/GAME-MEAS-1.md`).

## Decided (and why)
- Its own story and place: the bunk's one-day trip (Market Street already has Erev Shabbos and the clock tower). The library's six unused painted places carry it until GAME-MEAS-1 arrives.
- The day moves with the work (light from morning to dusk), never a timer. The miss cost: the trail marker goes back one flag and the job comes again as a new one.
- The watch: drag the long hand (the short hand follows like a real watch), or the short hand alone; −1 / +1 for the last minute. No digital readout while setting (it would give the answer away).
- Type the number for read, how long and units; tap < = > for compare. From a lesson, the lesson's stops in a row, 6 jobs each (18 for time3 and unit5, 12 for unit3).

## Next (in order)
1. Take the fresh review's changes (`docs/v2-all/reviews/cable-car-rev1.json`), weakest first.
2. When GAME-MEAS-1 arrives (Drive "Tashbar Art Inbox"): add to art/ with catalog rows; put in Rebbe Adler beside the card (pose by right/miss/think), the bunk walking along the trail at the bottom of each place (the progress), the cable car gliding on the peak and dusk, the opening scenes and the payoff cheer, the painted watch face and hands (replace the code-drawn marks and hands), the jugs/rope/apples for units.
3. Fresh review again; when every score is 4+, open the pull request to main (v2/ and art/ only) and post RULES KEPT FOR 2.0.

## Open problems
- Graphics and story wait for art (no people yet). FN and the map's farm share g1-harvest-market-bg with The Fruit Cart (focus-cart) until the kit.

## How to check
- `node v2/tests/cable-car.js` · `node -e "require('./v2/tests/half.js')().then(r=>console.log(r.fails))"` · `node docs/v2-all/program/game-mistakes.js cable-car -v`
- Look: `V2_OUT=/tmp/x node v2/build.js`, serve it, open /games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,T2,T3&from=lesson at 1366x768 and 390x844.
