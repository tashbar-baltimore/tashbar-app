# REV-G-FLIGHT-3 — fresh cold review of Valley Flight / The flood, exact `8d95bebbf`

Reviewer: session_01DTZeS6fHAK3NWaT6FKnWgp (lock `claude/claim-rev-g-flight-3`). I built, found and fixed none of Valley Flight and did not read the author's handoff before playing. Owner: G-FLIGHT session_0185JPkz9NQxTgRGsGV4c2vT ("03").
Build: `V2_OUT=<dir> node v2/build.js` of exact `8d95bebbf` (branch `claude/gifted-franklin-3i71t7`), served locally. Made-up players only, no accounts, no child data, nothing published.
**Emulation only:** headless Chromium, software GL, about 9 fps. Flight feel, frame rate and the night lighting still owe a real Chromebook look. Screenshots stay private (not committed).

## Verdict: NOT YET. 2 MUSTs to "03". Re-look of the fixed SHA by a fresh seat.
The three missions are really different (drop a raft on a point; close a square from its missing corners; pick the open turn, then say how far the boat went), each with its own goal and story, and the teaching and mistake cards are good. But the coordinate grid itself misleads: a boy who reads the numbers correctly can drop on the wrong point. Until that is fixed, "would I keep playing?" cannot be yes, because right thinking is scored wrong.

## MUSTs (owner "03")
1. **MUST-F1: the up numbers do not line up with their rows, and the origin is hidden.** Every crossing was projected with `W.screenAtPoint` and a dot drawn on it (1366 and 390):
   - Up sign *k* sits level with row *k+1* on screen. It is a 2.4 m-high sprite at `gz(k)`, and the camera slant lifts it. At 1366, sign "1" is at y≈591 but row 1 is at y≈610, with rows about 17 px apart. At 390, sign "5" is at y≈515, and a tap there is `pickAt` → (4, **6**). So a phone tap level with "5" gave a miss card "Across 4 first. Then up 5."
   - Row 0, including (0, 0), lies under the across number boards (each a 2.8 m sprite at `gz(0)+2.8`). So "Start where the two roads meet. That is 0" points at a spot he cannot see. The grid's visible bottom line is row 1.
   - Code: `world.js` lines 83-86.
   - Fix: put each board where its line is, for example low boards at the row's own height, or sit the across boards fully below row 0. Then show (0, 0) and row 0. Then check with screenAtPoint that each board and its crossing match, at 1366 and 390.
   - This is shared geometry, so it is likely in all 14 levels, not just the flood.
2. **MUST-F2: in the flood (R1, R2, R3) the water covers up numbers 6-10 and the word "up".** They show only as faint ghosts, at 1366 and 390, but answers such as (6, 6), (8, 6) and (4, 9) need them.
   - Fix: draw the up boards above the water (no fog, depth on top) or move them onto dry ground.

## SHOULDs
- **Pause.** There is no Pause control and no visibilitychange handling (the 19:43 gate asks for a pause test).
  - What is safe: the water meter and the speed move only on answers (`stormStep` and `pressure`), so nothing is lost while he is away.
  - What is not: the end-card "Flight time" (`performance.now() - R.t0`) counts time away and on cards.
  - Fix: pause the clock and add a Pause button or Esc.
- **R3 fallen tree.** At night the blocking tree is a dark shape on dark grass. Its red glow (opacity 0.6±0.35) showed 0 red pixels in 3 frames 0.5 s apart, and later only a faint orange glow. A teal bonus ring spins right next to it. Make it brighter, or check it on a Chromebook.
- **Finding the flood.** The 14-level menu opens with "Name the point" highlighted, and "The flood" is at the bottom of the scroll. Its open level should be the gold one when it is new.
- **Enter on the title** does nothing (Start is not focused).
- **End card numbers** confuse: "12 on the Families; 9 of 12 rescues right the first time · best: 11 in a row … Families safe at the barn: 14". Use one count, in one line.
- **Miss card for a swap.** For (7, 5) instead of (5, 7) the card shows the right path ("3 across, then 4 up") but does not name the swap ("You went up first"). The swap is the most common mistake here.
- **Phone tap size.** At 390 the rows are 18 px apart (below a 44 px finger). A tap snaps to the nearest crossing within 0.48 of a cell, so near misses fall between points. Consider a larger grid on the phone, or a snap with a confirm.
- **Raft sailing** takes about 5 s before the count (emulated fps; check on hardware).

## Functional checks (pass)
- 0 page errors in every session.
- Planned mistakes:
  - R1 swap → miss card with the path, How to do it, Fly on; the item comes back as AGAIN.
  - R2 wrong second sandbag (5, 7) → the whole turn is a miss, with no false star or credit. "A square: every side 3. Count from a sandbag." with the side lines.
  - R3 flare on the tree (9, 2) → judged `tree`. "A tree is there. Turn at the other corner." with the route; the water meter rose.
- Right answers:
  - R3 open turn (4, 6) → "The boat goes your way. Count the jumps."
  - "How far?" gate 7 → judge `7:true`, 2¢ preview, and the next family.
  - The judge logger matched `B.judge` on every right answer I made by keys.
- Review turns are mixed in ("REVIEW: THE ROOFTOPS" in R2).
- The R1 end card reached and honest: ★☆☆, $0.24 preview, pass needs 10 of 12.

## Game quality (cold)
- **First time.** The title art and Zeidy's painted flood story with captions are a real hook. Teaching is explicit but only behind "How to do it" (short and clear: "Start where the two roads meet. That is 0. Count across… then up… go across first, then up."). The first turn asks straight away.
- **Struggling.** Mistake cards are kind and show the path. Missed items come back. The water rising on a miss is good pressure without a clock. But MUST-F1 punishes a correct reader.
- **Fluent.** Varied turn kinds (from the flare, a b; drop at (x, y); shapes; routes, then how far). Keys and tap both work, with a 400 ms grace on Space.
- **Varied missions:** yes, three different goals and tools in one chapter, plus the night scene and the water/farm meter for the boss.
- **Would I keep playing?** I would play the three missions once more for the story, but not until the grid numbers can be trusted.

## Not done in this seat (left for the re-look of the fixed SHA)
- R3 to its end card.
- A full touch mission at 390 (one touch turn only, which found MUST-F1).
- A timed 5-minute facts-per-minute count (emulated fps makes it meaningless here).
- Real hardware.
