# ART PLACE (2026-12-23): delivered art placed in 2.0 lessons and games

| Field | Value |
|---|---|
| Seat / session | ART POOL placement, session_01CJTs1eb8TudCN47fXeD4uu |
| Lock branches | `claude/claim-art-r78`, `claude/claim-art-ord6`, `claude/claim-art-meas2`, `claude/claim-art-ski-hat` |
| Work branch | `claude/wonderful-dirac-mpploe` (based on `claude/v2-all` 9e3078c06; not merged into v2-all yet) |
| HoS ask, his words | "Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art." |
| Files I changed | `v2/app/reading/r7-1.js`, `v2/app/reading/r8-1.js`, `v2/app/g5-math/ord6.js`, `v2/app/games/cable-car/game.js` + `cable.css`, `v2/app/games/cedar-peak/game.js` + `peak.css`, `art/` (12 files + catalog rows from COORD's `claude/sharp-pasteur-fsa9zw`), the three order files |

## Done
1. **R78** (owner Z-READ quiet since 12-22 19:47): `rd7-shul-moves` is the story picture of reading r7-1 "The Shul Moves"; `rd8-four-captives-map` is the scene of r8-1 "The Four Captives" (Bari to Alexandria, Kairouan, Cordoba). Robot to Done 1366 (3 stars) and 390 with misses (2 stars), FAILS 0; MISTAKES 0.
2. **G5-ORD6** (L68-REST quiet since 12-22 15:29): g5-math/ord6 gets a market table. A × is a group he sees (2 esrogim, one tag "2 × $45"). The worked example's Show me rings the group, turns it into one $90 tag, then adds the lulav. In the big moment, the pick step says "$6 each" so he writes the × himself, and the work step shows the group. Robot FAILS 0 at both sizes; MISTAKES 0; every Show me step looked at, 1366 and 390.
3. **GAME-MEAS-2** (G-CABLE quiet since 12-22 16:34): The Last Cable Car. Every stop gives a keepsake (pine cone, key, stone, apple, pennant, shell, rope, bell, toy cable car), pinned on its postcard; the map shows "Keepsakes: N of 9". A right gallon or quart job lays out real jugs, with the small units counted on. Pound and ounce compares weigh on the balance, which tips to the heavier pan after his sign. `v2/tests/cable-car.js` 5 ok, FAILS 0; `game-mistakes.js cable-car` 540 items clean.

4. **SKI1 #15** (G-SKI quiet since 12-22 19:28): Cedar Peak. In Pine Chute (its second gate) a gust lifts Coach Shimon's hat ("My hat! The wind took my hat!"); it tumbles down the left edge of the slope and lands in the snow ("Even my hat skis downhill!"). Once a run; never in a race or in Calm; it waits for the rival's bubble (one voice at a time), and it is gone the frame the gates come up. The order said "lands on a gate pole": it lands in the snow by the course instead, because the 3D gate poles belong to the shared snowline world (G-SNOW's file). Final code: `v2/tests/cedar-peak.js` FAILS 0; played at 1366 and 390: hat shown once, 0 times with the gates up, the coach's line shows, no page errors.
5. **Library fix:** `cc-keepsakes.webp` came 2304 px wide (the library allows 1100): app copy now 1098x122 (nine 122-px cells, shown at 48 px at most), catalog row and sha updated. Art library check FAILS 0.

## Next step
- Look records: a reviewer who is not me adds `look.js` records for r7-1, r8-1, ord6 (the board link after its next build).
- Not placed yet, still READY TO PLACE: RD34 r4-3 / r4-8 (COORD keeps them; r4-8 stalled a phone run with its pictures).
- ord6 lists 4-5 (schach, lulav case) have no pieces; no order needed (the story is clear without them).

## Decided and why
- The R78/ORD6/MEAS2 files came from `claude/sharp-pasteur-fsa9zw` (Dot's verified deliveries with catalog rows), file by file: that branch also holds the private F-LOOP work, so it was not merged.
- The balance image is not rotated (its stand would tilt); the amount tags on the pans move up and down instead.
- No publish, no merge to main. Merging this branch into `claude/v2-all` waits for the user's yes.
