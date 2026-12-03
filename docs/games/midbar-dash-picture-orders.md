# Midbar Dash · picture orders

How this works (`docs/games/` is the game's own folder of notes; rules: `art/README.md`, `docs/HANDOFF-PICS.md`): the builder writes each order here, sends it by email to the HoS's image account (the address is **not** written in the repository), checks the inbox every hour, checks every picture that arrives zoomed in against its order and the picture rules, and adds it to `art/` (original + app-ready WebP, at most 1,100 px wide and 200 KB, wide scenes sliced) with a catalog row in the same pull request. ★ = ask for 2–3 versions and pick the best. Until a picture arrives the game draws a clean stand-in in code, never a broken image.

## One style, every picture
Rich, glowing, painterly 2D game art at the level of a top mobile game: golden-hour light, soft rim light, depth and haze, warm saturated color, clean readable shapes, expressive friendly faces.

## The cast: the Midbar Zoomers (made only for this game; the HoS may rename them)
- **Yehuda** (9): the leader; tall, dark straight hair, navy kippah, always pointing the way.
- **Ari** (8): the fastest; sandy-blond hair, freckles, big grin, sneakers with bright laces.
- **Mendel** (8): the thinker; round glasses, black curly hair, peyos.
- **Tzvi** (7): the smallest and bravest; reddish-brown hair, gap-toothed smile, tzitzis a little too big for him.
- **Zeidy Shlomo**: white beard, black hat, kind eyes; waves from the camp and cheers at the end of a run.
Order #0 is the reference for every later picture of them.

## The line at the end of every prompt
> Boys and men only. Modest frum clothing: kippah and tzitzis for boys. No words, letters, numbers, symbols or writing anywhere, including signs, clocks, books and banners. No crosses or cross shapes (watch window bars and fences), no domes, arches or symbols of other religions. No animals that are not kosher. No pet dogs. No watermark.

(The gate is a sandstone *gateway*, two pillars and a flat lintel, not a curved arch, so it never reads as a religious arch.)

## Order 1 (sent 2026-11-30) · status: LIVE (21 of 22), 1 REDO
| # | File | Use, size | Prompt (the line above is added to every one) |
|---|---|---|---|
| 0★ | `dash-cast-zoomers` | Cast reference, 1920×1080 (landscape 16:9), **first** | Rich, glowing, painterly 2D game art at the level of a top mobile game. Character reference sheet: four Jewish boys standing side by side, full body, front view, on a plain light cream background, each clearly different: Yehuda (9), the tallest, dark straight hair, navy kippah, pointing ahead with a confident smile; Ari (8), sandy-blond hair, freckles, a big grin, running sneakers with bright orange laces; Mendel (8), round glasses, short black curly hair, short peyos, a thoughtful smile; Tzvi (7), the smallest, reddish-brown hair, a gap-toothed smile, tzitzis a little too big for him. All wear kippahs, tzitzis, long modest pants and short-sleeve button shirts in different soft colors. Behind them, a kind grandfather, Zeidy Shlomo: white beard, black hat, dark coat, kind eyes, waving. Soft rim light, clean readable shapes. |
| 1★ | `dash-title` | Title screen, 1920×1080 | Same style and the same four boys from the cast sheet. A golden sunrise over a wide desert valley; on the far side, the camp of Klal Yisrael: rows of simple woven tents glowing warm in the first light. A winding sandy path leads from the front of the picture toward the camp. The four boys stand at the start of the path in running poses, ready to race, excited faces. Lots of open sky in the top third (the game writes its title there). Depth, haze, warm light. |
| 2★ | `dash-yehuda-sheet` | Runner sheet, 2048×512, transparent or plain white | Same style. Yehuda from the cast sheet (tallest, dark straight hair, navy kippah, tzitzis). Seen from behind and a little from above (three-quarter back view), running away from us into the picture; four evenly spaced full-body poses in one row, the same size, not overlapping: 1 running mid-stride, 2 jumping with knees up, 3 stumbling forward with arms out (a small trip, not hurt), 4 cheering with both arms up (may turn to face us, smiling). *(Changed from side view by a follow-up email the same day: the game runs behind the boy.)* Plain background, no ground, no shadow. |
| 3★ | `dash-ari-sheet` | Runner sheet, 2048×512 | The same as #2, for Ari (sandy-blond hair, freckles, big grin, bright orange laces). |
| 4★ | `dash-mendel-sheet` | Runner sheet, 2048×512 | The same as #2, for Mendel (round glasses, black curly hair, peyos). |
| 5★ | `dash-tzvi-sheet` | Runner sheet, 2048×512 | The same as #2, for Tzvi (smallest, reddish-brown hair, gap-toothed smile, tzitzis a little too big). |
| 6 | `dash-w1-sky` | World 1 back layer, 2048×1024, left and right edges match so it can repeat | Same style. Only sky: a sunrise sky over a desert oasis, warm peach, gold and soft blue, a few soft clouds. No ground, no people. |
| 7 | `dash-w1-far` | World 1 layer, 2048×512, transparent above the mountains, edges match | Same style. Distant soft purple-pink desert mountains in morning haze along the bottom half, sky area left empty and transparent (or plain white). |
| 8 | `dash-w1-mid` | World 1 layer, 2048×512, transparent above, edges match | Same style. A middle row of date palms around a small blue oasis pool and a few simple woven tents, lit by sunrise, along the bottom; nothing above them (transparent or plain white). No people, no animals. |
| 9 | `dash-w1-near` | World 1 layer, 2048×384, transparent above, edges match | Same style. Close foreground: warm sandstone rocks, small desert plants and grasses along the bottom edge only. |
| 10 | `dash-w2-sky` | World 2 back layer, 2048×1024, edges match | Same style. Morning sky seen from inside a red canyon: warm gold light from above, soft blue at the top. No ground. |
| 11 | `dash-w2-far` | World 2 layer, 2048×512, transparent above, edges match | Same style. Far canyon walls of glowing red and orange rock in soft haze along the bottom half. |
| 12 | `dash-w2-mid` | World 2 layer, 2048×512, transparent above, edges match | Same style. Nearer canyon cliffs with layered red stone, sunlit edges, a feeling of big echoing space. |
| 13 | `dash-w2-near` | World 2 layer, 2048×384, transparent above, edges match | Same style. Close foreground: red boulders and small desert shrubs along the bottom edge only. |
| 14 | `dash-path` | Ground tile, 1024×1024, top and bottom edges match so it repeats | Same style. Seen from above at a low angle: a wide sandy desert path divided into three clear lanes by two lines of small flat pebbles. Warm morning light, gentle footprints in the sand. |
| 15★ | `dash-gate` | Gate, 1024×1024, transparent or plain white | Same style. A carved sandstone gateway seen from the front: two thick square pillars and a flat stone beam across the top, with one smooth, completely blank, flat light panel in the middle of the beam (the game writes on it). Warm light, soft shadows. Nothing written or carved on it. |
| 16★ | `dash-gate-gold` | Gate, 1024×1024 | Exactly the same gateway as #15, glowing gold with a soft golden light around it, the same blank panel. |
| 17 | `dash-stones` | Stepping stones, 2048×512, transparent or plain white | Same style. Four flat round stepping stones in a row, seen from slightly above, each with a smooth blank top. |
| 18 | `dash-fx` | Effects sheet, 2048×512, transparent or plain black | Same style. Four separate effects in a row: a burst of gold light, a cluster of small sparkles, a soft blue-and-gold glowing ring (a shield), and a small puff of desert dust. |
| 19 | `dash-map` | World map, 1920×1080 | Same style. A top-down painted map of a winding desert trail that goes from a sunrise oasis on the left, through a red canyon, over rope bridges, across dunes, past a spring with flowers, to the camp of tents at golden hour on the right. Along the trail, round blank stone markers (no numbers). |
| 20★ | `dash-end` | End screen, 1920×1080 | Same style and the same four boys and Zeidy Shlomo from the cast sheet. The camp of tents at sunset, warm orange and pink sky with the first stars; the four boys celebrating, jumping and cheering; Zeidy Shlomo smiling and clapping in front of a tent. Open sky in the top third. |
| 21 | `dash-card` | "How to do it" card background, 1024×768 | Same style. A warm parchment card with soft rounded edges and a gentle golden glow, completely blank. Plain background around it. |

Sent 2026-11-30 from the developer@ account; follow-up the same day changed #2–5 to a back view.

## What arrived (2026-11-30, 15:40–15:52 UTC: the 22 pictures plus 9 alternates)
Checked by eye against the order and the picture rules (boys and men only, modest frum dress, no writing, no crosses or other religions' symbols, no animals). The HoS said not to hold the game for picture checks ("use"), so they went straight in. The first version of each ★ picture is used; the alternates stay in the email.

| # | File | Status | Notes |
|---|---|---|---|
| 0 | dash-cast-zoomers | LIVE (library: the cast reference) | Four clearly different boys and Zeidy Shlomo; matches the cast notes. Ari's sneakers have a small swoosh-like mark (no brand name). |
| 1 | dash-title | LIVE, title screen | |
| 2–5 | dash-yehuda/ari/mendel/tzvi-sheet | LIVE, the runner | Back view as asked. The poses are not evenly spaced, so the game cuts each pose from its measured box (`FRAMES` in data.js). One run pose only: the game adds a running bob. |
| 6–13 | dash-w1-*, dash-w2-* | LIVE, the world layers | The cut-outs of the far and middle layers had a red and yellow fringe; cleaned when converted (the original keeps it). |
| 14 | dash-path | in the library, not used yet | A top view; the game's path is drawn in perspective in code. |
| 15–16 | dash-gate, dash-gate-gold | LIVE, the gates | Fringe cleaned. Stretched by its middle (nine-slice) so the pillars keep their shape. |
| 17 | dash-stones | in the library, for World 3 (Slide-and-blend) | |
| 18 | dash-fx | **REDO** | The four effects came with solid backgrounds and heavy red and yellow fringes. The game keeps its effects drawn in code. Ask again: transparent PNG, nothing behind the effects. |
| 19 | dash-map | LIVE, the level map background | |
| 20 | dash-end | LIVE, end screen | |
| 21 | dash-card | LIVE, the "How to do it" card | Cropped to the card. |

## Order 2 (sent 2026-11-30, part 2: "over the top, high end, much more glossy") · status: LIVE (16 of 16)
Sent by email to the HoS's image account (address not written here) from the 00@ school account; replies came to that inbox. Every prompt ended with the line above; transparent pictures were asked with "fully transparent background, clean soft edges, nothing behind it"; the effects sheet on plain black (it is added onto the game as light).

| # | File | Use, size | Prompt (short; the full text is in the email) |
|---|---|---|---|
| 1–4 | `dash-run-yehuda/ari/mendel/tzvi` | Run cycle, 2560×1024, 5×2 cells of 512, transparent | The boy from behind, 10 frames of one smooth stride, same size and ground line in every cell |
| 5–8 | `dash-moves-yehuda/ari/mendel/tzvi` | Moves, 3072×512, 6 cells, transparent | Lean left, lean right, take-off, in the air, landing (from behind), cheering to us |
| 9 | `dash-plaques` | Answer plaques, 2048×512, transparent | Blank carved plaques: sandstone, polished gold, glowing gold |
| 10 | `dash-props-oasis` | Beside the path, World 1, 2560×512 | Tall date palm, short date palm, woven tent, sandstone rock, desert grass, green shrub |
| 11 | `dash-props-canyon` | Beside the path, World 2, 2560×512 | Red rock pillar, red boulder, pile of stones, dry bush, flowering shrub, leaning slab |
| 12 | `dash-sky-fx` | Moving clouds, 2048×512 | Four soft sunlit clouds |
| 13 | `dash-fx` | Effects (REDO of order 1 #18), 2048×512, plain black | Gold burst, sparkles, blue-and-gold ring, gold orb |
| 14 | `dash-zeidy` | End screen, 2048×512 | Zeidy Shlomo: hands together, waving high, waving to the side, clapping |
| 15 | `dash-tablet` | Meet screen, 1024×768 | Blank sandstone tablet with a carved rim |
| 16 | `dash-markers` | Level map, 2048×512 | Stone level markers: plain, glowing, gold, grey |

### What arrived (2026-11-30, 17:27–17:35 UTC: all 16)
Checked zoomed in, on a coloured background, against the order and the picture rules: boys and men only, modest frum dress (kippah, tzitzis; Zeidy in hat, coat and beard), no writing, letters or numbers, no crosses or other religions' symbols (the tent rug has a plain geometric border), no animals, nothing that gives an answer away. The cut-outs have clean edges this time (no red or yellow fringe). The HoS said not to hold the game for picture checks, so they went straight in.

| # | File | Status | Notes |
|---|---|---|---|
| 1–4 | dash-run-* | LIVE, the runner's stride | The boys wear white shirts and dark trousers here (order 1's sheets had coloured shirts), so the game uses ONLY the order 2 sheets once they are loaded (run, lean, jump, land and cheer all match). The artist drew Yehuda's and Tzvi's second half-stride as mirrored frames. App-ready: each row of five frames is one slice, cropped to the boy, scaled to 62.5% (`SHEETS` in data.js). |
| 5–8 | dash-moves-* | LIVE: lean, take-off, air, landing, stumble (landing pose with a wobble), cheer; the cheer is also the runner's picture on the title tiles and the map | |
| 9 | dash-plaques | LIVE, the answer plaques (stretched by their middle so the rim keeps its shape) | |
| 10–11 | dash-props-* | LIVE, beside the path at their depth (`PROPS` in data.js) | |
| 12 | dash-sky-fx | LIVE, clouds drifting across the sky | |
| 13 | dash-fx | LIVE: the gold burst when a gate opens and in the Gold Rush, the ring at 5 in a row, the light orbs | |
| 14 | dash-zeidy | LIVE, waving on the end screen (the end picture is shifted so its painted Zeidy is off screen: one Zeidy at a time) | |
| 15 | dash-tablet | LIVE, the meet screen's stone tablet | |
| 16 | dash-markers | LIVE, the trail map | |
| (order 1) | dash-path | now LIVE: the path in true perspective | |

## Order 3 (sent 2026-11-30, "make it a 5" and the worlds) · status: LIVE (12 of 12)
Sent the same way as order 2 (12 pictures: dunes for Worlds 1/2/4, a camp-props sheet, the stars, a title banner, World 3's sky, far, middle and near layers, the plank-bridge path, bridge props, light streaks). All 12 arrived 2026-11-30 (20:29 UTC).

| # | File | Status | Notes |
|---|---|---|---|
| 1–2 | dash-w1-dunes, dash-w2-dunes | LIVE, a dunes layer behind the oasis / canyon / Tricky Dunes | Colour fringe cleaned when converted (the original keeps it). |
| 3 | dash-props-camp | LIVE (all 6 things), Chumash Camp | **The rugs are in (HoS 2026-12-01: "Allow the banner and rugs ... It's only explicit religious things that are a problem").** Before that they were left out: the red rug's stepped-diamond pattern could read as a cross shape (picture rule: no crosses or cross shapes). Asked the HoS. |
| 4 | dash-stars | in the library, for the end screen next | Fringe cleaned. |
| 5 | dash-banner | LIVE behind the title (HoS allowed it 2026-12-01; fringe cleaned) | Before that it was not added: Its carved stone ends have pointed-arch windows (picture rule: no arches or symbols of other religions). Asked the HoS: allow as a one-time exception, or redo without the windows. |
| 6–9 | dash-w3-sky/far/mid/near | LIVE, Blending Bridge's river gorge | Fringe cleaned. |
| 10 | dash-bridge-path | LIVE, World 3 runs on a plank bridge over the river | |
| 11 | dash-props-bridge | LIVE, beside the bridge | Fringe cleaned. |
| 12 | dash-run-dust | in the library (light streaks) | On black, added as light. |

## Order 4 (sent 2026-11-30, after the second fresh review: "Worlds 4-6 reuse World 1's look") · status: LIVE (14 of 14), arrived 2026-12-01
Sent the same way as order 3 (14 pictures): sky, far, middle and near layers for World 4 Tricky Dunes (wind-carved dunes, late afternoon), World 5 Siddur Springs (spring pools between sandstone ledges, morning) and World 6 Chumash Camp (the great camp of plain woven tents at dusk, lanterns); `dash-finale` (Zeidy Shlomo welcomes the four Zoomers at the camp, the trail of light behind them) for the end of World 6; `dash-level-stones` (four blank carved level stones: plain, glowing rim, gold ring, not open) for the map. The prompts warn about cross shapes in rug patterns this time.
All 14 arrived 2026-12-01 and were checked against the order and the picture rules (no people in the scenery; the finale shows Zeidy Shlomo and the four boys, modest, kippah and tzitzis, the same cast; no writing; no religious symbols). Fringes and haze bands cleaned when converted. In the game: World 4 (`dunes`), World 5 (`springs`, new look) and World 6 (`camp`) stand in their own places, with their own light; the finale screen uses `dash-finale`; the level stones are in the library for the map.

## Order 5 (sent 2026-12-01, "a lot more scenery") · status: ARRIVED 2026-12-01, in the library
20 pictures: a second area for every world (far, middle and near layers, plus a midday sky and a twilight sky): `dash-w1b-*` the date grove, `dash-w2b-*` the canyon narrows, `dash-w3b-*` the waterfall gorge, `dash-w4b-*` the twilight ridge (with `dash-w4b-sky`), `dash-w5b-*` the palm stream, `dash-w6b-*` the road of tents, `dash-sky-noon`. No people or animals; no religious symbols or buildings of worship. When they arrive: check each against the picture rules, add to `art/` with catalog rows and to `ART` in data.js; the game uses them by itself (`AREAS` in game.js).

### What arrived (2026-12-01: all 20)
Checked each against the order and the picture rules: no people or animals, no writing, no religious symbols or buildings of worship. Converted like order 4: transparent layers with the colour fringe cleaned, skies opaque, two slices each (`-1`, `-2`).

| # | File | Status | Notes |
|---|---|---|---|
| 1–3 | dash-w1b-far/mid/near (date grove) | in the library | Fringe cleaned; a thin stray line along the top of the near layer removed. Plain clay jars, a stone well. |
| 4–6 | dash-w2b-far/mid/near (canyon narrows) | in the library | Fringe cleaned. |
| 7–9 | dash-w3b-far/mid/near (waterfall gorge) | in the library | Fringe cleaned; top-edge line removed from the middle layer. A rainbow in the waterfall mist. |
| 10–12 | dash-w4b-far/mid/near (twilight ridge) | in the library | Fringe cleaned; top-edge line removed from the near layer. |
| 13 | dash-w4b-sky | in the library | Opaque. A thin crescent moon and scattered stars (nature, not a symbol). |
| 14–16 | dash-w5b-far/mid/near (palm stream) | in the library | Fringe cleaned; top-edge lines removed from the middle and near layers. |
| 17–19 | dash-w6b-far/mid/near (road of tents) | in the library | Fringe cleaned; top-edge line removed from the near layer. Plain woven tents, striped cushions, lanterns. |
| 20 | dash-sky-noon | in the library | Opaque. |

Next: add them to `ART` in data.js; the game uses them by itself (`AREAS` in game.js).

## Order 6 (sent 2026-12-01, the camel ride) · status: ARRIVED 2026-12-01, in the library
5 pictures: `dash-camel-run` (the camel running away from us, 6 frames, a plain striped saddle blanket, nobody on it) and `dash-ride-<runner>` for each of the four boys (sitting astride seen from behind: holding on, cheering). Until they arrive the camel is drawn in code (`camelTex` in game.js) and the boy rides in his cheering pose.

### What arrived (2026-12-01: all 5)
Checked against the order and the picture rules: the four boys are the same cast as orders 1–2, modest, kippah and tzitzis; the blanket is plain stripes (blue, gold, red), no crosses; no writing.

| # | File | Status | Notes |
|---|---|---|---|
| 1 | dash-camel-run | in the library | 6 frames. The white glow around the camel removed and the fringe cleaned. Stored like the `dash-moves-*` sheets: all frames cropped to one box, scaled to 0.625, frames 1–3 in slice 1 and 4–6 in slice 2; each frame 141 × 292 (camel about 284 tall), joined sheet 846 × 292. |
| 2–5 | dash-ride-yehuda/ari/mendel/tzvi | in the library | 2 frames each (holding on, cheering), fringe cleaned. Slice 1 is holding on, slice 2 is cheering. Frame sizes: Yehuda 228 × 290, Ari 233 × 291, Mendel 238 × 293, Tzvi 220 × 291 (each boy about 286 tall). |

Next: add them to `ART` in data.js (`'dash-camel-run': 2`, `'dash-ride-<runner>': 2`) and use them in place of `camelTex`.

## Order 7 (sent 2026-12-01 night, "as much graphics and pictures as you can, as much movement, as much variety") · status: ARRIVED 2026-12-01, in the library
20 pictures, sent the same way: the walls the doors stand in (`dash-wall-stone`, `dash-wall-red`, `dash-wall-wood`, seamless tiles), what is behind the doors (`dash-door-rooms`: a treasure room and a spring garden for the right door, a dusty storeroom and an empty room for a wrong one), animals for movement (`dash-gazelle-run` 6 frames, `dash-hawk-fly` 6 frames, `dash-critters` 6 small desert animals, `dash-birds` 4 flocks), `dash-treasure` (chest closed and open, lantern, water skin, scroll, golden key), the Great Gates of Worlds 1–3 (`dash-great-gate-1/2/3`), a big opening picture for every world (`dash-open-w1` … `w6`, 1920×1080), and the storm (`dash-sandstorm`, `dash-storm-near`). No people in any of them; no writing; no religious symbols. Until they arrive the game draws walls, rooms and birds in code; each picture is used as soon as it is in the art library.

### What arrived (2026-12-01: all 20)
Checked each against the order and the picture rules, zoomed on a coloured background: no people, no writing (the plates above the doors of the three Great Gates are blank), no religious symbols, crosses, statues or carved faces (round arches and plain banners and flags only). Every file came at the ordered size. Converted with nothing cropped or scaled: the slices joined are exactly the ordered size, so the game can cut them on its grid. Transparent pictures had the colour fringe and the faint haze cleaned; the two storm pictures kept their soft see-through edges.

| # | File | Status | Notes |
|---|---|---|---|
| 1 | dash-wall-stone | in the library | 2048 × 512, 2 slices of 1024. The faint white haze in the sky area removed. The left and right edges join with no break, but the artist blended the join: two copies side by side show a smudged block about 100 px wide at the join. |
| 2 | dash-wall-red | in the library | 2048 × 512, 2 slices. Joins with no break; the join is a mirrored, slightly smudged stretch of rock. |
| 3 | dash-wall-wood | in the library | 2048 × 512, 2 slices. Joins with no break, but the pointed log tops are doubled and ghosted for about 150 px at the join (easy to see). A redo with a true repeating log pattern would fix it. |
| 4 | dash-door-rooms | in the library | 2048 × 768, opaque, 2 slices of 1024 (cells 1–2, 3–4). Treasure room, spring garden, dusty storeroom with sand pouring in, empty stone room with a tumbleweed; nothing frightening. |
| 5 | dash-gazelle-run | in the library | 3072 × 512, 3 slices of 1024 (2 frames each). |
| 6 | dash-hawk-fly | in the library | 3072 × 512, 3 slices of 1024. |
| 7 | dash-critters | in the library | 3072 × 512, 3 slices. A small stray patch of sand under the lizard cell removed. |
| 8 | dash-birds | in the library | 2048 × 512, 2 slices of 1024 (2 cells each). Tiny far birds in each flock. |
| 9 | dash-treasure | in the library | 3072 × 512, 3 slices. A pale square glow behind some objects removed. The scroll has no writing. |
| 10–12 | dash-great-gate-1/2/3 | in the library | Full 2048 × 1024 (not scaled down), 2 slices of 1024 × 1024 each. Plates blank. Gate 3 has a short plank bridge with rope rails in front of it. |
| 13–18 | dash-open-w1 … w6 | in the library | 1920 × 1080, opaque, 2 slices of 960. They look upscaled: soft, with little fine detail when seen full screen. No people. The fort in w3 is stone, not wood. |
| 19 | dash-sandstorm | in the library | 2048 × 1024, 2 slices. Soft edges kept. |
| 20 | dash-storm-near | in the library | 2048 × 512, 2 slices. Soft and see-through (greyish on a dark background). The band thins to almost nothing at the left and right ends, so a gap shows at the join when it repeats. |

Also added to `ART` in data.js; the game uses each picture when its code draws it.

## Order 8 (sent 2026-12-01, for the 3D game: "let's sink all of our focus into the 3D games") · status: SENT, waiting

**2026-12-02 follow-up (HoS: ChatGPT says 10 of 18 need redoing):** a reply in the same email asked for everything done or close to be sent now, and the hard ones in easier pieces: each boy's moves as 4 strips of 4 poses (`dash-act-<boy>-a/b/c/d.png`, 2048 x 512, Ari first), Zeidy as 4 single pictures (`dash-zeidy-lantern/welcome/point/clap.png`), textures need not be seamless (we fix the edges), ground bits may come as `dash-bit-1..8.png`, the bridge break and light bursts may be skipped (made in code). The game must accept either the old sheet names or these.
18 pictures: each boy's 16 moves for 3D (`dash-act-yehuda/ari/mendel/tzvi`: turning left and right, sliding, knocked back, sitting dazed, getting up, dusting off, pointing; running toward us, cheering, jumping for joy, waving, thumbs up, catching an orb, balancing on the bridge), `dash-act-zeidy` (lantern, welcome, pointing, clapping), seamless textures for the 3D world (`tex-sandstone`, `tex-redrock`, `tex-planks`, `tex-sand`, `tex-path`, and the doors `tex-door-wood`, `tex-door-stone`), `dash-ground-bits` (8 small things on the sand), and the big moments (`dash-bridge-break` 6 frames, `dash-lantern-night`, `dash-waterfall`, `dash-camp-gate`, `dash-light-burst`).

## Order 9 (sent 2026-12-02, the Oasis Palace: "you should request a much nicer castle") · status: ARRIVED 2026-12-03, all 5 in the library
All 5 checked against the order and the picture rules (no people, no writing, no domes or arches, no symbols). App-ready slices: the gateway and palace front have the sky and the opening cut out, the chest sheet its plain background, so the 3D palace shows through. Used in the 3D game: gateway, palace front (each world in its own jewel colour), treasure room as the far wall, the chest (closed, then open when the letters come), the fortress story behind World 1's story card.
5 pictures for the end of every level (he rides through the last wall into the palace, all the way to the treasure room): `dash-palace-front` (2048 x 1024, straight on, tall rectangular open doorway glowing), `dash-palace-gateway` (2048 x 1024, the outer wall with a two-pillar flat-lintel gateway), `dash-treasure-room` (2048 x 1024, inside, the raised step left empty for the chest), `dash-chest-sheet` (2048 x 1024, the chest closed and open with light pouring out), `dash-fortress-story` (1920 x 1080, the opening story: wall after wall leading to a palace). Until they arrive the game builds the palace, the treasure room and the chest in code (moments.js `palaceGroup`, `chestBig`).
