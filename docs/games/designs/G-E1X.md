# G-E1X: The Harbour Pilot (design page, Games master prompt 2.0, gate 1)

**Board row:** G-E1X (Grades 6-7 number gaps; the board's row text is older and is the coordinator's to update). Its own game: sailing a cargo boat through a harbour, not a bridge or a mountain.
**The story in one line:** it is Erev Shabbos, and the shul's delivery (the challah flour, the wine, the fish) is still out in the harbour; he is the pilot, and every right number sets the boat's course, so the crates reach the shul's dock before candle lighting.
**The mechanic in one sentence:** what he does IS the skill: he sets the lock's water to a decimal mark (D1, D2), reads the stall's tray of bills, dimes and pennies and writes what it comes to in dollars (D3), slides the crane's load of digits along the place-value arm to the column where it lands (K1-K5), and steps the boat from the first number by the second along the depth line, above or below 0 (I1, I2); the boat sails only to where he put it, so a wrong setting parks it at his own mark, where he sees why.

## 1. The rungs, in the ladder's order (src/Placement.js MATH_K8)
| # | Rung (skill id) | Rung name | Lesson that teaches it | Levels | Masters here? |
|---|---|---|---|---|---|
| 1 | MATH.FRAC.L06.02 | Decimal Dollars: decimals to hundredths; money as decimals | MATH.FRAC.L06.02 | D1 Fractions to decimals (60/100 included); D2 How many hundredths?; D3 Dollars and cents | no: FRAC is a BOTH unit (docs/GAME-PLAN.md section 3), so the game is evidence for the lesson's practice half |
| 2 | MATH.PV.L06.01 | Power of Ten: powers of 10 and place-value patterns | MATH.PV.L06.01 | K1 Times 10, 100 and 1000; K2 Divide by 10, 100, 1000; K3 Decimals × 10, 100, 1000; K4 Divide into decimals; K5 Crates of 10, 100 and 1000 | yes (PV is a GAME unit), K1-K5 all count, K5 included, at the same target |
| 3 | MATH.NUM.L07.01 | Integer Adventure: add and subtract negative numbers | MATH.NUM.L07.01 | I1 Add below zero; I2 Subtract below zero | yes (NUM is a GAME unit) |

Chapter 1 = rung 1, chapter 2 = rung 2, chapter 3 = rung 3. Each level uses only its own rung and the rungs before it (D levels: decimals only; K levels: whole numbers and the decimals of rung 1; I levels: integers, which rest on MATH.NUM.L07.03 Below Zero, an earlier rung).

### Rungs between the first and the last that this game leaves out, and why
| Rungs | Why not here |
|---|---|
| MATH.PV.L06.02 Decimal Duel, MATH.PV.L06.03 Decimal Rounding | comparing and rounding decimals: row G-E5 Build It (3D), MATH.PV.*. K3 and K4 answers go to thousandths, which the PV.L06.01 lesson itself uses (5,396 ÷ 1,000); a boy reaches chapter 2 after the PV.L06.01 lesson, which comes after PV.L06.02 on the ladder, so he has met thousandths |
| MATH.OPS.L06.01-L06.04, MATH.OPS.L07.01-L07.02 (multi-digit and decimal algorithms) | a later game (a written-algorithm game is not on the board yet); the lesson's own practice stays until then, and docs/games/COVERAGE.md lists the gap |
| MATH.OPS.L06.05 Order Up | order of operations needs written reasoning: lesson |
| MATH.FRAC.L06.01, L06.03-L06.07, MATH.FRAC.L07.01 | fractions you cut and stack: row G-E5 Build It (3D), MATH.FRAC.* (BOTH) |
| MATH.MEAS.L06.01-L06.02 | volume and metric units: row G-E5 (volume by building) and a measurement game |
| MATH.STAT.L06.01, MATH.STAT (BOTH) | reading graphs: its own BOTH game half, not a harbour fact |
| MATH.ALG.L06.01-L06.02, MATH.ALG.L07.01-L07.06 | MATH.ALG is a LESSON unit: no game (docs/GAME-PLAN.md section 3) |
| MATH.GEO.L06.01-L06.02 | coordinate grid and shapes: a GEO game (BOTH) |
| MATH.NUM.L07.02 GCF and LCM, L07.03 Below Zero, L07.04 Line Them Up, L07.05 Four Quadrants | a number-line game (GAME-PLAN "Number-line Flyer", not yet a board row); the Ice Channel uses L07.03 only as the rung before it |

## 2. The same finish line as the lesson (Part 1, item 5)
Every check question of these rungs is a typed number. The levels' items reach every kind:
| Rung | Check-question kinds (from the lessons' own check items) | Covered by |
|---|---|---|
| MATH.FRAC.L06.02 | "Write 60/100 as a decimal" | D1 (n/10 and n/100 to a decimal) |
| | "0.3 is how many hundredths?" | D2 (tenths and hundredths to a count of hundredths) |
| | "You have 7 dollar bills, 7 dimes and 8 pennies. Write the total in dollars." ($7.78, the lesson's fourth kind; "7 dollars and 78 hundredths of a dollar") | D3 (dollars and cents) |
| | "$7.78 is 7 dollars and how many hundredths of a dollar?" (78; also $12.00: 0 hundredths) | D3 (dollars and cents, the second kind, items [d, 100 + c], from lock 4) |
| MATH.PV.L06.01 | "5,396 ÷ 1,000 = ?" (to thousandths), "647 ÷ 10", "8,560 ÷ 1,000" | K2 (whole answers), K4 (2- and 4-digit numbers ÷ 10, 100, 1000 into decimals) |
| | "56.4 × 10", "7.46 × 100", "9.09 × 1,000", "29.5 × 1,000" | K1 (whole), K3 (one- and two-place decimals × 10, 100, 1000) |
| | "A box holds 1,000 pencils at $0.59 each. What does the box cost?" | K5 (crates of 10, 100, 1000 at a price in cents) |
| MATH.NUM.L07.01 | "14 − (−9)", "−13 − (−8)", "−7 + (−4)", "11 − (−13)" (numbers to ±15) | I1, I2 (numbers −15 to 15; both over 10 in size only when their signs differ, like 11 − (−13)) |
Each lesson example named above is in its level's item set, and a test (tests/lib/games.js) fails if one is ever taken out. The practice-only kinds (Order It, Sort It, Match It, Check It) are not check questions; the game's answers are the same skill, typed.

## 3. How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges (live) | building a bridge stone by stone | mountain peaks | a climb and a crossing |
| The Sky Bridges grows (G-E1G, live): the River Gorge | keeping bridge stones dry as the river rises | a mountain gorge | the water is a danger to beat; here the water level IS his answer |
| The Word Tower (taken) | turning keys in locks | a tower | opening doors |
| The teacher's gap map (G-GAPMAP, taken) | (a staff screen, not a game) | | |
| The Switch Yard (claimed) | switching trains | a rail yard | routing |
| **The Harbour Pilot** | **piloting a boat: setting its water level, load and depth** | **a harbour town: locks, a market quay, cranes, an ice channel, a lighthouse** | **a delivery against the clock: Shabbos is coming** |

## 4. The scenes (11) and each chapter's new thing to DO
A run of 20 gates moves through 3-4 scenes of about 30 seconds (the kit's director, gate 0); never the same order twice.
**Chapter 1, the Tide Gauge (decimals and money).** NEW TO DO: he SETS THE WATER. The lock's gauge is marked in tenths and hundredths; he drags the water up the gauge (it snaps to each hundredth; arrow keys too) to the mark the item names, and the boat floats up to the next basin.
1. **The lock steps:** a stair of locks up from the sea; he drags each lock's water to the decimal mark (D1: 60/100 is the 0.6 mark) or to the count of hundredths (D2: the gauge counts hundredth lines; 0.3 fills 30).
2. **The market quay:** he pays the stall keepers (D3): the tray holds bills, dimes and pennies, he writes the total in dollars on the pad, and the stall loads its crate only when the amount is right (review 10: counting out the cents of a written price was digit copying).
3. **The buoy channel:** a straight channel ruled from 0 to 1 like a number line; he places each buoy at its decimal (a drop on the ruler, snapping to hundredths), and the boat sails the row of buoys he set. A different move from the locks: placing on a line, not filling up.
**Chapter 2, the Crane Docks (powers of ten).** NEW TO DO: he MOVES THE LOAD. The crane's arm is painted as place-value columns (thousands to thousandths); × 10 lifts the digits one column left, ÷ 10 lowers them one column right; his number is where the load lands.
4. **The crane row:** one crane per gate; he slides the load of digits along the arm to the column it lands in.
5. **The container stacks:** stacks of 10, 100 and 1000 crates; he slides each stack's count along the arm (K1, K2).
6. **The warehouse:** crates of cans at a price (K5): the price tag's digits slide along the arm by the crate's size, and the crate rolls aboard at the cost he set.
**Chapter 3, the Ice Channel (integers).** NEW TO DO: he STEERS BY DEPTH, STEP BY STEP. A depth line runs along the channel, 0 at sea level. The boat starts at the first number; he moves it by the second (adding a positive: up; adding a negative: down; taking away a negative: up), one step at a time by dragging or with the arrow keys, and taps Check. Where the boat lands is his answer.
7. **The ice channel:** floes on both sides; a wrong step count parks the boat against the ice at the mark where he stopped.
8. **Under the old bridge:** the channel dips below 0 under a stone bridge; subtracting a negative lifts the boat (I2).
9. **The fish market's cold store:** the crates of fish must be kept below 0; the cold-store thermometer is the depth line on its side, and his answer sets the temperature mark the crate is stored at.
10. **The dry dock:** the boat sits in a dock pumped below sea level; each answer sets the dock's water mark, below or above 0, and the boat floats out at 0.
**Earlier skills stay in play (a carry-over in each chapter):** in chapter 2 every third gate is a lock again, and he fills it to a decimal mark (D1-D2, the rung before, with its own fill move); in chapter 3 the crane loads the ice-breaker's fuel crates, a powers-of-ten item (K levels, the rung before, with its own slide move). The core's picker already mixes about 10% older items; these scenes give them a place that makes sense.

**Every chapter's boss (the core's chapter test):**
11. **The Storm Crossing:** 20 mixed items of the chapter's levels, at speed, TYPED on the pad (the same form as the lesson's check questions, so passing it means he can answer them); wind and rain are around the boat, never over the item (B4); winning lights the lighthouse lamp for that chapter's dock.

### The inputs these moves need (a kit or core change, its own small pull request with tests)
- **Slide the load (K1-K5):** the item's digits hang on the crane's hook as tiles over the place-value arm (ten-thousands to thousandths, the point fixed); he drags the whole load left or right column by column (or taps the arrow keys), then taps Check. The answer sent to the server is the number the tiles now spell. A boy who cannot drag (keyboard, switch access) uses the arrow buttons.
- **Bills, dimes and pennies to dollars (D3), typed:** the card and the stall's tray show the same coins (for $7.78: 7 dollar bills, 7 dimes, 8 pennies); he types 7.78 on the pad. No dimes (5 bills and 7 pennies) is the trap: $5.07. The tray never adds them up for him.
- **Fill to the mark (D1, D2) and step the boat (I1, I2):** a drag that snaps (to hundredths on the gauge, to whole steps on the depth line), with arrow keys and buttons for a boy who cannot drag. The value where it stops is the answer sent.
- **Typed (every chapter's Storm Crossing, and a placement check):** the core's pad with its minus and point keys, as the lesson's check questions are typed.
Details the inputs must get right: empty columns fill with 0 tiles as the load slides (56.4 × 100 lands as 5 6 4 0), and a 0 tile appears in the ones place for an answer under 1 (0.647), so the tiles always spell the answer. The gauge in D2 labels only the tenths (he counts the hundredth lines himself), and the card in D3 never adds the coins together for him: neither ever shows the answer.
These are added to the core (docs/games/CORE-API.md: a new `input` kind each), never a private copy in this game, after the kit (gate 0) lands.

## 5. One round, second by second (12-20 answers a minute)
- The game's opening (first visit only, 10 s or less, skippable): the harbour at Erev Shabbos afternoon, the crates on the boat, one line: "The shul's delivery is still out on the water. Bring it in before Shabbos." The sun is low in the sky; it sinks a little with every crate delivered. It is a picture of the day, never a timer: nothing is lost if he is slow.
- Each chapter opens with one story moment (15 s or less, skippable): the lock keeper's gate (chapter 1), the crane master's arm (chapter 2), the ice in the channel (chapter 3).
- 0 s: the boat leaves the dock (under 1 s); the first item is on screen and read aloud.
- Each answer: he types it (2-4 s at his level); within 100 ms the boat moves to the mark he set: through the gate if right, parked at his mark if not (then the picture of why for 2 s: the 10-by-10 grid, the place-value columns or the depth line).
- Every 5 right in a row: the sail goes up (faster glide). Every 10: the horn from the shore.
- About every 30 s: the next scene (the kit's director); the next item is already on screen during the change.
- A miss: his setting stays where he put it, the right mark lights, and the picture of why shows for 2 s with the item still on screen; then the next item. Never more than 3 s without an item on screen.
- Gate 20: the crate is on the dock; the end card shows right, speed, money, the stars and "Next time: ...". After the last chapter's Storm Crossing, one finale beat (15 s or less, skippable): the boat ties up at the shul's dock as the sun touches the water, and the crates are carried in for Shabbos.
- Pace, by input: these are build-and-move items (the bar is 4+ a minute; our goal is higher). A snapping drag or a step walk takes 3-5 s: about 10-15 answers a minute. Coins: about 8-12. Typed (Storm Crossing): 12-20, as the typed sketch measured 15-36. Each figure is measured again in the gate 4 playtest. While a slide, step or coin animation plays (under 1 s), the next item is already on screen.

## 6. Every item kind, and how its answer is checked
| Level | Items | Answer | Checked |
|---|---|---|---|
| D1 | n/10 (n 1-9), n/100 (n 1-99) | n ÷ 10 or n ÷ 100 | server `GC_GAMES.harbour.answer`; tests re-work it in whole millionths with BigInt |
| D2 | 0.n and 0.nn | × 100 (hundredths) | same |
| D3 | d bills, cc as dimes and pennies (d 1-20) | d.cc | same |
| K1, K2 | n 2-99 × 10, 100, 1000; and back | product, quotient | same |
| K3 | 0.1-99.9 and 1.01-9.99 × 10, 100, 1000 | product | same |
| K4 | 11-999 and 1001-9999 (some ending in 0) ÷ 10, 100, 1000 | quotient to thousandths | same |
| K5 | $0.01-$0.99 × 10, 100, 1000 | dollars | same |
| I1, I2 | a ± b, −15 to 15 | sum, difference | same |
Every answer is a plain number the pad can type (digits, one minus, one point, at most 6 characters); the page's answer equals the server's for every one of the 4,287 items; no How to do it box states the boy's own answer (all three are tests in tests/lib/games.js).

## 7. Help, difficulty, pay
- How to do it for every item: 2-3 steps for that kind of item and a worked example on other numbers; never the answer of his own item.
- The core's picker keeps him at 80-90% right; a miss returns 3 and 8 items later; placement opens him at his rung.
- Pay and mastery: only the server (src/GameCore.js). Mastery for PV and NUM: 90% at the target (5 s a number in Grade 5, 4 s from Grade 6) on two days, or the chapter's Storm Crossing.

## 7b. Mastery and the old practice
- Mastery counts the chapter's typed Storm Crossing, or 90% on two days at a target set per input (typed: 5 s a number in Grade 5, 4 s from Grade 6; slide, fill and step: the target is fixed from the gate 4 playtest, never faster than a boy can drag). The core's per-level target hook carries it (core #1428, live): for now K and I levels (slide, step) 6 s, D1 and D2 (fill) 5 s, D3 (typed) and the Storm Crossings 4 s, each 1 s more in Grade 5; the gate 4 playtest sets the final numbers.
- PV.L06.01 and NUM.L07.01 are GAME units: when this game passes gate 6, their old practice moves to the staff shelf (Part 1, item 2), and docs/games/COVERAGE.md and docs/one-door/STUDENT-FEATURES.md are updated in that pull request. FRAC.L06.02 is a BOTH unit: the lesson keeps its own practice; the game adds practice and evidence but replaces nothing.

## 8. What waits for the kit (gate 0) and the HoS's look
The world (3D or painted, the HoS picks), the director's scene chaining, the voice and the kit's checks. Until then the flat canvas harbour on the core (src/GameHarbourUI.html) is a working sketch only, for playtests; gate 2 (the 30-second finished sample) waits for the look.
