# Picture order CASE-RUN-2: Reb Tzvi seen from behind (The Case Files note chase), 3 pictures

Ordered by seat G-CASE (session_012D4Av5Bh9jDPnjBu8vZejf), 2026-12-25, for Meir's DEC24 22:16 ET playtest ("kids appear to walk backwards").
Why: in the chase the camera is behind the runners. Avi and Dov now run with Dot's back-view strip `game-e4-boys-run` (CASE-RUN #1).
Reb Tzvi has only a front picture (`game-e4-reb-tzvi`) and a side run strip (`game-e4-tzvi-run`), so until these come he never runs
down the street with them: he waits ahead facing the boys and runs in from the side (honest temporary staging, not finished).
Reference pictures to attach: `art/pics/game-e4-reb-tzvi.webp`, `art/pics/game-e4-tzvi-run.webp`, `art/pics/game-e4-boys-run.webp` (same light, same style).
Screen: `v2/app/games/case/chase.js` (Reb Tzvi beside the boys on the left walk), 1366x768 and 390x844. Transparent background, no text.

| # | File name (art/pics/...) | Size | Exact prompt | Status |
|---|---|---|---|---|
| 1 | game-e4-tzvi-run-back.webp | sprite strip, 4 equal cells of 275x275 (1100x275), transparent | Reb Tzvi from the reference pictures (a young newspaper editor about 30: short dark beard, black kippah, white shirt with rolled sleeves, dark vest, ink-smudged canvas apron, pencil behind his ear), running AWAY from the viewer down a street, seen straight from behind: four frames of one smooth running stride left to right (left foot forward, passing, right foot forward, passing), one hand holding his kippah, a rolled newspaper in the other. Same painted 3D style and warm dusk light as the reference strip of the two boys running from behind. Full body in every cell, feet on the same ground line, nothing cropped. Transparent background, no text, no shadow. | ordered |
| 2 | game-e4-tzvi-turn.webp | sprite strip, 3 equal cells of 341x341 (1023x341), transparent | The same Reb Tzvi turning from running away (three-quarter from behind, looking over his left shoulder back at the viewer with a warm smile and pointing ahead) to facing the viewer: three frames of one turn, left to right. Same style, light and ground line as row 1. Transparent background, no text. | ordered |
| 3 | game-e4-tzvi-wave.webp | 512x512, transparent | The same Reb Tzvi standing still facing the viewer by a street lantern post (no lantern drawn), waving the boys on with one arm high and the rolled newspaper in the other hand, cheerful. Full body, same style and light. Transparent background, no text. | ordered |

When they arrive: place row 1 for his run beside the boys (frame by distance, as `boysPose` in chase.js does), row 2 when he turns to talk, row 3 while he waits; catalog rows by `node tools/art-catalog.js`.
