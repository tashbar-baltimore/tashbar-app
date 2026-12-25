# Speedway Arena (ADV-SPEEDWAY): HANDOFF

Adventure #15 of Meir's 20 (docs/v2-all/GAMES-2-REBUILD.md), in his words: "Speedway Arena: Ground/flight racing multiplayer mode: math/spelling powers mastery-earned boosts; private teacher-approved lesson choice, fair competition."

## What a boy does
He flies a hover craft just above a pseudo-3D road with curves and hills, in one of four places (snowy peaks, meadow, canyon, coast). The far scenery is a library panorama. Every gate is three arches across the road with a board on each. **The lane he drives through is his answer.**
- The right board gives a boost: flames, more speed and a sound.
- A look-alike slows him a little, gives no boost, and its line names the mistake ("That is plus. Times means equal groups.").
- If he never chose (no steer, no tap, no Up), the gate is **no answer**: nothing is paid and nothing is guessed for him. An idle boy earns nothing.
- Ways to choose: steer (arrows or A D), tap a board on the card, press 1 2 3, or press Up / W to keep his lane. The card shows his lane dashed until he chooses, then solid gold.

The sets (each racer picks his own; a teacher can limit the list with `?sets=add20,times`):
- add20 (Grades 1-2): sums over ten and doubles. Look-alikes: one off, only one of the numbers, take away, ten too big.
- sub20 (Grades 1-2): take away across ten. Look-alikes: "small from big" in the ones (14 − 6 → 12), one off, plus.
- times (Grade 3): one group too many or too few, plus.
- divide (Grades 3-4): one off, take away, the divisor itself.
- spell (Grades 3-4): 32 words in four kinds (ie / ei, silent letters, double letters, tricky parts), each with two look-alike spellings. No look-alike is a real word. The speaker button says the word.

## The race
- Watch me: the kart steers itself and the guide says the method in three steps.
- Together: unpaid; shows the first How-to step and says "Now you steer".
- The start line ("Go!"), then 10 race gates (the last two are the set's hard kind) and the finish arch.
- **The pace adjusts every 3 gates:** 3 right brings the gates 10 closer (less time); 1 or 0 right spreads them 15 (more time); always within 70 to 130.
- The same slip twice opens How to do it.
- Hint (H): earned by 3 in a row, at most 2. It gives the first step only, and that gate is unpaid.
- Cool-down lap after the finish: a fresh gate of each kind he missed (practice, unpaid).
- His best time per set is kept. A new best stores his run as a **ghost kart** that races beside him next time.

## Two racers on one Chromebook ("multiplayer", "fair competition")
- Split screen: red uses A D (W keeps the lane), blue uses the arrows (Up keeps the lane).
- Each racer chooses his own set, so a Grade 1 boy and a Grade 4 boy race fairly on the same road.
- Same gates at the same places, same speeds. Only right answers make a kart faster.
- The race ends 25 s after the first finisher.
- **No money in a race for two:** the stage pays only the signed-in boy, and two boys share one screen. Online racing between Chromebooks would need the server and is not built (noted on the board).

## Money and art
- Money only through STAGE.right / STAGE.wrong; the server sets every amount (src/V2Money.js id 'speedway').
- Art from the library only: the racer is the "Race kart boy" cast in his hover craft (game-hover-red-back, and -left / -right as he changes lane, -boost on a right answer); the second racer is rival Sam (game-hover-blue-back); his ghost is the same picture, see-through. The gates are game-race-gate, the finish game-race-finish-arch, the far world game-race-pano-peak / meadow / canyon / coast, the end card game-race-trophy. The opening and payoff show the racer over the panoramas. The road and the roadside trees, rocks and flags are drawn in code (the world moves in depth around them).

## Proof
`node v2/tests/speedway.js`: 11 ok, 0 fails.
- **Bank:** 16,500 gates dealt; true math; 3 different boards with one right; the right board in each lane 33%; every look-alike named; the first How-to step never gives the answer.
- **Idle 60 s:** nothing right, nothing paid.
- **Pause.**
- **Steering is the answer:** a look-alike gives no boost and no pay and names the slip; the right lane boosts and pays.
- **Robot race with the real keys:** 2 misses named and back on the cool-down lap; pay = first × rate.
- **Pace:** the gap went 110 → 100 → 90 as he got better, and 95 → 110 on three misses.
- **Ghost:** stored and shown.
- **Hint:** first step only, unpaid.
- **Two racers:** same gates, his own sets, keys, a winner, no money.
- **Phone 390:** the card, the boards and the pad on the screen.
- **No page errors.**

## Next
- Fresh review REV-ADV-SPEEDWAY (not by this session).
- HALF.map wiring for math and spelling lessons (COORD).
