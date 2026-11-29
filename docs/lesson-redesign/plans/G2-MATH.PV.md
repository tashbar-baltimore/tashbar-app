# G2-MATH.PV: Grade 2 place value (MATH.PV.L03.01-.04), Round 2 unit plan (SAMPLE)

**What the HoS asked for, in his words:** "Lessons made in ways that are easy and fun for kids, based on real methods that actually teach ... a lot more colorful visuals ... no repetition, no routine, not so much judging. Boys learning and producing: building, explaining, solving. Every screen should look different."
**The one-line check for this unit:** a Grade 2 boy BUILDS 3-digit numbers (blocks, chart, number line), STRETCHES and SQUEEZES them, COMPARES them place by place, and JUMPS 10 or 100 in his head; every lesson feels different.

## Read this first (builders copying the sample)
- **The boy's order is not the id order.** The skill map (`src/SkillFlowData.js`, pack `packs/G2Math.html`) teaches **L03.02 → L03.03 → L03.01 → L03.04**. The gate checks the unit in **id order** (.01, .02, .03, .04). So the plan is written in the boy's order, and every "different from the lesson before" rule is checked **both ways**. The only pair that is next to each other in neither order is .02 and .04, so that is the only place two judging screens may go.
- **Check questions** come from `GEN[id].gen()` in `src/QuestPage.html` (3 random items per Show me; typed numbers, compare is a 3-sign tap). Read every branch of the generator, not one sample.
- **Kit gap (decision K1 below):** today's `blocks` builds only 1-99 (tens and ones) and the `blocks` picture has no hundreds. Place value to 1,000 needs hundreds flats. This plan uses `blocks` to 999 and names the fallback for each screen.

## The plan (in the boy's order)

| | **L03.02** (1st) | **L03.03** (2nd) | **L03.01** (3rd) | **L03.04** (4th) |
|---|---|---|---|---|
| **Skill** | Read and build any number to 999 from hundreds, tens, ones; a 0 holds an empty place; 10 tens make 1 hundred | Stretch a number into expanded form (463 = 400 + 60 + 3), squeeze it back, find a missing part | Name each digit's place, build a number from its places, compare two 3-digit numbers with >, <, = | Add or take away 10 or 100 in his head, also across a hundred (295 + 10, 602 − 10) |
| **What an expert does** | Bundles a pile into hundreds, tens and ones, then writes one digit per place (0 for an empty place) | Reads each digit as its worth (the 6 in 463 is 60) and packs the number into hundreds + tens + ones, like an order of boxes, trays and singles | Lines the numbers up place by place, compares hundreds first, goes to the tens only on a tie, then writes the sign | Finds which place moves (tens for 10, hundreds for 100), changes only that digit, and regroups at 9 tens (up) or 0 tens (down) |
| **Teaching method** | CRA: blocks → place chart → digits. Discovery hook (10 rods = 1 flat). I do (picture card) / we do (guided blocks, count shown) / you do. Errorless first build | Real-life mission. CRA: bakery boxes → blocks → expanded form. Worked example, then fading (full slip → slip with a gap → he writes the slip) | The case: one scene, every screen adds a clue, he solves it. Worked example (563 vs 536), then fading. Number line as proof | Discover the rule: he tries examples on the line, sees which digit moves, then the rule is named. Concrete regrouping with blocks for the hard case |
| **Lesson style** | `build` | `mission` | `case` | `discover` |
| **Hook kind and look** | `notice` · **blocks picture**: 1 flat beside a row of 10 rods. "Look! *10 tens* beside *1 hundred*." What do you notice? (Same size! / The flat is bigger / The rods are bigger). Pay: same size: 10 tens make 1 hundred | `wouldyou` · **story moment** 🥐📦: "Zeidy's bakery needs *463* rugelach for a Kiddush." How would you pack them? (one by one / in boxes of 100 and trays of 10). Pay: 4 boxes, 6 trays, 3 more = 400 + 60 + 3 | `mystery` · **scoreboard** (table model): two classes' can-drive totals, *563* and *536*, for Tomchei Shabbos. Who won the pizza party? (563 / 536 / a tie). Pay: 563: the tens broke the tie | `predict` · **digit counter** (tiles model, 4 5 6 lit): "The page counter says *456*. We add *100*." Which digit will change? (the 4 / the 5 / the 6). Pay: the 4: 556 |
| **Learn cards** (2-5; `*key words*`) | 1. Warm-up (retrieval): build *34* with tens and ones (blocks 34). 2. Add one more *ten*, then *trade* 10 tens for a hundred (blocks 100, starts with 9 rods). 3. I do: picture of 3 flats, no rods, 5 cubes: "No tens? Write *0*." (m blocks 305). 4. We do: put *305* in the place chart (storymap Hundreds / Tens / Ones). 5. Move: point left to right, *hundreds*, *tens*, *ones*! | 1. Pack the order (retrieval of L03.02): build *463*; a flat is a box of 100 (blocks 463). 2. I do, worked example: Zeidy's packing slip, digit row and worth row: 4 / 6 / 3 → *400* / *60* / 3 (m table). 3. We do, faded: 463 = 400 + ___ + 3 (cloze 6 / 60 / 600). 4. Chant: "Boxes, trays and singles: *stretch* it out! Put the parts together: *squeeze* it back!" | 1. Clue 1 (retrieval of L03.03): stretch *536* (tiles 500 + 30 + 6). 2. Clue 2, I do: both totals lined up in a place chart, hundreds lit: 5 and 5, a *tie* (m table). 3. Clue 3, we do: hop *6 tens* from 500 to find 563 on the line (hop, land); 536 sits left of it. 4. Move: head is *hundreds*, shoulders *tens*, knees *ones*: check from the top down. 5. The sign (retrieval of Gr 1 alligator, PV.L02.02): 563 ___ 536 (cloze > / < / =) | 1. Warm-up (retrieval, Gr 1 PV.L02.03): 34 on the mat, add *one ten*: 44. Which digit changed? (blocks 44, starts at 3 tens 4 ones). 2. Try it: hop *3 tens* from 426 (hop, land 456). 3. Try it: hop *3 hundreds* from 156 (hop, land 456). 4. **Who's right?** 295 + 10: Shua 205, Refoel 305. Why: Shua lost the *new hundred*; *10 tens* make 1 hundred. 5. Name the rule, chant: "Plus 10? The *tens* go up. Plus 100? The *hundreds*!" |
| **Try it** (no kind twice) | 1. `blocks` FIX IT (mis:true): Dovi built "4 hundreds and 7 ones" as 4 rods, 7 cubes; fix it to 407. 2. `listen`: "6 hundreds, 0 tens, 8 ones": 608 / 68 / 680. 3. `findall`: tap every number with *5 tens* (325 253 532 352 235 523). 4. `hop` (land): Tzvi's shelf has 742 seforim; from 700 hop *4 tens* (lands 740) | 1. `tiles`: order 2, *582* rugelach: write the slip 500 + 80 + 2 (extra 5, 8). 2. `hop` (land): 874 = 800 + ? + 4: hop tens from 800 to 870; 7 hops = *70*. 3. `listen`: "Mrs. Levi orders 7 boxes of 100, 2 trays of 10, 8 more": 728 / 7208 / 782. 4. `findall`: tap every part of *563* (500 50 5 60 600 3) | 1. `order`: rank four classes, fewest cans first: 347, 374, 437, 473 (same digits: only places decide). 2. `match`: signs: 756 ☐ 754 (>), 319 ☐ 391 (<), 507 ☐ 507 (=). 3. `blocks`: Rabbi Dayan's class: 6 hundreds, 0 tens, 9 ones; build their total (609). 4. `listen`: "What digit is in the tens place of 738?": 3 / 7 / 8 | 1. `hop` (land): 100 less than *613* (from 13 to 913, lands 513). 2. `blocks`: 602 − 10: no tens! *Break* a hundred into 10 tens, take one (starts 6 flats, 2 cubes; ends 592). 3. `order`: Avi learns 10 pages a day: 186, 196, 206, 216 (extra: 1106, 296). 4. `cloze`: Nissim's pushka has 703 cents; he takes out 10: 703 − 10 = ___ (693 / 603 / 713) |
| **Screens he makes** | blocks 34, blocks trade, place chart, blocks fix, hop: **5** | blocks 463, tiles slip, hop: **3** | tiles stretch, hop, order, blocks: **4** | blocks +10, hop, hop, blocks break, order: **5** |
| **Visuals** (all drawn in code; the player shows no library photos in the new shape) | Blocks with hundreds flats (K1); place chart (storymap boxes); number line 700-800 | Blocks; packing-slip chart (m table, digit row + worth row); number line 800-900; bakery emoji scene | Scoreboard (m table, place columns lit); number line 500-600; order strips | Digit counter (m tiles, changed digit lit); number lines 406-506 and 56-956; blocks breaking a hundred |
| **Retrieval** | Gr 1 PV.L02.01 (build 34 with tens and ones) | L03.02 (build 463 with flats, rods, cubes) | L03.03 (stretch 536) and Gr 1 PV.L02.02 (the sign) | Gr 1 PV.L02.03 (10 more changes the tens) and L03.02 (10 tens = 1 hundred, in Who's right and break a hundred) |
| **Who's right / mistake** | **Mistake: yes**, one screen, form **repair the model** (fix Dovi's blocks: 47 vs 407, the zero mistake is the heart of the skill). No Who's right | No | No | **Who's right: yes**, one card, form **two answers** (205 vs 305: the lost new hundred is the heart of the skill). No mistake activity |
| **Song or move** (B23) | move: point left to right | chant: stretch it out, squeeze it back | move: head, shoulders, knees | chant: plus 10, the tens go up |

Names across the unit: Dovi, Tzvi, Zeidy, Mrs. Levi, Rabbi Toledano, Rabbi Weiss, Rabbi Dayan, Shua, Refoel, Avi, Nissim (Ashkenazi and Sefardi). Food: rugelach for a Kiddush, kosher pizza party. Places: shul, bakery, seforim shelf, Tomchei Shabbos can drive, a pushka.

## Variety check

**Inside each lesson (gate: style, judge, kinds2, sortmatch, make, visual, plus the Round 1 rules)**

| | style | judging screens | Try it kinds all different | sort + match | making screens | learn card with a model | hands-on learn cards | song/move |
|---|---|---|---|---|---|---|---|---|
| .02 | build | 1 (blocks fix, mis) | blocks, listen, findall, hop | 0 | 5 | yes (blocks, chart) | 4 of 5 | move |
| .03 | mission | 0 | tiles, hop, listen, findall | 0 | 3 | yes (blocks, slip) | 2 of 4 | chant |
| .01 | case | 0 | order, match, blocks, listen | 1 (match) | 4 | yes (chart, line) | 3 of 5 | move |
| .04 | discover | 1 (Who's right) | hop, blocks, order, cloze | 0 | 5 | yes (blocks, line) | 4 of 5 | chant |

**Across the unit (A5 rules 1-9 and the gate's stylerepeat, stylemix, firstrepeat, orderrepeat, whorepeat, mismix, phrase), checked in the boy's order (.02 .03 .01 .04) AND the id order (.01 .02 .03 .04)**
1. No kind twice in a Try it: yes (table above). Learn and Try it share a kind only where the model IS the skill (blocks in the build lesson).
2. Sort and match together at most one screen: .01 has one match; the other lessons none. The unit has **no sort at all**.
3. A model he works with in every lesson: blocks with flats in all four, a place chart, number lines in all four.
4. Styles: build, mission, case, discover: 4 different, no two in a row either way.
5. Hooks: notice, wouldyou, mystery, predict: 4 different kinds (none over a third). Looks: blocks picture / bakery story moment / scoreboard chart / digit counter.
6. First Try it: blocks, tiles, order, hop: all different. No two Try it orders alike.
7. Who's right: only .04 (1 of 4).
8. Mistake activity: only .02 (1 of 4), form "repair the model". Judging overall: 2 of 4 lessons, .02 and .04, the one pair not next to each other in either order. No "Mistake Detective" anywhere.
9. No stock phrase twice: no Try it line starts "Challenge"; each screen has its own words ("Fix Dovi's blocks", "Write the slip", "Rank the classes", "Break a hundred").

**Side-by-side test (one Try it screen per lesson):** a blocks mat with Dovi's wrong rods / a packing-slip tile row / four ranking strips / a frog on a number line. Four different pictures, four different jobs.

## Which check question each part teaches

**L03.02** (generator: three kinds)
- "*h* hundreds, *t* tens and *o* ones make what number?" (t or o can be 0): learn 3-4 (305 picture, then the chart), Try 1 (fix to 407), Try 2 (608 by ear).
- "How many hundreds are in *n*?": hook and learn 2 (what a hundred is), learn 4 (the first box is hundreds), Try 4 (742: 7 hundreds got you to 700).
- "How many tens are in the tens place of *n*?": learn 4, Try 3 (5 tens among look-alikes), Try 4 (hop the 4 tens).

**L03.03** (two kinds; all digits 1-9)
- "400 + 60 + 3 = ?" (squeeze): hook pay, learn 1-2 (the packed order and its slip), Try 3 (728 by ear, the 7208 trap explained in How).
- "463 = 400 + ? + 3" (missing tens part): learn 3 (cloze), Try 2 (874: count the tens hops), Try 4 (every part of 563).
- Stretch (Try 1) is the reverse of both and makes the squeeze make sense.

**L03.01** (three kinds)
- "What digit is in the hundreds / tens / ones place of *n*?": learn 1-2 (stretch, then the lined-up chart), Try 4 (tens place of 738).
- "*h* hundreds, *t* tens and *o* ones make what number?" (zeros possible): Try 3 (609 with blocks).
- "Which sign goes in the box? *a* ☐ *b*" (40% same hundreds, 15% equal): learn 2-3 (tie in the hundreds, tens decide, the line as proof), learn 5 (the sign), Try 1 (rank four), Try 2 (> < and **=**).

**L03.04** (four kinds; *n* from 120 to 880, so some cross a hundred)
- "10 more than *n*": learn 1-2, Who's right (295 + 10), Try 3 (186 → 216 across 200).
- "10 less than *n*": Try 2 (602 − 10 with blocks), Try 4 (703 − 10).
- "100 more than *n*": hook, learn 3.
- "100 less than *n*": Try 1 (613 − 100).

No check question is wrong or unfair. Note for the review: all except the compare item are typed numbers, so every lesson ends with him producing a number himself (blocks, tiles, hop), not only tapping one.

## Kit needs and decisions
- **K1 (needed; decision for the coordinator): `blocks` to 999.** Same kind, bigger: `n` up to 999; a "+100" flat button when `n` ≥ 100; a Trade button when there are 10 rods (or 10 cubes), a Break button on a flat (1 hundred → 10 tens) and on a rod; an optional `start:[h,t,o]` so a screen can begin with a model on the mat (the trade, fix-it, +10 and break screens); right only when the value is `n` with fewer than 10 tens and 10 ones ("That is 520, but trade 10 tens for 1 hundred"). And the `blocks` picture model takes `hundreds`. Numbers under 100 behave exactly as today. One kit pull request with a test that plays it; KIT-WISHLIST line added. Used by 6 screens in this unit and by every place-value and regrouping lesson after it (G2-MATH.OPS, Grade 3 rounding).
- **If K1 is not built first (fallback, current kit only):** .02 learn 2 becomes a hop of 10 tens from 0 to 100; .02 learn 3 / .01 Try 3 / .04 Try 2 use the hundreds as a hop by 100s plus `blocks` for the tens and ones; .02 Try 1 (fix it) becomes a `cloze` "4 hundreds and 7 ones is ___" (47 / 407 / 470), which keeps the mistake but loses the repair. Weaker; K1 is recommended.
- **Picture models:** the place chart uses today's `table` model (columns Hundreds / Tens / Ones, `hi` lights the place being compared). A colored place chart model (hundreds blue, tens green, ones orange, matching the blocks) would be nicer; optional, not needed to ship.
- **Art:** nothing to order. Lessons in the new shape show no library photos (the THINK screen draws an emoji or a model), so every visual here is drawn in code. `core-math-pv0401-today` (seforim shelf) exists but belongs to L04.01.
- **Visual support (docs/VISUAL-SUPPORT.md):** the pictures a boy must hold in his head here are sizes (hundreds vs tens) and comparisons; each one is built by him on screen (blocks, the place chart, the number line) before a question depends on it.

## Fresh plan reviewer's verdict
(waiting for review)
