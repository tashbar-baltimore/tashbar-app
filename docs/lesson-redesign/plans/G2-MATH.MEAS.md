# G2-MATH.MEAS: Grade 2 measurement (MATH.MEAS.L03.01-.04), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... a lot more colorful visuals ... boys learning and producing: building, explaining, solving. No repetition, no routine. Every screen should look different."
**The one-line check for this unit:** a Grade 2 boy MEASURES from 0 in inches and centimeters, FINDS how much longer by lining up and subtracting, SETS a clock to 5 minutes, and MAKES an amount with coins and makes change; every lesson looks and feels different.

**Boy's order** (src/SkillFlowData.js): .01 → .02 → .03 → .04, the same as the id order, so every "different from the lesson before" rule is checked once.
**Batches:** batch 1 = .01, .02 (this pull request; today's kit). Batch 2 = .03, .04: **WAITING-KIT** for `clock` (KIT-WISHLIST line 10, kit-1, in review on `claude/work-kit-1-2`) and `coins` (line 11, kit-4, in review on `claude/work-kit-coins-1`). Their Round 1 versions keep playing until then. Batch 2 is planned below and gets its full text when the two kinds are DONE (their data shapes may still change in review).

**New picture model (this pull request): `m:{type:'ruler'}`** in `src/OneBite.html` `model()`, drawn in code: a yellow ruler in inches (to 12) or centimeters (to 60), with up to 3 colored strips lying on it (`objs:[[from, to, name]]`, dashed lines from each end down to the ruler) and an optional red arrow (`arrow:n`), the same look as the check question's tape picture. It is a picture, not an activity; it adds no kit kind.

**Kit gap: `ruler` (new KIT-WISHLIST line 15, this pull request).** What a person who measures does is slide the thing to 0 and read its end. No kind lets him do that yet, so .01 has one planned screen marked **WAITING-KIT**: "Slide Yaakov's crayon to 0, then type its length" (a crayon from 2 to 7 inches). Until then the ruler is taught with the ruler picture (I do), the number-line hop over a ruler (we do: an eraser that does not start at 0), and the chart, line plot and lengths he builds (you do). Not faked with a sort or a match.

## The plan

| | **L03.01 Inches and centimeters** | **L03.02 How much longer?** | **L03.03 Time to 5 minutes** (WAITING-KIT clock) | **L03.04 Count money, make change** (WAITING-KIT coins) |
|---|---|---|---|---|
| **Skill** | Measure a length with a ruler from 0, in inches and centimeters; know an inch is longer than a centimeter; pick a length that makes sense (cm, inches, miles) | Compare two lengths: line up at 0, find the extra part; find what is left after a piece is cut off; subtract 2-digit lengths | Read and set a clock to the nearest 5 minutes; hour from the short hand; a.m. and p.m. | Count coins (biggest first) to a total in cents; make change from $1 by counting up |
| **What an expert does** | Lines the end up with 0, reads the number at the other end, says the unit; counts spaces, not lines; knows a smaller unit gives a bigger number | Lines both things up at 0, sees the extra piece, counts up from the short one (or subtracts); for "cut off" takes away and checks what is left | Reads the short hand first (the hour it just passed), then counts the long hand by 5s; knows morning is a.m. | Sorts coins biggest first, counts on (25, 35, 40, 41); for change counts up from the price to 100 |
| **Method** | CRA: picture of a real ruler (I do), the hop over a ruler and cm cubes (we do), chart, line plot and lengths he builds (you do). Retrieval: Grade 1 measuring with equal units (MEAS.L02.01) and tens and ones (a rod is 10 cm) | CRA: two strips on a ruler, then the bar model, then the count-up line, then numbers. I do (count-up picture), we do (bar model, blocks with How showing), you do (cut-off chart, pairs, the case answer he writes) | I do on the clock, we do with the digital time showing, you do with it hidden; a.m./p.m. on a day timeline | Concrete coins, then the count-on line, then the bar model for change |
| **Style** | `workshop` (he makes a measurement chart, a line plot and a length list) | `story` (Eli's sukkah chains run through every screen; the missing piece is found at the end) | `levels` (three rising levels: o'clock and half past, then 5 minutes, then a.m./p.m. through one school day) | `mission` (buying for mishloach manos at the makolet) |
| **Setting** | Yaakov's new pencil case for the new zman; Rabbi Dayan's class pencils | Paper chains for the sukkah | A school day | Purim shopping at the makolet |
| **Hook kind and look** | `puzzle`, 3 buttons. **Ruler picture**: Yaakov's pencil lying from 1 to 7. "How long is his pencil?" 7 / 6 / 8 inches. Pay: 6 inches: count the spaces, or slide it to 0 | `mystery`, **no buttons**. **Ruler picture**: Eli's chain before (45 cm) and now (28 cm). "How long is the missing piece?" Pay on Done: 17 cm | `riddle`, 3 buttons (planned): a clock face, long hand on 3: "3 minutes?" 3 / 15 / 30. Pay: 15, the long hand counts by 5s | `story`, **no buttons** (planned): a picture of the makolet shelf with prices; "Can Shmuel buy all three with his coins?" Pay on Done |
| **First Try it** | organizer (compare chart) | storymap (cut-off chart) | clock (planned) | coins (planned) |
| **Judging screen** | none | findall: tap every pair 12 cm apart (practice, one screen) | none planned | none planned |
| **Song or move (A8)** | move: 1 inch, the top of your thumb; 1 cm, your pinky nail | move: one arm long, one arm short, wiggle the extra part | move: your arm is the long hand: point to 1, 2, 3 and say 5, 10, 15 | chant (a real fact to memorize): "Penny 1, nickel 5, / dime is 10, / quarter 25!" (the only chant in the unit) |
| **New words (A3, Grade 2: at most 2)** | *inch*, *centimeter* (each taught with the ruler picture the first time). Mile and kilometer appear only in the How line as "long roads" | none new (*cut off*, *how much longer* are taught phrases, not new words) | *a.m.*, *p.m.* | *cents* (¢), *change* |
| **Retrieval** | Gr 1 MEAS.L02.01 (equal units, no gaps); Gr 2 place value (a rod is 10) | .01 (line up at 0; one cube is 1 cm) and OPS.L03.01 (subtract tens, then ones) | Gr 1 MEAS.L02.02 (o'clock and half past) and NUM skip counting by 5s | Gr 1 MEAS.L02.03 (coin values), .02 (count up to subtract) |

### L03.01 Inches and centimeters (`workshop`, built in batch 1)
- **Hook** (`puzzle`, ruler picture: pencil from 1 to 7 inches): "Yaakov's pencil ends at the *7*. It starts at the 1." **Q:** "How long is his pencil?" **Guesses:** 7 inches / 6 inches / 8 inches. **Pay:** "*6 inches*! Count the spaces. Or slide it to *0*."
- **Learn 1 (I do, picture):** "Line it up at *0*. Read the number at the *end*." Ruler picture: pencil from 0 to 6, red arrow on 6.
- **Learn 2 (we do, `hop` land, the one hop of the unit's first two lessons):** "Each *inch* is one space. Count spaces, not lines." No picture (a picture would show the end). Line 0-8. Act: "Dovi's eraser starts at the 2. It is 3 inches long." Say: "Where does the eraser *end*? Tap that number." How: "Hop one space for each inch: 3 spaces from the 2." (lands on 5)
- **Learn 3 (we do, `blocks` 13):** "A *centimeter* is tiny. One small cube is 1 cm." Ruler picture in cm (labels 0, 5, 10, 15, 20): a crayon from 0 to 13. Act: "How long is the crayon? Build it with cm rods and cubes." Say: "Read the ruler. Build the crayon with *cm* blocks." How: "A rod is 10 cm. A cube is 1 cm. Count the small marks after 10." He reads the ruler himself (13 is not printed), then builds the length from cm units.
- **Learn 4 (move):** "Show *1 inch* and *1 centimeter* with your fingers." Move: "1 inch: the top of your thumb. 1 centimeter: your pinky nail!"
- **Try 1 (`organizer` compare, real making):** "Yaakov measured one pencil with two rulers." Columns Inches / Centimeters; rows "One unit is" / "The pencil is"; cards bigger, smaller, 6, 15. Say: "Same pencil, two rulers. Fill in the chart." How: "Big inches: fewer fit. Tiny cm: more fit." (The 6 and 15 come from reasoning: the bigger unit gives the smaller number. That is the point of the screen.)
- **Try 2 (`graph` line plot, real making, NEW kit kind):** "Rabbi Dayan's class measured 9 pencils." Title "Pencils in Rabbi Dayan's class (inches)"; marks 4, 5, 6, 7; the list 6, 5, 7, 6, 4, 6, 5, 7, 6 (1, 2, 4, 2). Say: "Show the pencils: one X for each one." How: "Find its inches on the line. Put one X above that number."
- **Try 3 (`storymap`, real making):** "Give each thing a length that makes sense." Boxes: A paper clip / Yaakov's Chumash / The road to New York; cards 3 centimeters, 11 inches, 190 miles; extra 3 miles. Say: "Which length *makes sense*? Put each one on its thing." How: "Small things: centimeters or inches. Long roads: miles."
- **WAITING-KIT (`ruler`, added when the kind is DONE, as Try 1):** "Slide Yaakov's crayon to 0. How long is it?" (a crayon lying from 2 to 7 inches; he drags it to 0 and types 5).
- **Done:** "You measure from *0*, in *inches* and *centimeters*."
- Real making: blocks, organizer, graph, storymap (4). Capped: one hop. Judging: none. New kit kinds used: organizer, graph.

### L03.02 How much longer? (`story`, built in batch 1; was `case` until lesson review round 2: its Try screens were not clues)
- **Hook** (`mystery`, no buttons; ruler picture in cm: "before" 0-45, "now" 0-28): "Eli made a *45 cm* paper chain for the sukkah." **Q:** "Now it is only *28 cm*. How long is the missing piece?" **Pay (Done):** "The missing piece is *17 cm*. You found it by *subtracting*!"
- **Learn 1 (I do, picture, number line 34-54 by 2s, hops 36 → 40 → 50 → 54):** "Shua's chain is 36 cm. Nissim's is 54. *Count up*: 4 + 10 + 4 = 18."
- **Learn 2 (we do, `barmodel` compare, NEW kit kind):** "*How much longer*? Line both up at 0." Ruler picture: Moshe 0-52, Avi 0-30. Act story: "Moshe's chain is 52 cm. Avi's chain is 30 cm. How much longer is Moshe's chain?" (picks Compare from Put together / Compare; 52 − 30 = 22). Say: "Build the bars. Find the *extra* part." How: "Moshe's bar is longer. The extra piece is how much longer."
- **Learn 3 (we do, `blocks` 35):** "*Cut off* means take away. What is *left*?" Act: "Avi's chain is 50 cm. He cuts off 15 cm." Say: "Build the chain that is *left*." How: "Start at 50. Take away 1 ten, then 5 ones. Build what is left." (Blocks start on an empty mat until the K1 `start` lands, so the take-away is in his head and the blocks show what is left; blocks is kept because the cm cube is the unit he met in .01, and no cutting kind exists yet.)
- **Learn 4 (move):** "Show *how much longer* with your arms." Move: "One arm long, one arm short. Wiggle the extra part!"
- **Try 1 (`storymap`, real making), clue 1:** "Rebbe cuts each chain to fit the sukkah door." Boxes 61 cm, cut off 27 / 74 cm, cut off 30 / 52 cm, cut off 16; cards 34 cm, 44 cm, 36 cm; extra 88 cm (the add-instead mistake). Say: "*Cut off* each chain. How much is *left*?" How: "Take away the cut. 83 − 27: 83 − 20 = 63. Then 63 − 7 = 56." (a worked example that is not on the screen)
- **Try 2 (`findall`), clue 2:** "Which two chains are 12 cm apart?" 40 and 28, 35 and 23, 52 and 40, 61 and 50, 47 and 35, 30 and 12 (find the first, second, third and fifth). Say: "Tap every pair where one is *12 cm longer*." How: "Take the short one from the long one. 61 − 50 is only 11."
- **Try 3 (`write`, real making, NEW kit kind), the case solved:** "Eli's chain was 45 cm. Now it is 28 cm." Starter "The missing piece is"; keys 17, and the unit (cm); trap 73 (tip: "73 adds them. Take 28 away from 45."). Model: "The missing piece is 17 cm long." Say: "Solve the case! How long is the *missing piece*?" How: "Count up from 28 to 45. Or take 28 from 45."
- **Done:** "You find *how much longer*: line up at 0, then *subtract*."
- Real making: barmodel, blocks, storymap, write (4). Capped: no hop, order or tiles. Judging: findall only. New kit kinds used: barmodel, write.

### L03.03 Time to 5 minutes (`levels`, batch 2, WAITING-KIT clock), planned
- Hook `riddle` (clock, long hand on 3: 3 / 15 / 30 minutes). Learn: move (arm is the long hand), `clock` we do (set 4:15 for Mincha, digital time showing), picture: "just past 4" is still the 4 o'clock hour, `timeline` a.m. / p.m. of the day (Shacharis 7:35, recess 10:20, Mincha 1:45, supper 6:10). Try it: `clock` you do (7:35, time hidden) · `label` on a clock face (the hour hand, the minute hand, the 15-minute mark). Not storymap (it is in .01 and .02) and not write (it is in .02). The a.m./p.m. `timeline` stays in learn. Real making: clock, timeline, label. No hop (none in .02 either, so it is allowed but not needed).

### L03.04 Count money, make change (`mission`, batch 2, WAITING-KIT coins), planned
- Hook `story` no buttons (the makolet shelf). Learn: chant (coin values), `coins` we do (make 41¢), picture: count biggest first. Try it: `coins` fewest (65¢) · `hop` count up by 5s from the price to 100 (the one hop of batch 2; .03 has none) · `barmodel` join for change (whole 100, part 65, ask the other part). Real making: coins, barmodel.

## Variety check (A5, A6, gate rules; boy's order = id order)

**Inside each lesson (batch 1)**

| | style | judging | Try it kinds | sort + match | real making (A4) | capped (hop, order, tiles) | learn model | hands-on learn | song/move | theme words |
|---|---|---|---|---|---|---|---|---|---|---|
| .01 | workshop | 0 | organizer, graph, storymap | 0 | blocks, organizer, graph, storymap (4) | hop 1 | ruler pictures | 2 of 4 (hop, blocks) | move | none |
| .02 | case | 1 (findall) | storymap, findall, write | 0 | barmodel, blocks, storymap, write (4) | 0 | ruler, number line | 2 of 4 (barmodel, blocks) | move | "case" once (Try 3 say) |

- No activity kind twice anywhere inside a lesson. Every Try it makes something except the .02 findall.
- Across the unit: styles workshop / story / levels / mission (4 different, gate stylemix). Hooks puzzle / mystery / riddle / story (4 kinds), looks: ruler with one pencil / ruler with two chains / clock face / shop shelf. Guess buttons: yes / no / yes / no (never two in a row). First Try it: organizer / storymap / clock / coins. Hop: .01 only in batch 1 (.02 has none, so no two in a row); batch 2 puts its one hop in .04, not .03. Order strips: none in the unit. Chant: only .04. Who's right: none. Setting: pencil case / sukkah chains / school day / makolet, all different.
- Blocks appear in .01 and .02 learn as the cm cube (the same model on purpose: one cube is 1 cm); the jobs differ (build a length / build what is left).
- `write` is in .02 only; .03 will not use it (no two in a row).

**Pattern check against PATTERNS.md:** no frog hop in two lessons, no order strip, no tiles, no "Who's right?", no Mistake Detective, no guess hook in two lessons in a row. New kit kinds used: organizer, graph (.01), barmodel, write (.02).

## Read-aloud check (A3: a Grade 2 boy reading alone)
Words a Grade 2 boy may stumble on, and what each gets: *inch*, *centimeter* (taught with the ruler picture the first time, key words); *Chumash*, *sukkah* (everyday frum words); *organizer* and *line plot* do not appear on screen (the kit says "chart"; Try 2 says "Show the pencils"). No word-parts, no school words (identify, determine ...).

## Which check question each part teaches
**L03.01** (generator, three kinds):
- "The arrow points to how many inches?" (a tape from 0, arrow on 1-3): learn 1 (line up at 0, read the end, red arrow), learn 2 (count spaces), hook (not starting at 0), Try 2 (reading inch marks on the line).
- "Which unit is best for measuring a pencil / a paper clip?" (Centimeters / Kilometers / Miles): Try 3 (small things: centimeters; long roads: miles, so kilometers is out too), learn 3.
- "Which is longer? 1 inch / 1 centimeter": learn 3 (a cm is tiny), learn 4 (thumb vs pinky nail), Try 1 (one unit is bigger / smaller; 6 inches = 15 cm).
**L03.02** (two kinds, a from 30 to 90, b from 10 to a − 5, so about half need a ten broken):
- "One rope is a cm. Another is b cm. How many cm longer is the first?": learn 1 (bar model), learn 2 (count up across a ten), Try 2 (pairs 12 apart), Try 3 (45 − 28, a ten broken).
- "x's string is a inches. He cuts off b inches. How long is it now?": learn 3 (cut off = take away), Try 1 (61 − 27 and 52 − 16 need a ten broken; 88 is the add trap).
No check question is unfair. Note: the .01 "Which is longer?" item has two choices; that is fine.

## Fresh plan reviewer's verdict
Reviewer: fresh plan reviewer, 2026-11-29 (read only; checked against master prompt v4, DESIGN Round 2, PATTERNS, the PV sample, every GEN branch, the kit err/view code and the ruler drawing). Verdict: not ready until the required points were fixed.

| Point | Score |
|---|---|
| Skill-true activities | 3 |
| Real teaching method | 3 |
| He produces (not judges) | 4 |
| Visuals | 3 |
| Variety inside lessons | 4 |
| Variety across the unit | 3 |
| Check questions fully taught | 4 |
| Correctness of every number | 3 |
| Kid-friendly language, frum life | 4 |
| Gate will pass | 3 (not run by the reviewer) |

**Required, and what was done**
1. .01 learn 2 printed the answer (eraser 2-5 in the picture): the picture is gone; the hop line is the ruler (0-8).
2. .01 learn 3 was place value, not centimeters: now he reads a crayon (0-13) on a cm ruler labelled by 5s, then builds it with cm rods and cubes; no number printed.
3. .02 count-up line was labelled by 3s (30, 33, ...): now 34-54 by 2s, hops 36, 40, 50, 54 all on labels, tied to two chains, and it is the first card (I do before we do).
4. .02 learn 3 help printed 35: now "Start at 50. Take away 1 ten, then 5 ones." The plan says why blocks stays.
5. .02 Try 1 help solved slot 1: now a worked example not on the screen (83 − 27).
6. Read-aloud: kilometers dropped; "units" became "Big inches ... tiny cm"; "difference" became "Take 28 away from 45".
7. Routine: .03 Try 3 is fixed now as a `label` on a clock (not storymap, not write); blocks in .01 and .02 kept on purpose (the cm cube), stated above; the three move cards are three different body moves, and .04 has the chant.

**Optional, decided**
- .01 Try 3 (three lengths, one trap card): kept; he must judge the sense of a size. Passed to the lesson reviewer.
- .02 case with clues: Try 1 and Try 2 practise the two moves the case needs (take away, count up); the case is solved only in Try 3.
- write "17cm" with no space: checked in the lesson review.
- .04 check question "1 quarters, 0 dimes": fixed with batch 2.

## Lesson review (fresh strict reviewers, A9: at most 3 rounds)
**Round 1** (scores .01: 3 3 3 3 2 3 2 3 4 3 2, Fun 3; .02: 4 3 4 4 4 3 4 3 4 4 3, Fun 3). No wrong answer key. Fixed: inch ruler shows whole inches only (counting spaces is true on the picture); a new check branch "a crayon starts at a and ends at b" (the heart of the lesson was never checked); a Try it on things that do not start at 0 (findall 0 to 4, 2 to 6 ...); "17cm" with no space accepted in the write; plain words; Ari for the cut-off chain; the hook's weak third choice dropped.
**Round 2** (scores .01: 4 3 3 4 4 3 3 3 4 4 2, Fun 3; .02: 4 4 3 4 4 4 4 4 4 3 3, Fun 3). No wrong answer key. Fixed: Try it screens can now show a picture model (`m` on a play activity, src/OneBite.html vKit), so the chart screen shows the pencil on both rulers and he reads 6 and 15 himself; the chart row is "Size of one: big / tiny" (no row that could go either way); the check help boxes (packs/HowToDo.html, MATH.MEAS.L03.01) now say "count the inch spaces" and no longer rule out both wrong units; Kilometers dropped from the check choices and the lesson, *mile* taught in the storymap help; "Drive: Baltimore to New York"; the ruler pictures' read-aloud labels never say the answer; .02 is a `story` (not a case with no clues), the hook question is up top with both numbers, the ruler card comes before the count-up line, the write screen shows the before/now ruler, the worked example 83 − 25 uses no number on the screen, the check How line no longer repeats 45 − 28 = 17. Left as a note: the check help steps down to a one-digit subtraction for every lesson (platform-wide, not this unit).
**Round 3** (last round, A9; scores .01: 4 3 3 3 4 4 4 3 4 3 4, Fun 3; .02: 4 3 4 4 4 4 4 3 4 3 3, Fun 3). No wrong answer key, no score of 1 or 2. Fixed: learn 3 says "count the small spaces after 10" (one rule: spaces); the chart's pencil lies from 1 to 7 inches and from 2 to 17 cm, so he counts spaces instead of copying a label; "A long drive"; the hook highlights the start, not the trap; Eli runs through every .02 learn card; the cut-off card shows a ruler with the cut piece before he builds what is left; the cut-off chart has one slot in inches (the check uses inches); "a piece off each chain" (not "to fit the door"). Still scored 3 (no 4th round): the line plot copies listed lengths (the graph kind shows the list; a ruler kind would let him measure first), half the screens are "card left, tiles right", and .02 reuses .01's storymap and findall. Under master prompt 4.1 (HoS: "loosen it and lift that hold") these are listed in the pull request, which ships without hold.

## Bored-boy test (A6)
A fresh agent, as a 9-year-old who did these and the 5 newest Round 2 lessons (G2-MATH.OPS, NUM, GEO), listed what feels the same. Fixed: names (Moshe, Avi, Dovi, Yaakov were in several lessons: now Pinchas, Gedalya, Shimshon; Eli is .02's one hero); "Rabbi ___'s class" (now Shimshon's family); "You ___ *X* and *Y*" done lines (now "Zero first, then read the end" and "Line up at 0. Find the extra. Take away."); the move card was learn 4 in both lessons (now first in .02); "Tap every" (now "Find each pair" in .02). Not changed: storymap, blocks, findall and bar model are in most Grade 2 lessons (the kit has few making kinds for math; the ruler kind is on the wishlist); its ideas of a hop or tiles in .02 would break the capped list (a hop two lessons in a row). Platform note: the "FIRST TRY!" coin covers lesson text for a moment on several screens.

## Screen layout (HoS 2026-11-29, DESIGN 6b)
Retaken in the new layout: every `say` is one orange instruction that starts with an action word and is not a question (gate rule nowline); the Try it rulers sit in the READ panel; no help line gives the answer.

## Batch 2a: L03.04 Count money, make change (built 2026-11-29 in src/U_G2_MATH_MEAS.html, one file per unit; .03 still waits for the clock kind)
Built as planned with these changes: `coins` appears once (A5: no kind twice), so the count-on step is a `hop` by dimes after 2 quarters (the one hop of batch 2; .02 has none) and change is a `barmodel` (we do) after a count-up picture (I do).
- Hook `story`, no buttons: "Erev Purim! Shmuel buys grape juice at the makolet." / "It costs *65¢*. He pays with *$1*. What comes back?" Pay: "*35¢* comes back. That is his *change*!"
- Learn: 1 chant "Penny 1, nickel 5, / dime is 10, / quarter 25!" (the unit's only chant, a real fact); 2 `hop` land: 2 quarters and 3 dimes, start 50, +3 tens, lands 80; 3 picture: candy 70¢, count up 70 → 80 → 90 → 100 (line 50-100 by 5s); 4 `barmodel` join: pays 100 cents, pretzels 80 cents, change 20.
- Try it: 1 `coins` 41¢ (hamantaschen), 2 `findall` piles worth 50¢ (2 quarters; 5 dimes; 4 dimes, 2 nickels; 1 quarter, 5 nickels; not 1 quarter, 2 dimes = 45; not 3 dimes, 3 nickels = 45), 3 `storymap` change from $1: juice 75¢ → 25¢, cookie 40¢ → 60¢, candy 15¢ → 85¢, extra 115¢ (added).
- Real making: barmodel, coins, storymap. Judging: none. Names: Shmuel, Betzalel, Mordechai (none used elsewhere in the unit). New words: *change*, cents (¢).
- Check questions: "How many cents? q quarters, d dimes, n nickels, p pennies" (learn 1-2, Try 1-2); "A ___ costs pr¢. You pay with $1. How much change?" (hook, learn 3-4, Try 3).
**.04 review round 1** (fresh strict reviewer; scores 4 3 3 3 3 3 2 4 4 2 2, Fun 3; every answer right). Fixed: "$1 is 100¢" taught on the count-up card; the count-up starts at a price ending in 5 (65¢ → 70 → 100, 35¢ back), and the hook price is now 45¢; the check question asks only totals up to 100¢ and names only the coins in the pile ("1 quarter", never "0 dimes"); the frog hop is gone (counting on is done with real coins, learn 2: make 80¢); the findall/storymap pair no longer mirrors .01/.02 (Try 1 is a `write`: 6 pennies vs a quarter and a dime, the "more coins is more money" mistake); "store" for makolet.
**.04 review round 2** (scores 4 3 3 3 3 3 3 2 4 2 2, Fun 3; every answer right). Fixed: the write asks "How much does he have?" and its traps are "Yosef has more" and "35 more" (not the bare name), with 35 accepted as thirty five / 35c; the findall became a full-screen `coins` screen (65¢, fewest coins, coin names only: he knows them by look); learn 2 is 70¢ (2 quarters, 2 dimes: biggest first really is quarters then dimes); "count up 5, then 30"; the hook asks "How much money comes back?"; "Purim" twice only; Try 3 names its three things; the check help (packs/HowToDo.html coinsFrom) now reads "1 quarter" and coins not named, so the worked steps show again; the change check says "count up ... or subtract" and "notebook" for "pack of nails".
**.04 review round 3** (last; scores 4 3 3 3 3 3 3 1 4 3 3, Fun 3). The 1 was the write refusing right sentences (the kit's sentence check does not count "has" as a joining word) and a trap that also caught the true "Yosef has more coins". Fixed: `sentence:false`, traps "Yosef has more money / cents / the most"; checked with the kit's own check on 15 answers (10 fair ones accepted, 5 wrong ones refused). Also fixed: the change help no longer shows the answer at 40¢ ("Jump by tens to 100, and count your jumps"); Try 2 is 68¢ (needs pennies); "5, then 10, 10, 10"; "He pays with $1 each time". Left as 3s (listed in the pull request): coins is used twice (learn we-do and Try 2), the same model on purpose; most screens are card-left/tiles-right.

## Batch 2b: L03.03 Time to 5 minutes (built 2026-11-30 in src/U_G2_MATH_MEAS.html, after the clock kind went live)
Set rules with its neighbours (.02 story/mystery/no buttons, .04 mission/story/no buttons/chant): style `levels`; hook `riddle` with buttons (drawn clock, long hand on 3: 3 / 15 / 30 minutes); a move, not a chant (.04 has the chant); first Try it `clock` (not storymap or write); no storymap, findall or write.
- Learn: 1 move "Point your arm at the 1, 2, 3. Say 5, 10, 15!"; 2 Level 1 `clock` we do 10:30 (half past, Gr 1 retrieval); 3 Level 2 `hop` by 5s, long hand on the 4 → 20 (still clock 9:20 beside it; the unit's only other hop is in .01); 4 *a.m.* / *p.m.* (new words) with Shacharis 7:35 a.m. and supper 6:10 p.m.
- Try it: 1 `clock` you do 7:35 (Shacharis); 2 `timeline` Level 3, Chaim's day: Morning a.m. / Afternoon p.m. / Evening p.m. (Shacharis 7:35, Breakfast 8:05, Mincha 1:45, Supper 6:10); 3 `organizer` compare for Ezra's clock (still clock 2:45): short hand tells the hour, 2; long hand tells the minutes, 45 (extra 9: the "read the number" mistake).
- Real making: clock (twice: we do and you do, the model is the skill), timeline, organizer. Names: Naftali, Ezra, Chaim. Check questions: long hand on n → minutes (learn 3, Try 3); hands → time (Try 1, Try 3, hook); a.m./p.m. (learn 4, Try 2).
**.03 review round 1** (scores 4 3 3 3 3 4 3 2 4 3 3, Fun 3; every answer right). Fixed: Ezra's clock text now matches the drawn 2:45 ("between 2 and 3"), with 3 as an extra card and a help line for the next-hour mistake; the chart rows are "It tells" / "So the time has" (the 9 card fits no box); the timeline is 2 cards, a.m. (before 12 noon) and p.m. (after 12 noon), with slips that name the card; learn 4 is "Davening at 8:00 a.m. Maariv at 8:00 p.m." (same clock, different half of the day; no Try answers given); "Level 1: half past"; "Break" for recess; the check question keeps the read-the-number mistake ("2:09" style) among its choices.
**.03 review round 2** (scores 4 3 4 3 3 3 3 3 4 3 3, Fun 3; every answer right, nothing blocking). Also fixed: the check help now handles "between 2 and 3" (the hour has not reached 3 yet; tap that time) and says "count by 5s", not "times 5"; the timeline events carry their own times with no name clue (Leave for cheder 7:50, Chumash 9:15, Bus home 3:25, Supper 6:10); "Number in the time"; sun and moon for 8:00 a.m. / 8:00 p.m.; "halfway between 10 and 11"; Yisroel for Try 3. Left as 3s: clock used twice (we do, you do); the hop for counting by 5s; no drawn clock on the check questions (the check page has no clock picture yet).
