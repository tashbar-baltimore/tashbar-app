# Order RACE-ART-1 (2026-12-22) · for Dot (ChatGPT art) · status: OPEN
For: the 3D kart race (seat G-CART, The Downhill Run; shared loop seat GFX-KIT), from the running proof `claude/sharp-pasteur-fsa9zw` 5b1795811 (`v2/app/lab/race2/`).
Meir 2026-12-22: Dot and ChatGPT make the pictures; Claude does the moving, the 3D, the fitting in and the speed.

**Owner of every row:** COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG, seat GFX-KIT). Status per row: OPEN → READY TO PLACE (file, sha256, path) → PLACED (commit, link).
**PLACED:** `game-race-kart-red-back.webp` (600x800, sha256 93fe5dfd1166..., `art/pics/`): commit 5b1795811, `v2/app/lab/race2/`.
**Dot is making now (2026-12-22 18:49 UTC):** items 1-3 (the kart turning left, turning right, in a jump).

**Rules for every item:**
- WebP, at most 1,100 px wide and at most 200 KB.
- No text, numbers or letters (the game draws the answers on top).
- Boys and men only, modest; kosher; nothing from other religions.
- Cut-outs transparent (RGBA). The same camera, scale and framing as `game-race-kart-red-back.webp`: the racer centred, the wheels touching the bottom fifth.

| # | File (art/pics/) | Size | What it shows | Reference |
|---|---|---|---|---|
| 1 | `game-race-kart-red-left.webp` | 600x800 RGBA | the same boy and red kart from behind, **turning left**: front wheels turned left, kart and boy leaning into the turn | `game-race-kart-red-back.webp` |
| 2 | `game-race-kart-red-right.webp` | 600x800 RGBA | the same, **turning right** | same |
| 3 | `game-race-kart-red-air.webp` | 600x800 RGBA | the same, **in a jump**: all four wheels off the ground, the nose a little up, the boy holding on | same |
| 4 | `game-race-kart-green-back.webp` | 600x800 RGBA | rival **Max**: green wooden kart from behind; a different boy, green helmet | the back framing of #1-3; his look from `game-race-kart-green.webp` (side) |
| 5 | `game-race-kart-yellow-back.webp` | 600x800 RGBA | rival **Eli**: yellow kart, yellow helmet | `game-race-kart-yellow.webp` |
| 6 | `game-race-kart-blue-back.webp` | 600x800 RGBA | rival **Sam**: blue kart, white helmet | `game-race-kart-blue.webp` |
| 7 | `game-race-tex-track.webp` | 1024x1024 RGB, **seamless on all four sides** | packed dirt kart track seen straight down: fine gravel, faint tyre lines along the track, no big stones or plants | `game-tex-trail.webp` (the colour), but finer and smoother |
| 8 | `game-race-tex-kerb.webp` | 512x128 RGB, **seamless left to right** | a track kerb seen from above: red and white blocks, slightly worn | none |
| 9 | `game-race-pano-peak.webp` | 1100x275 RGB, **left and right edges join** | a morning sky over snowy mountains; the horizon at about 60% of the height; nothing in the lower 30% but distant slopes | `snow-pano-day.webp` (the size and the horizon) |
| 10 | `game-race-pano-forest.webp` | 1100x275 RGB, edges join | dark pine valleys with mist, snow on the far peaks | same |
| 11 | `game-race-pano-canyon.webp` | 1100x275 RGB, edges join | warm red-rock canyon walls and mesas in the afternoon | same |
| 12 | `game-race-pano-meadow.webp` | 1100x275 RGB, edges join | green rolling hills in golden late-afternoon light; far away on a hill, a small town with a shul (no symbols of other religions) | same; the shul like `game-shul-2` (3D model) |
| 13 | `game-race-gate-arch.webp` | 800x600 RGBA | an answer gate seen from the front: two padded red-and-white posts and a top beam, with a **plain empty panel** on the beam for the number (the game writes it) | `game-race-gate.webp` (the side view) |
| 14 | `game-race-finish-arch.webp` | 1100x600 RGBA | the finish line seen from behind the racers: a black-and-white checkered banner on two posts, small flags, no words | `game-race-finish.webp` |

**Order of value (send in this order; each goes in as soon as it comes):**
- 1, 2, 3: he sees his kart turn and jump;
- 4, 5, 6: real rivals;
- 7, 8: the track;
- 9-12: four different places on the way down;
- 13, 14: the gates and the finish.

**Prompt pattern** (one per file, filled in from the table): "Game art, chase camera directly behind a [colour] wooden soapbox kart with a boy driver in a [colour] helmet and blue jacket, [pose], same style, lighting and scale as the reference image, full wheels, transparent background, no text, 600x800."

**Delivery:** send each file the normal way, in the original thread, with its sha256. The game does not wait: Claude puts each one in as it arrives (a catalog row, the art check, the race proof rebuilt and played).
