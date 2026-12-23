# Order SKI1 (2026-12-20) · status: SENT 2026-12-20 (seat G-SKI, session_01Ub8m75wP8Bo44KhBCJA47o)

For: **The Cedar Peak Cup** (`v2/app/games/cedar-peak/`), the math ski race (MATH-FINISH-PROMPT, seat G-SKI). One world kit for the
whole game. Until these arrive the game plays with stand-ins from art/ (Snowline's skier, Reb Nosson as the coach, a red-tinted skier as the
rival, `sky-crest` as the Cup medal), so its graphics score stays under 4 until this kit is in.

**Every item:** "a warm stylized 3D animated-film painting, crisp winter light, a snowy mountain ski resort town with pine forests, the same
look as `art/pics/snow-pano-day.webp` and `snow-village-dusk.webp`". The cast looks the same in every picture:
**the racer** (the student: a boy about 10, navy kippah under a blue ski helmet, goggles up, a plain royal-blue racing suit with a plain white
bib (no number, no letters), tzitzis strings tucked at the waist, blue skis);
**Coach Shimon** (a fit man about 55, short grey beard, black kippah under a grey knit hat, a navy coach's parka, a whistle on a cord);
**the Pine Ridge racer** (a friendly rival boy about 11, black kippah under a red helmet, a plain red racing suit, red skis).
Boys and men only, modestly dressed. No text, letters, numbers or symbols anywhere (no bib numbers, no banners with words).
Cut-outs: transparent background, the whole figure, nothing cropped.

| # | File | Size | Used as | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `ski-racer-back` | 600x800 cut-out | the student on the slope, from behind | the racer skiing straight downhill seen from behind, knees bent, poles tucked, snow spraying |
| 2 | `ski-racer-left` | 600x800 cut-out | turning left | the same racer from behind, carving a turn to the left, leaning into the hill |
| 3 | `ski-racer-right` | 600x800 cut-out | turning right | the same racer from behind, carving a turn to the right |
| 4 | `ski-racer-air` | 600x800 cut-out | off a jump | the same racer in the air off a jump, from behind, knees tucked, a puff of snow below |
| 5 | `ski-rival-back` | 600x800 cut-out | the Pine Ridge racer beside him | the Pine Ridge racer skiing downhill seen from behind and a little to the side, racing hard |
| 6 | `ski-coach` | 600x1000 cut-out | the guide (cards, slope side) | Coach Shimon standing, full figure, smiling, one hand raised in a cheer, the whistle on his chest |
| 7 | `ski-cup` | 600x600 cut-out | the Cup (title, end card) | a tall shining silver cup with two handles on a wooden base, a snowflake shape on the cup, no words |
| 8 | `ski-ambulance` | 1000x600 cut-out | the goal, story and payoffs | a new white ambulance with red and blue stripes and roof lights, no words or letters on it, a big red bow on the hood |
| 9 | `ski-open-1` | 1600x900 | opening scene 1 | the snowy town of Cedar Peak at dusk, a small old ambulance stuck in the snow by the road, men pushing it, Coach Shimon watching |
| 10 | `ski-open-2` | 1600x900 | opening scene 2 | the race course from the top: a start hut, a line of red and blue gates winding down the mountain to a lodge and a crowd of men and boys far below |
| 11 | `ski-open-3` | 1600x900 | opening scene 3 | at the start gate: the racer in the start hut, Coach Shimon beside him pointing down the course, the Pine Ridge racer in the next lane |
| 12 | `ski-map-course` | 840x980 portrait | the course map (8 runs) | a painted ski mountain seen from the front, top to bottom: summit, glacier, pine forest, cliffs, moguls, a frozen lake, a lodge and a small town at the bottom; wide snowy space for a winding trail |
| 13 | `ski-pay-c1` | 1600x900 | run 1 payoff | at the finish by the lodge, men and boys cheer, Coach Shimon hugs the racer; a box of medical supplies (a stretcher, an oxygen tank) waits beside the old ambulance |
| 14 | `ski-pay-final` | 1600x900 | the finale | the new ambulance with a big red bow arrives in the town square, men and boys cheering, the racer holds up the Cup, Coach Shimon and the Pine Ridge racer clap |

When the kit arrives: catalog rows (`node tools/art-catalog.js`), then `COACH`, `SKIER`, `CUP` in `game.js` and the `pics` passed to
`createWorld` (back, left, right, air, sled: `ski-rival-back`, guide: `ski-coach`) take the new files; remove the red tint (`.cp-rival`, `sledTint`).

## SKI1-2 (2026-12-22, seat G-SKI, session_011zsETJhg7b3MzrikJCvpFY) · status: QUEUED for Dot (not sent)
SKI1 arrived and is placed (catalog rows in; used in `game.js` and `world.js`). One more cut-out for the humor pass (Meir's "the hat blows off" example).
The racer wears a helmet, so the hat is **Coach Shimon's grey knit hat** (cast line above). Same look and rules as the kit.

| # | File | Size | Used as | Prompt (after the line above) |
|---|---|---|---|---|
| 15 | `ski-coach-hat` | 400x400 cut-out, WebP, transparent, at most 60 KB | a gust lifts Coach Shimon's hat at the side of the course; it tumbles down the slope beside the racer for a stretch and lands on a gate pole (between gates only, never while he picks; Calm: no hat) | READY TO PLACE: `art/pics/ski-coach-hat.webp` 3a78243ddb11 (Dot, 2026-12-22; files on `claude/sharp-pasteur-fsa9zw` aeadb29d2). G-SKI places it, or any free builder if G-SKI has no commit in 2 hours. **PLACED 2026-12-23 by session_01CJTs1eb8TudCN47fXeD4uu on `claude/wonderful-dirac-mpploe` (look link after the next board build: https://tashbar-learning-v2--board-att1d7su.web.app/games/cedar-peak/index.html).** Pine Chute, once a run: the coach's line, the hat tumbles down the left edge and lands in the snow by the course (not on a pole: the 3D poles are in the shared snowline world). Never in a race or Calm; waits for the rival's bubble; gone the frame the gates come up (played at 1366 and 390: shown 1, with gates 0). cedar-peak.js FAILS 0. Released. |

Blocker: the hat gag waits on this file only. Reference: `art/pics/ski-coach.webp`. Owner who places it: seat G-SKI (`v2/app/games/cedar-peak/game.js` FUN block; `world.js` a sprite like `opt.goal`).
