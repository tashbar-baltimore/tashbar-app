# Order MOTO1 (2026-12-21) · status: IN art/ 2026-12-21 (all 10 pictures) (seat G-MOTO, session_018i8rBvkeQBGb82E91rDnAE)

For: **The Trail Riders** (`v2/app/games/trail/`), the math dirt-bike trail (MATH-FINISH-PROMPT, seat G-MOTO). One world kit for the whole
game. Until these arrive the game plays with stand-ins from art/ (`bake-bike` as the rider, `core-f-cast-zaidy` as Zaidy,
`emek-haelah-valley-view` and `core-math-ops0502-today` as the story scenes), so its graphics score stays under 4 until this kit is in.

**Every item:** "a warm stylized 3D animated-film painting, bright summer-afternoon light, green rolling hills with a dirt trail, pines and
sandstone rocks, a small frum town on the far hilltop, the same look as `art/pics/game-river-pano-day.webp`". The cast looks the same in
every picture:
**the rider** (the student: a boy about 10, a navy kippah under an open-face white trail helmet, goggles up, a navy zip jacket, dark trousers,
tzitzis strings, riding a small blue-and-white trail motorbike with knobby tires; a crate of white Shabbos boxes strapped on the back rack);
**Zaidy** (the same Zaidy as `core-f-cast-zaidy`: white beard, black hat, kind smile, watchmaker's apron over a white shirt).
Boys and men only, modestly dressed. No text, letters, numbers or symbols anywhere. Cut-outs: transparent background, the whole figure,
nothing cropped.

| # | File | Size | Used as | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `moto-rider-side` | 1000x750 cut-out | the student on the trail (side view, facing right) | the rider on the trail bike seen exactly from the side, facing right, riding along, both wheels on the ground, a little dust behind |
| 2 | `moto-rider-air` | 1000x750 cut-out | in the air over a jump | the same rider and bike from the side, facing right, in the air off a jump, front wheel a little up, knees bent |
| 3 | `moto-rider-sand` | 1000x750 cut-out | landed short in the sand pit | the same rider from the side, the bike stuck nose-down in soft sand, sand spraying, the rider safe and laughing |
| 4 | `moto-zaidy` | 600x1000 cut-out | the guide (cards, trailhead) | Zaidy standing, full figure, smiling, one hand raised in a cheer, the other holding a small white Shabbos box |
| 5 | `moto-title` | 1600x900 | title screen | the rider on the trail bike on a hilltop trail at golden hour, the green valley below, the hilltop town far away, room at the top |
| 6 | `moto-open-1` | 1600x900 | opening scene 1 | Zaidy and three boys packing white Shabbos boxes on a long table in a warm kitchen, a stack ready by the door |
| 7 | `moto-open-2` | 1600x900 | opening scene 2 | a country road after a storm, a fallen tree and mud across it, a small sawhorse barrier, the hills beyond |
| 8 | `moto-open-3` | 1600x900 | opening scene 3 | the trailhead: a wooden gate over a dirt trail, Zaidy strapping the crate of boxes onto the rider's bike |
| 9 | `moto-map` | 1600x900 | the trail map (levels) | a painted map of rolling hills seen from above, a winding dirt trail with jumps from a town at the left to a hilltop town at the right, a ridge, a pine hollow, a hill with a clock tower, a creek, a red canyon |
| 10 | `moto-pay-c1` | 1600x900 | chapter 1 payoff | the hilltop town on Erev Shabbos, families at their doors taking white boxes from the rider, Zaidy cheering, golden light |
| 11 | `moto-gate` | 800x600 cut-out | the gate over the trail (3D sign posts) | a rustic wooden gate frame: two log posts and a log beam, three blank wooden boards hanging from the beam on short ropes |

Each arrival: check against its line here, catalog row (`node tools/art-catalog.js`), then swap the stand-ins in `v2/app/games/trail/world.js`
(`/pics/bake-bike.webp`) and `game.js` (`PIC`).
