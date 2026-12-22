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

## Fresh review rev1 (REV-G-YARD, 2026-12-22)
`docs/v2-gallery/reviews/yard-gyard-rev1.json`: 0 wrong, ships. Must-fix: (1) the fireworks read as soft blobs in the yard scale (sparks too big, burst too low, behind the order card); make sparks smaller and burst higher; (2) at 6 in a row three texts stack (chizuk line, streak banner, trick name): one at a time.
