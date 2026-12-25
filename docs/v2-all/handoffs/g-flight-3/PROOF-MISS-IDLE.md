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
