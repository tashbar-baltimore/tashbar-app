# G4-MATH.MEAS: Grade 4 measurement (MATH.MEAS.L05.01-.02), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... not so much judging. Constant variety."
**The one-line check for this unit:** a Grade 4 boy BUILDS a conversion chart and sees each row grow by the same amount, MULTIPLIES by how many small units fit in one big one, ADDS the extras, and for a rectangle asks "inside or around?" before he uses length × width or 2 lengths + 2 widths, and WORKS BACKWARD to a missing side.

## Read this first
- **Order:** the boy's order is the id order (.01 convert units, .02 area and perimeter formulas). Both live in `src/U_G4_MATH_MEAS.html` (master prompt 4.2). The old versions in `src/OneBiteDataMath2.html` stay untouched; the unit file replaces them.
- **Standards (CCSS Grade 4):** 4.MD.1 (relative sizes of units in one system; conversion tables: km, m, cm; kg, g; lb, oz; l, ml; hr, min, sec; ft, in, yd), 4.MD.2 (word problems with measures, mixed units), 4.MD.3 (area and perimeter formulas for rectangles, including a missing side).
- **Check questions** (`packs/MathMore.html`, `L5['MATH.MEAS.L05.01']` and `['MATH.MEAS.L05.02']`). I read every branch:
  - .01 branch 0: `n big = ? small` over 10 unit pairs (feet/inches 12, yards/feet 3, hours/minutes 60, minutes/seconds 60, kilograms/grams, kilometers/meters, liters/milliliters 1,000, pounds/ounces 16, meters/centimeters 100, yards/inches 36). Branch 1: `n big r small = ? small` (mixed units). Branch 2: a shiur of h hours and m minutes, in minutes.
  - .02 branch 0 area, 1 perimeter (rectangles up to 25 long), 2 width from area and length, 3 width from perimeter and length, 4 area of a square.
  - One right typed whole number each; the answer is never printed; each item brings its own "How to do it" steps that show the way, not the number. **One was unfair:** .02 branch 2 divided by lengths up to 25 (391 ÷ 23 is Grade 5). Fixed in its own small pull request #823 (length 4-9).
- **Kit:** balance, organizer, barmodel and write (all DONE this week) are the real making screens; area (DONE) covers and multiplies. No missing kind is needed. No hop, no order strip, no tiles.
- **Grade 4 (E45):** "tap the reason" (`why:`) on 2 Try it screens in each lesson; no song or move (A8).

## The plan (as built, after the plan review)

| | **.01** Change Units | **.02** Area and Perimeter Formulas |
|---|---|---|
| **What a person with the skill does** | Knows how many small units fit in one big unit; makes a chart (1 yard 3 feet, 2 yards 6 feet ...); multiplies; adds the extra small units (keeping zeros: 2 km 45 m = 2,045 m); checks that the small-unit number came out bigger | Asks "inside or around?"; area = length × width; perimeter = 2 lengths + 2 widths; works backward from the area or the perimeter to a missing side |
| **Method** | Concrete (a rope on a 36-inch line; real weights on a scale), picture (a chart he fills, a bar model), then the numbers; worked row shown first (I do), chart (we do), then alone | Cover with squares, then the formula (retrieval of Grade 3 area by rows); a worked picture of the edge; then he plans real sukkahs and works backward |
| **Style** | `discover` (he fills the chart and finds the pattern: multiply) | `workshop` (he plans the yeshiva sukkah and real family sukkahs) |
| **Setting** | a Sunday helping in Zaidy Abittan's hardware store (rope, paint, nails, a sale, a spool of wire) | the yeshiva sukkah and two boys' family sukkahs: schach mats on top, a paper chain around |
| **Hook** | `puzzle`, no buttons, 🪢: 2 yards of rope, a tape that shows only feet | `compare`, 3 buttons, 🌿: Plan A 8 by 6, Plan B 10 by 4; which needs more schach mats? (A; both need 28 feet of chain) |
| **Learn** | 1 picture: the 36-inch line · 2 organizer compare: the rope chart (24 inches is the tell) · 3 picture: Zaidy's chart of 10 unit facts (table model) · 4 cloze with a bottle: 2 liters = ___ milliliters | 1 area: cover the 6 by 4 table top, then its equation · 2 picture: the 6 by 4 rectangle, edge lit · 3 Who's right: the chain around a 7 by 3 table (21 is the area) |
| **Try it** | 1 balance: two 1-pound weights; bags of nails in ounces balance them (why) · 2 write: a sale of 3 hours 20 minutes in minutes (320 is the trap) · 3 barmodel join: a spool of 2 kilometers 45 meters, in meters (245 is the mistake; why) | 1 organizer compare: area and perimeter of Ezra's 9 by 7 sukkah and Dovid's 6 by 6 square, numbers only (16 and 12 are tells; why) · 2 barmodel times: mats cover 42 square feet, 7 feet long, how wide? (why) · 3 write: chain of 30 feet around, 9 feet long, how wide? |
| **Real making (A4)** | balance, write, barmodel (+ organizer in learn) | organizer, barmodel, write (+ area in learn) |
| **New kit kinds used** | balance, organizer, barmodel, write | organizer, barmodel, write, area |
| **Judging** | none | Who's right (area vs perimeter: the heart of this skill) |
| **Retrieval** | Grade 3 liters, grams, kilograms (L04.05) in the chart and the paint; × facts | Grade 3 area by rows (L04.02) in learn 1; perimeter around (L04.03) in learn 2 |
| **Move or chant** | none (Grade 4) | none (Grade 4) |
| **New words (Gr 4: at most 3)** | *ounces*, *milliliters*, *kilometer* (each on the chart with its big unit; milliliters with the 1-liter bottle) | none (*length*, *width*, *area*, *perimeter* are Grade 3 words) |

Every text is in `src/U_G4_MATH_MEAS.html` exactly as the boy sees it (the plan's first draft texts were changed by the review below).

## Checks before review
- **Read-aloud check (A3, a Grade 4 boy reading alone):** new words *ounces*, *milliliters*, *kilometer* (3, each taught on the chart; milliliters with a bottle and a cloze). *convert* was dropped for "change". *schach* is known to every frum boy; *Abittan* is a name. No school words.
- **Capped list (A5), both orders:** no hop, no order strip, no tiles; no kind twice inside a lesson; sort/match none. Judging 0 and 1. Styles differ; hook kinds differ; a button hook only in .02; first Try it differs (balance, organizer); Try it orders differ (balance write barmodel; organizer barmodel write). Theme words: none. Who's right in 1 of 2.
- **Pattern check (PATTERNS.md):** no storymap; barmodel in both for two different jobs (2,000 + 45 meters; a missing side); one balance (barely used so far).

## Which check question each part teaches
- **.01** branch 0 (n big = ? small, 10 unit pairs): learn 1-3 (the line, the chart, Zaidy's chart of all ten facts), learn 4 (liters to milliliters), Try 1 (pounds to ounces). Branch 1 (mixed units, with zeros for the 1,000 units): Try 3 (2 kilometers 45 meters = 2,045). Branch 2 (hours and minutes): Try 2 (3 hours 20 minutes; the 100 trap).
- **.02** branch 0 (area): learn 1, Try 1. Branch 1 (perimeter): learn 2, learn 3, Try 1. Branch 2 (width from area): Try 2 (and the generator now divides by a one-digit length, pull request #823). Branch 3 (width from perimeter): Try 3. Branch 4 (square area): Try 1 (Dovid's square sukkah).

## Reviews
**Plan review (fresh agent): not ready; every answer key right.** Required, all fixed: the bar model story lacked the 3 (kit refusal); organizer twice in .01 (now learn only; Try it uses balance); the pipe "chain" was two inputs to one box (gone; mixed units now on a bar model with a zero placeholder, 2 km 45 m = 2,045 m, which branch 1 asks and nothing taught); 4 new words (convert dropped; milliliters taught with a bottle); .02 check branch 2 divided by 2-digit numbers (#823); the 21 trap caught correct working (dropped). Should, fixed: the cloze no longer copies its card; the find-all (judging in disguise) is gone; the reason question reworded; model sentences 10 words or fewer; one instruction per NOW strip; units off the .02 chart cards (the row is not given away); Plan B 10 by 4 (12 by 2 is too narrow to sit in); the 7 by 3 is a table. Not changed: no rectangle picture on .02 Try 2 and 3 (the bar model is the picture; the write screen holds only text).
