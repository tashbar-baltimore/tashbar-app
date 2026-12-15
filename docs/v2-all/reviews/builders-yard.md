# Review: The Builders' Yard 2.0 (fresh reviewer, 2026-12-15, version before the takeover changes)

A fresh reviewer (a helper that did not build it) played the built game at 1366x768 and 390x844 (title, B1 run with misses, B3, E2, C2, J4, 3 minutes of random tapping).

| G0 bought game | G1 real game | G2 curriculum | G3 excitement | G4 a kid can play | G5 graphics | G6 works | G7 judge | G8 overall |
|---|---|---|---|---|---|---|---|---|
| 2 | 3 | 4 | 2 | 3 | 2 | 4 | 4 | 2 |

**Verdict: not ready** (every score must be 5). Wrong items found: none.

## Must fix (ranked)
1. Characters are blocky 3D stand-ins (black-box rabbi with a hat, a cube-torso boy whose head peeks over the wagon rim, sometimes sunk into the ground or hidden behind a sign). This is the exact 'stick figure' look the HoS banned. (world.js characters; every screen). Fix: Replace with painted character pictures (billboard sprites from art/ cast) with idle motion; remove the head-in-wagon boy or put him on the dispatch table.
2. Plain, untextured and low-poly look: flat cone pines, faceted grey mountains, flat green hills, bare wooden bench, gate stones that are untextured tan boxes, wheels with black outlines. Does not read as a bought game. (world.js scene, gate, trees, hills, table). Fix: Painted/textured backdrop layers (sky, far city, mid trees, near cobbles, props) with three clear depths; real textured stone blocks on the gate; drop the black wheel outline; add ambient motion (birds, smoke, flags, workers).
3. The skill is not the move in most levels. B3, B4, C1, E1, J1-J4, E2 and E3 are 3-way tap or keypad quizzes over a backdrop; the wagon only decorates. Only B1 and C2 (tiles) use his hands on the load. (game.js panel(); levels B2-B4, C1, E*, J*). Fix: Make the wagon the answer surface: tap/drag slabs, beams and blocks to a place-value mat, split a load into expanded-form parts, push a slab on or off the wagon for 100 more/less, drag wagons into order, put the load on a scale for compare.
4. WHY card sits on top of the input panel (two cards overlap and the panel text shows through); on the phone it covers the wagon and half the screen. The wrong places are not visibly lit on his own load in the shot I saw. (#why vs #panel, s-B1-1366-b.png and s-B1-390-b.png). Fix: Hide the panel while the WHY shows, or dock the WHY above it; make the camera frame the wagon above the card; light and label the wrong place columns on the wagon.
5. After a right answer the next order shows while the camera is still on the gate celebration: the wagon is off-screen (only a head at the bottom edge), the table and slab are cropped, and on C1 the compare question '937 937' showed with no wagons in view and was not tappable-armed for many seconds in my software-GL run. (game.js right()/next(), W.shot timing). Fix: Do not show or arm the order until the camera has settled on the wagon shot; test C1/C2 wide shots; shorten the celebration to under 2 s.
6. Phone (390x844): the four wagons in C2 are tiny (labels about 8px, loads unreadable) and the tile row wraps leaving one orphan tile; the plan SVG is not checked on phone. (s-C2-390-a.png, yard.css). Fix: On narrow screens use a 2x2 stacked wagon view or larger camera; tiles in a 2x2 grid; wagon labels at least 24px.
7. Excitement and ramps are thin: every level is the same 20-order loop with the same camera and same small reward; no timer or race inside a run, no random event (rain, a rush order, a golden stone), no boss until all 13 are done. 'Upgrades' are 4 cosmetic items earned late and barely visible. (game.js run loop, GEAR). Fix: Add pace pressure (waiting families on the road, a coin-fast bonus), a mid-run event every 5 orders, a visible quarter that grows each order, and upgrades he can see and that change play (second wagon, faster crane).
8. A weak reader needs reading: 'Which jump?', 'Remember: Find the hundreds digit. Tap that many slabs.', and WHY text are sentences; the Spoken order shows only 'Listen!' so a muted tablet is stuck. The title shows slab/beam/block tiny (the block icon is 8px) with a lot of empty space. (help.js, title()). Fix: Show the base-ten pictures large in the WHY and the order; use a speaker-first order with the number also shown; make title pieces proportional and at least 64px; shorten WHY to 8 words plus the picture.

## Should fix
- Title screen: the big white card covers the whole scene; show the yard and crane, and make the title a short animation.
- WHY phrase 'You sent 999' is synthetic in tests only, but in real play check it reads 'You built 3 hundreds...' as a picture first.
- End card: '18 on the Gate stones' is unclear; show the gate with real stones and the house built, not text.
- Money chip says $ preview with no explanation to a boy.
- Click latency under software GL was about 1.7 s per tap; measure on a real Chromebook and cap draw cost (shadow maps, many wagon meshes).
- The answer bank is client-side: the judge returns the right answer to the page on every call; fine for 2.0 but move to the server before money goes live.

## Best things
- The judge is code: YARDBANK.judge compares the sent value against the 1.0 answer function; the page only gets item numbers, never the key.
- Levels run in ladder order B1-J4 with 13 levels and over 16,000 items; review orders and the again-later repeat are built in.
- Build levels give a real 3D load that grows as he taps slabs, beams and blocks, and the right load is drawn in pieces in the WHY.
- No JS errors in 3 minutes of random tapping on C1, B1, J2; a full 24-answer B1 run reached the end card with stars, money and a Next/Plan choice.
- Big, clean tap targets on desktop (keypad and tiles over 64px) and good use of the bright-digit highlight in the order line.
