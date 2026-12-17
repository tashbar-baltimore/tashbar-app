# Order GAMES-SKY-5 (2026-12-17) · status: ALL 5 RECEIVED 2026-12-17 13:22 UTC, brought into art/ by the picture check (game-sky-houses, -lamps, -crystal, -eagle-1/-2, -peaks); sent ~07:00 UTC (seat 2G2), Gmail thread 1a282b8bb0c7a566

For: **The Sky Bridges 2.0** (`v2/app/games/sky-bridges/`), seat 2G2. RULES 17: every person and thing in a game is a real picture;
code draws only movement, light and effects, and 3D shapes covered by real-picture textures. After GAMES-SKY-4 the last stand-ins are
shared library 3D models: the village houses, the lamp posts, the crystal, the eagle and the far snowy peaks. This kit replaces them with
painted cut-outs in the same look as GAMES-SKY-4 (the mill, the well and the market stalls stay: they are shapes with picture textures).

**Every item:** "a warm stylized 3D animated-film painting, soft daylight from the left, clean painted edges, on a truly transparent
background, PNG", the same look as `art/pics/game-sky-pines-*.webp` and `game-sky-rocks-*.webp` (GAMES-SKY-4). Each item centred in
its own equal cell, standing on the same line near the bottom of the cell, nothing crossing into the next cell.
No text, letters, numbers or symbols. No people.

| # | File | Used as | Size | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `game-sky-houses` | the village houses on the islands and at the market | 1536 x 512, 3 cells of 512 x 512 | three small village cottages seen from the front at a slight angle: 1) white plaster walls, a red tiled roof, a chimney, a wooden door, warm-lit windows; 2) a cottage of grey stones with a dark slate roof and a round window; 3) a timber cottage with a wooden porch and a mossy roof. Each with a small grassy patch at its foot |
| 2 | `game-sky-lamps` | the lamp posts by the roads and the market lamps the crystals light at the end | 1024 x 512, 2 cells of 512 x 512 | an old-fashioned iron lantern on a carved wooden post, side view: 1) the lantern dark and unlit, glass clear; 2) the same lantern lit, a warm golden glow inside it |
| 3 | `game-sky-crystal` | the crystal he earns for a fast streak | 1024 x 512, 2 cells of 512 x 512 | a single magical blue crystal with clean facets, floating, pointed top and bottom: 1) calm, soft blue; 2) the same crystal shining bright with a pale halo |
| 4 | `game-sky-eagle` | the eagle that flies over the road (the gear prize) | 2048 x 512, 4 cells of 512 x 512 | a golden eagle in flight, side view facing RIGHT, the same bird in every cell: 1) wings high; 2) wings level, gliding; 3) wings low; 4) wings level, head turned toward the viewer |
| 5 | `game-sky-peaks` | the far snowy mountains behind the islands | 2048 x 512 | a long range of tall sharp snowy mountain peaks in soft blue haze, far away, the bottom fading into cloud; transparent above the peaks |

**Rules for every item:** no words, letters, numbers or symbols; no logos or watermarks; no crosses, X shapes or other religions'
symbols; no people.

**When they arrive** (Drive "Tashbar Art Inbox", issue #1489): check each against its line above and the picture rules; add it to `art/`
with a catalog row (`art/README.md`); split the sheets in halves for the 1,100 px limit as in GAMES-SKY-4; in `world.js` the house,
lantern, crystal and eagle models become painted cut-outs (camera-facing panels like `pinePanel`), the lit lamp cell swaps in when the
finale lights the lamps, the eagle flaps by cycling cells 1-3, and the peaks become a painted band behind the islands. Then the
Stand-ins list in the HANDOFF is cleared.
