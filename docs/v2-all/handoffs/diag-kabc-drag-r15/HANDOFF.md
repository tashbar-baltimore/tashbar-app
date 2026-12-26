# DIAG-KABC-DRAG-R15: run 15 shards 7 and 10, K ABC "next drag" at about 243 s (1366)

Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c, candidate `77a714a33`. Evidence only; no shared edit.
Disclosure: I built FIX-KABC-R25-STALL `d5c93ce6c` (the stand-in voice in k-abc-paths.js), which is in the candidate. I built and reviewed nothing else in K ABC.

## What failed (CI logs, jobs 160483801824 / 160483801904)
- Shard 7: k-read/r16 (game g-hunt, u=4), "did not reach its end in 244 s (still play, round 6, step 12, next drag)". This is the LAST drag of the game.
- Shard 10: k-read/r25#1 (its first more-game: **slide**, u=5, not f-hunt), round 5, step 9, at 242 s (the slide game has 6 rounds and 14 steps).
- Both stopped at the 240 s limit in play() (k-abc-unit1.js), still moving forward.

## Answer: slow motion, not a lost drag
1. **FIX-KABC-R6-CLOCK `12b974f60` (REV PASSED by 3CC) is in NO candidate:** 84070ca51, f850da76a, b0c637975, 61fc5dd38, 25c62f989, 77a714a33. The board does not have it either. kit3d.js still clamps the game clock at `Math.min(0.05, real)`, so on a 3-5 frame/s runner every move and voice gap runs at 0.15-0.25x speed. Run 10 and run 14 failed the same way (r16/r25, shards 7/10). Its 2 files (kit3d.js, k-abc-unit1.js) apply clean to 77a714a33.
2. **Probe** `dk.js` plays the game page with the same stand-in voice and the same moves as play(), with a real mouse or real touch (CDP touch events), logging every move. c = candidate, p = candidate + 12b974f60 kit3d.js line only.

| game | speed | c: end, s | p: end, s | drags slow to accept c/p |
|---|---|---|---|---|
| r16 g-hunt 1366 | free (5 fps) | 54 | - | 0 |
| r16 g-hunt 1366 | cap 2 (1 fps) mouse | 142 | 61 | 6 / 0 |
| r16 g-hunt 1366 | cap 2 (1 fps) TOUCH | 142 | 61 | 6 / 0 |
| r16 g-hunt 1366 | cap 6 | 74 | 50 | 0 / 0 |
| slide u=5 1366 | free (4.5 fps) | 87 | - | 4 |
| slide u=5 1366 | cap 2 (1 fps) | 133 | 62 | 10 / 3 |
| slide u=5 1366 | cap 6 | 75 | 55 | 4 / 3 |
| slide u=5 390 | free | 56 | - | 3 |
| r25 f-hunt 1366 | cap 2 (1 fps) | 57 | 23 | 3 / 0 |

- Every game ends at every speed and size, with 0 page errors.
- The fix makes the same game 2.2x faster on a slow screen (r16 142 → 61 s; slide 133 → 62 s). At the CI's ~243 s that gives about 110 s, under the 240 s limit.
3. **No drag a boy makes is lost.** Every "slow" drag in the log was taken:
   - **r16 (candidate):** the next try starts exactly where the first one dropped the piece (on its spot). The step just changed after the 5 s wait, because the drop plays in slow motion.
   - **slide:** after the right push, the sounds join (a 350 ms move) and each letter is said. For the 2nd push of a word that is 3 letters, longer than play()'s 5 s wait, so play() pushes again on the old target (the moved tile at ~771 px). By then the listener is gone, so that push does nothing. Same at 390, by mouse, and by touch.
   - The game code agrees: game.js and u2.js dragTile are event driven (pointerdown/move/up, no frame wait). A drag is missed only while `G.locked` or before the tile is there, and the probe never saw either.

## What to do (owners; nothing built again here)
- **COORD: adopt `12b974f60` (both files, already PASSED by 3CC). That is the fix for shards 7 and 10. No new patch is needed.**
- NIT for the K ABC test owner (FIX-KABC-TESTS lock): play() waits 5 s for the step and then acts again on the same old move. In slide this sends one extra push that does nothing. It causes no failure, so I propose no patch. If wanted: wait for `__abc.next` to change, not only `step`.
- Not tested: a real Chromebook. The CI runner itself was not reproduced (my machine draws ~5 frames/s; the frame cap stands in for it).

Re-run: `CW=<candidate checkout> DIST=<V2_OUT build> URL='/k-abc/play.html?u=5&g=slide&nomoney=1' FPS=2 [TOUCH=1] [W=390 H=844] OUT=x.json node dk.js` (NODE_PATH to global playwright).
