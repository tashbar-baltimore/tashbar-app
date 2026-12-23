# M7-LIFT picture order (Level 7 math, circ8; seat M7-LIFT, session_01RanvkotXJHDcmB6oM3bLm2, 2026-12-23)

Why: `g7-math/circ8` (the circumference and area of a circle) opens on `bicycle-at-rack.webp`, a Pixabay stock photo. Meir 2026-12-22:
"Dot's original ChatGPT art only ... a real scene for every lesson. No stock stand-in without a specific art order." This is that order.
The lesson story: Yehuda rides his bike to yeshiva; one turn of a wheel lays its whole edge on the road (the circumference).
Searched `art/CATALOG.md` first (bike, bicycle, wheel, cycling, yeshiva): only the stock photo. geo8 (water tower, school-owned art)
and scale8 (1890 Baltimore map, public domain, a real map) already meet the rule.

Rules: `docs/HANDOFF-PICS.md` (boys and men only, modest frum dress, no text inside the picture). Cast: Yehuda Benaim must look like
`art/pics/core-c45-cast-yehuda.webp` (attach it as the reference).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Lessons waiting | Ordered by (row) | Status |
|---|---|---|---|---|---|---|
| M7L-1 | g7-circ8-bike-ride.webp | g7-math/circ8 scene (hook, every screen's picture, done), 1200x750 landscape; the left 60% stays calm (on a phone a work board covers it) | Warm, bright cinematic storybook illustration, morning. A frum boy of about 13 (Yehuda: same face, hair, kippah, white shirt and dark trousers as the reference card) rides a bicycle along a quiet tree-lined Baltimore street toward a brick yeshiva building in the background. Side view, the whole bike in the frame, its front wheel large and clear with bright orange rims. Behind the back wheel, a thin painted chalk line runs along the road the length of exactly one turn of the wheel, with a small chalk dot on the tire where it started, as if he measured one turn. Tzitzis strings visible, a backpack on his back. No text, no letters, no numbers anywhere. | g7-math/circ8 | M7-LIFT | ORDERED 2026-12-23 |

When it arrives: check it against the prompt and the cast card, add the catalog row (`node tools/art-catalog.js`), then in
`v2/app/g7-math/circ8.js` change `PIC.scene` to `/pics/g7-circ8-bike-ride.webp` and its alt text; look at 1366 and 390, write
`PLACED` with the commit here. Until then the stock photo stays (labels and inputs sit on the work board, clear over it).
