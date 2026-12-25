# City Rescue (adventure #11) — HANDOFF

| Field | Value |
|---|---|
| Seat | ADV-CITY (MONDAY.md, program/monday.json) · session_01GJ5WbCc9qXsQuKPZe1z4ev |
| Lock / work branch | `claude/claim-adv-city` / `claude/blissful-cerf-5glgf2` |
| Base of `claude/v2-all` | 05549aa (my claim commit on f734d14) |
| HoS ask (GAMES-2-REBUILD #11) | "City Rescue: Ground logistics: emergency vehicles and rescue, distance/time/resources." |
| Files I own | `v2/app/games/city/*`, `v2/tests/city.js` |
| Shared files NOT edited | `stage/*`, `game-kit.*`, `games/half.js` (not wired into HALF.map: COORD's call) |
| Test | `bash lane-checkout.sh --run DIR v2/tests/city.js` (about 60 s) |

Status: first playable build, all three missions + Night Shift; see the proof section (filled at each push).
