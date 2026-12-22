# Picture orders: K reading r21-r46 (KREAD-FIX, 2026-12-22)

From the fresh review `docs/v2-gallery/reviews/kread-r21-46-fresh.json`: these letters/sounds still have fewer than 3 clear pictures, so a K boy sees the same picture too often (u, j, v, y, z, ch, th), and the old rug reads as a target. Style: the same as the existing `kabc-pic-*` cards (one clear object, centered, plain light background, no text, no people unless said). Size: square card, same size as `kabc-pic-jam`. When they arrive: add to `art/pics/` + catalog row, add the PIC line in `v2/app/k-read/kr-unit.js`, take the word off BAN where it is there.

**DELIVERED 2026-12-22 (Dot, ChatGPT; zip sha256 2a2db473a3fe..., every file checked against its receipt; seen on white by COORD).**
- The 11 files and their catalog rows are on `claude/sharp-pasteur-fsa9zw`, commit cfa2ce99d. Take them with `git checkout cfa2ce99d -- art/pics/kabc-pic-<name>.webp`, and copy their 11 rows from that commit's `art/CATALOG.md`.
- KR-2 reuses `ws3-g-jump-rope.webp`; no new picture.
- The vest, vase and zipper pictures come as `-r2` files. The old ones stay as they are and stay banned.
- Zero and yogurt can be named other ways: name-test each with a K boy's eyes before it is used in a check, or teach the name first.

**PLACE (ART POOL rule):** KREAD-FIX is DONE and `kr-unit.js` has been quiet since about 13:00 UTC, so any available builder may claim this:
1. Write your session and the UTC time here.
2. Put the pictures in `kr-unit.js`.
3. Play r22, r27, r28, r30, r31 and r43 at 1366 and 390.
4. Write PLACED with the commit and the look link, then release it.

**CLAIMED to place: session_0185JPkxwtKw228ZfkseTthv, 2026-12-22 19:20 UTC** (lock `claude/claim-kread-place`). Only the PIC map, DIG and BAN lines in `kr-unit.js`; KREAD-FEEL's work in the same file is left as it is.

| # | File name (art/pics/...) | Screen and size | Exact prompt | Lessons waiting | Ordered by (row) | Status |
|---|---|---|---|---|---|---|
| KR-1 | kabc-pic-jacket.webp | K reading letter cards, square | A plain zip-up boy's jacket, navy, zipped, no hood strings, front view, plain light background, no text | k-read r27 (j) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-jacket.webp` e5a1b9ea71d3 |
| KR-2 | kabc-pic-jump-rope.webp | K reading letter cards, square | A jump rope with two red wooden handles, the rope lying in a loose loop, plain light background, no text | k-read r27 (j) | KREAD-FIX | REUSE (no new picture): `art/pics/ws3-g-jump-rope.webp`, already in the library |
| KR-3 | kabc-pic-vest.webp | K reading letter cards, square | A plain gray knitted sweater vest, V neck, front view, plain light background, no text | k-read r28 (v) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-vest-r2.webp` 0150b40c0be7 (map to it in kr-unit.js; the old one stays banned) |
| KR-4 | kabc-pic-vase.webp | K reading letter cards, square | An empty blue glass vase, no flowers, plain light background, no text | k-read r28 (v) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-vase-r2.webp` b58ad71b1107 (map to it in kr-unit.js; the old one stays banned) |
| KR-5 | kabc-pic-yogurt.webp | K reading letter cards, square | A small cup of white yogurt with a spoon in it, no label words, plain light background | k-read r30 (y) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-yogurt.webp` 48264a4a3da5 (name-test first) |
| KR-6 | kabc-pic-zipper.webp | K reading letter cards, square | A straight closed metal zipper sewn on blue cloth, seen from the front, plain light background, no text | k-read r31 (z) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-zipper-r2.webp` 3ddec8a96d4d (map to it in kr-unit.js; the old one stays banned) |
| KR-7 | kabc-pic-zero.webp | K reading letter cards, square | A big round number 0 made of wooden blocks, plain light background, nothing else | k-read r31 (z) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-zero.webp` f6aef8ee0e8d (name-test first) |
| KR-8 | kabc-pic-cherries.webp | K reading digraph cards, square | Two red cherries joined on one green stem, plain light background, no text | k-read r43 (ch) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-cherries.webp` 5bf76f05f47f |
| KR-9 | kabc-pic-chick.webp | K reading digraph cards, square | One fluffy yellow baby chick standing, side view, plain light background, no text | k-read r43 (ch) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-chick.webp` 7224d3a06aac |
| KR-10 | kabc-pic-three-fingers.webp | K reading digraph cards, square | A boy's hand holding up three fingers, palm out, plain light background, no text | k-read r43 (th) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-three-fingers.webp` 64a947d4beed |
| KR-11 | kabc-pic-thermometer.webp | K reading digraph cards, square | A plain glass thermometer with a red line, standing up, plain light background, no numbers | k-read r43 (th) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-thermometer.webp` 5dfc27c11902 |
| KR-12 | kabc-pic-rug-oblong.webp | K reading letter cards, square | A plain oblong rug with a fringe at both ends, brown and cream stripes, lying flat on a wooden floor, seen from above at a slant, no text | k-read r22 r23 r35 r36 (rug, now off the list) | KREAD-FIX | READY TO PLACE: `art/pics/kabc-pic-rug-oblong.webp` 1c1a3976d3f1 |
