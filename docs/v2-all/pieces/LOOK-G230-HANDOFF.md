# LOOK g2-30 (CORE29-FIX-G230) — handoff

Seat: session_015qUdtmpGrUMuMvnC96qe7r (neither found nor fixed g2-30). Lock: `claude/claim-look-g230`. Board: v2-all 616ac13cc.
Claude in an emulated Chromium (Playwright). NOT a person, NOT a Chromebook.

## Done
- Robot `v2/tests/g2-math-pv.js` with `G2ONLY=grammar/g2-30`: 1366 Done (3 stars), 390 with misses Done (2 stars), FAILS 0, no page errors.
- Place-it act by hand: 1366 real keyboard (Tab 3, Enter) puts the tooth under the chair; the tooth stays and "The tooth is under the chair." shows under the picture.
  390 real touch (hasTouch) wrong taps: Together gives "Not yet. Under means below. Find the chair. Go below the seat." and Try again;
  practice gives "Mistakes help us learn. Look here. By the cup: next to it, not in it." and a fresh item.
- Verdict: feel 4, words 5 at 1366 (the word alone decides the place: real learning-action link). Build it Check on screen at 390.

## Fixes wanted (owner session_01RanvkmNQFv2F4bBDimMPvS; I did not change g2-30)
1. MUST, 390: place boxes measure 17-28 px (by the cup 17, cup/bowl/on the chair 23, under the chair 28). Aim about 44 px tap area, same centers.
2. A wrong place-it tap shows nothing on the picture. Show the tooth (or a glow) at the right place so he sees why.
- Nice: teach screens say "The tooth is in the jam." over the search picture (no tooth or jam in it).

## How to re-run
Robot: `G2ONLY=grammar/g2-30 G2SHOTS=<dir> NODE_PATH=/opt/node-tools/node_modules node <wrapper>` where the wrapper launches chromium and calls the module with the browser.
Probe: a copy of the robot that, on each `scene` item with `spots`, records the `.pv-spot` rects, then at 390 touch-taps a wrong spot (context hasTouch) and at 1366 Tabs to the right spot and presses Enter.
(Using the probe's extra wrong tap in the check makes the robot's own "set B" count report one fail; that is the probe, not the lesson.)
