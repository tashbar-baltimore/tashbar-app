# G4-FIX S1 rebuild: second fresh review (seven lessons)

Fresh reviewer (did not write this work). 2026-12-22. Commit 26897c80c.

## How I checked
- Read every item maker in g4-math mul5b, sub5, div5b, mul5c, adec5, shp5 and g5-math div6b, and worked through every random draw: carries and trades, zeros in the quotient, remainders, rounding, the decimal `col` path with `it.dp` (`stage/pv.js`), the money stories (which side is added or taken away), and in shp5 every shape's side lengths against its labels, every right angle, every line of symmetry and every decoy fold line (checked by coordinates).
- Read the `PV.ON_MIN` floor in `PV.workOn` and the `col it.on` path, and the leading-0 fix in `col`.
- Robot play of all seven (`v2/tests/g2-math-pv.js`, G2ONLY, G2SHOTS): every lesson reaches Done at 1366 (3 stars) and at 390 with misses (2 stars). 0 fails.
- Looked at about 25 screens: the longest practice problems near the end of practice at 1366 (div5b 3,742 ÷ 8, div6b 2,878 ÷ 14, sub5 715,311 − 466,465, mul5c 96 × 52, mul5b 1,023 × 3, adec5 money stories), the check, big moments, the shp5 Done screen, and adec5 and shp5 at 390.
- Standard: `docs/LESSON-STAGE.md` section 0, CLAUDE.md "Khan Academy level ... IRONCLAD" and "Plain words, every word". Traditional column methods only.

## Scores

| Lesson | Correct | Feel | Scene | Words | Pictures | Result |
|---|---|---|---|---|---|---|
| g4 mul5b | 5 | 4 | 4 | 4 | 4 | PASS |
| g4 sub5 | 5 | 4 | 4 | 4 | 3 | PASS |
| g4 div5b | 5 | 4 | 3 | 4 | 4 | PASS |
| g5 div6b | 5 | 4 | 3 | 4 | 4 | PASS |
| g4 mul5c | 5 | 3 | 3 | 3 | 4 | PASS |
| g4 adec5 | 5 | 4 | 3 | 4 | 3 | PASS |
| g4 shp5 | 5 | 4 | 3 | 4 | 4 | PASS |

No wrong answer in any lesson. No score below 3. The first review's must-fixes are fixed: the work on the picture at 1366 now stays at about 17-24 px digits (div5b, div6b, sub5) and grows its box when it would shrink. The mul2 total fits (4,992 shows whole on the tally board). mul5b's columns are on an order slip on the counter. sub5 no longer shows a leading 0.

## Findings

### Shared
MUST-FIX: none.
SHOULD-FIX
1. The big moment still leaves the scene in every lesson (`G4.bigHead`: a small picture at the top, and the work goes back in the plain card, e.g. `div5b-1366-060-big`, `adec5-1366-062-big`, `shp5-1366-070-big`). The most important moment should happen on the picture: pass `on` (and `act: true`) to the big-moment items.
2. The "sheet / list / board" in div5b, div6b, mul5c and adec5 is still a see-through white card floating over the picture (over the shelves, the table and boxes, the sky, the shop window). Only sub5 (the fund board) and mul5b (the slip on the counter) sit on a real thing. Add a paper or board edge, or move the box onto a surface in the picture.
3. `col` subtraction: once a digit is traded, the old top digit is struck out in light gray at about 11 px (`sub5-1366-050`: 715,311 becomes almost unreadable). On a phone, the struck digits shrink next to the point (`adec5-390-055`: "2.⁷⁵"). Draw struck digits darker and full size.

### g4 mul5b: PASS
SHOULD-FIX
1. The pencils (`grows.at`, 4 rows of 6 at y 88-99%) lie half off the front edge of the counter at 1366. Move them up a little, onto the counter top.

### g4 sub5: PASS
SHOULD-FIX
1. Pictures 3: see shared 3. In the trade lesson, the student must be able to read the number he started from.

### g4 div5b: PASS
SHOULD-FIX
1. The hook still says "4 classes share them the same." Say "4 classes share them equally" or "Each of 4 classes gets the same number."

### g5 div6b: PASS
SHOULD-FIX
1. The order sheet sits over the boys' hands and the front boxes. The wrapped boxes that grow along the front are hidden behind the sheet while it is open (`div6b-1366-044`). Move the sheet up or the boxes to the side.

### g4 mul5c: PASS
SHOULD-FIX
1. `I.row1` why still says "carry 0" when the ones product is under 10 (e.g. 32 × 3: "2 × 3 = 6: write 6, carry 0"). Drop "carry 0" in that case, or draw so the ones always carry.
2. Feel 3: the row 2 and estimate items are 3-choice picks off the board. `I.row2` could be typed on the tally board instead.
3. The scene is a stock photo of barrels. The "tally board" is a floating card in the sky (shared 2).

### g4 adec5: PASS
SHOULD-FIX
1. Pictures 3: in the `col` kind with `it.dp`, the decimal point is drawn by `.cc.pt::after` (pv.css line 649). In finished rows and in the card it sits at the middle of the line, so it looks like a times dot (`adec5-1366-055`, `adec5-1366-062-big`: "2·8 8"). There is also a wider gap before the hundredths column, so "11.00" reads as "11.0  0". In the lesson about lining up points, set the point on the baseline in every row and keep the column spacing even.
2. Story 'more': "How much more is the dreidel?" Say "How much more does the dreidel cost?"
3. `I.line` why: when the first number is the 2-place one, it reads "14.56 is 14.56." Say the 1-place number's version ("1.5 is 1.50").
4. The price sheet is a floating card over the shop window and the blank hanging sign (`RCPT`). Putting it on the hanging sign, made bigger, would put the work on a real thing in the shop.

### g4 shp5: PASS
SHOULD-FIX
1. Scene 3: every act (fold lines, parallel sides, sorting) happens in cards beside the street picture. The picture is a backdrop, and the kites grow in it. Acceptable with the kites, but the window, awning and kite could be the cards' shapes (crops of the scene).
2. The sort item (`A.sides`) is 1,084 px tall at 1366 × 768 (`shp5-1366-032`): the Scalene pile and Check are below the fold. Put the three piles in one row, or make the triangle cards smaller.
3. Side labels touch the triangle sides at the top corner ("4 cm" on the isosceles and equilateral cards, `sh()` label offset). Push the labels out a little more.
4. Big moment: "The shul sign is a triangle" and "The low roof" are not in the street picture. Use things that are in it, or say "a sign" without pointing to the picture.
5. Mixed review `624 × 3` why ("600 × 3 = 1,800. 24 × 3 = 72.") is breaking apart, not the column way. Say it the column way (4 × 3 = 12: write 2, carry 1 ...).
