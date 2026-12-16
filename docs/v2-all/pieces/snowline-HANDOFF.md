# HANDOFF: Snowline 2.0 (job "snowline", 2.0 prompt item 1)

Owner: https://claude.ai/code/session_01JPKZXHA4JbUQbAHYejfM1E · claim `claude/claim-v2-snowline` · work branch `claude/v2-snowline` (merged into `claude/v2-all` after every step). Card: `docs/v2-all/pieces/snowline.md`.

## Done (2026-12-15)
- Rebuilt in 2.0 (not a copy): `v2/app/games/snowline/`. Kept from 1.0 only the ladder, the idea, the reviewed answer keys (`bank.js` = 1.0 GS_RAW unchanged, 68 levels, 1,475 items), the line-edited help words (`help.js`) and the art (skier x3, Reb Nosson, the sled: brought into `art/` with their reviewed catalog rows).
- `world.js`: three.js 3D valley streaming past (chunks with banks, groomed lines running downhill), the shared painted models as instances (game-pine-snow-2, game-rock-2, game-lantern-2, far game-peak-snow-2 in haze), sky shader, sun, stars at night, falling snow, ski spray, gold sparkle, his two-groove tracks, the painted skier (back / left / right by his carve) with a soft shadow, gates = two striped poles + a painted board with the word, planted blue (or gold) flag poles. 12 moods (one per slope). A slow machine lowers its pixels by time.
- `game.js`: opening (Reb Nosson, sled, two spoken lines), the mountain map (12 slopes on a zig-zag trail, Pinewood Hollow's windows light as levels are marked, gear list), a run of 20 gates (16 of the level + 4 review, weakest first), the voice leads, gates rise and he may choose once they are near (tap the gate's lane, arrow keys, 1-3), THE JUDGE (`SNOWBANK.judge`) decides, right = pole + spray + sparkle + 10c PREVIEW from the stage, miss = gold right gate, WHY card (sounds under the letters + the lesson's "Remember" step), the gate comes back 3 and 8 later (pays no twice). Tuck after 5 clean (4 with wax). Race run per slope (10 gates, faster, 9 to win) gives gear he keeps: lanterns, racing wax, gold poles, patrol horn, the season's cup. Progress in localStorage `snowline2`.
- `v2/tests/snowline.js`: the bank (order, keys, help) + the page at 1366x768 (20 gates, 2 misses) and 390x844 (4 gates).
- 2.0's own copies of `GLTFLoader.js` and `BufferGeometryUtils.js` in `v2/app/lib/` (two example paths in a comment renamed so `v2/build.js` does not read them as art).

## Taken over 2026-12-16 by session_011aBuQsUyEB9yyCFTy1sAVr (from session_01BjE2DcKEqmJeEh7ZBP5Ytm, quiet 5 hours)
- DONE: steady speed (review 1, point 4): while the gates are up he cruises at 7 m/s and brakes only in the last 4.5 m if he has not chosen (before: braking from 16 m, almost a stop at every gate); a phone may choose from 30 m (was 24). Choosing speeds him back up as before.
- DONE: gate words bigger on a phone: on a tall screen the camera zooms in on far gates (54 degrees at 20 m) and eases out to 76 at the stop (10 m). Far words went from about 16 px to about 22 px, and all three boards now show whole when he waits (before, the outer two were cut off). Desktop unchanged. `v2/tests/snowline.js` passes.
- DONE: the lesson handoff. `?skill=<code>&from=lesson`: the end card's gold button is "Back to the lesson" (posts 'half-done'); plain "Ski on" / "Ski it again" stays in the game. `games/half.js` no longer marks Snowline `back: false`, so g2-words ws1-15 open it. `node v2/tests/half.js` plays g2-words/ws1 → WS1 → 20 gates → back to the lesson's 3 stars.

## NEXT (exact next step first)
1. Review 1 is in and its fixes 1-8 are done (`docs/v2-all/reviews/snowline.md`); gate words on a phone DONE. Snow mounds DONE (2026-12-16): after a right gate (not in the first 2 gates; 35% of gates, 70% on slope c7), a mound sits 22 m behind the chosen gate in its lane; tap left or right half of the screen (or the arrow keys) to steer a lane over; a bump costs speed and a small tumble, never money; the next gates rise only once the mound is behind him; with no mound he glides back to the middle; a phone camera follows him closer between gates. Test: `v2/tests/snowline.js` (one bump, one steer-around at 390). Slope challenges DONE: `CHALLENGE` in game.js, one per slope c1-c12 (said at the start, a banner when done, named on the end card, saved in P.chal; no money). Review 2 asked in LANES (SNOW-2). G6 run 1 (2026-12-16, script in the session scratchpad, not kept): 5 minutes of random taps and keys at CPU 4x slower, 934 taps, 0 page errors, but it FOUND A FREEZE: How to do it opened over the miss card, the card moved on by itself and hid it, the slope stayed paused with no button. FIXED (next() un-pauses) and tested in `v2/tests/snowline.js`. G6 DONE on the fixed build: run 2, 5 minutes at CPU 4x slower, 881 taps, 0 page errors, gates kept coming (the two long stops were How to do it open, waiting for its Got it button: not a freeze); run 3, 579 taps, 0 stops, 0 errors; 10 clean runs (levels WS1-WS9) 10 of 10 to the end card, 0 errors. SNOW-2 came back Needs work (REV4, `docs/v2-gallery/reviews/snowline-rev2.json`: look 3, excitement 3, fun 3, feel 4; 0 wrong in 707). Fix list and state:
   - (3) miss card DONE: his gate crossed out beside the right one, the word's sounds with the vowel marked, the real rule as Remember (sort: "i in the middle of a short word says /i/, as in sit"), no repeated line; the card sits up top so the skier stays in view (1366 and 390). 'best in a row' now counts like the chip (a gate that comes back is not counted). Word slips: WS1 'if', WS4 'cap', WS14 'we' sentences blocked in mk-ws.js; WS1 and WS3 examples rewritten (EX in mk-ws.js).
   - (1) a run that builds DONE: every 3rd clean gate in a row earns a jump ramp behind the gate (ride it: Big air!); the last 5 gates are the final stretch, a race against the supply sled on a bar under the HUD (52 s for 5 clean gates, frozen while How to do it is open; no money); slope challenges now ask for work (6 in a row, beat the sled, 2 or 4 jumps, 17-18 poles...).
   - NEXT (2) the look: painted 3D pines and rocks (order art: search `art/CATALOG.md` for snow, pine, rock first), skier frames that match, bigger far gate words at 1366.
2. G6: 5-minute random tapping, CPU slowed 4x, 10 runs clean.
3. A second fresh reviewer on the fixed version; fix to all 5s (G8).
4. Picture order SNOW2-PICS-1 RECEIVED and in (2026-12-15): the sky panorama (day/dusk/night) replaces the low-poly far peaks on every slope; the valley picture sits behind the mountain map and the end card. Recorded sounds: 1.0 order 1 (`docs/games/orders/G-E2-sounds.md` on `claude/work-game-G-E2-1`); clips let a boy with no device voice play the ~1,200 heard items.
5. Placement: start a boy at his own rung (src/Placement.js) instead of A1 when 2.0 is wired to the school server; the judge then moves to the server (src/GameCore.js style) so money is real.
6. The handoff: `/games/snowline/?lv=<level id>` or `?skill=<rung id>` opens that level's run directly (built 2026-12-15); the 2.0 lesson player must link to it when a phonics lesson is done.

## Decided (and why)
- Gates are tapped in their lane (the whole column), not tiles under the world: 1.0's reviewers found the words twice (plates and tiles); the skill IS the move.
- He may choose only once the boards are near enough to read (onNear at 36 m); if he waits, he glides slowly toward them (never stops, never a timer).
- No tiles hold the key: the page gets items without keys; only `SNOWBANK.judge` knows (2.0 checks every answer itself).
- Pass a level = 17 of 20 first-try; stars 3 at 19+, 2 at 17+.

## Open problems
- The browser voice says made-up words and single sounds imperfectly until the recorded sounds come.
- No 2.0 phonics lessons exist: every rung's part one is missing.

## How to run the checks
- `node v2/tests/snowline.js` (bank always; the page when Playwright is there).
- `V2_OUT=/tmp/x node v2/build.js; cd /tmp/x; python3 -m http.server 8765` then open http://localhost:8765/games/snowline/ (debug: `window.__snow`).
