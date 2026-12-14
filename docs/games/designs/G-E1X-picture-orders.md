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
