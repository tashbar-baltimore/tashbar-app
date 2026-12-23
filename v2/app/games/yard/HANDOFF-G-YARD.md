# G-YARD handoff: The Builders' Yard, THE DELIVERY RUN (seat G-YARD, MONDAY section 2)

> **STATUS 2026-12-23 01:30 UTC: NOT MERGED, SUPERSEDED.** While this branch worked (its claim never reached `claude/v2-all`), seat G-YARD
> (session_01Cri5bNajhz95GWG2tNHeDm) built THE HAUL, the same idea, into the shared build (721b69512 and after; fresh review 0 wrong).
> Two driving pieces in one game would be duplicate work, so this branch stays unmerged. What THE HAUL may reuse from here (each found by a fresh review):
> 1. The fork/door number must be the load he built with *that* order: for a missing-part order the whole (`it.d[0]`), never an older number (rev1: 2 wrong numbers).
> 2. Make the fork a skill: ask "Which house ordered this load?" and show his load as countable pieces, not the numeral (rev1 ingredient 5); `loadHtml()` in game.js here.
> 3. Look-alikes with the same number of digits (99 -> 89, 98; never 109) and real swaps (16/61, 341/314/431): `lookAlikes()` in run.js, checked over 0..100000.
> 4. After a wrong pick: "Count your load again", the number only after a second miss; no lane highlight that reads as a hint.
> 5. A quick boy skipped the 4th-stone moment (nS counted before the last lift landed): `W.stones() + (W.busy() ? 1 : 0) + 1`.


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
- a9a19b027: run.js, world hooks (W.drive / W.driving / W.run), game hook (every 4th stone). Quick-boy fix (the 4th stone was skipped when he answered before the last lift landed).
- Fresh review 1 (`docs/v2-gallery/reviews/yard-drive-rev1.json`, not this seat): 2 wrong numbers (a missing-part order showed the part; an older number was reused) and "he only matches a numeral". All must-fixes done at 821a0d2bd:
  door number = the load built by that order (the whole for 'part'), never an older number (the next numbered order takes the run); the doors ask
  "Which house ordered this load?" with crisp base-ten pieces to count (no number in them or their label), big numbers said in words; look-alikes keep
  the digit count; no lane highlight; a different course every run; Calm: shorter road; doors on screen on a phone.
- Test: `v2/tests/yard.js` now requires a Delivery Run ridden to the right door in the 20-order run.
- Looked at 1366x768 and 390x844 (scale 1): ride, bumps, mule, doors (28/81/18 with 1 ten 8 ones; 616/176/166 with 1 hundred 6 tens 6 ones), wrong door, right door.

- Fresh review 2 (`docs/v2-gallery/reviews/yard-drive-rev2.json`): 0 wrong answers, all 9 ingredients 4, no must-fix; its shoulds done at d760bf44c
  (count again after a wrong door, the number only after a second miss; load label for screen readers; no house flicker).
- `v2/tests/yard.js`: every case passes locally (SwiftShader). B1 (30 orders): 5 Delivery Runs ridden to the right door. The test now also closes
  "Let us learn it again" (the same mistake twice), which hung it whenever both planned misses were the same kind (the base code hung the same way at random).

## Next step
1. A person plays it at 1366x768 and phone size on the board link: https://tashbar-learning-v2--board-att1d7su.web.app/games/yard/index.html?lv=K6 (the board rebuilds from `claude/v2-all` every half hour).
2. Chromebook FPS (a person; simulated only so far).
3. Shoulds left from review 2: show the new house rising at the end of the run; a beat of suspense at the doors; a comic rival wagon; the run in the finales.
