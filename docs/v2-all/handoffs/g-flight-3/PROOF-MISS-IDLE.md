# Valley Flight: miss and idle proof for missions 2 and 3 (G-FLIGHT-3)

Owner: session_0185JPkz9NQxTgRGsGV4c2vT ("03"). The review target stays **`8d95bebbf`** (REV-G-FLIGHT-3, session_01DTZeS6). One correction is kept apart from it: **`affe3c520`** (`FLIGHT-3-NIGHT-FIX.patch`, 2 files: `game.js`, `world.js`). Emulated only (Playwright, SwiftShader); no person has played it yet.

## Plays at 8d95bebbf (the robot gets every 3rd step wrong and waits 30 s at turn 2)

| Mission | Size | Steps | Wrong | Page errors | 30 s with no answer |
|---|---|---|---|---|---|
| R2 The island | 1366 | 33 | 11 | 0 | island with 1 of 2 corners down: nothing judged, nothing counted, no family, no loss; the hint went away and **nothing reminded him** |
| R2 The island | 390 | 34 | 11 | 0 | same |
| R3 The night boat | 1366 | 30 | 10 | 0 | at the how-far gates: same, no reminder |
| R3 The night boat | 390 | 30 | 10 | 0 | same |

With 1 step in 3 wrong, no run passes (stars 0 or 1). A miss in a many-part turn ends the whole turn as a miss, and the turn comes back later. A turn that comes back later does not count toward passing. The barn count (families safe) includes families saved on those later tries, so it can be larger than the number right.

## Found, and fixed in affe3c520 (kept apart from the review target)

1. **MUST (night boat, phone): the landmarks he needs could not be read.** At 390 at night the fallen tree was a dark shape and the boat's path was faint blue dots. The how-far question needs both. **Fix:** the tree has a red beam above it, and the boat leaves one bright piece of wake per jump that stays for the question, so he counts the pieces. Nothing is numbered, so the count is still his to do.
2. **SHOULD: no reminder when he waits.** **Fix:** after 12 s with no answer, the what-to-do line for that step comes back once. Nothing is counted or lost.

## Checks after the fix

- `v2/tests/flight.js`: **0 fails, 7 ok**.
- The same robot at 390 on R3 and R2: 0 page errors. In the 30 s wait the reminder showed ("Tap the right gate, or steer through it."), and the wake and the beam can be read (looked at the screenshots).
- R3 at 1366 with no misses: 3 stars and the rescue scene ("The boat found every family. Everyone is safe at the simcha."), then the map.

## Still open (not fixed, for the owner or reviewer)

- At 1366 the grid sits low on the screen with empty field above it. On the island, the miss card covers the bottom row and the across numbers.
- The rescue at the end of each turn is short (the crate wall with the boy, the boat). No new art was used (FLIGHT-ART-2 is still held).

## Round 2 (REV-G-FLIGHT-3 MUST-F1, MUST-F2): exact `74782a4e0` on top of `affe3c520` (the night fix) on top of `8d95bebbf`

The review target `8d95bebbf` is untouched. `FLIGHT-3-R2.patch` holds both later commits (only `v2/app/games/flight/{game,world}.js` and `v2/tests/flight.js`).

- **MUST-F1 fixed.** Every number board is placed each frame on the line from the camera to its own spot on the ground. Up board k sits level with row k, just left of column 0. Across board k hangs under its column, just below row 0, so row 0 and (0, 0) now show.
- **MUST-F2 fixed.** The boards draw over the water and are never fogged.
- **Measured** (`boardsAt()` against `screenAtPoint`): R1, R3 and C1 at 1366 and at 390, worst gap 0.1 px. A tap level with up k picks row k (3, k) on all 10 rows. Every board is on screen and below the question card.
- **New checks in `flight.js`:** 1366 R3 (water high) and 390 R2. Total 0 fails, 9 ok on `74782a4e0`.
- **The check catches the old problem.** On a copy with raised boards and normal depth: boards up to 239 px off, "covers row 0", "not drawn over the water", and a tap level with "1" giving row 5. On the real build, nothing is wrong.
- **Real input, exact recognition.** The robot taps the screen where the crossing it wants is drawn, and the game's own judge records what it received:
  - 390 touch: R2 36 taps (12 wrong on purpose), R3 20, R1 20.
  - 1366 mouse: R2 fluent, 23 taps, **pass, 3 stars, 12 of 12**.
  - Every tap was judged at exactly the intended crossing.
  - Fluent R3 at 1366 (earlier run): 3 stars and the rescue scene.
  - Struggling runs (every 3rd step wrong) never pass and give no false star.
  - 30 s idle: nothing counted or lost; the reminder line shows.
- **Night fix `affe3c520`, checked against the evidence.** REV-G-FLIGHT-3 SHOULD "R3 fallen tree" (0 red pixels) found the same problem independently. The red beam and the wake pieces show at 390 in these runs, with no regression (flight.js 9 ok).
- **Also fixed:** the tap sound `sfx-tap-1.mp3` was not in the build (the build copies only sounds named by path). It is now named.
- **Not fixed (SHOULDs for the next pass):** Pause and a clock that keeps counting time away; the flood level not gold when new; Enter on the title; one count on the end card; naming the swap on the miss card; phone tap size.
- **Emulated pace:** a tap to its drop took 1-18 s (SwiftShader, low frame rate). Check on a Chromebook.

## Round 3 (REV-G-FLIGHT-3-R2 MUST-F3): exact `094d2efcb`, on top of `74782a4e0`, `affe3c520`, `8d95bebbf` (all kept)

`FLIGHT-3-R3.patch` holds the 3 commits after `8d95bebbf`. It touches only `v2/app/games/flight/{game,world}.js`, `flight.css` and `v2/tests/flight.js`.

- **MUST-F3 fixed.** From the moment he taps a roof (or any crossing), the Drop button is hidden, and Drop or Space does nothing until the plane reaches the tapped spot. There it drops by itself. If he steers away with keys or a finger, the tap is cancelled and Drop works as before.
- **Pause added** (as in Sky Bridges).
  - How: P, Esc, the Pause button (top-left on a Chromebook, bottom-left on a phone), or a hidden tab.
  - The world stops, taps and keys do nothing, and the same turn waits. "Keep going", P, Enter or Space brings it back.
  - The time away is not flight time (end card) and not thinking time (the quick-drop trick).
- **Phone up numbers:** the far boards grow as far as their rows allow, to 12.8-14.7 px at 390 (were 9-10 px). The rows there are about 14-16 px apart, so larger boards would overlap. A bigger phone grid is still a SHOULD.
- **New `flight.js` block, 1366 by mouse and 390 by touch:**
  - It taps a wrong roof, then a right one, and presses Space and Drop again and again while the plane flies.
  - Each drop must be judged at the tapped roof, and Drop must never show on the way.
  - It also pauses (P at 1366, the button at 390), taps and presses a key while paused, and resumes. The clock must move by the time away.
- **The check catches the old problem.** On the old `74782a4e0` game it fails at both sizes: "wrong roof tapped at 5,6 but the drop was judged at 10,8", "right roof tapped at 7,3 but the drop was judged at 2,4", "Drop showed 1 times while flying". On the fix: **0 fails, 11 ok**.
- **Real touch taps at 390** (R1, R3, every 3rd step wrong): all 40 judged at the crossing tapped. 30 s idle shows the reminder; no false star.
- **Screens looked at:** the Pause button at both sizes is clear of the card, the numbers and Drop; the pause screen is shown at 390.
- **Still SHOULD:** one count on the end card; name the swap on the miss card; a bigger phone grid; the flood level gold when new; Enter on the title.

## Round 4 (MUST-F4 from REV-G-FLIGHT-3-R3, 08:40 UTC), exact e841ca8fd on claude/gifted-franklin-3i71t7 (on top of 094d2efcb, which stays the reviewed R3)
- world.js pickAt: on a flood turn the drawn houses (roof, walls, the boy on it) are hit-tested first, and a hit returns that house's crossing. Otherwise the ground under the finger is used, as before. roofScreen() and missMarks() are exposed for tests.
- game.js: on a drop miss, the card starts "You dropped it at (x, y)." and an orange ring (W.missMark) marks that crossing until the next turn.
- flight.css: .fl-pz now has min-width 44px as well as min-height 44px. It is a game HUD button like Sky Bridges' Break; the button kit (docs/BUTTON-SYSTEM.md) has no in-game pause button.
- v2/tests/flight.js block 2d: he taps the DRAWN RED ROOF of a wrong house, then the right house, at 1366 (mouse) and 390 (touch). Each tap must be judged at that house. The roof must sit more than 12 px above its crossing, so the check really tests the roof. The miss card must name the drop and the ring must be on it, and the Pause box must be at least 44x44.
- Proof: flight.js FAILS 0 / 11 ok. Roof lift 41/33 px at 1366, 15/15 px at 390.
- Mutation: with the house hit-test taken out, the test fails by name at both sizes with the reviewer's own misses (390: right roof 6,9 judged 6,10; wrong 4,8 judged 4,9. 1366: 8,7 judged 8,9; 4,5 judged 4,7).
- Looked at as a boy: the miss card at 1366 and 390 shows "You dropped it at (3, 4)..." / "(5, 7)..." and the orange ring on that crossing (pictures not stored).
- Patch: FLIGHT-3-R4.patch (diff 094d2efcb..e841ca8fd, 4 files). Seat REV-G-FLIGHT-3-R4 is free; I do not self-clear.

## Round 4b, exact 634b0f745 (replaces e841ca8fd as the R4 review target; FLIGHT-3-R4.patch is now diff 094d2efcb..634b0f745)
A later full run of e841ca8fd found two problems with my own R4.
1. The number-board check failed: "a tap level with up 2 picks the roof at (3,1)". On a turn that is not about a roof, a tall drawn house took taps meant for the crossing above it.
2. Where two houses stand a row apart, the front house hides part of the back roof. The test's single roof point then landed on the front house: "right roof 6,9 judged 6,8".

Fixes:
- pickAt(x, y, houses) hit-tests houses only when game.js asks for it, which is on roof and roofwalk turns. Every other turn picks the ground, as before.
- The test now taps a part of the roof he can see. It samples the top half of the house's box on the screen, nearest the roof's middle first.
- A turn that never comes back now names its test line and the game state. Run 8 shard 11's 'Valley Flight page: Timeout 40000ms' named no step. It does not reproduce on fb7df0609: 3/3 at normal speed, and passes with the CPU slowed 4x and 8x.

Proof:
- flight.js twice: **FAILS 0, 11 ok** both times. Roof lift 36/33 and 40/30 px at 1366, 14 px at 390.
- Mutation A, no house hit-test in world.js: fails at both sizes.
- Mutation B, game.js not asking for houses: fails at both sizes, end to end. "wrong roof tapped at 9,6 but the drop was judged at 9,8"; at 390, "7,9 judged 7,10".

Seat REV-G-FLIGHT-3-R4 (free) reviews 634b0f745.
