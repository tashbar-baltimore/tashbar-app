# HANDOFF: G-META My Kingdom (claude/work-game-G-META-1)
Owner: https://claude.ai/code/session_015qUdthhPzvE42bTnPu9xcT
- Done: design `docs/games/designs/G-META.md`; server `src/GameKingdom.js` (gcKingdom); page `src/GameKingdomUI.html` (TLKINGDOM.open; Photos.js + Speed.js); tests `tests/lib/kingdom.js` (server + page, registered in tests/run.js). Core door: its own PR #1263 (branch claude/work-game-G-META-core).
- Next: slow-CPU run, 3 made-up boys, fresh reviewer, docs (CORE-API: how a game joins its region; STUDENT-FEATURES row), PR.
- Run the checks: `node -e "console.log(require('./tests/lib/kingdom.js').server())"`; the page check runs inside `node tests/run.js` (kid page).
- Problems: none.
