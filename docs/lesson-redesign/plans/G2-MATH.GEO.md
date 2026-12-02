# G2-MATH.GEO: Grade 2 shapes, rows and columns (MATH.GEO.L03.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... a lot more colorful visuals ... no repetition, no routine, not so much judging. Boys learning and producing: building, explaining, solving."
**The one-line check for this unit:** a Grade 2 boy COUNTS the sides and corners of real drawn shapes, CRACKS the name code (tri, quad, penta, hexa), CHECKS a square by its two rules, and COUNTS a grid of squares ROW BY ROW; nothing is plain multiple choice.

The unit is one lesson. The boy's order and the id order are the same. Before it: Gr 1 `MATH.GEO.L02.01` "Shape rules" (sides and corners make a shape, not color or size) and Gr 2 `MATH.NUM.L03.02` (skip count by 5s). After it: `MATH.GEO.L04.01` (rhombus, rectangle, square).

## The picture gap, and the fix (in this pull request)
Today the lesson draws its shapes with emoji (⬠ ⬡ ▬ ◢). On a Chromebook they come out small, flat and different on every machine; a boy cannot count their sides, and the pentagon and hexagon look alike. A shape lesson needs shapes he can count.
**Fix:** two new picture codes in the kit's picture drawer (`OBK.pic` in `src/OneBiteKit.html`, next to the existing `bar:` and `pie:` codes), drawn in clean colored SVG:
- `shape:<name>`: big, thick-edged, colored shapes with a dot on every corner: `tri`, `sq`, `sqt` (a square turned on its point), `rect`, `rhomb` (a slanted rhombus, no square corners), `trap`, `kite`, `quad` (an uneven 4-sided shape), `pent`, `house` (a 5-sided "house" shape), `hex`, `hexL` (an L-shape: 6 sides). `#` after the name numbers the sides (`shape:pent#`). `!` draws the math marks: little boxes on square corners and tick marks on equal sides (`shape:sq!`). The spoken label is only "a shape", so it never says the answer.
- `grid:RxC`: a rectangle split into R rows and C columns of equal squares (R, C 1 to 6), one color per row so the rows pop.
Every activity that already draws pictures (findall, sort, count, the big picture over any activity, `kpic` picture cards, the THINK picture) can now show them. No new activity kind; nothing else in the kit changes. A test plays the lesson to mastered with these pictures.

## The plan

| | **L03.01** |
|---|---|
| **Skill** | Name a shape by counting its sides and corners (triangle 3, quadrilateral 4, pentagon 5, hexagon 6); tell a square by its two rules; count the squares in R rows and C columns |
| **What an expert does** | Puts a finger on one corner, goes around once counting sides, stops back at the start, then turns the count into the name with the code. Checks a square with BOTH rules, even when it is turned. Counts a grid row by row (skip count), not rows + columns |
| **Teaching method** | Discovery: the hook cracks the first code word; he finds that sides and corners always match; he finds that a turned square is still a square. I do (numbered pentagon) → we do (guided parts, sort, hop with "How to do it" showing) → you do (Try it, help hidden). Concrete picture → count → name. Retrieval of Gr 1 shape rules and Gr 2 skip counting |
| **Lesson style** | `discover` |
| **Hook kind and look** | `secret` · drawn triangle (`shape:tri`). t: "Shape names hide a *secret code*." q: "A *tri*cycle has 3 wheels. What could *tri* mean?" o: 3 / 2 / 10. pay: "*Tri* means 3! A *tri*angle has 3 sides. Let's crack the rest." |
| **Learn 1** (I do → we do; retrieval Gr 1 shape rules) | t: "A *side* is straight. A *corner* joins two sides." Picture: pentagon with its sides numbered 1-5 (`shape:pent#`); corners are dots, not numbered. Act `cloze`: "This shape has 5 sides and ___ corners." o 4 / 5 / 6, a 5. say: "Count the *corners*. Each corner is a dot." how: "Go around once. Count each dot. Sides and corners always match!" |
| **Learn 2** (the code; chant) | t: "*Penta* means 5. *Hexa* means 6." Chant: "Tri is 3, quad is 4, / penta 5, hexa 6! / Count the sides, then say the name!" Act `parts` on a drawn hexagon (`shape:hex`): q "Count the sides. Build the name." parts hexa + gon (roles prefix, root), extra penta, tri; mean "a shape with 6 sides". say: "Count the sides. Snap the *code* onto the name." how: "Count every side once. *Hexa* means 6. Then add gon." |
| **Learn 3** (square rules; discover the turned square) | t: "A *square*: 4 *equal sides*, 4 *square corners*." Picture `shape:sq!` (boxes on corners, ticks on sides). Act `sort`: bins Square / Not a square; cards: square (marks), turned square (marks), long rectangle (corner boxes, two tick kinds), slanted rhombus (equal ticks, no boxes). say: "Check *both* rules. Is it a square?" how: "Same tick marks? Equal sides. Little boxes? Square corners. Turned around still counts!" |
| **Learn 4** (rows and columns; retrieval skip counting) | t: "*Rows* go across. *Columns* go up and down." Picture `grid:3x4`. Act `hop` (land): q "3 rows, 4 columns", start 0, add 12, unit 4, line 0-16. say: "Hop one *row* at a time. Where do you land?" how: "4 columns means 4 squares in each row. Hop 4s, once for each row." |
| **Try it 1** `findall` (you do: quadrilateral) | Grid of 10 drawn shapes: square, pentagon, rectangle, triangle, rhombus, hexagon, trapezoid, kite, house, uneven 4-sided. Find the 6 quadrilaterals. say: "Tap every *quadrilateral*. Count the sides!" how: "*Quad* means 4. Count each shape's sides. Exactly 4? Tap it." The house (5) and hexagon (6) are the honest traps. |
| **Try it 2** `order` (he explains the expert's steps; the L-shape surprise) | Picture: L-shape (`shape:hexL`). q "Name this shape like a math expert." Steps: "Put a finger on one corner." / "Go around. Count each side." / "Stop back at that corner." / "6 sides in all." / "Hexa means 6: a hexagon!" say: "Put the expert's steps in *order*." how: "Start at a corner. Go all the way around. Then use the code." |
| **Try it 3** `hop` (land; you do) | q "Mendy puts rolls on the Shabbos tray: 4 rows, 5 columns." Picture `grid:4x5`. start 0, add 20, unit 5, line 0-30. say: "Hop one *row* at a time. How many rolls?" how: "5 columns means 5 rolls in each row. Skip count by 5s." |
| **Try it 4** `storymap` (row-by-row totals; the 3 + 5 trap) | q "Avraham hangs pictures on the sukkah wall: 3 rows, 5 columns." Picture `grid:3x5`. Boxes After row 1 / After row 2 / After row 3; cards 5, 10, 15; extra 8. say: "Count *row by row*. Fill in each total." how: "Each row has 5. Add 5 more for each row. 3 + 5 is not it!" |
| **Done** | "You name shapes by their *sides* and count *rows* of squares." Pays off the hook: tri, quad, penta, hexa all cracked. |
| **Screens he makes** | parts (name), hop (rows), order (steps), hop (tray), storymap (totals): **5** |
| **Visuals** | Drawn shapes on every shape screen (numbered pentagon, hexagon, square with marks, four square-or-not shapes, ten shapes to search, the L-shape); grids of colored squares on every rows screen; number lines for the hops. All drawn in code. |
| **Retrieval** | Gr 1 GEO.L02.01 (sides and corners make a shape): learn 1. Gr 2 NUM.L03.02 (skip count by 5s): Try 3. |
| **Who's right / mistake** | **No.** Judging screens: 0. The two big mistakes (3 + 4 = 7 for a grid; calling a 5- or 6-sided shape a quadrilateral by its look) are taught inside making screens: the 8 card in Try 4, the house and hexagon in Try 1. |
| **Song or move** (B23) | Chant (learn 2) |

Names: Mendy, Avraham. Food: rolls on the Shabbos tray. Places: the sukkah wall.

## Variety check
**Inside the lesson (gate):** style `discover` · judging 0 · Try it kinds findall, order, hop, storymap (all different, no two in a row) · sort + match: 1 (the learn sort) · making screens 5 · learn cards with a model: all 4 · hands-on learn cards: 4 of 4 · chant · no "Challenge", no "Mistake Detective".
**Across the unit:** one lesson; no rule across lessons applies. Against the Grade 2 math sample (G2-MATH.PV: build / mission / case / discover) this lesson opens with a drawn shape, not blocks or a number, and its first Try it is a findall of pictures.
**Pattern check (PATTERNS.md, AVOID NOW):** one sort (learn, the square rule really is a yes/no test), no match, no word-tile sentence, no plain table, no Who's right, no Mistake Detective, no 3-choice repeat of a check question in Try it (the only 3-choice screen is the guided learn 1 cloze, which asks about corners, not the check question).
**Side-by-side (inside the lesson):** a numbered pentagon / a name snapping onto a hexagon / four shapes sorting into two bins / a frog over a colored grid / a field of ten shapes / an L-shape with step strips / a tray grid with a frog / a sukkah wall grid with total boxes.

## Which check question each part teaches
(`GEN['MATH.GEO.L03.01'].gen()` in `src/QuestPage.html`; three kinds)
- "How many sides does a pentagon / hexagon / triangle / quadrilateral have?" (typed): hook (tri = 3), learn 1 (pentagon 5), learn 2 (the code chant; hexa = 6 built), Try 1 (quad = 4, counted on 6 shapes), Try 2 (hexagon from its 6 sides).
- "A rectangle is split into r rows and c columns of equal squares (r 2-4, c 2-5). How many squares?" (typed, with a picture of the grid): learn 4 (3 × 4), Try 3 (4 × 5), Try 4 (3 × 5, with the 3 + 5 trap).
- "Which shape has 4 equal sides and 4 square corners?" (Square / Long rectangle / Triangle): learn 3 (both rules; the long rectangle fails equal sides).
No check question is unfair: every typed answer is a whole number, the grid picture matches its words, and the square question has one right answer.

## Visual support
`docs/visual-plans/MATH.GEO.L03.md`. The pictures a boy must hold in his head here are shapes and grids; he works with each one on screen before a question depends on it.

## Kit needs
None beyond the two picture codes above (this pull request). A real "draw the rows" or "cover with squares" activity is `area` on KIT-WISHLIST.md (line 9); when it is DONE, Try 3 could become a cover-the-tray screen.

## Fresh plan reviewer's verdict (2026-11-29)
Scores: goal 4 · method 3 · progression 4 · thinking 2 · mistakes 3 · age fit 4 · taught then asked 3 · correct and clear 3 (no wrong answer; unclear screens) · warm 4 · variety and making 4 · visuals 3 · fun 3.
**Required:** (1) learn 2 could not show the hexagon (a learn card shows only its `m`) and the guided `parts` prints its answer in the slots; "hexa = 6" was also printed 3 times; (2) "quadrilateral" was never taught on a learn card; (3) learn 1's how printed the discovery ("sides and corners always match"); (4) `discover` was not honest: every rule came before the example; (5) Try 2 `order` printed the answer and nothing made him count; (6) Try 4's cards rose in order, the 8 fit no box, it repeated skip counting by 5s, and no screen showed 2 rows or 3 columns; (7) kit defaults leaked picture codes (findall findSay, the sort card's spoken label), and the visual plan file was missing.

**Fixes applied (the lesson as built):**
1. `parts` moved to Try it (help hidden, so no ghost answer), on the **house shape**: he counts 5 sides and builds penta + gon (extra hexa, quad). Learn 2 is now the code card only.
2. Learn 2's chant teaches every name: "Tri is 3: a triangle! / Quad is 4: a quadrilateral! / Penta 5, hexa 6: / count the sides, then say the name!"
3–4. Discovery is real now: **learn 1** is a `storymap` where he counts and fills in sides and corners for a drawn triangle and pentagon (cards 3, 3, 5, 5, extra 4; no rule printed). **Learn 2** then names what he found: "Sides and corners: always the *same number*! The *name* tells it." Learn 3's how no longer gives away the turned square ("It needs both."); he finds it in the sort.
5. Try 3 `order` has the extra strips "5 sides in all." and "Penta means 5: a pentagon!", so he must count the L-shape (its inside corner has its dot). How: "Count every side, even inside the bend."
6. Try 5 `storymap` (sukkah wall) is a **2 × 3** grid; the words give no numbers ("Look closely!"); boxes In each row / Rows / Pictures in all; cards 3, 2, 6; extra 5 (2 + 3 competes for the total). Grids now show 3 × 4, 4 × 5 and 2 × 3 (2 rows, 3 columns, skip count by 3s).
7. `findSay:'quadrilateral'`; the sort card's spoken label for any picture code is "a picture" (kit); both hops have `land:true` and their lines (0–16, 0–30); `docs/visual-plans/MATH.GEO.L03.md` written.
Optional taken: "long rectangles" named in Try 1's how; Done line 10 words; Try lines 10 words or fewer.

**Try it as built:** findall (quadrilaterals) · parts (house: pentagon) · order (L-shape: hexagon) · hop (tray 4 × 5) · storymap (wall 2 × 3). Learn: storymap (sides and corners) · chant (the code) · sort (square or not) · hop (3 × 4). Judging screens 0; sort + match 1; making screens 6.

## Check-question fixes found while looking as a boy (same pull request)
- **The grid picture ran its rows together.** "3 rows and 3 columns" showed a line of 6 squares, then 3. Cause: a Hebrew "focus line" add-on in `packs/KodeshMore.html` (v118) treated every two-line picture as a pasuk and set `white-space:normal`. Fix: it now skips pictures with no letters (emoji-only pictures such as these grids keep their rows). TL_PACKS line updated.
- **The hexagon question showed a 4-sided diamond (🔷) captioned "hexagon"** (and the pentagon question the same diamond), from the word-picture list in `src/Pictures.html`. Fix: the wrong `hexagon` and `pentagon` entries are removed, so no misleading picture appears.

## The lesson as shipped (after reviews 1-7)
- **THINK** `secret`: a drawn tricycle (`draw:trike`), "Look at the *tri*cycle. *Tri* is a *secret code*!" What number does *tri* mean? (2 / 3 / 4). Pay: tri means 3, a triangle has 3 sides.
- **LEARN** 1 `storymap`: count sides and corners of two drawn shapes, left and right (triangle 3, 3; pentagon 5, 5; extra 4). 2 chant: the code names every shape (tri, quad, penta + gon, hexa + gon; "Gon means corners"). 3 `listen` (guided): hear the square rule, tap the square (a turned square, beside a rectangle and a rhombus, all with math marks). 4 `tiles` (guided): 2 rows of 4 → 4 + 4 = 8 (extras + 2, = 6).
- **TRY IT** 1 `findall`: the 6 quadrilaterals among 10 drawn shapes. 2 `parts`: name the house shape (penta + gon; extra hexa). 3 `order`: count the L-shape (3 steps; extras "4 sides" and "quadrilateral", the look-alike mistake). 4 `sort`: new shapes, square or not (a slightly turned square, a near-square rectangle, a kite, a square). 5 `hop`: the sukkah wall 3 × 4, read from the picture (he counts rows, then columns; no numbers in the words): hop 4s once per row to 12.
- **SHOW ME** 5 generator kinds (sides; corners; name from sides; rows × columns; the square), each with its own How to do it box that does not give the answer.
- Judging screens 0 · sort + match 1 · making screens 5 (storymap, tiles, parts, order, hop).
- Review rounds: 1 plan review + 10 lesson reviews by fresh reviewers. Every answer key was correct in every round; fixes were about printed answers, untaught words, misleading check pictures, help boxes and variety. Open follow-ups (need new kit kinds, KIT-WISHLIST 15 and 16): he draws a shape himself, and he splits a rectangle into rows and columns himself. Check-question pictures are emoji text (the drawn pictures exist only inside lessons).

## Redo by master prompt version 4 (HoS sent it back 2026-11-29: "the stuff that had these gimmicks. Switch it up.")
- **Words (A3) and gimmick (A7):** the word-part "code" (tri, quad, penta, hexa, "gon means corners", "crack the code") is gone from the hook, learn, chant, help boxes and check hints. He learns triangle, quadrilateral, pentagon and hexagon by counting sides on pictures (learn 2 matches each drawn shape to "triangle: 3 sides" and so on).
- **One real setting:** Avraham cuts paper shapes for the sukkah, hangs them on a string, and counts the sukkah window's panes.
- **Hook:** no buttons: four drawn shapes, "Look at the sides. What do you notice?"
- **Song (A8):** the chant is replaced by a move: trace a square in the air, count each side.
- **Real making (A4):** learn 1 storymap (sides and corners) and Try 2 **label** (a newly DONE kit kind): he puts each name on its shape on the decoration string (`decor`, a new diagram for the label kind). Tiles once (the window rows); no hop, no order strip; no kind twice.
- **Player fix:** a label activity's `pic` (the diagram name) was also printed as a big word above it ("decor", "plant"); the player no longer shows it for label.
**As built:** THINK notice (no buttons) · LEARN storymap → match names → listen for the square (+ move) · TRY IT findall quadrilaterals → label the string → tiles 4 + 4 + 4 = 12.
**v4 review round 1 and fixes:** rows and columns now have their own learn card (the words *rows* and *columns* on a drawn 3 × 4 grid, he counts the columns) and a real making screen with the new **graph** kind (he builds 3 strings of 4 paper chains: an array, column by column); the names are taught on a picture card; judging is down to one square sort (the listen card and the quadrilateral findall are gone); the label string has its shapes in a mixed order and odd shapes (a house pentagon, an uneven quadrilateral); the tiles card is 4 rows of 5 with two wrong totals (9, 25), no longer a copy of the arrays lesson. Main merged (graph, barmodel). Real making: storymap, label, graph.
**v4 review round 2 and fixes (final):** scores goal 3, method 3, progression 3, thinking 3, mistakes 4, age fit 3, taught-then-asked 3, correct 4, warm 4, variety/making 3, visuals 4, fun 3; every key correct, no 1 or 2. Fixes: the off-skill graph is replaced by a ten frame he fills as a 2 × 5 sukkah window (a grid he builds); learn 1 shows the triangle with numbered sides as the worked example ("I do"); "corners always match sides" is said before the names; the L-shape from the hook is the hexagon on the label string; the tiles screen no longer prints "4 rows of 5". Real making: storymap, label, ten frame.
