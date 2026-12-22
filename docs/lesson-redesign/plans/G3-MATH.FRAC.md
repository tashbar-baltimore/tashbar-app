# G3-MATH.FRAC: Grade 3 fractions (MATH.FRAC.L04.01-.05), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. No repetition, no routine, not so much judging." "Math: concrete, then picture, then abstract."
**The one-line check for this unit:** a Grade 3 boy CUTS wholes into equal parts and NAMES the fraction, PLACES fractions on a line from 0 to 1, SHADES to prove two fractions are equal, FILLS wholes to see 4/4 = 1 and 8/4 = 2, and PROVES which fraction is more with same-size bars; he makes the model himself on most screens.

## Read this first
- **Lessons and file.** All five live in `src/OneBiteDataMath.html` (`B['MATH.FRAC.L04.0x']`, old shape: ready, do, your). They are rebuilt in the Round 2 shape (style, hook, learn, play, done) in place; do, your and ready go.
- **The boy's order is not the id order.** `src/SkillFlowData.js`: **.02 → .01 → .03 → .04 → .05**. The gate checks the id order (.01 .02 .03 .04 .05). Every "different from the lesson before" rule is checked both ways. Pairs next to each other in either order: .02/.01, .01/.03, .02/.03, .03/.04, .04/.05.
- **Check questions** are made by `GEN[id].gen()` in `packs/MathMore.html` (lines 92-128; 3 random items per Show me; every boy, every grade). Help boxes: `packs/HowToDo.html` (`TL_DO`), with a later fix for .04 in `packs/KindsMore2.html`. Every branch is listed below.
- **Kit:** `fbar` (cut, shade, equal, compare; DONE), `graph` line plot with fraction marks (DONE: marks like 0, 1/4, 1/2, 3/4, 1), `organizer`, `write`, `sort` and `match` (both draw `bar:` and `pie:` pictures). The frog `hop` labels only whole numbers, so it is not used. No kind is missing.
- **fbar in every lesson** (the HoS's capped list warns against one tool in every lesson of a unit): here the fraction bar IS the model of the skill, the way blocks are for place value. Each lesson uses a DIFFERENT fbar job (cut / shade a path / equal / fill wholes / compare), with bars in some lessons and pizzas or pans in others, and at most twice a lesson (a learn card and one Try it).

## The check questions (every branch; b is the bottom, a the top)
| Lesson | Branches |
|---|---|
| .02 Fair Pieces | (0) bar of b squares, a blue: "What fraction of the bar is blue?" a/b (choices b/a, a/(b−a), (b−a)/b, 1/b) · (1) "How many equal parts is this whole bar cut into?" typed b · (2) "X cut a challah into b equal pieces and ate a. What fraction did he eat?" a/b. b ∈ {2,3,4,6,8} |
| .01 Fraction Trail | a text line 0 to 1 cut in b jumps: (0) "Where is the red dot?" a/b (choices a/(b−1), a/(b+1), b/a, 1/b) · (1) "How many jumps?" typed b · (2) "Each jump on this line is what fraction?" 1/b. b ∈ {2,3,4,6,8} |
| .03 Same Size Shares | [a,b] ∈ {1/2, 1/3, 2/3, 1/4, 3/4}, m = 2-4 for halves, else 2: (0) "a/b = ?/(bm)" typed am · (1) "Which fraction is equal to a/b?" am/bm (choices (a+m)/(b+m), am/b, (am+1)/bm) · (2) "Are a/b and c/(bm) equal?" Yes/No |
| .04 Whole Numbers in Disguise | (0) "b/b = ?" typed 1 · (1) "n/1 = ?" typed n · (2) "(wb)/b = how many wholes?" typed w (b ∈ {2,3,4}, w ∈ {2,3}) · (3) "Which fraction is equal to 1 whole?" b/b |
| .05 Fraction Face-Off | (0) "a/b ☐ c/b" > < = (can be =) · (1) "t/b ☐ t/d" (same top, b, d ∈ {3,4,6,8}) · (2) "X ate 1/b of a potato kugel. Y ate 1/d of the same size kugel. Who ate more?" X |

**Check-question fixes in this pull request (A10; packs/ changes with their TL_PACKS line):**
1. **.05 branch 1 and .03 branch 2 pictures mislead:** `bar()` draws one emoji square per piece, so a bar cut into 8 is drawn longer than a bar cut into 3, and 1/3 vs 1/8 shows one blue square each (it looks "="). A text picture cannot draw two same-size wholes cut differently, so these two branches lose the picture (the lesson teaches with real same-size bars). File: `packs/MathMore.html`.
2. **.01 branch 2 shows a red dot** that the question does not ask about: the dot shows only in branch 0. File: `packs/MathMore.html`.
3. **Help boxes that give the answer** (`packs/HowToDo.html`): .03 "Are … equal?" works both fractions out and ends "Same tops: tap Yes"; .05 same top says "3 pieces are bigger than 8 pieces" (confusing, and it names the bigger one); .05 kugel says which cut makes bigger pieces. Each becomes the way on a DIFFERENT example (1/5 = 2/10; 2/5 > 2/7; 7/10 > 3/10; 1/9 is more than 1/10), never this question's answer.

## The plan (boy's order)

| | **L04.02** (1st) | **L04.01** (2nd) | **L04.03** (3rd) | **L04.04** (4th) | **L04.05** (5th) |
|---|---|---|---|---|---|
| **Skill** | A fraction names equal parts of one whole: bottom = how many equal parts, top = the parts we mean | A fraction is a point on a line from 0 to 1: count the equal jumps (not the marks) | Equal fractions cover the same amount of the same whole (1/2 = 2/4 = 4/8) | A fraction can be a whole number: 4/4 = 1, 8/4 = 2, 3/1 = 3 | Compare fractions with the same bottom (more pieces) or the same top (bigger pieces), same whole |
| **What a person with the skill does** | Cuts the whole into equal parts first, counts all of them for the bottom, then counts the ones he means for the top | Cuts 0 to 1 into equal jumps, counts the jumps to the point | Cuts every piece again and sees the shaded amount stay the same | Fills wholes piece by piece and counts how many wholes are full | Pictures two same-size wholes and compares the size or number of pieces |
| **Method** | Build: concrete (cut a pizza), picture (bar), symbol. I do / we do / you do | Discover: walk the path, find "count the jumps", then the rule | Story: two brothers, one brownie tray; he proves it with shading | Case: a bakery note; each screen adds a clue; solved at the end | Levels: same bottom, same top, then a story to explain |
| **Style** | `build` | `discover` | `story` | `case` | `levels` |
| **Setting** (A7) | The class siyum pizza party (Rabbi Peretz) | Shabbos walk from home (0) to shul (1) | Chanukah party: two same trays of brownies | Erev Shabbos at Mrs. Toledano's bakery | Melava Malka: Bubby Azoulay's potato kugels |
| **Hook kind and look** | `notice`, no buttons · an UNFAIR strip (m tiles `bar:3,1,1,1`) | `predict`, 3 buttons · scene 🏠 · · · 🕍 | `story`, no buttons · two same trays (m tiles `bar:1,1` and `bar:1,1,1,1*2`) | `mystery`, 3 buttons · bakery note scene 📝🥖 | `challenge`, no buttons · two kugels (m tiles `pie:3*1`, `pie:6*1`) |
| **Try it** (no kind twice) | 1 `fbar` shade · 2 `sort` (equal or not, drawn bars) · 3 `write` | 1 `graph` line plot · 2 `write` · 3 `match` | 1 `write` · 2 `organizer` web · 3 `fbar` equal | 1 `organizer` compare · 2 `tiles` · 3 `match` | 1 `order` · 2 `write` · 3 `fbar` compare |
| **Real making** | fbar cut (learn 1), fbar shade, write: **3** | fbar shade (learn 3), graph, write: **3** | fbar equal (learn 1, Try 1), write, organizer: **4** | fbar fill (learn 1), organizer: **2** | fbar compare (learn 1, Try 3), write: **3** |
| **Judging** | none | **Who's right** (counted the marks) | none | **Who's right** (3/1 is not 1/3) | none |
| **Move** (B23) | draw a pizza in the air, chop 4 equal slices | 4 equal steps across the room | arms are one whole; chop in half, then again | one fist = 1 whole; open 4 fingers, close: still 1 | hands close = small pieces (eighths), wide = big (halves) |
| **New words** (Gr 3: at most 3) | *fraction*, *equal parts* | *number line*, *jump* | *equivalent* (= equal fractions) | *whole number* | (none new: >, < are Gr 1) |
| **Retrieval** | Gr 2 halves and fourths (MATH.GEO.L03) | .02 (name a fraction of a bar) | .02 and .01 (2/4 on a bar) | .02 (bottom = parts in one whole) | .03 (same whole for both), .04 |

Names: Rabbi Peretz, Dovi, Eli, Mendel; Avi, Zeidy, Shmuli, Ari, Tzvi; Moshe, Dovid; Mrs. Toledano, Ezra, Shalom; Bubby Azoulay, Shimon, Yehuda.

## Every text (in full)

### L04.02 `build`: Fair Pieces, the siyum pizza party
- **today:** A fraction names equal parts of a whole
- **hook** `notice`, pic 🍕, m tiles w ['bar:3,1,1,1'] · t "Yossi cut the pizza strip for 4 boys." · q "Look at the pieces. Is it fair?" · pay "Not fair! A *fraction* needs *equal parts*."
- **learn**
  1. t "First cut the whole into *equal parts*." act fbar {cut: 4, shape: 'pie'} · say "Cut the pizza into 4 equal slices." · how ["Tap fewer or more until there are 4.", "Every slice must be the same size."]
  2. t "The *bottom* number counts all the equal parts." m fbar {n: 0, d: 4}
  3. t "The *top* number counts the parts we mean." act count {n: 3, pic: '🍕', o: ['2', '3', '4']} · say "Count the slices Dovi ate." · how ["Tap each slice once.", "That number goes on top: 3/4."]
  4. t "Make a pizza with your *hands*!" m move "Draw a big circle in the air. Chop it into 4 equal slices: 1, 2, 3, 4!"
- **play**
  1. fbar {d: 6, a: 2} · q "Abba cut the challah into 6 equal pieces. Eli ate 2." · say "Shade the 2 pieces Eli ate." · how ["Tap one piece for each piece he ate.", "The bar shows the fraction as you work."]
  2. sort · q "Rabbi Peretz cut strips for the class." · bins ['Equal parts', 'Not equal'] · cards [['bar:1,1,1', 0], ['bar:2,1', 1], ['bar:1,1,1,1', 0], ['bar:1,3', 1], ['pie:6', 0], ['bar:2,1,1', 1]] · say "Sort each strip: equal parts, or not." · how ["Look at the pieces in one strip.", "Are they all the same size?"]
  3. write · q "Mendel asks what 3/8 of the pizza means. Tell him." · keys [{w: ['8', 'eight'], tip: 'Tell how many equal slices in all.'}, {w: ['3', 'three'], tip: 'Tell how many slices we mean.'}, {w: ['equal', 'same'], tip: 'Say the slices are equal.'}] · min 6, max 16 · model "The pizza is cut into 8 equal slices and we take 3." · say "Write what 3/8 means." · how ["Tell what the bottom number counts.", "Then tell what the top number counts."]
- **done** "Fair pieces! The *bottom* counts the equal parts. The *top* counts the parts we mean."

### L04.01 `discover`: Fraction Trail, the walk to shul
- **today:** Find fractions on a number line
- **hook** `predict`, pic 🕍, m scene e '🏠 · · · 🕍', t 'Home is 0. Shul is 1.' · t "Avi walks from home to shul. He stops halfway for Zeidy." · q "Where is Avi now?" o ['1/2 of the way', '1/4 of the way', 'at shul'] · pay "*1/2* of the way! The path is a *number line*."
- **learn**
  1. t "Home to shul is a *number line* from 0 to 1." m fbar {n: 0, d: 4}
  2. who · q "0 to 1 has 3 equal jumps. Where is the 2nd mark?" o [['Shmuli', '2/3'], ['Ari', '2/4']] a 0 · why "Ari counted the *marks*. Count the *jumps*: 3."
  3. t "Each equal *jump* is one part. 3 jumps: 3/4." act fbar {d: 4, a: 3} · q "Avi walked 3 of the 4 equal jumps." · say "Shade the 3 jumps Avi walked." · how ["Start at 0, on the left.", "Shade one part for each jump."]
  4. t "Walk the *jumps* with your feet!" m move "Take 4 equal steps across the room: one fourth, two fourths, three fourths, one whole!"
- **play**
  1. graph {kind: 'line', cats: ['0', '1/4', '2/4', '3/4', '1'], raw: ['1/4', '3/4', '3/4', '2/4', '1'], source: 'list'} · q "Five boys walked toward shul. Each stopped once." · say "Put an X over each boy's stop." · how ["Find the mark for each stop.", "Count the jumps from 0 to that mark."]
  2. write · q "Tzvi says a dot at the 3rd mark of 6 jumps is 3/7. Tell him." · keys [{w: ['6', 'six', 'sixths'], tip: 'Tell how many jumps are from 0 to 1.'}, {w: ['jumps', 'jump', 'spaces'], tip: 'Say what to count.'}] · traps [{w: ['3/7'], tip: 'Is 3/7 right? Count the jumps again.'}] · min 5, max 16 · model "Count the 6 jumps, not the marks, so it is 3/6." · say "Write what Tzvi should count." · how ["Count the spaces between marks.", "That number goes on the bottom."]
  3. match · pairs [['0 ├──┼──🔴──┤ 1', '2/3'], ['0 ├──🔴──┼──┼──┤ 1', '1/4'], ['0 ├──┼──┼──┼──┼──🔴──┼──┼──┤ 1', '5/8']] · say "Match each red dot to its fraction." · how ["Count the jumps from 0 to 1 first.", "Then count jumps to the dot."]
- **done** "Avi stopped at *1/2*! Count the equal *jumps* from 0 to 1."

### L04.03 `story`: Same Size Shares, the Chanukah brownies
- **today:** Equal fractions cover the same amount
- **hook** `compare`, pic 🍫, m tiles w ['bar:1,1*1', 'bar:1,1,1,1*2'] · t "Moshe took 1/2 of a brownie tray. Dovid took 2/4." · q "Dovid says: I have 2 pieces, so more! Is he right?" · pay "Same amount! Two names for the same share."
- **learn**
  1. t "Moshe's half. Cover the *same amount* in fourths." act fbar {eq: [1, 2], d: 4} · say "Shade Dovid's tray to match Moshe's half." · how ["Look at the blue bar.", "Shade until yours covers the same."]
  2. t "Cut every piece again: 4/8. Still the *same amount*!" m fbar {n: 4, d: 8}
  3. t "Same amount, new name: *equivalent* fractions." act sort · bins ['Same as 1/2', 'Not 1/2'] · cards [['bar:1,1,1,1*2', 0], ['bar:1,1,1*1', 1], ['bar:1,1,1,1,1,1*3', 0], ['bar:1,1,1,1*3', 1]] · say "Sort each tray: the same as 1/2, or not." · how ["Picture a line down the middle.", "Is exactly one side shaded?"]
  4. t "One whole, cut again and again: *same size*!" m move "Stretch your arms wide: one whole. Chop in half. Chop each half again. Still the same arms!"
- **play**
  1. write · q "Dovid still thinks 2/4 is more than 1/2. Tell him why not." · keys [{w: ['same', 'equal'], tip: 'Tell how the two amounts compare.'}, {w: ['smaller', 'small', 'half', 'cut'], tip: 'Tell what happened to the pieces.'}] · min 6, max 18 · model "The pieces are smaller, so 2/4 is the same as 1/2." · say "Write why 2/4 and 1/2 are the same." · how ["Think about the size of each piece.", "More pieces means smaller pieces."]
  2. organizer {shape: 'web', center: '1/2', cards: ['2/4', '3/6', '4/8'], extra: ['2/3', '1/4']} · q "Build a web of names for 1/2." · say "Put every name for 1/2 around it." · how ["Picture each fraction on a bar.", "Does it cover exactly half?"]
  3. fbar {eq: [2, 3], d: 6} · q "Dovid's tray has 2/3 left. Moshe cuts his in 6." · say "Shade Moshe's tray to match 2/3." · how ["Each third becomes 2 small pieces.", "Shade the same amount."]
- **done** "Moshe and Dovid had the *same amount*. 1/2 and 2/4 are *equivalent*."

### L04.04 `case`: Whole Numbers in Disguise, the bakery order
- **today:** Spot whole numbers dressed as fractions
- **hook** `mystery`, pic 📝, m scene e '📝🥖', t 'Order: 8/4 challah' · t "Mrs. Toledano got an order: 8/4 challah." · q "How much challah is that?" o ['less than 1', '1 whole', '2 wholes'] · pay "*2 wholes*! 8 fourths fill 2 challahs."
- **learn**
  1. t "Clue 1: fill one challah. 4 fourths make *1 whole*." act fbar {d: 4, a: 4, win: '4/4 = 1 whole.'} · say "Shade all 4 pieces of the challah." · how ["Tap every piece.", "Look at the fraction under the bar."]
  2. t "Clue 2: top and bottom the *same*? That is 1." m tiles w ['bar:1,1,1,1,1,1*6']
  3. who · q "Ezra's order: 3/1 challah. How much?" o [['Ezra', '3 wholes'], ['Shalom', '1/3']] a 0 · why "Each whole has *1* piece. 3 pieces = *3 wholes*."
  4. t "Show a *whole number* with your hand!" m move "Make a fist: 1 whole. Open 4 fingers: 4/4. Close them: still 1 whole!"
- **play**
  1. organizer {shape: 'compare', cols: ['Order', 'Whole challahs'], rows: ['Order 1', 'Order 2', 'Order 3'], cards: ['8/4', '2', '3/1', '3', '5/5', '1'], show: [0, 2, 4]} · q "Solve the case: three orders came in." · say "Put the number of whole challahs next to each order." · how ["Bottom: how many pieces make 1 whole.", "Count how many wholes the top fills."]
  2. tiles · w ['12/4', '=', '3'], extra ['1/3', '4'] · q "The last order: 12/4 challah." · say "Build it: how many whole challahs?" · how ["4 fourths fill one challah.", "How many 4s are in 12?"]
  3. match · pairs [['6/6', '1'], ['6/1', '6'], ['6/3', '2']] · say "Match each order to its whole challahs." · how ["Look at the bottom number first.", "It says how many pieces make one whole."]
- **done** "Case closed: 8/4 is *2 wholes*. Some fractions are *whole numbers*."

### L04.05 `levels`: Fraction Face-Off, Melava Malka kugels
- **today:** Compare fractions with the same top or bottom
- **hook** `challenge`, pic 🥘, m tiles w ['pie:3*1', 'pie:6*1'] · t "Two same kugels. Shimon ate 1/3. Yehuda ate 1/6." · q "Yehuda says: 6 is more, so I ate more! Can you prove who?" · pay "Shimon ate more! Thirds are *bigger pieces* than sixths."
- **learn**
  1. t "Same *bottom*: the pieces match. More pieces is more." act fbar {x: [3, 5], y: [2, 5]} · say "Shade both kugels, then tap which is more." · how ["Shade the top number of pieces.", "Same-size pieces: which has more?"]
  2. t "Same *top*: the smaller bottom has *bigger pieces*." m tiles w ['pie:2*1', 'pie:8*1']
  3. act cloze · t "Shimon's 3/8 ☐ Yehuda's 3/4" · o ['<', '>', '='] a '<' · t "Use the sign: the open side faces the *bigger* one." · say "Put the sign that fits in the box." · how ["Same top: look at the bottoms.", "Which cut makes bigger pieces?"]
  4. t "Show *small* and *big* pieces with your hands!" m move "Hands close together: a kugel cut in 8, small pieces. Hands wide apart: cut in 2, big pieces!"
- **play** (three levels)
  1. order · q "Level 1: four pans, all cut in 6." · steps ['1/6', '2/6', '4/6', '5/6'] · say "Order the pans from least to most kugel." · how ["Same bottom: same-size pieces.", "Fewer pieces is less."]
  2. write · q "Level 2: Yehuda still thinks 1/6 is more than 1/3. Tell him." · keys [{w: ['bigger', 'larger', 'big'], tip: 'Tell which pieces are bigger.'}, {w: ['pieces', 'piece', 'parts', 'cut'], tip: 'Talk about the pieces.'}] · min 6, max 18 · model "Thirds are bigger pieces, so 1/3 is more than 1/6." · say "Write why 1/3 is more than 1/6." · how ["Picture both kugels the same size.", "Cut in 3 or cut in 6: which pieces are bigger?"]
  3. fbar {x: [2, 3], y: [2, 8]} · q "Level 3: Bubby Azoulay saved 2/3 of one pan, 2/8 of another." · say "Shade both pans, then tap which is more." · how ["Same top: 2 pieces each.", "Which pieces are bigger?"]
- **done** "Shimon ate more! Same bottom: count pieces. Same top: bigger pieces win."

## Variety check
**Inside each lesson:** style set; judging at most 1 (.01, .04 Who's right); Try kinds all different; sort + match at most 1 (.02 sort; .01 match; .03 sort in learn only; .04 match; .05 none); real making 2-4; capped: tiles once (.04), order once (.05), no hop; a move in each (no chants); a learn card with a model in each.

**Across the unit, boy's order (.02 .01 .03 .04 .05) and id order (.01 .02 .03 .04 .05):**
- Styles: build, discover, story, case, levels (5 styles; no two neighbours alike in either order).
- Hooks: notice, predict, story, mystery, challenge (5 kinds, 5 looks). Guess buttons: .01 and .04; neighbours of .01 (.02, .03) and of .04 (.03, .05) have none.
- First Try it: fbar, graph, write, organizer, order (.03 starts with write so it does not follow .02's fbar). No neighbours alike.
- Try orders: all different.
- Who's right: .01, .04 (2 of 5; never neighbours). Mistake activities: none.
- Order strip: 1 of 5 (ordermix: at most a third). Hop: none. Chants: none.
- Settings: pizza party, walk to shul, Chanukah brownies, bakery, Melava Malka: all different.

## Read-aloud check (Grade 3, alone)
New words with pictures: fraction, equal parts (.02, the cut pizza); number line, jump (.01, the path and steps); equivalent (.03, the two trays); whole number (.04, the filled challah). Checked: siyum, challah, brownie, Chanukah, Melava Malka, kugel, bakery, order, least: everyday words here. No school words.

## Which check question each part teaches
- .02 (0) fraction of a bar blue: learn 2-3, Try 1, Try 3. (1) how many equal parts: learn 1-2, Try 2. (2) challah b pieces, ate a: Try 1 (the same story).
- .01 (0) red dot: learn 2-3, Try 1, Try 3 (the same text line look). (1) how many jumps: learn 2 (marks vs jumps), Try 2. (2) each jump: learn 3 ("each equal jump is one part").
- .03 (0) a/b = ?/bm: learn 1, Try 1. (1) which is equal: learn 3, Try 3. (2) are they equal: learn 1-3, Try 2.
- .04 (0) b/b: learn 1-2. (1) n/1: learn 3, Try 3 (6/1). (2) wb/b: hook, Try 1-2. (3) equal to 1 whole: learn 2, Try 3 (6/6).
- .05 (0) same bottom sign (including =): learn 1, Try 1. (1) same top sign: learn 2-3, Try 3. (2) kugel story: hook, Try 2.

## Plan review
**Round 1 (fresh strict reviewer, 2026-11-29): NOT READY.** Scores 2-5; correct and clear 2 in four lessons (arguable cards, screens that would show code, kit-check failures); no plainly wrong answer, so no second plan review (A9). Every REQUIRED point fixed in the build (the lesson data is the final text; where it differs from the tables above, the data wins):
- The `m tiles` pictures with `bar:`/`pie:` would print as text → `m:{type:'kpic', p:[...]}` (drawn by the kit). The .03 hook is now a scene, so it no longer looks like the .02 hook.
- .05 cloze needs a `___` gap; .04 Try 2 say was a question; .01 learn 1 sentence was 11 words: all fixed.
- .01 "the 2nd mark" was arguable (does 0 count?) → "a dot is 2 jumps from 0"; Try 2 says "3 jumps from 0", no trap that could fire on a right answer; learn 1 is a real number line picture (graph line, 0 to 1 in fourths, labelled marks); the text-line match (its emoji made jumps look unequal) became a tiles build (8 jumps, dot 5 jumps from 0 → 5/8). **WAITING-KIT:** a fraction number line where he taps the point on an unlabelled line (KIT-WISHLIST line in the pull request); the graph line plot stands in now.
- .04 hook pay no longer solves the case; the orders in Try 1 are new (6/3, 4/1, 7/7); Try 3 is a 3-bin sort (exactly 1, more, less) instead of a third "fraction to whole" screen; the one-line check now says he fills one whole and counts wholes.
- .02 learn 3 how no longer says "3/4"; .05 says "First / Next / Last", not "Level" three times; .05 hook and Try 2 use new pairs (no "Yehuda says ... so more" twice in the unit; Try 2 is 1/4 vs 1/8).
- .03 check question 1 (multiply, not add): learn 2 now says "top and bottom both double: 2/4 = 4/8".
- More help lines that gave the answer: HowToDo .02 challah ("Tap the fraction with a on top ...") and the practice rescue hints in MathMore (.02 k2, .01 k2, .04 k1, .05 k2) now show the way only. (.04 n/1 is already replaced by the KindsMore2 fix.)
Not changed: fbar in every lesson (the fraction model; a different job each time); write in 4 of 5 (the bored-boy test checks it).

**Build notes (2026-11-29, after looking at every screen at both sizes):** .02 learn 1 cuts a pizza strip (the round pizza pushed the fewer/more buttons under the bottom bar); .01 learn 1 is a graph line plot he builds (two stops), because a learn picture cannot draw a fraction number line; .03 Try 2 is a findall ("tap every name for 1/2") because the organizer web prints "Main idea" and "Detail" labels; .03 hook question is shorter (it ran below the fold); .04 hook pay is the answer again: the pay line shows only on Done ("Remember? ..."), never right after the guess, so it does not solve the case early. Show me fraction bars and number lines now stay on one line (`picw:1` in packs/MathMore.html): an 8-part bar wrapped into two rows, and "0" and "1" fell off the ends of the line. The fraction number line he taps is KIT-WISHLIST line 20 `numberline` (kit-3, in progress; it replaces the duplicate `fline` line). .01 learn 1 moves to it once it is live.

## Lesson review round 2 and the bored-boy test (2026-11-30, after the takeover)
**Round 2 (fresh strict reviewer): no wrong answer; three 2s** (.01 visuals, .04 variety/making, .05 correct and clear). Fixed:
- .01: learn 1 is a drawn number line (the line-plot cards printed 3/4, 1/4 for him); the Who's right card shows its line; the last Try it is a making screen (stops on a 6-jump path written as fractions) instead of a 3-button cloze; Tzvi's dot moved to 4/6 (3/6 was the middle, so "1/2" was a fair answer); the hook boy (Binyamin) and the learn 3 boy (Zeidy) are different, so the story no longer contradicts itself.
- .04: 12/4 is a bar model he builds (equal groups of 4 fourths), not 3 tiles; learn 2 is one rule with 6/6, plus "top smaller than bottom? Less than 1" (the sort bin it asks about); "Clue 2" and "Case closed" gone; 7/7 and 5/5 became 8/8 and 6/6; the hook has no caption box (its look matched .03).
- .05: learn 1 says "Shade 3/6 and 2/6" (the screen named no fractions); sixths, not fifths; a "The same" bin so "=" is taught; the write has a trap ("eighths are bigger").
- .03: the organizer copied learn 2, so Try 2 is a whole-screen fbar (shade sixths to match 1/3: top is not the cut number); Try 3 is 2/3 cut in 2 (4/6); learn 1 shows both bars and a gap to fill; the write has its picture.
- .02: learn 2 shades 1/4 so "the bottom number" points at a real fraction; the chart columns say Bottom number / Top number; "colored pieces", not "dark"; the pie card in the strip sort became a strip.
- Check help (#792): .03 "Which fraction is equal" help no longer asks how many times bigger a bottom is (it broke on 3/6 for 1/4).
**Bored-boy test** (fresh agent, against G3-MATH.MEAS, G2-WRIT.PARA, G2-WRIT.HAND, G2-WRIT.RES, G2-READ.PHON). Fixed: every move card said "with your hands" (now fingers, feet, knees, stand/sit, hands: each acts out the fraction); "chop" gone; three "a boy is wrong, explain" write boxes became one (.01), a note to a little brother (.03) and a tip for helpers (.05); hook answers and endings no longer all shout the hook again (.03 "Dovid was not cheated", .04 "baked 2 challahs", .05 "Now you can compare any two pans"); names shared with G3-MATH.MEAS changed (Rabbi Peretz to Rebbe Gold, Bubby to Savta, Moshe to Nachman, Avi to Binyamin and Gavriel); .03 hook is a puzzle (no "same" answer like MEAS .03); the compare chart is in 3 lessons, not 4; tiles in 3, not 4.
Not changed (and why): fbar is in every lesson (the fraction model of the standard; each time a different job: cut, shade, match, compare); food settings in 4 of 5 (a pizza, a brownie tray, challah orders, kugel are the Grade 3 fraction pictures a boy knows; .01 is the walk to shul).

## Lesson review round 3 (last round, A9)
No wrong answer. Fixed every REQUIRED point and every 2: .03 learn 2 teaches "top and bottom both times 3, not plus" (the check rejects add-the-same) and the tiles carry a 5 so 4/5 can be tried; .05 says "more shaded" for same bottoms and "cut into more pieces" for piece size everywhere (lesson and help); the write trap no longer fires on a right answer; .02 build line names no answer; in #792 the challah picture shades the eaten pieces and the challah, ?/bm, wholes and same-bottom help boxes work another example.
