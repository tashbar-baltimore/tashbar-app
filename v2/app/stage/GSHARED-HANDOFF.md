# GSHARED HANDOFF (shared game parts, PROMPT-V6 section 2.3)

## Who
session_011PPoh4jKpjcEYdBV1QDTVD took the open seat 2026-12-17 13:52 UTC (REV3-5 and 2L were taken by other fresh sessions minutes before). Rules read at d77c8c69e.

## Done (2026-12-17)
- `v2/app/stage/game-kit.js` + `game-kit.css` (`window.GKIT`): the 3-picture opening that plays itself with a voice line and Skip; the one-short-line miss (the Yard's pattern: one line, gold Got it, How to do it; `at: 'top'` option); recorded music (fade, streak level, mute) and sounds from `art/sounds/`; the payoff shown (the place, the story's people walking in and cheering, sparks, 3 stars, one line, one gold button). Line limits warn (opening 12, miss 10, payoff 12 words); pictures must be `/pics/`; reduced motion stands still.
- Model page `v2/app/stage/game-kit-demo.html` (Builders' Yard GAME-E5 paintings; Reb Avraham mirrored as ART asked).
- Test `v2/tests/game-kit.js` (runs in the kit by itself): 1366 and 390 both OK.
- How-to for game seats: `docs/v2-all/program/GSHARED.md`.
- Looked at 1366 and 390 (scale 1): the opening shows a full painting, the family walking in, one big line at the bottom; the payoff shows the yard, four people cheering, gold sparks, 3 stars and Next; the miss bar is one line at the bottom.

## Decided (and why)
- The kit only moves pictures the game gives it; it never draws people or things (RULES 17), never pays (the stage does).
- Opening scenes advance when the voice ends (or a reading time when muted), between 2.6 and 8 s; Skip always there. Called from the game's Start tap so the browser allows sound.
- `bg` must be a full painting: `game-far-goldencity-1` is a 1024x208 strip with clear sky and left dark bands, so the demo uses `game-e5-title` for all three scenes.
- The miss bar is at the bottom by default (most games act in the middle); `at: 'top'` for games whose action is low.

## Waits on
- Review: GSHARED-1 in the LANES queue (any reviewer who did not build it).
- Each game seat switches its game to GKIT (its row in LANES has a line; table in GSHARED.md).

## GSHARED-1 review (REV5, Needs work, no wrong answers) fixed 2026-12-17 15:30
- Skip, Next and Got it stop the voice (`GKIT.hush()`: STAGE.speak('') + speechSynthesis.cancel()); test stubs cancel and checks it.
- People: `h` inline only when the game gives it; `--gk-k` shrinks them on phones and with 3-4 people; `--gk-j` sets them side by side; `ground` option (feet line); payoff people stand on the bottom edge beside the card at 1366, just above the card at 390. Test: payoff people inside the screen, not behind the card, overlapping by at most a third.
- `focus: { x, y, zoom }` shows part of a painting; warning when two scenes show the same painting the same way; the model's scenes 2-3 and the payoff focus on parts of the Yard's one full painting (the new quarter; the wagons).
- GSHARED.md: three different paintings, ground, focus, hide your own gold button during a miss, GKIT.hush. MISTAKES 90 added. The same mistake is in 4 games' map() (`S.speak('')` in case, sky-bridges, snowline, yard): the seats see it in MISTAKES 90 (not my files).
- Looked at 1366 and 390: the opening's scene 2 shows the walled quarter on the hill with the father and son; the payoff shows the quarter, the family and the workers in the foreground beside the card.

## GSHARED-1-FIX: PASS (2G2, 0 wrong) 2026-12-17 16:30
- Its small note fixed: on phones the payoff people stand with their feet just behind the card's top edge (ground 19%), so they read as standing in front, never floating; the test allows a person's lower third behind the card. Kit test OK at both sizes; looked at 390.
- CHANGES.md lines written.

## Exact next step
1. Nothing waits on GSHARED. Help game seats switch to GKIT only through their own seats (take a quiet seat over properly); answer kit questions in GSHARED.md.
2. While it waits (no new building): help a quiet game seat switch to GKIT only if its seat is quiet 2+ hours (take that seat over properly first), or review the oldest batch you did not build.

## How to run the checks
`node v2/tests/game-kit.js` (about 40 s; `G2SHOTS=<dir>` keeps gk-open/gk-miss/gk-pay pictures at both sizes).
