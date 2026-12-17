# GDIR (game director) HANDOFF

Seat GDIR (PROMPT-V6 seat 2): score every 2.0 game on `GREAT-GAMES.md` as a boy at 1366 and 390; write `reviews/<game>-great.md`; one change per score below 4; re-score after each upgrade; never builds.

## Done
- 2026-12-17 03:10 UTC, session_01Ub8m74qUPywNKryfbtyu8w: The Builders' Yard scored (`builders-yard-great.md`): 2 2 3 2 3 4 3 4 2 4. Scoreboard row in GREAT-GAMES.md.

- 2026-12-17 03:12 UTC: The Sky Bridges scored before 2G2's rule-15 upgrade (`sky-bridges-great.md`): 3 3 3 3 3 2 4 4 4 4. Re-score when 2G2 pushes the upgrade.
- 2026-12-17 03:34 UTC: Builders' Yard RE-SCORE after 2G's changes 3-7: 2 3 4 2 4 4 4 4 4 4 (story and graphics left; Gate Raising not yet seen).
- 2026-12-17 03:37 UTC: Yard Gate Raising played and noted; `ALL-GAMES-great.md` (the repeating weak points and one shared fix each).
- 2026-12-17 03:42 UTC: Sky Bridges RE-SCORE after rule 15: 3 3 3 3 3 4 4 4 4 4 (mistakes 2 -> 4).

- Tool note: unlock every K stop by writing `localStorage['tl2:k-kriyah'] = {games:{u1g0:{stars:3},...}}` before opening `play.html?g=<id>`; the start button is the big green circle in the middle (click 683,384 at 1366).

## EXACT NEXT STEP
Score The Switch Yard, Case Files, Snowline, then the rest (`v2/app/games/`: midbar-dash, quiz-show, the K/G1 pages).
2. (done 03:37: `ALL-GAMES-great.md`) Write the across-the-games note (every game: no music but Sky Bridges; every miss is a card to read; every opening is a card): one shared fix in the stage is cheaper than 6 (a shared music player in `v2/app/stage/`, a shared miss toast of one line), for BLEND or the game seats.
3. Re-score each game after its builder pushes an upgrade (watch `git log -- v2/app/games/<game>`).

## How to run the checks
- `V2_OUT=<scratch>/dist node v2/build.js` (13 s), then a Playwright page that serves `dist` under http://v2.test/ (copy of the `route` in `v2/tests/yard.js`), chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`, scale 1, 1366x768 and 390x844.
- Catch `speechSynthesis.speak` to see what is said; count AudioContext and HTMLMediaElement.play for sound and music.
- Frame rates under software graphics (4-24 a second) mean nothing; write "measure on a Chromebook" instead of scoring movement on them.

## Decided
- A score is what the boy sees and hears on the branch today, not what the card plans. Code read (plan, finale) is said as such.
- The one change is the one that lifts that score most, in an order the builder can follow; art that is ordered counts as "waits on", not as done.
