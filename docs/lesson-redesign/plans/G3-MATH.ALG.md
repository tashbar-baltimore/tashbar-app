# G3-MATH.ALG: Grade 3 number patterns (MATH.ALG.L04.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving."
**One line:** a Grade 3 boy finds what changes each time in a real list (Eli's pushka), sees the 5s stripe on a number chart, sorts the odd/even rules by trying small numbers, builds the pattern as a graph, fills a missing week, catches a wrong answer in the 9s with the digit rule, and EXPLAINS to a friend why odd + odd is even.

## Read this first
- **One lesson, one row.** The gate's set is just this lesson, so the cross-unit rules are trivially met; the cross-unit look is checked against PATTERNS.md instead.
- **Where it lives (master prompt 4.2, one file per unit):** `src/U_G3_MATH_ALG.html`. `L('MATH.ALG.L04.01', ...)` replaces the old-shape lesson in `src/OneBiteDataMath.html` (left untouched), keeping `band`, `pic`, `bridge`, `board`. The check-question steps live there too: the generator makes new numbers each time, so instead of `HOW` (exact text) the file gives the skill its own steps and a step maker, kept even though packs/HowToDo.html loads later. No pack or TL_PACKS line changes. It was on `tests/quality-baseline.json`; it now passes every rule and comes off.
- **Check questions:** `GEN['MATH.ALG.L04.01']` in `packs/MathMore.html`, 4 branches (dumped 8 times with `buildMission`): (k0) "What comes next? 10, 17, 24, 31, ?" (typed); (k1) "What number is missing? 12, 18, ?, 30, 36" (typed); (k2) "An odd number plus an odd number is always…" (even / odd / zero; also even+even, odd+even, any number × 2, odd × odd); (k3) "In the 5 times table, the answers always end in…" (also the 10s end in 0, the 2s are even, the 9s' digits add to 9). All answers are right. **Fix:** the help the boy sees (packs/HowToDo.html's step maker) told him the sum to type ("Add 4 to the last number: 17 + 4 = ? Type it.") and gave worked answers; the unit file now gives steps that show the way on other numbers, with lines for the missing-number branch, all five odd/even rules and the 9s.
- **Kit:** findall, sort, graph (DONE), cloze, edit (DONE), write (DONE). Every activity passes the kit's `err()`; the write screen was probed (below).

## The plan
| | MATH.ALG.L04.01 Number Patterns |
|---|---|
| Skill | 3.OA.9: find the rule of an add-the-same pattern, continue it and fill a gap; see patterns in the times tables (5s end in 0 or 5, 10s in 0, 2s even, 9s digits add to 9); know and explain the odd/even rules |
| What a person with this skill DOES | Looks at what changes between each pair, checks the change on every pair, uses it forward and in a gap; tries small numbers to test an always-rule; explains why with pairs |
| Method | Teach-back: concrete first (coins in pairs, a number chart he taps), then the rule named; we do with help showing, you do with help hidden; it ends with him explaining the rule to Moshe in writing |
| Style | `discover` (he finds the stripe and the jump, then the rule is named) |
| Setting (A7) | Erev Shabbos at home: Eli drops coins in the pushka and writes the total; Yosef and Shimon keep pushka lists too; Rafael writes the 9s table; Moshe gets 7 + 9 wrong |
| Hook | `notice`, no buttons: Eli's pushka list (week 1: 5 ... week 4: 20) |
| Learn | findall on a 1-20 number chart (the 5s make a stripe) · sort the odd/even rules (with the coin-pairs picture) · the 9s digit picture · move (two friends, each a left-over coin, link arms: a pair) |
| Try it | graph (Yosef's weeks 1-2 shown; he builds weeks 3 and 4 by the rule) · cloze (Shimon's missing week) · edit (catch the wrong answer in the 9s table) · write (teach Moshe why 7 + 9 is even) |
| Real making | graph, write (gate R2_REAL), plus edit |
| New kit kinds | graph, edit, write |
| Retrieval | MATH.NUM.L03.02 skip counting by 5s (learn 1) and Grade 2 odd/even (learn 2) |
| Judging | edit (find the one wrong number in the 9s) is the one checking screen; no "Who's right?" |
| Move (A8) | two friends, each one left-over coin, link arms: a pair (acts out odd + odd) |
| New words (A3, Grade 3: at most 2) | *rule*, *pattern* (in the hook pay and learn); odd and even are Grade 2 words |
| Visuals | the number chart with its 5s stripe, the coin-pairs picture, the bar graph he builds, the 9s list |

## Every text, in full (the built data)
### MATH.ALG.L04.01 Number Patterns (`discover`)
- **today:** Find the rule in a number pattern
- **Hook** (`notice`, pic 🪙, no buttons): m scene {type:'scene',e:'🪙📋',t:'Eli’s pushka list: Week 1: 5 coins. Week 2: 10 coins. Week 3: 15 coins.'} · t: "Every Erev Shabbos, Eli drops coins in the pushka." · q: "What do you notice about his numbers?" · pay: "They *jump* by 5 each week. That *rule* makes a *pattern*."
- **Learn 1** t: "Count by *5s*. Look: they end in *0* or *5*. Count by 10s: they end in 0." act `findall` {q:'A number chart, 1 to 20.',grid:['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],find:['5','10','15','20'],findSay:'number you say counting by 5s'} · say: "Tap every number you say when you count by 5s." · how: "Start at 5. Add 5 each time.,What do all your numbers end in?"
- **Learn 2** t: "*Odd*: one coin is left over. Odd + odd? The two left-over coins *pair up*!" m move: "Hold out one hand: a left-over coin. Hold out the other: one more. Clap them together: a pair!"
- **Learn 3** t: "*Even*: every coin has a partner. 7 coins? One is left over." act `sort` {bins:['Always even','Always odd'],cards:[['odd + odd',0],['even + even',0],['odd + even',1],['any number × 2',0],['odd × odd',1]]} · say: "Sort each rule into its bin." · how: "Try each rule with two small numbers.,Pair up the coins in the answer. Is one left over?"
- **Learn 4** t: "In the *9s*, add the digits: you get *9*. It works up to 9 × 9." m scene: "18: 1 + 8 = 9. 27: 2 + 7 = 9. 36: 3 + 6 = 9."
- **Try 1** `graph` {kind:'bar',title:'Yosef’s pushka, week by week',q:'Yosef’s list: Week 1: 2 coins. Week 2: 6 coins. He adds the same amount each week.',cats:['1','2','3','4'],data:[2,6,10,14],scale:2,max:16,source:'none',show:[0,1]} · say: "Build weeks 3 and 4 by Yosef’s rule." · how: "Find the jump from week 1 to week 2.,Add the jump for each new week."
- **Try 2** `cloze` {t:'Shimon’s pushka list: 8, 14, ___, 26, 32.',o:['20','18','24'],a:'20'} · say: "Fill in Shimon’s missing week." · how: "Find the jump: 14 − 8.,Check it on 26 and 32 too."
- **Try 3** `edit` {q:'Rafael wrote the 9s table. One answer is wrong.',t:'9, 18, 27, 37, 45, 54',fix:[{at:'37',to:'36',o:['38','35'],why:'9s digits add to 9: 3 + 6 = 9.'}]} · say: "Find the wrong number. Tap it and fix it." · how: "Add the digits of each answer.,In the 9s up to 9 × 9, they make 9."
- **Try 4** `write` {q:'Moshe: “7 and 9 are odd, so 7 + 9 is odd.”',start:'7 + 9 is even because',keys:[{w:['pair','pairs','partner','partners','buddy','buddies','left over','leftover','leftovers','extra','extras','match','make even','makes even','even number','16','8 + 8'],tip:'Say why: what happens to the two left-over coins?'}],traps:[{w:['15','14','17','18','13'],tip:'Look again: add 7 + 9.'},{w:['odd plus odd is odd','odd + odd is odd','it is odd','16 is odd','answer is odd','sum is odd','total is odd','odd plus even'],tip:'Odd plus odd: do the left-over coins pair up?'}],min:1,max:18,caps:true,sentence:false,model:'7 + 9 is even because the two left-over coins make a pair.'} · say: "Write why 7 + 9 is even." · how: "Add 7 + 9 first.,Think of the coins. What happens to each left-over one?"
- **done:** "Find the *jump* and check it. Odd + odd is even. 5s end in 0 or 5."

## Which check question each part teaches
- k0 what comes next: Try 1 graph (he builds Yosef's weeks 3 and 4 by the rule).
- k1 missing number: Try 2.
- k2 odd/even rules (all five): learn 2 sort (all five rules, tried with small numbers), learn 3 move, Try 4 write.
- k3 times-table patterns: learn 1 (5s end in 0 or 5; count by 10s: they end in 0), learn 2 (any number × 2 is even), learn 3 (9s: add the digits, 9), Try 3 (catch the wrong 9s answer).

## Write screen probed (answer → the kit's verdict; superseded by the lesson-review probes above)
Pass: "7 is odd and 9 is odd but 16 is even.", "7 + 9 is even because the extras match.", "Odd and odd make even.", "It is even because the left over coins make a pair.", the model. Refused: "Moshe is right, 7 + 9 is odd and even.", "7 + 9 = 15, so it is odd.", "Odd plus odd is odd, even plus even is even." (tip: add 7 + 9; is Moshe right?), "7 + 9 is odd." (tip: odd or even?).

## Checks
- Read-aloud: pushka, Erev Shabbos (home words); rule, pattern (taught); odd, even (Grade 2). Card sentences 10 words or fewer.
- Capped list: no hop (the number line is not the skill here: the chart and the graph show the pattern), no order strip, no tiles, sort once, no storymap or barmodel. Gimmick words: none (the old teach card's "secret number codes" is not used).
- Visual support: order and sizes (the pattern) HIGH: he builds the graph; the chart stripe.

## Lesson review
**Round 1 (fresh reviewer): one must-fix**, the trap "is right" (and "odd plus odd is odd") refused right answers such as "Even is the right answer, because the two extra ones make a pair." Fixed: only "15" is trapped; probed again. Also fixed: new numbers for the graph (Yosef, jump 4; the hook stops at week 3, so no answer is shown ahead), the reason (move) comes before the sort, the sort help covers × 2 and odd × odd, HowToDo has lines for all five odd/even rules, the 9s card says it works up to 9 × 10, the coin picture cannot wrap on a phone, the graph labels are short, Shimon's list is in the READ panel, style discover.

**Round 2 (a new fresh reviewer): 3 must-fix**, all fixed: the write screen passed Moshe's wrong claim (now the claim is set by a starter, "7 + 9 is even because", and he writes the reason; "odd plus odd is odd", wrong sums and reasonless lines are refused; probed); two weeks gave two fair rules (the question now says he adds the same amount each week); help lines that gave the sort answers away (gone). Also: "jump" taught in the hook pay, a move a boy can do alone, the 6-coin picture on the Even card, Shimon's list shown once, a recap of all three ideas on Done, coins named in the lists, HowToDo grammar.

**Round 3 (a new fresh reviewer, the last; A9): 1 must-fix**, fixed and probed: the reason key "odd" let "it is odd" / "16 is odd" pass, and "over" / "together" let nonsense pass. Now the reason must name pairs, partners, left-over or extra coins, matching, 16, 8 + 8, or an even number; "it is odd", "16 is odd", "the answer is odd", wrong sums and "odd plus odd is odd" are refused; "16 is not odd", "odd and odd make even", "16 has no coin left over" pass. Also: the instruction no longer asks for the answer the starter gives ("Write why 7 + 9 is even."), Moshe's words are in quotes, the 7-coins picture shows a left-over coin, one instruction per screen on the sort, the hook question fits, 9 × 9 in every place, wrong sums 13 and 18 trapped. The lesson was on tests/quality-baseline.json (old shape); it now passes every rule and is taken off (85 → 84, frozen 84). Round 3 scores: goal 4, method 4, progression 4, thinking 4, mistakes 4, age and words 3, taught then asked 4, correct 1 → fixed (the reviewer: 4 once fixed), warm 4, variety 4, visuals 3, fun 3.

## Plan review
**Fresh reviewer (2026-11-29 21:20): not ready.** Required, all fixed: "what comes next" never practised (the graph now has him build weeks 4 and 5 from weeks 1-3, not copy a table); the 9s digit rule judged but never taught (new learn card with 18, 27, 36); the write screen passed wrong sentences (traps for 15, "is right", "odd plus odd is odd"; probed); the move card misdescribed the pairing and was the stock finger look (now two friends link arms); the done line repeated the pay (reworded); the check help for the missing-number branch gave the wrong method (HowToDo: a missing branch and a 9s line). Also: "Look down the right side", "Count by 10s", the cloze names Shimon's pushka list, the write question is 10 words, a second name (Rafael). What is checked in the write screen: the answer must say even and give a reason word (odd, pair, partner, left, extra, match, two, 16); "because 16 is even" counts as a reason.

## Master prompt 4.3 changes (2026-11-30, session_01BjtXCTnczHguxY6C2dGRdj, taking over the stale pull request #786)
The pull request had passed its tests but clashed with main, and its builder had gone quiet. After merging main, the new 4.3 checks failed it on two points. Fixed:
- **writemake** (in math, `write` no longer counts as real making): a new Try it 3, `numberline`. He puts Shimon's weeks (14, 20, 26) on a line from 0 to 32 and sees two equal jumps. It comes right after the missing-week question, so it never prints that answer early. Reading panel: "Shimon fills his pushka each week. Week 1: 14 coins. Week 2: 20. Week 3: 26." Real making now: graph, numberline (and write).
- **short** (Grade 3: 8 words a sentence): the hook is now "Each Erev Shabbos, Eli fills his pushka."; the 9s card is "In the 9s, add the digits. You get 9."; Moshe's claim is "7 and 9 are odd. So 7 + 9 is odd."
Played again as a made-up boy at 1366x768 and 390x844: mastered, 0 page errors.
