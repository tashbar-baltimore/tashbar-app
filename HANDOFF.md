# HANDOFF: G-E1G The Sky Bridges grows (claim: claude/claim-game-G-E1G)
Session: https://claude.ai/code/session_01HB2X6eRTWn11EmDHkbX7Vn

## Done
- Design: docs/games/designs/G-E1G.md
- Core hooks PR #1253 (branch claude/work-game-G-E1G-2): mapTop / hud / endLines. This branch is built on it.

## Next
- src/GameSkyUI.html: chapter twists (river c2, fog c3, wind c4, pace c5, all c6), boy + guide placeholders via one loader (charArt), trail map SVG (mapTop), chapter moment, goal pill (hud), end lines + "Next time".
- tests/lib/games.js: twist checks; playtest pictures; reviewer; PR "Games G-E1G: ...".

## How to run the games checks only
node /path/to/games-run.js <repo>  (a scratch runner: pulls FAKE + openPage from tests/run.js, runs tests/lib/games.js server() and page()).

## Problems
- none yet
