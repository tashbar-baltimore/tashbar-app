ROW: G-E3 The Switch Yard · WORK BRANCH: claude/work-game-G-E3-1 · GATE REACHED: 1 (design page), plus the server levels, answer keys and tests (master prompt 2.0 lets these go ahead of G-KIT); the 2D page is a pre-kit version

DONE (latest commit 9ec3c1d99):
- Content gaps filled: J3 adverb track (L04.04), G2 is/are with group words (L03.03), A2 soft or softly (L03.05); 21 levels, 609 cars
- Master prompt 2.0: 18 levels = the LANG.GRAM rungs in ladder order (GRAM lane of src/SkillFlowData.js, L01.01 to L04.07), one rung per level (or two levels for one rung), each named for its rung; 535 cars; masters {} (BOTH); evidence = the level's rung; taught-only rungs L03.04, L03.06 (design page)
- Review 1 fixes kept: plaid, iron, -ed rule, twin cars (core follow), review on the same tracks only (core reviewOk), levers never move, the car hops onto the train, background drawn once
- Core hooks in PR #1300 (branch claude/work-game-core-skillof-1): this game uses reviewOk and follow; skillOf is no longer used by this game under 2.0
- Checks pass: tests/lib/gameswitch.js server + page (1366, 390); games, gametower, kingdom, gapmap server; games and gametower page
- Playtest (made-up boys, scratchpad pictures only): Gr3 14.7-15.3/min, Gr5 17.6, Gr7 26.2-26.9, all 60 fps; CPU x4 Gr5 18.5/min at 59.6 fps

NEXT: (waiting for G-KIT, gate 2) wait for G-KIT (the look, the director, gamecheck.js); then gate 2 (a 30-second finished sample scene in the kit's look).

DECIDED: train-yard sort (lever = the word's job); 5 platforms = 5 stretches of the ladder (Morning K-1, Market Gr1, Freight Gr2, Junction Gr3, Clock Gr3); own guide Reb Yona the stationmaster; brachos out (G-K1 on hold); masters empty (BOTH) until the HoS answers.

OPEN: HOS QUESTION (BOTH skills on today's list); core: a level should open when the boy passed the rung's LESSON, and the Done-screen door should open the rung's level (2.0 Part 1 item 3) - kit/core work, not in this game; "Line opened!" said twice on the end card (core wording).

RUN:
- NODE_PATH=$(npm root -g) node -e "console.log(require('./tests/lib/gameswitch.js').server())"
- page: boot the kid page as tests/run.js does (openPage + FAKE) and call require('./tests/lib/gameswitch.js').page(pg)
