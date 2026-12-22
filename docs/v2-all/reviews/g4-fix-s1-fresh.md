# G4-FIX S1 rebuild: fresh review (nine lessons)

Fresh reviewer (did not write this work). 2026-12-22. Commit 76e318dac.

## How I checked
- Read every item maker in grid5, mul5b, add5, sub5, div5b, mul5c, div5a, mul5a (g4-math) and div6b (g5-math), and reasoned through every random draw (decoys distinct, carries/trades/remainders, quotient zeros, rounding). Hand-checked every fixed number (teach, together, big moment, oops, mixed).
- Read `PV.workOn` and the `mul2` / `qr` / `ldiv` / `col it.on` paths in `v2/app/stage/pv.js`.
- Robot play, all nine (`v2/tests/g2-math-pv.js`, G2ONLY, G2SHOTS): every lesson reaches Done at 1366 (3 stars) and 390 with misses (2 stars), 0 fails.
- Looked at about 30 screenshots (scale 1): practice, big moment and check at 1366 for every lesson; finished work on the scene at 1366 (ldiv 3 and 4 digits, mul2, col with trades); grid5 and sub5 at 390.
- Scored against `docs/LESSON-STAGE.md` section 0 (Khan Academy level, plain words) and the S1 rule. Traditional column methods only: kept everywhere.

## Scores

| Lesson | Correct | Feel | Scene | Words | Pictures | Result |
|---|---|---|---|---|---|---|
| g4 grid5 | 5 | 4 | 5 | 4 | 4 | PASS |
| g4 mul5b | 5 | 3 | 2 | 4 | 3 | NOT AT THE BAR |
| g4 add5 | 5 | 4 | 4 | 3 | 3 | PASS |
| g4 sub5 | 5 | 4 | 4 | 3 | 2 | NOT AT THE BAR |
| g4 div5b | 5 | 4 | 3 | 4 | 2 | NOT AT THE BAR |
| g5 div6b | 5 | 4 | 3 | 4 | 2 | NOT AT THE BAR |
| g4 mul5c | 5 | 3 | 3 | 3 | 2 | NOT AT THE BAR |
| g4 div5a | 5 | 4 | 3 | 4 | 3 | PASS |
| g4 mul5a | 5 | 3 | 3 | 4 | 4 | PASS |

No wrong answer found in any lesson.

## Findings

### Shared (affects several lessons)
MUST-FIX
1. **Work on the scene shrinks until it cannot be read at 1366** (`stage/pv.js` `PV.workOn`, and the `col it.on` path). The box is a fixed % of a scene that is only about 616 × 347 px at 1366 (with about 200 px of empty card under it), and the work is scaled down with no lower limit as rows are added. Seen: div6b 3,965 ÷ 38 finished work digits about 7 px (`div6b-1366-044`); div5b 6,917 ÷ 6 products about 9 px (`div5b-1366-046`); sub5 trade row (6 9 9 9 11) about 8 px with the crossed-out top digits barely visible (`sub5-1366-048`). The phone (card) layout is now easier to read than the Chromebook one. Fix: give scene lessons a taller scene at 1366 (use the empty space under the picture), and in `PV.workOn` / `.pv-oncol` set a floor (for example scale 0.8, digits 14 px or more); when the work would go below it, grow the box or keep the work in the card for that item.
2. **mul2 rows overflow their frame** (`pv.js` mul2 kind, `.mul2t`): 4-digit rows (4,860, 1,480, 5,238) run past the underline; on the tally board (`overflow` of `.pv-onwork`) the total is cut off: "5,23" shows for 5,238 (`mul5c-1366-048`). Fix: size `.mul2t` to the longest row (total) before `PV.workOn` measures it.

SHOULD-FIX
- The big moment leaves the scene in every lesson but grid5: `G4.bigHead` puts a thumbnail in the header and the work goes back in the plain card (add5 "the account sheet" is not on the account sheet; mul5a's big items have no `box: BOARD`, against the handoff note). Pass `on`/`box` (and `act: true`) to the big-moment items so the most important moment happens on the picture.
- The "sheet / list / board" is a translucent white card floated over the picture (div5b, div6b, div5a, mul5c), often over hands or boxes; only add5 (the real chart sheet) and sub5 (the fund board) sit on a thing in the picture. Move the boxes to a real surface or add a drawn paper/board edge.

### g4 grid5: PASS
SHOULD-FIX
1. At 390 the axis numbers are about 7 px (`grid5-390-045`); bump the label size on narrow screens.

### g4 mul5b: NOT AT THE BAR
MUST-FIX
1. Scene 2: the work does not happen on the scene. Every `mcol` item is still in the card; the supply room is a backdrop with pencils added. Put the column work on an order slip on the counter (`mcol` with `it.on`, as add5 does with `col`), at least for the practice, check and big-moment `I.col` items.
SHOULD-FIX
2. Grower label "Boxes packed" but what grows is pencils on the counter (`PV.run` grower). Make them match (label "Pencils counted", or grow boxes on the cart).

### g4 add5: PASS
SHOULD-FIX
1. Big moment `ACC`: "All four shops" is the 3rd job, then come Pikesville, Owings Mills and an online shop (seven shops). Reorder (pairs first, then "All four shops" last) or rename. "Add: All four shops." reads oddly; say "Add the sales of all four shops."
2. Carries on the sheet are about 9 px (`add5-1366-047`); covered by shared MUST-FIX 1.

### g4 sub5: NOT AT THE BAR
MUST-FIX
1. Pictures 2: the trade digits (the heart of "across zeros") are about 8 px on the fund board at 1366 (`BOARD = [70.5, 22, 96.5, 60]`). Use a taller box on the board (e.g. most of the white panel) plus shared MUST-FIX 1.
SHOULD-FIX
2. Big moment `WK`: "raised" goes 63,482, 78,095, 90,407, 99,052, then 30,006 in Week 5 (the fund drops). Make Week 5 a new goal or keep the amounts rising.
3. The answer shows a leading 0 (05,493 for 70,001 − 64,508, `sub5-1366-048`); do not ask for or show a leading 0.

### g4 div5b: NOT AT THE BAR
MUST-FIX
1. Pictures 2: 4-digit long divisions (`I.four`, Level 3 and check) shrink to about 9 px products on `LIST` (`div5b-1366-046`). Shared MUST-FIX 1.
SHOULD-FIX
2. Hook: "4 classes share them the same." Say "share them equally" or "each get the same number".

### g5 div6b: NOT AT THE BAR
MUST-FIX
1. Pictures 2: the order sheet `SHEET = [26, 57, 76, 88]` is 31% tall; a finished 4-digit ÷ 2-digit is about 7 px and cannot be read (`div6b-1366-044`). Use a much taller box plus shared MUST-FIX 1.
SHOULD-FIX
2. The growing "boxes" (`g4-bake-box-top`) read as white cups at that size; use a side view of a closed box or a bigger size.

### g4 mul5c: NOT AT THE BAR
MUST-FIX
1. Pictures 2: the total is cut off on the tally board ("5,23" for 5,238, `mul5c-1366-048`). Shared MUST-FIX 2.
SHOULD-FIX
2. `I.row1` why says "carry 0" when the ones product is under 10 (a%10 = 2, o = 3); either draw so it carries or drop "carry 0".
3. Hook: "23 rows, 14 trees each"; big moment: "Row A has 23 trees, 14 apples each". Use one story.
4. Row 2 and estimate items are plain 3-choice picks off the scene (Feel 3); fine to keep one, but `I.row2` could be typed on the board.

### g4 div5a: PASS
SHOULD-FIX
1. Tens-and-hundreds items now ask "R 0" (`I.zeros`): writing "R 0" for an exact division is not the usual way; let the remainder box accept blank or say once "Nothing left: R 0".

### g4 mul5a: PASS
SHOULD-FIX
1. Feel 3: in every `two` item the first step is "which sign?" and it is always ×, right after the story line already says "7 × 3, then × 10". It becomes a tap. Pre-fill the × signs (or drop the story line after Level 1) so every tap is a real answer.
2. Big moment items have no `box: BOARD` / `act: true`, so the five bus orders are in the plain card.
