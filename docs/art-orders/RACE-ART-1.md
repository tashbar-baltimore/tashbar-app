# Order RACE-ART-1 (2026-12-22) · for Dot (ChatGPT art) · status: OPEN
For: the 3D kart race (seat G-CART, The Downhill Run; shared loop seat GFX-KIT), from the running proof `claude/sharp-pasteur-fsa9zw` 5b1795811 (`v2/app/lab/race2/`).
Meir 2026-12-22: Dot and ChatGPT make the pictures; Claude does the moving, the 3D, the fitting in and the speed.

**Owner of every row:** COORD (session_01JPKZXHCAZ6Jw2Y2MzeX8iG, seat GFX-KIT). Status per row: OPEN → READY TO PLACE (file, sha256, path) → PLACED (commit, link).
**PLACED:** `game-race-kart-red-back.webp` (600x800, sha256 93fe5dfd1166..., `art/pics/`): commit 5b1795811, `v2/app/lab/race2/`.
**PLACED 2026-12-22 (COORD):** items 1-3, from Dot, verified (600x800 RGBA, sha256 matches): `game-race-kart-red-left.webp` 0db176dd9bfd, `game-race-kart-red-right.webp` 7937b76707eb, `game-race-kart-red-air.webp` aeed5698f546, all in `art/pics/` with catalog rows. Commit 83d9d9edf, `v2/app/lab/race2/` and `race3/`. Seen in play at 1366 and 390: steering left shows the left picture, right the right, straight the back.
**PLACED 2026-12-22 (COORD), items 4-6:** `game-race-kart-green-back.webp` (Max) 1875fb6651b1, `game-race-kart-yellow-back.webp` (Eli) afff79e622ca, `game-race-kart-blue-back.webp` (Sam) 912b83c48ca3. Commit 45b1dbf05, `lab/race2` and `lab/race3`. Seen at 1366 and 390. The jump picture (item 3) is also seen in play.
**PLACED 2026-12-22 (COORD), items 7-14** in race proof 3 (`v2/app/lab/race3/`, `stage/race-look.js`), commit 3073ee213 on `claude/sharp-pasteur-fsa9zw`. Seen in each stretch at 1366 and on a phone:
- item 7, `game-race-tex-track.webp`: mirror-wrapped, no seam line.
- item 8, `game-race-tex-kerb.webp`: turned to run along the road.
- items 9-12, `game-race-pano-peak/forest/canyon/meadow.webp`: one per stretch, cross-faded. Mirror-wrapped, so there is no seam line, but the mountains show as mirror pairs.
- item 13, `game-race-gate-arch.webp`: one arch at each of the three real answer places; the answer sits on its empty panel.
- item 14, `game-race-finish-arch.webp`: across the road at the finish.
**All 14 of RACE-ART-1 are placed. The order is CLOSED.**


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
