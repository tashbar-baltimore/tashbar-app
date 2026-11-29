# G3-MATH.ALG: Grade 3 number patterns (MATH.ALG.L04.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving."
**One line:** a Grade 3 boy finds what changes each time in a real list (Eli's pushka), sees the 5s stripe on a number chart, sorts the odd/even rules by trying small numbers, builds the pattern as a graph, fills a missing week, catches a wrong answer in the 9s with the digit rule, and EXPLAINS to a friend why odd + odd is even.

## Read this first
- **One lesson, one row.** The gate's set is just this lesson, so the cross-unit rules are trivially met; the cross-unit look is checked against PATTERNS.md instead.
- **Where it lives:** `src/OneBiteDataMath.html`, `B['MATH.ALG.L04.01']` (old shape: watch, do, your). Round 2 replaces it with hook, learn, play, done and `style`, keeping `band`, `pic`, `bridge`, `board`. Not on `tests/quality-baseline.json`.
- **Check questions:** `GEN['MATH.ALG.L04.01']` in `packs/MathMore.html`, 4 branches (dumped 8 times with `buildMission`): (k0) "What comes next? 10, 17, 24, 31, ?" (typed); (k1) "What number is missing? 12, 18, ?, 30, 36" (typed); (k2) "An odd number plus an odd number is always…" (even / odd / zero; also even+even, odd+even, any number × 2, odd × odd); (k3) "In the 5 times table, the answers always end in…" (also the 10s end in 0, the 2s are even, the 9s' digits add to 9). All answers are right. **Fix:** k0's help line says the step and the sum to do ("17 − 10 = 7. Add that to 31."), which nearly solves it; new line: "Find how much it goes up each time. Then add that to the last number." (packs/MathMore.html + its TL_PACKS sha256 and bytes in src/ContentPacks.js).
- **Kit:** findall, sort, graph (DONE), cloze, edit (DONE), write (DONE). Every activity passes the kit's `err()`; the write screen was probed (below).

## The plan
| | MATH.ALG.L04.01 Number Patterns |
|---|---|
| Skill | 3.OA.9: find the rule of an add-the-same pattern, continue it and fill a gap; see patterns in the times tables (5s end in 0 or 5, 10s in 0, 2s even, 9s digits add to 9); know and explain the odd/even rules |
| What a person with this skill DOES | Looks at what changes between each pair, checks the change on every pair, uses it forward and in a gap; tries small numbers to test an always-rule; explains why with pairs |
| Method | Teach-back: concrete first (coins in pairs, a number chart he taps), then the rule named; we do with help showing, you do with help hidden; it ends with him explaining the rule to Moshe in writing |
| Style | `teachback` (under-used, PATTERNS.md) |
| Setting (A7) | Erev Shabbos at home: Eli drops coins in the pushka and writes the total; Shimon saves too; Moshe writes the 9s table |
| Hook | `notice`, no buttons: Eli's pushka list (week 1: 5 ... week 4: 20) |
| Learn | findall on a 1-20 number chart (the 5s make a stripe) · sort the odd/even rules (with the coin-pairs picture) · move (fingers pair up: odd + odd) |
| Try it | graph (build the pushka bar graph: equal steps) · cloze (Shimon's missing week) · edit (catch the wrong answer in the 9s table) · write (teach Moshe why 7 + 9 is even) |
| Real making | graph, write (gate R2_REAL), plus edit |
| New kit kinds | graph, edit, write |
| Retrieval | MATH.NUM.L03.02 skip counting by 5s (learn 1) and Grade 2 odd/even (learn 2) |
| Judging | edit (find the one wrong number in the 9s) is the one checking screen; no "Who's right?" |
| Move (A8) | fingers pair up: odd + odd, the two left-over fingers meet (acts out the rule) |
| New words (A3, Grade 3: at most 2) | *rule*, *pattern* (in the hook pay and learn); odd and even are Grade 2 words |
| Visuals | the number chart with its 5s stripe, the coin-pairs picture, the bar graph he builds, the 9s list |

## Every text, in full
### MATH.ALG.L04.01 Number Patterns (`teachback`)
- **today:** Find the rule in a number pattern
- **Hook** (`notice`, pic 🪙, no buttons): m scene {type:'scene',e:'🪙📋',t:'Eli’s pushka list: week 1: 5. Week 2: 10. Week 3: 15. Week 4: 20.'} · t: "Every Erev Shabbos, Eli drops coins in the pushka. He writes the total." · q: "What do you notice about his numbers?" · pay: "They grow by *5* each week. That *rule* tells what comes next!"
- **Learn 1** t: "Count by *5s*: they end in *0* or *5*. The 10s end in 0." act `findall` {q:'Eli’s number chart.',grid:['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],find:['5','10','15','20'],findSay:'number you say counting by 5s'} · say: "Tap every number you say when you count by 5s." · how: "Start at 5. Add 5 each time.,Look down the row: what do they end in?"
- **Learn 2** t: "*Even*: every coin has a partner. *Odd*: one is left over." act `sort` {bins:['Always even','Always odd'],cards:[['odd + odd',0],['even + even',0],['odd + even',1],['any number × 2',0],['odd × odd',1]]} · say: "Sort each rule. Try it with small numbers first." · how: "Try 3 + 5. Do all the coins find a partner?,Try each rule with two small numbers."
- **Learn 3** t: "Odd + odd: the two left-over coins *pair up*." m move: "Hold up 3 fingers and 5 fingers. Touch them in pairs. The last two meet too!"
- **Try 1** `graph` {kind:'bar',title:'Eli’s pushka',cats:['Week 1','Week 2','Week 3','Week 4'],data:[5,10,15,20],scale:5,source:'table'} · say: "Build the graph of Eli’s pushka." · how: "Read the table. Make each bar as tall as its number.,Look at the steps: they go up the same each week."
- **Try 2** `cloze` {t:'Shimon saves too: 8, 14, ___, 26, 32.',o:['20','18','24'],a:'20'} · say: "Fill in Shimon’s missing week." · how: "Find the rule: 14 − 8.,Then check it on the next two numbers."
- **Try 3** `edit` {q:'Moshe wrote the 9s table. One answer is wrong.',t:'9, 18, 27, 37, 45, 54',fix:[{at:'37',to:'36',o:['38','35'],why:'9s digits add to 9: 3 + 6 = 9.'}]} · say: "Find the wrong number. Tap it and fix it." · how: "Add the digits of each answer.,In the 9s up to 9 × 9, they make 9."
- **Try 4** `write` {q:'Moshe says: 7 + 9 is odd, because 7 and 9 are odd.',keys:[{w:['even'],tip:'Is 7 + 9 odd or even? Count it out.'},{w:['odd','pair','pairs','partner','partners','left','leftover','16'],tip:'Say why: what happens to the left-over coins?'}],min:4,max:16,caps:true,sentence:false,model:'Odd plus odd is always even, so 7 + 9 = 16 is even.'} · say: "Write the rule for Moshe, and say why." · how: "Add 7 + 9 first.,Odd plus odd: the two left-over coins pair up."
- **done:** "Find what changes each time. That *rule* tells what comes next."


## Which check question each part teaches
- k0 what comes next: hook (grows by 5), Try 1 graph (equal steps), Try 2 (find the rule, check it).
- k1 missing number: Try 2.
- k2 odd/even rules (all five): learn 2 sort (all five rules, tried with small numbers), learn 3 move, Try 4 write.
- k3 times-table patterns: learn 1 (5s end in 0 or 5; the 10s end in 0), learn 2 (any number × 2 is even), Try 3 (9s digits add to 9).

## Write screen probed (answer → the kit's verdict)
Pass: "7 + 9 = 16 and 16 is even.", "It is even because the left over coins make a pair.", "Odd and odd make even.", "7 plus 9 is 16 which is even.", the model. Refused: "7 + 9 is odd." (tip: is it odd or even?), "No, it is even, not odd." and "Even plus even is even." (tip: say why).

## Checks
- Read-aloud: pushka, Erev Shabbos (home words); rule, pattern (taught); odd, even (Grade 2). Card sentences 10 words or fewer.
- Capped list: no hop (the number line is not the skill here: the chart and the graph show the pattern), no order strip, no tiles, sort once, no storymap or barmodel. Gimmick words: none (the old teach card's "secret number codes" is not used).
- Visual support: order and sizes (the pattern) HIGH: he builds the graph; the chart stripe.

## Plan review
(waiting)
