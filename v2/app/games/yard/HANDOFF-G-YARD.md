# G-YARD handoff: The Builders' Yard, THE DELIVERY RUN (seat G-YARD, MONDAY section 2)

| Field | Value |
|---|---|
| Seat / session | G-YARD / session_01GJ5WbCdYvYnVAutsvAVrj9 |
| Lock / work branch | `claude/claim-g-yard` (claim + work on one branch) |
| Base commit of `claude/v2-all` | 3d1896d9f |
| HoS ask, his words | "real steering and jumping, all the time ... danger that suits his age ... a reward he feels" (MONDAY 2); "the world itself is funny and exciting" (HUMOR, DANGER, SUSPENSE) |
| Files I own | `v2/app/games/yard/run.js` (new), the drive hooks in `yard/world.js` and `yard/game.js`, `.yd-runbar` / `.yd-door` in `yard/yard.css` |
| Shared files NOT edited | `stage/gfx-kit.js` (GFX-KIT), `stage/stage.js`, `game-kit.js` (CHIZUK) |

## What it is
Every 4th stone a new house goes up in the new quarter, and its load has to get there: Yehuda rides the full wagon (his own load on the bed)
down the hill road toward the Golden City. He steers (arrows / A D, tap a side, swipe), hops the planks (Space / up / swipe up), goes around
rocks and the mule that will not move. At the bottom three houses wait with numbers on their doors: the number he built and two look-alikes
boys really mix up (digits swapped 16/61, one ten off 26, one off). He rides through the right door: fireworks, "Delivered!", the house goes up
in the yard. A wrong door: "That door says 61. You built 16. Find its door." and the right door glows; he rides over himself.
Never a timer while he reads the doors (the road waits); a bump or a wrong door costs a few seconds, never money, never his answer.
Calm: slower, two obstacles, no shake (GFX kit). A test robot (navigator.webdriver) rides itself to the right door; `?drive=manual` turns that off.
Built on the shared GFX kit: steer, input, chaseCam, fx, labels. Library art only (house, mule, trees, Yehuda cells, rock and plank models).

## Done
- run.js, world hooks (W.drive / W.driving / W.run), game hook (every 4th stone, door number = the load he just built, else the last number of the run).
- Fixed on the way: a quick boy could skip the 4th-stone moment (nS counted before the last lift landed).
- Looked at 1366x768 (scale 1): the ride, the bump lines, the doors with 16/26/61, a wrong door, the right door, back to the orders.

## Next step
1. Phone 390x844 look; Calm look; `node v2/tests/yard.js` (running).
2. Fresh review by another seat (not this one); Chromebook FPS.
3. Then: the same run in the finales (The Little Cart, The Mule Cart) and a rival wagon (comic) if the review asks for more.
