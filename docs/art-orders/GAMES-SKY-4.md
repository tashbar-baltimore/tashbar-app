# Order GAMES-SKY-4 (2026-12-17) · status: ALL 9 RECEIVED 2026-12-17 04:38 UTC, checked and in art/ (picture check; sheets split in halves -1/-2 for the 1,100 px limit, cut-out edges cleaned); was SENT 2026-12-17 (seat 2G2), Gmail thread 1a2820f7b2d07891

For: **The Sky Bridges 2.0** (`v2/app/games/sky-bridges/`), seat 2G2. RULES 17 (HoS 2026-12-17): every person and thing in a game is a
painting made for that game; code draws only movement, light and effects. Today the boy, Reb Ezra and the villagers are figures built in code
from rounded shapes (with the GAMES-SKY-2 paint and faces on them), the plank cart is built from boxes, and the pines and rocks are plain
library models (GDIR: "cone pines, faceted grey rocks"). This kit replaces them with painted cut-outs that stand in the 3D sky, and adds the
story opening GDIR asked for (`docs/v2-all/reviews/sky-bridges-great.md`, change 4).

**Figure sheets (1-3):** "a warm stylized 3D animated-film painting, soft daylight from the left, clean painted edges, on a truly transparent
background, PNG", then the line below. Every pose in its own equal cell, side view facing RIGHT, the same size in every cell, the feet on the
same line near the bottom of every cell, nothing crossing into the next cell. No text, letters, numbers or symbols. Men and boys only.
The same two people as the faces in GAMES-SKY-2 (`art/pics/game-face-boy.webp`, `game-face-guide.webp`).

**Props (4-6):** the same painting line, side view, transparent background, PNG, each item centred in its own equal cell.

**Opening (7-9):** "a warm stylized 3D animated-film painting, wide landscape, the same floating islands as the title painting
(`art/pics/game-sky-title.webp`): green meadow tops, rock undersides, pines, a sea of clouds far below", then the line below. 1536 x 1024.
No text, letters, numbers or symbols. Men and boys only.

| # | File | Used as | Size | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `game-sky-boy-sheet` | the boy, the player: every move | 2048 x 512, 8 cells of 256 x 512 | a friendly frum boy about 9, short dark brown hair, a navy knitted kippah, a green long-sleeved shirt with white tzitzis strings at his sides, dark grey trousers, brown shoes. Cells: 1) standing, relaxed; 2) walking, left foot forward; 3) walking, right foot forward; 4) thinking, hand on his chin; 5) cheering, both arms up; 6) "oops!", both hands on his head, eyes wide, a little funny, not scared; 7) climbing a rope ladder, seen from the side, one hand reaching up, one knee raised; 8) sitting in a rope net, laughing, brushing off his knees |
| 2 | `game-sky-guide-sheet` | Reb Ezra, the guide | 1536 x 512, 6 cells of 256 x 512 | a kind grandfather in his sixties, a full white beard, a black hat, a long black coat, a white shirt, black shoes. Cells: 1) standing, hands behind his back, smiling; 2) walking, left foot forward; 3) walking, right foot forward; 4) pointing ahead with his right arm, mouth open as if explaining; 5) clapping, proud; 6) kneeling at a cliff edge, reaching one hand down to help someone up |
| 3 | `game-sky-villagers` | the villagers who wave from their island and cross his road at the end | 2048 x 512, 8 cells of 256 x 512 | four different village people, two cells each (walking; waving with one arm up): a young father with a short brown beard, a black kippah and a blue shirt; a boy about 7 with light curly hair, a red kippah and an orange shirt; an older man with a grey beard, a black hat and a dark coat; a teenage boy with glasses, a black kippah and a white shirt. All with tzitzis or a coat, modest, smiling |
| 4 | `game-sky-cart` | the plank cart he pushes (planks grow out of it) | 1024 x 512, 2 cells of 512 x 512 | a sturdy wooden hand cart with two big spoked wooden wheels and a long handle, stacked with blue and golden painted planks: 1) side view; 2) the same cart, empty |
| 5 | `game-sky-pines` | the trees on every island (in place of the cone pines) | 1536 x 512, 3 cells of 512 x 512 | three different painted mountain pine trees, soft layered branches, sunlit tips, a little wind in them: tall and slim; full and round; small and young |
| 6 | `game-sky-rocks` | the rocks on the island rims | 1536 x 512, 3 cells of 512 x 512 | three mossy painted boulders in warm grey and ochre stone with little tufts of grass: a large flat one; a round one; a small pair |
| 7 | `game-sky-open-1` | the opening, picture 1: the storm breaks the bridges | 1536 x 1024 | a dark storm rolling across the sky islands at dusk; wind snaps old rope-and-plank bridges between the islands and their planks tumble down into the clouds; the islands are left with empty gaps between them; dramatic but not frightening; no people |
| 8 | `game-sky-open-2` | the opening, picture 2: the villages are cut off | 1536 x 1024 | the next morning, golden light; on a far island a small village of white houses with red roofs; the same four villagers as item 3 stand at the edge of their island waving and calling across an empty gap |
| 9 | `game-sky-open-3` | the opening, picture 3: the bridge builder sets out | 1536 x 1024 | on a near island the same boy as item 1 grips the handle of the plank cart (item 4), stacked with blue and golden planks, ready to go; beside him the same Reb Ezra as item 2 points across the gap toward the far village; morning sun, a sense of adventure |

**Rules for every item:** no words, letters, numbers or symbols; no logos or watermarks; no crosses, X shapes or other religions' symbols;
men and boys only; modest frum family life.

**When they arrive** (Drive "Tashbar Art Inbox", issue #1489): check each against its line above and the picture rules; add it to `art/`
with a catalog row (`art/README.md`); cut the sheets into cells; in `world.js` the figures become painted cut-outs (camera-facing planes)
whose cell the rig picks by mood (walk swaps cells 2 and 3); the cart, pines and rocks swap in; the opening plays the three pictures with
the voice before the first road (`game.js` title). Then the stand-ins list in the HANDOFF is cleared.
