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

## 2026-12-23 16:16-17:00 UTC (session_016N866t27T3rBjDj1o4vZQj took the seat over, quiet since 12-22 19:28; work branch `claude/eloquent-galileo-uz12ym`)
- Playtest as a boy (reads 2.5 s once the gates are readable, holds an arrow onto the right gate, Space; one miss): headless Chromium draws this 3D slope at only 5 fps at 1366 (the world clock is capped at 0.05 s a frame, so the game runs ~4x slow there), so pace is measured in the world's own seconds (`W.clock()`): **6.9 gates a minute at 1366** (time share: gates waiting for him 56%, course stretch 17%, gates not yet readable 11%, miss card 4%); 390 (runs near full speed) 5-6 a minute. Pace is fine for a boy who reads; no pace change made. 0 page errors.
- Fixed loop rev1 SHOULD 1 (random start): with `randStart` (only Snowline passes it; Cedar Peak unchanged: with it on, Cedar Peak's test run never ended) his line comes up 62% of the way to a random gate when the gates rise, so the middle answer is no longer free and every answer is steered; at 0.62 he stays in the phone shot (on the gate itself he was half off the left edge at 390).
- `ws-bank.js` remade by the test (it was not current with the Word Study units; one line).
- Checks: `snowline.js` 40 ok 0 fails; `cedar-peak.js` 9 ok 0 fails; looked at 390 (starts on gates 1, 2, 3; he steers across; boards readable).
- Next: a fresh look by another session; the send-back card's way off (rev1 note) not yet checked; a real Chromebook FPS.

## 2026-12-25 FIX-SNOWLINE-STEER (session_01T4M7XogVSThs6dthWizYv6, lock `claude/claim-fix-snowline-steer`)
- The flake "gate 1: steered to gate 2 but crossed another" was the game, not the test. Held, his target (`st.tx`) runs up to 2.5 ahead of his skis; the gate that grew was the one nearest his skis (`st.x`). He let go on the middle gate and slid on through the next one (probe at 1366, speed 40: 2 of 8 steered middle gates went to gate 3).
- Fix (`world.js`): while the gates wait, the gate that grows (and `W.lineLane()`) is the one his skis are heading to (`st.tx`); when he lets go, his target settles on that gate's board, never on the line between two gates. Tapping still moves him gate by gate.
- Proof: the same probe after the fix, 14 of 14 gates crossed where he steered (8 middle-gate tries from both sides, 6 outer). Full `v2/tests/snowline.js` runs: see the board line.

## 2026-12-25 K1-SNOW: the pre-reader slope (session_01GJ5WbBinfdatYX1gBAU2uy, lock `claude/claim-k1-snow`, work branch `claude/sleepy-faraday-ohtytz`)
Meir 2026-12-25 (K1-GAME-OVERHAUL.md): "a child learning ABC cannot be assumed to read any instructions. First grade may be functioning at kindergarten level." Audit: `docs/v2-all/k1-audition/SNOWLINE.md` (keep the game, add the pre-reader layer). G-SNOW was quiet since 12-23 17:00 (two-hour rule). Only `game.js` (section "K1-SNOW" + small hooks) and `snow.css`; `world.js` (shared with Cedar Peak) untouched.
- **When:** on the Level 1 mountain (the 20+ G1 Word Study rungs that open Snowline), or any mountain with `?pre=1`; `?pre=0` turns it off. Level 2+ (and every existing test) unchanged.
- **Opening:** a lesson's game frame he has not touched yet shows a big gold Start (ear icon, a hand on it) and says nothing; after his tap ONE line (17 words), said to its end, then the first gate. Audit finding "cut at 5 s, starts before a tap" fixed.
- **Watch me** (his first run on this device, and after two misses in a row or the same mistake twice): a new read gate; the hand on the right board; the skier steers there and skis through by itself; "I heard jam. I skied through jam!". Input is locked while it shows (no Go!, keys or taps). Not scored, not sent.
- **Together:** a new read gate, the hand on the right board, "Hold the arrow toward the hand. Let go, and you ski through it." (phone: "Tap the gate with the hand."). Wrong: "That gate says hat. Find sat." and the same word again (twice wrong: Watch me on it, then a new Together gate). Right: "Yes! sat. Now you do it." Not scored, not sent.
- **One step:** once he steers while the gates wait (arrow held, side held, or a board tapped) and lets go, his line stays on one gate 0.7 s and he skis through it. Go!/Space still work. Idle never moves him.
- **Spoken how to play:** the 12 s nudge says the word and "Hold an arrow to steer to a gate. Let go, and you ski through it." with big arrow keys (phone: a hand) on screen.
- **No "blank":** a gap is said as a hum ("mmm"); rhyme and fit gates also say their three gate words (the skill there is the sound or the meaning); read/find/sort gates never say a gate word (reading them is the skill).
- **Checks:** `node v2/tests/snowline-pre.js` (stand-in voice that logs every line, start, end, cut; real keys 1366, real taps 390, muted, `?pre=0`, every Level 1 prompt). `SNOWPRE_ONLY=prompts,1366,390,mute` picks parts. `node v2/tests/snowline.js` (Level 2 run) for the unchanged grade-level game.
- **Not done / limits:** nobody listened by ear; no Chromebook; the Watch me "seen" mark is per device (as all Snowline progress is), so a second boy on the same Chromebook may skip it; Level 2+ boys at K reading level need `?pre=1` (no teacher switch yet, HOS QUESTION if wanted); the Start word and Go! keep their words (button kit).
- **Next:** a fresh reviewer (REV-K1-SNOW), not this session.

### K1-SNOW fix for REV-K1-SNOW (NOT PASSED on 6da51d41f: MUST-1, SHOULD-1), same builder, 2026-12-26
- **MUST-1 (a shown or helped gate came back as his own scored gate):** the reviewer's `SNOW-PREITEM.patch` taken as given: a gate used for Watch me or Together is swapped out of his run (another gate of the level he has not been shown) and out of R.again; the miss path's "new gate" never picks a coached one.
- **SHOULD-1 (rhyme and meaning gates):** on a rhyme or fit gate (its 3 words are said in the prompt), the word on the board his line reaches is said once he has steered (`preWordAt`, 250 ms on a board). Never on a read or spell gate (that would say the answer).
- **Test:** `snowline-pre.js` adds: no own gate is a coached one; no coached gate waits in his run; his first own gate set to a fit/rhyme gate and the word of the board he reaches is said (1366 keys, 390 taps).
