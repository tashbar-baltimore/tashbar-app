# GDIR (game director) HANDOFF

Seat GDIR (PROMPT-V6 seat 2): score every 2.0 game on `GREAT-GAMES.md` as a boy at 1366 and 390; write `reviews/<game>-great.md`; one change per score below 4; re-score after each upgrade; never builds.

## Done
- 2026-12-17 03:30 UTC, session_01Ub8m74qUPywNKryfbtyu8w: The Builders' Yard scored (`builders-yard-great.md`): 2 2 3 2 3 4 3 4 2 4. Scoreboard row in GREAT-GAMES.md.

## EXACT NEXT STEP
Score The Sky Bridges (2G2 is building its rule-15 upgrade now: score the version on the branch and say which commit), then Switch Yard, Case Files, Snowline, then the rest (`v2/app/games/`: midbar-dash, quiz-show, the K/G1 pages).

## How to run the checks
- `V2_OUT=<scratch>/dist node v2/build.js` (13 s), then a Playwright page that serves `dist` under http://v2.test/ (copy of the `route` in `v2/tests/yard.js`), chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`, scale 1, 1366x768 and 390x844.
- Catch `speechSynthesis.speak` to see what is said; count AudioContext and HTMLMediaElement.play for sound and music.
- Frame rates under software graphics (4-24 a second) mean nothing; write "measure on a Chromebook" instead of scoring movement on them.

## Decided
- A score is what the boy sees and hears on the branch today, not what the card plans. Code read (plan, finale) is said as such.
- The one change is the one that lifts that score most, in an order the builder can follow; art that is ordered counts as "waits on", not as done.
