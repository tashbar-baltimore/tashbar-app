# Order SNOW3 (2026-12-17) · status: DONE 2026-12-17 06:02 UTC, all 4 checked and in `art/` by seat ART (seat 1G places them). SENT 2026-12-17 by email from the school account to the HoS's image account (seat 1G), Gmail thread 1a28238536e42495

For: **Snowline 2.0** (`v2/app/games/snowline/`), seat 1G. RULES 17 (HoS 2026-12-17): every person and thing in a game is a real picture;
code draws only movement, light, effects, the words he reads, kit buttons, and 3D shapes covered by real-picture textures.

**Stand-ins today** (what Snowline still draws in code, `world.js` and `game.js`):
| Stand-in | Now | Fix |
|---|---|---|
| The mountain behind the slope map | a grey-blue gradient silhouette (SVG) | **order item 1** |
| The word boards on every gate | a plain gradient board drawn on a canvas | **order item 2** (code writes the word on it) |
| The gate poles | red or blue stripes drawn on a canvas | **order item 3** |
| The gate flags | plain coloured triangles | **order item 4** |
| The fence rails beside the run | plain brown boxes | library texture `game-tex-planks` (code, no order) |
| The snow mounds | plain white half-spheres | library texture `game-tex-snow` (code, no order) |
| The jump ramp | a plain blue box | library texture `game-tex-planks` (code, no order) |
Already painted: the skier (four views), Reb Nosson, the sled, the pines, the rocks, the three sky panoramas, the snow, ice and bark.

**Line for every item:** "a warm stylized 3D animated-film painting, soft daylight from the left, clean painted edges, no harsh baked
shadows", then the line in the table. No text, letters, numbers or symbols anywhere. No logos or watermarks. No crosses, X shapes or other
religions' symbols. No people. PNG.

| # | File | Used as | Size | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `snow-map-mountain` | the slope map: the whole mountain behind the trail of numbered stops | 1260 x 1470 (portrait) | one big friendly snowy mountain seen from the front, filling the picture: a wide open smooth snow face down the middle (left clear for a trail to be drawn over it), a few snowy pines and rocks only along the left and right edges, a rounded summit near the top under a soft pink-gold morning sky, and at the very bottom a little village of four wooden cabins with warm lit windows and smoking chimneys |
| 2 | `snow-gate-board` | the board on every gate that shows a word | 1024 x 384, on a truly transparent background | one blank wooden sign board seen straight from the front: a smooth pale pine face, a darker painted wood frame around it, a little snow on the top edge, the face completely empty and evenly lit |
| 3 | `snow-gate-poles` | the two poles of every gate (left: red, right: blue) | 512 x 1024, 2 cells of 256 x 1024, on a truly transparent background | two tall slim slalom gate poles standing straight up, seen from the front, each centred in its own cell, the same size and height: 1) painted in red and white bands; 2) painted in blue and white bands; a little snow at the foot of each |
| 4 | `snow-gate-flags` | the little flag on top of every pole | 512 x 256, 2 cells of 256 x 256, on a truly transparent background | two small cloth pennant flags blowing to the right, each centred in its own cell, plain cloth with no marks: 1) red; 2) blue |

**When they arrive** (Drive "Tashbar Art Inbox", issue #1489): check each against its line above and the picture rules; add it to `art/`
(original, app-ready webp, catalog row: `art/README.md`); cut the cells; in `world.js` the boards, poles and flags use the pictures (the
word is still written on the board by code), and in `game.js` the map draws its trail and stops over `snow-map-mountain`. Then clear the
stand-ins list in `docs/v2-all/pieces/snowline-HANDOFF.md`.
