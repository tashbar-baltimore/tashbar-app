# G4-MATH.OPS: Grade 4 operations (MATH.OPS.L05.02, .04, .05), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Constant variety."
**The one-line check for this unit:** a Grade 4 boy SHARES money place by place and TRADES what cannot be shared, then WRITES the same sharing as long division; BUILDS bars that are "times as many" and FIXES a note that added instead; and DECIDES what a leftover means on a real trip (round up, drop it, use it), WRITING it in his own words.

## Read this first
- **Order and set:** the unit's lessons with lesson data are .02, .04, .05 (MATH.OPS.L05.01 "multiply multi-digit numbers" has no One Bite lesson; it is not on this row). The gate checks these three as one set, in that order.
- **File (master prompt 4.2):** all three live in `src/U_G4_MATH_OPS.html`. It loads after `src/OneBiteDataMath*.html` and replaces the Round 1 versions there (left untouched). None of the three is on `tests/quality-baseline.json`.
- **Standards (CCSS Grade 4):** 4.NBT.6 (whole-number quotients and remainders, up to 4-digit by 1-digit, using place value; illustrate and explain), 4.OA.1 and 4.OA.2 (multiplicative comparison: "times as many"; tell it apart from additive comparison), 4.OA.3 (multistep word problems; interpret remainders).
- **Check questions (Show me): I read every branch and dumped 30 rounds of each in the app.**
  - .02: one generator, `n ÷ d = ?  (type like 23 R4)`, d 3-9, quotient 21-149, remainder 0 to d-1 (so dividends to 1349: 3- and 4-digit; zeros in the quotient happen, e.g. 80 R2, 109 R1). The typed answer is upper-cased and spaces removed, so 23 R4, 23r4 and 23 R 4 all pass; R0 may be left off. Fair.
  - .04: five forms: (a) "Which equation means '27 is 3 times as many as 9'?" (27 = 3 × 9 / 27 = 3 + 9 / 3 = 27 × 9); (b) "30 is how many times as many as 5?"; (c) "X has 8 stickers. Y has 9 times as many. How many?"; (d) "X has 12 marbles. Y has 6 times as many. How many MORE?"; (e) "X read 84 pages. That is 7 times as many as Y read. How many did Y read?" All have one right answer. Fair.
  - .05: five forms: full shelves (drop), cookies left over (use), vans needed (round up), full boxes (drop), and a two-step "buys 5 packs of 12, gives away 19, how many left". Fair.
  - The "How to do it" box these questions fall back to (`TL_DO[id].s`) taught other steps (take away groups of 100; "times as many means multiply" only). The unit file now sets it in this lesson's words for each lesson (SKILL(...)); no pack changes.
- **Which check question each part teaches:**
  - .02: hook + learn 1 (trade, share each place, the 0 when a place cannot be shared), learn 2 (the written rounds, R = remainder, the whole answer 26 R1), Who's right (a 0 in the ones place), Try 1 (a 0 in the tens place), Try 2 (3-digit with a remainder, the whole answer in words), Try 3 (4-digit, every round and the whole answer 148 R3, checked by multiplying back) → every branch of `n ÷ d`.
  - .04: learn 1 (c: times as many = copies, multiply), learn 2 (a: the equation, big amount first), learn 3 (e: know the big amount, divide), learn 4 (d: find both amounts, then subtract), Try 1 (a: × or +), Try 2 (b: how many times as many), Try 3 (c: the add-instead mistake).
  - .05: hook + learn 1 (vans needed: one more), learn 2 (one more, filled completely, left over, on one division), Try 1 (left over), Try 2 (filled completely), learn 3 + Try 3 (two steps: packs, then give away: the check's own story shape).
- **Kit:** real making in every lesson with kinds DONE in the last 7 days: organizer, barmodel, graph, write, edit. No missing kind is faked. Long division would be best with a "share" kind (place-value pieces shared into groups, with trading) and a "long division" writing frame: two wishlist lines are added (WAITING-KIT ideas, not blocking: today an organizer chain of numbers carries the sharing and one storymap the written rounds).
- **Visual support plan:** `docs/visual-plans/MATH.OPS.L05.md`.

## The plan

| | **.02** Long division | **.04** Times as many | **.05** What the leftover means |
|---|---|---|---|
| **What a person with the skill does** | Shares a big amount fairly place by place, trades what cannot be shared for the next smaller place, writes each round, checks by multiplying back | Sees one amount as copies of another; multiplies for "times as many", divides when the big amount is known, subtracts for "how many more"; never adds for "times" | Divides, then reads the question: everyone needs a place (round up), only full ones count (drop it), or what is left (use it); plans a two-step problem |
| **Method (A2)** | Concrete (money: $100, $10, $1) → picture (the sharing chain, the written table) → abstract (rounds on 4-digit numbers). I do (worked first box and table), we do (barmodel with every help line), you do (4-digit with help fading) | Discover: notice the bars, build copies, then the rule gets its name; bar model for the divide case; errors fixed in a real note | Worked meaning first (rows of boys), one division with three answers, then decisions on new stories; two-step planned in a chain |
| **Style** | `build` | `discover` | `mission` |
| **Setting (A7)** | Chanukah: Zaidy's gelt for 6 grandsons; the yeshiva Chanukah party (donuts, candles, latkes) | Erev Pesach at the matzah bakery (Avi, Moshe, Eli, Yosef, Dovid, Zev) | The Lag BaOmer class trip (cars, drinks, pencils, sandwiches in coolers) |
| **Hook kind and look** | `puzzle`, 3 buttons: what should Zaidy do with the $100? | `notice`, NO buttons: Nissim's 6 matzos in 3 pairs (Chaim rolled 2) | `whatswrong`, 3 buttons: Rebbi's plan says 6 cars |
| **Learn** | organizer chain he fills with numbers he works out: $100s each (0, worked), $10s after the trade (15), $10s each (2), $1s after the trade (37), $1s each and left (6 R1) · table picture: 157 ÷ 6 written round by round; "R means remainder: what is left"; 157 ÷ 6 = 26 R1 · Who's right: 913 ÷ 7 (13 R3 or 130 R3) | graph: build Eli's and Yosef's bars (4 and 2 copies of Avi's) · picture: an equation, big amount first (8 = 4 × 2) · barmodel times: know the big amount, divide · cloze over 4 rows of 5 matzos: how many more (he finds Ezra's 20 first; 20 is a wrong card) | emoji rows (26 boys in rows of 4) + write: 30 boys, 4 per car: how many cars, and why (trap: 7 cars) · match: 43 ÷ 8 = 5 R3, three questions (vans needed / packs filled completely / left over) · picture: a two-step chain worked out (6 × 12 = 72, 72 − 58 = 14) |
| **Try it** | cloze: 832 ÷ 4, the 0 in the tens (why) · write: 350 latkes for 8 tables: each gets 43, 6 left (he divides and says the whole answer) · storymap: every round of 1187 ÷ 8 and the whole answer 148 R3 (why: 8 × 148 + 3) | match: sentences to equations (× or +) (why) · write: 30 and 5, how many times as many (trap: the reversed sentence) · edit (mis): "Moshe really rolled 3 times as many. Moshe rolled 9." fix 9 to 18 (why) | hop (land): 68 cookies, boxes of 7: where the last full box ends (63), why: 5 left over · cloze: Rebbi packs 128 seforim, shelves of 10, filled completely (why) · organizer chain he fills: 5 packs of 12 pencils, gives 19 (60, then 41) |
| **Real making (A4)** | organizer (numbers he works out), write, storymap | graph, barmodel, write (+ edit) | write, organizer (numbers he works out) |
| **New kit kind used** | organizer, write | graph, barmodel, write, edit | write, organizer |
| **Judging screen** | Who's right (a skipped 0: the classic long-division mistake) | edit (mis: adding for "times as many": the heart of 4.OA.2) | none |
| **Retrieval** | Grade 3 multiplication facts (6 × 2, 8 × 4) inside every round | .02: dividing (24 ÷ 4, 30 ÷ 5) | .02: dividing with a remainder (30 ÷ 4, 68 ÷ 7, 128 ÷ 10) |
| **Move or chant (A8)** | none (Grade 4) | none | none |
| **New words (Gr 4: at most 3)** | *long division*, *remainder* (R) | *times as many*, *equation* | *leftover*, "one more" (not "round up": that is rounding in Grade 4) |

**Plan review (fresh reviewer, 2026-11-30):** no wrong answers; 19 required points, all fixed in the lesson data before the lesson review: three true wrong cards made false; the edit note says "really 3 times as many" so only the number can be fixed; *remainder* and *equation* taught on learn cards; the whole quotient is written (43 R6 in words) and picked (148 R3); "how many more" makes him find both amounts; .05 makes him divide himself (30 ÷ 4, 68 ÷ 7, 128 ÷ 10) and practises "left over" and "filled completely"; the order-like chains now hold numbers he works out; one storymap in the unit (a stand-in for the long-division frame, KIT-WISHLIST 22); 41 appears once; the why line no longer gives away the hook. Not done: a concrete trade with 3D blocks (scene3d blocks check the value only, so a trade cannot be checked; the "share" kind, KIT-WISHLIST 21, is the real fix).

**Capped list and pattern check (A5, PATTERNS.md 2026-11-29 22:05, the coordinator's pass-7 copy on claude/work-coordinator-6; main still had 15:50):** frog hop once in the unit (.05, first Try it: the line shows full boxes and the leftover; .04 has none) · no order strip, no tiles · guess-button hooks in .02 and .05 only (not two in a row) · hook kinds puzzle / notice / whatswrong, looks: money buttons / a bar graph / a plan to check · first Try it kinds cloze / match / hop · last Try it storymap / edit / organizer (no lesson ends with write) · Who's right in 1 of 3, mistake activity in 1 of 3 · sort and match together: 0 / 1 / 1 · no move cards (Grade 4) · barmodel in 1 of 3 lessons · storymap once in the unit, never first · gimmick words (code, secret, mission, detective, expert): none in what a boy reads · styles build / discover / mission. The id order is the boy's order.

**Read-aloud check (A3), Grade 4 alone:** hard words he may stumble on, each taught or replaced: *remainder* (taught: "1 is left" in the chain, then R1 in the table), *long division* (taught: the table is the sharing written down), *equation* (taught on its own learn card: 8 = 4 × 2, big amount first), *quotient*: NOT used. Kept as everyday: share, trade, bills, copies, leftover, cooler. "Lag BaOmer", "matzah", "latkes", "gelt": known words for a frum Grade 4 boy.

## Every text, written out (generated from the lesson data)

### MATH.OPS.L05.02 (`build`, band E45)
- today: "Long division: share one place at a time" · why: "Zaidy gives Chanukah gelt to 6 grandsons. Long division shares it fairly."
- hook (`puzzle`, pic 💵): t "Zaidy has *$157* of Chanukah gelt. That is one $100, five $10s and seven $1s. His 6 grandsons share it fairly." q "What should Zaidy do first?" o Give the $100 to the oldest | Trade the $100 for ten $10s | Cut the $100 into 6 pieces. pay "*Trade* it! Now there are *15* tens to share."
- learn 1: t "Share the *biggest* bills first. Trade what you cannot share."
  - act `organizer` · shape: chain · join: then · q: $157 for 6 grandsons · slots: $100s each | $10s after trade | $10s each | $1s after trade | $1s each, left · cards: 0 | 15 | 2 | 37 | 6 R1 · show: 0 · extra: 1 | 3
  - say: "Put the right number in each box of the sharing."
  - how: One $100 cannot go to 6 boys. Trade it for ten $10s. | How many 6s fit in 15? | Trade the $10s left for $1s. Add the seven $1s.
- learn 2: t "*Long division* writes the same sharing. *R* means *remainder*: what is left. 157 ÷ 6 = 26 R1." · picture {"type":"table","head":["157 ÷ 6","Round 1: tens","Round 2: ones"],"rows":[["Divide","15 ÷ 6 = 2","37 ÷ 6 = 6"],["Multiply, subtract","12 used, 3 left","36 used, 1 left"],["Bring down","trade, add the 7: 37","nothing to bring: R1"]],"hi":[[2,2]]}
- learn 3: Who's right: q "913 ÷ 7 = ?" Shimon: 13 R3 · Akiva: 130 R3 (right: Akiva). why "Shimon forgot the ones place. 7 cannot go into 3: write *0*."
- Try 1: `cloze` · q: 832 Chanukah candles for 4 classes. 8 hundreds ÷ 4 = 2 hundreds each. · t: 3 tens shared by 4 classes: each class gets ___ tens. · o: 0 | 1 | 3 · a: 0
  - say: "Pick how many tens each class gets."
  - how: Can 3 tens go to 4 classes? | Look back at Shimon and Akiva.
  - tap the reason: q "Why write the 0?" o It holds the tens place: 208, not 28 | A 0 means a mistake | It makes the answer smaller (right: It holds the tens place: 208, not 28)
- Try 2: `storymap` · q: 1187 ÷ 8 · slots: Hundreds: each gets | Hundreds left | Tens: each gets | Ones after the trade | The whole answer · cards: 1 | 3 | 4 | 67 | 148 R3 · extra: 2 | 148 R11
  - say: "Fill in each round of 1187 ÷ 8, then the whole answer."
  - how: 1 thousand is 10 hundreds: start with 11 hundreds ÷ 8. | Trade the hundreds left for tens. Bring down the 8. | The remainder must be smaller than 8.
  - tap the reason: q "How do you know 148 R3 is right?" o 8 × 148 + 3 = 1187 | 1187 − 148 = 3 | 148 + 3 + 8 = 1187 (right: 8 × 148 + 3 = 1187)
- Try 3: `write` · q: The yeshiva party has 350 latkes for 8 tables. · find: How many does each table get? How many are left? · what: answer · keys: [object Object] | [object Object] · traps: [object Object] · min: 6 · max: 20 · model: Each table gets 43 latkes, and 6 are left.
  - say: "Write how many latkes each table gets and how many are left."
  - how: Share 35 tens by 8 first. | Trade the tens left for ones. Then share the ones.
- done: "You can do *long division*: share each place, trade, and write the *remainder*."
- Show me fallback "How to do it": "Share the biggest place first. 1 thousand is 10 hundreds. Then tens, then ones.\nWhat is left trades down to the next place. Bring down the next digit.\nNot enough to share? Write 0 on top. The remainder is smaller than the number you divide by.\nType it like 23 R4. Nothing left? Type just the number."

### MATH.OPS.L05.04 (`discover`, band E45)
- today: "Times as many: multiply, not add" · why: "At the matzah bakery, times as many tells you who rolled how many."
- hook (`notice`, pic undefined, picture {"type":"emoji","group":2,"n":6,"e":"🫓"}): t "At the matzah bakery, Chaim rolled 2 matzos. Nissim rolled these 6." q "Look at Nissim's pairs. What do you notice?" (no buttons). pay "Each pair is Chaim's 2. *3* pairs: 6 is *3 times as many* as 2."
- learn 1: t "*Times as many* means copies of the small amount."
  - act `graph` · kind: bar · title: Matzos rolled · q: Avi rolled 2 matzos. Eli rolled 4 times as many. Yosef rolled 2 times as many. · cats: Avi | Eli | Yosef · data: 2 | 8 | 4 · scale: 2 · max: 8 · source: none · show: 0 · label: matzos
  - say: "Build the bars for Eli and Yosef."
  - how: One step is Avi's 2 matzos. | Eli has 4 copies of Avi's bar. | Yosef has 2 copies.
- learn 2: t "An *equation* says it with numbers. Here we write the *big* amount first." · picture {"type":"tiles","w":["8","=","4","×","2"],"hi":[0]}
- learn 3: t "Know the *big* amount? *Divide* to find the small one."
  - act `barmodel` · story: Shlomo rolled 24 matzos. That is 4 times as many as Dovid. How many did Dovid roll? · shape: times · vals: {"big":24,"times":4} · ask: small · unit: matzos · names: {"big":"Shlomo","small":"Dovid"}
  - say: "Build the bar model to find Dovid's matzos."
  - how: Shlomo's 24 is all 4 copies. | Dovid's amount is one copy. | Share 24 into 4 equal parts.
- learn 4: t "How many *more*? Find both amounts. Then *subtract*." · picture {"type":"emoji","rows":true,"group":5,"n":20,"e":"🫓"}
  - act `cloze` · q: Dovid rolled 5 matzos. Ezra rolled 4 times as many. · t: Ezra rolled ___ more than Dovid. · o: 15 | 20 | 25 · a: 15
  - say: "Pick how many more Ezra rolled."
  - how: Find Ezra's amount first. | More means take away Dovid's amount.
- Try 1: `match` · q: These equations start with the big amount. · pairs: [24 is 4 times as many as 6 / 24 = 4 × 6] | [10 is 4 more than 6 / 10 = 6 + 4] | [28 is 4 times as many as 7 / 28 = 4 × 7]
  - say: "Match each sentence to its equation."
  - how: Times as many: look for ×. | More than: look for +.
  - tap the reason: q "Why is 10 = 6 + 4 not times as many?" o It adds 4 more: no copies | It has no 24 in it | Its numbers are too small (right: It adds 4 more: no copies)
- Try 2: `write` · q: At the bakery, Eli packed 30 matzos. Zev packed 5. · find: Eli packed how many times as many as Zev? · what: answer · keys: [object Object] | [object Object] · traps: [object Object] · min: 5 · max: 16 · model: Eli packed 6 times as many matzos as Zev.
  - say: "Write how many times as many matzos Eli packed."
  - how: Divide the big amount by the small one. | Start with Eli: he packed more.
- Try 3: `edit` (mis) · mis: true · t: Avi rolled 6 matzos. Moshe really rolled 3 times as many as Avi's 6. Moshe rolled 9 matzos. · fix: [object Object]
  - say: "Fix the wrong number in the bakery note."
  - how: Read each number in the note. | Times as many: multiply, do not add.
  - tap the reason: q "Why is 18 right?" o 3 copies of 6 make 18 | 18 is bigger than 9 | 6 + 3 = 18 (right: 3 copies of 6 make 18)
- done: "*Times as many* means copies: multiply. Know the big amount? *Divide*."
- Show me fallback "How to do it": "Times as many: multiply the small amount.\nKnow the big amount? Divide to find the small one, or how many times.\nHow many MORE? Find both amounts, then subtract."

### MATH.OPS.L05.05 (`mission`, band E45)
- today: "Decide what the leftover means, and solve two-step stories" · why: "Planning for Lag BaOmer: cars, cookies, seforim and pencils."
- hook (`whatswrong`, pic 🚗): t "Lag BaOmer trip: 26 boys, 4 boys in each car. The plan says 26 ÷ 4 = 6, so 6 cars." q "What is wrong with the plan?" o Nothing, 6 cars is right | 2 boys have no ride | Each car needs 6 boys. pay "*2 boys* would stay home! We need *7* cars."
- learn 1: t "Divide: 26 ÷ 4 = 6 R2. *Everyone* needs a ride? Add *one more* car." · picture {"type":"emoji","rows":true,"group":4,"n":26,"e":"👦"}
  - act `write` · q: 30 boys, 4 in each car. How many cars are needed? · what: answer · keys: [object Object] | [object Object] · traps: [object Object] · min: 5 · max: 20 · model: We need 8 cars, so every boy gets a ride.
  - say: "Write how many cars 30 boys need, 4 in each car."
  - how: Divide 30 by 4. | Do the boys left over need a ride too?
- learn 2: t "One division, *three* answers. Read what the *question* asks."
  - act `match` · q: 43 ÷ 8 = 5 R3. A van or a pack holds 8. · pairs: [43 boys: how many vans are needed? / 6] | [43 drinks: how many packs filled completely? / 5] | [43 drinks: how many left over? / 3]
  - say: "Match each question to its answer."
  - how: Everyone needs a seat? One more for the leftover. | Only full ones count? Drop the leftover. | It asks what is left? The leftover is the answer.
- learn 3: t "Some plans take *two steps*. Find the total. Then take away." · picture {"type":"organizer","shape":"chain","join":"then","slots":["Step 1: drinks in all","Step 2: drinks left"],"cards":["6 packs × 12 = 72","72 − 58 given out = 14"]}
- Try 1: `hop` · q: 68 cookies, 7 in each box. · start: 0 · add: 63 · unit: 7 · from: 0 · to: 70 · land: true
  - say: "Hop 7 cookies per box. Tap where the last full box ends."
  - how: Each hop fills one box of 7. | Stop before you pass 68.
  - tap the reason: q "68 cookies, 7 in a box. How many are left over?" o 5: from 63 up to 68 | 9: the full boxes | 1: one more box (right: 5: from 63 up to 68)
- Try 2: `cloze` · q: Rebbi packs 128 seforim for the bungalow shul. Each shelf holds 10. · t: ___ shelves are filled completely. · o: 12 | 13 | 8 · a: 12
  - say: "Pick how many shelves are filled completely."
  - how: Divide 128 by 10. | A shelf with only some seforim is not full.
  - tap the reason: q "Why not 13?" o The last 8 seforim cannot fill a shelf | Always drop what is left | 13 is an odd number (right: The last 8 seforim cannot fill a shelf)
- Try 3: `organizer` · shape: chain · join: then · q: Avi buys 5 packs of 12 pencils for the trip. He gives 19 to Baruch. · slots: Step 1: pencils in all | Step 2: pencils left · cards: 60 | 41 · extra: 31 | 79
  - say: "Put the right number in each step of the plan."
  - how: Step 1: 5 packs of 12. | Step 2: take away the 19 he gave.
- done: "Divide, then decide: *one more*, *drop it*, or *use* the leftover."
- Show me fallback "How to do it": "Divide first. Then ask what the leftover means.\nEveryone needs a place? Add one more. Only full ones count? Drop it. Asks what is left? The leftover is the answer.\nTwo steps? Find the total first, then take away."

