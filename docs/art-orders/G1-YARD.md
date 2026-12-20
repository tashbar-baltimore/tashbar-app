# Picture order G1-YARD: 2.0 Grade 1 math world kit (the sukkah yard)

One kit, ordered once, for the Grade 1 facts unit (seat L-K1, `docs/v2-all/MATH-FINISH-PROMPT.md` section 4.1): `g1-math/cback`, `add1`, `addsub`, `dbl`, `miss`, `ten` (all in `v2/app/g1-math/yard.js`). Searched `art/CATALOG.md` first.
Already in the library and reused: `g1-sukkah-yard-bg` (the scene), `g1-sukkah-p2`, `p5`-`p8`, `g1-sukkah-cover` (Done screens), `core-f-cast-eli` (Eli), and the stand-ins `kabc-pic-rock`, `kabc-pic-apple`, `kabc-pic-pear`, `kabc-pic-pumpkin`, `kabc-pic-grapes` (the lessons run on these until the kit comes).

**Style for every piece:** the same warm painted storybook look as `g1-sukkah-yard-bg` (soft autumn light, warm greens and golds). Cut-outs: transparent background, seen from slightly above, soft shadow under it, nothing else in the picture. No text, letters, numbers or logos anywhere (the numbers on the stones are drawn by the app). Eli is the cast boy of `core-f-cast-eli` (same face, curly hair, kippah, tzitzis, long sleeves, dark pants).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Status |
|---|---|---|---|---|
| G1Y-1 | g1y-stone.png | cback and every reteach: the 20 stepping stones, 512x512 | One flat round grey garden stepping stone seen from above at a slight angle, smooth top, a little moss at one edge. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-stone.webp 53 KB |
| G1Y-2 | g1y-eli-hop.png | The marker on the stones, 512x512 | Eli (the boy in the reference picture: curly hair, kippah, tzitzis, long sleeves, dark pants) jumping happily with both feet together, seen from the front, whole body. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-eli-hop.webp 32 KB |
| G1Y-3 | g1y-tray.png | add1, dbl, miss: the tray of 10 under the pieces, 1024x512 | An empty shallow wooden tray with low sides seen from above, long side across, room for two rows of five fruits. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-tray.webp 91 KB |
| G1Y-4 | g1y-crate.png | ten: the crate of 10, 1024x512 | An empty wooden farm crate seen from above, long side across, room for two rows of five pumpkins, slats on the sides. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-crate.webp 145 KB |
| G1Y-5 | g1y-apple-box.png | add1: the pile he taps, 512x512 | A small wooden box heaped with red apples, seen from the front and slightly above. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-apple-box.webp 63 KB |
| G1Y-6 | g1y-pumpkin-pile.png | addsub and ten: the pile he taps, 512x512 | A small heap of five orange pumpkins on a bit of straw. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-pumpkin-pile.webp 50 KB |
| G1Y-7 | g1y-pear-basket.png | dbl: the pile he taps, 512x512 | A round wicker basket full of green pears, seen from the front and slightly above. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-pear-basket.webp 72 KB |
| G1Y-8 | g1y-grape-basket.png | miss: the pile he taps, 512x512 | A round wicker basket full of purple grape bunches, seen from the front and slightly above. Transparent background. | ORDERED 2026-12-20 IN art/ 2026-12-20: g1y-grape-basket.webp 74 KB |

When they arrive (Drive folder "Tashbar Art Inbox", issue #1489): check each against its prompt and `docs/HANDOFF-PICS.md`, make the app-ready webp, add a catalog row (`node tools/art-catalog.js`), and swap the file names in `v2/app/g1-math/yard.js` (STONE, ELI, the piles) and the trays (`Y.trayBox` can draw the tray picture instead of the brown box).
