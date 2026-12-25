# REV-SKY-COMMAND-P5: fresh cold play of Sky Command patch 5 (`45b5e3638`, lab/sky1)

Reviewer: session_01GJ5WbCMFeN7t3fr8o6oUnb (wrote none of Sky Command), lock `claude/claim-rev-sky-command-p5`, 2026-12-24 23:35-00:05 UTC.
How: the exact commit built with `v2/build.js`, served locally, emulated Chromium (SwiftShader), my own driver (not `sky1-input/play.js`).
NOT a person, NOT a Chromebook, no sound heard. Runs: (1) 1366x768 Level 1 full flight STEERING with held arrow keys to the answer's lane
(misses on purpose at questions 2 and 5); (2) 390x844 full flight, touch on the tiles (miss at question 3); a picture every 6 s.
Sea Run white band measured on every Sea Run picture (longest near-white run in the rows 38-56% down).

## Verdict: NOT PASSED (mechanics pass; 2 of 3 P4 scenery MUSTs fixed, the seam only at 1366, one new slab)

Mechanics (PASS): 1366 steering 23 of 25 first try, 3 stars, 1st, 256 s; 390 touch 25 of 26, 3 stars, 1st, 242 s; 0 page errors.
Each miss: "You chose X", the fact comes back; end card counts true (23 of 25 after my 2 misses). Emulated fps median 21 (1366), 37 (390).

P4 MUSTs:
1. Sea Run straw slab: **FIXED.** The cliffs read as layered sea-cliff rock (bands, ledges, grass tops) at both sizes.
2. Sea Run seam: **FIXED at 1366, NOT at 390.** 1366: no full-width line; the longest white run near the horizon is 3-17% of the width.
   390: a hard-edged flat white sheet lies on the water between the rock stacks and the right cliff, behind the boats, and grows as
   the part goes on: white runs of 29, 31, 38, 48% of the width at 42-44% down (pictures p1-017, p1-022..024 of the 390 run).
3. Storm Race: **FIXED.** Dark wet granite, rain streaks, grey mist above his height, storm sky; it is a storm now.

## MUST (for G-HOVER)
1. **390, Sea Run: the white sheet on the water** (above). It reads as an ice slab or a seam, not as sea or haze. The cliff's white haze
   (or the far water) needs the same fade the sea got, on the phone's narrower view too.
2. **Both sizes, the end of the Sea Run: a flat, smooth grey slab with a straight hard edge lies on the sea** where the gorge floor
   starts (1366 p1-025: from the left third to the right wall, untextured, a few pines on it; 390 last Sea Run picture the same, paler).
   It is the same kind of unfinished block P4 MUST 1 was about. The floor should rise out of the water as rock or beach, textured, with
   no straight edge.

## SHOULD
- End of the Storm Race (both sizes): a sharp-edged green translucent sheet on the canyon walls as the landing comes (1366 p2-033,
  390 last storm picture); the landing's lavender haze on the upper walls is still there (P4 SHOULD, not touched, as the handoff says).
- Carried from P4 and not re-checked in depth: small boats at 1366, Mountain Pass slopes, 390 "Fly again" against the gold button.

Pictures: in my scratch folder only (not in the project).
