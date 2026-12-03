# HANDOFF: G-E3 The Switch Yard, claimed 2026-12-03 03:55 UTC by https://claude.ai/code/session_01L63dibSnxZk2GaHkQW2cSE

Row (docs/games/BOARD.md): The Switch Yard: running a train yard; each word car is switched onto the right track (noun, verb,
describing word; sentence parts; sound patterns), so sorting IS the move. A railway station in the Golden City; story: keep the
timetable, the station grows. Skills: LANG.GRAM.*, READ.PHON.*, LK.HAL (brachos). Starter: docs/games/STATUS.md.

Where I am:
- [x] Claimed (claude/claim-game-G-E3), work branch claude/work-game-G-E3-1 (origin/main merged in, never rebased)
- [x] Design page docs/games/designs/G-E3.md
- [x] Server src/GameSwitch.js (game id 'switch'): 8 lines on 4 platforms, 268 word cars, masters {} (LANG.GRAM is BOTH)
- [x] Page src/GameSwitchUI.html (2D canvas yard, flat version), registered in Photos.js + Speed.js; My Kingdom region 'market' renamed The Switch Yard
- [x] Tests tests/lib/gameswitch.js (server + page), registered in tests/run.js; docs/games/COVERAGE.md rows
- [x] Playtest as 3 made-up boys at 1366x768 and 390 px, one run CPU x4 (pictures in the session scratchpad only): g3 12.3-13.2/min, g5 19.0 (18.6 at CPU x4, 43 fps), g7 28-30/min, 60 fps; fixes made (upright car words, lever size on phone, station labels, canopy, siding)
- [x] Own checks pass: tests/lib/gameswitch.js server + page (both widths); word tower, kingdom, games, gap map server checks still pass
- [x] Review 1 (coordinator's fresh reviewer): all 268 keys right; fixes done: evidence by the car's real rung (core skillOf), Clock Line reviews only time cars (core reviewOk), levers never move, Junction twin cars (core follow), the car hops onto the train, plaid and iron, -ed rule in the test, L02.03 out of covers, bigger train and platform, heavier lever, background drawn once (CPU x4: 59 fps)
- [x] Core change in its own branch claude/work-game-core-skillof-1 (skillOf, reviewOk, follow; games.js tests) merged into this branch; its PR goes first
- [ ] Coordinator: core PR, then this game's PR (delete this file in the last commit)
- Notes for the coordinator: "Line opened!" twice on the end card is the core's text (head + built line); the reviewer's 62%-boy "Line opened! $3" came from my playtest mock (the real server builds only at 90%+ at speed); no new sounds (only TLK.sfx names exist, no whistle)

How to run this game's checks (no full kit):
- server: NODE_PATH=$(npm root -g) node -e "const r=require('./tests/lib/gameswitch.js').server(); console.log(r)"
- page: boot the kid page as tests/run.js does (openPage + FAKE) and call require('./tests/lib/gameswitch.js').page(pg)

Problems / notes:
- Today's-list door needs a game skill in `masters`; LANG.GRAM is BOTH so it stays empty (HOS QUESTION in the design page).
- Kodesh (brachos) is left out on purpose (G-K1 plans it; would need REVIEW: Kodesh game (HoS)).
