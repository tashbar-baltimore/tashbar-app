# G4-MATH.ALG: Grade 4 patterns from a rule (MATH.ALG.L05.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. No repetition, no routine, not so much judging."
**The one-line check (CgIntent):** "Follow a rule ('start at 3, add 4') to make a pattern, then find hidden features the rule never said, like all odd numbers."

## Read this first
- One lesson. Round 1 version: `N('MATH.ALG.L05.01', ...)` in `src/OneBiteDataMath2.html` (old shape `B[...]` above it). The Round 2 version lives only in `src/U_G4_MATH_ALG.html` (`L()`), which loads last and replaces it. No shared data file, pack or TL_PACKS line is touched. Not on `tests/quality-baseline.json`.
- **Check questions** come from the generator in `packs/MathMore.html` ('MATH.ALG.L05.01', 5 branches), read in full:
  - (0) typed: "Rule: start at s (1-15), add a (2-9). What is the 5th-8th number?"
  - (1) typed: "Rule: start at 1-4, multiply by 2 or 3. What is the 4th-6th number?" (up to 972)
  - (2) tap: "Rule: start at s, add a. Which is true?" All odd / All even / They switch between odd and even.
  - (3) tap: "Pattern: s, s+a, s+2a, s+3a, ... What is the rule?" Add a / Add a+1 / Multiply by a / Add s.
  - (4) typed: "Rule: start at 40-100, subtract 2-8. What is the 4th-7th number?"
  All fair: one right answer each, nothing printed, typed answers are whole numbers. No fix needed. Their "How to do it" lines are generated per question, so a `HOW()` (exact text) cannot replace them; the generator's own lines show the way (write the numbers, count each one) without the number.
- **Kit (A4):** balance (DONE 2026-11-29, listed for MATH.ALG), organizer (chain and compare), graph (bar), write: all newly DONE. Blocks and one hop as well.

## Keep and fix from Round 1
Kept: the hook (will 50 ever come?), the off-by-one "Who's right?" (the heart of "the 6th number"), the odd/even three cases, the "tap the reason" questions.
Fixed: "Mistake Detective" and the mistake cloze are gone (judging is now 1 screen); the hop was twice (learn and Try): now once; sort, match and two clozes (multiple choice in disguise) became making screens (chain, chart, balance, graph, write, blocks); one real setting (the sukkah) instead of none.

## The plan
| | **MATH.ALG.L05.01 The sukkah chain** |
|---|---|
| Skill | Follow an add, subtract or multiply rule to the Nth number; find a rule from a pattern; name a feature the rule never said (all odd, all even, switching) and say why (4.OA.5) |
| What an expert does | Writes the numbers one by one, counting places (the start is the 1st, so the Nth is N-1 jumps away); finds the rule as the jump between neighbours and checks it on the next pair; looks down the list for what stays the same (odd, even, last digit) and explains it (odd + even stays odd; adding an odd number flips) |
| Method (A2) | Concrete, then picture, then numbers: paper links, phone calls, folded layers, pairs of links (concrete); a timeline of days, a bar graph, a chart (picture); then the bare rule (numbers). I do: days 1 and 2 are on the timeline; the 1st bar is built. We do: guided learn cards, help open. You do: Try it, help fading. Worked example, then a gap. Feedback with the picture (hints on the timeline, tell lines on the graph and chart) |
| Style | `discover` |
| Setting (A7), all true to life | The weeks before Sukkos: Ezra (Sefardi) builds a paper chain, adding 4 links each day before Sukkos (the hook asks "if he keeps adding 4"; no claim it reaches 50 before Yom Tov). A phone chain about the siyum (the Rebbe calls 2 boys, each calls 2 more). Saba hangs light strings and sets out chairs (5 at the head table, each long table adds 10). Ima bakes 60 cookies; guests eat 8 a night. Yanky (Ashkenazi) folds paper in thirds: 1, 3, 9, 27 layers (true for real folding). Pinchas and Nissim in the Who's right |
| Hook | `predict`, the big link 🔗, three buttons. t "Ezra makes a paper chain for the sukkah. It starts with *3* links. Each day before Sukkos, he adds *4*." q "If he keeps adding 4, will it ever have exactly 50?" o Yes / No / Can't tell yet. pay "*No!* It goes 47, then 51. Every number is *odd*, and 50 is even." |
| Learn 1 (timeline, making) | t "A *rule* tells how to get the next number." Start "Ezra starts the chain", Day 1 to Day 5 with "then" arrows, end "Sukkos begins". Shown: Day 1 "3 links", Day 2 "7 links". He places "11 links" (Day 3) and "19 links" (Day 5); Day 4 stays empty, so putting them in size order (19 on Day 4) fails: he must use the rule. Hints: "Day 2 has 7 links. Add 4 for the next day." / "Count on by 4, one day at a time. Skip no day." say "Put each chain on its day. One day stays empty." how "Day 1 is the start." / "Add 4 for each new day." |
| Learn 2 (Who's right, the one judging screen) | "Start at *5*, add 2. What is the *6th* number?" Pinchas 17 (the off-by-one) / Nissim 15 (right). why "5 is the *1st* number. The 6th is *5 jumps* later." |
| Learn 3 (graph bar, making) | t "Some rules *multiply*. Those patterns grow fast!" q "The Rebbe calls 2 boys about the siyum. Each boy then calls 2 more. Rule: start at 2, multiply by 2." Bars 1st/2nd/3rd round: 2 (shown), 4, 8; scale 2, so the graph is 4 rows high and fits a Chromebook screen. say "Build each bar: multiply the bar before by *2*." how "The 1st bar is the start: 2 boys." / "Times 2, not plus 2." tell: 2nd round "Multiply the round before by 2." 3rd round "Multiply by 2, not add 2." |
| Learn 4 (picture) | t "Pair up the links. *Odd* leaves one alone. Add 4: it stays alone, still *odd*. Add 5: it finds a partner!" Table: 11 = 🔗🔗 × 5, alone 1: odd · 11 + 4 = 15 = 🔗🔗 × 7, alone 1: odd · 11 + 5 = 16 = 🔗🔗 × 8, alone 0: even |
| Try 1 (balance, making) | story "Saba hangs strings of lights. Each string has more bulbs than the one before: 6, 14, 22, 30." find "What is the jump each time?" Scale 14 = 6 + ?; blocks 3, 5, 6, 10 (3 + 5 balances; 6 alone is the "Add s" mistake of check branch 3). say "Put the jump in the cup, so 6 balances 14." how "The next number is the one before, plus the jump." / "Make both sides weigh the same." Reason: "How do you know the rule is add 8?" The next jump is 8 too: 22 − 14 (right) / One jump is enough to know / The numbers are all even |
| Try 2 (organizer compare, making) | q "Three cousins each make a chain with a different rule." Columns Start 5, add 6 / Start 4, add 8 / Start 2, add 5; rows First four / Odd or even?; cards 5, 11, 17, 23 / 4, 12, 20, 28 / 2, 7, 12, 17 / All odd / All even / They switch; extras (right start, wrong jump) 5, 10, 15, 20 and 2, 7, 12, 22. Tell lines name his slip: "Those jumps are 5. Check each jump against the rule." / "The last jump there is 10, not 5. Check every jump." / "That list starts at 5. Which rule starts at 5?" (and 4, 2) / "Switch needs an odd jump. Is this jump odd?" / "All odd needs an odd start and an even jump." / "All even needs an even start and an even jump." say "Fill the chart: the first four numbers, then odd or even." how "Follow each rule four times. Check every jump." / "Mark each number odd or even." Reason: "Why does 'start 2, add 5' switch?" 5 is odd, so each jump flips it (right) / 2 is even, so it must switch / The jumps are big, so it switches |
| Try 3 (hop, land:true; the one capped screen) | story "Ima bakes 60 cookies for the sukkah. Guests eat 8 each night." find "Rule: start at 60, subtract 8. What is the 5th number?" Line 20 to 60 by 8s; 28 is right, 20 is the off-by-one. say "Tap where the 5th number lands." how "60 is the 1st number." / "Count the jumps you need, then hop back." Reason: "Why only 4 jumps for the 5th number?" 60 is already the 1st number (right) / Subtracting always takes one jump away / The 5th number is 5 jumps away |
| Try 4 (write, making) | q "Saba sets 5 chairs at the head table. Each long table adds 10 more. So far: 5, 15, 25, 35, 45 chairs." find "What else is true about every number?" One key, any of: odd, not even, none (of them) are even, end(s) in/with (a) 5 or five, 5 at the end, last digit (is) 5, ones digit is 5, multiple(s) of 5, count(ing) by 5 / 5s / fives, (all) have a 5 (tip "Look at the last digit of every number."). One trap: all even / are all even / they are even / all of them are even (tip "Look at the last digit: 5 is odd."). Model "They are all odd, because they all end in 5." say "Write one thing every number has. The rule never said it." how "Look at the last digit of each number." / "Odd or even? Write what you see." |
| Try 5 (storymap, making) | story "Yanky folds a paper in thirds, again and again. It starts as 1 layer. Each fold makes 3 times as many layers." find "How many layers after each fold?" Boxes After 1 fold / After 2 folds / After 3 folds: 3, 9, 27 layers; extras 6 layers (3 + 3) and 12 layers (9 + 3), the add-3 mistake. He builds every step, so the growth shows. say "Put the layers for each fold in its box." how "The start is 1 layer." / "Multiply by 3 for each fold, not add 3." |
| Done | "Follow the *rule*. The start is the *1st* number. Then look for what else is true!" |
| today / why | "Follow a rule, find a rule, spot what else is true" / "Sukkah decorations follow rules. A rule tells you what comes next." |
| Real making screens (A4) | 6: timeline, graph, balance, chart, write, storymap. NEW kinds used: balance, organizer, graph, write. Every kind is used once in the lesson |
| Visuals | the timeline of days, the growing bars, the pairs table, the balance with 14 = 6 + ?, the chart, the number line, the fold boxes |
| Retrieval | odd and even (Grade 2), subtraction as "the jump" |
| Judging | yes, one: the Who's right (the off-by-one is the heart of "the Nth number") |
| Move or chant (A8) | none (Grade 4) |
| New words (Grade 4, at most 3) | *rule* |

## Which check question each part teaches
- (0) add rule, Nth number: learn 1 (days on the timeline, one skipped), learn 2 (the start is the 1st), Try 2 (four numbers per rule), Done.
- (1) multiply rule, Nth number: learn 3 (times 2, built as bars), Try 5 (times 3, every step built; after 3 folds = the 4th number).
- (2) all odd / all even / switch: hook, learn 4 (pairs of links, adding 4 and adding 5), Try 2 (all three cases, with the reason), Try 4 (he names the feature himself).
- (3) find the rule: Try 1 (the jump on the balance, checked on the next pair; "add 6" is the "Add s" trap).
- (4) subtract rule, Nth number: Try 3 (back 8, the 5th is 4 jumps).

## Read-aloud check (A3, a Grade 4 boy reading alone)
Words he might stumble on: sukkah, Chol Hamoed (not on screen), Saba, Ima (everyday for a Tashbar boy); layers (the folded paper shows it); exactly; balances (the scale shows it); partner. All everyday Grade 4 words or shown by the picture. No school words. Every sentence 10 words or fewer (learn), 12 or fewer (hook); every say 12 words or fewer, starting with an action word, never a question.

## Capped list (A5) and pattern check (PATTERNS.md)
- Hop: 1 screen (Try 3), land:true; the number line is the skill there (subtracting the same jump). Only lesson of its unit.
- No order strip, no tiles, no sort or match, no barmodel, no chant, no move. One storymap (Try 5), used as a row of fold boxes, not a story.
- Hook with 3 guess buttons: the unit has one lesson, so never two in a row.
- Every activity kind once in the lesson (review round 1, R1: the chain organizer became a timeline).
- Theme words (code, secret, mission, detective, expert, challenge, level): none.
- First Try it: balance.

## Visual support
Patterns are steps a boy pictures; every question that depends on the list has the list built in front of him (chain, bars, chart, number line). Anchors: "1st night" is always the start box; the number line marks the start (60) and the end.

## Seen as a boy
`node tools/lesson-redesign/audit.js` at 1366x768 and 390x844: mastered, 0 page errors, 14 screens each. Pictures of learn 3 and every Try it screen: `docs/screens/G4-MATH.ALG/`. Learn 3's graph (4 rows) and its target fit a Chromebook screen; on a phone the example bar sits under the Check bar until he scrolls (the target slot shows). The timeline of learn 1 is taller than a Chromebook screen: the cards for Days 3-5 need a short scroll (the events sit above, as the kit draws them).

## Review round 1 (coordinator) and fixes
- R1 organizer twice: learn 1 is now a timeline with Day 4 left empty, so size order alone fails.
- R2 setting: chain built "each day before Sukkos"; hook says "if he keeps adding 4"; the made-up tripling stars became paper folded in thirds (1, 3, 9, 27); the doubling is a phone chain about the siyum; chairs are 5 at the head table plus 10 per long table.
- R3 write: add/plus 10 traps removed (they refused right answers); keys added (multiples of 5, count by 5s, ends in five, have a 5, not even, none are even). Bare "by 5s" is not a key ("they go up by 5s" is false). Tested 18 sentences against the kit's own check: listed in the pull request.
- R4 Try 4 wording; R5 the times 3 is now a row of fold boxes he fills step by step; R6 the graph is 4 rows high; R7 the chart has two wrong-jump extras and new rules (5, 11, 17, 23 replaces 3, 7, 11, 15).
- Also: Who's right is start 5, add 2 (15 vs 17); near-miss reasons on Tries 1-3; learn 4 shows 11 + 4 and 11 + 5; Try 1 says "more bulbs than the one before"; Try 5 names Yanky; chart tell lines name the slip.
