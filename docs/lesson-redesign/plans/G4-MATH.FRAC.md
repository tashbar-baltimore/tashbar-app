# G4-MATH.FRAC: Grade 4 fractions (MATH.FRAC.L05.01, .03, .04), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Constant variety."
**The one-line check:** a Grade 4 boy SHADES bars to see that 3/4 = 6/8, BUILDS the same bottoms to compare, BUILDS the steps between mixed numbers and improper fractions, PUTS dimes in a pushka to see tenths and hundredths, and EXPLAINS in writing; the three lessons feel different.

## Read this first
- **Rows:** the board's 3 lessons (.01, .03, .04; .02 has no One Bite lesson yet). Order: the id order. All three were Round 1 new shape in `src/OneBiteDataMath2.html` (`N(...)`); Round 2 replaces them from the unit file `src/U_G4_MATH_FRAC.html`.
- **Check questions:** generators (equal fractions and signs; mixed and improper, subtracting mixed numbers; tenths to hundredths, decimals, comparing). All answer keys checked over many draws: right. Their help boxes are the shared ones in `packs/HowToDo.html` (unchanged here).
- **Band E45:** "tap the reason" on 2 Try it screens in every lesson; no song needed.
- **Kit kinds:** fbar (equal), coins, organizer chain, storymap, write, findall, cloze, tiles, match. All DONE.

## The plan
| | **.01** Equal and compare | **.03** Mixed and improper | **.04** Tenths and hundredths |
|---|---|---|---|
| **What a person with the skill does** | Cuts pieces smaller to make equal fractions, makes the bottoms the same (multiplies the two bottoms when nothing easier fits), then compares tops | Counts wholes as groups of the bottom number; multiplies to go improper, divides to go mixed; adds and subtracts wholes and parts | Sees a dime as a tenth and a cent as a hundredth; changes tenths to hundredths; places and compares decimals |
| **Style / setting** | `discover` · Avi and Ari paint two fences at day camp | `build` · Pinchas's challah flour and a 1/4 cup scoop | `mission` · the class tzedakah pushka count |
| **Hook** | `guess`, 3 buttons (3/4 or 5/8; right answer not first) | `riddle`, no buttons (9 quarter cups) | `mystery`, no buttons (0.5 of a dollar or 5 cents) |
| **Learn** | fbar: eighths cover 3/4 · findall: equal to 2/3 · cloze: same top (bars) · Who's right: multiply the bottoms | cloze: 9/4 in whole cups (cup bars) · organizer chain: 3 5/6 to sixths · storymap: 13/4 to mixed (bars) · evidence: the first wrong step in Avi's addition | coins: 0.6 in dimes · cloze: 6/10 = 60/100 (bar) · storymap: fraction to decimal · organizer chain: 3/10 + 25/100 |
| **Try it** | storymap: 3/7 vs 2/5 with a bottom of 35 (why) · match: signs with =, <, > (why) · write: why Mendy is wrong | match: mixed to improper (why) · findall: every way to write what is left (why) · write: how to turn 11/3 into a mixed number | findall: equal to 0.3 (why) · numberline: 0.37 and 0.4 on a hundredths line, then compare (why) · write: the total of two pushkas, and how |
| **Real making** | fbar, storymap, write | organizer, storymap, write | storymap, organizer, numberline, write (+ coins) |
| **Judging** | one Who's right | none (the evidence step is finding an error in work) | none |

- No activity kind twice inside a lesson; tiles and order strips: none; the chain organizer at most once per lesson.

## Every text, written out (generated from the lesson data)
### MATH.FRAC.L05.01 (`discover`)
- today: "Make the bottoms the same, then compare"
- hook (`guess`, pic 🖌️): t "Two fences, the same length. Avi paints 3/4 of his. Ari paints 5/8." q "Who painted more?" o Ari / Avi / The same. pay "Avi! 3/4 is the same as *6/8*. That beats 5/8."
- learn 1: t "Cut each piece in two. The amount stays the *same*." act `fbar` {eq:[3, 4], d:8, win:3/4 = 6/8. Top and bottom × 2.}. say "Shade eighths until they cover 3/4." how "Your bar is cut in eighths.,How many eighths cover one fourth?"
- learn 2: t "*Equal* fractions: times top and bottom by the *same* number." act `findall` q "Paint cans in the camp shed are marked." {grid:[4/6, 6/9, 6/8, 8/12, 3/9, 10/15], find:[4/6, 6/9, 8/12, 10/15], findSay:fraction equal to 2/3}. say "Tap every fraction equal to 2/3." how "Divide its top by 2 and its bottom by 3.,Same answer both times? It is equal."
- learn 3: t "Same *top*? The smaller bottom has *bigger* pieces." m kpic "{type:kpic,p:[bar:1,1,1,1,1*3,bar:1,1,1,1,1,1,1,1*3]}" act `cloze` t "3/5 is ___ 3/8." {o:[more than, less than, equal to], a:more than}. say "Pick the words that compare 3/5 and 3/8." how "Both have 3 pieces.,Which pieces are bigger: fifths or eighths?"
- learn 4: Who's right: q "2/3 ☐ 3/5: which sign goes in the box?" Tzvi: <, because 3 and 5 are bigger · Binyamin: >, because 10/15 beats 9/15 (right: Binyamin). why "Big numbers are not big pieces. No easy match? Multiply the *bottoms*: 3 × 5."
- Try 1: `storymap` q "3/7 ☐ 2/5" {slots:[3/7 as ?/35, 2/5 as ?/35, The sign], cards:[15/35, 14/35, 3/7 > 2/5], extra:[6/35, 3/7 < 2/5], why:{q:Why give both a bottom of 35?, o:[To compare pieces of the same size, Because 35 is a big number, Because the tops must match], a:To compare pieces of the same size}}. say "Give both fractions a bottom of 35. Then pick the sign." how "No easy match? Multiply the two bottoms.,Times each top by the same number as its bottom."
- Try 2: `match` q "Signs for the camp paint chart." {pairs:[[2/4 ☐ 1/2, =], [3/8 ☐ 1/2, <], [5/6 ☐ 2/3, >]], why:{q:Why is 2/4 = 1/2?, o:[1/2 with top and bottom × 2 is 2/4, 4 is bigger than 2, Their bottoms are different], a:1/2 with top and bottom × 2 is 2/4}}. say "Match each pair to its sign." how "Make the bottoms the same.,After that, are the tops the same too? Then the sign is =."
- Try 3: `write` q "Mendy says 2/5 is more than 1/2, because 5 is big." {sentence:true, caps:true, min:5, max:20, keys:[{w:[less, smaller, lower, fewer], neg:false, tip:Say if 2/5 is more or less than 1/2.}, {w:[4/10, 5/10, tenths, tenth, 8/20, 10/20, twentieths, 2/4, same bottom, same bottoms], neg:false, tip:Show it with the same bottoms,  like tenths.}], model:Two fifths make 4 tenths. One half makes 5 tenths. So it is less.}. say "Write why Mendy is wrong. Use the same bottoms." how "Make both fractions tenths.,Which top is bigger?"
- done: "Make the *bottoms* the same. Then the bigger top wins."

### MATH.FRAC.L05.03 (`build`)
- today: "Switch mixed and improper fractions, then subtract"
- hook (`riddle`, pic 🥣): t "Pinchas fills a 1/4 cup scoop with flour 9 times." q "How many cups of flour is that?" (no buttons). pay "*9/4* cups! Now find out how many whole cups that is."
- learn 1: t "Each *whole* cup holds 4 fourths." m kpic "{type:kpic,p:[bar:1,1,1,1*4,bar:1,1,1,1*4,bar:1,1,1,1*1]}" act `cloze` t "9/4 = ___ whole cups and 1/4 more" {o:[2, 9, 4], a:2}. say "Pick how many whole cups 9/4 makes." how "Each whole cup is 4 fourths.,How many fours fit in 9?"
- learn 2: t "Mixed to *improper*: wholes × bottom, then add the top." act `organizer` q "Write 3 5/6 cups as sixths." {shape:chain, slots:[Wholes × bottom, Add the top, Keep the bottom], join:then, cards:[3 × 6 = 18, 18 + 5 = 23, 23/6], extra:[3 + 5 = 8], tell:{3 + 5 = 8:Multiply the wholes first. Each whole is 6 sixths.}}. say "Build the steps that turn 3 5/6 into sixths." how "Multiply first.,Then add the top. The bottom stays."
- learn 3: t "Improper to *mixed*: divide the top by the bottom." m kpic "{type:kpic,p:[bar:1,1,1,1*4,bar:1,1,1,1*4,bar:1,1,1,1*4,bar:1,1,1,1*1]}" act `storymap` q "13/4 = ?" {slots:[13 ÷ 4 =, Whole cups, Leftover,  as a fraction, Mixed number], cards:[3 R1, 3, 1/4, 3 1/4], extra:[4 R1, 1 3/4]}. say "Turn 13/4 into a mixed number." how "How many fours fit in 13?,The leftover is the new top."
- learn 4: t "Add or subtract: *wholes* with wholes, *parts* with parts." act `evidence` q "Avi added the flour: 2 2/8 + 2 5/8." {p:[Wholes: 2 + 2 = 4, Eighths: 2/8 + 5/8 = 7/16, Answer: 4 7/16], a:1, look:the first step with a mistake}. say "Tap the first step where Avi went wrong." how "Check each step on its own.,When you add eighths, what happens to the tops?"
- Try 1: `match` q "Pinchas’s recipe notes." {pairs:[[3 1/2, 7/2], [3 3/4, 15/4], [2 5/6, 17/6], [4 2/3, 14/3]], why:{q:Why is 3 1/2 = 7/2,  not 4/2?, o:[3 wholes are 6 halves,  plus 1 more, 3 + 1 = 4, Halves cannot be added], a:3 wholes are 6 halves,  plus 1 more}}. say "Match each mixed number to its improper fraction." how "Wholes × bottom first.,Then add the top."
- Try 2: `findall` q "Pinchas had 5 3/4 cups. He used 2 1/4 cups." {grid:[3 2/4, 3 1/2, 14/4, 7/2, 3 3/4, 8/4], find:[3 2/4, 3 1/2, 14/4, 7/2], findSay:way to write what is left, why:{q:Why is 14/4 the same as 3 2/4?, o:[3 × 4 + 2 = 14, 14 − 4 = 10, 3 + 2 + 4 = 9], a:3 × 4 + 2 = 14}}. say "Tap every way to write the flour that is left." how "Subtract wholes, then fourths."
- Try 3: `write` q "Yossi asks how to turn 11/3 into a mixed number." {sentence:true, caps:true, min:6, max:22, keys:[{w:[divide, divided, groups, fit, fits, remainder, R2], neg:false, tip:Tell what you do first: divide.}, {w:[3 2/3, 3 and 2/3, 3 and two thirds, three and two thirds, three 2/3], neg:false, tip:Give the answer as a mixed number.}], model:Divide 11 by the bottom number. You get wholes and a remainder of two,  so 3 2/3.}. say "Write the steps for Yossi, with the answer." how "Divide the top by the bottom.,Use the leftover as the new top."
- done: "Multiply to go *improper*. Divide to go *mixed*."

### MATH.FRAC.L05.04 (`mission`)
- today: "Turn tenths into hundredths, like dimes into cents"
- hook (`mystery`, pic 🥨): t "A pretzel costs 0.5 of a dollar. Mordechai pays 5 cents." q "Why does the seller shake his head?" (no buttons). pay "0.5 of a dollar is *50 cents*! 5 cents is only 0.05."
- learn 1: t "A *dime* is one *tenth* of a dollar: 0.1." act `coins` {total:60, coins:[d]}. say "Put 0.6 of a dollar into the purse, in dimes." how "0.6 is 6 tenths.,Each dime is one tenth."
- learn 2: t "One tenth is *10 hundredths*. A dime is 10 cents." m fbar "{type:fbar,n:6,d:10}" act `cloze` t "6/10 = ___/100" {o:[60, 6, 600], a:60}. say "Pick the hundredths that equal 6 tenths." how "6 dimes is how many cents?,Times the top and bottom by 10."
- learn 3: t "A *decimal* shows hundredths in two places after the point." act `storymap` q "Labels for the pushka count." {slots:[73/100, 9/100, 30/100], cards:[0.73, 0.09, 0.30], extra:[0.9, 7.3]}. say "Put each decimal under its fraction." how "Hundredths fill two places after the point."
- learn 4: t "Add tenths and *hundredths*: make them all hundredths first." act `organizer` q "3/10 + 25/100 = ?" {shape:chain, slots:[Tenths to hundredths, Add the tops, As a decimal], join:then, cards:[3/10 = 30/100, 30/100 + 25/100 = 55/100, 0.55], extra:[3/10 + 25/100 = 28/110], tell:{3/10 + 25/100 = 28/110:Tenths and hundredths are different sizes. Change the tenths first.}}. say "Build the steps to add 3/10 and 25/100." how "Change 3/10 to hundredths first.,Then add the tops."
- Try 1: `findall` q "Cards from the pushka count." {grid:[3/10, 30/100, 0.03, 3/100, 0.30, 33/100, 0.33, 300/100], find:[3/10, 30/100, 0.30], findSay:number equal to 0.3, why:{q:Why is 0.03 not equal to 0.3?, o:[0.03 is 3 cents. 0.3 is 30 cents., 0.03 has more digits,  so it is more, They are the same], a:0.03 is 3 cents. 0.3 is 30 cents.}}. say "Tap every number equal to 0.3." how "0.3 is 3 dimes.,How many cents is that?"
- Try 2: `numberline` q "Dovi’s pushka has 0.37 of a dollar. Eli’s has 0.4 of a dollar." {from:0.3, to:0.45, step:0.01, show:[0.35], pts:[0.37, 0.4], names:[Dovi, Eli], then:compare, why:{q:Why is 0.4 more than 0.37?, o:[0.4 is 40 cents,  more than 37 cents, 37 is more than 4, 0.37 has more digits], a:0.4 is 40 cents,  more than 37 cents}}. say "Put 0.37 and 0.4 on the line. Then compare." how "Each space is 0.01, one cent.,How many cents is 0.4?"
- Try 3: `write` q "Shmuel’s pushka has 3/10 of a dollar. Reuven’s has 39/100." {sentence:true, caps:true, min:4, max:22, keys:[{w:[69/100, 0.69, 69 cents, 69], neg:false, tip:Find the total.}, {w:[30/100, 30, 0.30, hundredths, tenths, dimes, cents, change, changed], neg:false, tip:Tell how: change the tenths to hundredths.}], model:Change 3/10 to 30 hundredths,  add 39,  and the total is 69/100.}. say "Write the total of both pushkas, and how you found it." how "Change 3/10 to hundredths.,Then add the tops."
- done: "*Tenths* are dimes. *Hundredths* are cents. 6/10 = 60/100."

## Variety check
| | .01 | .03 | .04 |
|---|---|---|---|
| style | discover | build | mission |
| hook / buttons | guess / 3 | riddle / none | mystery / none |
| first Try it | storymap | match | findall |
| Try it order | storymap match write | match findall write | findall numberline write |

- Three styles, three hook kinds; a button hook never two in a row and its right answer is never the first button; no Try it order repeats; one Who's right in the unit.

## Which check question each part teaches
- **.01** which fraction equals a given one: learn 1 (bars), learn 2 (find all equal to 2/3); which sign (including = and bottoms like 7 and 8): learn 3 (same top), the Who's right (multiply the bottoms), Try 1 (a bottom of 35), Try 2 (=, <, >), Try 3 (explain).
- **.03** mixed to improper: learn 2, Try 1; improper to mixed: learn 1, learn 3, Try 3; adding mixed numbers: learn 4 (the first wrong step); subtracting mixed numbers: Try 2.
- **.04** tenths to hundredths: learn 1-2; hundredths to decimals: learn 3; adding tenths and hundredths: learn 4, Try 3; comparing decimals of different lengths: Try 2 (0.37 and 0.4 on a hundredths line).
- Check help boxes: the two that printed the worked answer (.01 signs, .04 hundredths to decimals) were fixed in their own pull request (tashbar-baltimore/tashbar-app#824, merged).

## Visual support
`docs/visual-plans/MATH.FRAC.L05.md`.

## Reviews
Fresh reviewers only (none wrote the lessons). Lesson review: 3 rounds (the cap). Bored-boy test: 1 fresh agent (these three lessons plus Grade 3 measurement and Grade 3 writing).

| Round | .01 | .03 | .04 | What was fixed |
|---|---|---|---|---|
| 1 | lowest 3 | lowest 2 | lowest 3 | a pan picture that did not look kosher (now painting fences); unrelated bottoms and = taught; adding mixed numbers and the 3 1/2 = 4/2 mistake; bars on the divide screen; a worked tenths plus hundredths step; "purse" wording; stricter write checks; two shared help boxes fixed in #824 |
| 2 | lowest 3 | lowest 2 | lowest 2 | the bar picture matched the sum; "the first wrong step"; one judging screen in .03; the hook no longer prints the next answer; 0.37 and 0.4 on a hundredths number line; money written as 0.5 of a dollar |
| 3 | lowest 3 | lowest 3 | lowest 3 | fair same-bottom keys; 13/4 instead of 11/4 again; 6/10 instead of 4/10 again; a shorter hundredths line |

Round 3 scores (points 1-11, then Fun): .01 4 4 4 4 4 3 4 3 3 4 4 · 3; .03 4 4 4 4 4 4 3 4 4 4 3 · 3; .04 4 4 4 3 4 4 4 4 4 4 3 · 4. No wrong answer key in any round (every lesson key and every generator branch solved by each reviewer).

Bored-boy test: fixed in the lessons: the second "who has more" hook (now a mystery), the same ordering strip in two lessons (now a number line), food and kitchen settings everywhere (.01 now paints fences), "Bubby's recipe cards" filler. Player-wide (not lesson data): the same two-panel layout, A/B/C check cards with emoji word tiles ("box" for the ☐ sign), streak and "+$" banners, the same LEVEL CLEAR screen.
