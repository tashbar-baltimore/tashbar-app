# Harbour Pilot fresh look (2026-12-24) — handoff

Seat: session_015qUdtmpGrUMuMvnC96qe7r (built and fixed none of Harbour). Lock `claude/claim-look-harbour`. Code looked at: v2-all with harbour at ac0aa5529.
Claude in emulated Chromium (swiftshader). NOT a person, NOT a Chromebook, no sound heard.

## What was run (real input: keyboard at 1366, touch taps and held touch buttons at 390)
| Run | Result |
|---|---|
| `node v2/tests/harbour.js` | all ok (bank, channel 33/34/33, map, 1366 T2, 390 K1, 24 gates) |
| T1 1366 keys, 231 s | 12/12 locks first try, end card reached, 3 stars, no errors |
| T2 390 touch, 150 s | 12/12 locks first try (tenth/hundredth steppers, pad), 12/12 buoy gates steered with held arrow buttons |
| T2 1366 one wrong per lock (4 locks) | each miss says what he did and why ("You filled to 0.94. 93 hundredths is 0.93: 9 big marks and 3 small ones."), gauge "up close", teaching opened once on the same mistake twice |
| T3 1366 slow thinker (12 s per lock, slow held on the river), 300 s | 9/9 first try, 15/15 gates, nothing lost for thinking time |
| Idle at a lock, 60 s, 1366 | nothing happens: no money, no answer, no penalty |
| River with no steering, 390, 150 s | 13 gates judged by the lane he drifted in: 2 counted true (boost, counted in "Buoys"), 11 wrong (true span lit, why line). No money from gates. |
Emulated fps: 1366 about 30-50, 390 about 50-57.

## Scores (feel / words / fair to a slow thinker): 4 / 4 / 5
The skill is the action: the water height is the decimal, the gauge is read up close, the buoy he steers through is the same number in another form; wrong answers show his number and one plain why line; answer gates are always on screen (Left / Middle / Right boards with the ask and Gate n of 3).

## Fixes wanted (owner: the G-HARBOUR seat; I changed no Harbour file)
1. MUST (no credit for idling): a buoy gate he never steered for is judged by the lane he drifted in (2 of 13 un-steered gates counted true). A gate with no steering since its ask showed should count as no answer: no boost, not in "Buoys", true span lit.
2. SHOULD: T3 "Pay with a point" locks show words only ("7 dollar bills, 8 dimes, 9 pennies = $ ?") over an empty lock: show the bills and coins (library: `dollar-bills-and-coins.webp`, `g2m-coin-dime.webp`, `g2m-coin-penny.webp`) and/or the gauge, so the picture is the math.
3. SHOULD (words): the level name "Pay with a point" is shorthand; plainer: "Money with a point" or "Write money with a point".
Still pending: a person play, a real Chromebook (fps, touch-hold), sound.

## Re-run
`v2/tests/harbour-look/play.js` (header says how).
