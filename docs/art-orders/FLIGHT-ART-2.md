# Order FLIGHT-ART-2 (2026-12-23) · for Dot (ChatGPT art) · status: DRAFT (not sent; the session that wrote it may push only its own branch)
For: The Valley Flight, GAME LOOP FIRST (seat G-FLIGHT, work branch `claude/gifted-franklin-3i71t7`, `v2/app/games/flight/`): he now flies Zeidy's plane himself over the farm grid.
Meir 2026-12-22: "Dot's original ChatGPT art only; one cinematic world per game." Today the flying plane, the farm houses and the valley round the grid are library 3D models; these pictures replace them on screen. Claude does the moving, the fitting in and the speed.

**Owner of every row:** seat G-FLIGHT. Status per row: OPEN → READY TO PLACE (file, sha256, path) → PLACED (commit, link).

**Rules for every item:**
- WebP, at most 1,100 px wide (panoramas at most 2,048 px wide) and at most 200 KB (panoramas 350 KB).
- No text, numbers or letters (the game draws the grid numbers and the answers on top).
- Boys and men only, modest (long sleeves, long trousers); kosher; nothing from other religions.
- Cut-outs transparent (RGBA), nothing else in the picture (no ground, no shadow: the game adds the shadow).
- Cast exactly as in GAME-FLIGHT-1 (`game-flight-zeidy-cut.webp`, `game-flight-zeidy-plane.webp`): Zeidy (white beard, flying goggles on his hat), his small red high-wing plane with white trim. Attach those two as the reference.

| # | File (art/pics/) | Size | What it shows | Reference | Status |
|---|---|---|---|---|---|
| 1 | `game-flight-plane-back.webp` | 800x600 RGBA | Zeidy's small red high-wing plane seen from **behind and a little above** (the chase camera), level, propeller a soft blur, Zeidy's head and goggles visible in the cockpit | `game-flight-zeidy-plane.webp` (the plane), `game-flight-zeidy-cut.webp` (Zeidy) | OPEN |
| 2 | `game-flight-plane-left.webp` | 800x600 RGBA | the same plane, the same camera, **banking left** (left wing down about 20 degrees) | #1 | OPEN |
| 3 | `game-flight-plane-right.webp` | 800x600 RGBA | the same, **banking right** | #1 | OPEN |
| 4 | `game-flight-plane-top.webp` | 800x800 RGBA | the same plane seen **straight from above** (for the farm view), level | #1 | OPEN |
| 5 | `game-flight-pano-day.webp` | 2048x512 | a wide painted panorama for the sky behind the valley, morning: rolling green hills, pine woods, far snowy mountains, the village with its red roofs and the stone shul on a hill to the right, the red barn; the bottom fifth soft green that fades into the ground; no fields in the middle (the game's farm grid sits there) | `game-flight-title.webp` (the place) | OPEN |
| 6 | `game-flight-pano-storm.webp` | 2048x512 | the same panorama under dark storm clouds, rain over the far hills, trees bending | #5, `game-flight-storm.webp` | OPEN |
| 7 | `game-flight-pano-night.webp` | 2048x512 | the same panorama at night under stars, lit windows in the village, lanterns by the barn | #5, `game-flight-night.webp` | OPEN |
| 8 | `game-flight-eli-duster.webp` | 800x600 RGBA | a rival for the race to the farm: **Eli** (the boy from `game-flight-zeidy-plane.webp`) in a small **yellow** crop-duster plane, from behind and a little above, waving | #1 (framing), `game-flight-zeidy-plane.webp` (Eli) | OPEN |

**When an item arrives:** check it against this order (size, transparency, no text, the cast), put it in `art/pics/` with a catalog row (`node tools/art-catalog.js`), then G-FLIGHT places it: #1-3 as the flying plane's billboard in `world.js` (level / banking by `PIL.bank`), #4 for the drop view, #5-7 as the sky backdrop per mood, #8 for the rival.
