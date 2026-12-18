# HANDOFF: row C-FLOW (the handoff: every lesson's second half is its game)

Owner: https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm. Branch claude/work-flow-C-FLOW-1. Spec: docs/games/PROMPTS.md Part 1, item 3; docs/games/CORE-PLAN.md section 5, step 1.

## Done (step 1, first pull request)
- Server `gcFromLesson(token, sid, game, skill)` (src/GameCore.js): a boy with no playable level for the lesson's rung gets it opened (earlier levels placed, never mastered, never paid; he counts as placed). K-1 refused; only his own levels.
- Core (src/GameCoreUI.html): from a lesson with no playable rung level, the game calls gcFromLesson and opens the rung (no story, trail or placement); `TLGAME.half(id)` names the game that is a lesson's second half ('' for K-1, quiet lessons, no kit, a game already open); lessonDoor adds no quiet "Practice game" button after the game played as the second half (A.res.half).
- Lesson player (src/OneBite.html): `halfSetup` drops the YOU DO Try its (every Try it after the we do) when a game is the second half, keeping their help cards as learn screens; after Show me with 2+ of 3 right the game opens by itself on that rung, and closing it lands on the lesson's Done screen; the re-teach (retry) plays every Try it, then the game.
- Fix found as a boy: OneBite's rule `body.ob-on > :not(.wrap)... {display:none}` hid the game overlay (#tlg) during a lesson, so the game opened invisibly. Added `:not(#tlg)`; games server test fails if that rule hides #tlg again.
- Seen as a boy (scratchpad/flow/handoff-look.js, pictures look4): MATH.OPS.L03.03 at 1366x768 and 390x844, Show me → The Sky Bridges opens on A1 → closing it shows the lesson's Done screen.
- Tests: tests/lib/games.js server 2a (gcFromLesson) and page (TLGAME.half, halfSetup trimming, retry, K-1, no door after the second half).

## NEXT (exact)
1. (done) lesson tests for MATH.OPS L02-L04 still play to mastered.
2. (done) Open the pull request "Games C-FLOW: the lesson's second half is its game (step 1)".
3. (done, #1469 merged 2026-12-14) Step 1 is live.
4. Step 2a (branch claude/work-flow-C-FLOW-2): today's game line opens the LESSON first (its first half); the lesson opens the game after SHOW ME and marks localStorage tl-half-<lesson id> = today; after that the line opens the game. The line already counts when a FULL round is done (GameCore day.f, DailyPlan tdlGameRounds_). Test: tests/lib/shell-work.js 2b.
5. Step 2b next: "Next time" line on the game's end card for a lesson round; 3 rounds on one rung in a day goes on the teacher's gap map; tools/game-day.js (a full lesson + game day as a made-up boy); a handoff test per live rung (C2).

## Decided and why
- 2 of 3 right in Show me is enough to go on to the game (spec: fewer than 2 plays the re-teach first).
- YOU DO = every Try it after the we do (the first Try it after the last learn card); the BIG MOMENT among them is skipped too when a game takes over (OPEN: a per-game flag if a game is not the real tool).

## Open
- MATH.OPS.L03.03 has no `flow` (old order), so halfSetup leaves its Try its; only lessons with flow:'explicit' lose their YOU DO to the game.
- A lesson with 2 of 3 right shows the lesson's own "retry" Done screen after the game; mastery comes from the game's masters.

## Checks
- `node -e "require('./tests/lib/games.js').server()"`; page: scratchpad/flow/games-page.js (runs tests/lib/games.js page on the kid page).
