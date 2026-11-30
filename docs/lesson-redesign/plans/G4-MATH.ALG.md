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
| What an expert does | Writes the numbers one by one in a table, counting places (the start is the 1st, so the Nth is N-1 jumps away); finds the rule as the jump between neighbours and checks it on the next pair; looks down the list for what stays the same (odd, even, last digit) and explains it (odd + even stays odd; adding an odd number flips) |
| Method (A2) | Concrete, then picture, then numbers: paper links, folded layers and pairs of links (concrete), a chain of boxes, a bar graph and a chart (picture), then the bare rule (numbers). I do: the chain shows nights 1 and 2. We do: guided chain, graph with the 1st bar shown, help open. You do: Try it, help fading. Worked example, then a gap (the chain is half filled; the hop, the write and the blocks have nothing filled). Feedback with the picture (tell lines on the chain, graph and chart) |
| Style | `discover`: he follows rules, finds the jump, and discovers what the rule never said; the rule for it ("odd + even stays odd") gets its words at the end |
| Setting (A7) | Chol Hamoed in the sukkah: Ezra (Sefardi) and his cousin Yanky (Ashkenazi) make a paper chain and a folded paper star; Saba hangs lights and sets out chairs; Ima bakes cookies for the guests. Pinchas and Nissim in the Who's right |
| Hook | `predict`, look: the big link 🔗 and three buttons. t "Ezra makes a paper chain for the sukkah. It starts with *3* links. Each night he adds *4*." q "Will his chain ever have exactly 50 links?" o Yes / No / Can't tell yet. pay "*No!* It goes 47, then 51. Every number is *odd*, and 50 is even." |
| Learn 1 (organizer chain, making) | t "A *rule* tells how to get the next number." Five boxes 1st night ... 5th night joined by "+ 4" arrows; 3 links and 7 links shown (I do); cards 11, 15, 19 links, extra 18 and 20 links (tell: "Each night is exactly 4 more than the night before."). say "Put the links for each night in the chain." how "The 1st night is the start." / "Add 4 to the night before." |
| Learn 2 (Who's right, the one judging screen) | "Start at *6*, add 2. What is the *6th* number?" Pinchas 18 / Nissim 16 (right). why "6 is the *1st* number. The 6th is *5 jumps* later." |
| Learn 3 (graph bar, making) | t "Some rules *multiply*. Those patterns grow fast!" q "Yanky folds paper for a sukkah star. Rule: start at 1 layer, multiply by 2 each fold." Bars 1st-4th: 1 (shown), 2, 4, 8 layers. say "Build each bar: multiply the bar before by *2*." how "The 1st bar is the start: 1 layer." / "Times 2, not plus 2." tell: 2nd "One fold: 1 layer times 2." 3rd "Multiply the bar before by 2." 4th "Multiply the bar before by 2, not add 2." |
| Learn 4 (picture) | t "Pair up the links. *Odd* leaves one alone. Add 4: the lonely link stays *odd*. Add 5: it finds a partner!" m: 11 links in pairs, one alone |
| Try 1 (balance, making, NEW kit kind) | story "Saba hangs strings of lights. They have 6, 14, 22 and 30 bulbs." find "What does Saba add each time?" Scale 14 = 6 + ?; blocks 3, 5, 6, 10 (3 + 5 balances; 6 alone is the "Add s" mistake of check branch 3). say "Put the jump in the cup, so 6 balances 14." how "The next number is the one before, plus the jump." / "Make both sides weigh the same." Tap the reason: "How do you know the rule is add 8?" 22 − 14 is 8 too (right) / 6 is an even number / 30 is the biggest number |
| Try 2 (organizer compare, making) | q "Three cousins each make a chain with a different rule." Chart: columns Start 3, add 4 / Start 4, add 6 / Start 2, add 5; rows First four / Odd or even?; cards 3, 7, 11, 15 / 4, 10, 16, 22 / 2, 7, 12, 17 / All odd / All even / They switch. say "Fill the chart: the first four numbers, then odd or even." how "Follow each rule four times." / "Mark each number odd or even." tell: They switch "Adding an odd number flips odd and even." All odd "Odd plus an even number stays odd." All even "Even plus an even number stays even." Tap the reason: "Why does 'start 2, add 5' switch?" 5 is odd, so each jump flips it (right) / 2 is a small number / The numbers get bigger |
| Try 3 (hop, land:true; the one capped screen) | story "Ima bakes 60 cookies for the sukkah. Guests eat 8 each night." find "Rule: start at 60, subtract 8. What is the 5th number?" Number line 20 to 60 by 8s, he taps where it lands (28; 20 is the off-by-one). say "Tap where the 5th number lands." how "60 is the 1st number." / "Count the jumps you need, then hop back." Tap the reason: "Why only 4 jumps for the 5th number?" 60 is already the 1st number (right) / 8 is an even number / 60 is a big number |
| Try 4 (write, making) | q "Saba's rule for rows of chairs: start at 5, add 10. That makes 5, 15, 25, 35, 45." find "What is true about every number, that the rule never said?" Keys (one of): odd, end(s) in/with (a) 5, 5 at the end, last digit (is) 5, ones digit is 5 (tip "Look at the last digit of every number."). Traps: all even, are even, add 10, adds 10, plus 10 (tip "The rule says add 10. Find something it never said."). Model "They are all odd, because they all end in 5." say "Write one thing every number has. The rule never said it." how "Look at the last digit of each number." / "Odd or even? Write what you see." |
| Try 5 (blocks, making) | story "Ezra hangs 2 stars on the 1st night. Each night, he makes it 3 times as many." find "How many stars on the 4th night?" He builds 54 (2, 6, 18, 54). say "Build the 4th night's stars with tens and ones." how "The 1st night is the start: 2 stars." / "Multiply by 3 for each new night." |
| Done | "Follow the *rule*. The start is the *1st* number. Then look for what else is true!" |
| today / why | "Follow a rule, find a rule, spot what else is true" / "Sukkah decorations follow rules. A rule tells you what comes next." |
| Real making screens (A4) | 6: chain, graph, balance, chart, write, blocks. NEW kinds used: balance, organizer, graph, write |
| Visuals | the link chain with "+ 4" arrows, the growing bars (multiply grows fast), pairs of links (why odd stays odd), the balance with its number sentence 14 = 6 + ?, the chart, the number line |
| Retrieval | odd and even (Grade 2), subtraction as "the jump", building a 2-digit number with tens and ones |
| Judging | yes, one: the Who's right (the off-by-one is the heart of "the Nth number") |
| Move or chant (A8) | none (Grade 4) |
| New words (Grade 4, at most 3) | *rule*. (multiply, odd, even, pattern, layer are known by Grade 4) |

## Which check question each part teaches
- (0) add rule, Nth number: learn 1 (the chain by places), learn 2 (the start is the 1st), Try 1 and 2 (four numbers per rule), Done.
- (1) multiply rule, Nth number: learn 3 (times 2, built as bars), Try 5 (times 3, the 4th, built with blocks).
- (2) all odd / all even / switch: hook, learn 4 (pairs of links), Try 2 (all three cases in one chart, with the reason), Try 4 (he names the feature himself).
- (3) find the rule: Try 1 (the jump on the balance, checked on the next pair; "add 6" is the "Add s" trap).
- (4) subtract rule, Nth number: Try 3 (back 8, the 5th is 4 jumps).

## Read-aloud check (A3, a Grade 4 boy reading alone)
Words he might stumble on: sukkah, Chol Hamoed (not on screen), Saba, Ima (everyday for a Tashbar boy); layers (the folded paper shows it); exactly; balances (the scale shows it); partner. All everyday Grade 4 words or shown by the picture. No school words. Every sentence 10 words or fewer (learn), 12 or fewer (hook); every say 12 words or fewer, starting with an action word, never a question.

## Capped list (A5) and pattern check (PATTERNS.md)
- Hop: 1 screen (Try 3), land:true; the number line is the skill there (subtracting the same jump). Only lesson of its unit, so no "two in a row".
- No order strip, no tiles, no sort or match, no storymap, no barmodel (both capped habits), no chant, no move.
- Hook with 3 guess buttons: the unit has one lesson, so never two in a row. Look: a big object picture, not a scene.
- "Card left, tap-tiles right": only Try 3. The chain, the graph, the chart and the balance each give the work area to one big model.
- Theme words (code, secret, mission, detective, expert, challenge, level): none.
- First Try it: balance (PATTERNS "reach for": not used as a first Try it yet).
- The organizer kind appears twice (learn 1 chain, Try 2 compare chart): two different models that look and work differently (boxes joined by + 4 arrows; a 3 by 2 chart), as the graph kind did twice in G3-MATH.STAT. Every other kind is used once.

## Visual support
Patterns are steps a boy pictures; every question that depends on the list has the list built in front of him (chain, bars, chart, number line). Anchors: "1st night" is always the start box; the number line marks the start (60) and the end.

## Seen as a boy
`node tools/lesson-redesign/audit.js` at 1366x768 and 390x844: mastered, 0 page errors, 14 screens each. Pictures of every Try it screen (and learn 4): `docs/screens/G4-MATH.ALG/`. On a Chromebook the bar graph of learn 3 is taller than the screen (8 steps), so the boy scrolls a little to reach its bottom row and Check; the same on a phone for every tall model.
