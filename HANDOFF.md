# HANDOFF: row C-FLOW (the handoff: every lesson's second half is its game)

Owner: https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm. Branch claude/work-flow-C-FLOW-1. Spec: docs/games/PROMPTS.md Part 1, item 3; docs/games/CORE-PLAN.md section 5, step 1.

## Done (step 1, first pull request)
- Server `gcFromLesson(token, sid, game, skill)` (src/GameCore.js): a boy with no playable level for the lesson's rung gets it opened (earlier levels placed, never mastered, never paid; he counts as placed). K-1 refused; only his own levels.
- Core (src/GameCoreUI.html): from a lesson with no playable rung level, the game calls gcFromLesson and opens the rung (no story, trail or placement); `TLGAME.half(id)` names the game that is a lesson's second half ('' for K-1, quiet lessons, no kit, a game already open); lessonDoor adds no quiet "Practice game" button after the game played as the second half (A.res.half).
- Lesson player (src/OneBite.html): `halfSetup` drops the YOU DO Try its (every Try it after the we do) when a game is the second half, keeping their help cards as learn screens; after Show me with 2+ of 3 right the game opens by itself on that rung, and closing it lands on the lesson's Done screen; the re-teach (retry) plays every Try it, then the game.
- Tests: tests/lib/games.js server 2a (gcFromLesson) and page (TLGAME.half, halfSetup trimming, retry, K-1, no door after the second half).

## NEXT (exact)
1. Check the lesson tests for covered lessons (MATH.OPS L02-L04) still play to mastered with the game opening after Show me (scratch runner: scratchpad/flow/onebite-ops.js).
2. Open the pull request "Games C-FLOW: the lesson's second half is its game (step 1)".
3. Step 2: today's list line counts when the round is done (DailyPlan), "Next time" line, 3 rounds then the gap map; tools/game-day.js (a full lesson + game day as a made-up boy); handoff test per live rung (C2).

## Decided and why
- 2 of 3 right in Show me is enough to go on to the game (spec: fewer than 2 plays the re-teach first).
- YOU DO = every Try it after the we do (the first Try it after the last learn card); the BIG MOMENT among them is skipped too when a game takes over (OPEN: a per-game flag if a game is not the real tool).

## Open
- A lesson with 2 of 3 right shows the lesson's own "retry" Done screen after the game; mastery comes from the game's masters.

## Checks
- `node -e "require('./tests/lib/games.js').server()"`; page: scratchpad/flow/games-page.js (runs tests/lib/games.js page on the kid page).
