# G-E5: The Builders' Yard (design page, Games master prompt 2.0, gate 1)

**Board row:** G-E5 Build It (3D). Its island on My Kingdom is already named: `yard`, The Builders' Yard (`src/GameKingdom.js` GK_REGIONS). Game id `yard`.
**The story in one line:** the old quarter of the Golden City was never finished; Reb Shraga, the master builder (an older man, grey beard, builder's apron, cap), takes the boy on as his apprentice, and every order he fills exactly goes into a real wall, roof or floor, until the quarter stands complete and its new Beis Midrash is dedicated (the last chapter's finale).
**The mechanic in one sentence:** he builds the number itself: he loads the wagon with stone slabs (hundreds), beams (tens) and blocks (ones), trades 10 beams for a slab at the stonecutter's bench, lines loads up and sets the weigh-beam; the hoist lifts exactly the load he built, so the wall grows from his own count, and a wrong count lifts his load up beside the right one, where he sees which place is off.

## 1. The rungs, in the ladder's order (src/Placement.js MATH_K8)

The whole game climbs the place-value, fraction and area-and-volume strand of the ladder, one chapter per stretch. **Chapter 1 is built first and in full**; chapters 2-8 are the plan (their rung tables are filled in with the same care, from the lessons' own check items, before each chapter is built).

### Chapter 1: The Stone Yard (Grade 2 place value). Every level below is new work for this game.
| # | Rung (skill id) | Rung name (ladder) | Lesson that teaches it | Levels | Masters here? |
|---|---|---|---|---|---|
| 1 | MATH.PV.L03.02 | Hundreds Blocks: hundreds, tens and ones | MATH.PV.L03.02 | **B1** Hundreds Blocks: build the number (100-999); **B2** Hundreds Blocks: a zero holds the place (from "2 hundreds, 0 tens, 9 ones"); **B3** Hundreds Blocks: which place is it? | yes (PV is a GAME unit, docs/GAME-PLAN.md section 3) |
| 2 | MATH.PV.L03.03 | Stretch It Out: expanded form | MATH.PV.L03.03 | **E1** Stretch It Out: the missing part (864 = 800 + ? + 4); **E2** Stretch It Out: squeeze it back (600 + 40 + 7) | yes |
| 3 | MATH.PV.L03.01 | Big Number Battle: read, write and compare to 1,000 | MATH.PV.L03.01 | **C1** Big Number Battle: compare two loads (<, >, =); **C2** Big Number Battle: line up four loads, smallest first | yes |
| 4 | MATH.PV.L03.04 | Jump 100: add or subtract 10 or 100 in your head | MATH.PV.L03.04 | **J1** Jump 100: 10 more, 10 less; **J2** Jump 100: 100 more, 100 less; **J3** Jump 100: across a 9 or a 0 (196 + 10, 602 - 10) | yes |
| boss | (rungs 1-4) | The Gate Raising | | 20 mixed items of B1-J3, typed on the pad, at speed | (the core's chapter test) |

Each level uses only its own rung and the ones before it: B levels are numbers to 999 by place; E levels add the parts; C levels compare numbers he can already build; J levels move one place of a number he can already build and stretch. No later rung is used: J3's "trade" (10 tens make a hundred) is taught in Hundreds Blocks (rung 1), not in regrouping (MATH.OPS.L03.02), and no J item adds anything but 10 or 100.

**Rungs inside chapter 1's stretch that are not in it, and why.** Between MATH.PV.L03.02 and MATH.PV.L03.04 the ladder also has MATH.NUM.L03.02 Skip Count (NUM, a number-line fluency game, GAME-PLAN "Number-line Flyer", no board row yet; listed in docs/games/COVERAGE.md). Hundreds Blocks' hop items (627: hop the hundreds) are covered by B1, because the hop is only a way to show the hundreds digit.

### Chapters 2-8: the plan (the ladder's order; each chapter adds a new thing to DO)
| Ch | Name | Rungs, in ladder order | New thing to DO |
|---|---|---|---|
| 2 | The Survey Road | MATH.PV.L04.01 Round Up | **roll the wagon to the nearer depot** on the measured road (a number line with depots at every 10 or 100) |
| 3 | The Timber Hall | MATH.FRAC.L04.02 Fair Pieces, L04.01 Fraction Trail, L04.03 Same Size Shares, L04.04 Whole Numbers in Disguise, L04.05 Fraction Face-Off | **saw a beam into equal parts** and take the pieces the order asks for; lay pieces on the measuring rail; stack pieces to match a length |
| 4 | The Courtyard | MATH.MEAS.L04.01 Area by Squares, L04.02 Area by Multiplying, L04.03 Perimeter | **tile the floor** (lay square tiles, then whole rows at once: rows x tiles in a row); **fence the plot** around its edge |
| 5 | The Aqueduct | MATH.PV.L05.01 Six-Digit Climb, L05.02 Round Anything | **build to a million** with bigger loads (a thousand-block cart, a ten-thousand barge), round at any place on the long road |
| 6 | The Mosaic Hall | MATH.FRAC.L05.01 Fraction Twins, L05.02 Same-Bottom Sums, L05.03 Mixed Up, L05.04 Tenths to Hundredths; MATH.MEAS.L05.02 Area and Perimeter Formulas | **cut tiles into equal pieces and fit them** (equal fractions, joining like pieces, whole tiles from pieces, tenths into hundredths) |
| 7 | The Storehouse | MATH.PV.L06.02 Decimal Duel, L06.03 Decimal Rounding; MATH.FRAC.L06.01 Common Ground, L06.03-L06.07; MATH.MEAS.L06.01 Volume | **fill the storehouse with crates** (volume by cubes, then l x w x h); cut to common pieces; a fraction of a load |
| 8 | The Beis Midrash | MATH.FRAC.L07.01 Keep, Flip, Multiply; MATH.GEO.L07.01 Area of Triangles, L07.02 Nets and Surface Area; MATH.GEO.L08.03 (area and volume of prisms only) | **clad and roof the building** (unfold a net, cover its faces, split a gable into triangles); the finale: the dedication |

**Rungs between the first (MATH.PV.L03.02) and the last that this game leaves out, and why**
| Rungs | Why not here |
|---|---|
| MATH.OPS.* (facts, algorithms, word problems) | The Sky Bridges (facts); the written algorithms and word problems stay lessons or a later game (docs/games/COVERAGE.md) |
| MATH.NUM.* | number-line, factor and integer fluency: G-E1X The Harbour Pilot (integers) and a later number-line game |
| MATH.PV.L06.01 Power of Ten, MATH.FRAC.L06.02 Decimal Dollars | G-E1X The Harbour Pilot (its rungs 1-2); chapter 7 uses them only as rungs before |
| MATH.MEAS.L03.*, L04.04-L04.05, L05.01, L06.02, L07.01 (length, time, money, liquid and mass, unit conversions) | measurement, not building: a later measurement game; the lessons' practice stays until then |
| MATH.GEO.L03.01, L04.01, L05.01-L05.02, L06.01-L06.02, L08.01-L08.02, L09.* (shapes, angles, the grid, circles, transformations) | the 3D Shape Lab (GEO is BOTH, GAME-PLAN section 3), not a board row yet |
| MATH.STAT.*, MATH.ALG.*, MATH.FUNC.* | STAT is BOTH (its own game half); ALG and FUNC are LESSON units: no game |

## 2. The same finish line as the lesson (Part 1, item 5)
The check-question kinds of chapter 1's rungs are taken from the lessons themselves (`src/OneBiteDataMath.html`, `K('MATH.PV.L03.0x', ...)`). Every lesson example below is an item of its level, and the game's test fails if one is ever taken out.
| Rung | Check-question kinds (the lesson's own items) | Covered by |
|---|---|---|
| MATH.PV.L03.02 | hop the hundreds of 627; match each digit of 384 to its place; tap every number with 0 tens (305, 503); 4 hundreds and 7 ones: 407, not 47 or 470; build 305 place by place; listen: 2 hundreds, 0 tens, 9 ones is 209; 5 hundreds and 5 tens is 550 | B1 (627, 305, 550 built), B2 (407, 209 and every number with a 0 place, from the place words), B3 (the place of each digit of 384; of the 0 in 305 and 503) |
| MATH.PV.L03.03 | match the parts of 256; stretch 445 (400 + 40 + 5, not 4 or 50); the missing part of 864 = 800 + ? + 4, 522 = 500 + ? + 2, 463 = ? + 60 + 3; which stretches 312 (300 + 10 + 2); squeeze 600 + 40 + 7, 300 + 90 + 8, 100 + 60 + 5; listen: 7 boxes of 100, 2 packs of 10 and 8 more is 728; the parts of 563 | E1 (each part of any number, the missing part in any place: 256, 445, 864, 522, 463, 312, 563), E2 (every squeeze, including 647, 398, 165, 728, and parts with a 0 left out, 300 + 8) |
| MATH.PV.L03.01 | the place of each digit of 482; numbers with 2 ones; build 865; 542, 104, 140 from places; right or mistake: 199 < 201, 308 < 380; signs for 756 _ 754, 319 _ 391, 507 _ 507; line up 298, 389, 398, 893 | B1-B3 (rung 1, played again in the boss), C1 (every compare above, and every pair of numbers made of the same digits), C2 (298, 389, 398, 893 and 84+ more sets of four close numbers) |
| MATH.PV.L03.04 | 100 more than 456; 179 + 10, 179 + 100; 10 less than 228; 295 + 10 = 305 (not 2105, not 395); 196 + 10 = 206; which jump: 179 to 189, 845 to 835, 613 to 513, 738 to 638, 569 to 559; 569 + 10, 579 + 100, 602 - 10 = 592 | J1 (179 + 10, 228 - 10, 845 - 10, 569 +/- 10), J2 (456 + 100, 179 + 100, 613 - 100, 738 - 100, 579 + 100), J3 (295 + 10, 196 + 10, 602 - 10 and every crossing of a 9 or a 0) |
The lesson's "which jump was it?" sort is the same fact read the other way; the game asks the jump forward, which the boss round types, so a boy who masters J1-J3 has met every kind. 179 + 1 (a ones jump) is Grade 1 work, not this rung.

## 3. How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges (live, G-CORE, G-E1G) | crossing: a typed fact lays a bridge stone | mountain peaks and valleys | a climb and a crossing |
| The Word Tower (live, G-E1W) | escape room: a word turns a lock | a tower | opening doors |
| The Harbour Pilot (G-E1X, taken) | piloting a boat; setting water levels; dock cranes slide digits | a harbour town | a delivery before Shabbos |
| The Switch Yard (G-E3, taken) | switching train cars onto tracks | a railway station | keep the timetable |
| Snowline (G-E2, taken) | skiing through gates | a winter slope | race his own best |
| The Case Files (G-E4, taken) | a mystery: fixing mistakes is a clue | a town's offices | solve the case |
| The Star Chart (G-K2, taken) | aiming a telescope | an observatory roof | fill a star chart |
| **The Builders' Yard** | **a building sim: he assembles the quantity itself (loading, trading, weighing, lining up, hoisting) and the building rises** | **a builders' yard and building site in the Golden City's old quarter: quarry wagons, the stonecutter's bench, the weigh-beam, the treadwheel hoist, scaffolds** | **building up a place that stays: the quarter grows chapter by chapter and is finished at the end** |
Not a skin on The Sky Bridges: there the answer is a typed fact and a stone is a reward; here the number IS the load (3 slabs, 5 beams, 2 blocks), its size is what the wall gets, and the move changes with each rung (load, stretch into parts, weigh, line up, trade). No dock crane (the Harbour Pilot's): the yard lifts with a builder's treadwheel hoist.

## 4. The scenes (chapter 1 has 10) and each chapter's new thing to DO
A run moves through 3-4 scenes of about 30 seconds each, chosen by the kit's director (gate 0) from the scenes of the levels in play; never the same order twice. The look is Look A (the HoS, 2026-12-03): a real 3D world with painted surfaces (docs/games/ART-BIBLE.md on the G-KIT branch). Late-morning sun from the upper right, warm Jerusalem-gold stone, cream canvas awnings, sky blue; the Golden City's finished towers on the far hills show where this quarter is going.

**Chapter 1, The Stone Yard. NEW TO DO: he BUILDS THE NUMBER.** Three stacks stand by the wagon: big square slabs (each is a 10 x 10 face of carved blocks: one hundred), long beams (ten blocks in a row: one ten) and single blocks (one). Tapping a stack (or keys 1, 2, 3) drops one onto the wagon with a heavy, satisfying thunk; tapping a piece on the wagon takes it back. The wagon shows the pieces, never a numeral. "Send" (the kit's gold button) sends it.
1. **The Quarry Wagons (B1):** the order slip says (and the voice reads) "352"; he loads 3 slabs, 5 beams, 2 blocks; the wagon rolls to the wall and the hoist lifts it into the new course.
2. **The Gate Arch (B2):** the order is spoken in places: "2 hundreds, 0 tens, 9 ones"; the arch has an empty socket where the tens go, so a 0 is a place left open, never a missing digit. The answer box shows his number as he loads (209, not 29).
3. **The Mason's Shelves (B3):** a number is carved on a long foundation stone; one digit glows; he carries that digit's stone to the right shelf (hundreds, tens, ones: 3 big choice tiles).
4. **The Treadwheel Hoist (E1):** the order arrives stretched: three hooks hang from the hoist, "800 + ? + 4"; one hook is empty; he loads only the missing part (6 beams), and the full load rises together as 864.
5. **The Wall Course (E2):** three part-loads come in on three small carts (600, 40, 7); he squeezes them into one wagon (types or builds 647); the three carts tip into one and the course is laid.
6. **The Weigh-Beam (C1):** two loaded wagons roll onto the yard's great balance beam (482 and 428); he sets the sign (<, >, =: 3 big tiles); the beam tips the way he set it, and the right sign locks it level and clicks.
7. **The Loading Dock (C2):** four wagons wait in the wrong order; he taps them smallest first; they pull up to the dock in his order, and the foreman's horn sounds when the line is right.
8. **The Scaffold (J1, J2):** a load is already on the scaffold lift (456). The order changes: "100 more!" He adds one slab (or, for "10 less", takes one beam off); the lift rises one floor.
9. **The Stonecutter's Bench (J3):** the jump crosses a 9 or a 0: 196 + 10 makes 10 beams, so he carries them to the bench, where 10 beams are strapped into a slab (the trade); 602 - 10 has no beams, so the stonecutter cuts a slab into 10 beams before he can take one. The trade IS the move (Hundreds Blocks' rule: 10 tens make a hundred).
10. **The Gate Raising (boss, the chapter test):** the quarter's Stone Gate stands in scaffolding. 20 mixed items of B1-J3, typed on the pad (the same form as the lessons' check questions), at speed; each right answer swings one stone of the arch into place; the capstone drops in on a win, and the gate opens on the quarter for chapter 2.

**Earlier skills stay in play:** in E, C and J scenes every fourth load is a plain build (B1-B2) on the same wagon; the core's picker already mixes about 10% older items, and these scenes give them a place.

**Story moments (15 s or less, skippable):** opening (10 s): Reb Shraga walks him through the unfinished quarter: "This quarter was never finished. I need an apprentice who counts stone exactly. Every load you send goes into a real wall." After the chapter: the Stone Gate opens; "Next: the survey road. The quarter needs streets." "Next time" lines name the next level by its rung ("Next time: Stretch It Out, the missing part").

**The map (B8):** the quarter seen from above, one building site per level, finished in 3D as he masters each (the gate, the well, the first houses). The same buildings become the island's lanterns on My Kingdom (G-META) by registering `yard` in GK_REGIONS.

## 5. One round, second by second (B1, 20 loads)
| Time | What happens |
|---|---|
| 0.0 s | The wagon rolls in; the order slip turns over: "352" (large, clear, nothing over it); the voice starts at once: "Load three hundred fifty-two." |
| 0.0-3.0 s | The voice finishes while the camera settles; the stacks light up at 3.0 s (B5: the voice leads by 3 s). |
| 3-8 s | He taps 3 slabs, 5 beams, 2 blocks (each tap: sound and motion in under 100 ms), then Send. |
| 8-9 s | Right: the hoist lifts, the course grows by one load, a warm chime; streak count +1. A miss: his load (325) and the right load (352) are lifted side by side for 2 s, the beams and blocks glowing where they differ ("5 tens, 2 ones"); the item comes back 3 and 8 items later. |
| 9 s | Next wagon. |
About 7 answers a minute on build levels (B1, B2, E2, J), 12+ on tap levels (B3, C1), 5-6 on C2 (four taps); a mixed round runs about 8 a minute. The bar for build games is 4+ (B1). A scene change happens while the voice reads the next order, so no gap is longer than 3 s.

## 6. Every item kind and how its answer was checked
All answers are worked out by `answer(lv, d)` in `src/GameYard.js` and re-checked on the server; `tests/lib/games.js` (the G-E5 block) computes every item of every level a second way (from the digits as text, not with arithmetic on the number) and checks the two agree, and checks every lesson example above is an item with the lesson's answer.
| Level | Item `d` | The one answer | Second way it is checked |
|---|---|---|---|
| B1 | [n] 100-999 | String(n) | the digits written back from 100h + 10t + o |
| B2 | [h, t, o] with t = 0 or o = 0 (h 1-9) | String(100h + 10t + o) | the digits h, t, o side by side as text |
| B3 | [n, p] (n with three different digits; p = 0, 1, 2 from the left) | 'hundreds', 'tens' or 'ones' | the place name from p, and the digit is found at that place in String(n) |
| E1 | [n, p] (p the missing place) | the part: digit x 100, 10 or 1 (0 when the digit is 0) | the digit followed by 2 - p zeros, as text |
| E2 | [h, t, o] (h 1-9) | String(100h + 10t + o) | parts shown with 0 parts left out; the digits as text |
| C1 | [a, b] (pairs of the same digits in a new order, near pairs across a hundred like 199 and 201, and equal pairs) | '<', '>' or '=' | compare the two numbers as text, place by place from the left |
| C2 | [a, b, c, d] four different numbers 100-999 | the four, smallest first, as "a, b, c, d" | a sort by text of equal length |
| J1 | [n, 10] or [n, -10], no 9 or 0 crossed | String(n + 10) or String(n - 10) | the tens digit up or down one, as text |
| J2 | [n, 100] or [n, -100], result 0-999 | String(n +/- 100) | the hundreds digit up or down one |
| J3 | [n, 10] with tens digit 9, or [n, -10] with tens digit 0 | String(n +/- 10) | the hundreds digit changes and the tens become 0 or 9 |
Answers are whole numbers, a sign, a place name or a list; the pad (boss) and the build input send the same strings.

### The inputs these moves need (a core change, its own small pull request with tests, after the kit)
- **Build (B1, B2, E1, E2, J1-J3):** three stacks (hundreds, tens, ones) with big tap targets and keys 1-3 to add, tap a piece to take it back; the stonecutter's trade (10 beams to a slab, a slab to 10 beams) as a button that appears when it is possible. It sends the number the pieces make. It never shows that number while he builds in B1 (the place words in B2 show it, because writing the 0 is the skill there).
- **Choices (B3, C1):** the core's existing `input: 'choices'`.
- **Order (C2):** tap four tiles in order; sends them joined by ", ".
- **Typed (the boss, and placement):** the core's pad.
These go into the core (docs/games/CORE-API.md, a new `input` kind each), never a private copy in this game.

## 7. Money, mastery and the doors
- `target(grade)`: 9000 ms per answer up to Grade 3, 7000 after (build moves take more taps than a typed fact).
- `masters`: MATH.PV.L03.02 [B1, B2, B3], MATH.PV.L03.03 [E1, E2], MATH.PV.L03.01 [C1, C2], MATH.PV.L03.04 [J1, J2, J3].
- `covers`: the four lessons; their Done screens offer the game at that rung's first level.
- Old practice that moves to the staff shelf at gate 6: the four lessons' practice drills (listed in docs/games/COVERAGE.md when the game passes gate 6).
- Kindergarten and Grade 1 never see it (the core's `k1` rule); the Grade 1 place-value rungs (MATH.PV.L01.01, L02.01-L02.03) stay on the K-1 games path.

## 8. The TASTE LIST, line by line
1 real game, nothing silly: a building sim with weight and purpose. 2, 15: 7-12 answers a minute, a quarter that grows for hundreds of loads. 3, 4: its own kind of play (building), place (a builders' yard) and story (a place that stays built), growing a new move each chapter. 5: the plot (finish the quarter, dedicate the Beis Midrash) moves only on right loads. 6: 3D, with the kit's flat version. 7, 9: curriculum on the ladder, the lessons' practice moves to the shelf at gate 6. 8: every level is a rung. 10, 11: levels in ladder order (B11). 12-14: Look A; every object is a builder's real tool or material; no clutter. 16: section 2. 17: place value, fractions, area and volume are GAME or the game half of BOTH. 18: first pull request labelled `hold`. 19: no kriyah here.
