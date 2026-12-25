# REV-RIVER-FLAG-2 — cold review of G-WATER-9 flow candidate `f72e9dd6e`

Reviewer: session_01CJTs1dqhHAdFw7VBeF1pj8 (lock `claude/claim-rev-river-flag-2`). Built, fixed and reviewed none of River.
Reviewed: `f72e9dd6e` (`claude/festive-wright-71rmhk-river3`), against its parent `671c558f4` (REV-RIVER-FLAG-1's candidate).
Diff: game.js (whenClear holds a rope for a banner at most 0.7 s and no longer for rocks; the next rope 380 ms after a right
answer; a "Rescued! n of m men are on the boat." banner on each counted gorge rescue), world.js (the rope rises at least 16 m
behind the last rock or fast-water still ahead; open water 1.3x while the rope is far and he has not chosen).
Method: both commits built (`node v2/build.js`); my own bot plays a whole mission with real input (held arrow keys and Space
at 1366x768; pointer touches either side of the boat and the Row button at 390x844), lining up on the channel the game's own
judge (`RIVERBANK.judge`) says is right, rowing on, pressing each card's button, steering right at the fork. Same bot, same
mission (W12 "Decimals that repeat"), each build. Emulated only: no Chromebook, no sound heard.

## Verdict: PASSED on what it set out to do (pace). One MUST on the game, older than this change, for the River owner.

### Pace, measured (time between answered ropes, from the first to the last; the bot thinks instantly)
| W12, 1366, keys, no misses | before `671c558f4` | after `f72e9dd6e` |
|---|---|---|
| all 12 gaps | 246 s | 135 s |
| median gap | 15.3 s | 8.4 s |
| Stage 3 gorge ropes | 15.3, 25.0, 7.0, 7.8 s | 3.0, 2.8, 4.0, 3.5 s |
The before run's 70.8 s gap includes my bot waiting 3 s at the fork; leaving out both fork gaps: 175 s vs 102 s.
**390 touch** (new build, W12, a planned miss every 6th rope): the whole mission to the end card in 207 s, 13 ropes, both misses got
their one-line why ("3/4 is not 3 tenths. Divide: 3 ÷ 4.") and "Next rope", 0 page errors; card, rope and Pause on screen.
The 1366 runs both end on the end card ("The sefarim are home! Next, out to the open sea.", 3 stars), 0 page errors.
Seen on screen: the next rope is already up while a rock still passes beside the boat (no empty water); thinking time at
the rope is unchanged (the boat eases up and waits; nothing pushes him through).

### MUST (River owner; not caused by this change)
1. **The repeat bar is nearly invisible on the crate and rope boards.** W12 is "Decimals that repeat": on "Catch the crate: 1/3"
   two crates both read "0.3"; the right one has the bar, drawn as the combining character U+0305 by `drawNum` (world.js
   `fillText` in Andika 900). At 1366 it is a short faint dash right of the 3, the same size and colour as the rain streaks.
   The bar IS the answer in this level, so he cannot see which crate is right. Fix: in `drawNum`, take out U+0305 and draw a
   thick bar line (the text colour, about 8% of the size) over the digits it marks. The HTML lines (miss card "0.83̄") show it
   better but also slightly off the digit.

### SHOULD (River owner)
2. The "Whoosh! Your right answer made you fast!" banner sits on the rope-progress bar at 1366.
3. A rock passing the camera shows as a white wedge at the bottom right of the screen (near-plane clipping) at 1366.
