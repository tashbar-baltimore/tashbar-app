# Sky Command (lab/sky1): picture orders (G-HOVER, 2026-12-24)

Everything in the game today is approved library art. These three are what is still missing for a premium look. Not emailed from this session (it may not send outside messages): COORD or the HoS sends them to the image account. Rules: `docs/HANDOFF-PICS.md` (no text in pictures, no people needed).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Waiting | Ordered by | Status |
|---|---|---|---|---|---|---|
| 1 | game-tex-cliff-coast.webp | Sky Command sea run: the cliff wall beside the sea, a tiling ground texture, 1024x1024 | Seamless tileable texture, seen straight on: a tall sea-cliff face of layered sandstone and grey rock, vertical cracks, a few tufts of green on ledges, wet dark band at the bottom, painted, natural daylight, no sky, no horizon, no water, no text, edges must tile left-right and top-bottom | the cliff today uses game-tex-seacliff, which stretches on a tall wall | G-HOVER | to send |
| 2 | game-tex-storm-rock.webp | Sky Command storm race: the canyon walls under the storm, a tiling ground texture, 1024x1024 | Seamless tileable texture seen from above: dark wet granite with patches of fresh snow and ice in the cracks, cold blue-grey light, painted, no sky, no plants, no text, edges must tile left-right and top-bottom | the storm walls today are plain grey granite | G-HOVER | to send |
| 3 | game-sky-hangar.webp | Sky Command start screen backdrop, 1600x900 | A small mountain airfield at sunrise: a red-roofed wooden hangar with its doors open, a grass runway with a windsock, snowy peaks behind, warm light, painted in a rich realistic style, no people, no aircraft, no text, leave the middle third calm for a title card | the start screen today is a plain card over the frozen first frame | G-HOVER | to send |

## Earned planes (added 2026-12-25, proof 5)

The game now has four planes a boy earns (Red Mail Plane, Blue Sea Hawk, Silver Storm Wing, Gold Commander). Until their own models exist, the game repaints the red parts of the approved model `models/game-plane-2.glb` at load (no new file, nothing generated). These are the precise gaps. They are 3D models: they need a proper model builder (the art seat that built game-plane-2 with `tools/game-art/models.js` and the GAME-TEX-1 paintings), not image generation, and the repaints are not these models. Not built or sent from this session; routed on the board (MONDAY, 2026-12-25).

| # | File name (art/models/...) | Where and size | What it must look like | Waiting | Ordered by | Status |
|---|---|---|---|---|---|---|
| 4 | game-plane-hawk.glb | Sky Command, the Blue Sea Hawk (earned: every boat right the first time); same scale and axes as game-plane-2 (nose +z, prop a separate part named prop), under 300 KB | A small high-wing seaplane: deep blue body with a white band, two long floats under the body instead of wheels, white wing tips, the same cab windows as Zeidy's mail plane | repainted game-plane-2 (blue) | G-HOVER | needs a model builder |
| 5 | game-plane-storm.glb | Sky Command, the Silver Storm Wing (earned: 1st place in the storm race); same scale and axes, under 300 KB | A sleek low-wing two-seat sport plane: brushed silver body with a dark blue stripe, shorter swept wings, a bubble canopy, a three-blade propeller part named prop | repainted game-plane-2 (silver) | G-HOVER | needs a model builder |
| 6 | game-plane-gold.glb | Sky Command, the Gold Commander (earned: pass the Level 4 mastery check); same scale and axes, under 300 KB | A twin-boom high-wing plane, gold and cream body, a navy nose, two small tail fins, one propeller part named prop at the front | repainted game-plane-2 (gold) | G-HOVER | needs a model builder |

## Island Relief (added 2026-12-25, proof 7)

Island Relief uses only library models today. Precise gaps (3D models: a model builder's job, like rows 4-6; not built or sent from this session):

| # | File name (art/models/...) | Where and size | What it must look like | Waiting | Ordered by | Status |
|---|---|---|---|---|---|---|
| 7 | game-island-sea.glb | Island Relief: the village islands and the home island; about 70 units across, top 3 units above the water, under 400 KB | A low sea island: a sand beach all round, a few grey rocks at the water's edge, grass on top, a short wooden dock on one side; painted like game-island-2 | game-island-2 (a floating island) set in the sea | G-HOVER | needs a model builder |
| 8 | game-airstrip.glb | Island Relief: the landing on the home island; about 40 units long, under 200 KB | A short grass airstrip with a painted white centre line, a windsock on a pole and a small wooden shed | the landing is the gate (game-gate-2) | G-HOVER | needs a model builder |
