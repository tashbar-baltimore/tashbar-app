ROW: G-E8 · WORK BRANCH: claude/work-game-G-E8-1 · GATE REACHED: 1 (review 1 failed on wrong-choice rules and extra modes; fixed; re-review pending)
DONE: design page docs/games/designs/G-E8.md; server src/GameDuel.js (arGameLevels, arGameOpen, gdCanJoin_), duel() hooks in GameSky.js and GameTower.js, Arena.js arOpen_ split and guest check, test tests/lib/gameduel.js (passes; registered in tests/run.js).
NEXT: second fresh reviewer on the fixed page; then the Arena page src/ShCity.html: a Games tile on the subject screen (only when arGameLevels has a game), a level pick per game, open with arGameOpen (classic or Lightning; Makshan off), rematch on the same level; then play it as two made-up boys at 1366x768 and 390 px.
DECIDED: no new world or art (the live Arena page); server builds every question from the game's own items and answer(); games join with a duel(lv, d) hook; no money and no mastery from duels (Arena points only, as today); one level per duel, only one both boys reached.
OPEN: none.
RUN: node tests/lib/gameduel.js
