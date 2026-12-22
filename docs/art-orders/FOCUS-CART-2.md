# Order FOCUS-CART-2 (2026-12-22) · status: sent 2026-12-22 to the image account (seat G-CART, session_01MRZDZHk8im3V1Ht77Q2AZP)

For: **The Downhill Run** (`v2/app/games/focus-cart/`), the win and finish screens (payoff and end card).
Why: both fresh reviews (`docs/v2-gallery/reviews/g-cart-rev1.json`, `g-cart-rev2.json`) found the boy on `game-race-finish` is not the boy he
drives all race (`game-race-kart-red`): another face, goggles only, no glasses. Art rule (f): a cast character looks the same in every picture.
Until it arrives the old picture stays (nothing waits on it).

| # | File name (art/pics/...) | Screen and size | Exact prompt | Reference | Status |
|---|---|---|---|---|---|
| FC2-1 | game-race-finish-2.webp | Downhill Run payoff and end card, 1100x550 (wide) | A bold, bright stylized 3D animated-film painting, warm sunlight from the left: the SAME boy as the reference picture (same face, same glasses, same red helmet, same blue long-sleeved jacket) in the SAME red wooden soapbox kart, crossing a finish line under a plain checkered banner on a mountain road, both arms up, very happy; confetti; pine trees, a wooden fence and snowy mountains behind. Boys only, modest clothes (long sleeves, long trousers). No text, letters, numbers, logos or symbols anywhere. | game-race-kart-red.webp (the driver); game-race-finish.webp (the scene to keep) | sent |

When it arrives: check it against the reference, add it to art/ with a catalog row (cast "Race kart boy"), and point `K.payoff` and the end card
in game.js at it (`bg: 'game-race-finish'` -> `'game-race-finish-2'`).
