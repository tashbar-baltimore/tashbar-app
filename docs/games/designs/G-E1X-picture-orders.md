# G-E1X The Harbour Pilot · picture orders

Orders go by email to the HoS's image account (the address is not written in the repository). Finished art arrives in the Drive folder "Tashbar Art Inbox"; every item is checked against its order and the picture rules (docs/HANDOFF-PICS.md) before it goes into art/ with a catalog row.

Why: three fresh art directors in a row (reviews 19, 20, 21) scored the look 2, first for the people: box-bodied 3D stand-ins. Art Bible rule 7: people are painted sheets on billboards, never 3D stand-ins. Code cannot paint them.

## Style for every item in this order
- Painted storybook look that matches the game's painted textures (Look A, docs/games/ART-KIT.md): soft brush texture, warm colours, clean shapes, friendly faces.
- ONE figure (or one group) on a fully TRANSPARENT background (PNG with alpha), cut out cleanly, no ground, no cast shadow, no frame.
- Seen from a little above (about 30 degrees down), because the game camera looks down into the locks.
- Light: a warm low sun from the left (Erev Shabbos afternoon).
- Portrait, 1024 px tall, the figure filling the height with a small margin.
- Boys and men only. Boys: kippah and tzitzis, neat short hair. Men: beard, black hat or cap, modest dark clothes. No text, letters, numbers, logos or symbols anywhere.

## The harbour cast (keep them the same in every picture)
- Yossi the pilot: 11, dark hair, navy kippah, navy short coat over a white shirt, tzitzis showing.
- Reb Shimon the stall keeper: grey beard, black hat, grey apron over a dark vest.
- The townsmen: bearded men in black hats and long dark coats.
- The dock men: bearded men in flat caps, rolled sleeves, dark trousers.

## Order 1 (2026-12-14) · status: ARRIVED (all 10, 03:40 UTC; checked, in art/ and the catalog)
| # | File name | Screen and use | Size | Exact prompt |
|---|---|---|---|---|
| 1 | game-harbour-pilot-back.png | The Harbour Pilot: Yossi standing at the stern of his boat, seen from behind; billboard on the boat | 1024 px tall | Painted storybook illustration, transparent background: an 11-year-old frum boy with dark hair and a navy kippah, navy short coat, white shirt, tzitzis, standing seen from behind and a little above, hands forward as if on a ship's wheel, warm low sun from the left, clean cut-out, no ground, no text |
| 2 | game-harbour-pilot-front.png | Finale: Yossi on the shul steps, waving | 1024 px tall | The same boy as item 1 (same face, hair, navy kippah, navy coat), seen from the front and a little above, smiling and waving one hand, transparent background, warm low sun from the left, clean cut-out, no text |
| 3 | game-harbour-keeper.png | Stall keeper behind each market stall | 1024 px tall | Painted storybook illustration, transparent background: a kind frum man with a grey beard, black hat, grey apron over a dark vest, standing three-quarter view from a little above, both hands resting forward at counter height, warm low sun from the left, clean cut-out, no text |
| 4 | game-harbour-man-walk.png | Townsmen walking on the quays | 1024 px tall | Painted storybook illustration, transparent background: a bearded frum man in a black hat and long dark coat walking, side view from a little above, warm low sun from the left, clean cut-out, no text |
| 5 | game-harbour-men-group.png | Finale: the men welcoming him on the shul steps | 1024 px tall, about 1400 px wide | Painted storybook illustration, transparent background: five bearded frum men in black hats and long dark coats standing together, facing the viewer from a little above, two of them waving in welcome, warm low sun from the left, clean cut-out, no ground, no text |
| 6 | game-harbour-docker.png | Crane Docks: a dock man with a crate | 1024 px tall | Painted storybook illustration, transparent background: a bearded frum dock worker in a flat cap and rolled sleeves carrying a wooden crate on one shoulder, three-quarter view from a little above, warm low sun from the left, clean cut-out, no text |
| 7 | game-harbour-boy-rope.png | A younger boy on the quay holding a rope coil | 1024 px tall | Painted storybook illustration, transparent background: an 8-year-old frum boy with a kippah and tzitzis holding a coil of rope, three-quarter view from a little above, warm low sun from the left, clean cut-out, no text |
| 8 | game-harbour-pilot-back-winter.png | Ice Channel: Yossi at the stern in winter | 1024 px tall | Item 1's boy (same face and navy kippah) in a thick navy winter coat and a grey scarf, seen from behind and a little above, hands forward as if on a ship's wheel, cool winter light from the left, transparent background, clean cut-out, no text |
| 9 | game-harbour-man-walk-winter.png | Ice Channel: townsmen on the snowy quays | 1024 px tall | Item 4's man in a heavy dark winter coat and scarf, black hat, walking, side view from a little above, cool winter light from the left, transparent background, clean cut-out, no text |
| 10 | game-harbour-keeper-winter.png | Ice Channel: stall keeper in winter | 1024 px tall | Item 3's man (same grey beard, black hat) in a heavy dark coat and grey scarf over his apron, three-quarter view from a little above, hands forward at counter height, cool winter light from the left, transparent background, clean cut-out, no text |

On arrival: check each against its order (cast, angle, light, clean alpha edge, no text or symbols), convert to WebP with alpha (at most 1,100 px, at most 200 KB), add to art/pics with a catalog row, and swap the 3D figures in src/GameHarbourUI.html for camera-facing billboards (the 3D ones stay as the fallback).

## Order 2 (2026-12-14) · status: ARRIVED (all 7, 06:44 UTC; checked, in art/ and the catalog)
Why: review 24 (look 2) found the low-poly trees cheap next to the painted people (Art Bible rule 2), the winter finale in summer clothes, and blank frames while the world loads. Same style rules as order 1. Trees: a single tree with its trunk base at the bottom centre, seen from a little above, no ground.

| # | File name | Screen and use | Size | Exact prompt |
|---|---|---|---|---|
| 1 | game-harbour-men-group-winter.png | Ice Channel finale: the men welcoming him on the snowy shul steps | 1024 px tall, about 1400 px wide | Order 1 item 5's five men (same faces and beards, black hats) in heavy dark winter coats and grey scarves, standing together facing the viewer from a little above, two waving in welcome, cool winter light from the left, transparent background, clean cut-out, no ground, no text |
| 2 | game-harbour-pilot-front-winter.png | Ice Channel finale: Yossi on the shul steps, waving | 1024 px tall | Order 1 item 8's boy (same face, navy kippah, thick navy winter coat, grey scarf) seen from the front and a little above, smiling and waving one hand, cool winter light from the left, transparent background, clean cut-out, no text |
| 3 | game-harbour-tree-1.png | Summer quays and hills: a broad leafy tree | 1024 px tall | Painted storybook illustration, transparent background: one broad leafy deciduous tree in full summer leaf, rounded crown of soft painted leaf clusters, brown trunk, seen from a little above, warm low sun from the left, clean cut-out, no ground, no text |
| 4 | game-harbour-tree-2.png | Summer quays: a taller oval tree | 1024 px tall | The same painted style as item 3: one tall oval-crowned leafy tree (like a linden), darker green, slender trunk, seen from a little above, warm low sun from the left, transparent background, clean cut-out, no ground, no text |
| 5 | game-harbour-pine.png | Summer hills: a pine | 1024 px tall | The same painted style as item 3: one tall dark-green pine tree with soft painted needle layers, seen from a little above, warm low sun from the left, transparent background, clean cut-out, no ground, no text |
| 6 | game-harbour-pine-snow.png | Ice Channel: a snowy pine | 1024 px tall | Item 5's pine with soft snow resting on its branches, cool winter light from the left, transparent background, clean cut-out, no ground, no text |
| 7 | game-harbour-title.png | Shown while the 3D world loads (never an empty sky) | 1600 x 900 px, landscape | Painted storybook landscape, no people: a small canal boat with a red stripe at the foot of a hill of stone canal locks that climb up between warm houses with red tile roofs to a plain pale-gold stone shul with tall arched lit windows and a slate hip roof at the top (no dome, no spire, no symbols), a harbour with a lighthouse in front, late afternoon golden light, soft clouds, no text anywhere |

On arrival: check each against its order, WebP with alpha (trees at most 200 KB; title at most 300 KB, no alpha), art/pics plus a catalog row; trees replace the low-poly trees as camera-facing billboards; the title picture shows behind the world until it has faded in.

## Order 3 (2026-12-14) · status: SENT 08:28 UTC (Gmail thread 1a273aad3da21e26)
Why: review 25 (look 2) found the loading painting a 5 and the 3D world after it unlike it: no cypress, flowers or ivy, bare terraces, clay hills with a hard horizon, and the storm and winter chapters open on a plain grey screen. Same painted storybook style as orders 1-2 (the style of game-harbour-title). Cut-outs: a TRANSPARENT background (PNG with alpha), clean edge, no ground, no shadow, seen from a little above, warm low sun from the left. No people, no text, letters, numbers or symbols anywhere.

| # | File name | Screen and use | Size | Exact prompt |
|---|---|---|---|---|
| 1 | game-harbour-backdrop.png | All chapters: far hills and sea in haze, a ring behind the town (replaces the smooth green hills and the hard horizon) | 2048 x 512, wide | Painted storybook landscape strip, very wide panorama: soft blue-green Mediterranean hills and a few far headlands fading into warm golden haze, a calm sea at the bottom edge, no buildings, no people, no text; the sky ABOVE the hill line fully TRANSPARENT (PNG with alpha), warm low sun from the left, the left and right edges match so it can wrap around |
| 2 | game-harbour-cypress.png | Terraces and quays: tall cypress trees, like the painting | 1024 px tall | Painted storybook illustration, transparent background: one tall slender dark-green Italian cypress tree, trunk base at the bottom centre, seen from a little above, warm low sun from the left, clean cut-out, no ground, no text |
| 3 | game-harbour-olive.png | Terraces: olive trees | 1024 px tall | Painted storybook illustration, transparent background: one small silver-green olive tree with a twisted trunk, trunk base at the bottom centre, seen from a little above, warm low sun from the left, clean cut-out, no ground, no text |
| 4 | game-harbour-flowerbox.png | Window sills, quay edges and terrace edges: flower boxes like the painting | 1024 x 512, wide | Painted storybook illustration, transparent background: a long stone planter box seen from the front and a little above, overflowing with pink and red geraniums and trailing green leaves, warm low sun from the left, clean cut-out, no ground, no text |
| 5 | game-harbour-ivy.png | Hanging over the tops of the retaining walls (replaces the flat green dots) | 1024 x 512, wide | Painted storybook illustration, transparent background: a wide curtain of green ivy with a few magenta bougainvillea flowers, hanging down from a straight top edge, front view, uneven ragged bottom edge, warm low sun from the left, clean cut-out, no wall, no text |
| 6 | game-harbour-bush.png | Terraces and garden beds: round flowering shrubs standing on the ground | 1024 x 768 | Painted storybook illustration, transparent background: one round green shrub with small pink flowers, base at the bottom centre, seen from a little above, warm low sun from the left, clean cut-out, no ground, no text |
| 7 | game-harbour-title-storm.jpg | The Storm chapter: shown while the world loads | 1600 x 900 | The same harbour as game-harbour-title (the lighthouse on the left, the stone locks climbing between red-roofed houses to the pale-gold shul with tall arched windows) in a storm at dusk: dark blue-grey clouds, slanting rain, the lighthouse beam on, warm lamps lit in the windows and on the quay, wind in the trees, the canal boat tied up at the foot of the locks, no people, no text |
| 8 | game-harbour-title-winter.jpg | The Ice Channel chapter: shown while the world loads | 1600 x 900 | The same harbour as game-harbour-title in deep winter: snow on every roof, wall top and step, frozen edges along the canal with a channel of dark water broken through, snowy pines, soft cold light, warm lit windows in the shul and houses, the canal boat at the foot of the locks, no people, no text |

On arrival: check each against its order and the picture rules, clean the edge, WebP (at most 1,100 px, at most 200 KB; the backdrop may be split in two halves if needed), into art/ with catalog rows, then: backdrop ring behind the town, cypress/olive/bushes on the terraces (paintTrees), flower boxes on sills and quays, ivy over the wall tops, the storm and winter paintings as those chapters' loading covers.
