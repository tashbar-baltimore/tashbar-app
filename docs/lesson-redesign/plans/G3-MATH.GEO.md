# G3-MATH.GEO: Grade 3 four-sided shapes (MATH.GEO.L04.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving."
**One line:** a Grade 3 boy DRAWS quadrilaterals on dots, FINDS equal sides by their tick marks, BUILDS the "what each shape needs" chart, SORTS tiles, DRAWS a square the kit checks, BUILDS the bar model for the trim all around a rhombus, and WRITES why a square is a rectangle.

## Read this first
- **Where it lives (master prompt 4.2):** `src/U_G3_MATH_GEO.html` only. `L('MATH.GEO.L04.01', ...)` replaces the old lesson in `src/OneBiteDataMath.html` (left untouched). The lesson comes off `tests/quality-baseline.json`.
- **Why now:** the row was released because it needs the polygon kind (KIT-WISHLIST 16). Polygon is DONE (2026-11-29).
- **Skill (3.G.1):** shapes in different groups can share attributes (4 sides); rhombuses, rectangles and squares are quadrilaterals; a square is both a rhombus and a rectangle; some quadrilaterals are none of these. The check questions also ask for all 4 sides of a rhombus.
- **Before it:** Gr 2 `MATH.GEO.L03.01` (count sides and corners; a square by its two rules). **After it:** Gr 4 `MATH.GEO.L05.01` (angles).
- **Band B23:** a move (the L corner), no "tap the reason" needed.

## The plan

| | **L04.01** |
|---|---|
| **What an expert does** | Checks two things, separately: are all the sides equal (tick marks, or measure)? Are all the corners square (an L, or a page corner)? Names the shape by what it has, so a square passes both tests and gets both names. |
| **Method** | Discovery and building. Hook: three different tiles share one name. I do / we do in LEARN (draw one, find equal ticks, test corners with the L, build the needs chart), you do in TRY IT (help partly hidden). Concrete drawn shapes with math marks, then words. Retrieval: Gr 2 sides and corners. |
| **Style** | `workshop` (Zeidy and Shmuel cut paper shapes for the sukkah). |
| **Setting (A7)** | Zeidy cuts paper shapes for the sukkah; Shmuel helps; Avi, his friend, has a wrong idea. |
| **Hook** | `puzzle`; three drawn paper shapes: a square, a long rectangle, a slanted rhombus. t "Zeidy cuts three paper shapes for the sukkah." q "Zeidy says they share one name. Why?" Guess buttons: 4 straight sides / 4 equal sides / 4 square corners (each wrong one is true of two tiles only, so he must check all three). pay "Each one has *4 straight sides*. Each one is a *quadrilateral*!" |
| **Learn 1** | "A *quadrilateral* is any shape with 4 straight sides." `polygon` want quadrilateral, 5 x 4 dots. say "Draw a tile with 4 straight sides." |
| **Learn 2** | "A *rectangle* has 4 corners just like a page." Picture: two drawn rectangles with the corner boxes. `cloze` "Look at the little boxes in these corners. A box means a ___ corner." (square / pointy / round). how: make an L with your thumb and finger; hold it to a corner with a box. This teaches the box mark before any screen uses it. |
| **Learn 3** | "A *rhombus* has 4 *equal sides*. Same ticks mean same length." `findall` of 6 drawn, marked tiles (square, rhombus, rectangle, kite, turned square, trapezoid); find the 3 with 4 equal sides: the square, the rhombus and the turned square. Discovery: squares count too. The kite, rectangle and trapezoid have SOME equal ticks (the honest traps). |
| **Learn 4** | "A *square* has both: equal sides and square corners." Move: trace a square in the air, say "same" on each side and "L" at each corner. `organizer` compare, cols Rhombus / Square / Rectangle, rows Sides / Corners; cards "all 4 sides equal", "equal sides, like a rhombus", "sides do not have to be equal", "corners do not have to be square", "square corners, like a rectangle", "all 4 corners square". He builds "a square is both" in the middle column. |
| **Try 1** `sort` | "The leftover paper shapes." Bins Rhombus / Rectangle / Neither; cards: rhombus, long rectangle, wide rectangle, kite, trapezoid, uneven 4-sided tile (all drawn with marks). The "not either" bin is 3.G.1's "quadrilaterals that are none of these". |
| **Try 2** `polygon` | "Zeidy needs one more shape for the middle." Draw a square on 5 x 5 dots. The kit refuses a shape without 4 square corners or with unequal sides, and says which. |
| **Try 3** `barmodel` times | Picture: the marked rhombus. "Shmuel's paper shape is a rhombus. One side is 6 cm long. Zeidy glues gold ribbon on all 4 sides. How many cm of ribbon?" (one side only, as in the check question: he must use "4 equal sides") He picks Equal groups, places 6 and 4, picks ×, types 24. |
| **Try 4** `write` (the mistake, used well) | Picture: the marked square. Avi says: "A square is not a rectangle. It is not long." Starter "A square is a rectangle because ..."; the key is the square-corners idea. |
| **Done** | "A square is a *rhombus* and a *rectangle* at the same time!" |
| **Real making (R2_REAL)** | organizer, barmodel, write (3). Also drawn: 2 polygon screens. |
| **Judging screens** | 0 (Avi's idea is answered by writing, not by tapping "right or wrong"). |
| **New words** | quadrilateral, rhombus, equal sides, square corners (each a *key word* on its card). |

## Checks
- Read-aloud: every sentence is 10 words or fewer on learn cards; the hook lines are 12 or fewer.
- Capped list: no hop, no order strip, no tiles. One sort in the whole lesson. Wrapper words: none.
- Pattern check (PATTERNS.md): no Who's right, no Mistake Detective, no word-tile sentence, no plain choice question in Try it.
- 8 mistakes: every screen with a text shows its text; no answer printed on screen (findall's count shows how many, not which); the turned square, kite and trapezoid make the findall honest; no slot name gives its card.

## Which check question each part teaches (GEN in `packs/MathMore.html`, 3 branches)
- "Which shape has 4 equal sides and 4 square corners / 4 square corners, but the sides are not all equal / 4 equal sides, but the corners are not square / 3 straight sides?": learn 1-4, Try 1.
- "Is every square a rectangle / rectangle a square / square a rhombus / rhombus a square?": learn 2 (squares have 4 equal sides), learn 4 (the chart's exact words), Try 4.
- "A rhombus has one side N cm long. How long are all 4 sides together?": Try 3.
- **Help for the check questions:** the old help gave the multiplication to do ("8 × 4"). The unit file's step maker shows the way without the numbers, for every branch.
- **Check pictures:** the pack drew emoji (🔷 for "rhombus" is really a turned square; ▬ reads as a minus sign), and with no picture the app adds word pictures (a long thin ▭ beside 🟥, which hints "rectangles are long"). The check page shows text only, so the unit file blanks the picture and the words carry the question.

## Reviews
Fresh reviewers, the strict brief, the pictures of every screen.

| Round | Goal | Method | Progression | Thinking | Mistakes | Age/words | Taught then asked | Correct | Warm | Variety/making | Visuals | Fun |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 4 | 3 | 3 | 3 | 3 | 3 | **2** | **2** | 4 | 3 | 3 | 3 |
| 2 | 4 | 3 | 3 | 3 | 4 | 3 | 3 | 4 | 4 | 3 | 4 | 3 |

**Round 1 must-fix, done:** the check questions' 🔷 "rhombus" (a turned square) and ▬; the "needs" chart had cards that are not needs; the corner box was used before it was taught; the bar model gave every side (now one side, like the check).
**Round 2 must-fix, done (not scored again):** learn 2 printed its own answer ("square corners" beside "a ___ corner"): the card now says "4 corners just like a page"; the word pictures on "Is every rectangle a square?" hinted "No": blanked; the chart now has a Square column, so he builds "both"; the bar model's help says why it is equal groups (the kit takes one model); the write keys take "corners that are square" and "square ones"; the hook's wrong choices are now true of two tiles, so he must look at all three; "slanted" became "pointy"; the hand move now traces a square.
**Kept, with the reason:** two dot-drawing screens (learn 1 any quadrilateral, Try 2 a square the kit checks); the gate allows it (kinds differ inside Try it), and drawing the square is the strongest proof of "both". The triangle and two-choice check branches are the pack's generator (a shared file); listed for the coordinator.

## Bored-boy test
A fresh agent "who did this week's Grade 3 math lessons" (MATH.MEAS.L04, PV.L04.01, STAT.L04.01, ALG.L04.01) compared them with this lesson. What was in this lesson's data, and what I did:
- Fifth "notice" hook in a row: now `puzzle`.
- Floor tiles and a porch again (MEAS.L04.01 tiled Bubby's kitchen, with the same 🏠): now Zeidy's paper shapes for the sukkah, with ✂️.
- "Tap every ..." find-all wording: now "Find each shape with 4 equal sides."
- A "wrong claim, then write why" screen at the end, like ALG: the write screen is now Try 2, not the last one.
- The help steps ended "Then tap or type your answer." like ALG: changed.
- The done line followed the "do X, check Y" pattern: now "A square is a rhombus and a rectangle at the same time!"
- Kept: the bar model, the chart and the sort are the kit's real making kinds (the shapes and the questions differ); the air-trace move acts out this lesson's own two rules. The step dots, pop-ups and check layout are the app's frame.
