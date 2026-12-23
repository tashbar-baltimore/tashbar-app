# Picture order G5FRAC-KIT: the kiddush counter, Grade 5 fractions (4 see-through pieces)

Ordered 2026-12-23 by session_01T4M7XpGgVKnavCcFQcK2yA (art pool), for the unit of seat L-45-G5FRAC (`v2/app/g5-math/ufr6.js`, `mfr6.js`, `dfr6.js`).
Status per row: OPEN → READY TO PLACE (file, sha256, path) → PLACED (commit, link). **Place:** L-45-G5FRAC, or any free builder if it has no commit
on these three lessons in 2 hours (ART POOL rule). Look at 1366 and 390, then write PLACED with the commit and the link.

**Why (the learning need):** fresh review 1 (`docs/v2-gallery/reviews/l45-g5frac-fresh.json`) scored feel 3 on all three because the jugs, cups and
plates he acts on are drawn in code on the library scene (`L-45-G5FRAC-HANDOFF.md`, "Waiting for art"). He pours juice between jugs marked in parts
(ufr6), fills a/b of a tray of kiddush cups (mfr6), and cuts a piece of kugel until each plate gets one part (dfr6). These pieces make those acts real.
**Already in the library, no order:** the kugel pan `bake-kugel-pan` (dfr6 uses it; mfr6 can too), the scene `g3-kiddush-kitchen-wide`.
**Searched first (art/CATALOG.md):** `cc-jug-gallon` is full of apple juice with a loop handle (the lesson needs an empty jug it fills in parts);
`empty-glass-jar` lies on its side; no kiddush cup, no plain plate seen from above.

**Every piece:** warm painted storybook style matching the reference `art/pics/g3-kiddush-kitchen-wide.webp` (attach it); one object, no people, no
hands; fully transparent background (PNG with alpha, delivered as WebP at most 200 KB); straight front or straight top view as written; no text,
letters, numbers, measuring marks or labels (the lesson draws the part lines, the juice level and every number itself, sharp, over the picture).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Status |
|---|---|---|---|---|
| 1 | g5f-jug-empty.webp | ufr6 the pour: 2-3 jugs on the counter, 512x768 portrait, transparent | One tall empty clear glass jug with straight up-and-down sides and a flat bottom, a small pouring lip and a simple handle on the right, seen straight from the front at eye level, the glass clear enough to see through, soft highlights on the left edge; nothing inside; transparent background; no marks, lines, text or numbers on the glass. | OPEN |
| 2 | g5f-kiddush-cup-empty.webp | mfr6 the cups act: up to 12 on a tray, 256x256, transparent | One small plain silver kiddush cup (becher) on a short stem and round foot, seen straight from the front, empty, polished, simple smooth sides with no engraving; transparent background; no text, letters or symbols. | OPEN |
| 3 | g5f-kiddush-cup-full.webp | mfr6 the cups he fills, 256x256, transparent | The same silver kiddush cup as g5f-kiddush-cup-empty, same size, angle and light, now filled to just below the rim with dark red grape juice; transparent background; no text, letters or symbols. | OPEN |
| 4 | g5f-plate-top.webp | dfr6 the share: one plate per boy (2-6), 256x256, transparent | One plain round white dinner plate with a thin silver rim, empty, seen from straight above; soft shadow inside the rim; transparent background; no pattern, text or symbols. | OPEN |

**How each is placed (for the builder):** 1. ufr6 `jugs()`: the painted jug replaces the drawn outline; the juice is a code rectangle clipped inside
the glass at the right height, and the thick and thin part lines stay code-drawn over it. 2-3. mfr6 `cups()`: empty cups in b rows on the tray; a cup
he fills swaps to the full one. 4. dfr6 share: one plate per boy under the piece he gets. mfr6 serve: swap the drawn pan for `bake-kugel-pan` now
(library; does not wait on this order). **DONE 2026-12-23** (mfr6 pan and small pans on bake-kugel-pan; robot Done 1366 and 390 FAILS 0; MISTAKES 0).
