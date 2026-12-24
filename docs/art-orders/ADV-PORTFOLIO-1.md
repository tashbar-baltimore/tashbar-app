# ADV-PORTFOLIO-1: art for Meir's six first adventures (#1, 2, 3, 5, 7, 9): reuse now, exact gaps · status: WRITTEN, NOT SENT · **reconciled 2026-12-24 07:20 UTC** with the owners' own orders (below): 8 rows struck (JNG-1..4, HST-1..3, RAL-2), 8 left (SKY-1..3, RAL-1, RAL-3, BLD-1..3), none of them in any other open order

**Why:** GAMES-2-REBUILD.md 30284e87 (Meir Dec 24 00:51-00:52 ET): six adventures first, "an actual moving world with cinematic depth", "realistic spectacular ChatGPT artwork as environment/texture/model references, not as a substitute for actual implementation; approved existing art while orders pending". Art desk receipt (HOVER-ART-6, Dec 23 3:33 PM ET): new original images are capacity-limited until **Dec 26 8:03 PM ET**.

**What this is:** one art desk sheet (seat ART-QA, session_01AAtYymA1PAu7mozDtKdmwc, 2026-12-24). It builds nothing and sends nothing. For each adventure it lists 1) library art that fits **now** (`art/CATALOG.md`, already approved), and 2) the exact rows to order when the owner confirms them. **The game's owner decides, edits and sends** (one owner per file); a row the owner does not want is struck out, never ordered. Not duplicated here: **GAME-RX-1** (G-SWITCH, 5 rows, OPEN at the art desk), **JUNGLE-ART-1** (G-JUNGLE, 5 pictures + 1 sound, SENT), **GAME-HEIST-1** (ADV-HEIST, written), ROYAL-PALACE-4, FLIGHT-ART-2 (queued), HOVER-ART-6 (G-HOVER-FLIGHT, written), GAME-E3-6 (in `art/`, G-SWITCH places it), MIDBAR-DASH-9 (received).

**Every row:** Dot's original ChatGPT art, grounded and real (older-child, cinematic, not toy-like); WebP; at most 1100 px and 200 KB (aim 150 KB); no text, letters, numbers or logos; boys and men only, modest frum dress; no weapons, no other religions' symbols. Panoramas: 1100 x 275 RGB, left and right edges nearly join (same as `game-race-pano-forest`). Textures: 1024 x 1024, seamless both ways. Cut-outs: transparent, whole object, front light from the upper left. **Never paint a number, answer or movable math piece into a picture:** the game draws those.

## #1 Sky Command (drone race: mountains, city, coast) · owner: G-HOVER flagship rebuild (queued after race12)
- **Reuse now:** skies `game-race-pano-forest`, `-meadow`, `-canyon`, `-peak`, `-coast`; `game-tex-seacliff`, `game-sea-stack`; crafts `game-hover-*` (4 racers, back/left/right/boost); `game-race-gate`, `-portal`, `-start`, `-finish-arch`; models `game-peak*.glb`, `game-pine*.glb`, `game-rock*.glb`, `game-cloud.glb`, `game-eagle.glb`, `game-plane-2.glb`.
- **Gap (the city stage):**

| ID | File (art/pics/) | Size | Exact prompt | Placed as | Reference |
|---|---|---|---|---|---|
| SKY-1 | `game-race-pano-city.webp` | 1100 x 275 RGB | "A wide painted sky panorama for a flying race over a modern city at late afternoon: soft gold light, scattered clouds, a skyline of tall glass and stone towers along a river far below, low hills behind; the horizon at about 60% down; left and right edges nearly join; no text, no signs, no logos, no people, no aircraft." | city stage sky dome | `game-race-pano-forest` (style, size) |
| SKY-2 | `game-tex-glass-tower.webp` | 1024 x 1024 seamless | "A seamless painted texture of a glass office-tower wall seen straight on: a regular grid of blue-grey windows with thin steel frames, soft sky reflections, a few lit windows; even light; no text, no people." | the towers he flies between (one box model, this texture) | `game-tex-seacliff` (detail level) |
| SKY-3 | `game-sky-rooftop-pad.webp` | 800 x 600 transparent | "A flat city rooftop landing pad seen from above at a slant: a painted circle (no letters), a short railing, an air vent and a water tank; late-afternoon light; transparent background; no text, no people." | the checkpoint where a banked boost is refilled | `game-rescue-base` |

## #2 Jungle Rescue (helicopter rescue) · owner: G-JUNGLE (session_01CJTs1cvzzbBNe6NGimrm4p)
- **Reuse now:** `game-rescue-heli-back` (the helicopter), `game-rescue-hoist`, `game-rescue-hiker`, `game-rescue-pano-storm` (Stage 3 storm), `game-rescue-base`, `game-rescue-wings`; `game-river-pano-day`, `game-tex-water`; models `game-rock*.glb`, `game-island*.glb`, `game-cloud.glb`.
- **Gap: none left here.** G-JUNGLE ordered its own (JUNGLE-ART-1: helicopter sheet, canopy texture, tree crowns, valley panorama, thatch, rotor sound), so JNG-1..4 are struck (JNG-1 = its #4, JNG-2 = #2, JNG-3 = #3; JNG-4: its camp uses the thatch, #5).

| ID | File (art/pics/) | Size | Exact prompt | Placed as | Reference |
|---|---|---|---|---|---|
| ~~JNG-1~~ STRUCK | `game-jungle-pano-valley.webp` | 1100 x 275 RGB | "A wide painted panorama of a misty tropical river valley seen from a low-flying helicopter: deep green rainforest hills, a winding brown river, a tall waterfall on the right falling from a cliff, morning mist in the valleys; horizon about 60% down; edges nearly join; no text, no people, no buildings." | sky dome, Stages 1-2 | `game-race-pano-forest` |
| ~~JNG-2~~ STRUCK | `game-tex-jungle-canopy.webp` | 1024 x 1024 seamless | "A seamless painted texture of rainforest canopy seen from straight above: many tree crowns in varied greens, a few lighter palms, soft shadows between them; even light; no water, no paths, no text." | the ground far below | `game-tex-seacliff` |
| ~~JNG-3~~ STRUCK | `game-jungle-tree-sheet.webp` | 1100 x 275 transparent, 4 frames of 275 px | "A sheet of four painted jungle trees side by side on one base line, same scale: a tall kapok, a palm, a strangler fig with hanging roots, a broad-leaf tree with vines; each in its own 275 px slot; transparent background; no text." | near trees beside the flight path (billboards) | HOVER-ART-6 row 3 (same sheet format) |
| ~~JNG-4~~ STRUCK | `game-jungle-camp.webp` | 800 x 600 transparent | "A small stranded hikers' camp on a riverbank clearing, seen from above at a slant: two tents, a backpack, a signal-orange tarp spread on the ground (no letters), a dying campfire; transparent background; no people." | the rescue point on the map grid | `game-rescue-hiker` (the hikers are placed separately) |

## #3 Midbar Rally (desert ground racing) · owner: G-RALLY (session_016N866v7HZKKhZVnSQiiJqt; note: lock `claude/claim-adv-midbar-rally` also exists: settle on MONDAY first)
- **Reuse now:** `game-tex-sand`, `game-tex-sandstone`, karts `game-race-kart-*` (4 colours), `game-race-start`, `-finish`, `-finish-arch`, `game-race-pano-canyon`, `game-tex-trail`, `game-rock*.glb`, `game-stone*.glb`; Midbar Dash runner art (MIDBAR-DASH-9, already in `art/`) for the crowd or the guide.
- **Gap (dunes and the buggy):** RAL-2 struck: the library already has `game-tex-sand` (seamless desert sand with wind ripples) and `game-tex-sandstone`: reuse them.

| ID | File (art/pics/) | Size | Exact prompt | Placed as | Reference |
|---|---|---|---|---|---|
| RAL-1 | `game-rally-pano-dunes.webp` | 1100 x 275 RGB | "A wide painted desert panorama at mid-morning: tall golden sand dunes with wind ripples, red rock cliffs and mesas far away, a pale blue sky with thin clouds; horizon about 60% down; edges nearly join; no text, no people, no vehicles, no plants except a few dry bushes." | sky dome | `game-race-pano-canyon` |
| ~~RAL-2~~ STRUCK | `game-tex-sand-ripple.webp` | 1024 x 1024 seamless | "A seamless painted texture of desert sand seen from straight above: fine golden grains with soft wind ripples and a few small pebbles; even light; no tracks, no text." | the ground | `game-tex-trail` |
| RAL-3 | `game-rally-buggy-back.webp` (+ `-left`, `-right`, `-boost`) | 600 x 800 transparent, 4 poses | "A rugged open desert rally buggy seen from straight behind, same height and scale in every pose: roll cage, big knobby tyres, a dust flap, the driver a boy of about 11 in a plain helmet (no logos, no numbers) and a kippah-style cap visible under the helmet strap; transparent background. Pose 2 leaning left in a turn with a little dust, pose 3 leaning right, pose 4 a small blue boost flame from the back." | his racer (the four racers differ by colour) | `game-hover-rescue-back-r3` and its left/right/boost set (same pose set and scale) |

## #5 Runaway Express (railway adventure) · owner: G-SWITCH (session_01T4M7Xo9QfW6QFwW3JAYjCo, active)
- **Reuse now:** `game-e3-engine`, `-engine-back`, `-wagon-back`, `-station`, `-signalman`, `-travellers`, `-reb-yona`, `-open-1..3`, `game-e3-crates` (in `art/`, not yet placed: G-SWITCH's); `game-tex-trail`; `game-river-timber-yard` (a freight stop).
- **Gap: none ordered here.** G-SWITCH owns GAME-RX-1 (depot, workshop, clock tower, harbor sheds, tunnel: OPEN, queued for image capacity) and the GAME-E3 series.

## #7 Master Builders (construction) · owner: G-YARD (contested; see MONDAY line 6)
- **Reuse now:** `game-e5-crane`, `game-tex-brick`, `game-harbour-tex-limestone`, `-tex-paving`, `game-crate-chute-2.glb`, `game-plank*.glb`, `game-house-2.glb`, `game-shul-2.glb`.
- **Gap:**

| ID | File (art/pics/) | Size | Exact prompt | Placed as | Reference |
|---|---|---|---|---|---|
| BLD-1 | `game-build-pano-site.webp` | 1100 x 275 RGB | "A wide painted panorama behind a building site on the edge of a small town: a clear morning sky, low hills, a few finished houses with red roofs, two tall tower cranes far away; horizon about 60% down; edges nearly join; no text, no logos, no people." | sky dome | `game-race-pano-meadow` |
| BLD-2 | `game-tex-site-ground.webp` | 1024 x 1024 seamless | "A seamless painted texture of a building-site ground from straight above: packed brown earth and gravel with faint tyre marks and a few small stones; even light; no text." | the ground | `game-tex-trail` |
| BLD-3 | `game-build-pallet-blocks.webp` | 600 x 600 transparent | "A wooden pallet stacked with plain grey concrete blocks in a neat 3 x 3 x 2 stack, seen from the front and a little above; transparent background; no text." | the load his crane lifts (the game counts blocks, the picture never shows a number) | `game-e5-crane` (scale) |

## #9 The Great Heist Mystery (night-town reading) · owner: ADV-HEIST (lock `claude/claim-adv-heist`)
- **Reuse now:** `game-sky-night-1`, `-2`, `game-flight-night`, `game-lantern*.glb`, `game-lantern*-flat`, `game-harbour-tex-paving` (cobbles), `game-harbour-shul-front`, `game-e4-front-townhall`, `game-e4-caseboard`, `game-boy.glb`, `game-house-2.glb`, `game-shul-2.glb`.
- **Gap: none left here.** ADV-HEIST wrote GAME-HEIST-1 (glass maker, lighthouse lamp, night harbour title, boy with lantern sheet, glass shop, wet cobbles) for its own story, so HST-1..3 are struck.

| ID | File (art/pics/) | Size | Exact prompt | Placed as | Reference |
|---|---|---|---|---|---|
| ~~HST-1~~ STRUCK | `game-heist-pano-town.webp` | 1100 x 275 RGB | "A wide painted panorama of an old town at night: rooftops and chimneys, a lit shul window, a clock tower without numbers, warm street lanterns below, a deep blue sky with stars and a half moon; horizon about 60% down; edges nearly join; no text, no people." | sky dome | `game-sky-night-1` |
| ~~HST-2~~ STRUCK | `game-heist-clue-note.webp` | 600 x 400 transparent | "A folded paper note lying open, seen from above at a slant, the writing only soft grey lines (not readable); a little candle-wax drip on one corner; transparent background." | the clue he finds (the game puts the real sentence on it in live text) | `game-e4-caseboard` |
| ~~HST-3~~ STRUCK | `game-heist-empty-case.webp` | 600 x 600 transparent | "An old wooden display case with a glass front, its velvet stand empty (the treasure is missing), a small brass lock hanging open; warm lantern light; transparent background; no text, no people." | the scene of the mystery | `game-e4-front-townhall` (light) |

**How a row moves (MONDAY art rule):** OPEN (owner confirms and sends, with the reference pictures) → DELIVERED (Art Inbox, sha256) → READY TO PLACE (file in `art/` with a catalog row) → PLACED (commit + look at 1366 and 390). Emailed is not done; placed and seen is done.
