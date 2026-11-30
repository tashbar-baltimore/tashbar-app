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
| **What a person with the skill does** | Cuts pieces smaller to make equal fractions, makes the bottoms the same, then compares tops | Counts wholes as groups of the bottom number; multiplies to go improper, divides to go mixed; subtracts wholes and parts | Sees a dime as a tenth and a cent as a hundredth; changes tenths to hundredths; reads two decimal places |
| **Style / setting** | `discover` · two kugels on Shabbos | `build` · Pinchas's challah flour | `mission` · the class tzedakah pushka count |
| **Hook** | `guess`, 3 buttons (3/4 or 5/8) | `riddle`, no buttons (9 quarter cups) | `compare`, 2 buttons (0.9 or 0.36) |
| **Learn** | fbar: eighths cover 3/4 · findall: equal to 3/4 · cloze: same top · Who's right: different bottoms | cloze: 9/4 in whole cups (cup bars) · organizer chain: 3 5/6 to sixths · storymap: 11/4 to mixed · tiles: subtract | coins: 0.4 in dimes · cloze: 4/10 = 40/100 · storymap: fraction to decimal |
| **Try it** | storymap: 5/6 vs 3/4 in twelfths (why) · tiles: slices in order (why) · write: why Mendy is wrong | match: mixed to improper (why) · findall: every way to write what is left (why) · write: how to turn 11/3 into a mixed number | findall: equal to 0.3 (why) · tiles: amounts in order (why) · write: the total of two pushkas |
| **Real making** | fbar, storymap, write | organizer, storymap, write | storymap, write (+ coins) |
| **Judging** | one Who's right | none | none |

## Every text, written out (generated from the lesson data)

### MATH.FRAC.L05.01 (`discover`)
- today: "Make the bottoms the same, then compare"
- hook (`guess`, pic 🥘): t "Two kugels, the same size. Avi eats 3/4 of one. Ari eats 5/8 of the other." q "Who ate more kugel?" o Ari / Avi / The same. pay "Avi! 3/4 is the same as *6/8*. That beats 5/8."
- learn 1: t "Cut each piece in two. The amount stays the *same*." act `fbar` {eq:[3, 4], d:8, win:3/4 = 6/8. Top and bottom × 2.}. say "Shade eighths until they cover 3/4." how "Your bar is cut in eighths.,How many eighths cover one fourth?"
- learn 2: t "*Equal* fractions: times top and bottom by the *same* number." act `findall` q "Fractions on the kugel cards." {grid:[6/8, 9/12, 6/7, 12/16, 3/8, 15/20], find:[6/8, 9/12, 12/16, 15/20], findSay:fraction equal to 3/4}. say "Tap every fraction equal to 3/4." how "Divide its top by 3 and its bottom by 4.,Same answer both times? It is equal."
- learn 3: t "Same *top*? The smaller bottom has *bigger* pieces." m kpic "{type:kpic,p:[bar:1,1,1,1,1*3,bar:1,1,1,1,1,1,1,1*3]}" act `cloze` t "3/5 is ___ 3/8." {o:[more than, less than, equal to], a:more than}. say "Pick the words that compare 3/5 and 3/8." how "Both have 3 pieces.,Which pieces are bigger: fifths or eighths?"
- learn 4: Who's right: q "2/3 ☐ 3/5: which sign goes in the box?" Tzvi: <, because 3 and 5 are bigger · Binyamin: >, because 10/15 beats 9/15 (right: Binyamin). why "Big numbers are not big pieces. Make the *bottoms* the same."
- Try 1: `storymap` q "5/6 ☐ 3/4" {slots:[5/6 in twelfths, 3/4 in twelfths, The sign], cards:[10/12, 9/12, 5/6 > 3/4], extra:[5/12, 5/6 < 3/4], why:{q:Why change both to twelfths?, o:[To compare pieces of the same size, Because 12 is a big number, Because the tops must match], a:To compare pieces of the same size}}. say "Make both fractions twelfths. Then pick the sign." how "6 × 2 = 12. 4 × 3 = 12.,Times the top by the same number."
- Try 2: `tiles` q "Four kugel slices from Shabbos lunch." {w:[3/8, 1/2, 5/8, 3/4], why:{q:Why is 5/8 less than 3/4?, o:[3/4 = 6/8,  and 6 beats 5, 8 is bigger than 4, 5 is bigger than 3], a:3/4 = 6/8,  and 6 beats 5}}. say "Put the slices in order, smallest first." how "Make them all eighths.,1/2 is 4/8. 3/4 is 6/8."
- Try 3: `write` q "Mendy says 2/5 is more than 1/2, because 5 is big." {sentence:true, caps:true, min:5, max:20, keys:[{w:[less, smaller, not more, 4/10, 5/10, tenths, half], neg:false, tip:Make both tenths,  or compare with half.}], model:Two fifths make 4 tenths. One half makes 5 tenths. So it is less.}. say "Write why Mendy is wrong. Use the same bottoms." how "Make both fractions tenths.,Which top is bigger?"
- done: "Make the *bottoms* the same. Then the bigger top wins."

### MATH.FRAC.L05.03 (`build`)
- today: "Switch mixed and improper fractions, then subtract"
- hook (`riddle`, pic 🥣): t "Pinchas fills a 1/4 cup scoop with flour 9 times." q "How many cups of flour is that?" (no buttons). pay "*9/4* cups: 2 whole cups and 1/4 more. That is *2 1/4*!"
- learn 1: t "Each *whole* cup holds 4 fourths." m kpic "{type:kpic,p:[bar:1,1,1,1*4,bar:1,1,1,1*4,bar:1,1,1,1*1]}" act `cloze` t "9/4 = ___ whole cups and 1/4 more" {o:[2, 9, 4], a:2}. say "Pick how many whole cups 9/4 makes." how "Each whole cup is 4 fourths.,How many fours fit in 9?"
- learn 2: t "Mixed to *improper*: wholes × bottom, then add the top." act `organizer` q "Pinchas needs 3 5/6 cups of water in sixths." {shape:chain, slots:[Wholes × bottom, Add the top, Keep the bottom], join:then, cards:[3 × 6 = 18, 18 + 5 = 23, 23/6], extra:[3 + 5 = 8], tell:{3 + 5 = 8:Multiply the wholes first. Each whole is 6 sixths.}}. say "Build the steps that turn 3 5/6 into sixths." how "Multiply first.,Then add the top. The bottom stays."
- learn 3: t "Improper to *mixed*: divide the top by the bottom." act `storymap` q "11/4 = ?" {slots:[11 ÷ 4 =, Whole cups, Fourths left, Mixed number], cards:[2 R3, 2, 3/4, 2 3/4], extra:[3 R1, 3 1/4]}. say "Turn 11/4 into a mixed number." how "How many fours fit in 11?,The leftover is the new top."
- learn 4: t "Subtract: *wholes* from wholes, *parts* from parts." act `tiles` q "Pinchas had 7 3/5 cups of flour. He used 5 2/5 cups." {w:[7 − 5 = 2, 3/5 − 2/5 = 1/5, left: 2 1/5], extra:[3/5 − 2/5 = 1/10, left: 12]}. say "Build the steps to find what is left." how "Take the wholes first.,Then the fifths. The bottom stays 5."
- Try 1: `match` q "Bubby’s recipe cards." {pairs:[[1 3/4, 7/4], [2 1/4, 9/4], [5 1/4, 21/4], [3 1/4, 13/4]], why:{q:Why is 3 1/4 = 13/4?, o:[3 × 4 + 1 = 13, 3 + 1 + 4 = 8, 3 × 1 = 3], a:3 × 4 + 1 = 13}}. say "Match each mixed number to its improper fraction." how "Wholes × 4, then add the top."
- Try 2: `findall` q "Pinchas had 5 3/4 cups. He used 2 1/4 cups." {grid:[3 2/4, 3 1/2, 14/4, 7/2, 3 3/4, 8/4], find:[3 2/4, 3 1/2, 14/4, 7/2], findSay:way to write what is left, why:{q:Why is 14/4 the same as 3 2/4?, o:[3 × 4 + 2 = 14, 14 − 4 = 10, 3 + 2 + 4 = 9], a:3 × 4 + 2 = 14}}. say "Tap every way to write the flour that is left." how "Subtract wholes, then fourths."
- Try 3: `write` q "Yossi asks how to turn 11/3 into a mixed number." {sentence:true, caps:true, min:6, max:22, keys:[{w:[divide, divided, groups, fit, fits], neg:false, tip:Tell what you do first: divide.}, {w:[2/3, remainder, left, leftover], neg:false, tip:Tell what happens to the leftover.}], model:Divide 11 by 3. That makes three wholes,  with two thirds left over.}. say "Write the steps for Yossi, with the answer." how "Divide the top by the bottom.,Use the leftover as the new top."
- done: "Multiply to go *improper*. Divide to go *mixed*."

### MATH.FRAC.L05.04 (`mission`)
- today: "Turn tenths into hundredths, like dimes into cents"
- hook (`compare`, pic 🪙): t "Yonah has 0.9 of a dollar. Eli has 0.36 of a dollar." q "Who has more money?" o Eli / Yonah. pay "Yonah! 0.9 is *90 cents*. 0.36 is only 36 cents."
- learn 1: t "A *dime* is one *tenth* of a dollar: 0.1." act `coins` {total:40, coins:[d]}. say "Put 0.4 of a dollar in the pushka, in dimes." how "0.4 is 4 tenths.,Each dime is one tenth."
- learn 2: t "One tenth is *10 hundredths*. A dime is 10 cents." act `cloze` t "4/10 = ___/100" {o:[40, 4, 400], a:40}. say "Pick the hundredths that equal 4 tenths." how "4 dimes is how many cents?,Times the top and bottom by 10."
- learn 3: t "*Hundredths* take two places after the point." act `storymap` q "Labels for the pushka count." {slots:[73/100, 9/100, 30/100], cards:[0.73, 0.09, 0.30], extra:[0.9, 7.3]}. say "Put each decimal under its fraction." how "Hundredths fill two places.,9 cents is not 90 cents."
- Try 1: `findall` q "Cards from the pushka count." {grid:[3/10, 30/100, 0.3, 0.03, 3/100, 0.30, 33/100, 0.33], find:[3/10, 30/100, 0.3, 0.30], findSay:number equal to 0.3, why:{q:Why is 0.03 not equal to 0.3?, o:[0.03 is 3 cents. 0.3 is 30 cents., 0.03 has more digits,  so it is more, They are the same], a:0.03 is 3 cents. 0.3 is 30 cents.}}. say "Tap every number equal to 0.3." how "0.3 is 3 dimes.,How many cents is that?"
- Try 2: `tiles` q "Money in four pushkas." {w:[0.09, 0.3, 0.36, 0.9], why:{q:Why is 0.3 more than 0.09?, o:[30 cents beats 9 cents, 9 is more than 3, 0.09 has more digits], a:30 cents beats 9 cents}}. say "Put the amounts in order, smallest first." how "Think in cents."
- Try 3: `write` q "Shmuel’s pushka has 3/10 of a dollar. Reuven’s has 39/100." {sentence:true, min:4, max:22, keys:[{w:[69/100, 0.69, 69 cents, 69], neg:false, tip:Find the total: change tenths to hundredths first.}], model:Change 3/10 to 30 hundredths,  add 39,  and the total is 69/100.}. say "Write the total of both pushkas, and how you found it." how "Change 3/10 to hundredths.,Then add the tops."
- done: "*Tenths* are dimes. *Hundredths* are cents. 4/10 = 40/100."

## Variety check
| | .01 | .03 | .04 |
|---|---|---|---|
| style | discover | build | mission |
| hook / buttons | guess / 3 | riddle / none | compare / 2 |
| first Try it | storymap | match | findall |
| Try it order | storymap tiles write | match findall write | findall tiles write |

- Three styles, three hook kinds; button hooks never two in a row and the right answer is never the first button; no activity kind twice inside a lesson; one Who's right in the unit.

## Which check question each part teaches
- **.01** which fraction equals a given one: learn 1 (bars), learn 2 (find all equal); which sign: learn 3 (same top), the Who's right and Try 1 (same bottoms), Try 2 (order), Try 3 (explain).
- **.03** mixed to improper: learn 2, Try 1; improper to mixed: learn 1, learn 3, Try 3; subtracting mixed numbers: learn 4, Try 2.
- **.04** tenths to hundredths: learn 1-2; hundredths to decimals: learn 3; comparing decimals: the hook, Try 1-2; adding tenths and hundredths: Try 3.

## Visual support
`docs/visual-plans/MATH.FRAC.L05.md`.

## Reviews
(filled in after the review rounds)
