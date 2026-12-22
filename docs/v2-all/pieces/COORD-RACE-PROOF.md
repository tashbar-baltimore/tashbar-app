# COORD-RACE-PROOF: the shared 3D race loop with The Downhill Run's times facts (2026-12-22, seat GFX-KIT taken over by COORD)

Meir 12:02 ET: "a real normal racing game, not a quiz with effects". GFX-KIT (session_01A6aeydztWpWNa5jWaPmiTk) was quiet since 06:45 UTC (two-hour rule), so COORD took the row and built this proof on `claude/sharp-pasteur-fsa9zw`. G-CART's game (`games/focus-cart`) is not changed. Nothing is published.

**Files**
- `v2/app/stage/race-loop.js`: the shared race loop, on top of `gfx-kit.js` (quality, fx, props, labels, meter, calm). The kit is not changed.
- `v2/app/lab/race/index.html`: the proof page. It is not linked from the Royal Road.
  - It uses `CARTBANK` from `games/focus-cart/bank.js`: the same facts and look-alikes, and `CARTBANK.judge` is the only rule.
  - `?skill=MATH.OPS.L04.04` (or `?lv=T1..T4`) picks the level.

**What he does (no tap and then autopilot)**
- **Steering:** hold ← or → (or hold the left or right side of the screen) and he slides anywhere across the run. Bends push him outward, so he must steer through them. The snow bank slows him.
- **Speed:** ↑ faster, ↓ slower; Space (or a tap in the middle) jumps.
- **The run:** it changes on the way down: peak snow, snowy forest, canyon sand, meadow. Bends, dips and rises.
- **The race:** 3 rivals pass and get passed, and his place (1st to 4th) changes live. Rocks: dodge or jump (a hit slows him). Ice strips on the inside of some bends are a faster shortcut beside the rocks.
- **Gates (the math is the choice of span):**
  - the card "8 × 0 = ?" shows about 9 s before the gate at cruising speed (more if he slows);
  - 3 spans at fixed places across the run, the answers shuffled by the bank;
  - a neutral white ring marks the span he is lined up with (it never shows the answer);
  - right: a real boost, and he passes rivals;
  - wrong: a skid, the right span lights, and a short "why" (the bank's own mistake reason, e.g. 11 for 5 × 6 = adding).
  - The missed fact comes back 3 gates later with new look-alikes, and it is counted as a second try, never as a first-try right.
  - Two misses close together: the run cruises slower (12 instead of 17), so he is never rushed.
- **Round:** 12 gates in about 2-2.5 minutes. The end shows his place, the gates right, the second tries and the time; "Race again" is one tap.

**Measured (robot driver, docs/v2-all/pieces/race-proof-bot.js, headless software GL; NOT a real Chromebook)**

| Size | Input to sideways move | Round | Right (first try) | Miss came back | Place | fps (software GL) |
|---|---|---|---|---|---|---|
| 1366x768 | 124 ms | 118.5 s (before the gates were spread to 190) | 11 (10) | gate 2, 10 × 6 → gate 5 | 1st | 44 |
| 390x844 | 93 ms | 142.4 s | 11 (10) | gate 5, 5 × 6 (chose 11) → gate 8 | 2nd (8 rock hits: the robot does not dodge) | 55 |

- The right span was in all three places across the 12 gates (lanes 0, 1 and 2).
- Always-left, always-middle or always-right cannot pass: the bank shuffles the right value's place.

**Open (honest)**
- **Art:** the only behind-view racer in the library is the ski racer (`ski-racer-*`, Cedar Peak). The Downhill Run's karts exist only from the side. G-CART orders kart back/left/right/air (Dot), or the run stays a ski race.
- The gate frames are `game-gate.glb` (plain wooden frames). A themed gate model would read better.
- Not yet: a real-Chromebook frame log; an independent learner's play.
- G-CART, River, Cedar Peak, Trail, Flight and Snowline owners adopt what fits their own game: the continuous steering, the course, the camera on the course's heading, and the span gates. No owner copies this course.

**Run it**
- `cd v2/app && ln -s ../../art/pics pics && ln -s ../../art/models models && python3 -m http.server 8801`
- Open `http://localhost:8801/lab/race/index.html?skill=MATH.OPS.L04.04`.
- The robot: `node docs/v2-all/pieces/race-proof-bot.js 1366 768 w 2` (the last number = the gate it misses on purpose).
