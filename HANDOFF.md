# HANDOFF: G-GAPMAP (the teacher's gap map), claimed 2026-12-03 by https://claude.ai/code/session_01L63dibSnxZk2GaHkQW2cSE

Row (docs/games/BOARD.md): the teacher's gap map (staff portal): each boy's levels in every game (mastered, working, stuck),
the class's three most-missed items, answers and minutes this week. No money on staff screens. Needs: G-CORE (live).

Where I am:
- [x] Claimed (claude/claim-game-G-GAPMAP), work branch claude/work-game-G-GAPMAP-1
- [x] Design page docs/games/designs/G-GAPMAP.md
- [x] Server call src/GameGapMap.js gcGapMap(token, classId) + page src/PortalGapMap.html (Teachers › Track progress › Games gap map) + tests tests/lib/gapmap.js (server() and page(browser), registered in tests/run.js)
- [x] Looked at it as a teacher at 1366x768 and 390x844 (screenshots kept out of the repo)
- [ ] Coordinator opens the PR

How to run its checks: node -e "console.log(require('./tests/lib/gapmap.js').server())"; the page check needs playwright: require('./tests/lib/gapmap.js').page(browser).
