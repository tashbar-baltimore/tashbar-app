# The Switch Yard 2.0 (seat 3G): HANDOFF

Seat 3G, session_019CjfB4qjrsoymqPqk8UCLH, taken 2026-12-16 (PROMPT-V4).

## What the HoS asked (his words)
"the games get blended right into the lessons ... the teaching first half and the second half of the game" (2026-12-16);
LANES: "port the newest 1.0 Switch Yard, never rebuild it".

## Source of the port (1.0)
The newest 1.0 Switch Yard was never merged to main. It lives on branch `claude/work-game-G-E3-1` (last commit 2026-12-09):
`src/GameSwitch.js` (22 lines, 641 cars), `src/GameSwitchUI.html` (kid words, reasons, How to do it),
`tools/game-switch/sample/src/yard.js` (the 3D yard scene, gate 2 sample on 1.0's kit `src/GameKitStage.html`), design `docs/games/designs/G-E3.md`.

## Plan (decided)
1. `kit.js`: 2.0 copy of 1.0's world kit (`src/GameKitStage.html` on main + the branch's gravel and cobble), three.js from `v2/app/lib`.
2. `bank.js` (`window.SWBANK`): 1.0's 22 lines word for word + new lines for the Level 2 grammar lessons (`grammar/g2-1`..`g2-12`,
   skill codes `GRAM.L02.xx`). Page items never hold the key; `judge(lv, i, pick)` and `reveal(lv, i)` give the answer and the why.
   g2-7 (nouns) also opens 1.0's N2 (naming or action word); g2-11 (collective nouns) also opens 1.0's G1 (one thing or a group).
3. `game.js`: the 1.0 yard scene, made general (2 to 4 tracks; two-word "pick" lines), on 2.0's stage (`STAGE`: money preview,
   streak, stars, voice). `?skill=<code>&from=lesson` opens his level and ends with "Back to the lesson" (games/half.js).
4. `v2/tests/switch-yard.js`: bank checks + a real play at 1366x768 and 390x844 with misses.
5. MAP lines in `v2/app/games/half.js` for the grammar lessons once their levels exist; card `docs/v2-all/pieces/switch-yard.md`.

## Done
- Seat taken in LANES.md.

## Next (exact)
- Write kit.js, bank.js (1.0 lines first), game.js, index.html, sw.css; play it; then the new Level 2 lines.

## Open
- none yet
