# HANDOFF: Midbar Rally (seat G-RALLY, adventure #3)

Seat: session_016N866v7HZKKhZVnSQiiJqt, claimed 2026-12-24 06:05 UTC. Lock `claude/claim-g-rally`, work branch `claude/adoring-feynman-pl0k77`.
Own folder only: `v2/app/games/rally/` (+ `v2/tests/rally.js`). No shared file is changed; the fact bank is read from
`sky-bridges/bank.js`, `stage/focus.js`, `focus-cart/bank.js` (CARTBANK), never edited.

**Ask, Meir's words (GAMES-2-REBUILD.md, Dec24 00:51):** "#3 Midbar Rally: Ground racing: dunes, cliffs, shortcuts, math facts, rival
racers, vehicle customization." Plus 00:52: "an actual moving world with cinematic depth ... look exciting before the first academic
question ... age-neutral". Plus the flagship bar: one continuous mission, 3 stages that truly differ, the skill IS the control, pause /
slow / keyboard / numpad / touch, no idle credit, banked turbo he fires himself, earned unlocks.

## What it is (built)
- **A real 3D desert course** (three.js, `world.js`): one sand surface that follows a curving, rolling racing line between dune walls;
  big crests he flies off (airtime, landing thump, sand spray); a red-rock canyon (walls close in); a sandstorm stretch (fog turns
  ochre, blowing sand across the screen); the finish arch at the camp. Painted mesa panorama. Library art only: sand / canyon
  textures, oasis and canyon prop sheets, sandstone gates (`dash-gate`, gold when right), storm walls (`dash-sandstorm-*`),
  `game-rock-2.glb`, `game-crystal.glb`, the hover craft cut-outs (his craft leans with real left/right/boost poses).
- **Driving:** hold Space / Up (or Gas) to accelerate, let go to cruise, Down / B (or Brake) to stop, Left / Right steer (he can slide
  sideways while stopped to line up), T / Shift / Turbo fires a banked turbo cell. Rivals (Blue Streak, Green Ghost, Skybolt) race on
  their own lines, rubber-banded so a boy who stops to think is never left behind; friendly bumps, no harm.
- **Three stages, three different moves** (Grade 3 times facts, levels T1-T4 = g3-math times1-4):
  1. *Dune Forks* (7): the course splits into 3 channels through gates with numbers; he steers into the product (or taps the gate, or
     types its number). Right: gold gate + a banked turbo cell. Wrong: the gate sinks, soft sand, the right gate glows, one line why
     (the bank's own named mistake), the fact comes back 3 questions later (no second pay).
  2. *Crystal Canyon* (3): "Charge 4 × 3": rows of 3 crystals lie across one lane at a time; he flies through exactly 4 rows (meter
     counts 3 · 6 · 9 · 12) and steers AROUND the rest. T3/T4: "Charge 56 with rows of 8" (he must know the rows).
  3. *Sandstorm* (8): walls of sand close the course; he types the answer (keys, number pad, on-screen pad); right blows the wall
     open. No look-alikes, no hints: these first tries decide the stars (9 of 10 → 3 stars).
- **Teach first:** the first time on a level, one screen: "a × b means a rows of b" with the rows and the skip count, then the first
  gate is coached (the rows picture on the card). Every miss shows the rows.
- **No idle credit:** a fork he has not chosen stops the craft before the gates; a storm wall stops him until he answers; a charge with
  no steering is not counted.
- **Pause** (P / Esc / button, and when the tab hides): everything stops; Slow mode and Calm inside.
- **Earned:** turbo cells (first-try right answers), Falcon craft (finish a rally; longer turbo), Dune Rescue (3 stars; 4 cells),
  stars and best time per level (localStorage `rally`). Money only through STAGE (the server sets it).
- Sound: recorded files only (engine = `game-sfx-glide` pitched by speed, storm wind, gates, crystals, landing, bumps, music).

## Next steps (in order)
1. Finish the full-run bot check (`v2/tests/rally.js`) and fix what it finds; look at every stage at 1366 and 390.
2. Post the private look link + SHA on the MONDAY G-RALLY row; ask for an independent cold play (REV seat).
3. Art order (not sent yet): a desert dune-buggy set is NOT needed (hover craft fit); wanted later: a desert camp finish backdrop with
   the four racers, and craft "garage" paint variants. Write `docs/art-orders/RALLY-1.md` only if the review asks for it.
4. Routing: half.js still sends times1-4 to The Downhill Run (focus-cart). Whether Rally becomes a second game for those lessons is
   COORD's call (shared file); Rally plays from its own URL: `/games/rally/index.html?lv=T1` (T1..T4) or `?skill=MATH.OPS.L04.04`.

## Checks
- `node v2/tests/rally.js` (bank + page + bot run). Look: build with `V2_OUT=<dir> node v2/build.js`, serve `<dir>`, open
  `/games/rally/index.html?lv=T2`.
- Status: **started, not done.** Not yet reviewed by anyone else. No Chromebook FPS yet.
