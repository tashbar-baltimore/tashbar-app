ROW: G-E8 · WORK BRANCH: claude/work-game-G-E8-1 · GATE REACHED: 1 passed (review 2, 2026-12-08); gate 2 in progress
DONE: design page docs/games/designs/G-E8.md; server src/GameDuel.js (arGameLevels, arGameOpen, gdCanJoin_), duel() hooks in GameSky.js and GameTower.js, Arena.js arOpen_ split and guest check, test tests/lib/gameduel.js (passes; registered in tests/run.js). Arena page src/ShCity.html: Games tile, level pick (gameH), gameGo via arGameOpen, rematch on the same level; tests/lib/shell-city.js checks it (passes locally).
NEXT: gate 2: play a real Game Duel as two made-up boys (two pages on the real server code, scratch harness like tests/lib/gameduel.js + the kid page), pictures at 1366x768 and 390 px of: subject screen with the Games tile, the level pick, the code screen, the duel, the end; then a fresh reviewer scores it.
DECIDED: no new world or art (the live Arena page); server builds every question from the game's own items and answer(); games join with a duel(lv, d) hook; no money and no mastery from duels (Arena points only, as today); one level per duel, only one both boys reached.
OPEN: none.
RUN: node tests/lib/gameduel.js
