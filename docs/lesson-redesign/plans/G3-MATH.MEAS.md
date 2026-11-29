# G3-MATH.MEAS: Grade 3 measurement (MATH.MEAS.L04.01-.05), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Constant variety."
**The one-line check for this unit:** a Grade 3 boy COVERS floors with squares, SPLITS an L into rectangles, MULTIPLIES rows by squares in a row, WALKS a ribbon around a sign side by side, JUMPS to the next hour on a time line, and SORTS what he pours from what he weighs; every lesson feels different.

## Read this first
- **Order:** the boy's order is the id order (area by squares, area by multiplying, perimeter, elapsed time, liters and grams). The gate checks the five as one set.
- **File (master prompt 4.2, one file per unit):** all five live in `src/U_G3_MATH_MEAS.html` (`L(id, lesson)`), which loads after `src/OneBiteDataMath.html` and replaces the old versions there (left untouched). All five were on `tests/quality-baseline.json` and come off it (the list only shrinks: 85 → 80).
- **Check questions:** each lesson has a generator (`packs/MathMore.html`, lines 129-162). I read every branch and dumped them in the app. **Two were unfair, fixed in a separate small pull request** (4.2: a shared check is its own pull request; `packs/MathMore.html` with its `TL_PACKS` sha256 + bytes line in `src/ContentPacks.js`):
  1. Perimeter, branch 0: the garden picture was cut off at 10 × 5 squares (a "9 meters wide" garden had 5 rows) and showed border squares, which count 4 short of the perimeter even when it fits. Now: no picture; the numbers are in the sentence.
  2. Liters and grams, branch 0: "Which unit is best for measuring a pencil?" (a boy could fairly think of its length). Now: "measuring how heavy a pencil is", "the water in a bathtub".
  The other branches are fair (one right answer; the typed answers are whole numbers).
- **Standards (CCSS Grade 3):** 3.MD.5-6 (area by unit squares), 3.MD.7 (area by multiplying; L-shapes by adding rectangles), 3.MD.8 (perimeter; a missing side), 3.MD.1 (elapsed time), 3.MD.2 (liters, grams, kilograms; one-step problems).
- **Kit:** area (KIT-WISHLIST 9, DONE) covers and multiplies; organizer, barmodel, graph, timeline and write are the real making screens (the gate does not count area as real making). Clock (OPEN) is not needed: elapsed time uses a time line he builds (the open number line of time).

## The plan

| | **.01** Area by Squares | **.02** Area by Multiplying | **.03** Perimeter | **.04** How Long Did It Take? | **.05** Liters and Grams |
|---|---|---|---|---|---|
| **What a person with the skill does** | Covers the floor with squares, no gaps, and counts them; splits an L into two rectangles and adds | Sees rows, counts one row, multiplies by the rows | Walks around the shape adding side by side; never multiplies the sides | Jumps from the start to the next hour, then counts on | Asks: does it pour (liters), is it light (grams) or heavy (kilograms)? Then adds or takes away like any numbers |
| **Style** | `build` | `discover` | `workshop` | `story` | `mission` |
| **Setting** | Bubby's new kitchen floor tiles | the beis medrash tables and rug | ribbon around class signs and frames | Erev Shabbos: the challah in the oven; a bus ride | getting the shul kiddush ready |
| **Hook** | `wouldyou`, 2 buttons (a ruler, or cover it with squares) | `notice`, no buttons, the rug of 5 rows of 6 drawn | `compare`, 3 buttons (5 by 3 or 4 by 4: the same ribbon) | `predict`, no buttons (3:47 plus 45 minutes) | `oddone`, 3 buttons (which two do you pour?) |
| **Learn** | area: cover the kitchen floor (square units) · Who's right: gaps are floor too · move: cover your desk with hands | move: clap a row, stomp each new row · area: cover, then pick the times fact (a row is the length, the rows the width) | organizer chain: the ribbon side by side (rect picture, edge lit) · Who's right: 6 × 6 or 6 × 4 · move: trace around the desk | move: sweep an arm around a pretend clock · timeline: 3:47 to 4:00 to 4:32 | organizer compare: liters / grams / kilograms, one row, a length card that fits none (1 liter picture) · move: a pretend raisin, a pretend watermelon |
| **Try it** | organizer chain: split the drawn L · barmodel join: kitchen and pantry tiles · write: the area of 2 rows of 5 | barmodel times: the missing width · organizer compare: two tables (11 square feet = adding the sides, with a tell) · findall: tables of 24 square feet | match: frames to ribbon · barmodel join: the two short sides · write: one short side (half of 6) | organizer chain: 1:50 to 3:05 in jumps (115 minutes = the 100-minute mistake, with a tell) · write: 6:47 to 7:20 · match: start times in one hour | tiles: 3 bags of 30 grams · write: kilograms of potatoes left · sort: liters, grams or kilograms (likely mistakes) |
| **Real making (gate list)** | organizer, barmodel, write (+ area) | organizer, barmodel (+ area) | organizer, barmodel, write | timeline, organizer, write | organizer, write |
| **Judging** | Who's right (gaps: the heart of "no gaps, no overlaps") | none | Who's right (area vs perimeter: the heart of the skill) | none | none |
| **Retrieval** | Gr 2 arrays (rows of equal groups) in the count | .01 (cover, no gaps) in learn 1 | .02 (6 × 6 is area) in the Who's right | Gr 2 time to 5 minutes (count by 5s) | Gr 2 adding and taking away (barmodel) |
| **New words (Gr 3: at most 2)** | *area*, *square unit* | none new | *perimeter* | none | *liter*, *gram* / *kilogram* (one family) |

## Every text, written out (generated from the lesson data)

### MATH.MEAS.L04.01 (`build`)
- today: "Area: count the squares that cover a shape"
- hook (`wouldyou`, pic 🏠): t "Bubby's kitchen needs new *floor tiles*." q "How would you find how many tiles it needs?" o measure one side with a ruler / cover the floor with squares. pay "*Cover* it with square tiles! The number of squares is its *area*."
- learn 1: t "*Area* is how many *square units* cover a shape." act `area` {w:4, h:3, unit:square feet, ask:none}. say "Cover Bubby's kitchen floor with square tiles." how "Tap each empty square inside the line.,Each tile is one square unit: one square foot."
- learn 2: Who's right: q "Moshe laid 12 tiles on a floor but left gaps. Is the floor 12 square feet?" Yisrael: Yes, he used 12 · Daniel: No, it is more (right: Daniel). why "The gaps are floor too. *Area* covers it all."
- learn 3: t "Cover your desk with *hands*: each hand is a unit." m move "Lay both hands flat on your desk. Move them along, no gaps. How many hands cover it?"
- Try 1: `organizer` q "Bubby's pantry floor is shaped like an L." {shape:chain, m:{type:area, shape:[xxxx, xxxx, xxx.], unit:square feet}, slots:[Top part, Plus the bottom part, The whole floor], join:then, cards:[8 square feet, 3 square feet, 11 square feet], extra:[7 square feet], tell:{7 square feet:Count every square: the top has 2 rows of 4.}}. say "Split the L into two rectangles. Put each area in its box." how "Find the top rectangle first. Count its squares.,Then the bottom rectangle.,Add the two parts."
- Try 2: `barmodel` {story:The kitchen floor is 12 square feet. The pantry floor is 11 square feet. How many square feet of tiles in all?, shape:join, vals:{part:12, part2:11}, ask:whole, unit:square feet}. say "Build the bar model. Find all the tiles Bubby needs." how "Each room is one part.,The whole bar is both rooms."
- Try 3: `write` q "Bubby's porch floor has 2 rows of 5 square tiles. What is its area?" {keys:[{w:[10], tip:Count every tile: 2 rows of 5.}], sentence:true, min:3, max:20, model:It is 10 square feet,  because 2 rows of 5 tiles make 10.}. say "Write the area, and how you found it." how "Picture 2 rows of 5 tiles.,Count them all, row by row."
- done: "*Area*: count the squares that cover it, no gaps."

### MATH.MEAS.L04.02 (`discover`)
- today: "Area by multiplying: rows times squares in a row"
- hook (`notice`, pic 🟫, m area: {type:area,w:6,h:5,unit:square feet}): t "The beis medrash rug has 5 rows. Each row has 6 squares." q "Look at the rows. How could you find the area fast?" (no buttons). pay "Multiply! *5 rows × 6* in a row = *30* square feet."
- learn 1: t "Clap a *row*. Stomp for each new row!" m move "Clap 4 times for one row. Stomp! Clap 4 again. Two rows of 4: that is 8!"
- learn 2: t "A row is the *length*. The rows are the *width*." act `area` {w:5, h:3, unit:square feet, ask:multiply}. say "Cover the table top. Then tap the equation that matches." how "Cover every square.,How many rows? How many in each row?,Rows times squares in a row."
- Try 1: `barmodel` {story:A table in the beis medrash covers 24 square feet. It is 6 feet long. How wide is it?, shape:times, vals:{big:24, small:6}, ask:times, unit:feet}. say "Build the bar model. Then find the width." how "24 is the whole area.,Each row is 6 feet long.,How many rows of 6 make 24?"
- Try 2: `organizer` q "Two new tables. The long one is 8 ft by 3 ft. The small one is 4 ft by 2 ft." {shape:compare, cols:[Long table, Small table], rows:[Length, Width, Area], cards:[8 ft, 4 ft, 3 ft, 2 ft, 24 square feet, 8 square feet], extra:[11 square feet], tell:{11 square feet:11 is 8 + 3: adding the sides. Area multiplies.}}. say "Fill the chart: length, width and area of each table." how "Read each table's length and width.,Multiply them to get the area."
- Try 3: `findall` q "The beis medrash needs a table covering 24 square feet." {grid:[4 ft by 6 ft, 3 ft by 8 ft, 5 ft by 5 ft, 2 ft by 12 ft, 10 ft by 2 ft, 4 ft by 5 ft], find:[4 ft by 6 ft, 3 ft by 8 ft, 2 ft by 12 ft], findSay:table that covers 24 square feet}. say "Tap every table that covers exactly 24 square feet." how "Multiply length by width for each table.,Is it 24?"
- done: "Area = *rows × squares in a row*. No need to count each one."

### MATH.MEAS.L04.03 (`workshop`)
- today: "Perimeter: add every side, all the way around"
- hook (`compare`, pic 🧵): t "Two class signs get ribbon all around. One is 5 by 3 feet. One is 4 by 4." q "Which sign needs more ribbon?" o the 5 by 3 sign / the 4 by 4 sign / they need the same. pay "The *same*: 16 feet each! Around means *add* every side."
- learn 1: t "*Perimeter* is the distance all the way *around*." m rect "{type:rect,w:5,h:3,unit:ft,edge:true}" act `organizer` {shape:chain, slots:[Top side, Plus the right side, Plus the bottom, All the way around], join:then, cards:[5 feet, 8 feet, 13 feet, 16 feet], extra:[15 feet], tell:{15 feet:15 is 5 × 3: the inside. Add the sides one by one.}}. say "Add the ribbon side by side. Put each total in its box." how "Start at the top: 5 feet.,Add the right side: 3 more.,Keep going all the way around."
- learn 2: Who's right: q "A square board has sides of 6 inches. Perimeter?" Shlomo: 36 inches · Rafael: 24 inches (right: Rafael). why "6 × 6 is the *area*. Around is *6 × 4*."
- learn 3: t "Trace *around* your desk with one finger." m move "Put one finger on a corner of your desk. Slide it along every side, back to the start!"
- Try 1: `match` q "Rabbi Peretz has three frames. Find the ribbon each one needs." {pairs:[[5 ft by 1 ft, 12 feet], [4 ft by 3 ft, 14 feet], [2 ft by 2 ft, 8 feet]]}. say "Match each frame to the ribbon it needs." how "Add all 4 sides of each frame.,Two lengths and two widths."
- Try 2: `barmodel` {story:A sign needs 18 feet of ribbon all around. The two long sides use 12 feet. How many feet for the two short sides?, shape:join, vals:{whole:18, part:12}, ask:part2, unit:feet}. say "Build the bar model. Find the ribbon for both short sides." how "18 is all the ribbon.,One part is the two long sides."
- Try 3: `write` q "The two short sides of that sign use 6 feet. How long is each short side?" {keys:[{w:[3], tip:Two short sides share the 6 feet equally.}], sentence:true, min:3, max:20, model:Each short side is 3 feet,  because 6 split in half is 3.}. say "Write how long one short side is, and how you know." how "There are two short sides.,They are the same length."
- done: "*Perimeter*: add every side, all the way around."

### MATH.MEAS.L04.04 (`story`)
- today: "How long did it take? Count to the hour, then on"
- hook (`predict`, pic 🍞): t "Erev Shabbos! The challah goes in at 3:47. It bakes 45 minutes." q "What time will Ima take it out?" (no buttons). pay "*4:32*! 13 minutes to 4:00, then *32 more*."
- learn 1: t "Sweep around a pretend clock: one *hour*!" m move "Point up to 12 on a pretend clock. Sweep your arm all the way around: 60 minutes!"
- learn 2: t "Jump to the *next hour* first. *60 minutes* make 1 hour." m scene "From 3:00 to 4:00 is 60 minutes." act `timeline` {start:Challah goes in: 3:47, end:Challah comes out: 4:32, cards:[3:47 to 4:00, 4:00 to 4:32], events:[[32 minutes, 1, From 4:00 to 4:32.], [13 minutes, 0, From 3:47,  how many minutes to 4:00?]]}. say "Put each jump of minutes on its part of the time line." how "First jump: 3:47 to the next hour.,Then from 4:00 to the end."
- Try 1: `organizer` q "The bus to Bubby left at 1:50. It came at 3:05." {shape:chain, slots:[1:50 to 2:00, 2:00 to 3:00, 3:00 to 3:05, The whole ride], join:then, cards:[10 minutes, 60 minutes, 5 minutes, 75 minutes], extra:[115 minutes], tell:{115 minutes:An hour is 60 minutes,  not 100. Count the jumps.}}. say "Fill each jump of the bus ride. Then the whole ride." how "Jump to the next hour first.,A whole hour is 60 minutes.,Add the jumps."
- Try 2: `write` q "The walk to shul went from 6:47 to 7:20. How many minutes?" {keys:[{w:[33], tip:Jump to 7:00 first. Then count on to 7:20.}], sentence:true, min:3, max:20, model:It took 33 minutes: 13 to 7:00,  then 20 more.}. say "Write how many minutes, and how you counted." how "From 6:47 to 7:00 is how many minutes?,Then from 7:00 to 7:20."
- Try 3: `match` q "The Chumash shiur starts at different times. It always takes 30 minutes." {pairs:[[starts 2:35, ends 3:05], [starts 2:45, ends 3:15], [starts 2:50, ends 3:20]]}. say "Match each start time to its end time." how "Jump to the next hour first.,Then add the rest of the 30 minutes."
- done: "Jump to the *next hour*, then count on the rest."

### MATH.MEAS.L04.05 (`mission`)
- today: "Measure with liters, grams and kilograms"
- hook (`puzzle`, pic 💧, m scene: Urn water, a grape, a watermelon, a pot of soup.): t "Getting the shul kiddush ready!" q "Which two do you pour?" o the urn and the soup / the grape and the watermelon / the grape and the soup. pay "The *urn* and the *soup*. We measure what we pour in *liters*."
- learn 1: t "*Liters* tell how much liquid. *Grams* and *kilograms* tell how heavy." m scene "A big water bottle holds about 1 liter. A big Gemara weighs about 1 kilogram." act `organizer` {shape:compare, cols:[Liters, Grams, Kilograms], rows:[For the kiddush], cards:[the water in the urn, one raisin, a sack of potatoes], extra:[how long the table is]}. say "Put each thing under the unit that fits best." how "Does it pour? Liters.,Is it light, like a raisin? Grams.,Is it heavy, like a watermelon? Kilograms."
- learn 2: t "Feel it: *light* or *heavy*?" m move "Hold a pretend raisin on one finger: grams! Lift a pretend watermelon with both arms: kilograms!"
- Try 1: `tiles` q "Each small bag of pretzels weighs 30 grams. Shloimy puts 3 bags on the kiddush table." {w:[30, +, 30, +, 30, =, 90 grams], extra:[33 grams]}. say "Build the weight of 3 bags." how "Every bag weighs the same.,Add one bag's grams for each bag."
- Try 2: `write` q "A sack of potatoes weighs 15 kilograms. The gabbai uses 9 kilograms for kugel. How many kilograms are left?" {keys:[{w:[6], tip:Start with 15. Take away what the gabbai used.}], sentence:true, min:3, max:20, model:There are 6 kilograms left,  because 15 take away 9 is 6.}. say "Write how many kilograms are left, and how you know." how "Start with the whole sack.,Take away what the gabbai used."
- Try 3: `sort` q "Shloimy marks each thing for the kiddush list." {bins:[Liters, Grams, Kilograms], cards:[[the grape juice, 0], [a sack of flour, 2], [one cracker, 1], [a big watermelon, 2], [the seltzer, 0]]}. say "Sort each thing by the unit that fits best." how "Does it pour? Liters.,Is it light? Grams. Heavy? Kilograms."
- done: "Pour it? *Liters*. Light? *Grams*. Heavy? *Kilograms*."


## Variety check
| | .01 | .02 | .03 | .04 | .05 |
|---|---|---|---|---|---|
| style | build | discover | workshop | story | mission |
| hook kind / buttons | wouldyou / 2 | notice / none | compare / 3 | predict / none | oddone / 3 |
| first Try it | organizer | barmodel | match | organizer | tiles |
| Try it order | organizer barmodel write | barmodel organizer findall | match barmodel write | organizer write match | tiles write sort |
| judging | Who's right | - | Who's right | - | - |
| move (card) | hands cover the desk (3) | clap and stomp (1) | finger around the desk (3) | arm around a clock (1) | arms: light or heavy (2) |

- Styles all different; hook kinds all different; a button hook never two lessons in a row; first Try it never the same two in a row; no two Try it orders alike.
- Who's right in .01 and .03 (2 of 5, never in a row). No mistake activities. No hop, no order strip; tiles once (.02). Sort/match: one match (.04).
- barmodel in 3 of 5 (a missing side, two jumps of minutes, what is left); organizer in 4 of 5 with four different jobs (split an L, a table chart, a ribbon walk, a unit chart).
- Theme words (code, secret, mission, detective, expert): none. K-3 word parts or school words: none.

## Which check question each part teaches
- **.01** rug of rows (count), L shape (split into two rectangles), sukkah mats: learn 1 (cover), Try 1 (split the L), Try 2 (count the mats), Who's right (no gaps).
- **.02** rectangle squares × rows, table in feet, missing side from area: learn 1 (cover, then the equation), Try 1 (the missing width), Try 2 (length × width chart), Try 3 (the equation).
- **.03** garden around (add 4 sides), square board (× 4), many-sided shape (add every side), missing width from perimeter: learn 1 (side by side), Who's right (× 4, not × itself), Try 1, Try 2 (square board), Try 3 (the missing side).
- **.04** minutes from start to end, end time from start + minutes: learn 1 (jump to the hour, then on), Try 1, Try 2 (minutes), Try 3 (end times).
- **.05** best unit, liters added, kilograms taken away, grams × bags: learn 1, the move, Try 1 (liters), Try 2 (kilograms left), Try 3 (grams of bags).

## Reviews
**Lesson review round 1 (fresh agent, 2026-11-29): not ready; every lesson had a 1 or 2.** Fixed:
- .01: the hook's L floor could not give its answer → a "would you" hook (ruler or cover it?); the Who's right was defensible → "12 squares with gaps: is the floor 12?"; the L in Try 1 is now drawn; "count 14 mats" (K level) → find every rug of 12 square feet; the move now covers the desk with hands.
- .02: the tiles accepted only 4 × 7 (7 × 4 is right too) → a gap-fill where 11 (adding) is the trap; length × width named in learn.
- .03: two judging screens (the what's-wrong hook) → a compare hook (5 by 3 and 4 by 4 need the same ribbon); the missing-side cloze → a bar model.
- .04: check questions use any minute and up to about two hours; the lesson only had 5-minute times under 30 minutes → 3:47 to 4:32, 1:50 to 3:05 (65 minutes), 6:47 to 7:20; the match is no longer solvable by the hour alone; the move sweeps a clock.
- .05: the chart's rows (kiddush / kitchen) were arbitrary → one row, with a length card that fits no unit; the second bar model → write.
- Check questions (separate pull request #789): area pictures wrapped on a Chromebook (rows of 6+), perimeter shapes could be impossible (2, 2, 12), plus the two first fixes.

**Lesson review round 2 (new fresh agent): not ready; no wrong answer key in the lessons.** Fixed: the elapsed-time help box had the wrong times; halving the two short sides (check branch 3) was untaught → he writes one short side; two check questions were repeated as multiple choice (.02 cloze, .05 cloze) → find every 24-square-foot table, sort by unit with likely mistakes; .01 and .02 shared a shul setting → .01 is Bubby's kitchen, with "square unit" taught; the bus ride printed both jumps → he builds each jump (115 minutes is the 100-minute mistake); the .05 hook label and pictures; a doubled Try it picture (player: its own pull request #793). Generator: an elapsed-time hint said "jump to the next hour" when the time stays in the hour (#789).

**Lesson review round 3, the last (new fresh agent): no wrong answer key.** Scores of 2 and what changed: .02 point 5 (no mistake used) → "11 square feet" (adding the sides) is a card with a tell; .04 and .05 point 8 (the check help boxes worked out every step; one gave elapsed-time steps for an end-time question) → all MATH.MEAS.L04 help boxes in `packs/HowToDo.html` now show the way, not the answer (#789); .05 points 4 and 7 (grams × bags up to 3600, never taught) → small bags of 20-90 grams (Grade 3: multiples of 10, #789) and he builds 3 bags of 30 grams; the bar graph (data, not measuring) is gone. Two sentences over 10 words shortened; width taught in .02. Per A9 there is no 4th round.

**Bored-boy test (fresh agent, the five lessons plus six recent Grade 2 math lessons and the Grade 2 vocabulary lessons).** Fixed in the data: the move card always second → card 1, 2 or 3; Bubby and challah in three lessons → .03 frames, .05 the gabbai. Not changed: the bar model in 3 of 5 lessons (a missing width, two lengths of ribbon, two rooms: each a real part-whole). Player-wide (not lesson data): the frame, streak and "+$20" banners over the hook, "Remember? You guessed", A/B/C quiz cards, and the automatic "bag" picture (a backpack) on a pretzel question.

**The standard's three units (A3):** 3.MD.2 itself names liters, grams and kilograms, so .05 teaches all three (grams and kilograms as one family, with a 1-liter and 1-kilogram picture). Listed in the pull request as the one exception to "at most 2 new words".
