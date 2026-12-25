# River proof 6 (G-WATER-12): two academic answers on one stretch

Exact candidate: `eb7e9d59a3ccfd207b61f71318627635de4433f7` on `claude/festive-wright-71rmhk-river7` (3 commits on frozen `4b844148b`; only `v2/app/games/river/game.js` and `world.js`). Builder: session_01JPKZXDSYPw7HZBdZUg2t7c. Not merged, not published.

## What changed
- After a right rope, the cargo check can be **two rows of crates on the same stretch**: "Catch the 2 crates that are 3/4." Row 1: 0.75 and a look-alike; row 2, 14 m behind: 6/8 and a look-alike. Each row is its own choice, judged alone (right, wrong, or let go = no answer, no credit). The card then says "1 more crate that is 3/4."
- Every right crate is an equal form of the rope's answer; every look-alike is not equal. A look-alike is the same change made to a wrong channel of the rope, or, when no channel fits, the classic slip for that form (4.8 = 4 80/100, not 4 8/100; 1/4 = 0.25, not 0.14; 3/4 = 6/8, not 5/8; 7/4 = 1 3/4, not 3 1/4; −3 = 1 − 4, not 4 − 1). Miss line: "5/8 is not 3/4. 3/4 = 6/8."
- Slow thinker: the boat eases up and stops 9 m before each row until he rows (unless he is rowing hard). The first cargo check stays one gold "Watch me" row; after a fork it stays one row.
- Two fixes found on the way: a finished crate row gives its crates back at once (before, after two rows the flood crates found no room and fell back to a rope); and a flood wave that falls back to a rope is never marked "Watch me", so it counts (before, such a rope never counted: a run stuck at "5 of 12").
- Negative fraction forms show the minus sign, not a hyphen ("−6 5/10", was "-6 5/10").

## Evidence (my runs; a fresh reviewer should rerun)
- Bank, every item 4 times (`erall.js`): 771 items, a cargo check on 637 (was 471), two rows on 415, **0 wrong** (every right crate equal, every look-alike not equal and not equal to its own source, same shape, no repeated crate).
- Pace, fluent, same driver (`river9.js`), same machine, frozen `4b844148b` vs `eb7e9d59a`, choices a minute (all choices he made: ropes, crates, rows, rocks; no let-go, no Watch me):

| Level, size, input | 4b844148b | eb7e9d59a | change |
|---|---|---|---|
| W5, 1366, number pad | 36 in 209 s = 10.3 | 43 in 215 s = 12.0 | +17% |
| W6, 390, touch | 37 in 216 s = 10.3 | 45 in 242 s = 11.2 | +8% |
| W9, 1366, keys | 41 in 223 s = 11.05 | 44 in 240 s = 11.0 | none |

  The gain is real where two rows are common (W5 36/60 items) and small where they are rare (W9 24/59: whole-number and 2-place answers have no second form). A row-2 choice costs about 2.2 s against about 5.4 s for a rope; the rope's own stretch is now the main cost. Not the doubling asked for earlier.
- Slow thinker with deliberate misses (`SLOW=4000`), W5 1366 keys and W6 390 touch: 12 of 12 ropes counted, a row-1 miss is followed by row 2, idle 10 s before a row: crate stays 9.0 m, nothing counted; pause freezes the clock; 0 page errors. Row 2 idle 8 s (`ROW2IDLE=1`): crate 9.0 → 9.0 m, choices 8 → 8, speed 0.
- Screens at 1366 and 390: both rows readable; at 390 row 2's boards sit behind row 1's until row 1 is passed.

## Run
`V2_OUT=<dir> node v2/build.js`, then `WTB=<dir> FLUENT=1 [NP=1] node river9.js 1366 768 W5` (or `390 844 W6`); `SLOW=4000`, `ROW2IDLE=1` for the slow checks; `node erall.js` for the bank. `srv.js` serves the build.
