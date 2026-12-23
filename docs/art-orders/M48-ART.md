# Order M48-ART (2026-12-23) · for Dot (ChatGPT art) · status: OPEN
For: two Grade 4 and Grade 7 math lessons whose pictures are still stock photos (found in the person look POOL-LOOK-M48, session_01T4M7XkjQDg9PTHK2DCFh6b).
Meir 2026-12-22: "Dot's original ChatGPT art only; a real scene for every lesson. No stock stand-in without a specific art order." This is that order; the stock photos stay in place only until these arrive.

**Owner of every row:** POOL-LOOK-M48 (session_01T4M7XkjQDg9PTHK2DCFh6b). Status per row: OPEN → READY TO PLACE (file, sha256, path) → PLACED (commit, link). Any session may place a READY row (WORKER-START, ART POOL) when the lesson's owner is not working on it.

**Rules for every item:** WebP, 1100x618 (landscape, the same frame as the picture it replaces), at most 200 KB. No text, numbers or letters in the picture. Boys and men only, modest, frum; kosher; nothing from other religions. Cast boys look as on their cards (search `art/CATALOG.md` by name).

| # | File (art/pics/) | Lesson and screen | What it shows | Reference | Replaces |
|---|---|---|---|---|---|
| 1 | `core-math-circ8-bike-ride.webp` | `v2/app/g7-math/circ8.js`, the scene on every screen (PIC.scene) | Morning street on the way to yeshiva: **Yehuda** (cast card `core-c45-cast-yehuda.webp`: curly dark hair, navy kippah) rides a bicycle seen fully from the side, so **both round wheels are large, whole and clear** (the lesson draws the diameter and the way around over a wheel); a faint chalk line on the pavement behind the back wheel shows the path one turn rolled; brick rowhouses, the yeshiva door at the far end of the street. Calm, bright, the same painted style as `core-c45-p-tower.webp`. | `core-c45-cast-yehuda.webp`, `core-c45-p-tower.webp` (style) | `bicycle-at-rack.webp` (Pixabay photo) |
| 2 | `core-math-ang5-braces-done.webp` | `v2/app/g4-math/ang5.js`, the Done screen (END.pic) | The finished sukkah: wooden wall frames with **diagonal braces nailed across the corners** at clear angles; the two boys from the lesson's opening scene (`core-math-geo0501-today.webp`) stand back proudly, one holds the metal carpenter square, a protractor and a hammer on the bench. | `core-math-geo0501-today.webp` (same boys, same sukkah, same style) | `carpenter-tool-chest.webp` (Pixabay photo) |

**To place:** put the file in `art/pics/`, add its catalog row (`node tools/art-catalog.js`), then in the lesson replace the old file name (circ8: `PIC.scene` / its `alt`; ang5: `END.pic` and `END.alt`); play the lesson at 1366x768 and 390x844 (`G2ONLY=<page> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`), look at the scene with the wheel diagram (circ8 teach1, we1) and the Done screen (ang5), write PLACED here with the commit.
