# G-E5: The Builders' Yard (design page, Games master prompt 2.0, gate 1)

**Board row:** G-E5 Build It (3D). Its island on My Kingdom is already named: `yard`, The Builders' Yard (`src/GameKingdom.js` GK_REGIONS). Game id `yard`.
**The story in one line:** fathers and sons are moving their families into the Golden City's new quarter before Pesach (on screen: men and boys only), and every house, the well, the oven and the gate must be built from what the builders' yard sends; the boy runs the yard's dispatch office (no mentor hands him the job: the yard is his), every site's order comes to him, and a site gets exactly the load he makes up and the slip he writes. The story is a place that stays: each family's house, the well, the oven and the gate stand finished on his map, and the quarter grows complete (the last chapter's finale: the new Beis Midrash's dedication), told by the sites themselves: a father and his sons waiting at their house, the baker at his oven, the well-digger at the well.
**The mechanic in one sentence:** the yard runs on two things he makes himself, the load and the delivery slip: from a number he builds the load (stone slabs = hundreds, beams = tens, blocks = ones), and from a load, its parts or a change of order he writes the slip (the number, with its 0s); the hoist lifts exactly what he built, the foreman sends exactly what he wrote, so the wall grows from his own count, and a wrong count or slip is lifted up beside the right one, where he sees which place is off.

## 1. The rungs, in the ladder's order (src/Placement.js MATH_K8)

The whole game climbs the place-value, fraction and area-and-volume strand of the ladder, one chapter per stretch. **Chapter 1 is built first and in full**; chapters 2-8 are the plan (their rung tables are filled in with the same care, from the lessons' own check items, before each chapter is built).

### Chapter 1: The Stone Yard (Grade 2 place value). Every level below is new work for this game.
| # | Rung (skill id) | Rung name (ladder) | Lesson that teaches it | Levels | Masters here? |
|---|---|---|---|---|---|
| 1 | MATH.PV.L03.02 | Hundreds Blocks: hundreds, tens and ones | MATH.PV.L03.02 | **B1** Hundreds Blocks: build the number (100-999); **B2** Hundreds Blocks: a zero holds the place (he writes the slip for "2 hundreds, 0 tens, 9 ones"); **B3** Hundreds Blocks: which place is it?; **B4** Hundreds Blocks: find the place (which load has 2 in the ones? which has 0 tens?) | yes (PV is a GAME unit, docs/GAME-PLAN.md section 3) |
| 2 | MATH.PV.L03.03 | Stretch It Out: expanded form | MATH.PV.L03.03 | **E1** Stretch It Out: stretch it (445 = 400 + 40 + 5); **E2** Stretch It Out: the missing part (864 = 800 + ? + 4); **E3** Stretch It Out: squeeze it back (600 + 40 + 7) | yes |
| 3 | MATH.PV.L03.01 | Big Number Battle: read, write and compare to 1,000 | MATH.PV.L03.01 | **C1** Big Number Battle: compare two loads (<, >, =); **C2** Big Number Battle: line up four loads, smallest first | yes |
| 4 | MATH.PV.L03.04 | Jump 100: add or subtract 10 or 100 in your head | MATH.PV.L03.04 | **J1** Jump 100: 10 more, 10 less (and 1 more or less, as the contrast the lesson uses); **J2** Jump 100: 100 more, 100 less; **J3** Jump 100: across a 9 or a 0 (196 + 10, 602 - 10); **J4** Jump 100: which jump was it? (845 to 835) | yes |
| boss | (rungs 1-4) | The Gate Raising | | the core's boss round (it ends at 20 right answers, or 40 answers), items of B1-J4 at random, at speed; each in its own level's form (numbers typed on the pad, place names and signs on tiles, the line-up by taps) | (the core's chapter test) |

Each level uses only its own rung and the ones before it: B levels are numbers to 999 by place; E levels add the parts; C levels compare numbers he can already build; J levels move one place of a number he can already build and stretch. No later rung is used: J3's crossing (295 + 10 = 305, 196 + 10 = 206, 602 - 10 = 592) is in Jump 100's own check items, so it is this rung's work, not regrouping (MATH.OPS.L03.01-L03.02), and J1 never crosses a ten or a hundred, J3 always crosses a place (up or down) (by 10 into the hundreds, or by 1 into the tens, like the lesson's 179 + 1 = 180), and no J item crosses a hundred by 1 (199 + 1).

**Rungs inside chapter 1's stretch that are not in it, and why.** Between MATH.PV.L03.02 and MATH.PV.L03.04 the ladder also has MATH.NUM.L03.02 Skip Count (by 5s, 10s and 100s): a counting-sequence skill for a number-line game (GAME-PLAN "Number-line Flyer", no board row yet), listed in docs/games/COVERAGE.md section 4 (added on this branch). Its 10s and 100s are met again here in J1-J2, but its 5s are not, so the game does not claim it. Hundreds Blocks' hop items (627: hop the hundreds) are covered by B1, because the hop is only a way to show the hundreds digit.

### Chapters 2-8: the plan (the ladder's order; each chapter adds a new thing to DO)
| Ch | Name | Rungs, in ladder order | New thing to DO |
|---|---|---|---|
| 2 | The Survey Road | MATH.PV.L04.01 Round Up | **roll the wagon to the nearer depot** on the measured road (a number line with depots at every 10 or 100) |
| 3 | The Timber Hall | MATH.FRAC.L04.02 Fair Pieces, L04.01 Fraction Trail, L04.03 Same Size Shares, L04.04 Whole Numbers in Disguise, L04.05 Fraction Face-Off | **saw a beam into equal parts** and take the pieces the order asks for; lay pieces on the measuring rail; stack pieces to match a length |
| 4 | The Courtyard | MATH.MEAS.L04.01 Area by Squares, L04.02 Area by Multiplying, L04.03 Perimeter | **tile the floor** (lay square tiles, then whole rows at once: rows x tiles in a row); **fence the plot** around its edge |
| 5 | The Aqueduct | MATH.PV.L05.01 Six-Digit Climb, L05.02 Round Anything | **build to a million** with bigger loads (a thousand-block cart, a ten-thousand barge), round at any place on the long road |
| 6 | The Mosaic Hall | MATH.NUM.L05.01 Factor Hunt; MATH.FRAC.L05.01 Fraction Twins, L05.02 Same-Bottom Sums, L05.03 Mixed Up, L05.04 Tenths to Hundredths; MATH.MEAS.L05.02 Area and Perimeter Formulas | **lay n tiles into every rectangle they make** (the factor pairs; a prime makes only one row); **cut tiles into equal pieces and fit them** (equal fractions, joining like pieces, whole tiles from pieces, tenths into hundredths); a floor's area from its sides |
| 7 | The Storehouse | MATH.PV.L06.02 Decimal Duel, L06.03 Decimal Rounding; MATH.FRAC.L06.01 Common Ground, L06.03 Groups of Fractions, L06.04 Share the Challah, L06.05 Fraction Times Fraction, L06.06 Split It Small; MATH.MEAS.L06.01 Volume | **the surveyor's rod** marked in tenths, hundredths and thousandths: set two rods side by side to compare, slide a mark to the nearest tenth to round (Decimal Duel, Rounding); **saw to common pieces** (Common Ground); **share beams among builders** (3 beams for 4 builders: each gets 3/4, Share the Challah); **a fraction of a floor** (shade 2/3 of 3/4 of a tile: Fraction Times Fraction); **how many 1/4-beam pegs from 3 beams** (Split It Small); **fill the storehouse with crates** (volume by cubes, then l x w x h) |
| 8 | The Beis Midrash | MATH.FRAC.L07.01 Keep, Flip, Multiply; MATH.GEO.L07.01 Area of Triangles, L07.02 Nets and Surface Area; MATH.GEO.L08.03 (area and volume of prisms only) | **how many 3/4-length pieces fit in 2 1/4 beams** (the saw again, now any fraction by a fraction); **clad and roof the building** (unfold a net, cover its faces, split a gable into triangles); the finale: the dedication |

**Rungs between the first (MATH.PV.L03.02) and the last that this game leaves out, and why**
| Rungs | Why not here |
|---|---|
| MATH.OPS.* (facts, algorithms, word problems) | The Sky Bridges (facts); the written algorithms and word problems stay lessons or a later game (docs/games/COVERAGE.md) |
| MATH.NUM.* except L05.01 | skip counting, odd and even, GCF and LCM, integers: G-E1X The Harbour Pilot (integers) and a later number-line game; Factor Hunt is in chapter 6 (tiling rectangles) |
| MATH.FRAC.L06.07 Fraction Stories | word problems: reading and choosing the operation need a teacher (GAME-PLAN section 1: reasoning is a lesson) |
| MATH.PV.L06.01 Power of Ten, MATH.FRAC.L06.02 Decimal Dollars | G-E1X The Harbour Pilot (its rungs 1-2); chapter 7 uses them only as rungs before |
| MATH.MEAS.L03.*, L04.04-L04.05, L05.01, L06.02, L07.01 (length, time, money, liquid and mass, unit conversions) | measurement, not building: a later measurement game; the lessons' practice stays until then |
| MATH.GEO.L03.01, L04.01, L05.01-L05.02, L06.01-L06.02, L08.01-L08.02, L09.* (shapes, angles, the grid, circles, transformations) | the 3D Shape Lab (GEO is BOTH, GAME-PLAN section 3), not a board row yet |
| MATH.STAT.*, MATH.ALG.*, MATH.FUNC.* | STAT is BOTH (its own game half); ALG and FUNC are LESSON units: no game |

## 2. The same finish line as the lesson (Part 1, item 5)
The check-question kinds of chapter 1's rungs are taken from the lessons themselves (`src/OneBiteDataMath.html`, `K('MATH.PV.L03.0x', ...)`). Every lesson example below is an item of its level with the lesson's answer, and `tests/lib/gameyard.js` fails if one is ever taken out (56 examples).
| Rung | Check-question kind (the lesson's own items) | Level and form |
|---|---|---|
| MATH.PV.L03.02 | hop the hundreds of 627; build 305 place by place; 5 hundreds and 5 tens is 550 (B2, with the 0 place unsaid) | B1: he builds the load from the number |
| | 4 hundreds and 7 ones: 407, not 47 or 470; listen: 2 hundreds, 0 tens, 9 ones is 209 | B2: he WRITES the slip (typed, free: he can write 47) from the place words; in half the items the 0 place is not said at all ("4 hundreds and 7 ones"), as in the lesson; the 0 is his |
| | match each digit of 384 to its place | B3: which place is the lit digit in (3 tiles) |
| | tap every number with 0 tens (305, 503); (L03.01) every number with 2 ones | B4: which of 3 loads has digit x in place p (exactly one); a quarter of the items ask for a 0 ("which has 0 tens?") |
| MATH.PV.L03.03 | match the parts of 256; stretch 445 (400 + 40 + 5, not 4 or 50); which stretches 312 (300 + 10 + 2, not 3 + 1 + 2 or 30 + 10 + 2); the parts of 563 | E1: he hangs a written part tag on each hook of the hoist, choosing each from its digit's three worths (4, 40, 400): the 4-or-40 mistake is possible; a 0 part leaves its hook empty (305 = 300 + 5). Then the pieces load to prove it |
| | 864 = 800 + ? + 4 (60, not 6), 522 = 500 + ? + 2, 463 = ? + 60 + 3 | E2: he WRITES the empty hook's tag (typed: 6 is possible); then the beams load to prove it |
| | squeeze 600 + 40 + 7, 300 + 90 + 8, 100 + 60 + 5; 7 boxes of 100, 2 packs of 10 and 8 more is 728 | E3: he WRITES the joined number on the slip (typed), including 300 + 8 = 308 |
| MATH.PV.L03.01 | the place of each digit of 482; build 865; 542 (E3: 500 + 40 + 2), 104, 140 (B2) from places | B1-B4 (rung 1, mixed in and in the boss) |
| | right or mistake: 199 < 201, 308 < 380; signs for 756 _ 754, 319 _ 391, 507 _ 507 | C1: he sets the sign tile (3 tiles); every pair of the same digits in a new order, near pairs across a hundred, and equal pairs |
| | line up 298, 389, 398, 893 | C2: he taps four loads smallest first (213 sets) |
| MATH.PV.L03.04 | 100 more than 456; 179 + 10, 179 + 100; 10 less than 228; 569 + 10, 579 + 100 | J1, J2: he WRITES the new slip in his head (typed), then the change is loaded and proves it |
| | 295 + 10 = 305 (not 2105, not 395); 196 + 10 = 206; 602 - 10 = 592; 179 + 1 = 180 | J3: the same, across a 9 or a 0 |
| | which jump: 179 to 189, 845 to 835, 613 to 513, 738 to 638, 569 to 559 | J4: which jump was it (4 tiles: the right jump, its opposite and the same direction in the other two places) |
The lesson's 179 + 1 = 180 is in J3 with the other crossings (179 + 1, 180 - 1 and every crossing of a ten by 1).

## 3. How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges (live, G-CORE, G-E1G) | crossing: a typed fact lays a bridge stone | mountain peaks and valleys | a climb and a crossing |
| The Word Tower (live, G-E1W) | escape room: a word turns a lock | a tower | opening doors |
| The Harbour Pilot (G-E1X, taken) | piloting a boat; setting water levels; dock cranes slide a row of digits left or right along a place-value arm (x 10, / 10) | a harbour town | a delivery before Shabbos |
| The Switch Yard (G-E3, taken) | switching train cars onto tracks | a railway station | keep the timetable |
| Snowline (G-E2, taken) | skiing through gates | a winter slope | race his own best |
| The Case Files (G-E4, taken) | a mystery: fixing mistakes is a clue | a town's offices | solve the case |
| The Star Chart (G-K2, taken) | aiming a telescope | an observatory roof | fill a star chart |
| **The Builders' Yard** | **a building sim: he assembles quantities from base-ten pieces (slabs, beams, blocks), stretches and joins loads, writes the slips, lines wagons up; the building rises from what he made** | **a builders' yard and building site in the Golden City's new quarter: quarry wagons, the stonecutter's bench, the treadwheel hoist, the gatekeeper's tally board, scaffolds** | **building up a place that stays: the quarter grows chapter by chapter and is finished at the end** |
Not a skin on The Sky Bridges. There, an old bridge builder takes on a young builder, and every typed fact lays one more identical stone on a crossing. Here there is no mentor and no crossing: he runs a dispatch office for a neighbourhood, and the number IS the load (3 slabs, 5 beams, 2 blocks). In the typed levels (B2, E2, E3, J1-J3) the typed number is not a reward trigger: it is a slip, and the load is then built from his slip in front of him and set beside the order, so what he sees is his own number made real (a slip of 47 builds 4 beams and 7 blocks, and the 4 hundreds the site ordered are missing). What grows is a family's house, the well, the oven, each a different building, not a bridge. Not Block Builders (the Workshop's base-ten workbook, `src/BlockBuilders.js`): that is a written carry-and-borrow worksheet for multi-digit adding (MATH.OPS); the Yard is place-value fluency with no written algorithm. Not The Harbour Pilot's crane: that moves a whole row of digits by a power of ten; here he makes a quantity out of hundreds, tens and ones pieces, and no dock crane appears (the yard lifts with a builder's treadwheel hoist).

## 4. The scenes and each chapter's new thing to DO
**The run.** A run is 20-24 items, about 3 minutes, made of 6 scenes of about 30 seconds each, chosen by the kit's director (gate 0) and never in the same order twice. Scenes are PLACES in the yard, and each place can host several moves, so a boy on one level still moves through 6 different places (Part 1, item 9). The look is Look A (the HoS, 2026-12-03): a real 3D world with painted surfaces (docs/games/ART-BIBLE.md on the G-KIT branch). Late-morning sun from the upper right, warm Jerusalem-gold stone, cream canvas awnings, sky blue; the Golden City's finished towers on the far hills show where this quarter is going.

**Chapter 1, The Stone Yard. NEW TO DO: he BUILDS THE NUMBER and WRITES THE SLIP.**
The three moves of chapter 1:
- **Build** (B1): three stacks by the wagon: big square slabs (a 10 x 10 face of carved blocks: one hundred), long beams (ten blocks in a row: one ten), single blocks (one). Under each stack is a row of nine plain counting pegs with no numerals on them (marked in a 5 and 4, like a tally): one tap on the third peg under the slabs rolls 3 slabs on (and keys 1, 2 and 3 add one slab, one beam and one block; tapping a piece on the wagon takes it back). So a load is 3 taps, whatever its size: he decides how many of each PLACE, not how many times to tap. The wagon never shows the numeral of what he built.
- **Write the slip** (B2, E2, E3, J1-J3): the foreman's delivery slip; he types the number on the kit's pad, free, digit after digit, so a slip of 47 for "4 hundreds and 7 ones" is possible and is the mistake the item is there to catch. After every slip the load is built in front of him, the PROOF: the slip and the load side by side; the proof, not the typing, is what the wall gets.
- **Tag the hooks** (E1): three hooks, one per place; for each he picks the part tag from its digit's three worths (for the 4 in the tens of 445: 4, 40 or 400), or the blank tag for a 0 digit; every hook starts the same, so leaving a hook empty is his choice, and a mistake he can make.
- **Choose** (B3, B4, C1, J4) and **line up** (C2): big tiles; four wagons tapped in order.
The places. **Any place can host any move**: the moves are the kit's flat controls on top of the scene (wagon and pegs, slip, tags, tiles), and the place decides what his load becomes there; each level uses the places in its row of the table below (a course of the gate, a ring of the oven, a floor of a house). Each place's own first use is named below. Numerals on slips, tags and carved stones are drawn by the page over the 3D scene, never painted into a texture (no text in pictures).
1. **The Quarry Wagons**: wagons roll in from the quarry road; he loads them to the order slip (B1), or a loaded wagon arrives and he writes its slip (B2 spoken as place words).
2. **The Gate Arch**: the arch's sockets for hundreds, tens and ones; a 0 is a socket left open, never a missing stone (B1, B2, B3).
3. **The Mason's Shelves**: a number carved on a foundation stone with one digit lit; he sets that digit's stone on the right shelf (B3), or picks the stone with 0 tens from three (B4).
4. **The Treadwheel Hoist**: three hooks, one per place; he hangs a part tag on each (E1), or the empty hook's tag is blank and he WRITES it on the slip (E2, on the pad, like every slip). When the missing part is 0 (305 = 300 + ? + 5) he writes 0 and the hook rises empty, the socket left open: the proof.
5. **The Wall Course**: three part-carts tip into one; he writes the joined number (E3) or builds a plain load (B1 carry-over).
6. **The Tally Board**: the gatekeeper's board at the yard gate; two wagons arrive under canvas with their slips; he sets the sign tile between the slips (C1); then the canvas is pulled back and the two loads are shown slab by slab, beam by beam, the proof of his sign. Four wagons wait at the gate in the wrong order; he taps them smallest first (C2) and the hand carts roll through the gate on the stone road in his order (hand barrows, never rails or train cars).
7. **The Scaffold**: a load is on the scaffold lift (456); the order changes: "100 more!" He writes the new slip in his head (J1, J2); then a slab is added before his eyes and the lift rises one floor, the change proving the slip. Or the lift went from 845 to 835 and he says which jump it was (J4).
8. **The Stonecutter's Bench**: the jumps across a 9 or a 0 (J3). He writes the slip for 196 + 10; then the load is made in front of him: the tenth beam is added, 10 beams are strapped into a slab at the bench, and the slip is proved (206). For 602 - 10 the stonecutter splits a slab into 10 beams first. The bench is always there with its strap and its chisel, in every J scene, so its appearance never gives away that a crossing is coming.
9. **The Market Hall Roof**: the roof beams of the quarter's market hall; the same moves high on the scaffold, the city spread out below (a place for any level from B1 on).
10. **The Well House**: the quarter's old well, rebuilt course by course; the bucket wheel turns with each right load.
11. **The Bakery Oven**: the baker's new brick oven on the bread street; each load is a ring of the dome (plain brick, no symbols).
12. **The Street of Houses**: the first family houses of the quarter, front walls and doorsteps going up; children's chalk lines on the street are left out (no text in pictures).
13. **The Dispatch Office** (any move): his own office at the yard gate, the order board on the wall and the quarter through the big window; orders come in by runner and leave by barrow.
14. **The Gate Raising** (boss, the chapter test): the core's boss round, unchanged: items of B1-J4 at random, at speed, ending at 20 right answers (or 40 answers). It moves through 5 of the yard's places, changing place after every 4 right answers, and every right answer's proof load goes onto a barrow bound for the gate. When the round ends, the finale (a story moment, 15 s or less, skippable) is the Stone Gate itself: the barrows arrive, his 20 loads are lifted into the arch one by one, each a different size, and on a win the capstone drops in and the gate opens on the quarter for chapter 2. No place repeats in the round.
| Level | Its places |
|---|---|
| B1 | Quarry Wagons, Gate Arch, Wall Course, Market Hall Roof, Well House, Bakery Oven, Street of Houses |
| B2 | Quarry Wagons, Gate Arch, Wall Course, Market Hall Roof, Well House, Street of Houses |
| B3, B4 | Mason's Shelves, Gate Arch, Market Hall Roof, Well House, Bakery Oven, Street of Houses |
| E1, E2 | Treadwheel Hoist, Wall Course (a missing course stone), Market Hall Roof, Well House, Bakery Oven, Street of Houses |
| E3 | Wall Course, Quarry Wagons, Market Hall Roof, Well House, Bakery Oven, Street of Houses |
| C1, C2 | Tally Board, Quarry Wagons (two or four wagons on the road), Market Hall Roof (beam loads), Bakery Oven (brick loads), Street of Houses (house by house), Well House, Dispatch Office |
| J1-J4 | Scaffold, Stonecutter's Bench, Market Hall Roof, Well House, Bakery Oven, Street of Houses, Dispatch Office (the bench and the scaffold stand in each) |
Every level has 6 or more places, so a run of 6 scenes never repeats a place; the director never repeats a place in a run.
**One gold button on every screen:** the kit's Check, for build, tag and slip moves. Choose and line-up moves answer on the tap itself (the core's choices input), so those screens have no gold button.

**Something new every 15 seconds:** an item takes 6-9 s and each one ends in its proof (the load built, lifted, tipped or rolled), so a 30-second scene has 3-5 different builds; the place itself changes on screen as he works (a course rises, a roof closes, a cart leaves).

**Earlier skills stay in play:** the core's picker mixes about 20% just-learned and 10% older items (B2); in this game those come back in their own level's form, in whatever place he is in.

**Story moments (15 s or less, skippable):** opening (10 s): the dispatch office at dawn, the order board full, the quarter below with its empty plots: "Twelve fathers bring their families in before Pesach. Every load that leaves this yard is yours." After the chapter: the Stone Gate opens and the first fathers and sons walk in with their carts; "Next: the survey road. The quarter needs streets." "Next time" lines name the next level by its rung ("Next time: Stretch It Out, the missing part").

**The map (B8):** the quarter seen from above, one building site per level, finished in 3D as he masters each (the gate, the well, the first houses). The same buildings become the island's lanterns on My Kingdom (G-META) by registering `yard` in GK_REGIONS.

## 5. One round, second by second, and answers per minute
| Time | What happens (B1, a build item) |
|---|---|
| 0.0 s | The wagon rolls in; the order slip turns over: "987" (large, clear, nothing over it); the voice starts at once: "Load nine hundred eighty-seven." |
| 0.0-3.0 s | The voice finishes; the counting pegs light up at 3.0 s (B5: the voice leads by 3 s). |
| 3-6 s | He taps the 9 peg under the slabs, the 8 peg under the beams, the 7 peg under the blocks (each tap: the pieces roll on with a heavy thunk in under 100 ms), then Check. |
| 6-7 s | Right: the hoist lifts, the course grows, a warm chime. A miss: his load (978) and the right load (987) are lifted side by side for 2 s, the places that differ glowing ("8 tens, 7 ones"); the item comes back 3 and 8 items later. |
| 7 s | The next wagon is already rolling in while the hoist lifts (the next voice starts here, so its 3 s lead overlaps the lift). |
Times per item, worst and typical, from the start of the voice to the next voice (the 3 s voice lead included): build 6-8 s (3 peg taps + Check, the same for 987 as for 352); write the slip 6-8 s (3 digits + Check); choose 4-5 s; line up 7-9 s (4 taps); a miss adds 2 s. So: build and write levels 8-10 answers a minute, choose levels 12-15, C2 about 7; a mixed round about 9-10. The bar for build games is 4+ (B1); the slowest level (C2, all misses) still makes about 5. **A whole round:** 20-24 items in 6 places of about 30 seconds (3-5 items each), about 2.5-3 minutes, then the end card; the director moves to the next place while the voice reads the next order. The answer time the core measures (ms) must start when the controls open, after the 3 s voice lead; today the core starts it when the item is shown, so this is a core change (section 6, inputs). With it, every level's answer fits its target: build 3 peg taps + Check 2-4 s, tags (E1) 3 picks + Check 3-5 s, slips 2-4 s, choices 1-2 s, C2 4 taps 3-5 s, all inside 7 s (Grade 4+) and 9 s (to Grade 3). A scene change happens while the voice reads the next order, so no gap without a question is longer than 3 s.

## 6. Every item kind and how its answer was checked
All answers are worked out by `answer(lv, d)` in `src/GameYard.js` and re-checked on the server; `tests/lib/gameyard.js` works every item of every level out a second way, on the digits as text (never the same arithmetic), and checks they agree (16,606 items), checks each level's items are of its own kind (J1 never crosses, J3 always crosses into the next place, B2 always has a 0 place, B4 has exactly one right load, C2 is never already in order), that C1 has all three signs often and J4 every jump, and that every lesson example is an item with the lesson's answer.
| Level | Items | Item `d` | The one answer | Second way it is checked |
|---|---|---|---|---|
| B1 | 1,350 | [n] 100-999; [n, 1] the order only spoken, no numeral shown | "n" | the number as text |
| B2 | 333 | [h, t, o] with t = 0 or o = 0, said in full; [h, t, o, 1] the same with the 0 place not said | "h t o" as one number | the three digits side by side as text |
| B3 | 1,944 | [n, p], n with three different digits | "hundreds", "tens" or "ones" | the place name from p |
| B4 | 614 (from every number with a 0 place and different digits, and a ninth of the rest; 145 ask for a 0) | [p, x, a, b, c] | the one of a, b, c with digit x in place p | the character at p of each number as text; exactly one must match |
| E1 | 900 | [n] (tags chosen per hook) | "400 + 40 + 5" (0 parts left out: "300 + 5") | each digit followed by its zeros, as text |
| E2 | 2,673 | [n, p]; 0 parts other than the ? are not shown (305 = 300 + ?); no lone hundreds (300 = ?) | the part at p ("0" when that digit is 0) | the digit followed by 2 - p zeros |
| E3 | 891 | [h, t, o], never a lone hundred (300 has nothing to squeeze) | "h t o" as one number | the digits as text |
| C1 | 2,172 | [a, b] | "<", ">" or "=" | the two 3-digit numbers compared as text |
| C2 | 213 | [a, b, c, d], four different numbers | "a, b, c, d" smallest first | a text sort (all have 3 digits) |
| J1 | 1,800 | [n, +/-10] no tens 9 or 0 crossed; [n, +/-1] no ones crossed | n + k | the digit at that place up or down one |
| J2 | 1,600 | [n, +/-100], answer 100-999 | n + k | the hundreds digit up or down one |
| J3 | 322 | [n, +10] tens 9, or [n, -10] tens 0; [n, +1] ones 9, or [n, -1] ones 0 (tens not crossed again) | n + k | the place rolls over to 0 or 9 and the next place up moves |
| J4 | 1,794 | [a, b] | "+1", "-1", "+10", "-10", "+100" or "-100" | the first place where the texts differ, and which is bigger |

### The inputs these moves need (a core change, its own small pull request with tests, after the kit)
- **Build (B1):** three stacks with a row of counting pegs 0-9 under each (one tap sets that place), keys 1-3 to add one piece, a tap on a piece to take it back. It sends the number. It never shows the number while he builds.
- **Tag the hooks (E1):** three hooks, a choice of three tags for each (the digit's worths); an empty hook for a 0 digit; sends the parts joined by " + ".
- **Write (B2, E2, E3, J1-J3):** the core's pad, free (no fixed three boxes, so 47 can be written), shown as the foreman's slip; then the proof load is built beside it.
- **Choices (B3, B4, C1, J4):** the core's existing `input: 'choices'` (2-4 tiles). J4 shows 4 tiles: the right jump, its opposite, and the same direction in the other two places (for 845 to 835: -10, +10, -1, -100), so the tile set always holds the place mistake and the direction mistake.
- **The answer clock (every level):** the core starts an answer's time when the controls open (the game tells it the voice lead), not when the item is shown, so a 3 s spoken lead never counts against the boy's target. Core change, with a test.
- **Order (C2):** tap four tiles in order; sends them joined by ", ".
These go into the core (docs/games/CORE-API.md, a new `input` kind each), never a private copy in this game. A level says its input; the boss uses each item's own level's input.

### Choices left open, decided by the rules (FULL SPEED rule: written down, decided, moved on)
- B4 has one right load per item; the lesson's "tap every number with 0 tens" (2-3 right) needs a several-answer tile input the core does not have. Decided: one right load now; when the order/tiles input lands, B4 gets "tap every" items. The skill (finding a digit by its place) is the same.
- MATH.PV.L03.01 (read, write and compare) is mastered by C1-C2 only; its read and write half is the same work as B1-B4 (rung 1), which a boy has passed before C1 opens.
- Spoken-only B1 items: the order card shows an ear tile, "Hear it again", in place of the numeral, so nothing he needs is ever off the screen; it replays the voice (the core's read-aloud).
- The kit's B4 check (the target big and clear) treats a spoken-only B1 item's "Hear it again" tile as its target.
- The gold key is the core pad's existing "Check" for every move, so no label change is needed.
- Chapter 8 uses only the area and volume parts of MATH.GEO.L07.02 and L08.03 (no angle pairs, no volume with fractions): those rungs are evidence only here, never mastered by this game.

## 7. Money, mastery and the doors
- `target(grade)`: 9000 ms per answer up to Grade 3, 7000 after (build moves take more taps than a typed fact).
- `masters`: MATH.PV.L03.02 [B1-B4], MATH.PV.L03.03 [E1-E3], MATH.PV.L03.01 [C1, C2], MATH.PV.L03.04 [J1-J4].
- `covers`: the four lessons; their Done screens offer the game at that rung's first level.
- Old practice that moves to the staff shelf at gate 6: the four lessons' practice drills (listed in docs/games/COVERAGE.md when the game passes gate 6).
- Kindergarten and Grade 1 never see it (the core's `k1` rule); the Grade 1 place-value rungs (MATH.PV.L01.01, L02.01-L02.03) stay on the K-1 games path.

## 8. The TASTE LIST, line by line
1 real game, nothing silly: a building sim with weight and purpose. 2, 15: 8-15 answers a minute, a quarter that grows for hundreds of loads. 3, 4: its own kind of play (building), place (a builders' yard) and story (a place that stays built), growing a new move each chapter. 5: the plot (finish the quarter, dedicate the Beis Midrash) moves only on right loads. 6: 3D, with the kit's flat version. 7, 9: curriculum on the ladder, the lessons' practice moves to the shelf at gate 6. 8: every level is a rung. 10, 11: levels in ladder order (B11). 12-14: Look A; every object is a builder's real tool or material; no clutter. 16: section 2. 17: place value, fractions, area and volume are GAME or the game half of BOTH. 18: first pull request labelled `hold`. 19: no kriyah here.
