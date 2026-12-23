# G-CASE: THE NOTE CHASE (GAME LOOP FIRST) — HANDOFF

| Field | Value |
|---|---|
| Seat / session | G-CASE / session_015qUdtn5ti6T49iQawKfSYS (took over 2026-12-23 02:00 UTC; Case Files quiet since 12-22 16:48, owner on G-MOTO, two-hour rule) |
| Lock branch | `claude/claim-g-case-2` |
| Work branch | `claude/nifty-einstein-h87w41` (based on `claude/v2-all` 0554b166f) |
| HoS ask, his words | "Games go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk ... Never a quiz in a new skin." |
| Files I own | `v2/app/games/case/` (new `chase.js`; `game.js`, `world.js` hook, `case.css`), `v2/tests/case.js` |
| Not mine | `stage/stage.js` (CHIZUK), `stage/gfx-kit.js` (GFX-KIT, used as is), `stage/game-kit.js` |

## Before / after (same level, same notes)
- **Before** (`?walk=1`, unchanged): a quiz card at a desk over a still street; a right answer walks the pair one lantern on.
- **After** (default): THE NOTE CHASE. Avi and Dov run down Lanternford after Reb Tzvi's runaway note.
  - He steers (arrows / A D / swipe / tap a side) and jumps (Space / Up / swipe up) over the goat, hen, apple basket, cat; goes around the mule and the cart (Dot's library cut-outs, per place: market, post office, Herald, Town Hall, print shop, shul road, river).
  - **The answer is the action:** a 3-choice note (pick / fix, 458 of 1414 notes) puts three stone gateways across the street, one choice on a plank sign over each; running through one IS the answer (or tap it, or 1/2/3). Right: the gate sinks open in sparks and they dash. Wrong: a shut gate, a comic bonk, the right gate glows; the fix shows on the note as before.
  - Find-the-word notes (spot, every word, spelling, letter order) slow them to a jog while he reads: no timer, no danger while he thinks. Keys: left/right move a magnifier over the words, Space/Enter taps. A right answer sends them dashing.
  - Every right answer lights the lantern beside him and pulls the runaway note closer; a miss is a gust (a gull swoops at it). A won run ends by catching the note in front of him with fireworks.
  - Streak: they run faster; at 3+ a golden shortcut arch may appear (a reward, never a judge). Obstacle patterns ramp over the run (one thing, a pair with one free lane, a zig-zag, a wall with one leapable lane).
  - At a gate he has not chosen, they slow and wait before it (no timer).
- Judge, money, review, re-teach, chazara, dealing: unchanged (game.js only routes the world calls to the chase while it runs).

## Checks
- (in progress) scripted real-key play at 1366 and 390: see below once run.

## Exact next step
1. Finish the look at 1366 and 390 (gates, obstacles, card notes, miss, catch), tune camera/card overlap.
2. `v2/tests/case.js`: run the old suite with `?walk=1`; add a chase check (keys and touch steer, gate = answer right and wrong, jog on card notes, no page errors).
3. A fresh review (not this session), then merge into `claude/v2-all` (needs the user's OK to push there).
