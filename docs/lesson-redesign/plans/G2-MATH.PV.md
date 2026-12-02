# G2-MATH.PV: Grade 2 place value (MATH.PV.L03.01-.04), Round 2 unit plan (SAMPLE)

**What the HoS asked for, in his words:** "Lessons made in ways that are easy and fun for kids, based on real methods that actually teach ... a lot more colorful visuals ... no repetition, no routine, not so much judging. Boys learning and producing: building, explaining, solving. Every screen should look different."
**The one-line check for this unit:** a Grade 2 boy BUILDS 3-digit numbers (blocks, chart, number line), STRETCHES and SQUEEZES them, COMPARES them place by place, and JUMPS 10 or 100 in his head; every lesson feels different.

## Read this first (builders copying the sample)
- **The boy's order is not the id order.** The skill map (`src/SkillFlowData.js`, pack `packs/G2Math.html`) teaches **L03.02 → L03.03 → L03.01 → L03.04**. The gate checks the unit in **id order** (.01, .02, .03, .04). So the plan is written in the boy's order, and every "different from the lesson before" rule is checked **both ways**. The only pair that is next to each other in neither order is .02 and .04, so that is the only place two judging screens may go.
- **Check questions** come from `GEN[id].gen()` in `src/QuestPage.html` (3 random items per Show me; typed numbers, compare is a 3-sign tap). Read every branch of the generator, not one sample.
- **Kit gap (decision K1 below): K1 merges BEFORE these lessons are built.** Today's `blocks` builds only 1-99 (tens and ones), has no `start`, and the `blocks` picture has no hundreds. Place value to 1,000 needs hundreds flats. K1 (`blocks` to 999 with `start:[h,t,o]`, Trade and Break) is being built now in its own kit pull request; these four lessons are built only after it merges, because the kit drops any act that fails `OBK.err` and the gate would then fail `learn` and `count`. The fallback below is only for the case where K1 is dropped.

## The plan (in the boy's order)

| | **L03.02** (1st) | **L03.03** (2nd) | **L03.01** (3rd) | **L03.04** (4th) |
|---|---|---|---|---|
| **Skill** | Read and build any number to 999 from hundreds, tens, ones; a 0 holds an empty place; 10 tens make 1 hundred | Stretch a number into expanded form (463 = 400 + 60 + 3), squeeze it back, find a missing part | Name each digit's place, build a number from its places, compare two 3-digit numbers with >, <, = | Add or take away 10 or 100 in his head, also across a hundred (295 + 10, 602 − 10) |
| **What an expert does** | Bundles a pile into hundreds, tens and ones, then writes one digit per place (0 for an empty place) | Reads each digit as its worth (the 6 in 463 is 60) and packs the number into hundreds + tens + ones, like an order of boxes, trays and singles | Lines the numbers up place by place, compares hundreds first, goes to the tens only on a tie, then writes the sign | Finds which place moves (tens for 10, hundreds for 100), changes only that digit, and regroups at 9 tens (up) or 0 tens (down) |
| **Teaching method** | CRA: blocks → place chart → digits. Discovery hook (10 rods = 1 flat). I do (picture card) / we do (guided blocks, count shown) / you do. Errorless first build | Real-life mission. CRA: bakery boxes → blocks → expanded form. Worked example, then fading (full slip → slip with a gap → he writes the slip) | The case: one scene, every screen adds a clue, he solves it. Worked example (563 vs 536), then fading. Number line as proof | Discover the rule: he tries examples on the line, sees which digit moves, then the rule is named. Concrete regrouping with blocks for the hard case |
| **Lesson style** | `build` | `mission` | `case` | `discover` |
| **Hook kind and look** | `notice` · **blocks picture**: 1 flat beside 10 rods laid side by side, touching, so the row is exactly as wide as the flat. "Look! *10 tens* beside *1 hundred*." What do you notice? (Same size! / The flat is bigger / The rods are bigger). Pay: same size: 10 tens make 1 hundred | `wouldyou` · **story moment** 🥐📦: "Zeidy's bakery needs *463* rugelach for a Kiddush." How would you pack them? (one by one / in boxes of 100 and trays of 10). Pay: 4 boxes, 6 trays, 3 more = 400 + 60 + 3 | `mystery` · **scoreboard** (table model): two classes' can-drive totals, *563* and *536*, for Tomchei Shabbos. Who won the pizza party? (563 / 536 / a tie). Pay: 563: the tens broke the tie | `predict` · **digit counter** (tiles model; 4 5 6 all drawn the same, nothing lit before he guesses): "The page counter says *456*. We add *100*." Which digit will change? (the 4 / the 5 / the 6). Pay: the 4 lights and turns: 556 |
| **Learn cards** (2-5; `*key words*`) | 1. Warm-up (retrieval): build *34* with tens and ones (blocks 34). 2. Add one more *ten*, then *trade* 10 tens for a hundred (blocks 100, starts with 9 rods). 3. I do: picture of 3 flats, no rods, 5 cubes: "No tens? Write *0*." (m blocks 305). 4. We do: put *305* in the place chart (storymap Hundreds / Tens / Ones). 5. Move: point left to right, *hundreds*, *tens*, *ones*! | 1. Pack the order (retrieval of L03.02): build *463*; a flat is a box of 100 (blocks 463). 2. I do, worked example: Zeidy's packing slip, digit row and worth row: 4 / 6 / 3 → *400* / *60* / 3 (m table). 3. We do, faded: find the *missing part*: 463 = 400 + ___ + 3 (cloze 6 / 60 / 600). 4. Chant: "Boxes, trays and singles: *stretch* it out! Put the parts together: *squeeze* it back!" | 1. Clue 1 (retrieval of L03.03): stretch *536* (tiles 500 + 30 + 6). 2. Clue 2, I do: both totals lined up in a place chart, hundreds lit: 5 and 5, a *tie* (m table). 3. Clue 3, we do: hop *6 tens* from 503 to find 563 on the line (hop, land; line 500-600, marks 503, 513 ... 593). The more tens, the farther right. 4. Move: head is *hundreds*, shoulders *tens*, knees *ones*: check from the top down. 5. The sign (retrieval of Gr 1 alligator, PV.L02.02): 563 is *greater than* 536: 563 ___ 536 (cloze > / < / =) | 1. Warm-up (retrieval, Gr 1 PV.L02.03), the digit counter again: 34, then *one ten* more: 44. Only the tens digit turns (m tiles, tens lit after it turns). 2. Try it: hop *3 tens* from 426 (hop, land 456). 3. Try it: hop *3 hundreds* from 156 (hop, land 456). 4. **Who's right?** 295 + 10: Shua 205, Refoel 305. Why: Shua lost the *new hundred*; *10 tens* make 1 hundred. 5. Name the rule, chant: "Plus 10? The *tens* go up. Plus 100? The *hundreds*!" |
| **Try it** (no kind twice) | 1. `blocks` FIX IT (mis:true): Dovi built "4 hundreds and 7 ones" as 4 rods, 7 cubes; fix it to 407. 2. `storymap` (you do, after learn 4's we do): "6 hundreds and 8 ones" into the place chart: boxes Hundreds / Tens / Ones, cards 6, 0, 8, extra 80. He places the 0 himself (608). 3. `findall`: tap every number with *5 tens* (325 253 532 352 235 523). 4. `hop` (land): Tzvi's shelf has 702 seforim; 4 boxes of 10 more come: from 702 hop *4 tens* (line 700-800, marks 702 ... 792, lands 742) | 1. `tiles`: order 2, *582* rugelach: write the slip 500 + 80 + 2 (extra 5, 8). 2. `blocks` (n:70, today's kit): 874 = 800 + ? + 4. "Build just the *missing part* of 874" (7 rods). 3. `storymap` (squeeze): pack three slips into their totals: boxes Mrs. Levi: 700 + 20 + 8 / Rabbi Weiss: 600 + 50 + 3 / Rabbi Toledano: 900 + 40 + 5; cards 728, 653, 945; extra 7208, 782. 4. `findall`: tap every part of *563* (500 50 5 60 600 3) | 1. `order`: rank four classes, fewest cans first: 347, 374, 437, 473 (same digits: only places decide). 2. `match`: signs: 756 ☐ 754 (>), 319 ☐ 391 (<), 507 ☐ 507 (=). 3. `blocks`: Rabbi Dayan's class: 6 hundreds, 0 tens, 9 ones; build their total (609). 4. `storymap`: a new class joins the drive with *738* cans. Label each digit's place: boxes (out of order) the 8 / the 7 / the 3; cards ones place, hundreds place, tens place (no extra) | 1. `hop` (land): Nissim saved *163* cents and puts *100* in the shul pushka: 100 less (unit 100, line 63-963, lands 63; the hundreds digit vanishes). 2. `blocks`: 602 − 10: no tens! *Break* a hundred into 10 tens, take one (starts 6 flats, 2 cubes; ends 592). 3. `order`: Avi learns 10 pages a day: 186, 196, 206, 216 (extra: 1106, 296). 4. `storymap`: Refoel's page counter says *703*. Fill in every jump: boxes 10 less / 10 more / 100 less / 100 more; cards 693, 713, 603, 803; extra 793 (the lost-hundred trap) |
| **Screens he makes** | blocks 34, blocks trade, place chart 305, blocks fix, place chart 608, hop: **6** | blocks 463, tiles slip, blocks 70, slips packed (storymap): **4** | tiles stretch, hop, order, blocks, places labeled (storymap): **5** | hop, hop, hop 163, blocks break, order, jumps filled (storymap): **6** |
| **Visuals** (all drawn in code; the player shows no library photos in the new shape) | Blocks with hundreds flats (K1); place chart (storymap boxes); number line 700-800 (marks 702-792) | Blocks; packing-slip chart (m table, digit row + worth row); packing slips into totals (storymap boxes); bakery emoji scene | Scoreboard (m table, place columns lit); number line 500-600 (marks 503-593); order strips; place labels (storymap boxes) | Digit counter (m tiles, changed digit lit); number lines 406-496, 56-956 and 63-963; blocks breaking a hundred; jump chart (storymap boxes) |
| **Retrieval** | Gr 1 PV.L02.01 (build 34 with tens and ones) | L03.02 (build 463 with flats, rods, cubes) | L03.03 (stretch 536) and Gr 1 PV.L02.02 (the sign) | Gr 1 PV.L02.03 (10 more changes the tens) and L03.02 (10 tens = 1 hundred, in Who's right and break a hundred) |
| **Who's right / mistake** | **Mistake: yes**, one screen, form **repair the model** (fix Dovi's blocks: 47 vs 407, the zero mistake is the heart of the skill). No Who's right | No | No | **Who's right: yes**, one card, form **two answers** (205 vs 305: the lost new hundred is the heart of the skill). No mistake activity |
| **Song or move** (B23) | move: point left to right | chant: stretch it out, squeeze it back | move: head, shoulders, knees | chant: plus 10, the tens go up |

Names across the unit: Dovi, Tzvi, Zeidy, Mrs. Levi, Rabbi Toledano, Rabbi Weiss, Rabbi Dayan, Shua, Refoel, Avi, Nissim (Ashkenazi and Sefardi). Food: rugelach for a Kiddush, kosher pizza party. Places: shul, bakery, seforim shelf, Tomchei Shabbos can drive, a pushka.

## Variety check

**Inside each lesson (gate: style, judge, kinds2, sortmatch, make, visual, plus the Round 1 rules)**

| | style | judging screens | Try it kinds all different | sort + match | making screens | learn card with a model | hands-on learn cards | song/move |
|---|---|---|---|---|---|---|---|---|
| .02 | build | 1 (blocks fix, mis) | blocks, storymap, findall, hop | 0 | 6 | yes (blocks, chart) | 3 of 5 (blocks, blocks, storymap) | move |
| .03 | mission | 0 | tiles, blocks, storymap, findall | 0 | 4 | yes (blocks, slip) | 2 of 4 (blocks, cloze) | chant |
| .01 | case | 0 | order, match, blocks, storymap | 1 (match) | 5 | yes (chart, line) | 3 of 5 (tiles, hop, cloze) | move |
| .04 | discover | 1 (Who's right) | hop, blocks, order, storymap | 0 | 6 | yes (digit counter, line) | 3 of 5 (hop, hop, Who's right) | chant |

**Across the unit (A5 rules 1-9 and the gate's stylerepeat, stylemix, firstrepeat, orderrepeat, whorepeat, mismix, phrase), checked in the boy's order (.02 .03 .01 .04) AND the id order (.01 .02 .03 .04)**
1. No kind twice in a Try it: yes (table above). Chant, move and picture cards (`m`) are not acts, so they do not count as hands-on. Learn and Try it share a kind only where the model IS the skill: blocks and the place chart in the build lesson (.02 learn 4 is the we do, Try 2 the you do), blocks in the mission lesson (whole 463, then only the missing 70), the number line in the jump lesson. No Try it is plain multiple choice: every one builds, places, ranks, finds or hops.
2. Sort and match together at most one screen: .01 has one match; the other lessons none. The unit has **no sort at all**.
3. A model he works with in every lesson: blocks in all four, a place chart (.02, .01), number lines in three (.02, .01, .04), storymap boxes he fills in all four, each with its own job (place chart, packing slips, place labels, jump chart).
4. Styles: build, mission, case, discover: 4 different, no two in a row either way.
5. Hooks: notice, wouldyou, mystery, predict: 4 different kinds (none over a third). Looks: blocks picture / bakery story moment / scoreboard chart / digit counter.
6. First Try it: blocks, tiles, order, hop: all different (and no two next to each other alike in either order). No two Try it orders alike: blocks-storymap-findall-hop / tiles-blocks-storymap-findall / order-match-blocks-storymap / hop-blocks-order-storymap.
7. Who's right: only .04 (1 of 4).
8. Mistake activity: only .02 (1 of 4), form "repair the model". Judging overall: 2 of 4 lessons, .02 and .04, the one pair not next to each other in either order. No "Mistake Detective" anywhere.
9. No stock phrase twice: no Try it line starts "Challenge"; each screen has its own words ("Fix Dovi's blocks", "Write the slip", "Rank the classes", "Break a hundred"). Each `storymap` gets its own say and how (the kit's default words are about who/where/problem).

**Side-by-side test (one Try it screen per lesson):** a blocks mat with Dovi's wrong rods / a packing-slip tile row / four ranking strips / a frog on a number line. Four different pictures, four different jobs.

## Which check question each part teaches

**L03.02** (generator: three kinds)
- "*h* hundreds, *t* tens and *o* ones make what number?" (t or o can be 0): learn 3-4 (305 picture, then the chart), Try 1 (fix to 407), Try 2 (608: he places the 0 card himself; 80 is the trap).
- "How many hundreds are in *n*?": hook and learn 2 (what a hundred is), learn 4 (the first box is hundreds), Try 4 (702 → 742: the 7 hundreds never move).
- "How many tens are in the tens place of *n*?": learn 4, Try 2 (0 in the tens box), Try 3 (5 tens among look-alikes), Try 4 (hop the 4 tens).

**L03.03** (two kinds; all digits 1-9)
- "400 + 60 + 3 = ?" (squeeze): hook pay, learn 1-2 (the packed order and its slip), Try 3 (he packs three slips into 728, 653, 945; the 7208 and 782 traps explained in How).
- "463 = 400 + ? + 3" (missing tens part): learn 3 (cloze), Try 2 (874: he builds just the missing 70 with 7 rods), Try 4 (every part of 563).
- Stretch (Try 1) is the reverse of both and makes the squeeze make sense.

**L03.01** (three kinds)
- "What digit is in the hundreds / tens / ones place of *n*?": learn 1-2 (stretch, then the lined-up chart), Try 4 (he labels each digit of 738 with its place; the slots are out of order).
- "*h* hundreds, *t* tens and *o* ones make what number?" (zeros possible): Try 3 (609 with blocks).
- "Which sign goes in the box? *a* ☐ *b*" (40% same hundreds, 15% equal): learn 2-3 (tie in the hundreds, tens decide, the line as proof), learn 5 (the sign), Try 1 (rank four), Try 2 (> < and **=**).

**L03.04** (four kinds; *n* from 120 to 880, so some cross a hundred)
- "10 more than *n*": learn 1-2 (34 → 44, 426 → 456), Who's right (295 + 10), Try 3 (186 → 216 across 200), Try 4 (713).
- "10 less than *n*": Try 2 (602 − 10 with blocks), Try 4 (693; 793 is the trap).
- "100 more than *n*": hook, learn 3, Try 4 (803).
- "100 less than *n*": Try 1 (163 − 100 = 63, the 2-digit answer the generator gives for *n* 120-199), Try 4 (603).

No check question is wrong or unfair. Note for the review: all except the compare item are typed numbers, so every lesson ends with him producing a number himself (blocks, tiles, hop, storymap), not only tapping one.

## Kit needs and decisions
- **K1 (needed; decision for the coordinator): `blocks` to 999.** Same kind, bigger: `n` up to 999; a "+100" flat button when `n` ≥ 100; a Trade button when there are 10 rods (or 10 cubes), a Break button on a flat (1 hundred → 10 tens) and on a rod; an optional `start:[h,t,o]` so a screen can begin with a model on the mat (the trade, fix-it and break screens); right only when the value is `n` with fewer than 10 tens and 10 ones ("That is 520, but trade 10 tens for 1 hundred"). And the `blocks` picture model takes `hundreds`. Numbers under 100 behave exactly as today. One kit pull request with a test that plays it; KIT-WISHLIST line added. Used by 5 act screens (.02 learn 2 and Try 1, .03 learn 1, .01 Try 3, .04 Try 2) and 1 picture (.02 learn 3) in this unit, and by every place-value and regrouping lesson after it (G2-MATH.OPS, Grade 3 rounding). **Status: being built now in a separate kit pull request; it merges BEFORE any of these four lessons is built.** (.03 Try 2, `blocks` n:70, works in today's kit.)
- **Only if K1 is dropped (fallback, current kit only):** .02 learn 2 becomes a hop of 10 tens from 0 to 100; .02 learn 3 becomes a `table` picture (100 / 100 / 100, no tens, 5 ones); .02 Try 1 (fix it) becomes a `storymap` repair (mis:true): "Dovi wrote 4 hundreds and 7 ones as 47. Fix his place chart": boxes Hundreds / Tens / Ones, cards 4, 0, 7, extra 47; then .02 Try 2 becomes `tiles` 6 hundreds / 0 tens / 8 ones (extra 8 tens; not single digits, so `typing` is safe) so no kind repeats; .03 learn 1 becomes a hop of 4 hundreds from 63 to 463; .01 Try 3 becomes a hop of 6 hundreds from 9 to 609; .04 Try 2 becomes `tiles` in step order: 602 / 5 hundreds, 10 tens, 2 ones / take away 1 ten / 592. Weaker on every screen; K1 is the plan.
- **Picture models:** the place chart uses today's `table` model (columns Hundreds / Tens / Ones, `hi` lights the place being compared). A colored place chart model (hundreds blue, tens green, ones orange, matching the blocks) would be nicer; optional, not needed to ship.
- **Art:** nothing to order. Lessons in the new shape show no library photos (the THINK screen draws an emoji or a model), so every visual here is drawn in code. `core-math-pv0401-today` (seforim shelf) exists but belongs to L04.01.
- **Visual support (docs/VISUAL-SUPPORT.md):** the pictures a boy must hold in his head here are sizes (hundreds vs tens) and comparisons; each one is built by him on screen (blocks, the place chart, the number line) before a question depends on it.

## Fresh plan reviewer's verdict
Reviewer: fresh plan reviewer, 2026-11-29. I checked this against DESIGN.md Round 2, PROMPTS.md Part A, CLAUDE.md, every branch of GEN[.01-.04], the OneBiteKit and CoreKitActs `err()` rules and obquality.js.

| Point | Score |
|---|---|
| Skill-true activities | 4 |
| Real teaching method (CRA, I do / we do / you do, fading, discovery) | 4 |
| He produces (not judges) | 3 |
| Visuals | 4 |
| Variety inside lessons | 4 |
| Variety across the unit | 3 |
| Check questions fully taught | 3 |
| Correctness of every number | 3 |
| Kid-friendly language, frum life | 4 |
| Gate will pass | 3 |

**REQUIRED before building**
1. **Four Try its are plain multiple choice** (3 options, the same as the check question): .02 Try 2 `listen` 608, .03 Try 3 `listen` 728, .01 Try 4 `listen` "tens digit of 738", .04 Try 4 `cloze` 703 − 10. Each one must become a screen where he makes the answer. Suggestions:
   - .02: `storymap` Hundreds/Tens/Ones from "6 hundreds and 8 ones". The cards are 6, 0, 8 and the extra card is 80, so he has to place the 0 himself.
   - .03: see fix 2.
   - .01: `storymap` with the slots out of order ("the 8", "the 7", "the 3"); the cards are the place names. Or `tiles` "7 hundreds / 3 tens / 8 ones" with the extras "3 hundreds" and "7 tens". These are not single digits, so the `typing` rule is safe.
   - .04: `storymap` "703 jumps": the slots are 10 less / 10 more / 100 less / 100 more and the cards are 693 / 713 / 603 / 803. This covers all four check kinds.
2. **.03 Try 2 (`hop`) cannot ask "how many tens is missing".** With `land:true` the kit judges where the frog lands (870), and its say prints "Hop 7 jumps of 10". So the missing part 70 is given to him, not found by him. Replace it with `blocks` n:70 ("Build just the missing part of 874"), which works in today's kit. Then make the squeeze (400 + 60 + 3 = ?) something he makes, not hears, for example K1 `blocks` 728 from Mrs. Levi's order, or a `findall` of the orders that make 728 that includes 8 + 20 + 700. Keep the kinds different.
3. **.01 learn 3 is wrong:** a hop of 6 tens from 500 lands on 560, not 563. Start at 503; the line is 500-600 with marks at 503, 513 ... 593. 536 is not a mark on that line, so "536 sits left of it" needs its own picture, or drop that line.
4. **.02 Try 4:** the shelf has 742, but the hop from 700 lands on 740. Start at 702 (marks 702 ... 792, lands on 742) so the screen matches its own story.
5. **Gate depends on K1.** Today `blocks` takes 1-99 only and has no `start`. The kit drops any act that fails `OBK.err`, so 6 blocks screens would trip `learn` and `count`. The .04 learn 1 `start` also needs K1. The plan must say plainly: K1 merges first, or the fallback is built. The fallback cloze for .02 Try 1 is itself multiple choice, so if the fallback is used, make that fix-it a `storymap`.
6. **Fix the variety table:** chant and move are picture models, not acts. So the hands-on count is .02 3 of 5 and .01 3 of 5 (this still passes). Give .03 learn 3 and .01 learn 5 a `*key word*`: the gate fails a learn card without one.

**Optional**
- Learn opens with the same `blocks` build warm-up in .02, .03 and .04, and .02 learn 1 and 2 are two blocks screens in a row. For more variety, open .04 with the digit counter or a `hop`.
- "100 less than n" for n from 120 to 199 gives a 2-digit answer (156 − 100 = 56). Use 163 − 100 = 63 for .04 Try 1. The line runs 63 ... 963 and the screen teaches the hundreds digit vanishing.
- The .02 hook picture must lay the 10 rods side by side, or "the rods are bigger" is arguable. The .04 hook must not light only the 4 before he guesses.
- Rabbi Toledano and Rabbi Weiss are in the names list but are never used. Use them in place of a second Rabbi or Mrs. role.

**Fixes applied (2026-11-29): 1-6 and the 4 suggestions**
1. The four plain-choice Try its now make the answer: .02 Try 2 `storymap` place chart for 608 (cards 6, 0, 8, extra 80); .03 Try 3 `storymap` packing three slips into 728 / 653 / 945 (extra 7208, 782); .01 Try 4 `storymap` labeling each digit of 738 with its place; .04 Try 4 `storymap` jump chart for 703 (693 / 713 / 603 / 803, extra 793). Try-it kinds still all different in each lesson, first kinds still blocks / tiles / order / hop, all four orders different, only .01 has a match, no sort.
2. .03 Try 2 is now `blocks` n:70, "Build just the missing part of 874"; the squeeze is Try 3, which he builds (storymap), not hears.
3. .01 learn 3 hops 6 tens from 503 to 563 (marks 503 ... 593); "536 sits left of it" dropped.
4. .02 Try 4 starts at 702 and lands on 742 (marks 702 ... 792), matching the 742 seforim story.
5. K1 is stated plainly as merging BEFORE these lessons (Read this first and Kit needs); the .02 Try 1 fallback is a `storymap` repair, with .02 Try 2 moved to `tiles` in that case so no kind repeats; every K1 screen has its fallback.
6. Hands-on counts corrected (.02 3 of 5, .03 2 of 4, .01 3 of 5, .04 3 of 5; chant, move and pictures not counted); *missing part* added to .03 learn 3 and *greater than* to .01 learn 5. Making-screen counts redone (6 / 4 / 5 / 6).
- Suggestion 1: .04 learn now opens with the digit counter (34 → 44), not a blocks warm-up (this also takes the K1 `start` off that card).
- Suggestion 2: .04 Try 1 is 163 − 100 = 63 on a 63-963 line.
- Suggestion 3: .02 hook rods lie side by side as wide as the flat; .04 hook shows 4 5 6 the same until he guesses.
- Suggestion 4: Rabbi Weiss and Rabbi Toledano now order in .03 Try 3.
