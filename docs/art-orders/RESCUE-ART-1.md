# Picture order RESCUE-ART-1: Sky Rescue Academy ledges and helicopter turns (3 pieces)

**Why:** the Sky Rescue Academy proof (`v2/app/lab/rescue1/`, Meir 2026-12-22 9:56 PM ET, the civilian rescue concept in `docs/v2-all/pieces/GFX-KIT-HANDOFF.md`) places all six HOVER-ART-3 rescue pieces. Two things are still stand-ins: the three ledges are the library's code-made boulder `game-rock-2-flat.webp` (a round rock, not a ledge a man can stand on), and the helicopter is only tilted in code when it turns.
**Owner:** the Sky Rescue seat (session_01AAtYymA1PAu7mozDtKdmwc, branch `claude/peaceful-bell-dlzici`). Flow: OPEN → READY TO PLACE (file, sha256) → PLACED (commit). The stand-ins stay as fallbacks.
**Same for every piece:** Dot's original art in the look of HOVER-ART-3's rescue pieces (grounded and real, storm daylight, matte materials); no people unless it says so; no text, numbers or logos; transparent background; at most 200 KB each.

| # | File (art/pics/) | Size | Reference | Screen and place | What | Status |
|---|---|---|---|---|---|---|
| 1 | `game-rescue-ledge.webp` | 600 x 450 | the snowy rock under the man's feet in `game-rescue-hiker.webp` | rescue1, the three ledges that come out of the storm (drawn 150-210 px wide); the game puts a number plaque on the middle of its front face and the basket and the traveler on its top | An empty snowy granite ledge sticking out of a mountainside: a flat, snow-covered top big enough for one man to stand on, a rough rock face below it (a calm, plain area in the middle of the face for the game's number), seen from the front and a little above. Nobody on it. | OPEN |
| 2 | `game-rescue-heli-left.webp` | 800 x 600 | `game-rescue-heli-back.webp` (same helicopter, same size and place in the frame) | rescue1, the helicopter while he steers left | The same white and rescue-orange helicopter from behind and a little above, banking LEFT about 15 degrees, rotor a soft blur, hoist arm on the same side. | OPEN |
| 3 | `game-rescue-heli-right.webp` | 800 x 600 | `game-rescue-heli-back.webp` | rescue1, while he steers right | The same, banking RIGHT about 15 degrees. | OPEN |

**2026-12-23 check:** none delivered (not in `art/`, not in the Art Inbox). Pending; no substitute, no re-order.

**Check when they come:** the same helicopter as `game-rescue-heli-back` (2, 3); the ledge's top reads as flat and safe; no text; picture rules (`docs/HANDOFF-PICS.md`). Then add the files and catalog rows (`node tools/art-catalog.js`), swap them into `v2/app/lab/rescue1/index.html` (SRC.rock → the ledge; poses chosen by steering, like race5's `poseBySteer`), look at 1366 and 390, and write PLACED with the commit.
