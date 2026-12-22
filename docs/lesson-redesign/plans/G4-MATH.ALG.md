# G4-MATH.ALG: Grade 4 patterns from a rule (MATH.ALG.L05.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. No repetition, no routine, not so much judging."
**The one-line check (CgIntent):** "Follow a rule ('start at 3, add 4') to make a pattern, then find hidden features the rule never said, like all odd numbers."

## Read this first
- One lesson. Round 1 version: `N('MATH.ALG.L05.01', ...)` in `src/OneBiteDataMath2.html` (old shape `B[...]` above it). The Round 2 version lives only in `src/U_G4_MATH_ALG.html` (`L()`), which loads last and replaces it. No shared data file is touched; the one pack change is the check-question How-to text in packs/MathMore.html, with its TL_PACKS line. Not on `tests/quality-baseline.json`.
- **Check questions** come from the generator in `packs/MathMore.html` ('MATH.ALG.L05.01', 5 branches), read in full:
  - (0) typed: "Rule: start at s (1-15), add a (2-9). What is the 5th-8th number?"
  - (1) typed: "Rule: start at 1-4, multiply by 2 or 3. What is the 4th-6th number?" (up to 972)
  - (2) tap: "Rule: start at s, add a. Which is true?" All odd / All even / They switch between odd and even.
  - (3) tap: "Pattern: s, s+a, s+2a, s+3a, ... What is the rule?" Add a / Add a+1 / Multiply by a / Add s.
  - (4) typed: "Rule: start at 40-100, subtract 2-8. What is the 4th-7th number?"
  All fair: one right answer each, nothing printed, typed answers are whole numbers. Their How-to text for k2 and k3 nearly solved the question, so it now shows the method on other numbers (packs/MathMore.html; TL_PACKS sha256 + bytes updated in the same pull request). Their "How to do it" lines are generated per question, so a `HOW()` (exact text) cannot replace them; the generator's own lines show the way (write the numbers, count each one) without the number.
- **Kit (A4):** balance (DONE 2026-11-29, listed for MATH.ALG), organizer (chain and compare), graph (bar), write: all newly DONE. Blocks and one hop as well.

## Keep and fix from Round 1
Kept: the hook (will 50 ever come?), the off-by-one "Who's right?" (the heart of "the 6th number"), the odd/even three cases, the "tap the reason" questions.
Fixed: "Mistake Detective" and the mistake cloze are gone (judging is now 1 screen); the hop was twice (learn and Try): now once; sort, match and two clozes (multiple choice in disguise) became making screens (chain, chart, balance, graph, write, blocks); one real setting (the sukkah) instead of none.

## The plan
| | **MATH.ALG.L05.01 The sukkah chain** |
|---|---|
| Skill | Follow an add, subtract or multiply rule to the Nth number; find a rule from a pattern; name a feature the rule never said (all odd, all even, switching) and say why (4.OA.5) |
| What an expert does | Writes the numbers one by one, counting places (the start is the 1st, so the Nth is N-1 jumps away); finds the rule as the jump between neighbours and checks it on the next pair; looks down the list for what stays the same (odd, even, last digit) and explains it (odd + even stays odd; adding an odd number flips) |
| Method (A2) | Concrete, then picture, then numbers: paper links, dots in ten frames, cookies on bars, folded layers (concrete); a number line, a table of pairs, bar graphs, a chart (picture); then the bare rule (numbers). I do: learn 1 is a worked example on a number line. We do: guided learn cards. You do: Try it, help fading. Feedback with the picture (tell lines on the chart and graph) |
| Style | `discover` |
| Setting (A7), all true to life | The weeks before Sukkos: Ezra (Sefardi) builds a paper chain, adding 4 links each day before Sukkos (the hook asks "if he keeps adding 4"; no claim it reaches 50 before Yom Tov). Ezra doubles the paper links he cuts (ten frames, 8 to 16). Saba hangs light strings and sets out chairs (5 at the head table, each long table adds 10). Ima bakes 60 cookies; guests eat 8 a night. Yanky (Ashkenazi) folds paper in thirds: 1, 3, 9, 27 layers (true for real folding). Pinchas and Nissim in the Who's right |
| Hook | `predict`, the big link 🔗, three buttons. t "Ezra makes a paper chain for the sukkah. It starts with *3* links. Each day before Sukkos, he adds *4*." q "If he keeps adding 4, will it ever have exactly 50?" o Yes / No / Can't tell yet. pay "*No!* It goes 47, then 51. Every number is *odd*, and 50 is even." |
| Learn 1 (worked example, picture) | t "A *rule* tells how to get the next number. Start at 3, add 4: 3, 7, 11, 15, 19." m: a number line 0-20 with jumps of 4 from 3 to 19. (Round 3: the timeline was taller than a Chromebook screen; tiles in a learn card show every answer as a ghost in the slots, the kit's guided mode. So learn 1 is the "I do" he watches; he builds add patterns himself in Try 1, 2 and 4.) |
| Learn 2 (Who's right, the one judging screen) | "Start at *5*, add 2. What is the *6th* number?" Pinchas 17 (the off-by-one) / Nissim 15 (right). why "5 is the *1st* number. The 6th is *5 jumps* later." |
| Learn 3 (tenframe, making) | t "Some rules *multiply*. Ezra cuts 2, 4, then 8 links." q "Rule: start at 2, multiply by 2." Ten frames start with 8 dots; he fills to 16 (doubles 8 for Day 4). say "Fill the frames to double 8 links for Day 4." how "Double means 2 times as many." / "Add as many links as you already have." |
| Learn 4 (picture) | t "*Odd* leaves one link alone. Add an *odd* number: it *switches*!" Table: 11 + 4 = 15: 🔗🔗 × 7, 1 alone: odd · 11 + 5 = 16: 🔗🔗 × 8, 0 alone: even (the switch) · 10 + 4 = 14: 🔗🔗 × 7, 0 alone: even |
| Try 1 (balance, making) | story "Saba buys lights for the sukkah. The store sells strings of 6, 14, 22 and 30 bulbs." find "What is the jump from one size to the next?" Scale 14 = 6 + ?; blocks 3, 5, 6, 10 (3 + 5 balances; 6 alone is the "Add s" mistake). say "Put blocks in the cup so both sides match." how "The next number is the one before, plus the jump." / "Make both sides weigh the same." Reason: "How do you know the rule is add 8?" The next jump is 8 too: 22 − 14 (right) / One jump is enough to know / The numbers are all even |
| Try 2 (organizer compare, making) | q "Three cousins each make a chain with a different rule." Columns Start 5, add 6 / Start 5, add 3 / Start 4, add 8 (two start at 5, so the first digit does not give it away); cards 5, 11, 17, 23 / 5, 8, 11, 14 / 4, 12, 20, 28 / All odd / They switch / All even; extras 4, 12, 20, 24 (right start, wrong jump) and "Even, then all odd" (fits no column, so the last cell is not forced). Tell lines name the slip ("Those jumps are 6. Which rule adds 6?", "The last jump there is 4, not 8. Check every jump.", "Switch needs an odd jump. Is this jump odd?" ...). say "Fill the chart: the first four numbers, then odd or even." how "Follow each rule four times. Check every jump." / "Mark each number odd or even." Reason: "Why does 'start 5, add 3' switch?" 3 is odd, so each jump flips it (right) / 5 is odd, so it must switch / The jumps are small, so it switches |
| Try 3 (graph bar, making) | story "Ima bakes 25 cookies for the sukkah. Guests eat 5 each night." q "Rule: start at 25, subtract 5." Bars 1st-5th: 25 (shown), 20, 15, 10, 5; scale 5, 5 rows; nothing printed but the axis. say "Build each bar: take 5 away from the bar before." how "The 1st bar is the start: 25." / "Subtract 5 for each new bar." Reason: "Why is the 5th number only 4 jumps from 25?" 25 is already the 1st number (right) / Each night takes away 5 / There are 5 bars, so 5 jumps. (Round 3: the hop is gone; its tick labels were the pattern.) |
| Try 4 (write, making) | q "Saba sets 5 chairs at the head table. Each long table adds 10 more. So far: 5, 15, 25, 35, 45 chairs." find "What else is true about every number?" One key, any of: odd, not even, none (of them) are even, end(s) in/with (a) 5 or five, 5 at the end, last digit (is) 5, ones digit is 5, 5 in the ones place, ones place is 5, multiple(s) of 5, count(ing) by 5 / 5s / fives, (all) have a 5 (tip "Look at the last digit of every number."). One trap: all even / are all even / they are even / all of them are even (tip "Look at the last digit: 5 is odd."). Model "They are all odd, because they all end in 5." say "Write one thing every number has. The rule never said it." how "Look at the last digit of each number." / "Odd or even? Write what you see." |
| Try 5 (barmodel times, making) | story "Yanky folds a paper into 3 equal parts, again and again. After 2 folds it is 9 layers thick. One more fold makes 3 times as many layers. How many layers after 3 folds?" Picture: 9 sheets in 3 rows of 3. He picks Equal groups, puts 9 and 3 on the bars, picks ×, types 27. say "Build the bars, then find the layers after 3 folds." how "Start: 1 layer. Fold 1: 3. Fold 2: 9." / "One more fold: 3 times as many." / "After 3 folds is the 4th number." (Round 3 asked for a bar graph of 1, 3, 9, 27: the graph kind allows at most 8 steps with a scale of 1, 2, 5 or 10, so 27 cannot be drawn. The barmodel shows 3 times 9 as three equal bars.) |
| Done | "Follow the *rule*. The start is the *1st* number. Then look for what else is true!" |
| today / why | "Follow a rule, find a rule, spot what else is true" / "Sukkah decorations follow rules. A rule tells you what comes next." |
| Real making screens (A4) | 6: tenframe, balance, chart, graph, write, barmodel. NEW kinds used: balance, organizer, graph, write, barmodel. Every kind once |
| Visuals | the number line with jumps of 4, ten frames doubling, the pairs table, the balance with 14 = 6 + ?, the chart, the falling bars, the 9 sheets and the equal-groups bars |
| Retrieval | odd and even (Grade 2), subtraction as "the jump" |
| Judging | yes, one: the Who's right (the off-by-one is the heart of "the Nth number") |
| Move or chant (A8) | none (Grade 4) |
| New words (Grade 4, at most 3) | *rule* |

## Which check question each part teaches
- (0) add rule, Nth number: learn 1 (worked), learn 2 (the start is the 1st), Try 2 (four numbers per rule), Done.
- (1) multiply rule, Nth number: learn 3 (doubling in ten frames), Try 5 (times 3; "after 3 folds is the 4th number").
- (2) all odd / all even / switch: hook, learn 4 (adding even, adding odd), Try 2 (all three cases, with the reason), Try 4.
- (3) find the rule: Try 1 (the jump on the balance, checked on the next pair).
- (4) subtract rule, Nth number: Try 3 (he builds every bar, 5 at a time; the 5th is 4 jumps from the start).
- Check "How to do it" boxes (round 3 fix, packs/MathMore.html): branch 2 no longer lists the question's own five numbers, and branch 3 no longer does its subtractions; each shows the method on a different rule (start at 20, add 1; 30, 41, 52, add 11), outside the generator's ranges. TL_PACKS MathMore line: sha256 92f81c8691f6b8567c661c5157611616056a363856d5a0484b780c4ba56202cd, 202686 bytes.

## Read-aloud check (A3, a Grade 4 boy reading alone)
Words he might stumble on: sukkah, Chol Hamoed (not on screen), Saba, Ima (everyday for a Tashbar boy); layers (the folded paper shows it); exactly; balances (the scale shows it); partner. All everyday Grade 4 words or shown by the picture. No school words. Every sentence 10 words or fewer (learn), 12 or fewer (hook); every say 12 words or fewer, starting with an action word, never a question.

## Capped list (A5) and pattern check (PATTERNS.md)
- No hop, no order strip, no tiles, no storymap, no sort or match, no chant, no move. One barmodel (a word problem: the right tool).
- Hook with 3 guess buttons: the unit has one lesson, so never two in a row.
- Every activity kind once in the lesson.
- Theme words: none. First Try it: balance.

## Visual support
Patterns are steps a boy pictures; every question that depends on the list has the list built in front of him (chain, bars, chart, number line). Anchors: the start is always the 1st number; the learn-1 number line marks the start and the end; the cookie bars start at the given first bar.

## Seen as a boy
Audit (3-second wait per screen, so the coin animation is gone) at 1366x768 and 390x844: see the round 3 notes below. Pictures: `docs/screens/G4-MATH.ALG/` (learn 1, learn 3 and every Try it).

## Review round 1 (coordinator) and fixes
- R1 organizer twice: learn 1 is now a timeline with Day 4 left empty, so size order alone fails.
- R2 setting: chain built "each day before Sukkos"; hook says "if he keeps adding 4"; the made-up tripling stars became paper folded in thirds (1, 3, 9, 27); the doubling is a phone chain about the siyum; chairs are 5 at the head table plus 10 per long table.
- R3 write: add/plus 10 traps removed (they refused right answers); keys added (multiples of 5, count by 5s, ends in five, have a 5, not even, none are even). Bare "by 5s" is not a key ("they go up by 5s" is false). Tested 18 sentences against the kit's own check: listed in the pull request.
- R4 Try 4 wording; R5 the times 3 is now a row of fold boxes he fills step by step; R6 the graph is 4 rows high; R7 the chart has two wrong-jump extras and new rules (5, 11, 17, 23 replaces 3, 7, 11, 15).
- Also: Who's right is start 5, add 2 (15 vs 17); near-miss reasons on Tries 1-3; learn 4 shows 11 + 4 and 11 + 5; Try 1 says "more bulbs than the one before"; Try 5 names Yanky; chart tell lines name the slip.

## Review round 2 (coordinator) and fixes
- 1: Try 5 is an equal-groups bar model with a picture of the 9 sheets (a bar graph cannot reach 27 in the kit); learn 3 is ten frames (Ezra doubles his links), in the sukkah setting.
- 2: the hop is gone; Try 3 is a falling bar graph he builds (25, 20, 15, 10, 5).
- 3: two columns start at 5; extras 4, 12, 20, 24 and "Even, then all odd".
- 4: check How boxes fixed in packs/MathMore.html, TL_PACKS line updated.
- 5: learn 3's story is now short (one rule line); Try 3 has its story in story: and a short rule line, so both are full size on a phone.
- 6: learn 1 fits (a worked number line, no tall timeline).
- Also: Try 1 say and setting; learn 4 shows adding even and adding odd; "After 3 folds is the 4th number."; write min 2 and ones place; "thirds" is now "3 equal parts". The kit's timeline said "event"; it is no longer used.

- Round 3 (final): no required fixes, scores 4-5. Small fixes after it: three 11-word sentences shortened; Yanky's folding tied to the sukkah (paper snowflakes). Learn 3 is ten frames (Ezra doubles his links), Try 3 is falling cookie bars (25, 20, 15, 10, 5), Try 5 is an equal-groups bar model (9 layers, 3 times as many).
