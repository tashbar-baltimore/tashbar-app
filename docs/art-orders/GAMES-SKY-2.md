# Order GAMES-SKY-2 (2026-12-16) · status: ARRIVED 2026-12-16 13:56-14:02 UTC in the Drive art inbox (issue #1489), all 10 in art/ and in the game. The re-send GAMES-SKY-3 is not needed: if it comes, it is a spare.

For: **The Sky Bridges 2.0** (`v2/app/games/sky-bridges/`), seat 2G2. The world is already painted (library textures and models).
The people (the boy, the guide, the villagers) are rounded figures built in code and moved by a rig, and their colours are still
plain. The art bible (`docs/games/ART-BIBLE.md`, Look A, rule 2) says the shape may be built in code, but what the boy sees on it must be painted.
This order gets the paint for the people (items 1-7), their faces (8-9), and a title picture (10).
GAMES-SKY-1 (2026-12-02, 17 pictures for 1.0) never came back.

**Textures (1-7):** "hand-painted texture for a 3D game, warm painted animated-film style, soft even daylight, rich but calm colours,
gentle brush detail, no harsh shadows baked in, no text, letters, numbers, symbols, faces or logos anywhere", then the line below.
1024 x 1024, it repeats edge to edge in both directions with no seam, PNG.

**Faces (8-9):** the same stylized 3D animated-film look as the other game figures (GAME-3D-1), front view, on a truly transparent
background, PNG; three faces side by side in equal thirds, each centred in its third, with the same size and position in each third.
No text, letters or numbers. Men and boys only.

| # | File | Used as | Size | Prompt (after the texture or face line above) |
|---|---|---|---|---|
| 1 | `game-tex-cloth-white` | the boy's shirt, the tzitzis, the guide's collar | 1024 x 1024 | soft white cotton shirt cloth seen close, a fine woven grain and gentle folds of light, slightly warm white |
| 2 | `game-tex-wool-black` | the guide's long coat and hat | 1024 x 1024 | fine black wool coat cloth seen close, a soft brushed surface with a faint blue-grey sheen, very dark but not flat |
| 3 | `game-tex-cloth-dark` | trousers, kippahs, villagers' clothes (tinted) | 1024 x 1024 | plain mid-grey woven trouser cloth seen close, a soft twill grain, even tone so it can be tinted any colour |
| 4 | `game-tex-skin` | faces and hands | 1024 x 1024 | smooth warm light skin tone for a stylized animated-film figure, very soft painted shading and a faint warm blush, no pores, no features |
| 5 | `game-tex-hair` | hair and brows | 1024 x 1024 | dark brown hair painted in soft flowing strands for a stylized animated-film figure, gentle highlights, all strands running top to bottom |
| 6 | `game-tex-beard` | the guide's beard | 1024 x 1024 | a soft white-grey beard painted in gentle wavy strands for a stylized animated-film figure, warm highlights, strands running top to bottom |
| 7 | `game-tex-leather` | shoes | 1024 x 1024 | smooth dark brown polished leather seen close, soft warm highlights, a fine grain |
| 8 | `game-face-boy` | the boy's face: happy, thinking, "oh!" | 1536 x 512 | the eyes, eyebrows, nose shadow and mouth of a friendly frum boy about 8 (no head outline, no hair, no skin around them): 1) a big happy smile, eyes bright; 2) thinking, eyes looking up and to the side, lips pressed a little to one side; 3) surprised "oh!", eyes wide, brows up, a small round open mouth |
| 9 | `game-face-guide` | the guide's face: kind, pointing, proud | 1536 x 512 | the eyes, eyebrows, nose shadow and mouth of a kind grandfather in his sixties with smiling eye creases (no head outline, no beard, no hair, no skin around them): 1) a warm smile; 2) eager, brows up, mouth open as if explaining; 3) proud, eyes nearly closed in a big smile |
| 10 | `game-sky-title` | behind the title card of The Sky Bridges | 1536 x 1024 | a warm stylized 3D animated-film painting of floating green islands high above a sea of clouds in golden morning light, each island with pines and a little stone path, rope-and-plank bridges between some of them and empty gaps between others, a small mountain village with warm lanterns on the farthest island, a golden eagle far off, long soft light rays; no people, no text, no letters, no numbers, no logos, no symbols |

**Rules for every item:** no words, letters, numbers or symbols; no logos or watermarks; no crosses, X shapes or other religions' symbols;
men and boys only; modest frum family life.

**When they arrive:** check each against its line above, add it to `art/` with a catalog row (`art/README.md`), name it in the list at
the top of `v2/app/games/sky-bridges/world.js`, and swap it in for the stand-in in `PAINT` there (the stand-ins are library textures, tinted).
