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
| **Learn** | scene3d blocks: build $157 (flat $100, rod $10, cube $1; Break a hundred) · organizer chain he fills with numbers he works out: $100s each (0, worked), $10s after the trade (15), $10s each (2), $1s after the trade (37), $1s each and left (6 R1) · table picture: 157 ÷ 6 written round by round; "R means remainder: what is left"; 157 ÷ 6 = 26 R1 · Who's right: 913 ÷ 7 (13 R3 or 130 R3) | graph: build Eli's and Yosef's bars (4 and 2 copies of Avi's) · picture: an equation, big amount first (8 = 4 × 2) · barmodel times: know the big amount, divide · cloze over 4 rows of 5 matzos: how many more (he finds Ezra's 20 first; 20 is a wrong card) | area: cover a seat for each of 12 boys in cars of 5 · write: 33 boys, 5 per car (trap: 6 cars) · sort: one more / drop it / use the leftover (5 questions) · picture: a two-step chain worked out (6 × 12 = 72, 72 − 58 = 14) |
| **Try it** | cloze: 832 ÷ 4, the 0 in the tens (why) · write: 350 latkes for 8 tables: each gets 43, 6 left (he divides and says the whole answer) · storymap: every round of 1187 ÷ 8 and the whole answer 148 R3 (why: 8 × 148 + 3) | match: sentences to equations (× or +) (why) · write: 30 and 5, how many times as many (trap: the reversed sentence) · edit (mis): "Moshe really rolled 3 times as many. Moshe rolled 9." fix 9 to 18 (why) | organizer chain he fills: 5 packs of 12 pencils, gives 19 (60, then 41) · cloze: 68 water bottles, boxes of 7, how many left over (why) · storymap: 128 seforim, shelves of 10: filled completely and left over (why) |
| **Real making (A4)** | organizer (numbers he works out), write, storymap | graph, barmodel, write (+ edit) | write, organizer (numbers he works out) |
| **New kit kind used** | organizer, write | graph, barmodel, write, edit | write, organizer |
| **Judging screen** | Who's right (a skipped 0: the classic long-division mistake) | edit (mis: adding for "times as many": the heart of 4.OA.2) | none |
| **Retrieval** | Grade 3 multiplication facts (6 × 2, 8 × 4) inside every round | .02: dividing (24 ÷ 4, 30 ÷ 5) | .02: dividing with a remainder (30 ÷ 4, 68 ÷ 7, 128 ÷ 10) |
| **Move or chant (A8)** | none (Grade 4) | none | none |
| **New words (Gr 4: at most 3)** | *long division*, *remainder* (R) | *times as many*, *equation* | *leftover*, "one more" (not "round up": that is rounding in Grade 4) |

**Master prompt 4.3 (merged 2026-11-30 06:30):** the opening pictures: .02 the lit Chanukah menorah (art/, chanukah-menorah-all-lit), .05 the class-trip vans picture made for this lesson (core-math-ops0505-today; the lesson now says vans), .04 a matzah-bakery picture ordered (docs/art-orders/QUEUE.md #3; the opening keeps its 3 pairs of matzos until it comes). The reading organizer is now in .02 only (orgmix): .05's two steps are a bar model (learn) and a storymap of the two steps (Try 1). "write" is not real making in math (writemake): every lesson still has 2+ other real making screens (.02 scene3d, organizer, storymap; .04 graph, barmodel; .05 barmodel, storymap). Only .02 ends with write (writelast). Sentences with ÷ and = shortened (short).

**Plan review (fresh reviewer, 2026-11-30):** no wrong answers; 19 required points, all fixed in the lesson data before the lesson review: three true wrong cards made false; the edit note says "really 3 times as many" so only the number can be fixed; *remainder* and *equation* taught on learn cards; the whole quotient is written (43 R6 in words) and picked (148 R3); "how many more" makes him find both amounts; .05 makes him divide himself (30 ÷ 4, 68 ÷ 7, 128 ÷ 10) and practises "left over" and "filled completely"; the order-like chains now hold numbers he works out; one storymap in the unit (a stand-in for the long-division frame, KIT-WISHLIST 26); 41 appears once; the why line no longer gives away the hook. Not done: a concrete trade with 3D blocks (scene3d blocks check the value only, so a trade cannot be checked; the "share" kind, KIT-WISHLIST 25, is the real fix).

**Capped list and pattern check (A5, PATTERNS.md 2026-11-29 22:05, the coordinator's pass-7 copy on claude/work-coordinator-6; main still had 15:50):** frog hop once in the unit (.05, first Try it: the line shows full boxes and the leftover; .04 has none) · no order strip, no tiles · guess-button hooks in .02 and .05 only (not two in a row) · hook kinds puzzle / notice / whatswrong, looks: money buttons / a bar graph / a plan to check · first Try it kinds cloze / match / hop · last Try it storymap / edit / organizer (no lesson ends with write) · Who's right in 1 of 3, mistake activity in 1 of 3 · sort and match together: 0 / 1 / 1 · no move cards (Grade 4) · barmodel in 1 of 3 lessons · storymap once in the unit, never first · gimmick words (code, secret, mission, detective, expert): none in what a boy reads · styles build / discover / mission. The id order is the boy's order.

**Read-aloud check (A3), Grade 4 alone:** hard words he may stumble on, each taught or replaced: *remainder* (taught: "1 is left" in the chain, then R1 in the table), *long division* (taught: the table is the sharing written down), *equation* (taught on its own learn card: 8 = 4 × 2, big amount first), *quotient*: NOT used. Kept as everyday: share, trade, bills, copies, leftover, cooler. "Lag BaOmer", "matzah", "latkes", "gelt": known words for a frum Grade 4 boy.

## Lesson review (3 rounds, fresh reviewer each time) and the bored-boy test

| Lesson | 1 Goal | 2 Method | 3 Progr. | 4 Thinking | 5 Mistakes | 6 Age/words | 7 Taught→asked | 8 Correct | 9 Warm | 10 Variety/making | 11 Visuals | Fun |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| .02 round 3 | 4 | 3 | 3 | 3 | 4 | 4 | 2 → fixed | 3 | 4 | 3 | 2 → fixed | 3 |
| .04 round 3 | 5 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 3 |
| .05 round 3 | 4 | 3 | 3 | 3 | 3 | 4 | 3 | 4 | 4 | 3 | 2 → fixed | 3 |

No wrong answer in any round. After round 3 (A9: no 4th round), every 2 was fixed:
- .02 point 7: the Show me "How to do it" box came from the shared pack's per-question function (it takes away groups and printed the remainder). The unit file now gives .02 its own per-question box (place by place, never a number of the answer), and removes .05's old one ("whole number part", not taught) so the unit's box shows.
- .02 point 11: a 3D blocks card first (scene3d blocks: build Zaidy's 57; flat = 00, rod = 0, cube = ; Break a hundred shows the trade).
- .05 point 11: a car-seat grid he covers (area: rows of 5 seats, 12 boys: the last car holds 2).
Also fixed after round 3: R no longer appears before it is taught; .05 Try it order (organizer, cloze, storymap) no longer starts like .02; the sort cards no longer match their bins word for word.
Scores of 3 (listed, not held, CLAUDE.md ship rule): method, progression and thinking in .02 and .05 (long division would be stronger with a real share kind and a written frame: KIT-WISHLIST 25, 26); variety in .02 and .05 (cloze and write each appear in two lessons); Fun 3 in all three.

**Bored-boy test** (fresh agent, the 3 lessons and G3-MATH.MEAS L04.01-.05): fixed every item in 2+ lessons of the unit: every name different (Refael, Gedalya, Mendy, Ari, Yehuda, Tzvi, Pinchas, Nissim, Ezra ...); fewer ÷4/×4 (cars of 5, 24 = 3 × 8); "multiply, not add" wording gone; each done line a different shape; the .02 hook pay is no longer a command ("Trade it!"); .02 hook is a 2-button "would you"; the chain look only in .02 learn and .05 Try it; the match only in .04 (.05 has a sort); food reduced (dreidels, water bottles); "trip" twice. Kept on purpose: a write screen in .02 and .05 (explaining the leftover is the skill), the Grade 4-5 "tap the reason" after Try its (the gate requires 2).

## Every text, written out (generated from the lesson data)

### MATH.OPS.L05.02 (`build`, band E45)
- today: "Long division: share one place at a time" · why: "Zaidy gives Chanukah gelt to 6 grandsons. Long division shares it fairly."
- hook (`wouldyou`, pic 💵, picture {"type":"photo","id":"g4ops-hook-menorah","file":"chanukah-menorah-all-lit.webp","w":887,"h":280,"alt":"A Chanukah menorah with all its candles lit"}): t "Chanukah gelt: *$157*, one $100, five $10s, seven $1s. Six grandsons share it." q "What would you do with the $100?" o Give it to the oldest boy | Trade it for ten $10s. pay "Ten $10s plus five more: now *15 tens* to share."
- learn 1: t "A *flat* is $100. A *rod* is $10. A cube is $1."
  - act `scene3d` · model: blocks · n: 157 · start: {"h":0,"t":0,"o":0} · brk: true
  - say: "Build Zaidy's $157 with blocks."
  - how: One flat for the $100. | A rod for each $10, a cube for each $1. | Try Break a hundred: one flat becomes ten rods.
- learn 2: t "Share the *biggest* bills first. Trade what you cannot share."
  - act `organizer` · shape: chain · join: then · q: $157 for 6 grandsons · slots: Hundreds each | Tens after the trade | Tens each | Ones after the trade | Ones each, and left over · cards: 0 | 15 | 2 | 37 | 6 each, 1 left · show: 0 · extra: 1 | 3
  - say: "Fill in Zaidy's sharing, bill by bill."
  - how: One $100 cannot go to 6 boys. | How many 6s fit in 15? | Trade the $10s left for $1s. Add the seven $1s.
- learn 3: t "Same sharing, written short: *long division*. *R* means *remainder*: what is left. 157 ÷ 6 = 26 R1." · picture {"type":"table","head":["157 ÷ 6","Round 1: tens","Round 2: ones"],"rows":[["Divide","15 ÷ 6 = 2","37 ÷ 6 = 6"],["Multiply, subtract","12 used, 3 left","36 used, 1 left"],["Bring down","trade, add the 7: 37","nothing to bring: R1"]],"hi":[[2,2]]}
- learn 4: Who's right: q "913 ÷ 7 = ?" Shimon: 13 R3 · Akiva: 130 R3 (right: Akiva). why "Shimon forgot the ones place. 7 cannot go into 3: write *0*."
- Try 1: `cloze` · q: 832 Chanukah candles for 4 classes. 8 hundreds ÷ 4 = 2 each. Now share the 3 tens. · t: Each class gets ___ tens. · o: 0 | 1 | 3 · a: 0
  - say: "Tap the tens each class gets."
  - how: Can 3 tens go to 4 classes? | Look back at Shimon and Akiva.
  - tap the reason: q "Why write the 0?" o It holds the tens place: 208, not 28 | A 0 means a mistake | It makes the answer smaller (right: It holds the tens place: 208, not 28)
- Try 2: `storymap` · q: 1187 ÷ 8 · slots: Hundreds: each gets | Hundreds left | Tens: each gets | Ones after the trade | The whole answer · cards: 1 | 3 | 4 | 67 | 148 R3 · extra: 2 | 18 R3
  - say: "Fill in each round of 1187 ÷ 8, then the whole answer."
  - how: 1 thousand is 10 hundreds: start with 11 hundreds ÷ 8. | Trade the hundreds left for tens. Bring down the 8. | The remainder must be smaller than 8.
  - tap the reason: q "How do you know 148 R3 is right?" o 8 × 148 + 3 = 1187 | 1187 − 148 = 3 | 148 + 3 + 8 = 1187 (right: 8 × 148 + 3 = 1187)
- Try 3: `write` · q: The yeshiva party has 350 dreidels for 8 classes. · find: How many does each class get? How many are left? · what: answer · keys: [object Object] | [object Object] · traps: [object Object] | [object Object] · min: 4 · max: 20 · model: Each class gets 43 dreidels, and 6 are left.
  - say: "Tell how many dreidels each class gets, and the extras."
  - how: Share 35 tens by 8 first. | Trade the tens left for ones. Then share the ones.
- done: "Zaidy's $157? $26 each, and $1 left. That is *long division*."
- Show me fallback "How to do it": "Share the biggest place first. 1 thousand is 10 hundreds. Then tens, then ones.\nWhat is left trades down to the next place. Bring down the next digit.\nNot enough to share? Write 0 on top. The remainder is smaller than the number you divide by.\nType it like 23 R4. Nothing left? Type just the number."

### MATH.OPS.L05.04 (`discover`, band E45)
- today: "Times as many: copies of the small amount" · why: "At the matzah bakery, times as many tells you who rolled how many."
- hook (`notice`, pic undefined, picture {"type":"emoji","group":2,"n":6,"e":"🫓"}): t "At the matzah bakery, Chaim rolled 2 matzos. Nissim rolled these 6." q "Look at Nissim's pairs. What do you notice?" (no buttons). pay "Each pair is Chaim's 2. *3* pairs: 6 is *3 times as many* as 2."
- learn 1: t "*Times as many* means copies of the small amount."
  - act `graph` · kind: bar · title: Matzos rolled · q: Refael rolled 2 matzos. Gedalya rolled 4 times as many. Yosef rolled 2 times as many. · cats: Refael | Gedalya | Yosef · data: 2 | 8 | 4 · scale: 2 · max: 8 · source: none · show: 0 · label: matzos
  - say: "Build the bars for Gedalya and Yosef."
  - how: One step is Refael's 2 matzos. | Gedalya has 4 copies of Refael's bar. | Yosef has 2 copies.
- learn 2: t "An *equation* says it with numbers. Gedalya's 8 is 4 times Refael's 2. Here we write the *big* amount first." · picture {"type":"tiles","w":["8","=","4","×","2"],"hi":[0]}
- learn 3: t "Given the *big* amount? *Divide* it into equal copies."
  - act `barmodel` · story: Mendy rolled 24 matzos. That is 3 times as many as Ari. How many did Ari roll? · shape: times · vals: {"big":24,"times":3} · ask: small · unit: matzos · names: {"big":"Mendy","small":"Ari"}
  - say: "Show Mendy's 24 as 3 equal parts."
  - how: Mendy's 24 is all 3 copies. | Ari's amount is one copy. | Share 24 into 3 equal parts.
- learn 4: t "How many *more*? Find both amounts. Then *subtract*."
  - act `cloze` · q: Dovid rolled 5 matzos. Ezra rolled 4 times as many. · t: Ezra rolled ___ more than Dovid. · o: 15 | 20 | 25 · a: 15
  - say: "Pick how many more Ezra rolled."
  - how: Find Ezra's amount first. | More means take away Dovid's amount.
- Try 1: `match` · q: These equations start with the big amount. · pairs: [12 is 3 times as many as 4 / 12 = 3 × 4] | [7 is 3 more than 4 / 7 = 4 + 3] | [12 is 8 more than 4 / 12 = 4 + 8]
  - say: "Match each sentence to its equation."
  - how: Times as many: look for ×. | More than: look for +.
  - tap the reason: q "Why is 12 = 4 + 8 not times as many?" o It adds 8 more: no copies | It has no 3 in it | 12 is too small (right: It adds 8 more: no copies)
- Try 2: `write` · q: At the bakery, Eli packed 30 matzos. Zev packed 5. · find: Eli packed how many times as many as Zev? · what: answer · keys: [object Object] | [object Object] · traps: [object Object] · min: 5 · max: 16 · model: Eli packed 6 times as many matzos as Zev.
  - say: "Write how many times as many matzos Eli packed."
  - how: Divide the big amount by the small one. | Start with Eli: he packed more.
- Try 3: `edit` (mis) · mis: true · t: Yehuda rolled 6 matzos: we counted. Tzvi rolled 3 times as many. So Tzvi rolled 9 matzos. · fix: [object Object]
  - say: "Fix the wrong number in the bakery note."
  - how: Read each number in the note. | How many copies of 6?
  - tap the reason: q "Why is 18 right?" o 3 copies of 6 make 18 | 18 is bigger than 9 | 6 + 3 = 18 (right: 3 copies of 6 make 18)
- done: "Nissim's 6 is 3 copies of Chaim's 2. That is *times as many*."
- Show me fallback "How to do it": "Times as many: multiply the small amount.\nKnow the big amount? Divide to find the small one, or how many times.\nHow many MORE? Find both amounts, then subtract."

### MATH.OPS.L05.05 (`mission`, band E45)
- today: "Decide what the leftover means, and solve two-step stories" · why: "Planning for Lag BaOmer: vans, water bottles, seforim and pencils."
- hook (`whatswrong`, pic 🚐, picture {"type":"photo","id":"g4ops-hook-vans","file":"core-math-ops0505-today.webp","w":1100,"h":250,"alt":"Rebbi watches the boys climb into the vans"}): t "Lag BaOmer trip: 27 boys, 5 in each van. Rebbi's plan: 27 ÷ 5 = 5 R2. So 5 vans." q "What is wrong with the plan?" o Nothing, 5 vans is right | 2 boys have no ride | Each van needs 2 boys. pay "*2 boys* would stay home! We need *6* vans."
- learn 1: t "Each row is a van with *5* seats."
  - act `area` · shape: xxxxx | xxxxx | xx... · unit: seats · ask: none
  - say: "Cover a seat for each of 12 boys, row by row."
  - how: Fill one van before the next. | Look at the last van. Do those boys need it?
- learn 2: t "27 ÷ 5 = 5 R2. *Everyone* needs a ride? Add *one more* van."
  - act `write` · q: 33 ÷ 5 · what: answer · keys: [object Object] | [object Object] · traps: [object Object] · min: 4 · max: 20 · model: We need 7 vans, so every boy gets a ride.
  - say: "Write how many vans 33 boys need, 5 per van."
  - how: Divide 33 by 5. | Do the boys left over need a ride too?
- learn 3: t "Read what the question asks about the *leftover*."
  - act `sort` · bins: Add one more | Drop it | Use the leftover · cards: [43 boys, vans of 8: how many vans so nobody stays home? / 0] | [43 drinks, packs of 8: how many packs are filled completely? / 1] | [43 drinks, packs of 8: how many drinks have no pack? / 2] | [50 boys, tables of 6: how many tables so every boy sits? / 0] | [50 seforim, shelves of 6: how many seforim are not on a full shelf? / 2]
  - say: "Sort each question by what the leftover means."
  - how: Everyone needs a place? One more. | Only full ones count? Drop it. | It asks what is left? Use it.
- learn 4: t "*Two steps*: how many in all, then how many gone."
  - act `barmodel` · story: Rebbi buys 6 packs of 12 drinks: 72 drinks. The boys drink 58. How many are left? · shape: join · vals: {"whole":72,"part":58} · ask: part2 · unit: drinks
  - say: "Build the bar model for step 2: what is left."
  - how: Step 1 is done: 6 × 12 = 72 in all. | The whole bar is 72. One part is 58.
- Try 1: `storymap` · q: Pinchas buys 5 packs of 12 pencils. He gives 19 to Baruch. · slots: Step 1: pencils in all | Step 2: pencils left · cards: 60 | 41 · extra: 31 | 79
  - say: "Fill in both steps of Pinchas's plan."
  - how: Step 1: 5 packs of 12. | Step 2: take away the 19 he gave.
  - tap the reason: q "Why find all the pencils first?" o You need the total before taking 19 away | Multiplying always comes first | 19 is a small number (right: You need the total before taking 19 away)
- Try 2: `write` · q: Rebbi has 128 seforim. Each shelf holds 10. · find: How many shelves are full? How many seforim are left? · what: answer · keys: [object Object] | [object Object] · traps: [object Object] · min: 6 · max: 20 · model: Rebbi fills 12 shelves, and 8 seforim are left.
  - say: "Write how many shelves are full and how many seforim are left."
  - how: Divide 128 by 10. | Only full shelves count. The rest are left over.
- Try 3: `cloze` · q: 68 water bottles, 7 in each box. 9 boxes are full. · t: ___ bottles are left over. · o: 5 | 9 | 10 · a: 5
  - say: "Tap how many bottles are left over."
  - how: How many bottles are in the 9 full boxes? | Count up from there to 68.
  - tap the reason: q "Why 5?" o 68 − 63 = 5 bottles have no box | 5 boxes are full | One more box makes 10 (right: 68 − 63 = 5 bottles have no box)
- done: "Divide, then decide: *one more*, *drop it*, or *use* the leftover."
- Show me fallback "How to do it": "Divide first. Then ask what the leftover means.\nEveryone needs a place? Add one more. Only full ones count? Drop it. Asks what is left? The leftover is the answer.\nTwo steps? Find the total first, then take away."


**Kit share (KIT-WISHLIST 25, kit-4, 2026-11-30):** .02 learn card 2 now uses the new `share` kind: he shares Zaidy's real bills ($157 among 6 grandsons) himself, trading the $100 and the $10s left, then types each share and what is left. The organizer chain stood in for it until now.
