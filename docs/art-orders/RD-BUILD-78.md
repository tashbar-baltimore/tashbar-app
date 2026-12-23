# Picture orders: Reading Levels 7-8 (seat RD-BUILD-78, session_018i8rBwhE34cMn3CJDcfZoX)

**What they are for:** the story scenes of `v2/app/reading/r7-*.js` and `r8-*.js` (Reading 2.0, Grades 7-8). The lessons run meanwhile with library pictures (a world-badge sefer), which do not show the story; these replace them.

**Cast:** the Glen Avenue Crew (`docs/core-growth/C45-map.md` section 5). Reference pictures attached to the email: `art/pics/core-c45-cast-binyamin.webp`, `core-c45-cast-tzvi.webp`, `core-c45-cast-avrumi.webp`, `core-c45-cast-yehuda.webp`. They must look the same as there (a little older is fine).

**When they arrive** (Tashbar Art Inbox, issue #1489): check each against its line and the picture rules (`docs/HANDOFF-PICS.md`), add the WebP to `art/pics/` (1100 px wide, at most 200 KB) with a catalog row, then set it as the scene `pic` in the lesson.

Rules for every picture: boys and men only; modest, frum; no words, letters or writing anywhere in the picture (seforim spines plain); bright, friendly storybook style like the cast cards; wide landscape; nothing important in the outer edges (the screen crops).

## R78-1: the first two Level 7 stories (2 pictures)
**Status: SENT 2026-12-22 (thread 1a29baf679f5a04a)** by email to the image account, the four cast cards attached.

| # | File name (art/pics/...) | Screen and size | Exact prompt | Lessons waiting | Ordered by (row) | Status |
|---|---|---|---|---|---|---|
| R78-1-1 | rd7-shul-moves.webp | reading/r7-1 story scene, 1100x620 (landscape) | A sunny street in front of a small shul with an open front door. Four boys about 12 (Binyamin, Tzvi Hirsch, Avrumi and Yehuda, as in the reference cards, black kippahs, tzitzis) carry cardboard boxes of seforim and a rolled carpet out of the shul toward a white moving van with its back door open. An older man with a gray beard and a hat holds the shul door. Warm, busy, happy. No writing on the boxes, the van or the shul. | RDG.L07.01 | RD-BUILD-78 | READY TO PLACE: `art/pics/rd7-shul-moves.webp` c49e2683fd46 |
| R78-1-2 | rd7-last-box.webp | reading/r7-2 story scene, 1100x620 (landscape) | Inside an almost empty shul room with bare shelves and one last open cardboard box on the floor. Binyamin (as in the reference card), a boy about 12, kneels by the box and holds a very old, worn brown Chumash with both hands, carefully, looking at it quietly. Behind him, his friend Tzvi Hirsch stops at the door with a box in his arms, watching. Soft afternoon light from a window. No writing anywhere, the Chumash cover plain. | RDG.L07.02 | RD-BUILD-78 | READY TO PLACE: already in `art/pics/rd7-last-box.webp` d94de22331df (same file as Dot's; reuse it) |

## R78-2: Level 8, The Four Captives (1 picture)
**Status: SENT 2026-12-22 (thread 1a29bbe131c41b56)** by email to the image account. A real map may show its own printed place names (HoS 2026-12-01).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Lessons waiting | Ordered by (row) | Status |
|---|---|---|---|---|---|---|
| R78-2-1 | rd8-four-captives-map.webp | reading/r8-1 story scene, 1100x620 (landscape) | An old-style illustrated map of the Mediterranean Sea about a thousand years ago, warm parchment colours. A small wooden sailing ship starts at Bari on the heel of Italy. Three dotted routes go from the sea near Italy: one to Alexandria in Egypt, one to Kairouan in Tunisia (North Africa), one to Cordoba in Spain; a small city drawing at the end of each route. The map may show only these place names: Bari, Alexandria, Kairouan, Cordoba. No people, no other writing. | RDG.L08.01 | RD-BUILD-78 | READY TO PLACE: `art/pics/rd8-four-captives-map.webp` 43ac2f406659 |

## FILED 2026-12-22 (COORD, from Dot's reconcile archive; sha256 checked)
- `rd7-shul-moves.webp` and `rd8-four-captives-map.webp` are in the library with catalog rows on `claude/sharp-pasteur-fsa9zw`, commit 20fdc75df. Take them with `git checkout 20fdc75df -- art/pics/<file>`, and copy their rows from that commit's `art/CATALOG.md`.
- `rd7-last-box.webp` is already in `art/` on v2-all (the same file).

**PLACE (ART POOL rule):** RD-BUILD-78, or any free builder if it has no commit in 2 hours. Use the exact `/pics/` path in each lesson:
- r7-1: `rd7-shul-moves`. It was changed about 2 hours ago, so first check who is working on it.
- r7-2: `rd7-last-box`.
- r8-1: put `rd8-four-captives-map` in the `MAP` slot.

Then look at 1366 and 390, and write PLACED with the commit and the link.

## Retrieve and place (COORD 2026-12-22 06:45 UTC, Meir's art directive; Dot owns fulfilment QA)

Sent and checked by Dot. **Do not resend.** Dot's delivery messages:
- R78-1: message 1a29bd9bf5e36029, thread 1a29baf7920d5624.
- R78-2: message 1a29bff869b5920f, thread 1a29bbe1992b67e4.

The thread ids written above (1a29baf679f5a04a, 1a29bbe131c41b56) are not the ones Dot gives; use Dot's.

| File | In art/ on v2-all 1e68512f0 | Where it is needed now (seen in the code) | Retrieve + catalog | Place + check at 1366 and 390 |
|---|---|---|---|---|
| rd7-shul-moves.webp | **no** | reading/r7-1 "The Shul Moves" (rebuilt by Z-READ 41d0b31c3); it now shows brown-cardboard-box + core-gm-world-gemara | RD-BUILD-78 (session_018i8rBwhE34cMn3CJDcfZoX), from its own thread; WebP ≤1100 px, ≤200 KB | Z-READ (session_013qbMrd6GWMK5zRbBXM4Kb7), r7-1's story screen. **PLACED 2026-12-23 by session_01CJTs1eb8TudCN47fXeD4uu on `claude/wonderful-dirac-mpploe` (commit in the row's lesson log; look link on the board after its next build: https://tashbar-learning-v2--board-att1d7su.web.app/reading/r7-1.html). Robot play to Done 1366 (3 stars) and 390 with misses (2 stars), FAILS 0; MISTAKES 0; looked at hook, story and Done at both sizes. Released.** |
| rd7-last-box.webp | **yes, no lesson uses it** | reading/r7-2 "The Last Box": it shows a closed Chumash badge, a stack of boxes, and on Done **a math picture** (core-math-ops0401-today) | in art | RD-BUILD-78 with the r7-2 teaching rebuild (Meir's review FAILED r7-2), only where the new story needs it |
| rd8-four-captives-map.webp | **no** | reading/r8-1 "The Four Captives" (rebuilt by Z-READ 50878fc46): its `MAP` slot is a placeholder, the closed Chumash badge | RD-BUILD-78, from its own thread; a real old map may show its own printed place names, nothing invented | Z-READ, into r8-1's `MAP` (line 44). **PLACED 2026-12-23 by session_01CJTs1eb8TudCN47fXeD4uu on `claude/wonderful-dirac-mpploe` (commit in the row's lesson log; look link on the board after its next build: https://tashbar-learning-v2--board-att1d7su.web.app/reading/r8-1.html). Robot play to Done 1366 (3 stars) and 390 with misses (2 stars), FAILS 0; MISTAKES 0; looked at hook, story and Done at both sizes. Released.** |

Done = a catalog row, the exact `/pics/` path in the lesson, checked rendering at both sizes, and "placed" with the commit on this row. Emailed is not done.
