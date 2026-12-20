# Order CASE3 (2026-12-17) · status: DRAFT, NOT SENT. Written by REV3 (session_01RmCu9rTXJiqNb2AiF6bhbF) for seat 3G2, which was taken at 04:46 before it was sent: 3G2 sends it (one email to the image account), changes it, or drops it

**ARRIVED 2026-12-20 ~04:00 UTC** as an email reply to rabbikhaver@ (and in the Tashbar Art Inbox). Not brought in yet: the seat that owns this order checks each picture against its line and brings it in as the checklist says.

**SENT 2026-12-20 ~03:30 UTC** by the HoS's session (from rabbikhaver@ to the image account, subject "Picture order CASE3: ...", reference pictures attached). Pictures will arrive in the Tashbar Art Inbox; bring them in as the checklist below says.

For: **The Case Files 2.0** (`v2/app/games/case/`), seat 3G2. RULES 17 (HoS 2026-12-17): every person and thing in a game is a real picture;
code draws only movement, light, effects, the words he reads, kit buttons, and 3D shapes covered by real-picture textures. Also covers
the Game Director's graphics point (`docs/v2-all/reviews/case-files-great.md`, 6): different shop signs, the note as paper with a pin.

**Stand-ins today** (what The Case Files still draws in code, `world.js`):
| Stand-in | Now | Fix |
|---|---|---|
| The market stall awnings | coloured stripes drawn on a canvas | **order item 1** (cloth texture under them meanwhile) |
| The town clock face (c4) | a plain cream disc with no hands | **order item 2** |
| The case note that flies to the boy | a plain cream rectangle | **order item 3** (code writes the words on it) |
| Shop signs (none today: every shop looks the same) | nothing | **order item 4** |
| The post box (c2) | a plain red box | library texture `game-tex-lacquer`, tinted red (one-line swap in `world.js`; tried 04:30, case.js passed; not committed: 3G2 code) |
| Door and window frames | plain dark brown | library texture `game-tex-planks`, tinted dark (one-line swap in `world.js`; tried 04:30, case.js passed; not committed: 3G2 code) |
| The steps (c5) | plain cream boxes | library texture `game-tex-granite` (one-line swap in `world.js`; tried 04:30, case.js passed; not committed: 3G2 code) |
| Lantern cores, glows, sparks, shadows | code light and effects | allowed (light and effects) |
Already painted: Reb Tzvi, Avi and Dov, the baker, the clerk, Reb Ephraim, the tzedakah box, the sky, and every wall, roof, street and water texture.

**Line for every item:** "a warm stylized 3D animated-film painting, soft daylight from the left, clean painted edges, no harsh baked
shadows", then the line in the table. No text, letters, numbers or symbols anywhere (the clock has plain dots, no numerals). No logos or
watermarks. No crosses, X shapes or other religions' symbols. No people. PNG.

| # | File | Used as | Size | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `case-awning-cloth` | the striped cloth roof over each market stall | 768 x 256, 3 cells of 256 x 256, each seamless left to right | three pieces of thick striped canvas awning cloth seen flat from above, each filling its own cell, broad even stripes running top to bottom, soft fabric folds: 1) deep red and cream stripes; 2) forest green and cream stripes; 3) navy blue and cream stripes |
| 2 | `case-clock-face` | the face of the town clock high on the hall | 512 x 512, on a truly transparent background | one round old town clock face seen straight from the front, filling the picture: a warm cream enamel dial, twelve small dark round dots around the edge in place of numbers, a brass rim, and two dark iron hands pointing to the top dot and the third dot on the right |
| 3 | `case-note-paper` | the case note that flies to the boy with each clue | 512 x 640 (portrait), on a truly transparent background | one sheet of slightly crumpled old cream paper seen straight from the front, filling the picture, soft torn edges, a small red round pin pushed through the top middle, the paper completely blank and evenly lit |
| 4 | `case-shop-signs` | a hanging sign over each shop door, so every shop looks different | 1024 x 512, 4 cells of 512 x 256, on a truly transparent background | four small wooden hanging shop signs on short black iron brackets, each seen from the front and centred in its own cell, no words: 1) a sign cut in the shape of a round bread loaf, painted golden brown; 2) a sign shaped like a sealed envelope, painted cream with a red seal; 3) a sign shaped like a big boot, painted dark brown; 4) a sign shaped like a key, painted brass gold |

**When they arrive** (Drive "Tashbar Art Inbox", issue #1489): check each against its line above and the picture rules; add it to `art/`
(original, app-ready webp, catalog row: `art/README.md`); cut the cells; in `world.js` the stalls use item 1 (one cell each), the clock
uses item 2, the flying note uses item 3 (the words still written by code), and each shop door gets one sign from item 4.
Then clear the stand-ins list in `docs/v2-all/pieces/case-files-HANDOFF.md`.
