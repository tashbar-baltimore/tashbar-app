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
| **Setting** | carpet squares for the shul's coat room | the beis medrash tables and rug | a ribbon around the class sign; Zeidy's challah board | Erev Shabbos: the challah in the oven | getting the shul kiddush ready |
| **Hook** | `wouldyou`, 2 buttons (a ruler, or cover it with squares) | `notice`, no buttons, the rug of 5 rows of 6 drawn | `compare`, 3 buttons (5 by 3 or 4 by 4: the same ribbon) | `predict`, no buttons (3:47 plus 45 minutes) | `oddone`, 3 buttons (which two do you pour?) |
| **Learn** | area: cover the floor · move: cover your desk with hands · Who's right: gaps are floor too | area: cover, then pick the equation (length × width) · move: clap a row, stomp each new row | organizer chain: the ribbon side by side (rect picture, edge lit) · move: trace around the desk · Who's right: 6 × 6 or 6 × 4 | timeline: 3:47 to 4:00 to 4:32 (60 minutes picture) · move: sweep an arm around a pretend clock | organizer compare: liters / grams / kilograms, one row, a length card that fits none (1 liter picture) · move: a pretend raisin, a pretend watermelon |
| **Try it** | organizer chain: split the L (drawn) · findall: rugs of 12 square feet · write: the area of 3 rows of 4 | barmodel times: the missing width · organizer compare: two tables · cloze: 4 rows of 7 (11 = adding is a trap) | findall: frames with 12 feet of ribbon · write: ribbon around a square board · barmodel join: the two short sides | barmodel join: 1:50 to 3:05 (10 + 65) · write: 6:47 to 7:20 · match: start times in one hour to end times | graph: liters poured · write: kilograms of potatoes left · cloze: 3 bags of 300 grams |
| **Real making (gate list)** | organizer, write (+ area) | organizer, barmodel (+ area) | organizer, write, barmodel | timeline, barmodel, write | organizer, graph, write |
| **Judging** | Who's right (gaps: the heart of "no gaps, no overlaps") | none | Who's right (area vs perimeter: the heart of the skill) | none | none |
| **Retrieval** | Gr 2 arrays (rows of equal groups) in the count | .01 (cover, no gaps) in learn 1 | .02 (6 × 6 is area) in the Who's right | Gr 2 time to 5 minutes (count by 5s) | Gr 2 adding and taking away (barmodel) |
| **New words (Gr 3: at most 2)** | *area*, *square unit* | none new | *perimeter* | none | *liter*, *gram* / *kilogram* (one family) |

## Every text, written out (generated from the lesson data)

### MATH.MEAS.L04.01 (`build`)
- today: "Area: count the squares that cover a shape"
- hook (`wouldyou`, pic 🧥): t "The shul's coat room needs new *carpet squares*." q "How would you find how much carpet it needs?" o measure one side with a ruler / cover the floor with squares. pay "*Cover* it with squares! The number of squares is its *area*."
- learn 1: t "*Area* is how many squares *cover* a shape." act `area` {w:4, h:3, unit:square feet, ask:none}. say "Cover the coat room floor with carpet squares." how "Tap each empty square inside the line.,No gaps. No squares on top of squares."
- learn 2: t "Cover your desk with *hands*: each hand is a unit." m move "Lay both hands flat on your desk. Move them along, no gaps. How many hands cover it?"
- learn 3: Who's right: q "Moshe laid 12 squares on a floor but left gaps. Is the floor 12 square feet?" Yisrael: Yes, he used 12 · Daniel: No, it is more (right: Daniel). why "The gaps are floor too. *Area* covers it all."
- Try 1: `organizer` q "The hall floor is an L: 2 rows of 4 squares, then 1 row of 3 squares." {shape:chain, m:{type:area, shape:[xxxx, xxxx, xxx.], unit:square feet}, slots:[Top part, Plus the bottom part, The whole floor], join:then, cards:[8 square feet, 3 square feet, 11 square feet], extra:[7 square feet], tell:{7 square feet:Count every square: the top has 2 rows of 4.}}. say "Split the L into two rectangles. Put each area in its box." how "Find the top rectangle first. Count its squares.,Then the bottom rectangle.,Add the two parts."
- Try 2: `findall` q "Rabbi Levi wants a rug that covers exactly 12 square feet." {grid:[3 rows of 4, 2 rows of 6, 4 rows of 4, 6 rows of 2, 5 rows of 2, 7 rows of 5], find:[3 rows of 4, 2 rows of 6, 6 rows of 2], findSay:rug that covers 12 square feet}. say "Tap every rug that covers exactly 12 squares." how "Count the squares in each rug: add one row again and again.,Is it 12?"
- Try 3: `write` q "Avi's new rug has 3 rows. Each row has 4 squares. What is its area?" {keys:[{w:[12], tip:Count all the squares: 3 rows of 4.}], sentence:true, min:3, max:20, model:It is 12 square feet,  because 3 rows of 4 squares make 12.}. say "Write the area, and how you found it." how "Picture 3 rows of 4 squares.,Count them all, row by row."
- done: "*Area*: count the squares that cover it, no gaps."

### MATH.MEAS.L04.02 (`discover`)
- today: "Area by multiplying: rows times squares in a row"
- hook (`notice`, pic 🟫, m area: {type:area,w:6,h:5,unit:square feet}): t "The beis medrash rug has 5 rows. Each row has 6 squares." q "Look at the rows. How could you find the area fast?" (no buttons). pay "Multiply! *5 rows × 6* in a row = *30* square feet."
- learn 1: t "Rows × squares in a row = *area*. That is *length × width*." act `area` {w:5, h:3, unit:square feet, ask:multiply}. say "Cover the table top. Then tap the equation that matches." how "Cover every square.,How many rows? How many in each row?,Rows times squares in a row."
- learn 2: t "Clap a *row*. Stomp for each new row!" m move "Clap 4 times for one row. Stomp! Clap 4 again. Two rows of 4: that is 8!"
- Try 1: `barmodel` {story:A table in the beis medrash covers 24 square feet. It is 6 feet long. How wide is it?, shape:times, vals:{big:24, small:6}, ask:times, unit:feet}. say "Build the bar model. Then find the width." how "24 is the whole area.,Each row is 6 feet long.,How many rows of 6 make 24?"
- Try 2: `organizer` q "Two new tables. The long one is 8 ft by 3 ft. The small one is 4 ft by 2 ft." {shape:compare, cols:[Long table, Small table], rows:[Length, Width, Area], cards:[8 ft, 4 ft, 3 ft, 2 ft, 24 square feet, 8 square feet]}. say "Fill the chart: length, width and area of each table." how "Read each table's length and width.,Multiply them to get the area."
- Try 3: `cloze` q "The new shul rug has 4 rows. Each row has 7 squares." t "Its area is ___ square feet." {o:[28, 11, 24], a:28}. say "Find the area of the rug. Tap it." how "Rows times squares in a row.,Adding 4 and 7 counts only two sides."
- done: "Area = *rows × squares in a row*. No need to count each one."

### MATH.MEAS.L04.03 (`workshop`)
- today: "Perimeter: add every side, all the way around"
- hook (`compare`, pic 🧵): t "Two class signs get ribbon all around. One is 5 by 3 feet. One is 4 by 4." q "Which sign needs more ribbon?" o the 5 by 3 sign / the 4 by 4 sign / they need the same. pay "The *same*: 16 feet each! Around means *add* every side."
- learn 1: t "*Perimeter* is the distance all the way *around*." m rect "{type:rect,w:5,h:3,unit:ft,edge:true}" act `organizer` {shape:chain, slots:[Top side, Plus the right side, Plus the bottom, All the way around], join:then, cards:[5 feet, 8 feet, 13 feet, 16 feet], extra:[15 feet], tell:{15 feet:15 is 5 × 3: the inside. Add the sides one by one.}}. say "Add the ribbon side by side. Put each total in its box." how "Start at the top: 5 feet.,Add the right side: 3 more.,Keep going all the way around."
- learn 2: t "Trace *around* your desk with one finger." m move "Put one finger on a corner of your desk. Slide it along every side, back to the start!"
- learn 3: Who's right: q "A square board has sides of 6 inches. Perimeter?" Shlomo: 36 inches · Rafael: 24 inches (right: Rafael). why "6 × 6 is the *area*. Around is *6 × 4*."
- Try 1: `findall` q "Rabbi Peretz needs a frame with 12 feet of ribbon around it." {grid:[3 ft by 3 ft, 4 ft by 2 ft, 2 ft by 2 ft, 5 ft by 1 ft, 6 ft by 1 ft, 4 ft by 3 ft], find:[3 ft by 3 ft, 4 ft by 2 ft, 5 ft by 1 ft], findSay:frame with a perimeter of 12 feet}. say "Tap every frame that needs exactly 12 feet of ribbon." how "Add all 4 sides of each frame.,Two lengths and two widths."
- Try 2: `write` q "Zeidy's square challah board has sides of 9 inches. How much ribbon goes around it?" {keys:[{w:[36], tip:Add all 4 sides. What do you get?}], sentence:true, min:3, max:20, model:It needs 36 inches,  because 4 sides of 9 inches make 36.}. say "Write how much ribbon, and how you know." how "A square has 4 equal sides.,Add them, or multiply one side by 4."
- Try 3: `barmodel` {story:A sign needs 18 feet of ribbon all around. The two long sides use 12 feet. How many feet for the two short sides?, shape:join, vals:{whole:18, part:12}, ask:part2, unit:feet}. say "Build the bar model. Find the ribbon for the short sides." how "18 is all the ribbon.,One part is the two long sides."
- done: "*Perimeter*: add every side, all the way around."

### MATH.MEAS.L04.04 (`story`)
- today: "How long did it take? Count to the hour, then on"
- hook (`predict`, pic 🍞): t "Erev Shabbos! The challah goes in at 3:47. It bakes 45 minutes." q "What time will Ima take it out?" (no buttons). pay "*4:32*! 13 minutes to 4:00, then *32 more*."
- learn 1: t "Jump to the *next hour* first. *60 minutes* make 1 hour." m scene "From 3:00 to 4:00 is 60 minutes." act `timeline` {start:Challah goes in: 3:47, end:Challah comes out: 4:32, cards:[3:47 to 4:00, 4:00 to 4:32], events:[[13 minutes go by, 0, From 3:47,  how many minutes to 4:00?], [32 more minutes go by, 1, From 4:00 to 4:32.]]}. say "Put each jump of minutes on its part of the time line." how "First jump: 3:47 to the next hour.,Then from 4:00 to the end."
- learn 2: t "Sweep around a pretend clock: one *hour*!" m move "Point up to 12 on a pretend clock. Sweep your arm all the way around: 60 minutes!"
- Try 1: `barmodel` {story:The bus to Bubby left at 1:50 and came at 3:05. It was 10 minutes to 2:00,  and 65 minutes more. How long was the ride?, shape:join, vals:{part:10, part2:65}, ask:whole, unit:minutes}. say "Build the bar: two jumps of minutes. Find the total." how "One part is the jump to 2:00.,The other part is after 2:00."
- Try 2: `write` q "The walk to shul started at 6:47 and ended at 7:20. How many minutes did it take?" {keys:[{w:[33], tip:Jump to 7:00 first. Then count on to 7:20.}], sentence:true, min:3, max:20, model:It took 33 minutes: 13 to 7:00,  then 20 more.}. say "Write how many minutes, and how you counted." how "From 6:45 to 7:00 is how many?,Then from 7:00 to 7:10."
- Try 3: `match` q "The Chumash shiur starts at different times. It always takes 30 minutes." {pairs:[[starts 2:35, ends 3:05], [starts 2:45, ends 3:15], [starts 2:50, ends 3:20]]}. say "Match each start time to its end time." how "Jump to the next hour first.,Then add the rest of the 30 minutes."
- done: "Jump to the *next hour*, then count on the rest."

### MATH.MEAS.L04.05 (`mission`)
- today: "Measure with liters, grams and kilograms"
- hook (`oddone`, pic 🫗, m scene: An urn of water, a grape, a watermelon, a pot of soup.): t "Getting the shul kiddush ready!" q "Which two do you pour?" o the urn and the soup / the grape and the watermelon / the grape and the soup. pay "The *urn* and the *soup*. We measure what we pour in *liters*."
- learn 1: t "*Liters* tell how much liquid. *Grams* and *kilograms* tell how heavy." m scene "A big water bottle holds about 1 liter. A big Gemara weighs about 1 kilogram." act `organizer` {shape:compare, cols:[Liters, Grams, Kilograms], rows:[For the kiddush], cards:[the water in the urn, one raisin, a sack of potatoes], extra:[how long the table is]}. say "Put each thing under the unit that fits best." how "Does it pour? Liters.,Is it light, like a raisin? Grams.,Is it heavy, like a watermelon? Kilograms."
- learn 2: t "Feel it: *light* or *heavy*?" m move "Hold a pretend raisin on one finger: grams! Lift a pretend watermelon with both arms: kilograms!"
- Try 1: `graph` q "Liters poured for the kiddush: urn 12, soup pot 6, juice pitcher 2." {kind:bar, cats:[Urn, Soup pot, Pitcher], data:[12, 6, 2], scale:2, source:none, label:liters}. say "Build the bar graph of liters poured." how "Find each container on the bottom.,Raise its bar to its number of liters."
- Try 2: `write` q "A sack of potatoes weighs 15 kilograms. Bubby uses 9 kilograms for kugel. How many kilograms are left?" {keys:[{w:[6], tip:Start with 15. Take away what Bubby used.}], sentence:true, min:3, max:20, model:There are 6 kilograms left,  because 15 take away 9 is 6.}. say "Write how many kilograms are left, and how you know." how "Start with the whole sack.,Take away what Bubby used."
- Try 3: `cloze` q "Each bag of pretzels for the kiddush weighs 300 grams." t "Three bags weigh ___ grams." {o:[900, 303, 600], a:900}. say "Find the weight of three bags. Tap it." how "Add 300 three times.,Or think 3 groups of 300."
- done: "Pour it? *Liters*. Light? *Grams*. Heavy? *Kilograms*."


## Variety check
| | .01 | .02 | .03 | .04 | .05 |
|---|---|---|---|---|---|
| style | build | discover | workshop | story | mission |
| hook kind / buttons | wouldyou / 2 | notice / none | compare / 3 | predict / none | oddone / 3 |
| first Try it | organizer | barmodel | findall | barmodel | graph |
| Try it order | organizer findall write | barmodel organizer cloze | findall write barmodel | barmodel write match | graph write cloze |
| judging | Who's right | - | Who's right | - | - |
| move | hands cover the desk | clap and stomp | finger around the desk | arm around a clock | arms: light or heavy |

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
