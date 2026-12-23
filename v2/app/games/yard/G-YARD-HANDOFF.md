# The Builders' Yard: seat G-YARD (session_01T4M7Xq8Y8PHkaR8JdAisWX), MONDAY section 2

HoS ask (MONDAY START HERE 2): "danger that suits his age, big bursts in the scene ... a reward he feels"; "younger boys get clear action they can see". Improve, share the GFX kit, no rewrite, no new art.
Found: the yard is already fast (the next order is ready 0.15-0.6 s after a right load), with the crane, tricks on fast loads, rush orders, dusk finales and a cheering boy. Missing: a big reward burst and a funny moment for the youngest.

## Built 2026-12-22 (world.js on stage/gfx-kit.js; game.js 3 calls)
- `W.burst(streak)`: fireworks over the Stone Gate at 3, 6, 10 in a row, then every 5 (bigger from 6 and 10).
- At 5 and 10 in a row a cloud of dust puffs over the two builders, who wobble (a funny moment with no words).
- `W.party()`: a big two-volley firework when the gate's keystone goes in and when a finale (cart, mule, cornerstone) is won.
- Calm (STAGE.calm(): reduced motion, ?calm=1) sets `gk-still`: the kit cuts sparks to a quarter and one firework shell; no wobble.
- Nothing in the bank, the answers, the timing or the pay changed.

## Checked (SwiftShader, simulated, not a Chromebook)
- K1 at 1366: 7 orders, fireworks at 3, the dust poof at 5, 0 page errors. `YARD_ONLY=play node v2/tests/yard.js`: see below.

## Next
- A fresh review (another seat), a person look at 1366 and 390, Chromebook FPS.
- `YARD_ONLY=play`: bank, trades, K3 390, C2 390, J1 390, B4 1366 ok; B1 1366 (30 orders) times out here at 90 s, the same on the base code b81d925db (software rendering), so not from this change; GitHub's run is the check.

## Fresh review G-YARD 1 (fresh agent, not the builder): `docs/v2-gallery/reviews/yard-gyard-rev1b.json`
- Scores: reward 4, humor 4, nothing hidden 4, Calm **2**, suits a 5-year-old 4, no regressions 5; 0 page errors; next order still about 0.2 s after a right load.
- MUST (Calm lost after the first fireworks: game-kit.js's own still() cleared gk-still): fixed, Calm sets GKIT.still(true) too; checked on K1 &calm=1: gk-still on after each of 4 right loads, 0 errors. Same guard added to the Switch Yard.
- SHOULD fixed: the 10-in-a-row and finale volleys burst lower, below the order card. Left: daytime bursts start as solid colour (the kit's day look, GFX-KIT's), the dust joke is easy to miss.
- Next: a second read of Calm, the person look at 1366 and 390, Chromebook FPS.
## Fresh review rev1 (REV-G-YARD, 2026-12-22)
`docs/v2-gallery/reviews/yard-gyard-rev1.json`: 0 wrong, ships. Must-fix: (1) the fireworks read as soft blobs in the yard scale (sparks too big, burst too low, behind the order card); make sparks smaller and burst higher; (2) at 6 in a row three texts stack (chizuk line, streak banner, trick name): one at a time.

## REV-G-YARD MUSTs fixed (G-YARD, after rev1)
- Fireworks: the kit's `fx.fireworks(at, shells, colors, size)` takes an optional size (default 1, so every other game is unchanged); the yard passes 0.3 and aims each burst by screen place (left/right of the gate, under the order card), so he sees small rings of sparkles, not blobs. Looked at K1 1366: a blue and an orange ring beside the gate, clear of the card.
- One line at a milestone: at 3/6/10/every 5 in a row the streak name and the trick name are not shown; the fireworks and the praise line only (`quietPop` in game.js). Looked at 6 in a row, 1366: one line.
- Phone (under 700 px wide): the camera moves to the next wagon first, so the rings go up 0.7 s later, where he is looking (looked at K1 390: a ring above the gate, under the card).
- Checks: K1 1366 7 rights, K1 390, K1&calm=1 1366: 0 page errors.
- A record to beat (as in the Switch Yard): the end card keeps his best run in a row for each site (`P.lv[id].rec`, never money). From the second play on, a run of 5 or more that beats it shows "New record! N in a row!" with a firework volley; otherwise "Your record: N in a row." Checked K1 1366 with a record of 5 set first: 20 of 20 gave "New record! 20 in a row!", 0 errors.

## Next step (for whoever takes G-YARD)
Waits on a person: look at K1 at 1366 and phone size, and Chromebook FPS. A short fresh read of the record line is welcome. Nothing else is open in this seat.
