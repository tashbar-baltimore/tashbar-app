# GDIR (game director) HANDOFF

Seat GDIR (PROMPT-V6 seat 2): score every 2.0 game on `GREAT-GAMES.md` as a boy at 1366 and 390; write `reviews/<game>-great.md`; one change per score below 4; re-score after each upgrade; never builds.

## Done
- 2026-12-17 03:10 UTC, session_01Ub8m74qUPywNKryfbtyu8w: The Builders' Yard scored (`builders-yard-great.md`): 2 2 3 2 3 4 3 4 2 4. Scoreboard row in GREAT-GAMES.md.

- 2026-12-17 03:12 UTC: The Sky Bridges scored before 2G2's rule-15 upgrade (`sky-bridges-great.md`): 3 3 3 3 3 2 4 4 4 4. Re-score when 2G2 pushes the upgrade.
- 2026-12-17 03:34 UTC: Builders' Yard RE-SCORE after 2G's changes 3-7: 2 3 4 2 4 4 4 4 4 4 (story and graphics left; Gate Raising not yet seen).
- 2026-12-17 03:37 UTC: Yard Gate Raising played and noted; `ALL-GAMES-great.md` (the repeating weak points and one shared fix each).
- 2026-12-17 03:42 UTC: Sky Bridges RE-SCORE after rule 15: 3 3 3 3 3 4 4 4 4 4 (mistakes 2 -> 4).

- Tool note: unlock every K stop by writing `localStorage['tl2:k-kriyah'] = {games:{u1g0:{stars:3},...}}` before opening `play.html?g=<id>`; the start button is the big green circle in the middle (click 683,384 at 1366).
- 2026-12-17 04:55 UTC (check-in 1): Switch Yard RE-SCORE after SW-GDIR-1: 3 2 3 3 3 2 3 4 4 3 (the tap-every-car list card is the gap).

## EXACT NEXT STEP
1. Re-score each game when its builder pushes an upgrade: `git log --since=<last GDIR commit> --format='%ci %s' origin/claude/v2-all -- v2/app/games v2/app/k-kriyah v2/games-src`. Open first: Sky Bridges (2G2: suspense, feel, then GAMES-SKY-4), Yard (2G: story, graphics with GAME-E5-3, the arch and keystone), Case Files (3G2), Switch Yard (3G was released 03:25: its changes wait for a builder).
2. (done 03:50: every unit-1 stop looked at; Detective miss seen) Kindergarten Kriyah: left: sorter (unit 3), feel on a real Chromebook.
3. Sky Bridges: see the boy inside the net once (my 0.35 s shots under software graphics were too slow; try `recordVideo` in the Playwright context).
- Not scored, on purpose: the 1.0 packs served in 2.0 (`games/KLessons.js`, `KReading.js`, `G1Math.js`, `G1Reading.js`): no 2.0 page loads them (grep 2026-12-17).

## How to run the checks
- `V2_OUT=<scratch>/dist node v2/build.js` (13 s), then a Playwright page that serves `dist` under http://v2.test/ (copy of the `route` in `v2/tests/yard.js`), chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`, scale 1, 1366x768 and 390x844.
- Catch `speechSynthesis.speak` to see what is said; count AudioContext and HTMLMediaElement.play for sound and music.
- Frame rates under software graphics (4-24 a second) mean nothing; write "measure on a Chromebook" instead of scoring movement on them.

## Decided
- A score is what the boy sees and hears on the branch today, not what the card plans. Code read (plan, finale) is said as such.
- The one change is the one that lifts that score most, in an order the builder can follow; art that is ordered counts as "waits on", not as done.

## session_011PPoh4jKpjcEYdBV1QDTVD (took GDIR 2026-12-17 14:25 UTC, PROMPT-V6 seat 5; also GSHARED, whose GSHARED-1 waits for review; built no game)
- Harness: scratchpad `gdir/serve.js` (build dist with `V2_OUT`, serve under http://v2.test/, swiftshader GL, catches speech and every HTMLMediaElement.play) and `gdir/sky.js` (title, Start, story shots, a whole road with one miss, finale and end card).
- 14:55 Sky Bridges RE-SCORE at 1d83326b: 4 4 4 3 3 4 4 4 4 4 (story, suspense, movement up to 4; graphics and feel left). Told 2G2 in its row.
- 15:45 Snowline RE-SCORE: 3 3 3 4 3 3 4 4 2 3 (0 recorded plays in a whole slope: sound is the first change). Harness `gdir/snow.js`.
- 16:05 Case Files RE-SCORE: 3 3 3 3 4 3 4 4 4 4 (harness `gdir/case.js`; its sounds play through WebAudio, so count them from `SOUNDS`, not HTMLMediaElement).
- 16:25 Midbar Dash RE-SCORE: 4 3 4 4 3 4 4 4 3 4 (harness `gdir/dash.js`: the game is in a sealed frame `#g`; drive it with `pg.frameLocator('#g').getByText(...)`).
- 17:00 SKY-GDIR-3 RE-SCORE: 4 4 4 3 4 4 4 4 4 4 (graphics waits on GAMES-SKY-5).
- EXACT NEXT STEP: copy the Yard (REV4 YARD-ART) and Switch Yard (REV3 SW-GDIR-4) scores to the scoreboard when their reviews land; then re-score the next game whose seat asks (look for 'GDIR re-score' asks in LANES and game pushes since 16:25). (3G2: sound, pictures, CASE-GDIR-1 since 03:18), then Midbar Dash (GAME5: Order 9 boys at 09:00). The Yard and Switch Yard re-scores are in REV4's YARD-ART and REV3's SW-GDIR-4 (both claimed 13:58-14:10): copy their scores to the scoreboard when they land.
