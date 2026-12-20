# M2 lessons: the scene each lesson needs (HoS 2026-12-20 upgrade, step 5.3)

Seat M2, 2026-12-20. Why this file exists:
- The 12 M2 lessons are built and passed review, but they fail S1: they have no big scene he acts on (they are in `mistakes-baseline.json`, so nothing breaks today).
- The shared scene part (`PV.run({ scene })`, seat M1, sample `g1-math/frev`) is not in `pv.js` yet.
- So this file holds the plan for each lesson, and the pictures are ordered now as two world kits (`docs/art-orders/M2-MATH-KITS.md`). When the scene part lands, each lesson moves onto its scene in one pass.

This is not a template. Each lesson asks: what would make this skill come alive for a boy this age, so he is thinking while he works?
- Code draws only the plain math models (grids, lines, number lines, tables).
- Everything else is a painted piece from the kit that he moves.

## World A: the school Chanukah fair (Levels 6-7)

The Grade 6-7 boys run the fair. The money it makes goes into the class savings account for the end-of-year trip. One painted fair ground stays the middle of every screen and fills up as he works.

| Lesson | The scene he acts on | What he moves, and why it is the skill itself | What grows with each first-try right answer |
|---|---|---|---|
| g6-math/vol7 (box: cover and fill) | The prize booth: an open prize box on the table, a roll of wrapping paper, a bin of cube-shaped candies. | He drags candy cubes into the box, a layer at a time, to fill it: the volume is the layers he builds (l × w on the floor, × h layers). He wraps it by dragging the 6 paper faces onto a net that folds: the surface is the faces he covered. | Wrapped prize boxes stack up on the booth shelf. |
| g6-math/prob7 (chance, outcomes) | The dreidel and spinner booth: a big spinner with coloured parts, a bag of marbles, a dreidel. | Before each spin he sets the chance himself (drags the part over the whole: 3 of 12 gold), then spins 20 times and sees the tally come close. Outcomes: he lays a coin card beside each dreidel side to make the grid of pairs. | Prize tickets pile up beside the booth. |
| g6-math/quad7 (four quadrants, inequalities) | The fair ground from above on a grid, with the gate at (0, 0). | He places each booth at its point by walking from the gate (right/left, then up/down). For the inequalities, he moves the line of children waiting: "fewer than 12 may ride", so he drags the cut-off to 11, the open or closed dot. | Booths appear on the map until the fair is laid out. |
| g7-math/int8 (savings interest) | The class savings book at the bank counter. The fair money goes in, and the bank pays interest each year (savings only; a rebbe looks first, HOS QUESTION). | He drags one year's interest coins onto the jar, year by year, so he sees r × P added again each year (simple, not compound). For rate and years, he works back from the jar. | The trip jar fills toward the trip picture. |

## World B: the new shul hall (Level 8)

The Grade 8 boys help Reb Yehuda the builder (a new cast member, see the kit) plan and build the new hall beside the shul. One building site stays in the middle; each lesson is a part of the job, and the hall rises across the unit.

| Lesson | The scene he acts on | What he moves, and why it is the skill itself | What grows |
|---|---|---|---|
| g8-math/est9 (estimate a root) | Square floor tiles and a square room plan. | He drags whole tiles to build the biggest square under the area (7 × 7 = 49 < 50) and the smallest over it (8 × 8 = 64): √50 sits between 7 and 8, and he sees which it is closer to. | The tiled floor spreads. |
| g8-math/rep9 (repeating decimals) | A 1 m board on the saw bench. | He cuts the board into 3 (or 11) equal pieces with the saw guide; the measure reads 0.333... and never ends, so he writes it as 1/3. The ×10 or ×100 shift is a second ruler that slides. | Cut pieces stack in the lumber pile. |
| g8-math/pyth9 (right triangles) | A ladder against the hall wall, and diagonal braces. | He sets the ladder foot out a and the wall height b, then drags the squares onto each side (a², b², c²) to see a² + b² = c² before he finds the length. | The scaffolding goes up. |
| g8-math/tran9 (slide, flip, turn) | The hall's tiled entrance floor on a grid. | He moves a patterned tile by slide, flip and turn to fit its outline, and reads the new corner points. | The entrance pattern is laid. |
| g8-math/ang9 (parallel lines, triangles) | The roof frame: parallel beams cut by a slanted rafter, triangle trusses. | He drags the angle marks onto matching places (alternate, same side) and fits truss triangles so their angles make 180. | Roof trusses go on. |
| g8-math/vol9 (cylinder, cone, ball) | The water tank (cylinder), a cone-shaped hopper, the dome. | He pours: a cone of water fills a third of the same-size cylinder (3 pours), so he sees ÷ 3. For the ball, he sets r and the dome fills. | The tank and dome appear on the hall. |
| g8-math/data9 (box plots) | The brick team's times on a long board. | He drags the 7 times into order, then the box's ends onto Q1 and Q3: the box he builds is the middle half. He compares two teams' boxes by width. | Bricks stack by the wall. |
| g8-math/table9 (two-way tables) | The survey sheet: which room each grade wants for the hall's first event. | He sorts boy cards into the table's cells (row by grade, column by room), and the totals fill. Then row percents decide: is grade linked to the choice? | The hall's sign-up board fills. |

## The order of work when the scene part lands
1. The two kits arrive (Art Inbox; issue #1489 lists arrivals).
2. Move each lesson onto `PV.run({ scene: { pic, grows } })`, with the acts above in at least 2 of every 3 practice and check questions.
3. Swap the 18-question practice for the short try of about 6 (its game level follows).
4. Then check: `node docs/v2-all/program/mistakes.js <pages>` (S1 and W1 at 0), a fresh "feel" and "pair" score of 4 or more, and a play-through at both sizes.
