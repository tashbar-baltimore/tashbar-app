# Picture order GAME-MEAS-3: The Last Cable Car, the Sky Line ride (2.0 game, seat G-CABLE)

Ordered by seat G-CABLE (session_0185JPkvc2SPVbKe7jkx2jbJ), 2026-12-23, for the Sky Line (`v2/app/games/cable-car/sky.js`, MONDAY
"GAME LOOP FIRST"): every stop is now a ride he drives, side on, across the stop's painted place. Today the ride uses only library art
(`cc-car`, the stop's `g1-*-bg` painting, `snow-pine-a/b`, `game-sky-pines`, `ycb-cloud-1`, `game-eagle-flat`, `game-crystal-flat`,
`cc-keepsakes`); code draws only the cables, light, sparks and speed lines. These pictures make the ride its own world and show the bunk
inside the car. **Nothing waits on them:** the game is playable now; each one replaces a stand-in when it arrives.

Style: the same bright painted look as `cc-title.webp` and `cc-car.webp` (send both as the reference with every line). Cut-outs on a
transparent background. Boys and men only; modest, frum; no text, letters or numbers anywhere; no other religions' symbols. Cast:
Rebbe Adler and the three boys exactly as in `cc-open-1.webp` and `cc-bunk-walk.webp` (send them as the cast reference).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Replaces | Status |
|---|---|---|---|---|---|
| 1 | cc-car-bunk.webp | the car he drives, 800x900, transparent | The same red mountain cable car as the reference (same grip, arm, shape and stripes, same front three-quarter view, same framing), but now Rebbe Adler and the three boys (Yossi, Shloimy, Baruch, as in the cast reference) look out of its lit windows, smiling, one boy waving. The cable through the grip runs straight left to right. Transparent background; no text. | the empty `cc-car` | TO ORDER |
| 2 | cc-car-rival.webp | the rival car, 800x900, transparent | The same cable car shape and framing as the reference but painted deep blue with white stripes; a different, friendly Rebbe (grey beard, black hat) and two other boys in the windows, one waving back. Straight cable through the grip. Transparent background; no text. | `cc-car` turned blue by code | TO ORDER |
| 3 | cc-gate.webp | the platform gate on each cable, 512x512, transparent | A small wooden boarding gate that hangs from a cable: a painted wooden frame with a swinging half-door and an empty cream sign board on top (the board blank, no text), seen from the side, warm brass hinges. Transparent background. | the code-coloured board frame (the board's number stays live text) | TO ORDER |
| 4 | cc-tower.webp | cable towers passing behind the line, 512x1024, transparent | A tall steel cable car support tower with a crossbar holding three pulley wheels at three heights, seen from the side, grey steel, a little snow on the crossbar. Transparent background; no text. | (none: the cables run free today) | TO ORDER |
| 5 | cc-eagle.webp | the eagle that flies down the line, 1024x384, transparent | A painted golden eagle in flight seen from the side, wings spread wide, a curious, slightly comic look, flying left. Transparent background. | `game-eagle-flat` (a 3D render) | TO ORDER |
| 6 | cc-goat.webp | a humor moment on a tower top, 512x512, transparent | A painted mountain goat with a little beard standing on a rocky ledge, looking straight at the viewer, chewing a pine twig, funny but gentle. Transparent background. | (new: Rebbe's line "Even the goat is on time!") | TO ORDER |
| 7 | cc-station.webp | the end of each ride, the station he rolls into, 1100x620, transparent | A small wooden mountain cable car station platform seen from the side, a roof with lanterns, an empty bench, the cable running into it straight from the left; nobody on it. Transparent background; no text. | the stop's painting (the car just stops today) | TO ORDER |

How to place (whoever holds seat G-CABLE, or any free builder under the ART POOL rule): 1 in `sky.js` SRC.car (grip at the same
place, or measure it again); 2 in `rival()` (drop the hue filter); 3 behind each `.ccs-board`; 4 and 6 as items drawn behind the
cables; 5 in SRC.eagle; 7 drawn at `arriveS`. Catalog rows with `node tools/art-catalog.js`, then look at 1366 and 390.
