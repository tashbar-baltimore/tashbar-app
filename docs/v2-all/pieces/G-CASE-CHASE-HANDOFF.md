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

## Checks (2026-12-23, this session; simulated SwiftShader, NOT a Chromebook)
- `node v2/tests/case.js`: **35 ok, 0 FAIL** (the desk tests on `?walk=1`, plus the new 'Case chase': things in the street, arrows steer, Space jumps, a mouse swipe steers, a gate run through judged right, a wrong gate judged wrong with the right one lit and the fix shown, a find-the-word note jogs then dashes, gate labels at least 54 px, no page errors).
- `node docs/v2-all/program/game-mistakes.js case -v` and `--values`: clean (64 levels, 1414 items).
- Played as a boy with real keys: a whole M1 run at 1366x768 (22 notes, 1 wrong gate on purpose, to the catch and the end card, 0 page errors); 5 notes at 390x844. Looked at every frame: obstacles, gates, the bonk, card notes, the burst. Fixed after looking: "Stamp" -> "Run through" on gate notes; gates sink after a miss; painted fronts on two of three houses; the phone camera (narrower view, boys bigger); trick names pop over the street, not the words; smaller gate burst.
- **Chromebook FPS: not measured** (Dot). The chase has no shadow map, blob shadows, one point light, the kit's adaptive quality (`gfxq:case-chase`) and capped particles.
- Art order **CASE-RUN** sent (running / leap / bump poses of Avi and Dov, Reb Tzvi running): `docs/art-orders/CASE-RUN.md`. The game does not wait for it.

## Exact next step
1. A fresh review (not this session) of the chase at 1366 and 390 (GREAT-GAMES ingredients + MONDAY section 2), then fix what it sends back.
2. Merge into `claude/v2-all` so the board look link shows it (this session waits for its user's OK to push to v2-all).
3. When CASE-RUN arrives: swap the runner cut-outs for the run cycle (see the order's last paragraph).
4. Chromebook FPS by Dot: `?lv=M1`, `__case.state().chase.fps` and `__case.log()`.
