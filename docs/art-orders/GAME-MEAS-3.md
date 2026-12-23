# Picture order GAME-MEAS-3: The Last Cable Car, The Sky Line (2.0 game, seat G-CABLE)

Ordered by the G-CABLE seat (session_01BjE2DdMWJdDjSQh7DGtQgY), 2026-12-23, for "The Sky Line" (`v2/app/games/cable-car/run.js`):
the boy now pilots the cable car himself in 3D, between three cables; the cable he is on at the switch tower is his answer. Today the
line's towers, beams, switch buffers and station are plain shapes made in code, Reb Zalman's supply car is our red car tinted blue,
and our car is the front-view picture although the camera rides behind it. These pictures replace every stand-in (MONDAY: "Dot's
original ChatGPT art only; one cinematic world per game"). Style: the same bright painted look as `cc-title.webp` and `cc-car.webp`
(send both as the reference with every line). Boys and men only; modest, frum; no text, letters or numbers anywhere (the plaques
stay blank: the game writes the answers on them); no other religions' symbols. The game plays without these today; they block nothing.

Each picture is a cut-out on a transparent background (PNG or WebP), so it can stand in the 3D world as a flat painted card.

| # | File name (art/pics/...) | Screen and size | Exact prompt | Status |
|---|---|---|---|---|
| 1 | cc-car-back.webp | The Sky Line, our car seen from behind (the camera rides behind and a little above it), 800x900, transparent | The same red mountain cable car as the reference picture, seen from directly behind and a little above, hanging from its grip arm on one straight steel cable that runs away from the viewer into the distance; warm light in the windows; the back window shows three boys' heads with dark kippot and one man's head with a black kippah (Rebbe Adler), seen from behind; transparent background; no text, letters or numbers. | SENT 2026-12-23 |
| 2 | cc-car-blue.webp | The Sky Line, Reb Zalman's supply car on its own cable, 800x900, transparent | A blue mountain cable car of the same shape and painted style as the reference red car, seen from behind and a little to the side, hanging from its grip arm on a straight cable; a wooden crate of apples and a big round cheese wheel visible through the side window; transparent background; no text, letters or numbers. | SENT 2026-12-23 |
| 3 | cc-zalman.webp | The Sky Line, Reb Zalman beside his lines ("Catch me if you can!"), 600x700, transparent | Reb Zalman, a cheerful round-faced Jewish man about sixty with a short grey beard, a black kippah and a blue work jacket over a white shirt with tzitzis showing, leaning out of a blue cable car window and waving with a big grin, from the chest up; painted style of the reference; transparent background; no text. | SENT 2026-12-23 |
| 4 | cc-pylon.webp | The Sky Line, the towers along the line (seen from behind the car, a little above), 768x1024, transparent | A tall cable car pylon tower of dark wood and black steel with a wide crossbar at the top holding three sets of cable wheels side by side, seen straight on from a little above, snow on the crossbar; transparent background; no text, letters or numbers. | SENT 2026-12-23 |
| 5 | cc-switch-tower.webp | The Sky Line, the switch tower where he picks his cable, 1536x1024, transparent | A wide wooden and black-steel switch gantry over three parallel cables, seen straight on from behind and a little above: two strong posts, a beam across the top with three cable wheels, and above each wheel one blank wooden plaque board with a brass rim (nothing written on them), small lanterns on the posts; transparent background; no text, letters or numbers. | SENT 2026-12-23 |
| 6 | cc-station-platform.webp | The Sky Line, the station where the car docks (watch and units jobs), 1536x1024, transparent | A small mountain cable car station seen from the cable line as a car arrives: a wooden platform with a pitched red roof, a big round station clock with a blank face and no hands, a bench, a lantern and a rope railing; transparent background; no text, letters or numbers. | SENT 2026-12-23 |
| 7 | cc-gust.webp | The Sky Line, the wind warning (instead of the word-only "Wind!" sign), 512x512, transparent | A painted swirl of white wind with a few pine needles and snowflakes caught in it, blowing from left to right; transparent background; no text. | SENT 2026-12-23 |

Sound (not a picture; search the library first, `art/CATALOG.md`): a soft "clack" for the switch (today game-sfx-click), a friendly
brass horn honk (today game-sfx-click), a gull squawk (today game-sfx-soft-miss), cable hum while riding. If none fits, order them with
the next sound order.

When they arrive (Drive "Tashbar Art Inbox"): check each against this list, add to `art/pics/` with catalog rows, and in `run.js`
replace: mkCar(0xffffff) sprite -> cc-car-back; rival tint -> cc-car-blue; towers' posts and beams -> cc-pylon billboards;
w.towers[0] and the plaques' halos -> cc-switch-tower billboard (the DOM plaques stay on top, pinned to its blank boards); the station
house model -> cc-station-platform; the wind sign -> cc-gust. Look at 1366 and 390 after.
