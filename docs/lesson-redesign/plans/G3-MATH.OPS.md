# G3-MATH.OPS: Grade 3 operations (MATH.OPS.L04.01-.09), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... a lot more colorful visuals ... boys learning and producing: building, explaining, solving. No repetition, no routine. Every screen should look different."
**The one-line check for this unit:** a Grade 3 boy KNOWS his times facts by strategy (easy rules, doubles, ten-minus-one, break apart, turn around), DIVIDES by sharing, by grouping and by thinking "times backwards", MULTIPLIES by tens, ESTIMATES to check, and SOLVES two-step stories. He builds every idea on a model first (ten frame, area, bar model, 3D rods, graph), then says it in numbers.

**Two boy's orders, both checked:**
- G3Math page (packs/G3Math.html LIST): .04 → .05 → .06 → .01 → .07 → .02 → .08 → (MATH.PV.L04.01 rounding) → .03 → .09.
- SkillFlow lane (src/SkillFlowData.js, OPS): (Gr 2 OPS.L03.06) → .03 → .04 → .05 → .06 → .01 → .07 → .02 → .08 → .09.
- **Id order** (what the gate sorts by): .01 … .09. The gate also sees the half-built unit: after batch 1 the set is .04 .05 .06; after batch 2 it is .01 .02 .04 .05 .06 .07 (so .02 sits next to .04 for a while).

**Batches:** batch 1 = .04, .05, .06 · batch 2 = .01, .02, .07 · batch 3 = .08, .03, .09.
**Where it is built (master prompt 4.2, ONE FILE PER UNIT):** everything goes in **`src/U_G3_MATH_OPS.html`**, copied from `docs/lesson-redesign/UNIT-FILE-TEMPLATE.html` (already named in `src/Units.js`). Each lesson is `L('MATH.OPS.L04.0x', { style, band:'B23', pic, today, hook, learn, play, done })` with the data below, word for word. It replaces the Round 1 `B[...]` block at load; `src/OneBiteDataMath.html` is never edited. Help-box fixes go in the same file (see "Help boxes"); generator fixes are a separate small pull request (see "Unfair check questions").
**Tested:** every activity below was run through `OBK.err(act, 'B23')` with the real kit (src/OneBiteKit.html + src/CoreKitActs.html loaded in node), plus a script copy of the gate rules (hook, learn, count, kinds, kinds2, judge, sortmatch, make, realmake, capped, visual, song, gimmick, words, nowline, say length, today length) and the unit rules (style, hook kind, first Try it, Who's right, hop, guess buttons, mistake, order). All pass. The three write screens were tested with fair and unfair answers through the kit's own write check (results under each lesson's notes and in "Write screens").
**Kit:** every kind used is DONE. New kinds used: area, graph, coins, barmodel, organizer (chain, web, compare), write, edit, scene3d.
**scene3d fallback (.08 only):** scene3d's first look was waiting for the HoS. Build batch 3 when it is live. If it is not live then, .08 learn 1 becomes `{type:'blocks', n:80, q:'4 × 20', say:'Build 4 groups of 2 tens.', how:['20 is 2 tens.','4 groups of 2 tens.']}` with t "4 × 20 is 4 groups of *2 tens*. Build it." and .08's style becomes `build` (.05 is also `build`; the two are never next to each other in any order, and the unit then uses 8 styles, well over stylemix's 4). .01 stays `levels`. Blocks and graph then give .08 its 2 real making screens.
**Visual Support Plan:** `docs/visual-plans/G3-MATH.OPS.md` is written with batch 1 (CLAUDE.md). HIGH items: the arrays (area, ten frame), the bar model for every story, the number line for rounding.

## The plan at a glance

| | .04 Easy times | .05 Times 3-4-6 | .06 Times 7-8-9 | .01 Facts to 10×10 | .07 Fair shares | .02 Missing factor | .08 Tens times | .03 Good guess | .09 Four-way stories |
|---|---|---|---|---|---|---|---|---|---|
| Style | `discover` | `build` | `story` | `levels` | `mission` | `teachback` | `immersive` (fallback `build`) | `case` | `workshop` |
| Setting | class pushka | Shabbos guests at home | beis medrash shiur | Rebbe's classroom | Lag Ba'omer trip | Seder preparations | yeshiva supply room | shul seforim sale | class siyum plan |
| Hook | `riddle`, 3 buttons | `puzzle`, none | `story`, 2 buttons | `fact`, none | `wouldyou`, none | `mystery`, none | `compare`, 3 buttons | `whatswrong`, none | `predict`, none |
| Learn | tenframe · coins · cloze + move · Who's right | area · cloze · move · chain picture | hop + move · organizer chain · area | area · blocks · move | cloze · barmodel + ÷ table · Who's right · move | storymap · move · match | scene3d · tiles · move | blocks · cloze + line · move | area · tenframe + move · Who's right |
| Try it | match → tiles → graph | barmodel → storymap → findall | tiles → match → write | findall → organizer web → edit | organizer compare → findall → sort | order → write → tiles | graph → coins → edit | hop → organizer compare → sort | storymap → barmodel → write |
| Real making | tenframe, graph | barmodel, storymap | organizer, write | blocks, organizer | barmodel, organizer | storymap, write | scene3d, graph | blocks, organizer | tenframe, storymap, barmodel, write |
| Judging | Who's right | none | none | edit (mis) | Who's right | none | edit (mis) | sort (mis) | Who's right |
| Capped kinds | tiles | none | hop, tiles | none | none | order, tiles | tiles | hop | none |

## Lesson by lesson (every word a boy sees; data exactly as it goes into L(...))

Notation: `say` is the orange NOW strip (an action word from the gate's NOW_VERB list first, never a question, 12 words or fewer); `how` lines fade (line 1 helps alone, no line gives the answer); `q` is the story for the READ panel and never repeats `say`. Every learn card has a *key word*; every sentence 10 words or fewer.

### .04 Easy times: 0, 1, 2, 5, 10 (`discover`, batch 1)
- **Skill:** Multiply by 0, 1, 2, 5 and 10; find a missing number by counting by 2s, 5s or 10s.
- **Expert:** Knows the rules without counting: times 1 stays the same, times 0 is 0, times 2 is a double, times 10 puts a 0 on the end, times 5 is half of times 10. For "5 × ? = 30" he counts by 5s and counts his counts.
- **Method:** Discover: he tries it first (dots in a ten frame, real dimes, half of a times-10 fact), sees the pattern (the 0 on the end, half), and only then the rule gets its name. Picture graph last (picture → abstract).
- **Setting:** The class pushka with Rabbi Ades; Mendy.
- **New words:** *times* (×) · **Retrieval:** Gr 2 arrays (OPS.L03.04), skip counting by 5s and 10s (NUM.L03.02).
- **today:** "Easy times: 0, 1, 2, 5 and 10"
- **Hook** (`riddle`, 3 buttons, pic ❓): t "I am a number. Any number *times* me stays the same." q "Which number am I?" o ["0","1","10"]. pay "*1*! One group of 7 is just 7."
- **Learn 1** (`tenframe`): t "*Times* means groups of. 3 × 5 is 3 groups of 5." · act `{"type":"tenframe","n":15,"q":"3 × 5","say":"Fill 3 rows of 5 dots.","how":["Each row of the frame holds 5.","Fill one row. Then the next."]}`
- **Learn 2** (`coins`): t "Dimes are *10* each. Watch the last digit as you count." · act `{"type":"coins","total":70,"coins":["d"],"q":"70¢ for the class pushka","say":"Make 70¢ with dimes only.","how":["Count by 10s as you drop each dime.","Stop at 70. Count your dimes."]}`
- **Learn 3** (`cloze`): t "Times 10 ends in *0*. Times 5 is half of that." · m `{"type":"move","t":"Show 10 fingers. Hide one hand. Half of 10 is 5!"}` · act `{"type":"cloze","t":"6 × 10 = 60. So 6 × 5 = ___.","o":["30","60","11"],"a":"30","say":"Tap half of 6 × 10.","how":["Times 5 is half of times 10.","Half of 6 tens is 3 tens."]}`
- **Learn 4** (Who's right): `{"who":{"q":"*0 × 8* = ?","o":[["Moshe","8"],["Ezra","0"]],"a":1,"why":"Zero groups of 8 is *nothing*."}}`
- **Try 1** (`match`): `{"type":"match","q":"Rabbi Ades writes the easy facts.","pairs":[["0 × 9","0"],["1 × 9","9"],["5 × 8","40"],["10 × 9","90"]],"say":"Match each fact to its answer.","how":["Times 0 is 0. Times 1 stays the same.","Times 5 is half of times 10."]}`
- **Try 2** (`tiles`): `{"type":"tiles","q":"Mendy has 2 packs of pencils. Each pack has 8.","w":["2 × 8","= 8 + 8","So Mendy has 16."],"extra":["= 2 + 8","So Mendy has 10."],"say":"Build the times fact for Mendy's pencils.","how":["2 packs of 8 is 2 × 8.","Times 2 is a double."]}`
- **Try 3** (`graph`): `{"type":"graph","kind":"picture","title":"Cents in our class pushka","cats":["Sun","Mon","Tue","Wed"],"data":[15,30,20,35],"scale":5,"pic":"⭐","source":"table","say":"Build the graph. Each star stands for 5¢.","how":["Count by 5s up to the number.","The number of counts is the number of stars."]}`
- **done:** "You know the easy facts: *0, 1, 2, 5 and 10*."
- **Notes:** Move shown on the working cloze card (half of 10). Real making: tenframe, graph.

### .05 Times 3, 4, 6 (`build`, batch 1)
- **Skill:** Multiply by 3, 4 and 6 from facts he knows; turn a fact around.
- **Expert:** Times 3 = double, then one more group; times 4 = double, then double again; times 6 = times 3, then double. Turns 8 × 3 into 3 × 8.
- **Method:** Build: he builds the array (area), sees the double-double on a picture of 4 rows, reads the times-6 chain, then builds harder ones alone (bar model, cups plan, plans that make 24). I do / we do / you do.
- **Setting:** Shabbos guests at the Abergel home; Ovadia and Abba.
- **New words:** none · **Retrieval:** .04 doubles, ×5, ×1 (24 × 1).
- **today:** "Times 3, 4 and 6 from facts you know"
- **Hook** (`puzzle`, no buttons, pic 🥖, m `{"type":"emoji","e":"🥖","n":21,"rows":true,"group":7}`): t "Ovadia knows *2 × 7 = 14*. Abba asks for 3 × 7." q "How can 2 × 7 help him?". pay "Add *one more group*: 14 + 7 = 21."
- **Learn 1** (`area`): t "Times *3*: a double, then one more group." · act `{"type":"area","w":6,"h":3,"ask":"multiply","q":"3 rows of 6 cups","say":"Cover 3 rows of 6. Then pick the times fact.","how":["Cover 2 rows first: a double.","Then one more row of 6."]}`
- **Learn 2** (`cloze`): t "Times *4*: double it, then double again." · m `{"type":"emoji","e":"🍽️","n":28,"rows":true,"group":7}` · act `{"type":"cloze","t":"4 × 7: double 7 is 14. Double 14 is ___.","o":["28","21","18"],"a":"28","say":"Tap the double of 14.","how":["Double means add it to itself.","14 + 14: tens, then ones."]}`
- **Learn 3** (picture): t "Times 4 is *two doubles*." · m `{"type":"move","t":"Point to 1 table. Double: 2 tables. Double again: 4 tables!"}`
- **Learn 4** (picture): t "Times *6*: find times 3, then double it." · m `{"type":"organizer","shape":"chain","join":"then","slots":["Times 3","Double it","Times 6"],"cards":["3 × 5 = 15","15 + 15","6 × 5 = 30"]}`
- **Try 1** (`barmodel`): `{"type":"barmodel","story":"Abba sets 3 tables for Shabbos. Each table gets 8 challah rolls. How many rolls?","shape":"times","choose":["join","times"],"vals":{"small":8,"times":3},"ask":"big","unit":"rolls","say":"Build the bars for the Shabbos tables.","how":["One short bar is one table of 8.","Times 3: double 8, then one more 8."]}`
- **Try 2** (`storymap`): `{"type":"storymap","q":"Abba puts 9 cups on every table.","slots":["3 tables","4 tables","6 tables"],"cards":["27","36","54"],"extra":["45"],"say":"Fill in the cups for 3, 4 and 6 tables.","how":["Start from 2 tables: 18 cups.","Then one more 9, or double."]}`
- **Try 3** (`findall`): `{"type":"findall","q":"Abba needs 24 rolls. Which plans work?","grid":["3 × 8","4 × 6","6 × 4","8 × 3","5 × 5","6 × 3","12 + 12","4 + 6","24 × 1"],"find":["3 × 8","4 × 6","6 × 4","8 × 3","12 + 12","24 × 1"],"findSay":"plan that makes 24","say":"Tap every plan that makes 24 rolls.","how":["Turn a fact around if it helps.","Times 4: double, then double again."]}`
- **done:** "You build *3s, 4s and 6s* from doubles."
- **Notes:** 24 appears twice (Try 1 answer, Try 3). Real making: barmodel, storymap; area also makes.

### .06 Times 7, 8, 9 (`story`, batch 1)
- **Skill:** Multiply by 7, 8 and 9 from known facts; turn around.
- **Expert:** Times 9 = times 10, take away one group; times 8 = double three times; times 7 = times 5 plus times 2.
- **Method:** One story (Chaim sets up the beis medrash for Rabbi Friedman's Sunday shiur) runs through every screen. Number line (×9) → doubling chain he builds (×8) → array he covers and splits himself (×7) → numbers.
- **Setting:** Sunday shiur in the beis medrash.
- **New words:** none · **Retrieval:** .05 doubling, .04 ×10 and ×5.
- **today:** "Times 7, 8 and 9 with quick ways"
- **Hook** (`story`, 2 buttons, pic 📖): t "Chaim sets up *9 rows* of 6 shtenders. He has 50." q "Does he have enough?" o ["Yes, enough","No, not enough"]. pay "Not enough! *9 × 6 = 54*. 10 rows is 60, less one row."
- **Learn 1** (`hop`): t "Times *9*: times 10, then take away one group." · m `{"type":"move","t":"Hold up 10 fingers. For 9 × 3, bend finger 3. 2 tens, 7 ones!"}` · act `{"type":"hop","start":60,"add":-6,"unit":6,"land":true,"q":"9 × 6","say":"Start at 10 × 6. Hop back one group of 6.","how":["10 rows of 6 is 60.","Take one row away: hop back 6."]}`
- **Learn 2** (`organizer`): t "Times *8*: double, double, double again." · act `{"type":"organizer","shape":"chain","join":"double","slots":["2 rows","4 rows","8 rows"],"cards":["2 × 7 = 14","4 × 7 = 28","8 × 7 = 56"],"extra":["6 × 7 = 42"],"show":[0],"q":"8 rows of 7 shtenders","say":"Build the chain. Double each time.","how":["2 rows of 7 is 14.","Double 14. Then double that."]}`
- **Learn 3** (`area`): t "Times *7*: 5 groups, then 2 more groups." · act `{"type":"area","w":3,"h":7,"ask":"multiply","o":["5 × 3 + 2 × 3 = 21","7 + 3 = 10","5 × 3 + 2 = 17"],"a":"5 × 3 + 2 × 3 = 21","q":"7 rows of 3 shtenders","say":"Cover 7 rows of 3. Then pick the way that works.","how":["Cover 5 rows first. Then 2 more rows.","Add the two parts."]}`
- **Try 1** (`tiles`): `{"type":"tiles","q":"Chaim needs 9 rows of 7 shtenders.","w":["9 × 7","= 70 − 7","So Chaim needs 63."],"extra":["= 70 − 9","So Chaim needs 61."],"say":"Build 9 × 7 from 10 × 7.","how":["10 rows of 7 is 70.","Take away one row of 7."]}`
- **Try 2** (`match`): `{"type":"match","q":"Rabbi Friedman shows three quick ways.","pairs":[["9 × 8","80 − 8"],["8 × 8","16, 32, 64"],["7 × 6","30 + 12"]],"say":"Match each fact to its quick way.","how":["9s: times 10, then take one group away.","8s: double three times. 7s: 5s plus 2s."]}`
- **Try 3** (`write`): `{"type":"write","q":"Rabbi Friedman needs 8 rows of 6 shtenders. How many is that?","what":"note","keys":[{"w":["48"],"tip":"Find 8 × 6: double 6 three times."},{"w":["double","doubled","doubling","8 × 6","6 × 8","12","24"],"tip":"Tell how you found it."}],"min":4,"max":20,"model":"I doubled 6 three times, so there are 48.","say":"Write the number of shtenders, and how you found it.","how":["Double 6. Double again. Double again.","Write the number and how you got it."]}`
- **done:** "You know the *7s, 8s and 9s*, with a quick way for each."
- **Notes:** The 9s finger trick is the move, on the working hop card. Real making: organizer, write.

### .01 Times facts to 10 × 10 (`levels`, batch 2)
- **Skill:** Every fact to 10 × 10: by a rule, by turning it around, or by breaking it apart.
- **Expert:** Answers known facts at once; breaks a hard one into 5 and the rest (7 × 8 = 5 × 8 + 2 × 8) or turns it around.
- **Method:** Three rising steps toward the goal (Rebbe's whole chart): easy rules → turn around → break apart. Area split → blocks → numbers. The word "level" is not shown.
- **Setting:** Rebbe's classroom before the Chumash party; Yehuda.
- **New words:** *break apart* (a phrase, with the area picture) · **Retrieval:** .04-.06 strategies; Gr 2 "turn the array".
- **today:** "Every times fact to 10 × 10"
- **Hook** (`fact`, no buttons, pic 🏆): t "Many boys find *7 × 8* the hardest fact." q "How could you find it without counting?". pay "*Break it apart*: 5 × 8 = 40 and 2 × 8 = 16. 56!"
- **Learn 1** (`area`): t "*Break apart* a hard fact into two easy ones." · act `{"type":"area","w":4,"h":7,"ask":"multiply","o":["5 × 4 + 2 × 4 = 28","7 + 4 = 11","5 × 4 + 2 = 22"],"a":"5 × 4 + 2 × 4 = 28","q":"Yehuda lines up 7 rows of 4 chumashim.","say":"Cover 7 rows of 4. Then pick the way that works.","how":["Cover 5 rows first: 5 × 4.","Then 2 more rows: 2 × 4."]}`
- **Learn 2** (`blocks`): t "6 × 9 = *5 × 9* plus one 9." · act `{"type":"blocks","n":54,"q":"6 × 9","say":"Build 5 × 9. Then add one more 9.","how":["5 × 9 is 4 tens and 5 ones.","Add 9 more ones. Trade 10 ones for a ten."]}`
- **Learn 3** (picture): t "*Turn it around*: 6 × 9 is 9 × 6." · m `{"type":"move","t":"Stand sideways: 6 × 9. Turn around: 9 × 6. Same answer!"}`
- **Try 1** (`findall`): `{"type":"findall","q":"Rebbe's chart. Some facts have an easy rule.","grid":["9 × 10","7 × 6","2 × 8","6 × 1","8 × 7","5 × 4","9 × 9","0 × 7"],"find":["9 × 10","2 × 8","6 × 1","5 × 4","0 × 7"],"findSay":"fact with an easy rule","say":"Tap every fact with an easy rule.","how":["Easy rules: times 0, 1, 2, 5 and 10.","Look for one of those numbers."]}`
- **Try 2** (`organizer`): `{"type":"organizer","shape":"web","center":"48","hub":"Makes 48","slots":["Way 1","Way 2","Way 3"],"title":"Facts that make 48","cards":["6 × 8","8 × 6","5 × 8 + 8"],"extra":["7 × 7","5 × 9"],"say":"Build the web: every way to make 48.","how":["Turn it around: 6 × 8 is 8 × 6.","Break it apart: 5 eights, then one more 8."]}`
- **Try 3** (`edit`, mis: the one judging screen): `{"type":"edit","mis":true,"t":"Yehuda filled in Rebbe's chart. 7 × 6 = 44. 6 × 9 = 54. 8 × 4 = 34.","fix":[{"at":"44","to":"42","o":["40","48"],"why":"5 × 6 and 2 × 6 make 42.","hint":"Break 7 into 5 and 2."},{"at":"34","to":"32","o":["30","36"],"why":"Double 8 is 16. Double 16.","hint":"Times 4 is two doubles."}],"say":"Find the two wrong answers. Tap each one and fix it.","how":["Check each fact a quick way.","Break it apart, or double it."]}`
- **done:** "You can find *every fact* to 10 × 10."
- **Notes:** 7 × 8 = 56 only in the hook (and as a grid card with no answer). Edit slips use wrong answers that are not in the times table (44, 34), so only the answer can be the fix. Real making: blocks, organizer.

### .07 Fair shares (`mission`, batch 2)
- **Skill:** Division two ways: sharing (know the groups, find each share) and grouping (know each group, find how many groups); write it with ÷.
- **Expert:** Asks "what do I know: how many groups, or how many in each?", deals out or makes groups, writes 12 ÷ 3 = 4, checks by multiplying.
- **Method:** A real job: Ezra shares the trip snacks equally. Dealt picture → bar model with the ÷ table → chart → stories. "Equally" is taught on the dealt picture (the check uses it).
- **Setting:** Lag Ba'omer trip snacks; Ezra and Yosef.
- **New words:** *equally*, *divide* (÷). "Grouping" is only a bin name (group + ing), not taught as a new word. · **Retrieval:** .01 facts (multiply to check a share).
- **today:** "Divide: share equally, or make equal groups"
- **Hook** (`wouldyou`, no buttons, pic 🍪, m `{"type":"emoji","e":"🍪","n":18}`): t "Ezra brings 18 cookies on the Lag Ba'omer trip." q "Would you share them among 3 boys, or 6?". pay "3 boys: *6 each*. 6 boys: *3 each*. More boys, smaller shares!"
- **Learn 1** (`cloze`): t "Share *equally*: deal them out one by one." · m `{"type":"emoji","e":"🍪","n":12,"rows":true,"group":4}` · act `{"type":"cloze","t":"12 cookies dealt to 3 boys. Each boy gets ___ cookies.","o":["4","3","9"],"a":"4","say":"Count one boy's row. Tap the number.","how":["Each row is one boy.","Count the cookies in one row."]}`
- **Learn 2** (`barmodel`): t "3 in each bag? Count the bags. That is *divide* too." · m `{"type":"table","head":["","Sharing","Bags of 3"],"rows":[["We know","3 boys","3 in each bag"],["We find","4 each","4 bags"],["We write","12 ÷ 3 = 4","12 ÷ 3 = 4"]]}` · act `{"type":"barmodel","story":"Yosef has 12 pretzels. He puts 3 in each bag. How many bags does he fill?","shape":"times","choose":["join","times"],"vals":{"big":12,"small":3},"ask":"times","unit":"bags","say":"Build the bars. Find how many bags.","how":["The long bar is all 12.","Each short bar is one bag of 3."]}`
- **Learn 3** (Who's right): `{"who":{"q":"*15 ÷ 3*: 15 pretzels shared equally among 3 boys.","o":[["Ezra","12 each"],["Yosef","5 each"]],"a":1,"why":"*Divide* means share: 3 × 5 = 15."}}`
- **Learn 4** (picture): t "Deal *equally*: the same for each boy." · m `{"type":"move","t":"Deal pretend cards around the circle: you, me, him. Again!"}`
- **Try 1** (`organizer`): `{"type":"organizer","shape":"compare","title":"Two kinds of divide","q":"Sharing: 20 pretzels among 4 boys. Bags: 20 pretzels, 5 in each bag.","cols":["Sharing","Bags"],"rows":["We know","We find"],"cards":["4 boys","5 in each bag","5 each","4 bags"],"extra":["16 each"],"say":"Fill in the chart for both stories.","how":["Sharing: you know the boys. Find each share.","Bags: you know each bag. Find the bags."]}`
- **Try 2** (`findall`): `{"type":"findall","q":"Ezra has 24 rugelach for the bus.","grid":["3 boys, 8 each","4 boys, 6 each","5 boys, 5 each","6 boys, 4 each","7 boys, 3 each","8 boys, 3 each"],"find":["3 boys, 8 each","4 boys, 6 each","6 boys, 4 each","8 boys, 3 each"],"findSay":"fair way to share 24","say":"Tap every fair way to share 24.","how":["Check it: boys times each one.","Fair means 24, no more and no less."]}`
- **Try 3** (`sort`): `{"type":"sort","bins":["Sharing","Grouping"],"cards":[["18 cookies, 3 boys. How many each?",0],["18 cookies, 3 in a bag. How many bags?",1],["20 pens, 5 in a box. How many boxes?",1],["20 pens, 4 boys. How many each?",0],["16 seforim, 4 on a shelf. How many shelves?",1],["16 seforim, 2 shelves. How many on each?",0]],"say":"Sort each story: sharing or grouping.","how":["Know how many boys or shelves? Sharing.","Know how many in each? Grouping."]}`
- **done:** "You *divide* two ways: share it out, or make groups."
- **Notes:** 12 ÷ 3 = 4 only on learn 1 and 2. Always "among 3 boys", never "with 3 boys" (the .09 check means "with 3 friends, so 4 boys"). Real making: barmodel, organizer.

### .02 Missing factor (`teachback`, batch 2)
- **Skill:** Division as a times question backwards: 24 ÷ 6 means 6 × ? = 24.
- **Expert:** Reads 24 ÷ 6, asks "6 times what makes 24?", counts by 6s (or knows 6 × 4), and can explain why.
- **Method:** Teach it back: Akiva explains to his little brother Tzvi. Worked steps (we do) → match → he orders the steps, writes the proof, builds the chain.
- **Setting:** Getting ready for the Seder.
- **New words:** none (*divide* again) · **Retrieval:** .07 divide; .01 facts.
- **today:** "Divide by asking a times question backwards"
- **Hook** (`mystery`, no buttons, pic 📦): t "The Haggados box label is torn: *6 × ▢ = 24*." q "What number is missing from the label?". pay "*4*! 24 ÷ 6 asks: 6 times what makes 24?"
- **Learn 1** (`storymap`): t "*Divide* asks a times question backwards." · act `{"type":"storymap","q":"24 Haggados, 6 at each table. How many tables?","slots":["The question","Think times","The times fact","The answer"],"cards":["24 ÷ 6 = ?","6 × ? = 24","6 × 4 = 24","4"],"extra":["6 + 4 = 10"],"say":"Put each step of 24 ÷ 6 in its box.","how":["Divide asks: 6 times what makes 24?","Count by 6s until you reach 24."]}`
- **Learn 2** (picture): t "Times goes *forward*. Divide goes backward." · m `{"type":"move","t":"Step forward: 7 × 3 = 21. Step back: 21 ÷ 3 = 7!"}`
- **Learn 3** (`match`): t "Every divide has a *times fact* inside." · act `{"type":"match","pairs":[["42 ÷ 6","6 × 7 = 42"],["40 ÷ 5","5 × 8 = 40"],["27 ÷ 3","3 × 9 = 27"]],"say":"Match each divide to the times fact that solves it.","how":["Read the divide: big number ÷ small number.","The times fact is: small number × ? = big number."]}`
- **Try 1** (`order`): `{"type":"order","q":"Tzvi has 35 matzah crackers. 5 go on each plate. How many plates?","steps":["Read it: 35 ÷ 5.","Ask: 5 times what makes 35?","Count by 5s: 5, 10, 15, 20, 25, 30, 35.","7 counts, so 35 ÷ 5 = 7."],"say":"Put the steps in order to teach Tzvi.","how":["First read it. Then ask the times question.","Count, then say the answer."]}`
- **Try 2** (`write`): `{"type":"write","q":"Tzvi puts 32 cups on trays, 8 on each tray. He fills 4 trays. Why 4?","keys":[{"w":["8 × 4 = 32","4 × 8 = 32","8 times 4 is 32","4 times 8 is 32"],"tip":"Write the times fact: 8 times what makes 32?"}],"min":4,"max":20,"model":"8 × 4 = 32, so 32 ÷ 8 = 4.","say":"Write the times fact that proves it.","how":["Divide asks: 8 times what makes 32?","Write that times fact. Then say so."]}`
- **Try 3** (`tiles`): `{"type":"tiles","q":"Akiva sets 36 cups at tables, 9 at each table.","w":["36 ÷ 9 = ?","9 × 4 = 36","So 36 ÷ 9 = 4"],"extra":["9 + 4 = 13","So 36 ÷ 9 = 27"],"say":"Build the steps for 36 ÷ 9.","how":["Start with the divide question.","Then the times fact. Then the answer."]}`
- **done:** "You *divide* by thinking: times what makes it?"
- **Notes:** 24 ÷ 6 only in hook and learn 1; the move uses 21 ÷ 3. The write key needs the times fact in times order (8, 4, 32), so copying "32 ÷ 8 = 4" from the question is refused (tested in node). Real making: storymap, write.

### .08 Tens times (`immersive`, batch 3)
- **Skill:** Multiply a one-digit number by a multiple of 10, either order: 6 × 30 = 18 tens = 180; 70 × 4 = 28 tens = 280.
- **Expert:** Sees 30 as 3 tens, does the small fact, names the tens, writes the 0; never adds an extra 0 when the small fact already ends in 0 (6 × 50 = 30 tens = 300).
- **Method:** Immersive: real 3D rods he trades into a hundred (what a flat picture cannot show: 18 tens becoming 1 hundred and 8 tens), then the small-fact chain with tens first, then numbers.
- **Setting:** The yeshiva supply room; Rabbi Sasson and Gavriel.
- **New words:** none · **Retrieval:** .04 ×10; Gr 2 trading 10 tens (OPS.L03.02).
- **today:** "Times tens: small fact, then the tens"
- **Hook** (`compare`, 3 buttons, pic ✏️): t "Rabbi Sasson has boxes of pencils." q "Which is more: 3 × 40 or 4 × 30?" o ["3 × 40","4 × 30","The same"]. pay "*The same*! Both are 12 tens: 120."
- **Learn 1** (`scene3d`): t "6 × 30 is 6 groups of *3 tens*." · act `{"type":"scene3d","model":"blocks","n":180,"start":{"t":18},"say":"Trade 10 tens for one hundred.","how":["6 boxes of 3 tens make 18 tens.","Ten tens snap into one hundred."]}`
- **Learn 2** (`tiles`): t "Tens first? Same thing. Do the *small fact*." · act `{"type":"tiles","q":"70 × 4","w":["7 × 4 = 28","so 28 tens","So 70 × 4 = 280."],"extra":["so 11 tens","So 70 × 4 = 2,800."],"say":"Build 70 × 4: small fact, then tens.","how":["70 is 7 tens. 7 × 4 is the small fact.","Each ten is a 0 on the end."]}`
- **Learn 3** (picture): t "Count *tens* on your fingers." · m `{"type":"move","t":"Flash 5 fingers 4 times: 5 tens, 10 tens, 15 tens, 20 tens!"}`
- **Try 1** (`graph`): `{"type":"graph","kind":"picture","title":"Pencils in each room","cats":["Room 1","Room 2","Room 3"],"data":[60,80,50],"scale":10,"pic":"✏️","source":"none","q":"Room 1: 2 boxes of 30. Room 2: 4 boxes of 20. Room 3: 5 boxes of 10.","say":"Build the graph. Each pencil stands for 10.","how":["Like 3 × 20: 3 × 2 = 6 tens.","One picture for each ten."]}`
- **Try 2** (`coins`): `{"type":"coins","total":200,"coins":["D","q","d"],"fewest":true,"q":"Gavriel buys 4 erasers. Each costs 50¢.","say":"Make 4 × 50¢. Use as few coins as you can.","how":["4 × 5 dimes is 20 dimes.","10 dimes make 1 dollar."]}`
- **Try 3** (`edit`, mis: the one judging screen): `{"type":"edit","mis":true,"t":"Rabbi Sasson ordered 6 boxes of 50 pencils. That is 3000 pencils.","fix":[{"at":"3000","to":"300","o":["30","350"],"why":"6 × 5 = 30. So 30 tens.","hint":"6 × 5 already ends in 0."}],"say":"Find the mistake on the slip. Fix it.","how":["Do the small fact first.","Then count the tens."]}`
- **done:** "You multiply *tens*: small fact, then tens."
- **Notes:** 3 × 40 = 120 only in the hook. Learn 2 is tens first (70 × 4), for the check's "t × a". Real making: scene3d, graph.

### .03 Good guess: estimate to check (`case`, batch 3)
- **Skill:** Round to the nearest 10 or 100, add or take away the round numbers, and use the estimate to judge whether an answer is reasonable.
- **Expert:** Rounds each number, works the easy sum, says "far from my estimate, so check it".
- **Method:** A case: Rabbi Toledano's sale slips. Every screen adds a clue (estimate on the line, estimates in the case file), and the slips to recount are found only on the last screen. Retrieval: rounding (PV.L04.01, just before in the G3Math order).
- **Setting:** The shul's seforim sale; Yosef, Rabbi Toledano.
- **New words:** *estimate*, *reasonable* (reasonable is on the model screen Try 1 and judged on Try 3) · **Retrieval:** PV.L04.01 rounding; Gr 2 3-digit adding and taking away.
- **today:** "Estimate first: is the answer about right?"
- **Hook** (`whatswrong`, no buttons, pic 📝): t "Yosef added *296 + 412*. He got 1,008." q "What is wrong with his answer?". pay "296 is about 300. 412 is about 400. About *700*, not 1,008!"
- **Learn 1** (`blocks`): t "*Estimate*: round each number, then add." · act `{"type":"blocks","n":90,"q":"Estimate 47 + 38.","say":"Build the estimate with tens.","how":["Round each number to the nearest ten.","Build the two round numbers with tens."]}`
- **Learn 2** (`cloze`): t "Look at the *tens* digit to round." · m `{"type":"line","from":200,"to":300,"hops":[200,296]}` · act `{"type":"cloze","t":"296 is closer to ___.","o":["200","300"],"a":"300","say":"Tap the hundred that 296 is closer to.","how":["Look at the tens digit: 9.","5 or more goes up."]}`
- **Learn 3** (picture): t "Far from the estimate? It is not *reasonable*." · m `{"type":"move","t":"5 or more: stand up tall. 4 or less: crouch down!"}`
- **Try 1** (`hop`): `{"type":"hop","start":300,"add":500,"unit":100,"land":true,"q":"Slip A says 312 + 489 = 801. Estimate to see if it is reasonable.","say":"Start at 300. Hop 5 hundreds. Tap where you land.","how":["Each hop is 100.","Count 5 hops from 300."]}`
- **Try 2** (`organizer`): `{"type":"organizer","shape":"compare","title":"Rabbi Toledano's case file","rows":["Slip B: 538 − 207","Slip C: 675 + 219"],"cols":["Round them","Estimate"],"cards":["500 − 200","300","700 + 200","900"],"extra":["500 − 300"],"say":"Fill in the estimates for slips B and C.","how":["Round each number to the nearest hundred.","Then add or take away the round numbers."]}`
- **Try 3** (`sort`, mis: the one judging screen): `{"type":"sort","mis":true,"q":"Five more slips. Which ones must be counted again?","bins":["Reasonable","Not reasonable"],"cards":[["214 + 386 = 600",0],["612 − 288 = 524",1],["249 + 351 = 600",0],["703 − 196 = 307",1],["158 + 437 = 595",0]],"say":"Sort each slip: reasonable or not reasonable.","how":["Estimate first.","Close to the estimate? Reasonable."]}`
- **done:** "You *estimate* first, then check: is it *reasonable*?"
- **Notes:** Learn 1 makes him round 47 and 38 himself (the check's k=0). Try 2 builds estimates; Try 3 judges: different jobs. Real making: blocks, organizer.

### .09 Four-way stories (`workshop`, batch 3)
- **Skill:** Two-step word problems with +, −, ×, ÷: find the hidden number (step 1), use it (step 2), check that it makes sense.
- **Expert:** Asks "what must I find first?", plans both steps, picks the operation for each, checks the answer against the story.
- **Method:** Workshop: he builds the siyum plan step by step (chairs array, extra chairs on the ten frame, the pages plan, step 1 bar), then writes step 2 himself and compares it with one good way and fixes his own (the write kind's "Let me fix mine": the improve step).
- **Setting:** Planning the class siyum, every screen.
- **New words:** none (*step 1*, *step 2* are phrases) · **Retrieval:** Gr 2 two-step (OPS.L03.06); .07 sharing; .01 facts.
- **today:** "Two-step stories: find step 1, then use it"
- **Hook** (`predict`, no buttons, pic 🥤): t "For the siyum, Dovid buys 4 packs of 5 cups. He gives 3 to Chaim." q "Will he have more than 15 cups left?". pay "Yes! 4 × 5 = 20. Then 20 − 3 = *17*."
- **Learn 1** (`area`): t "*Step 1*: find the hidden number." · act `{"type":"area","w":4,"h":3,"ask":"multiply","q":"For the siyum, Shlomo sets 3 rows of 4 chairs.","say":"Cover the rows. Then pick the times fact.","how":["Count one row. Count the rows.","Rows times chairs in a row."]}`
- **Learn 2** (`tenframe`): t "*Step 2*: use it to answer the question." · m `{"type":"move","t":"Step 1: make a fist to hold 12. Step 2: add 5 fingers. 17!"}` · act `{"type":"tenframe","start":12,"n":17,"q":"Then Shlomo adds 5 more chairs.","say":"Start with the 12 chairs. Add 5 more.","how":["The 12 from step 1 are there.","Put in 5 more dots."]}`
- **Learn 3** (Who's right): `{"who":{"q":"Ezra has 14 cookies. He gets 4 more. He shares them with 2 friends, so *3 boys* in all.","o":[["Meir","6 each"],["Asher","9 each"]],"a":0,"why":"Add first: 18. *3 boys* share: 18 ÷ 3 = 6."}}`
- **Try 1** (`storymap`): `{"type":"storymap","q":"Before the siyum, Baruch's masechta has 40 pages. He learns 6 pages a day for 5 days. How many pages are left?","slots":["Step 1","Step 2","Pages left"],"cards":["6 × 5 = 30","40 − 30","10"],"extra":["6 + 5 = 11","40 + 30"],"say":"Plan both steps. Then put the answer.","how":["Step 1: all the pages he learns.","Step 2: take them from the whole masechta."]}`
- **Try 2** (`barmodel`): `{"type":"barmodel","q":"Siyum plan, step 1.","story":"For the siyum, Yaakov has 15 pretzels. Shmuel gives him 9 more. How many pretzels does Yaakov have now?","shape":"join","choose":["join","compare","times"],"vals":{"part":15,"part2":9},"ask":"whole","unit":"pretzels","say":"Build step 1 with bars.","how":["15 and 9 are the two parts.","The whole bar is all of Yaakov's pretzels."]}`
- **Try 3** (`write`): `{"type":"write","q":"Now Yaakov shares all his pretzels with 3 friends, so 4 boys in all. How many does each boy get?","keys":[{"w":["24"],"tip":"Use step 1: how many pretzels in all?"},{"w":["6"],"tip":"Share them among the 4 boys."}],"traps":[{"w":["8"],"tip":"Yaakov and 3 friends make 4 boys."}],"min":4,"max":20,"model":"Step 1 gave 24. Then 24 ÷ 4 = 6, so each boy gets 6.","say":"Write step 2 and the answer.","how":["Use your step 1 answer.","Count the boys: 3 friends and Yaakov."]}`
- **done:** "You solve *two-step* stories with all four signs."
- **Notes:** Try 2 (step 1 bar) and Try 3 (step 2 written) are one story; Try 3 does not print 24. Who's right and Try 3 teach the check's own wording "with 3 friends, so 4 boys in all". Real making: tenframe, storymap, barmodel, write.

## Write screens (tested with the kit's own write check)
- **.06 Try 3:** passes "There are 48 because 8 × 6 = 48.", "I doubled 6 three times: 12, 24, 48.", "He needs 48 because double 24 is 48."; "There are 48 shtenders." gets the tip "Tell how you found it." (the say asks for how).
- **.02 Try 2:** passes "Because 8 × 4 = 32." and "4 times 8 is 32, so it is 4."; refuses the copy "Because 32 ÷ 8 = 4." (the key needs 8, 4, 32 in that order) and "He has 32 cups and 8 on each tray, so 4." (no times fact).
- **.09 Try 3:** passes "24 ÷ 4 = 6, so each boy gets 6." and "He had 24, so each of the 4 boys gets 6."; "Each boy gets 6." gets "Use step 1: how many pretzels in all?"; the 3-friends slip (8) is a trap.
- (The old .09 markers write is gone: Try 2 and Try 3 are now one siyum story. The model in the review's fix 1 is not needed.)

## Which check question each part teaches
(Generators: `packs/MathMore.html` L4. Help boxes today: `packs/HowToDo.html` math-2, with the give-away guard in `packs/HowToDo2.html` for .03 and .04.)
- **.04** "f × n = ?" (f 0,1,2,5,10): hook (×1), learn 1-4, Try 1. "f packs of pencils, n each": Try 2. "g × ? = gn" (g 2,5,10): learn 2 (how many dimes make 70), Try 3 (how many 5s in each column).
- **.05** "f × n" (f 3,4,6): learn 1, 2, 4, Try 2. "f Shabbos tables, n rolls": hook, Try 1. "n × f" (turned) and "1 × 3": Try 3 (8 × 3, 6 × 4, 24 × 1).
- **.06** "f × n" (f 7,8,9): learn 1-3, Try 1-2. "f rows in the beis medrash": hook, the whole story, Try 3. "n × f": Try 2, the finger trick.
- **.01** "a × b = ?": learn 1-2, Try 2-3. "Which is a × b?": Try 3 (wrong answers to fix), Try 1. "a rows of b chumashim": learn 1.
- **.07** sharing story ("shared equally by d boys"): learn 1, Who's right, Try 1-3. grouping (seforim on shelves): learn 2, Try 1, Try 3. "t ÷ d = ?": learn 2 (÷ table), Who's right, learn 4.
- **.02** "a × ? = ab": hook, learn 1. "ab ÷ a = ?": learn 1-3, Try 1-3. "Which times fact helps?": learn 3, Try 2-3.
- **.08** "a × t": learn 1, Try 1-3. "a boxes of t pencils": Try 1, Try 3. "t × a" (tens first): learn 2.
- **.03** sum to the nearest 10: learn 1 (he rounds 47 and 38 himself). difference to the nearest 100: Try 2, Try 3. "reasonable?": hook, learn 3, Try 1, Try 3. "best estimate": Try 1, Try 2.
- **.09** × then − (markers, pages): hook, Try 1. + then ÷ "with d−1 friends, so d boys in all" (raisins): Who's right, Try 2-3. × then + (chairs): learn 1-2.

## Unfair check questions found, and where each fix goes
**Help boxes (items 4-9): box functions in the unit file.** packs/HowToDo.html entries are `{s, f}`; the player (src/Activities.html `stepsFor`) uses an exact-text `q` map first, then `f(it)`, then `s`. So instead of huge HOW maps, the unit file sets `TL_DO['MATH.OPS.L04.0x'].f = function (it) { ... }` (and a matching `s`) for .01, .03, .04, .05, .06, .08, .09, written below. **Builder must confirm the load order first:** HowToDo uses `Object.assign(TL_DO, {...})`, which replaces whole entries; if it runs after the unit file, the new `f` is lost. If so, ask the coordinator (a small HowToDo pull request with its TL_PACKS line is the other way). HOW maps (exact text) stay only for questions with a fixed text.
**Generator fixes (items 1-3 and the .08 hint): one separate small pull request on packs/MathMore.html** (where the L4 generators are; not src/QuestPage.html) with its TL_PACKS sha256 + bytes line in src/ContentPacks.js. If the coordinator wants no pack change, the same change can wrap `GEN[id].gen` (in QuestPage.html or the unit file, after MathMore has loaded). Note: a GEN wrapper works only in the student page in the browser; the staff index and Placement read MathMore directly and would still show the old questions. That is acceptable for a short time only (the questions there are previews), so the pack change is preferred.

1. **.02 "Which times fact helps you solve ab ÷ a?" (MathMore k=2): unfair.** Only one choice has a × sign, and the box says "Find the choice with a × sign." A choice that "ends in ab" would still be the only one. **Fix:** choices `op(\`${a} × ${b} = ${a*b}\`, [\`${a} + ${a*b-a} = ${a*b}\`, \`${a} × ${b+1} = ${a*(b+1)}\`])`: one wrong choice also has a and ab (an adding fact), one is a wrong times fact. Box (exact numbers): "ab ÷ a asks: a × ? = ab.\nWhich fact fills in the ?\nTap it." (e.g. "35 ÷ 5 asks: 5 × ? = 35.").
2. **.03 "Is that answer reasonable?" (k=2): a fair answer can be marked wrong.** Wrong totals are only 100 or 200 off, and the estimate can be up to 100 off the exact sum (149 + 149 = 298, said 198, estimate 200: keyed "much too small"; 150 + 150 said 500, estimate 400, keyed "much too big", while 250 + 250 said 500, estimate 600, is keyed "close"). **Fix:** kind 1 (too big): said = s + PICK([300,400]), right = "No, it is much too big". Kind 2 (too small): if s ≥ 500, said = s − 300 and right = "No, it is much too small"; if s < 500, said = s + PICK([300,400]) and right = "No, it is much too big" (the key changes with the number). Since |s − estimate| ≤ 100, a "close" total is always within 100 of the estimate and a wrong one at least 200 away.
3. **.03 "Which is the best estimate for a − b?" (k=3): the key can be beaten.** The wrong choice e − 100 can be closer to the true answer (450 − 249 = 201: key 300, wrong choice 200). **Fix:** question "Round each number to the nearest 100. Which is the best estimate for a − b?"; wrong choices e + 200 and (e − 200 > 0 ? e − 200 : e + 400).
4. **.03 box rounds both numbers for him** (the whole skill). **Fix (box function):** "To the nearest 10 (or 100), a is about ra.\nRound b the same way.\nThen add (or take away) the round numbers." For k=2: "...Is the answer close to your estimate, or far from it? Tap your answer."
5. **.08 box (and generator hint) all but give the answer** ("4 × 3 = 12, so you have 12 tens. Put a 0 at the end of 12"). **Fix (box function):** "Think of t as tt tens.\nDo the small fact: tt × o. That many tens.\nPut a 0 on the end. Type it." The hint fix ("Think of t as tens. Do the small fact first.") goes in the MathMore pull request, not the unit file.
6. **.09 box does step 1 and writes step 2's sum.** **Fix (box function), no arithmetic:** pages "Step 1: find all the pages he learns (times).\nStep 2: take them from the whole sefer.\nType it."; markers "Step 1: how many markers did he buy? (times)\nStep 2: take away what he gave.\nType it."; raisins "Step 1: how many raisins in all? (add)\nStep 2: count the boys: him and his friends. Share equally.\nType it."; chairs "Step 1: chairs in the rows (times).\nStep 2: add the extra chairs.\nType it."
7. **.05 and .06 boxes teach "split into 5 and the rest" and walk to the last addition**, not the lessons' methods. **Fix (box function), per factor, nothing worked out:** ×3 "Double n. Then add one more n."; ×4 "Double n. Then double again."; ×6 "Find 3 × n. Then double it."; ×9 "Find 10 × n. Take away one n."; ×8 "Double n three times."; ×7 "Find 5 × n and 2 × n. Add them." (the factor may be first or second); ×1, ×2, ×10 as today.
8. **.04 times-5 box** counts by 5s almost to the answer. **Fix:** "Times 5 is half of times 10.\nFind n × 10. Then take half.\nType it." Missing number: "Count by g until you reach the total.\nCount your counts.\nType it." (no list of counts).
9. **.01 box** matches the lesson (break apart) but works it to "Add them: 40 + 16 = ?". **Fix:** "Split 8 into 5 and 3.\nFind 5 × 7 and 3 × 7.\nAdd them. Type it."
No check question prints its answer on the page (the AnswerGuard catches literal answers); .07 and the typed .02 questions are fair as they are.

## Variety check (gate rules, tested in node)
| rule | id order .01-.09 | result |
|---|---|---|
| style (stylerepeat, stylemix) | levels, teachback, case, discover, build, story, mission, immersive, workshop | all 9 different (fallback: .08 build, still no two in a row in any order) |
| hook kind (hookrepeat, hookmix) | fact, mystery, whatswrong, riddle, puzzle, story, wouldyou, compare, predict | all 9 different |
| guess buttons (guessrepeat) | .04, .06, .08 | never two in a row in id order, either boy's order, batch 1 or batch 2 |
| first Try it (firstrepeat), Try order (orderrepeat) | findall, order, hop, match, barmodel, tiles, organizer, graph, storymap | all different |
| Who's right (whorepeat) | .04, .07, .09 | batch 1: 1 of 3; batch 2: 2 of 6, not adjacent; final 3 of 9, never adjacent in any order |
| mistake activities (mismix) | .01, .08, .03 | 3 of 9 (batch 2: 1 of 6). In the G3Math order .08 and .03 have PV.L04.01 between them; in the SkillFlow order .03 is first and .08 is 8th |
| judge per lesson | at most 1 | ✓ |
| hop (hoprepeat) | .06, .03 | never adjacent in any order or state |
| order strip (ordermix) | .02 | 1 of 9 |
| chant (chantrepeat) | none | ✓ |
| capped, sortmatch, kinds2, realmake, make, visual, song | per lesson | ✓ (script) |
| nowline | every say starts with one of: Fill, Make, Tap, Match, Build, Cover, Start, Put, Write, Trade, Find, Sort, Plan, Count | ✓ (script against NOW_VERB; "Pay", "Deal", "Double", "Round", "Multiply" are NOT on the list and are not used) |
| gimmick, words, bite | none | ✓ |

## Capped list (A5) and pattern check (PATTERNS.md)
- Frog hop: .06 and .03 only, never adjacent, only where the line is the skill (10 minus one group; adding round hundreds).
- Order strip: .02 only. Tiles: one screen in .04, .06, .02, .08 (in the G3Math order .02 → .08 are next to each other: a division chain, then a tens chain; noted for the bored-boy test).
- Guess-button hooks: 3 of 9; 6 hooks have no buttons.
- Every lesson has one big-model screen (graph, area, area, area, organizer, storymap, scene3d, organizer case file, area / ten frame).
- **storymap** 3 of 9 (.05, .02, .09); **barmodel** 3 of 9 (.05, .07, .09), only for stories; **organizer** 4 of 9 but four different looks (chain .06, web .01, compare .07 and .03; .05's chain is a picture only).
- Kind spread: area 4, cloze 4, organizer 4, tiles 4, match 3, findall 3, write 3, barmodel 3, storymap 3, tenframe 2, coins 2, graph 2, hop 2, blocks 2, edit 2, sort 2, order 1, scene3d 1.
- **Moves:** every lesson needs a chant or move card in learn (B23), so each has one move, and each acts out its own skill: half of 10 (.04), doubling tables (.05), 9s finger trick (.06), turning around (.01), dealing (.07), forward and back (.02), flashing tens (.08), round up or down (.03), holding step 1 and adding to it (.09). Three are shown on the working card they act out (.04 cloze, .06 hop, .09 ten frame; the gate's song rule reads the whole learn data, so these count); six are their own card.
- No 2-button "right / mistake" screen; no "Mistake Detective"; no Try it starting "Challenge".

## Read-aloud check (A3, a Grade 3 boy reading alone)
- New words, each taught on a picture screen: *times* (.04 ten frame), *equally* and *divide* (.07 dealt cookies; ÷ table on learn 2), *estimate* (.03 learn 1 blocks) and *reasonable* (.03 Try 1 number line, Try 3).
- Replaced: smudged/smudge (now "torn", "missing"), exactly (now "no more and no less"), fewest (now "as few as you can"; the coins kind's own "fewest" label is the kit's, read aloud).
- Home and school words every Tashbar boy says, read aloud: shtenders, Haggados, masechta, pushka, siyum, Lag Ba'omer, rugelach, chumashim, rebbeim. Names read aloud: Abergel (in plan only), Friedman, Sasson, Toledano, Ades.
- No word parts, no "identify / determine".

## Retrieval
Every lesson pulls an earlier skill: Gr 2 arrays and skip counting (.04), .04's rules (.05, .06), all three strategy lessons (.01), facts to check a share (.07), .07's divide (.02), Gr 2 trading 10 tens (.08), PV.L04.01 rounding (.03), Gr 2 two-step and .07 sharing (.09).

## Fresh plan reviewer
Round 1 (2026-11-30): 18 required fixes and the should list; all applied in this version (see the coordinator's list). Round 2 only if needed (A9).

## Batch 1 as built (2026-11-30, session_01BjtXCTnczHguxY6C2dGRdj, taking over the row; master prompt 4.3)
The unit file `src/U_G3_MATH_OPS.html` wins where the tables above differ. Changes from the plan, and why:
- **4.3 rules:** sentences 8 words or fewer; no move card except .06's 9s finger trick (the move IS the skill; songrepeat); opening pictures: .05 `challah-on-shabbos-tray`, .06 `ner-israel-beis-medrash`, .04 ordered (QUEUE.md G3-MATH.OPS-1); in math "write" is not making, so .06 has no write screen: Try 3 is a bar model (8 rows of 6 shtenders).
- **Review round 1 (fresh strict agent):** every key right; three 2s for wrong help steps. Fixed: the check questions' help steps follow each lesson's own methods, easy facts (0, 1, 10, 2) first (`ORDERS` per lesson; "0 × 10" no longer says "put a 0 on the end of 0"); nothing cut off (.04's ten frame and .06's hop chips); the 8s chain shows bare numbers (it printed the answers); the .06 write screen refused fair methods (removed). Bored-boy test: learn cards no longer all open "Times N:", tiles no longer end "So ___ has", the match is not "a rabbi writes facts" twice, 80¢ (70¢ was a Grade 2 lesson's).
- **Review round 2 (a new fresh agent):** every key right; scores 3-5. Fixed: .04 learn 1 is base-ten blocks, 2 × 10 = 2 tens (the ten frame overlapped on a phone); .06 learn 1 is a fill-in, 9 × 4 = 40 − ___ (the hop's chips sat under the Check bar); a help line that gave away 30; the area screens ask about cups and benches, not "area"; every Try it reading panel holds the story.
- **Scores of 3 left** (ship rule: listed, no hold): method, thinking, mistakes, variety, visuals, simple and fun in places; the storymap in .05 works as a fill-in table; .05 and .06 share the kinds area, chain and bar model.

## Batch 2 as built (2026-11-30, session_01BjtXCTnczHguxY6C2dGRdj; master prompt 4.3)
The unit file wins where the plan differs. Changes from the plan, and why:
- **4.3 rules:** no move cards (songrepeat; .06 keeps the only one). .01 learn 3 and .02 learn 2 are fill-ins instead (turn it around; times forward, divide backward). .02 Try 1 is a bar model (35 crackers, 5 on each plate) instead of the order strip, so .02 has 2 real making screens (storymap, bar model); write does not count in math. Opening pictures from `art/`: .01 `core-math-ops0401-today` and .07 `core-math-ops0407-today` (made for these lessons), .02 `seder-plate-simanim`.
- **Looked at as a boy:** the area key said "= 1 chumashim" (the kit drops an s), so .01 learn 1 counts books; .07 learn 2's ÷ table pushed the bag story under the Check bar on a Chromebook, so the table is gone and the card line says "That is divide: 12 ÷ 3."
- **Bored-boy test:** .01 learn 1 was a copy of .06 learn 3 (7 rows), so it is 8 rows of 3 split 5 and 3; 6 × 9 = 54 was everywhere, so .01 uses 6 × 7, 8 × 9 and a new chart (9 × 7 = 65, 6 × 6, 8 × 4 = 34); .07 shares 36 clementines (24 was .05's); new Who's right names; fewer "Build" lines; new objects in .02 (eggs, spoons); the .07 hook has a real side to pick ("You are hungry!").
- **Review (fresh strict agent):** every key right. Fixed its MUST items: .02's write screen refused "8 x 4 = 32" (no × key on a Chromebook), so Try 2 is now "Tap every fact that proves 4 bowls" (findall: 8 × 4, 4 × 8, 8 + 8 + 8 + 8); in `packs/MathMore.html` the .07 shelves story has no picture (rows of 5 looked like the answer) and the cookie picture shows only up to 20, the .01 chumashim picture only up to 5 rows (taller ones pushed the answer box off a Chromebook). Also: the .02 match pairs share totals (24 ÷ 4, 36 ÷ 4, 36 ÷ 6), the tiles story asks "How many tables?", 7 × 7 replaces 9 × 9 in the easy-rule grid, .07 has its own help steps (`f07`), the .02 generator hint says "Find a × ? = ab", and no-break spaces keep "9 × 10" on one line on a phone.
- **Generator fix (plan item 1):** .02 "Which times fact helps you solve ab ÷ a?" now offers a × b = ab, a + (ab − a) = ab and a × (b + 1); the help box: "ab ÷ a asks: a × ? = ab. Which fact fills in the ? Tap it."

## Batch 3 as built (2026-11-30, session_01BjtXCTnczHguxY6C2dGRdj; master prompt 4.3)
- **4.3 rules:** no move cards; the hop (capped, and its chips sat under the Check bar in batch 1) is gone: .03 learn 2 is a number line (put 480 on it, then tap the nearer hundred), Try 1 is tiles of the clues for slip A, learn 3 is a "reasonable or not" fill-in. scene3d is live, so .08 is `immersive` (6 groups of 3 tens in 3D) with no learn 3. Opening pictures: the ones made for each lesson (`core-math-ops0403/0408/0409-today`).
- **Looked at as a boy:** tiles and a graph ran under the Check bar at 1366 px (fewer tiles, shorter graph); 9 rows of 🔟 pushed the .08 check answer box off a Chromebook (picture only up to 5 rows).
- **Bored-boy test:** .09 replayed .07's snack sharing (Who's right is seforim on shelves, Try 2-3 are stickers, 23 + 9 = 32 shared by 4); .09 learn 1 was the area card a 4th time (now tiles); .08's picture graph copied .04 (now a bar graph of seforim, and the slip comes first); new done lines; neutral picture caption.
- **Review (fresh strict agent):** every key right, no score below 3. Done after it: the .09 write check needs "÷ 4" or "8 each" (32 ÷ 8 = 4 and 32 ÷ 3 = 8 passed before); Asher's slip is the real one (skips step 1: 5 on each); "the fewest you can"; 3,000 with a comma; a story line on the .03 case file; the graph help uses 4 × 20, not the data.
- **Generator fixes (items 2, 3, 5):** .03 "Is that answer reasonable?" wrong totals are 300-400 off (the key follows the number), "best estimate" says to round to 100 and offers e, e + 200, e − 200 (or e + 400); the .08 hint no longer gives the product.
