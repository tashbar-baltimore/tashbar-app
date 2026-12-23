# Valley Flight: a second pilot proof, handed to the G-FLIGHT owner and COORD for selection

**Not a second owner and not a new version to ship.** G-FLIGHT belongs to session_011zsETGENyZkiAU3QYzCzpR (pass 3 on `claude/hopeful-dijkstra-5ntukt`, lock `claude/claim-g-flight-3`). Before that, session_01TScHB567MRyDhH3FtTcjH9 built the pilot pass that is in v2-all (fc467b322, ce5c7e799). On 12-23, before I saw that pass, I built a pilot pass of my own on an older base. I stopped as soon as I saw theirs, and I am not building it further. The owner and COORD choose whether anything from it is worth taking. Nothing here is merged.

| | |
|---|---|
| Proof | branch `claude/gifted-franklin-3i71t7`, commit **089b7d3bf** (files `v2/app/games/flight/world.js`, `game.js`, `flight.css`, `HANDOFF.md`), base v2-all ab1672f40 |
| Author | session_0185JPkz9NQxTgRGsGV4c2vT |
| Private preview | No hosted link: a board preview is built from v2-all only, and this session does not deploy. Local, exact: `git checkout 089b7d3bf -- v2/` in a scratch worktree of ab1672f40, then `V2_OUT=/tmp/fl node v2/build.js`, serve `/tmp/fl`, open `/games/flight/index.html?skill=<a g4 grid/shp5 skill>`. `?steer=0` gives the old tap version. |
| Checks | `node v2/tests/flight.js` 4 ok 0 fails; game-mistakes 11 levels 226 items clean; fresh review `docs/v2-gallery/reviews/flight-loop-rev1.json` (0 wrong of 226; scores 3-4; its 4 MUSTs were fixed in 089b7d3bf). Emulation only (SwiftShader); no Chromebook FPS, no person look. |

## What it has that may be worth taking (the owner decides)
1. **A race against Eli's yellow plane** (`world.js` "THE RIVAL", `game.js` race bars and radio lines). Eli moves only while the boy flies; a first-try right answer gives a tailwind.
2. **Wind and birds can never answer for him.** A gust or a bird bump sets `noRing`, so a ring crossed because of a shove does not count. Birds come only after 6 s on a question and once the plane has moved.
3. **One row of rings with z jitter, counted when crossed in either direction**, inside 0.85 r. This removes the "inside a new ring" and diagonal-clip mistakes.
4. **Phone:** the plane is clamped on screen (±14, or ±20 in top-down), the ring words are 1.3× larger, and long words ("Perpendicular") get a wide board.

## Art
No new art and no email. **FLIGHT-ART-2** (`docs/art-orders/FLIGHT-ART-2.md` on this branch) stays a DRAFT, in the board's order. It is needed only if the owner keeps Eli's plane (item 8 there). No flight art is marked READY TO PLACE on v2-all (checked 21:35 UTC), so nothing was placed.
