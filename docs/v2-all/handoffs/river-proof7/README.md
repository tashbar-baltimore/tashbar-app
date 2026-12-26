# River proof 7: exact `99fda7af7` on `claude/festive-wright-71rmhk-river8`

Built on proof 6 `eb7e9d59a`, which stays frozen (REV-RIVER-FLAG-6 PASSED it, 0 MUST, 2 SHOULD). Two files: `v2/app/games/river/world.js` and `game.js` (+9 -5).

**SHOULD 1, a passed row:** when he lets a crate row go by, both of its crates now sink, as the other crate already did after a hit. Row 2 is the only thing ahead. The test read `W.waveSeen()` lists every crate still on the water.

**SHOULD 2, saying the lines:**
- The cargo miss line ("4 twelfths is 2 sixths, not 1 sixth. 1 sixth = 2 twelfths.") and "It floated by" are now said aloud.
- With a row 2 waiting, the same spoken line ends "1 more crate that is X". The row-2 card was not said before.
- Otherwise the next rope's question starts only when the line ends (STAGE.speakThen). Before, it started 0.9 s later and cut the line off.
- Fluent play has no misses, so its timing is unchanged.

**Evidence** (`srv.js` with `SPEECHLOG=1` records every line said, ended or cut; `river9f.js` adds `FLOAT=1|2`, which lets row 1 or row 2 go by):

| Check | Result |
|---|---|
| FLOAT=1, 1366 W5: row 1 lets go by | the 2 passed crates at -5 m show no board (0 ms, 0.7 s, 2 s); row 2 shows at 9 m; card "1 more crate that is 3/6". Said in full: "It floated by. 1 more crate that is 3 sixths." Then the next rope's question. |
| FLOAT=2, 390 W6: row 2 lets go by | said "It floated by. The next rope is coming." The next question starts 0.1 s after it ends. |
| SLOW=4000, 1366 W5 keys, with a cargo miss | the miss line plus "1 more crate that is 1 sixth" said in full. 38 ropes, 0 page errors. None of the new lines is ever cut off. |
| SLOW=4000 + ROW2IDLE, 390 W6 touch | idle row 2: crate stays at 9.0 m, decisions 5 → 5, speed 0. 36 ropes, 0 page errors. |
| Pace, fluent W5 1366 number pad | 47 choices in 241 s = 11.7 a minute (proof 6: 12.0) |
| Pace, fluent W6 390 touch, 3 runs | 10.6 and 11.1 a minute; one run 8.0 (a gorge "Got it" screen held 23 s). Proof 6 rerun the same day: 11.2. |
| Bank (`erall.js`) | 771 items, 637 cargo checks, 415 two rows, 0 wrong (same as proof 6) |

Other lines that are cut off (the fork line, stage titles, praise, a rope question when the slow harness waits) are the same as before. This change adds no cut.

Build: `V2_OUT=<dir> node v2/build.js`. Then `WTB=<dir> FLUENT=1 FLOAT=1 SPEECHLOG=1 node river9f.js 1366 768 W5`, with proof 6's `river9.js` and `erall.js` from `../river-proof6/`.

**Seat REV-RIVER-FLAG-7 is free.** I do not self-pass, and the reviewer should not be the proof 6 reviewer if possible. No deploy.
