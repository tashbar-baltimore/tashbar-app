# Deep Sea Expedition: HANDOFF (seat ADV-DEEPSEA, 2026-12-25)

## What it is
He pilots a small research submarine through a moving cave (side view, drawn live on a canvas: far and near rock ridges at different
speeds, light rays from above, kelp swaying, marine snow, fish schools that scatter from the sub, bubbles from the propeller, darkness
that deepens with depth, the sub's headlight the only light). Arrows / WASD or the touch pad steer; rock walls bump; pearls along the way.
A short rest lets the autopilot cruise him to the station, so he is never stuck. At each station the skill moves the sub:
- **The Trench** (g4-math/dec5): "Set the ballast to 6 and 45 thousandths km." He types it into place-value boxes (ones . tenths
  hundredths thousandths) and the sub sinks down the shaft beside a depth ruler (0.1 km labels, 0.01 ticks) to exactly his depth. The cave
  mouth (with its pearl bed) is only at the true depth; a wrong number stops the sub at bare rock with "your depth ... km". Or: three caves
  with their floor depths on buoys; he steers down into the deepest / shallowest (or taps / 1 2 3). The longest number is the answer in only
  ~10% of deals, so "more digits is bigger" is a named trap ("More digits is not bigger. Give zeros and compare.").
- **The Air Run** (g4-math/adec5): air, cable and depth stories with one number in tenths and one in hundredths. The tank fills to exactly
  his number with a red line at what is needed. Named: lined up the ends, regrouping, the point, the wrong operation.
- **The Wreck Field** (g4-math/grid5): the sonar view of the sea floor, a 10 x 10 grid with a sweep. He drives the sub across, then up
  (arrows, one line a press; or tap a point), and drops the buoy; the diving robot brings up the find. Also: name a point (Across / Up
  boxes), count the steps of a cable A to B, find the 4th corner of a rectangle. A swapped point is told "Across first, then up."
Each dive: Watch me (worked, spoken, waits for Got it) → Together (help shown, unpaid) → 5 stations → a fresh practice station of each
kind he missed (unpaid). Same mistake twice opens How to do it. Three first tries earn a sonar hint (up to 2; H): the first steps of the
lesson's method, never the answer, and that station is unpaid. Finds go on the expedition shelf (title page); best stars per dive; the
whole expedition plays the boss music in the last dive. Pause (P/Esc, tab hidden), Calm. End: payoff, stars, "Back to the lesson"
(postMessage half-done) when ?from=lesson. Money: STAGE.right / STAGE.wrong only; server list src/V2Money.js 'deep-sea'.

## Features from the catalog
002 mission framing, 005 dives as levels, 009 the answer moves the world (depth, tank, buoy), 012 the mistake shown in the world (bare
rock at his depth, the short tank, the empty buoy), 014 free movement between stations, 016 Watch me / Together, 024 earned tool (sonar
hint), 028 collectibles (pearls, finds shelf), 036 boss dive, 045 practice of what he missed, 053 personal best, 057 replay (fresh deal),
063 keyboard play, 065 phone play, 081-083 pause / calm / sound, 086 parallax depth.

## Proof (node v2/tests/deep-sea.js: 9 ok, 0 fails)
- Bank: 800 deals of each dive (19,200 stations): all judged right; likely mistakes named in ≤10 words; "no zeros" named (1,878 cases),
  "lined up the ends" named (6,400); How to do it sums true; caves in spots 32/33/35%, longest number the answer in 10%.
- Idle 90 s pays 0, passes nothing. Pause stops the sub and timers.
- Trench: a wrong depth stops the sub at his depth, the shown answer takes it to the mouth, a right depth sinks it to exactly the answer;
  steering down with arrows chooses the cave.
- Air tank fills to exactly his number; the buoy drops where he drove; a swapped point is told "Across first, then up."
- Robot runs the whole expedition with real keys (swims 15 stretches): 2 misses named and back as practice unpaid; pay = first tries x rate
  + the stage's ten-in-a-row bonus.
- Sonar hint: earned by 3 first tries, the station is unpaid.
- Phone 390x844: pad while swimming; each kind of station's question and controls on screen; grid above the card; nothing wider.
- Looked at as a boy at 1366 and 390 (swim, shaft, caves, air, sonar drive, name).
- Speed: headless with CPU slowed 4x, 36 fps in the cave, 42 on the sonar (software drawing; a real Chromebook still to try). Drops to a
  lighter mode by itself when frames are slow.

## Next
1. REV-ADV-DEEPSEA: a fresh cold play by a seat that did not build it.
2. COORD: HALF.map wiring (dec5 / adec5 / grid5 have River Run / Harbour Pilot / The Valley Flight today).
3. Visual: the sub and fish are drawn in code; a 3D sub model (art/models) and a library picture set for the opening could be ordered.
4. Real Chromebook frame rate.
