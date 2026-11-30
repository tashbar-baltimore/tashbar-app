# G3-MATH.OPS: Grade 3 operations (MATH.OPS.L04.01-.09), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... a lot more colorful visuals ... boys learning and producing: building, explaining, solving. No repetition, no routine. Every screen should look different."
**The one-line check for this unit:** a Grade 3 boy KNOWS his times facts by strategy (easy rules, doubles, ten-minus-one, break apart, turn around), DIVIDES by sharing, by grouping and by thinking "times backwards", MULTIPLIES by tens, ESTIMATES to check, and SOLVES two-step stories. He builds every idea on a model first (ten frame, blocks, area, bar model, 3D blocks), then says it in numbers.

**Boy's order** (packs/G3Math.html LIST): .04 → .05 → .06 → .01 → .07 → .02 → .08 → (MATH.PV.L04.01 rounding) → .03 → .09. **Id order** (what the gate sorts by): .01 … .09. Variety is checked both ways, AND in the in-between states the gate sees while the unit is half built (after batch 1 the set is .04 .05 .06; after batch 2 it is .01 .02 .04 .05 .06 .07, so .02 sits next to .04).
**Batches:** batch 1 = .04, .05, .06 · batch 2 = .01, .02, .07 · batch 3 = .08, .03, .09.
**Where it is built (master prompt 4.2, ONE FILE PER UNIT):** everything goes in the unit's own file **`src/U_G3_MATH_OPS.html`**, copied from `docs/lesson-redesign/UNIT-FILE-TEMPLATE.html` (it is already named in `src/Units.js`). Each lesson is `L('MATH.OPS.L04.0x', { style, band:'B23', pic, today, hook, learn, play, done })`; it replaces the Round 1 `B['MATH.OPS.L04.0x']` block at load, so `src/OneBiteDataMath.html` is never edited. Check-question "How to do it" fixes go in the same file as `HOW(id, {'exact question text': 'steps'})` (see "Unfair check questions" for how the maps are built), not in packs/HowToDo.html, so no TL_PACKS line changes for them.
**Kit:** every kind used is DONE (KIT-WISHLIST). New kinds used: area (.05, .01, .09), graph (.04, .08), coins (.04, .08), barmodel (.05, .07, .09), organizer (.01, .07, .03), write (.06, .02, .09), edit (.01, .08), scene3d (.08). **scene3d note:** its first look was waiting for the HoS (KIT-WISHLIST line 4). Build batch 3 when scene3d is live. If it is still not live then, .08 learn 1 uses the storymap fallback written under .08 (flat blocks stop at 99, so they cannot show 120), and the styles change to .08 `levels` and .01 `build` (.01 and .05 are never next to each other in either order; the unit then uses 8 styles, and stylemix needs only 4).
**Visual Support Plan:** `docs/visual-plans/G3-MATH.OPS.md` is written with batch 1 (CLAUDE.md); HIGH items: the arrays (area, ten frame), the bar models for every story, the number line for rounding.

## The plan at a glance

| | .04 Easy times | .05 Times 3-4-6 | .06 Times 7-8-9 | .01 Facts to 10×10 | .07 Fair shares | .02 Missing factor | .08 Tens times | .03 Good guess | .09 Four-way stories |
|---|---|---|---|---|---|---|---|---|---|
| Boy's place | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th | 9th |
| Style | `discover` | `build` | `story` | `levels` | `mission` | `teachback` | `immersive` | `case` | `workshop` |
| Setting | Class pushka with Rabbi Ades | Shabbos guests at the Abergel home | Sunday shiur in the beis medrash | Rebbe's classroom, Chumash party | Lag Ba'omer trip snacks | Getting ready for the Seder | Yeshiva supply room | The shul's seforim sale | Planning the class siyum |
| Names | Mendy | Ovadia, Abba | Chaim, Rabbi Friedman | Yehuda | Ezra, Yosef | Akiva, Tzvi | Gavriel, Rabbi Sasson | Yosef, Rabbi Toledano | Shlomo, Baruch, Dovid, Meir, Asher |
| Hook kind / look | `riddle`, 3 buttons, big ❓ | `puzzle`, no buttons, 3 rows of 7 rolls | `story`, 2 buttons, beis medrash 📖 | `fact`, no buttons, 🏆 | `wouldyou`, no buttons, 12 cookies | `mystery`, no buttons, smudged box label | `compare`, 3 buttons, pencil boxes | `whatswrong`, no buttons, a written sum | `predict`, no buttons, cup packs |
| Learn (acts) | tenframe · coins · move · Who's right | blocks · cloze · move · picture (chain) | hop · storymap · picture (5 + 2 rows) · move | area · blocks · move | cloze · barmodel · Who's right · move | storymap · move · match | scene3d · tiles · move | blocks · cloze · move | area · tenframe · Who's right · move |
| Try it | match → tiles → graph | barmodel → area → findall | tiles → match → write | findall → organizer (web) → edit | organizer (compare) → findall → sort | order → write → tiles | graph → coins → edit | hop → organizer (compare) → sort | storymap → barmodel → write |
| Real making (gate R2_REAL) | tenframe, graph | blocks, barmodel | storymap, write | blocks, organizer | barmodel, organizer | storymap, write | scene3d, graph | blocks, organizer | tenframe, storymap, barmodel, write |
| Judging | 1 (Who's right: 0 × 8) | 0 | 0 | 1 (edit, mis) | 1 (Who's right: 15 ÷ 3) | 0 | 1 (edit, mis: extra zero) | 1 (sort, mis) | 1 (Who's right: order of steps) |
| Hop / order / tiles | tiles | none | hop, tiles | none | none | order, tiles | tiles | hop | none |
| New words (A3, ≤2) | *times* (×) | none | none | *break apart* (phrase) | *divide* (÷), *grouping* | none (*divide* again) | none | *estimate*, *reasonable* | none (*step 1*, *step 2* are phrases) |
| Retrieval | Gr 2 arrays (OPS.L03.04), skip count by 5s/10s (NUM.L03.02) | .04 doubles, ×10, ×5 | .05 doubling, .04 ×10 and ×5 | .04-.06 strategies; Gr 2 "turn the array" | .01 facts (multiply to check) | .07 divide; .01 facts | .04 ×10; Gr 2 trading 10 tens (OPS.L03.02) | PV.L04.01 rounding; Gr 2 3-digit add/take away | Gr 2 two-step (OPS.L03.06); .07 sharing; .01 facts |

## Lesson by lesson (every word a boy sees)

Notation: `say` is the orange NOW strip (action word first, never a question, 12 words or fewer); `how` lines fade (line 1 helps alone, no line gives the answer). Every learn card has a *key word*; every sentence 10 words or fewer.

### .04 Easy times: 0, 1, 2, 5, 10 (`discover`, batch 1)
- **Skill:** multiply by 0, 1, 2, 5 and 10; find a missing number by counting by 2s, 5s or 10s.
- **Expert:** knows the rules without counting: times 1 stays the same, times 0 is 0, times 2 is a double, times 10 puts a 0 on the end, times 5 is half of times 10. For "5 × ? = 30" he counts by 5s and counts his counts.
- **Method:** discover. Concrete (dots in a ten frame, real dimes), then he sees the pattern, then it gets its name; picture graph last (picture → abstract).
- **today:** "Easy times: 0, 1, 2, 5 and 10"
- **Hook** (`riddle`, pic ❓): t "I am a number. Any number *times* me stays the same." q "Which number am I?" o ['0','1','10']. pay "*1*! One group of 7 is just 7."
- **Learn 1** (I do → we do, `tenframe`): t "*Times* means groups of. 3 × 5 is 3 groups of 5." act `{type:'tenframe', n:15, q:'3 × 5', say:'Fill 3 rows of 5 dots.', how:['Each row of the frame holds 5.','Fill one row. Then the next.']}`
- **Learn 2** (we do, `coins`, new kind): t "Dimes are worth *10*. Count them by 10s." act `{type:'coins', total:70, coins:['d'], q:'70¢ for the class pushka', say:'Make 70¢ with dimes only.', how:['Count by 10s as you drop each dime.','Stop at 70. Count your dimes.']}` (7 dimes: this IS "10 × ? = 70").
- **Learn 3** (move): t "7 × 10 = 70. Times *5* is half of times 10." m `{type:'move', t:'Show 10 fingers. Hide one hand. Half of 10 is 5!'}`
- **Learn 4** (Who's right, the one judging screen): who `{q:'*0 × 8* = ?', o:[['Moshe','8'],['Ezra','0']], a:1, why:'Zero groups of 8 is *nothing*.'}`
- **Try 1** (`match`): `{type:'match', q:'Rabbi Ades writes the easy facts.', pairs:[['0 × 9','0'],['1 × 9','9'],['2 × 9','18'],['10 × 9','90']], say:'Match each fact to its answer.', how:['Times 0 is 0. Times 1 stays the same.','Times 2 is a double. Times 10 adds a 0.']}`
- **Try 2** (`tiles`): `{type:'tiles', q:'Mendy has 2 packs of pencils. Each pack has 8.', w:['2 × 8','= 8 + 8','= 16'], extra:['= 2 + 8','= 10'], say:'Build the times fact for Mendy\'s pencils.', how:['2 packs of 8 is 2 × 8.','Times 2 is a double.']}`
- **Try 3** (`graph` picture, new kind, the big model screen): `{type:'graph', kind:'picture', title:'Cents in our class pushka', cats:['Sun','Mon','Tue','Wed'], data:[15,30,20,35], scale:5, pic:'🪙', source:'table', say:'Build the graph. Each coin stands for 5¢.', how:['Count by 5s up to the number.','The number of counts is the number of coins.']}` (3, 6, 4, 7 coins: "5 × ? = 30").
- **done:** "You know the easy facts: *0, 1, 2, 5 and 10*."
- Making: tenframe, coins, tiles, graph (real: tenframe, graph). Visual: ten frame, dimes, picture graph. Move acts out "half".

### .05 Times 3, 4, 6 (`build`, batch 1)
- **Skill:** multiply by 3, 4 and 6 from facts he knows; turn a fact around.
- **Expert:** times 3 = double, then one more group; times 4 = double, then double again; times 6 = times 3, then double. Turns 8 × 3 into 3 × 8.
- **Method:** build: he builds the model step by step (blocks, picture of the doubled array), then harder ones alone (bar model, area, plans). I do / we do / you do.
- **today:** "Times 3, 4 and 6 from facts you know"
- **Hook** (`puzzle`, no buttons; m `{type:'emoji', e:'🥖', n:21, rows:true, group:7}`): t "Ovadia knows *2 × 7 = 14*. Abba asks for 3 × 7." q "How can 2 × 7 help him?" pay "Add *one more group*: 14 + 7 = 21."
- **Learn 1** (we do, `blocks`): t "Times *3*: a double, then one more group." act `{type:'blocks', n:24, q:'3 × 8', say:'Build double 8. Then add one more 8.', how:['Double 8 is 16: 1 ten, 6 ones.','Put 8 more ones on. Trade if you can.']}`
- **Learn 2** (we do, `cloze`, with m `{type:'kpic', p:['grid:2x6','grid:2x6']}`): t "Times *4*: double it, then double again." act `{type:'cloze', t:'4 × 6: double 6 is 12. Double 12 is ___.', o:['24','18','14'], a:'24', say:'Tap the double of 12.', how:['Two arrays of 2 × 6 make 4 × 6.','Double means add it to itself.']}`
- **Learn 3** (move): t "Times 4 is *two doubles*." m `{type:'move', t:'Clap, clap: one double. Stomp, stomp: double again!'}`
- **Learn 4** (picture): t "Times *6*: find times 3, then double it." m `{type:'organizer', shape:'chain', join:'then', cards:['3 × 4 = 12','Double it: 12 + 12','6 × 4 = 24']}`
- **Try 1** (`barmodel` times, new kind; the check's own table story): `{type:'barmodel', story:'Abba sets 4 tables for Shabbos. Each table gets 7 challah rolls. How many rolls?', shape:'times', choose:['join','times'], vals:{small:7, times:4}, ask:'big', unit:'rolls', say:'Build the bars for the Shabbos tables.', how:['One short bar is one table of 7.','Times 4: double 7, then double again.']}` (28)
- **Try 2** (`area`, new kind, the big model screen): `{type:'area', w:3, h:6, ask:'multiply', q:'Ovadia lays out forks: 6 rows of 3.', say:'Cover 6 rows of 3. Then pick the times fact.', how:['Cover 3 rows first: 3 × 3.','Times 6: double the 3 rows.']}` (choices made by the kit: 6 × 3 = 18 / 6 + 3 = 9 / 7 × 3 = 21)
- **Try 3** (`findall`): `{type:'findall', q:'Abba needs 24 rolls. Which plans work?', grid:['3 × 8','4 × 6','6 × 4','8 × 3','5 × 5','6 × 3','12 + 12','4 + 6','24 × 1'], find:['3 × 8','4 × 6','6 × 4','8 × 3','12 + 12','24 × 1'], findSay:'plan that makes 24', say:'Tap every plan that makes 24 rolls.', how:['Turn a fact around if it helps.','Use double, double for times 4.']}`
- **done:** "You build *3s, 4s and 6s* from doubles."
- Making: blocks, barmodel, area (real: blocks, barmodel). Retrieval: 24 × 1 (times 1), doubles from .04.

### .06 Times 7, 8, 9 (`story`, batch 1)
- **Skill:** multiply by 7, 8 and 9 from known facts; turn around.
- **Expert:** times 9 = times 10, take away one group; times 8 = double three times; times 7 = times 5 plus times 2.
- **Method:** one story (Chaim sets up the beis medrash for Rabbi Friedman's shiur) runs through every screen. Number line → doubling ladder → split array picture → numbers.
- **today:** "Times 7, 8 and 9 with tricks that work"
- **Hook** (`story`, pic 📖): t "Chaim sets up *9 rows* of 6 shtenders. He has 50." q "Does he have enough?" o ['Yes, enough','No, not enough']. pay "Not enough! *9 × 6 = 54*. 10 rows is 60, less one row."
- **Learn 1** (we do, `hop` land; the unit's first hop): t "Times *9*: times 10, then take away one group." act `{type:'hop', start:60, add:-6, unit:6, land:true, q:'9 × 6', say:'Start at 10 × 6. Hop back one group of 6.', how:['10 rows of 6 is 60.','Take one row away: hop back 6.']}` (line 0-60 by 6s, 11 marks)
- **Learn 2** (we do, `storymap`): t "Times *8*: double, double, *double again*." act `{type:'storymap', q:'8 rows of 7 shtenders', slots:['2 × 7','4 × 7','8 × 7'], cards:['14','28','56'], extra:['42'], say:'Fill in 2 rows, then 4, then 8.', how:['2 rows of 7 is 14.','Double it for 4 rows. Double again.']}`
- **Learn 3** (picture): t "Times *7*: 5 groups, then 2 more groups." m `{type:'kpic', p:['grid:5x6','grid:2x6']}` (7 × 6 = 30 + 12)
- **Learn 4** (move, a real trick he can use): t "Your *fingers* know the 9s." m `{type:'move', t:'Hold up 10 fingers. For 9 × 3, bend finger 3. Count 2 tens, 7 ones!'}`
- **Try 1** (`tiles`): `{type:'tiles', q:'Chaim needs 9 rows of 7 shtenders.', w:['9 × 7','= 70 − 7','= 63'], extra:['= 70 − 9','= 61'], say:'Build 9 × 7 from 10 × 7.', how:['10 rows of 7 is 70.','Take away one row of 7.']}`
- **Try 2** (`match`): `{type:'match', q:'Rabbi Friedman shows three quick ways.', pairs:[['9 × 8','80 − 8'],['8 × 8','16, 32, 64'],['7 × 8','40 + 16']], say:'Match each fact to its quick way.', how:['9s: times 10, then take one away.','8s: double three times. 7s: 5s plus 2s.']}`
- **Try 3** (`write`, new kind, the story's end): `{type:'write', q:'Write Rebbe a note: how many shtenders in 8 rows of 6?', what:'note', keys:[{w:['48'], tip:'Find 8 × 6: double 6 three times.'},{w:['double','doubled','doubling'], tip:'Tell how you found it: double.'}], min:4, max:20, model:'I doubled 6 three times, so there are 48.', say:'Write Rebbe how many shtenders, and how you know.', how:['Double 6. Double again. Double again.','Write the number and the word double.']}`
- **done:** "You know the *7s, 8s and 9s*, with a quick way for each."
- Making: hop, storymap, tiles, write (real: storymap, write). The check's "rows in the beis medrash" story is taught by the whole lesson; "n × f" by the match (any order) and the move.

### .01 Times facts to 10 × 10 (`levels`, batch 2)
- **Skill:** every fact to 10 × 10: by a rule, by turning it around, or by breaking it apart.
- **Expert:** answers known facts at once; for a hard one he breaks one number into 5 and the rest (7 × 8 = 5 × 8 + 2 × 8) or turns it around.
- **Method:** three rising steps toward the goal (all of Rebbe's chart): easy rules → turn around → break apart. Area array split (concrete) → blocks → numbers. The word "level" is used at most twice.
- **today:** "Every times fact to 10 × 10"
- **Hook** (`fact`, pic 🏆): t "Many boys find *7 × 8* the hardest fact." q "How could you find it without counting?" pay "*Break it apart*: 5 × 8 = 40 and 2 × 8 = 16. 56!"
- **Learn 1** (we do, `area`): t "*Break apart* a hard fact into two easy ones." act `{type:'area', w:4, h:7, ask:'multiply', q:'Yehuda lines up 7 rows of 4 chumashim.', say:'Cover 7 rows of 4. Then pick the times fact.', how:['Cover 5 rows first: 5 × 4.','Then 2 more rows: 2 × 4.']}` (kit choices: 7 × 4 = 28 / 7 + 4 = 11 / 8 × 4 = 32)
- **Learn 2** (we do, `blocks`): t "7 × 8 is *5 × 8* and 2 × 8." act `{type:'blocks', n:56, q:'7 × 8', say:'Build 5 × 8. Then add 2 × 8.', how:['5 × 8 is 4 tens.','2 × 8 is a double. Put it on too.']}`
- **Learn 3** (move): t "*Turn it around*: 6 × 9 is 9 × 6." m `{type:'move', t:'Stand sideways: 6 × 9. Turn around: 9 × 6. Same answer!'}`
- **Try 1** (`findall`, step 1: easy rules): `{type:'findall', q:'Rebbe\'s chart. Some facts have an easy rule.', grid:['9 × 10','7 × 6','2 × 8','6 × 1','8 × 7','5 × 4','9 × 9','0 × 7'], find:['9 × 10','2 × 8','6 × 1','5 × 4','0 × 7'], findSay:'fact with an easy rule', say:'Tap every fact with an easy rule.', how:['Easy rules: times 0, 1, 2, 5 and 10.','Look for one of those numbers.']}`
- **Try 2** (`organizer` web, step 2: turn around and break apart): `{type:'organizer', shape:'web', center:'48', title:'Facts that make 48', cards:['6 × 8','8 × 6','5 × 8 + 8'], extra:['7 × 7','5 × 9'], say:'Build the web: every way to make 48.', how:['Turn it around: 6 × 8 is 8 × 6.','Break it apart: 5 eights, then one more 8.']}`
- **Try 3** (`edit`, new kind, mis:true, step 3: the one judging screen): `{type:'edit', mis:true, t:'Yehuda filled in Rebbe\'s chart. 7 × 8 = 63. 6 × 9 = 54. 8 × 4 = 36.', fix:[{at:'63', to:'56', o:['54','64'], why:'5 × 8 and 2 × 8 make 56.', hint:'Break 7 into 5 and 2.'},{at:'36', to:'32', o:['28','40'], why:'Double 8, then double again.', hint:'Times 4 is two doubles.'}], say:'Find the two wrong facts. Tap each one and fix it.', how:['Check each fact a quick way.','Break it apart, or double it.']}` (builder: confirm edit finds "63." and "36." with their periods; if not, end those sentences with "on the chart.")
- **done:** "You can find *every fact* to 10 × 10."
- Making: area, blocks, organizer (real: blocks, organizer). The MC check "Which is a × b?" (wrong: one group more or less) is exactly the edit's slips.

### .07 Fair shares (`mission`, batch 2)
- **Skill:** division two ways: sharing (know the groups, find each share) and grouping (know each group, find how many groups); write it with ÷.
- **Expert:** asks "what do I know: how many groups, or how many in each?", deals out or makes groups, writes 12 ÷ 3 = 4, and checks by multiplying.
- **Method:** a real job: Ezra shares the trip snacks fairly. Picture of dealt cookies → bar model → chart → stories.
- **today:** "Divide: share fairly, or make equal groups"
- **Hook** (`wouldyou`, no buttons; m `{type:'emoji', e:'🍪', n:12}`): t "Ezra brings 12 cookies on the Lag Ba'omer trip." q "Would you share them with 3 boys or 4?" pay "3 boys: *4 each*. 4 boys: *3 each*. Fewer boys, bigger shares!"
- **Learn 1** (I do → we do, `cloze`, m `{type:'emoji', e:'🍪', n:12, rows:true, group:4}`): t "*Share* fairly: deal them out one by one." act `{type:'cloze', t:'12 cookies dealt to 3 boys. Each boy gets ___ cookies.', o:['4','3','9'], a:'4', say:'Count one boy\'s row. Tap the number.', how:['Each row is one boy.','Count the cookies in one row.']}`
- **Learn 2** (we do, `barmodel` times, grouping): t "*Grouping*: 3 in each bag. Count the bags." act `{type:'barmodel', story:'Yosef has 12 pretzels. He puts 3 in each bag. How many bags does he fill?', shape:'times', choose:['join','times'], vals:{big:12, small:3}, ask:'times', unit:'bags', say:'Build the bars. Find how many bags.', how:['The long bar is all 12.','Each short bar is one bag of 3.']}` (4)
- **Learn 3** (Who's right): who `{q:'*15 ÷ 3*: 15 pretzels shared by 3 boys.', o:[['Ezra','12 each'],['Yosef','5 each']], a:1, why:'*Divide* means share: 3 × 5 = 15.'}`
- **Learn 4** (move): t "Both ways are *divide*: 12 ÷ 3 = 4." m `{type:'move', t:'Deal pretend cookies: one to you, one to me, one to him!'}`
- **Try 1** (`organizer` compare, new kind): `{type:'organizer', shape:'compare', title:'Two kinds of divide', q:'Sharing: 20 pretzels for 4 boys. Grouping: 20 pretzels, 5 in each bag.', cols:['Sharing','Grouping'], rows:['We know','We find'], cards:['4 boys','5 in each bag','5 each','4 bags'], extra:['16 each'], say:'Fill in the chart for both stories.', how:['Sharing: you know the boys. Find each share.','Grouping: you know each bag. Find the bags.']}`
- **Try 2** (`findall`): `{type:'findall', q:'Ezra has 24 rugelach for the bus.', grid:['3 boys, 8 each','4 boys, 6 each','5 boys, 5 each','6 boys, 4 each','7 boys, 3 each','8 boys, 3 each'], find:['3 boys, 8 each','4 boys, 6 each','6 boys, 4 each','8 boys, 3 each'], findSay:'fair way to share 24', say:'Tap every fair way to share 24.', how:['Check it: boys times each one.','Fair means it makes exactly 24.']}`
- **Try 3** (`sort`): `{type:'sort', bins:['Sharing: how many each?','Grouping: how many groups?'], cards:[['18 cookies, 3 boys. How many each?',0],['18 cookies, 3 in a bag. How many bags?',1],['20 pens, 5 in a box. How many boxes?',1],['20 pens, 4 boys. How many each?',0],['16 seforim, 4 on a shelf. How many shelves?',1],['16 seforim, 2 shelves. How many on each?',0]], say:'Sort each story: sharing or grouping.', how:['Know how many boys or shelves? Sharing.','Know how many in each? Grouping.']}`
- **done:** "You *divide* two ways: share it out, or make groups."
- Making: barmodel, organizer (real); the check's "t ÷ d = ?" (the ÷ sign) is taught in learn 3-4 and Try 1.

### .02 Missing factor (`teachback`, batch 2)
- **Skill:** division as a times question backwards: 24 ÷ 6 means 6 × ? = 24; find the missing factor.
- **Expert:** reads 24 ÷ 6, asks "6 times what makes 24?", counts by 6s (or knows 6 × 4), and can explain why.
- **Method:** teach it back: Akiva explains to his little brother Tzvi. Worked steps (we do) → match → he orders the steps, writes the reason, builds the chain.
- **today:** "Divide by asking a times question backwards"
- **Hook** (`mystery`, no buttons, pic 📦): t "The Haggados box label is smudged: *6 × ▢ = 24*." q "What number hides under the smudge?" pay "*4*! 24 ÷ 6 asks: 6 times what makes 24?"
- **Learn 1** (we do, `storymap`): t "*Divide* asks a times question backwards." act `{type:'storymap', q:'24 Haggados, 6 at each table. How many tables?', slots:['The question','Think times','The times fact','The answer'], cards:['24 ÷ 6 = ?','6 × ? = 24','6 × 4 = 24','4'], extra:['6 + 4 = 10'], say:'Put each step of 24 ÷ 6 in its box.', how:['Divide asks: 6 times what makes 24?','Count by 6s until you reach 24.']}`
- **Learn 2** (move): t "Times goes *forward*. Divide goes backward." m `{type:'move', t:'Step forward: 6 × 4 = 24. Step back: 24 ÷ 6 = 4!'}`
- **Learn 3** (we do, `match`): t "Every divide has a *times fact* inside." act `{type:'match', pairs:[['42 ÷ 6','6 × 7 = 42'],['40 ÷ 5','5 × 8 = 40'],['27 ÷ 3','3 × 9 = 27']], say:'Match each divide to the times fact that solves it.', how:['Look for the fact with both numbers.','The small number times what makes the big one?']}`
- **Try 1** (`order`, the unit's one order strip): `{type:'order', q:'Teach Tzvi 35 ÷ 5.', steps:['Read it: 35 ÷ 5.','Ask: 5 times what makes 35?','Count by 5s: 5, 10, 15, 20, 25, 30, 35.','7 counts, so 35 ÷ 5 = 7.'], say:'Put the steps in order to teach Tzvi.', how:['Start by reading the problem.','The answer comes last.']}`
- **Try 2** (`write`, new kind): `{type:'write', q:'Tzvi asks why 32 ÷ 8 = 4. Write the times fact that proves it.', keys:[{w:['8 × 4','4 × 8'], tip:'Name the times fact with 8 and 32.'},{w:['32'], tip:'Say the total, 32.'}], min:4, max:20, model:'8 × 4 = 32, so 32 ÷ 8 = 4.', say:'Write Tzvi the times fact that proves it.', how:['Divide asks: 8 times what makes 32?','Write that times fact. Then say so.']}` (no traps: a trap like "8 + 4" would also catch "8 × 4", because the kit drops the signs)
- **Try 3** (`tiles`): `{type:'tiles', q:'Akiva sets 36 cups at tables, 9 at each table.', w:['36 ÷ 9 = ?','9 × 4 = 36','So 36 ÷ 9 = 4'], extra:['9 + 4 = 13','So 36 ÷ 9 = 27'], say:'Build the steps for 36 ÷ 9.', how:['Start with the divide question.','Then the times fact. Then the answer.']}`
- **done:** "You *divide* by thinking: times what makes it?"
- Making: storymap, order, write, tiles (real: storymap, write). Teaches all three check kinds: "a × ? = ab" (hook, learn 1), "ab ÷ a" (everything), "which times fact helps" (learn 3, Try 3).

### .08 Tens times (`immersive`, batch 3)
- **Skill:** multiply a one-digit number by a multiple of 10: 3 × 40 = 3 × 4 tens = 12 tens = 120.
- **Expert:** sees 40 as 4 tens, does the small fact, names the tens, writes the 0; never adds an extra 0 when the small fact already ends in 0 (5 × 60 = 30 tens = 300).
- **Method:** immersive: the tens are real 3D rods he trades into a hundred (what a flat picture cannot show: 12 tens becoming 1 hundred and 2 tens), then the small-fact chain, then numbers. scene3d only where it shows the trade.
- **today:** "Times tens: small fact, then the tens"
- **Hook** (`compare`, pic ✏️): t "Rabbi Sasson has boxes of pencils." q "Which is more: 3 × 40 or 4 × 30?" o ['3 × 40','4 × 30','The same']. pay "*The same*! Both are 12 tens: 120."
- **Learn 1** (we do, `scene3d` blocks): t "3 × 40 is 3 groups of *4 tens*." act `{type:'scene3d', model:'blocks', n:120, start:{t:12}, say:'Trade 10 tens for one hundred.', how:['3 boxes of 4 tens make 12 tens.','Ten tens snap into one hundred.']}`. **Fallback if scene3d is not live:** `{type:'storymap', slots:['3 × 4','3 × 4 tens','3 × 40'], cards:['12','12 tens','120'], extra:['1,200'], say:'Fill in the small fact, then the tens.', how:['3 × 4 is the small fact.','Each 4 is really 4 tens.']}`.
- **Learn 2** (we do, `tiles`): t "Do the *small fact*. Then name the tens." act `{type:'tiles', q:'3 × 40', w:['3 × 4 = 12','so 12 tens','= 120'], extra:['= 12','= 1,200'], say:'Build 3 × 40: small fact, then tens.', how:['3 × 4 is the small fact.','Each ten is a 0 on the end.']}`
- **Learn 3** (move): t "Count *tens* on your fingers." m `{type:'move', t:'Flash 4 fingers 3 times: 4 tens, 8 tens, 12 tens!'}`
- **Try 1** (`graph` picture, scale 10): `{type:'graph', kind:'picture', title:'Pencils in each room', cats:['Room 1','Room 2','Room 3'], data:[60,80,50], scale:10, pic:'✏️', source:'none', q:'Room 1: 2 boxes of 30. Room 2: 4 boxes of 20. Room 3: 5 boxes of 10.', say:'Build the graph. Each pencil stands for 10.', how:['Like 3 × 20: 3 × 2 = 6 tens.','One picture for each ten.']}`
- **Try 2** (`coins`, fewest): `{type:'coins', total:120, coins:['D','d'], fewest:true, q:'Gavriel buys 3 erasers. Each costs 40¢.', say:'Pay 3 × 40¢. Use the fewest coins.', how:['3 × 4 dimes is 12 dimes.','10 dimes make 1 dollar.']}`
- **Try 3** (`edit`, mis:true, the one judging screen: the extra-zero slip): `{type:'edit', mis:true, t:'Rabbi Sasson ordered 6 boxes of 50 pencils. That is 3000 pencils.', fix:[{at:'3000', to:'300', o:['30','350'], why:'6 × 5 = 30. So 30 tens: 300.', hint:'6 × 5 already ends in 0.'}], say:'Find the mistake on the slip. Fix it.', how:['Do the small fact first.','Then count the tens.']}` (builder: test "3,000" with a comma in edit; use it if the kit handles it)
- **done:** "You multiply *tens*: small fact, then tens."
- Making: scene3d, tiles, graph, coins (real: scene3d, graph).

### .03 Good guess: estimate to check (`case`, batch 3)
- **Skill:** round to the nearest 10 or 100, add or take away the round numbers, and use the estimate to judge whether an answer is reasonable.
- **Expert:** rounds each number, works the easy sum, and says "far from my estimate, so check it".
- **Method:** a case: Rabbi Toledano's sale slips; every screen adds a clue; the wrong slips are found only at the end. Retrieval: rounding (PV.L04.01, just before in the boy's order).
- **today:** "Estimate first: is the answer about right?"
- **Hook** (`whatswrong`, no buttons, pic 📝): t "Yosef added *296 + 412*. He got 1,008." q "What is wrong with his answer?" pay "296 is about 300. 412 is about 400. About *700*, not 1,008!"
- **Learn 1** (we do, `blocks`): t "*Estimate*: round each number, then add." act `{type:'blocks', n:90, q:'47 + 38 is about 50 + 40', say:'Build about 47 + 38 with tens.', how:['47 is about 5 tens.','38 is about 4 tens.']}`
- **Learn 2** (we do, `cloze`, m `{type:'line', from:200, to:300, hops:[]}` with 296 marked): t "296 is close to *300*. Look at the tens." act `{type:'cloze', t:'296 is closer to ___.', o:['200','300'], a:'300', say:'Tap the hundred that 296 is closer to.', how:['Look at the tens digit: 9.','5 or more goes up.']}`
- **Learn 3** (move): t "Far from the estimate? It is not *reasonable*." m `{type:'move', t:'5 or more: stand up tall. 4 or less: crouch down!'}`
- **Try 1** (`hop` land, clue 1): `{type:'hop', start:300, add:500, unit:100, land:true, q:'Slip A: 312 + 489. Estimate: 300 + 500.', say:'Start at 300. Hop 5 hundreds. Tap where you land.', how:['Each hop is 100.','Count 5 hops from 300.']}` (lands on 800; slip A says 801: close)
- **Try 2** (`organizer` compare, the case file, clue 2): `{type:'organizer', shape:'compare', title:'Rabbi Toledano\'s case file', rows:['Slip B: 538 − 207 = 331','Slip C: 675 + 219 = 694'], cols:['Estimate','Close or far?'], cards:['300','Close','900','Far'], extra:['400'], say:'Fill in the case file for slips B and C.', how:['Round each number to the nearest hundred.','Then add or take away the round numbers.']}`
- **Try 3** (`sort`, mis:true, the case solved): `{type:'sort', mis:true, q:'Four more slips. Which ones must be counted again?', bins:['Reasonable','Not reasonable'], cards:[['412 + 389 = 801',0],['612 − 288 = 524',1],['249 + 351 = 600',0],['703 − 196 = 307',1],['158 + 437 = 595',0]], say:'Sort each slip: reasonable or not reasonable.', how:['Estimate first.','Close to the estimate? Reasonable.']}` (every "not" slip is 200 from its estimate; every "reasonable" one is right)
- **done:** "You *estimate* first, then check: is it *reasonable*?"
- Making: blocks, hop, organizer (real: blocks, organizer). The case is solved on the last screen, not before.

### .09 Four-way stories (`workshop`, batch 3)
- **Skill:** two-step word problems with +, −, ×, ÷: find the hidden number (step 1), use it (step 2), check it makes sense.
- **Expert:** asks "what must I find first?", plans both steps, picks the operation for each, checks the answer against the story.
- **Method:** workshop: he builds the siyum plan step by step (area for chairs, ten frame for the extra chairs, plan map, bar model), then writes his own two-step solution.
- **today:** "Two-step stories: find step 1, then use it"
- **Hook** (`predict`, no buttons, pic 🥤): t "Dovid buys 4 packs of 6 cups. He gives 5 to Chaim." q "Will he have more than 20 cups left?" pay "Not quite! 4 × 6 = 24. Then 24 − 5 = *19*."
- **Learn 1** (I do → we do, `area`): t "*Step 1*: find the hidden number." act `{type:'area', w:4, h:3, ask:'multiply', q:'For the siyum, Shlomo sets 3 rows of 4 chairs.', say:'Cover the rows. Then pick the times fact.', how:['Count one row. Count the rows.','Rows times chairs in a row.']}`
- **Learn 2** (we do, `tenframe`): t "*Step 2*: use it to answer the question." act `{type:'tenframe', start:12, n:17, q:'Then Shlomo adds 5 more chairs.', say:'Start with the 12 chairs. Add 5 more.', how:['The 12 from step 1 are there.','Put in 5 more dots.']}`
- **Learn 3** (Who's right): who `{q:'Ezra has 20 cookies. He gets 4 more. He *shares* them with 4 boys.', o:[['Meir','6 each'],['Asher','9 each']], a:0, why:'Add first: 24. Then *share*: 24 ÷ 4 = 6.'}`
- **Learn 4** (move): t "Two steps, *in order*." m `{type:'move', t:'Tap your head: step 1. Tap your shoulder: step 2!'}`
- **Try 1** (`storymap`, the plan): `{type:'storymap', q:'Baruch\'s masechta has 40 pages. He learns 6 pages a day for 5 days. How many pages are left?', slots:['Step 1','Step 2','Pages left'], cards:['6 × 5 = 30','40 − 30','10'], extra:['40 + 30','6 + 5'], say:'Plan both steps. Then put the answer.', how:['Step 1: all the pages he learns.','Step 2: take them from the whole masechta.']}`
- **Try 2** (`barmodel` times, sharing; step 2 of a + then ÷ story): `{type:'barmodel', q:'Yaakov has 15 raisins. Shmuel gives him 9 more.', story:'Now Yaakov has 24 raisins. He shares them equally with 4 boys. How many does each boy get?', shape:'times', choose:['join','compare','times'], vals:{big:24, times:4}, ask:'small', unit:'raisins', say:'Build step 2 as bars. Share 24 with 4 boys.', how:['The long bar is all 24 raisins.','Cut it into 4 equal parts.']}` (6)
- **Try 3** (`write`, his own full solution): `{type:'write', q:'Dovid buys 5 packs of 3 markers. He gives 4 to Chaim. How many are left?', keys:[{w:['15'], tip:'Step 1: how many markers did he buy?'},{w:['11'], tip:'Step 2: take away the 4 he gave.'}], min:4, max:20, model:'First 5 × 3 = 15, then 15 − 4 = 11.', say:'Write both steps and the answer.', how:['Step 1: how many markers did he buy?','Step 2: take away the 4 he gave.']}`
- **done:** "You solve *two-step* stories with all four signs."
- Making: area, tenframe, storymap, barmodel, write (real: tenframe, storymap, barmodel, write). All four check kinds taught: × then − (hook, Try 3), + then ÷ (Who's right, Try 2), × then + (learn 1-2), × then − pages (Try 1).

## Which check question each part teaches
(Generators: `packs/MathMore.html` L4; help boxes: `packs/HowToDo.html` math-2, with the give-away guard in `packs/HowToDo2.html` for .03 and .04.)
- **.04** "f × n = ?" (f 0,1,2,5,10): hook (×1), learn 1-4, Try 1. "f packs of pencils, n each": Try 2. "g × ? = gn" (g 2,5,10): learn 2 (dimes), Try 3 (graph by 5s).
- **.05** "f × n" (f 3,4,6): learn 1, 2, 4, Try 2. "f Shabbos tables, n rolls": hook, Try 1. "n × f" (turned): Try 3, learn 4.
- **.06** "f × n" (f 7,8,9): learn 1-4, Try 1-2. "f rows in the beis medrash": hook, the whole story, Try 3. "n × f": Try 2, the finger move.
- **.01** "a × b = ?": learn 1-2, Try 2-3. "Which is a × b?" (wrong by one group): Try 3. "a rows of b chumashim": learn 1.
- **.07** sharing story: learn 1, Who's right, Try 1-3. grouping (shelves) story: learn 2, Try 1, Try 3. "t ÷ d = ?": learn 3-4, Try 1.
- **.02** "a × ? = ab": hook, learn 1. "ab ÷ a = ?": learn 1-3, Try 1-3. "Which times fact helps?": learn 3, Try 2-3.
- **.08** "a × t", "a boxes of t pencils", "t × a": learn 1-3, Try 1-3 (Try 1 and 3 are boxes stories).
- **.03** sum to nearest 10: learn 1. difference to nearest 100: Try 2-3. "reasonable?": hook, learn 3, Try 2-3. "best estimate": Try 1-2.
- **.09** all four branches: see the lesson.

## Unfair check questions found
**Where the fixes go (master prompt 4.2):**
- **Help boxes (items 4-9):** `HOW(id, {...})` in `src/U_G3_MATH_OPS.html`, in the batch that builds the lesson. HOW keys are exact question texts, and these generators are finite (fixed numbers ranges and the fixed 12-name list `TLB` in src/QuestPage.html), so the unit file builds each map with a short loop that writes the same text the generator writes (copy TLB's 12 names into the file, with a comment saying where they come from). Sizes: .04 about 700 texts, .05 about 420, .06 90, .01 about 1,130, .08 about 1,130, .07 about 490, .02 about 300. A missed text simply falls back to today's box.
- **Too many texts for a map:** .03 (k1 has about 200,000 possible questions) and .09 (the markers story alone has over 60,000). For these, the fix needs the box function itself (`TL_DO[id].f` in packs/HowToDo.html), which 4.2 treats as a shared file: one small separate pull request (with its TL_PACKS line), or, if the coordinator allows it, the unit file wraps `TL_DO[id].f`. Builder: also confirm the load order, i.e. that HowToDo's `Object.assign(TL_DO, ...)` runs before the unit file, or it would replace the HOW maps. HOS QUESTION if neither is allowed.
- **Generator fixes (items 1-3):** the MATH.OPS.L04 generators are in **packs/MathMore.html** (`L4`, merged into GEN), not in src/QuestPage.html. They are truly needed (a fair answer marked wrong; a key that can be beaten). One small separate pull request changes packs/MathMore.html and its TL_PACKS sha256 + bytes line in src/ContentPacks.js. If only QuestPage.html may be touched, the same change is a wrapper on `GEN['MATH.OPS.L04.02'/'.03'].gen` there.

1. **.02 "Which times fact helps you solve ab ÷ a?" (MathMore.html, k=2): unfair.** `op()` keeps only 3 choices, so the only choice with a × sign is the right one, and the help box (HowToDo.html) says "Find the choice with a × sign that ends in = ab. Tap it." The box hands him the answer; the question tests spotting a sign. **Fix:** wrong choices that are also times facts but not the right one: `op(\`${a} × ${b} = ${a*b}\`, [\`${a} × ${b+1} = ${a*(b+1)}\`, \`${a+1} × ${b} = ${(a+1)*b}\`, \`${a} + ${b} = ${a+b}\`])`; box: "ab ÷ a asks: a times what makes ab?\nFind the times fact that ends in ab.\nTap it." (Choices may now be true facts that do not end in ab; only one ends in ab.)
2. **.03 "Is that answer reasonable?" (k=2): a fair answer can be marked wrong.** The "wrong" totals are only 100 or 200 off, and the estimate itself can be up to 100 off the exact sum. Example: 149 + 149 = 298, said 198: keyed "much too small", but the estimate is 200, so "close" is defensible. 150 + 150, said 500, estimate 400: keyed "much too big"; yet 250 + 250 said 500, estimate 600 is keyed "close". **Fix:** too big = s + PICK([300,400]); too small = s − 300 (only when s ≥ 500, else use too big). Since |s − estimate| ≤ 100, a "close" total is always within 100 and a wrong one at least 200 away.
3. **.03 "Which is the best estimate for a − b?" (k=3): the key can be beaten.** The distractor e − 100 can be nearer the true answer than the key (450 − 249 = 201: key 300, distractor 200). **Fix:** say "Round each number to the nearest 100. Which is the best estimate for a − b?" and use distractors e + 200 and (e − 200 > 0 ? e − 200 : e + 400).
4. **.03 help box rounds both numbers for him** ("312 is about 300, and 489 is about 500. Now work out 300 + 500"), leaving only the easy sum: the box does the skill. **Fix:** round the first number only (as the generator hint does): "To the nearest 100, a is about ra.\nRound b the same way.\nThen add (or take away) the round numbers."
5. **.08 help box gives the answer in all but name:** "4 × 3 = 12, so you have 12 tens. Put a 0 at the end of 12 and type it." The generator hint does the same ("a × t/10 = X. Now put a 0 on the end"). **Fix:** "Think of t as tt tens.\nDo the small fact: tt × o. That many tens.\nPut a 0 on the end. Type it." (no product printed); hint: "Think of t as tens. Do the small fact first."
6. **.09 help box does step 1 and writes step 2's sum** for all four story kinds ("First find the pages he learns: 6 × 5 = 30. Then ... 40 − 30 = ? Type it."). **Fix:** name the steps, no arithmetic: "Step 1: find all the pages he learns (times).\nStep 2: take that from the whole sefer.\nType it." and the same pattern for markers (times, then take away), raisins (add, then share), chairs (times, then add).
7. **.05 and .06 help boxes teach a different method and walk to the last step.** `mult()` says "Split 6 into 5 and 1. 5 × 4 = 20 and 1 × 4 = 4. Add them: 20 + 4 = ?" (.05 teaches double / double-double / times 3 doubled; .06 teaches 10 minus one group / double three times / 5s plus 2s). A rule taught one way and helped another. **Fix:** per factor, no numbers worked out: ×3 "Double n. Then add one more n."; ×4 "Double n. Then double again."; ×6 "Find 3 × n. Then double it."; ×9 "Find 10 × n. Take away one n."; ×8 "Double n three times."; ×7 "Find 5 × n and 2 × n. Add them." (find the factor in either order for "n × f"); keep `mult()` for 1, 2 and 10.
8. **.04 help box for times 5** splits or counts by 5s almost to the end ("Count by 5s, 3 times: 5, 10, ?"); the lesson teaches "half of times 10". **Fix:** "Times 5 is half of times 10.\nFind n × 10. Then take half.\nType it."
9. **.01 help box** matches the lesson (break apart into 5 and the rest) but works it to "Add them: 40 + 16 = ?". Smaller: stop at "Split 8 into 5 and 3. Find 5 × 7 and 3 × 7. Add them."
No check question prints its answer on the page (the AnswerGuard catches literal answers); .07 and the typed .02 questions are fair as they are.

## Variety check (gate rules; id order, boy's order, and the in-between states)
| rule | id order .01-.09 | result |
|---|---|---|
| style (stylerepeat, stylemix) | levels, teachback, case, discover, build, story, mission, immersive, workshop | all 9 different |
| hook kind (hookrepeat, hookmix) | fact, mystery, whatswrong, riddle, puzzle, story, wouldyou, compare, predict | all 9 different |
| guess buttons (guessrepeat) | .04, .06, .08 only | never two in a row: id ✓, boy ✓ (.04 .05- .06 .01- .07- .02- .08 .03- .09-), batch 1 ✓, batch 2 (.02 no, .04 yes) ✓ |
| first Try it (firstrepeat) | findall, order, hop, match, barmodel, tiles, organizer, graph, storymap | all different, so every state passes |
| Try order (orderrepeat) | all different (first kinds differ) | ✓ |
| Who's right (whorepeat) | .04, .07, .09 (3 of 9) | batch 1: 1 of 3 ✓ (two Who's right in batch 1 would be "more than half": that is why .06 has none); batch 2: .04, .07 of 6, not next to each other ✓; final: no two adjacent in either order ✓ |
| mistake activities (mismix) | .01 edit, .08 edit, .03 sort (3 of 9) | ✓ (batch 2: 1 of 6) |
| judging per lesson (judge) | at most 1 everywhere | ✓ |
| hop (hoprepeat, capped) | .06, .03 | never adjacent: .06's neighbours .05 .07 .01, .03's neighbours .02 .04 .08 .09 have none ✓ |
| order strip (ordermix, capped) | .02 only | 1 of 9 ✓ (batch 2: 1 of 6) |
| tiles (capped) | .04, .06, .02, .08 (one each) | ✓ per lesson; see pattern note |
| chant (chantrepeat) | none: every lesson has a move that acts out its own skill | ✓ |
| sortmatch | .04 match, .06 match, .02 match, .07 sort, .03 sort: one each | ✓ |
| realmake | 2-4 per lesson (table above); area and coins are extra, never counted | ✓ |
| visual | every lesson has a learn act from R2_VISUAL (tenframe, blocks, hop, area, barmodel, storymap, scene3d) | ✓ |
| nowline | every say starts with Fill, Make, Match, Build, Tap, Cover, Put, Start, Write, Count, Trade, Find, Pay, Sort, Plan, Share; no question marks | ✓ |
| gimmick | no "code, secret, mission, detective, expert" anywhere; "case" twice in .03 (case file), "level" not used | ✓ |
| words (K-3) | no school words, no word parts | ✓ |
| today ≤10 words, hook t/q ≤12, learn sentences ≤10, say ≤12 | counted for every line above | ✓ (builder re-counts when typing) |

## Capped list (A5) in both orders
- Frog hop: 2 lessons (.06, .03), never next to each other in either order, only where the line is the skill (10 minus one group; adding round hundreds).
- Order strip: 1 lesson (.02). Pictures in order (sequence): none.
- Tiles: one screen in .04, .06, .02, .08. In the boy's order .02 → .08 are next to each other (division chain, then small-fact chain). Allowed; noted for the bored-boy test.
- Guess-button hooks: 3 of 9, never two in a row; 6 hooks have no buttons.
- "Card left, tap-tiles right": at most half of each lesson; every lesson has one big-model screen (ten frame / graph, area, hop / storymap, area, organizer, storymap, scene3d, organizer case file, area / ten frame).

## Pattern check against PATTERNS.md
- **storymap** (the habit): 3 of 9 (.06, .02, .09), first Try it only in .09.
- **barmodel**: 3 of 9 (.05, .07, .09), only for stories; facts use blocks, area, ten frame, 3D blocks, graph.
- **Move cards** all different and each acts out its skill (half of 10, two doubles, 9s fingers, turn around, dealing, forward/backward, flashing tens, round up/down, step 1/step 2). The .09 move avoids G2 .06's "take a step forward".
- **No 2-button "right / mistake" screen** that repeats the hook. The .03 sort is the case's final clue with five new slips.
- **Under-used kinds now used:** graph, organizer (web, compare), write, area, coins, edit, scene3d. Hooks without buttons: 6. First Try its spread over 9 different kinds.
- **Kinds per unit:** findall 3, match 3, cloze 3, blocks 3, area 3, organizer 3, write 3, tiles 4, sort 2, graph 2, coins 2, tenframe 2, hop 2, edit 2, scene3d 1, order 1.

## Read-aloud check (A3, a Grade 3 boy reading alone)
Words he might stumble on, and what happens to each: *times*, *divide*, *grouping*, *estimate*, *reasonable* (the new words, each taught on a learn card with a picture the first time); *shtenders*, *Haggados*, *masechta*, *pushka*, *siyum*, *Lag Ba'omer*, *rugelach*, *chumashim* (home and school words every Tashbar boy says; read aloud); *Toledano*, *Abergel*, *Friedman*, *Sasson* (names, read aloud); "exactly" (.07 Try 2 how: keep, it is read aloud; or say "just"). No word-part teaching, no "identify / determine".

## Retrieval
Every lesson pulls an earlier skill (table above): Grade 2 arrays and skip counting (.04), .04's rules (.05, .06), all three strategy lessons (.01), facts to check a share (.07), .07's divide (.02), Grade 2 trading 10 tens (.08), PV.L04.01 rounding (.03), Grade 2 two-step and .07 sharing (.09).

## Fresh plan reviewer
(To be filled by the plan reviewer: verdict and required fixes.)

## Builder decisions (2026-11-30)
- scene3d still waits for the HoS's first look (label hold), so .08 uses the storymap fallback written above, and the styles swap: .08 levels, .01 build. No lesson waits on 3D.
- Check-question fixes stay inside this unit: src/U_G3_MATH_OPS.html wraps GEN['MATH.OPS.L04.02'] and GEN['MATH.OPS.L04.03'] (only this unit's ids) and sets this unit's "How to do it" boxes (HOW maps; for .03 and .09 a box function on TL_DO for these ids only). The unit file loads after packs/MathMore.html and packs/HowToDo.html (src/Speed.js '@units'), so no pack and no TL_PACKS line changes.
