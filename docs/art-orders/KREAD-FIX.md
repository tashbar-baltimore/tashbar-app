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

**PLACED 2026-12-22 ~20:10 UTC by session_0185JPkxwtKw228ZfkseTthv, commit ab2d1091f** (lock `claude/claim-kread-place` released). In `kr-unit.js`: PIC map (vase, vest, zipper go to the `-r2` files, rug to `kabc-pic-rug-oblong`; new jacket, yogurt, zero, cherries, chick, three, thermometer), FIRST j/y/z, DIG ch/th, and vase, vest, zipper, rug taken off BAN. Zero and yogurt are named first in the 'Watch me. Meet a new letter.' step of r30/r31 ("Yogurt starts the same way.", "Zero starts the same way."), and every card has its speaker. Robot: r22 r27 r28 r30 r31 r43 reach Done at 1366 (3 stars) and 390 with misses (2 stars), 0 fails; mistakes 0. Claude look at both sizes: the new pictures show clean in the sorts and the check. For the fresh reviewer: the block zero is round like the ring (r31 'Zebra or rabbit?'), and the three-fingers hand could be called 'fingers'; both have the speaker. Look link (board preview, after its next build): https://tashbar-learning-v2--board-att1d7su.web.app/k-read/r31.html (also r22, r27, r28, r30, r43).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Lessons waiting | Ordered by (row) | Status |
|---|---|---|---|---|---|---|
| KR-1 | kabc-pic-jacket.webp | K reading letter cards, square | A plain zip-up boy's jacket, navy, zipped, no hood strings, front view, plain light background, no text | k-read r27 (j) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-jacket.webp` |
| KR-2 | kabc-pic-jump-rope.webp | K reading letter cards, square | A jump rope with two red wooden handles, the rope lying in a loose loop, plain light background, no text | k-read r27 (j) | KREAD-FIX | REUSE (no new picture): `art/pics/ws3-g-jump-rope.webp`, already in the library (not mapped: 'jump rope' is two words; j has jar, jacket, jam) |
| KR-3 | kabc-pic-vest.webp | K reading letter cards, square | A plain gray knitted sweater vest, V neck, front view, plain light background, no text | k-read r28 (v) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-vest-r2.webp` |
| KR-4 | kabc-pic-vase.webp | K reading letter cards, square | An empty blue glass vase, no flowers, plain light background, no text | k-read r28 (v) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-vase-r2.webp` |
| KR-5 | kabc-pic-yogurt.webp | K reading letter cards, square | A small cup of white yogurt with a spoon in it, no label words, plain light background | k-read r30 (y) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-yogurt.webp` |
| KR-6 | kabc-pic-zipper.webp | K reading letter cards, square | A straight closed metal zipper sewn on blue cloth, seen from the front, plain light background, no text | k-read r31 (z) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-zipper-r2.webp` |
| KR-7 | kabc-pic-zero.webp | K reading letter cards, square | A big round number 0 made of wooden blocks, plain light background, nothing else | k-read r31 (z) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-zero.webp` |
| KR-8 | kabc-pic-cherries.webp | K reading digraph cards, square | Two red cherries joined on one green stem, plain light background, no text | k-read r43 (ch) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-cherries.webp` |
| KR-9 | kabc-pic-chick.webp | K reading digraph cards, square | One fluffy yellow baby chick standing, side view, plain light background, no text | k-read r43 (ch) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-chick.webp` |
| KR-10 | kabc-pic-three-fingers.webp | K reading digraph cards, square | A boy's hand holding up three fingers, palm out, plain light background, no text | k-read r43 (th) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-three-fingers.webp` |
| KR-11 | kabc-pic-thermometer.webp | K reading digraph cards, square | A plain glass thermometer with a red line, standing up, plain light background, no numbers | k-read r43 (th) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-thermometer.webp` |
| KR-12 | kabc-pic-rug-oblong.webp | K reading letter cards, square | A plain oblong rug with a fringe at both ends, brown and cream stripes, lying flat on a wooden floor, seen from above at a slant, no text | k-read r22 r23 r35 r36 (rug, now off the list) | KREAD-FIX | PLACED ab2d1091f: `art/pics/kabc-pic-rug-oblong.webp` |
