# Order GAMES-SKY-8 (2026-12-24) · status: ORDERED for Dot (WORKER-START art rule, Meir 2026-12-22: "all original art is Dot's. Order it in docs/art-orders/"), by seat G-SKY (session_01CJTs1e6W2GzodvonyEiUTT)

For: **The Sky Bridges 2.0** (`v2/app/games/sky-bridges/`), Games 2.0 (GAMES-2-REBUILD.md, HoS Dec 23 2:33 PM ET: "distinct characters/cosmetic customization"). Today every boy plays the one painted runner (`art/pics/game-sky-boy-sheet-1/-2.webp`). This order adds three more runners he can pick on the title screen, so the race feels like his own. They must move exactly like the first boy: the same 8 poses, the same cell size, the same feet line, so `world.js` can swap the sheet with no other change.

**Reference (attach):** `art/pics/game-sky-boy-sheet-1.webp` and `-2.webp` (pose order, cell size, scale, light), `art/pics/game-sky-title.webp` (the world).

**Line for every item:** "a warm stylized 3D animated-film painting, soft daylight from the left, clean painted edges, on a truly transparent background, PNG. Every pose in its own equal cell, side view facing RIGHT, the same size in every cell, the feet on the same line near the bottom of every cell, nothing crossing into the next cell, the same height and scale as the reference boy. No text, letters, numbers or symbols. Boys only, modest frum dress, tzitzis strings at the sides." Cells in this order, as the reference: 1) standing, relaxed; 2) walking, left foot forward; 3) walking, right foot forward; 4) thinking, hand on his chin; 5) cheering, both arms up; 6) "oops!", both hands on his head, a little funny, not scared; 7) climbing a rope ladder; 8) riding in a rope basket.

| # | File | Screen and size | Prompt (after the line above) |
|---|---|---|---|
| 1 | `game-sky-runner2-sheet.png` | The Sky Bridges, the player runner 2, 2048 x 512 (8 cells of 256 x 512; split in halves -1/-2 for the 1,100 px limit) | a boy about 9 with light red curly hair and freckles, round glasses, a black velvet kippah, a light blue long-sleeved shirt, navy trousers, black sneakers |
| 2 | `game-sky-runner3-sheet.png` | The Sky Bridges, the player runner 3, 2048 x 512 (as above) | a boy about 9 with straight black hair, a brown knitted kippah with a thin white rim, a mustard yellow long-sleeved shirt, dark brown trousers, brown boots, a small canvas satchel across his chest |
| 3 | `game-sky-runner4-sheet.png` | The Sky Bridges, the player runner 4 for older boys (Grades 6-8), 2048 x 512 (as above) | a young teenager about 13, taller and leaner than the reference boy (feet on the same line, head higher), short dark hair, a black kippah, a white shirt with sleeves rolled to the elbow, a dark grey vest, black trousers, black shoes; confident, not childish |

**Rules for every item:** no words, letters, numbers or symbols; no logos or watermarks; no crosses, X shapes or other religions' symbols; boys only; modest frum family life (`docs/HANDOFF-PICS.md`).

**When they arrive** (Drive "Tashbar Art Inbox", issue #1489): check each against its line and the picture rules; split each sheet into halves -1/-2 like the reference; add to `art/` with catalog rows; then the G-SKY seat adds the runner pick on the title screen (`game.js` title, `P.runner`) and `world.js` loads that runner's sheets in place of BOY1/BOY2.
