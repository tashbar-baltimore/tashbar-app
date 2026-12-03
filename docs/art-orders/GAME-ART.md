# Art orders: the game worlds (Games Sprint, ART AND SOUND seat)

Sent by email to the HoS's image account. Finished files arrive in the Drive folder "Tashbar Art Inbox". Until they come, the games use the stand-ins `game-boy` and `game-guide` (`docs/games/ART-KIT.md`); the real ones drop in by id.

## GAME-3D-1 (sent 2026-12-02): the game characters in 3D
Wanted: GLB (1 unit = 1 m, feet on y = 0, facing +z, parts or bones head, armL, armR, legL, legR; idle, walk, cheer and point animations if possible; under 3 MB). Fallback: a turnaround reference sheet (front, side, back, three-quarter), 1536 x 1024, white background.

1. `game-char-boy` (the player, every game): "A friendly, confident frum Jewish boy about 11 years old, stylized 3D animated-film look (bright, clean, not babyish), short dark hair, a navy knitted kippah, a white long-sleeved button shirt with tzitzis strings hanging at the sides, dark navy trousers, black sneakers. Standing in a relaxed T-pose. Warm, bright late-morning light. Plain white background. No text." OPEN
2. `game-char-guide` (the guide, every game): "A warm, kind rebbe in his fifties, stylized 3D animated-film look matching character 1, a neat grey-brown beard, a black fedora hat, a dark suit with a white shirt and no tie, black shoes, a gentle smile. Standing in a relaxed T-pose. Warm, bright late-morning light. Plain white background. No text." OPEN
3. `game-char-boy-2`, `game-char-boy-3` (duels and team games): "Two more frum Jewish boys in the same style as character 1, different faces, hair and builds (one shorter with light brown curly hair, one taller with black hair and glasses), each with a kippah, a long-sleeved shirt (light blue; white) with tzitzis, dark trousers. Relaxed T-pose. Plain white background. No text." OPEN

## GAME-TEX-1 (sent 2026-12-03 06:05 UTC from the school account, Gmail thread 1a23a78f4db0fefe): the painted surfaces of Look A (every game)
Why: the HoS picked **Look A, a real 3D world with painted surfaces** (2026-12-03; `docs/games/ART-BIBLE.md` on the G-KIT branch). Its rule 2: nothing drawn in code is ever seen as a plain coloured shape; every shape wears a painted texture. The game models now on main (`game-stone`, `game-rock` ...) are flat vertex colours, so the kit and every game need this one matching set. One order for every world, so nothing waits on art in the middle of a game (`GAME-KIT-PLAN.md` section 7).

**Style for every item (the same in all 26):** "hand-painted texture for a 3D game, warm painted animated-film style, soft even daylight, rich but calm colours, gentle brush detail, no harsh shadows baked in, no text, letters, numbers, symbols, faces or logos anywhere".
**Seamless:** every texture tiles with no seam left-right and top-bottom (we test it tiled 3 x 3); the far strips tile left-right only; each sky is two square halves that join edge to edge (`-1` left, `-2` right).
**How it is used:** ground and wall textures are seen from about 2-10 m away on 3D shapes, at 1366 x 768 and on a phone; one texture covers about 4 x 4 m.
**Library limits:** app-ready WebP at most 1,100 px wide and 200 KB, so every item is ordered as 1024 px squares (or halves); the original goes to `art/originals/`.

| # | File | What | Size | Used as | Prompt (after the style line) | Status |
|---|---|---|---|---|---|---|
| 1 | `game-tex-meadow` | meadow grass | 1024 x 1024 | ground texture, top down | "seamless tileable top-down meadow grass, short soft green grass with a few tiny clover leaves and small daisies, sunny Mountain Kingdom valley" | OPEN |
| 2 | `game-tex-trail` | mountain trail | 1024 x 1024 | ground texture | "seamless tileable top-down packed earth mountain trail, warm tan soil with small rounded pebbles and a few grass tufts at random" | OPEN |
| 3 | `game-tex-sand` | desert sand | 1024 x 1024 | ground texture | "seamless tileable top-down golden desert sand with soft wind ripples, warm late-morning light" | OPEN |
| 4 | `game-tex-snow` | packed snow | 1024 x 1024 | ground texture (Snowline, the peaks) | "seamless tileable top-down packed snow on a ski slope, soft blue-white with gentle ski-groomed lines and faint sparkle" | OPEN |
| 5 | `game-tex-water` | calm harbour water | 1024 x 1024 | water surface (moved in code) | "seamless tileable top-down calm clear harbour water, turquoise to deep blue, soft painted ripples and light glints, no boats, no reflections of objects" | OPEN |
| 6 | `game-tex-gravel` | railway ballast | 1024 x 1024 | ground texture (The Switch Yard) | "seamless tileable top-down grey-brown railway ballast gravel, small angular stones, a little dry grass between them" | OPEN |
| 7 | `game-tex-goldstone` | Golden City stone wall | 1024 x 1024 | wall texture, straight on | "seamless tileable warm golden limestone wall of large rough-cut blocks with soft cream mortar, like old Jerusalem stone in afternoon light, flat straight-on view" | OPEN |
| 8 | `game-tex-cobble` | cobblestone street | 1024 x 1024 | ground texture (the town, the station square) | "seamless tileable top-down old cobblestone street, rounded warm grey and tan stones, clean, no puddles" | OPEN |
| 9 | `game-tex-brick` | red brick wall | 1024 x 1024 | wall texture | "seamless tileable warm red-brown brick wall in neat rows, light mortar, a little gentle weathering, flat straight-on view" | OPEN |
| 10 | `game-tex-planks` | wooden planks | 1024 x 1024 | dock, bridge, platform deck | "seamless tileable weathered honey-brown wooden planks running left to right with visible grain and a few round nail heads, flat top-down view" | OPEN |
| 11 | `game-tex-rooftile` | clay roof tiles | 1024 x 1024 | roof texture | "seamless tileable terracotta clay roof tiles in overlapping curved rows, warm orange-red, flat straight-on view" | OPEN |
| 12 | `game-tex-slate` | slate roof | 1024 x 1024 | roof texture (station, observatory) | "seamless tileable blue-grey slate roof shingles in neat overlapping rows, flat straight-on view" | OPEN |
| 13 | `game-tex-plaster` | white plaster wall | 1024 x 1024 | wall texture (houses, the kitchen hall) | "seamless tileable warm off-white lime plaster wall, smooth with soft hand-trowelled marks, flat straight-on view" | OPEN |
| 14 | `game-tex-sandstone` | desert sandstone blocks | 1024 x 1024 | wall texture (desert worlds) | "seamless tileable sandstone wall of stacked rough blocks, warm orange-tan, flat straight-on view" | OPEN |
| 15 | `game-tex-granite` | mountain rock face | 1024 x 1024 | cliffs, rocks, the bridge piers | "seamless tileable grey granite mountain rock face with soft cracks and a few patches of pale green lichen, flat straight-on view" | OPEN |
| 16 | `game-tex-canyon` | red canyon rock | 1024 x 1024 | cliffs (canyon worlds) | "seamless tileable layered red canyon rock in soft horizontal bands of rust, orange and cream, flat straight-on view" | OPEN |
| 17 | `game-tex-bark` | pine bark | 1024 x 1024 | tree trunks | "seamless tileable pine tree bark, deep brown plates with warm reddish cracks, vertical, flat straight-on view" | OPEN |
| 18 | `game-tex-ice` | ice | 1024 x 1024 | ice floes, frozen channel (Harbour Pilot chapter 3) | "seamless tileable top-down pale blue sea ice with soft white cracks and a little snow dust" | OPEN |
| 19 | `game-tex-rope` | rope | 1024 x 128 | rope bridges, mooring lines, crane cables (tiles along its length) | "seamless left-to-right tileable strip of thick twisted natural hemp rope seen from the side, on a plain flat grey background" | OPEN |
| 20 | `game-tex-brass` | polished brass | 1024 x 1024 | telescope, gauges, lamps, train fittings | "seamless tileable softly polished warm brass metal surface with gentle brushed lines, flat straight-on view" | OPEN |
| 21 | `game-sky-day-1`, `-2` | clear day sky | 2 x 1024 x 1024 | the sky dome (wraps 360 degrees) | "a wide 360-degree panoramic painted sky, bright blue at the top fading to pale near the horizon, a few soft white fair-weather clouds, no ground, no sun disc; the right edge of the right half joins the left edge of the left half" | OPEN |
| 22 | `game-sky-gold-1`, `-2` | golden afternoon sky | 2 x 1024 x 1024 | the sky dome | "as item 21, a warm golden late-afternoon sky with peach and soft gold clouds" | OPEN |
| 23 | `game-sky-dusk-1`, `-2` | dusk sky | 2 x 1024 x 1024 | the sky dome (calm, never dark or scary) | "as item 21, a calm blue-violet dusk sky with a warm orange glow low on one side and the first few stars high up" | OPEN |
| 24 | `game-sky-night-1`, `-2` | starry night | 2 x 1024 x 1024 | the sky dome (The Star Chart) | "as item 21, a clear deep-blue night sky full of small natural stars and a faint soft band of the Milky Way, no moon, no shapes drawn between stars" | OPEN |
| 25 | `game-far-peaks-1`, `-2` | far mountain range | 2 x 1024 x 256 | far layer, a ring around the world | "a far-away range of snowy mountain peaks in soft blue haze, seen from the side, on a plain flat white background (we cut it out); the two halves join left to right" | OPEN |
| 26 | `game-far-mesas-1`, `-2` | far desert mesas | 2 x 1024 x 256 | far layer (desert worlds) | "a far-away row of flat-topped desert mesas and buttes in warm orange haze, seen from the side, on a plain flat white background; the two halves join left to right" | OPEN |

**Checklist on arrival (each item):** matches its line · no text, symbols or faces · tiled 3 x 3 with no visible seam (`node tools/game-art/tile-check.js <file>`: seam score under 1.5) · the colours sit with the others (one world, one style) · WebP at most 1,100 px and 200 KB in `art/pics/`, original in `art/originals/`, catalog row (licence: "made for Tashbar Baltimore with an AI image tool, owned by the school"). Then mark the line DONE here.
