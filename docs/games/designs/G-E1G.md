# G-E1G: The Sky Bridges grows (design, 2026-12-02)

**The ask (HoS 2026-12-02, his words):** "the game builds on itself. There's different levels, different stories, different goals ... a meaningful game ... that they want to come back to."

**Skills:** math facts, the levels of `src/GameSky.js`: MATH.OPS.L03.03 (add and take away to 20), MATH.OPS.L04.04 / .05 / .06 / .01 (times tables), MATH.OPS.L04.02 (dividing; evidence only).

**Core mechanic (unchanged, one sentence):** every right fact lays the next stone of the bridge under his feet, so the bridge exists only as far as he knows his facts.

**What is new here:** each chapter adds one new thing to DO with his answers, tied to what the facts of that chapter need (accuracy first, then runs of right answers, then steadiness, then pace), and the earlier twists come back on the Summit Road. Plus a story with a guide, a chapter moment, a trail map that fills in, a goal for every round, and "Next time" at the end of every visit.

**How it differs from every live game:** the only live game is The Sky Bridges itself (this row grows it, the board's own row). Against the K-1 games, Mistake Detective, Kodesh Quest, Chumash Lab, Block Builders, the Arena and Midbar Dash: no other game builds a path from fact answers, and none has chapter rules (river, fog, wind, pace) driven by runs of right answers.

## The story
The mountain trail of the Kingdom crossed six great gorges. A winter storm took every bridge. **Reb Ezra, the old bridge builder** (the guide; a rebbe, the shared `game-guide` stand-in), kept the plans, but he needs a young builder with a sharp head. The boy (the shared `game-boy` stand-in) is his new builder. Each gorge is a chapter; at the top, the Summit Lamp is lit again and the trail is open for everyone.

## The chapters (each with its twist and its round goal)
| Chapter | Facts | New thing to do | Round goal |
|---|---|---|---|
| 1 The Meadow Valley | adding (A1-A6) | Learn the rules: every right fact lays a stone. | Lay all 20 stones. |
| 2 The River Gorge | taking away (S1-S2) | **The river rises** a little every 4 answers. A run of 3 or more right in a row lifts that run's stones high and dry. Stones from shorter runs stay, just wet. | Keep every stone dry. |
| 3 The Pine Cliffs | times 0, 1, 2, 5, 10 | **Fog** hides the far cliff. Every right fact hangs a lantern on its stone; each one in a row shines farther. 5 in a row blows the fog away; 2 misses close together bring it back. | Clear the fog (5 in a row). |
| 4 The High Falls | times 3, 4, 6 | **Wind** from the falls: at stone 6 and stone 13 a gust starts (always room for 5 in a row after it) and the bridge sways. 5 right in a row during a gust ties the anchor ropes. | Anchor both gusts. |
| 5 The Eagle Peaks | times 7, 8, 9, all | **Pace**: once he is 8 of 10 right, a soft light runs along the rope at his own best pace (or the goal pace). Ahead of it at stone 9 and stone 17, the eagle lifts him to the next peak. | Ride the eagle twice. |
| 6 The Summit Road | dividing (D1-D2) | **Everything he learned**: the river rises, a gust at stone 10, and the pace light. | Dry, anchored and ahead. |

The chapter test (the core's boss round) uses its chapter's twist. Twists never take a stone away, never slow him down and never show a timer while he is still getting facts wrong (the pace light waits for 8 of 10 right).

## One round, second by second
0 s the gorge of his chapter, the goal line on top ("Goal: keep every stone dry"). Each fact: he types, the stone drops in within 100 ms with a sound and sparks, the boy steps forward. A miss: the next stone flickers, the right answer and the picture of why for 2 seconds, the fact comes back 3 and 8 facts later (the core). The twist reacts to every answer (river notch, lantern, gust meter, pace light). 20 stones: the lanterns on the far cliff light; the end card adds the twist result ("18 of 20 stones dry") and, when he is done for the day, "Next time: ...".

## Progress he can see
- **The trail map** at the top of his map screen: six gorges up the mountain, built bridges gold, the one he is on glowing with the boy standing at it, the ones ahead greyed; the Summit Lamp at the top lights when chapter 6 is passed.
- **The chapter moment**: the first time he reaches a chapter, Reb Ezra's 2 lines (under 15 seconds, read aloud) on the map screen, then the gold Build button. Nothing to skip, no extra tap.
- **Next time**: every visit ends naming the next bridge and where it is.

## Difficulty, boss, money, mastery
All from the core, unchanged: placement, the 70/20/10 picker, misses back at 3 and 8, easier facts after two misses, push mode (30 stones, faster goal), the chapter test, the server's pay and two-day mastery.

## Feel
Stones drop with weight and a glow; the boy walks; the river rises and splashes; lanterns light one by one and the fog rolls back; the bridge sways in a gust and snaps steady when anchored; the eagle swoops in and lifts him. Sounds from the kit (`TLK.sfx`).

## Flat version and Chromebooks
The flat side view gets the same twists as simple shapes: a blue river band, grey fog, a sway angle, a pace dot. The canvas stays one 2D canvas drawn in code (no download); the core drops to flat by itself when frames are slow.

## The characters (HoS 2026-12-02: "assume we are going to get 3D characters eventually; for now request graphics or create placeholders")
Placeholders drawn in code, loaded through ONE function by id (`game-boy`, `game-guide`), so the shared flat pictures (`art/pics/game-boy-flat.webp`, `game-guide-flat.webp`, art kit 2) and later the real 3D characters drop in by one line.

## Answers per minute
Fact game: 15-25 a minute for an average Grade 5 boy (the core's pace: 0.26 s between facts). Floor 12.

## Core change (its own pull request)
Three optional hooks in `src/GameCoreUI.html`: `mapTop(view)` (a picture at the top of the map screen), `hud()` (pills on the play screen's top bar), `endLines(sum)` (lines on the round's end card).
