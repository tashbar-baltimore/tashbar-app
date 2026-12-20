# M4 HANDOFF: The Sky Bridges to GREAT-GAMES (every level, every score 4+)
Seat M4, session_01Ub8m74rdbD4AdrvAk2kRrp, lock `claude/claim-math-M4`, taken 2026-12-20 02:27 UTC.

## Done
- seat taken (STATUS.md section F).

## Next step
- Read GREAT-GAMES, the Sky Bridges card and reviews; list every level with its last scores; find the storm and fuse rules.

## 2026-12-20 02:50 UTC: the storm and fuse rule (GREAT-GAMES 2, ALL-GAMES-great "Timers on a learning boy")
- Found: the fuse already ran only on roads he passed, but the storm still crept in by the clock on every road and could blow a crystal away ("Build faster!"), and crystals needed an answer within 6 s.
- Done (`game.js`): `R.practice = passed(level)` at the start of a road. On a first road the storm moves only with his answers (stormTick does nothing), the banners say "Keep building!" and "Build it right to catch it", and a right first try catches the crystal at any speed. Roads he has passed keep the creeping storm, the fuse and fast crystals. Zoom and tricks unchanged (a reward, never a cost).
- Test: `v2/tests/sky-bridges.js` now fails if the storm creeps on a first road. Run: `node docs/v2-all/program/run-test.js $PWD/v2/tests/sky-bridges.js` → FAILS 0, OKS 14 (68 levels, 2440 facts). `node docs/v2-all/program/game-mistakes.js`: sky-bridges clean.

## Next step
- Pictures: list every code-drawn thing in play in `world.js` (ALL-GAMES-great names trees and rocks); order what is missing (`docs/art-orders/`), place what is in `art/`.
- Then a fresh GREAT-GAMES review across the chapters added after SKY-GDIR-5 (c7 extra, c9 extra, c10, c11), every score 4+.
