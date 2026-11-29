# G2-MATH.OPS: Grade 2 operations (MATH.OPS.L03.01-.06), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... colorful visuals ... boys learning and producing: building, explaining, solving. Every screen should look different."
**The one-line check for this unit:** a Grade 2 boy KNOWS his facts by strategy, BUILDS arrays, and ADDS and TAKES AWAY big numbers by tens and ones with real models (ten frame, blocks, number line), then solves stories.

**Boy's order** (packs/G2Math.html): .03 → .04 → .01 → .05 → .02 → .06. **Id order:** .01 … .06. Variety is checked both ways.
**Batches:** batch 1 = .03, .04, .01 (this pull request). Batch 2 = .05, .02, .06. **.06 (two-step stories) is WAITING-KIT** for `barmodel` (KIT-WISHLIST line 6); its Round 1 version keeps playing until then.

| | .03 Fact flash (1st) | .04 Arrays (2nd) | .01 Within 100 (3rd) | .05 Column add (4th) | .02 3-digit regroup (5th) | .06 Two-step (6th) |
|---|---|---|---|---|---|---|
| Style | `discover` | `build` | `story` | `mission` (batch 2) | `case` (batch 2) | `levels` (WAITING-KIT) |
| Hook | `puzzle` (Moshe's 7 + 8 trick) | `notice` (shul chairs in rows for a bris) | `story` (the shul library's 47 + 28 seforim) | | | |
| What an expert does | Uses make ten, doubles, and the add fact to take away, not fingers | Sees equal rows, adds the row again and again or skip counts; rows or columns give the same total | Splits the second number: tens first, then ones; makes ten to cross a ten; checks a take-away by adding back | | | |
| Learn | tenframe 8 + 5 (make ten) · order: 7 + 8 by a double (extra 7 + 1 = 8) · storymap: the fact family of 5, 8, 13 (extra 3) · chant | tiles 4 + 4 + 4 = 12 for 3 rows of 4 cookies (extras + 3, = 7) · hop 3 rows of 5 by 5s · **Who's right**: 3 rows of 4 vs 4 rows of 3 · move: clap the rows | blocks 47 · hop 2 tens from 47 · cloze 67 + 3 = 70, then 5 more · chant + hop back 2 tens from 75 | | | |
| Try it | sort: double or make ten (6 cards) · tenframe take away: 15 rolls, 7 taken · findall: facts that make 12 | storymap: 4 rows of 5 chairs → 5 + 5 + 5 + 5 and 20 (extras 4 + 5, 9) · match trays to their adding · hop 6 rows of 2 shoes · findall: every array of 12 chairs | order the steps for 56 + 27 · blocks: 83 − 25 = 58 seforim stay · sort (mis): right / forgot the new ten · hop: check 58 + 25 = 83 by 5s | | | |
| Making | tenframe, order, storymap, tenframe | tiles, hop, storymap, hop | blocks, hop, hop, order, blocks, hop | | | |
| Judging | 0 | 1 (Who's right) | 1 (the mistake sort) | | | |
| Retrieval | Gr 1 make ten | NUM.L03.02 skip counting | .03 make ten | | | |

## Variety (batch 1, both orders; .02/.05/.06 still Round 1)
- Styles discover / build / story; hooks puzzle / notice / story (the Round 1 .02 mystery, .05 puzzle, .06 story are not next to a same kind in id order).
- First Try it: sort / storymap / order. Try orders all different.
- Who's right only in .04; the mistake sort only in .01 (not two judging lessons that both use Who's right; never two Who's right in a row).

## Which check question each part teaches
- **.03** "a + b = ?" (a, b 2-9) or "(a+b) − b = ?": make ten (learn 1), doubles (learn 2, Try 1), think addition (learn 3, Try 2), facts to 12 (Try 3).
- **.04** "r rows of c cookies, how many?" (r, c 2-5, picture) or "c + c + … = ?": learn 1 (adding rows), learn 2 (skip count), Who's right (rows or columns), Try 1-4.
- **.01** "a + b" (2-digit, sum ≤ 99, may make a new ten) or "a − b" (may need a ten broken): learn 1-4, Try 1 (steps), Try 2 (83 − 25 needs a ten broken), Try 3 (the new ten), Try 4 (check by adding back).
No check question is unfair.

## Visual support
Ten frames, blocks, number lines and drawn rows of chairs and cookies; he builds each one before a question depends on it.

## Fresh reviewer round 1 (batch 1) and fixes
Scores .03: 4,3,4,3,3,4,3,3,4,4,3, fun 3 · .04: 2,3,3,2,3,4,4,4,4,3,2, fun 3 · .01: 4,3,3,3,4,4,3,3,4,3,4, fun 3. Every answer key correct.
**Fixes:**
- **Round 1 left its own .03/.04 blocks later in the file** (they overrode the new ones); removed.
- **.03:** the Show me help box taught counting on fingers (`packs/HowToDo.html`): now make ten, doubles, think addition (TL_PACKS updated; HowToDo is `github-only`, as in the G2-MATH.GEO branch). Learn 2 uses a fresh double (6 + 7). The fact family has a picture (13 apples) and its how no longer prints the answer. Try it: match each fact to its first step (make ten / double / think addition) → take away 7 from 15 rolls, thinking 7 + ? = 15 → take-aways that leave 8 (think addition practised; no more "12" ending like .04).
- **.04 (now `levels`):** drawn arrays (`grid:RxC`, the same kit picture code as the G2-MATH.GEO branch; `src/OneBiteKit.html` is identical to that branch, so the two merge cleanly) on learn 1, learn 2, and every Try it screen: match tray pictures to their adding, read the sticker-chart array (5 / 4 / 20), shoes in 5 rows of 2. Totals vary (15, 12, 10, 12, 8, 20, 10). The Who's right has a reason on both sides (2 rows of 6 vs 6 rows of 2). The hook's third card is now "There are 3 rows". There is still no kit activity where he *builds* an array himself (see KIT-WISHLIST line 16, partition), so the style is `levels`, not `build`.
- **.01:** the hook pays off with an estimate only; learn uses a fresh sum (36 + 47) and finishes the take-away ones step on the line (63 − 5, crossing 60). Try it: blocks 46 + 38 → order the take-away steps for 92 − 37 (extra: 62 − 7 = 65) → the new-ten sort → tiles: the add-back check 55 + 37 = 92. Frog lines down to 2.
- **Check picture:** the .04 check question's cookie rows ran together (the Hebrew focus-line add-on); `packs/KodeshMore.html` fix ported from the G2-MATH.GEO branch, identical file and TL_PACKS line.

## Fresh reviewer round 2 (batch 1) and fixes
Scores .03: 4,3,3,3,3,4,3,5,3,2,2, fun 3 · .04: 4,4,3,3,4,4,4,5,4,3,4, fun 3 · .01: 4,4,3,3,4,3,3,3,3,4,3, fun 3. Every answer key correct.
Fixes: **.03 and .04 both opened Try it with match** (the gate's first-Try-it rule): Try it openers are now order (.03) / storymap (.04) / blocks (.01). **.03:** new numbers on every learn card (8 + 5, 5 + 6, the fact family of 6, 9, 15 with apples and pears drawn as the two parts); Try it now practises think addition and counting up through ten: order Shmuel's steps for 15 − 9 → ten frame 14 − 6 as 6 + ? = 14 → take-aways that leave 7 ("there are 5"). **.01:** the story keeps its numbers (47 + 28 built, hopped and made ten; then 75 − 26 with the ones step on the line); the help text in the lesson and in the check questions now teaches the same method (split the second number, tens then ones, make ten); the add-back check that printed its answer is gone. **.04:** levels rise (add rows → skip count → turn the array), Try it: sticker chart → trays → shoes.

## Fresh reviewer round 3 (batch 1) and fixes
Scores .03: 4,4,3,3,3,4,4,4,4,3,3, fun 3 · .04: 4,3,3,3,4,4,3,5,4,3,4, fun 3 · .01: 4,4,4,3,4,3,3,3,3,4,3, fun 3. Every answer key correct; every check branch fair and taught.
Fixes: "borrow" (lesson .02's word for regrouping) is now "take out" in .01; the .01 hook's payoff reads right on the Done screen; the .01 Show me help box now teaches the lesson's method (split the second number, tens then ones) and says "1 one"; the .03 doubles example is 4 + 5 (no longer also a make-ten); the .03 order screen no longer prints its answer (he picks "count what you added: 1 and 5" over "9 and 6"); the .04 Try it ends on its hardest screen, level 3 (2 rows of 6 turned from 6 rows of 2, skip count by 6s). Test fixes: the .03 hook sentence was 13 words (now 12); storymap cards are at least 48 px wide (same kit line as G2-MATH.GEO and G2-MATH.NUM).
Open (judgment, not fixed): hop appears in .04 and .01 back to back; order strips 3 times across the batch; .03 has no mistake screen; the Show me help boxes work most problems down to the last step.

## Redo by master prompt version 4 (before the HoS saw it; the same "gimmicks" problems as the other units)
- **Capped list:** one frog hop in the batch (.01 learn 2), one order strip (.01 Try 2), tiles once (.04 learn 1); no kind twice in any lesson.
- **Moves, not chants:** .03 hold up 4 fingers on each hand (a double); .04 clap once per row; .01 big claps for tens, small claps for ones.
- **Hooks:** .03 puzzle (buttons) → .04 notice with no buttons ("How would you count them fast?") → .01 story (buttons).
- **Real making with the new kit kinds:** .03 ten frame, storymap and **barmodel** (14 rolls, 9 given away: build the bar, think 9 + ? = 14); .04 storymap (sticker chart) and blocks (3 rows of 10 seforim); .01 blocks and **barmodel** (46 + 38 seforim).
**As built:** .03 tenframe → move → storymap · barmodel → match tricks → findall leaves 7. .04 tiles (+ level 1) → move → Who's right turn it · storymap → blocks → match trays. .01 blocks → hop tens → cloze make ten (+ move) → blocks picture take-away · barmodel → order 92 − 37 → sort the new ten.
**v4 review round 1 and fixes:** scores .03 4,4,3,4,2,3,4,2,3,3,4, fun 3 · .04 3,3,3,3,4,3,4,4,3,3,3, fun 3 · .01 4,3,3,3,4,3,3,4,4,3,3, fun 3; every key correct. Fixes for the 2s: the .03 match had an arguable pair (7 + 8 really can be made into 10 + 5): replaced by a think-addition mistake sort (15 − 6 = 8, 13 − 5 = 9, 14 − 7 = 6 against the right ones), which also gives .03 its mistake work; the findall is gone (one judging screen). Others: .03's hook has no buttons (no two guess hooks in a row in id order); Try it now opens sort (.03) / storymap (.04) / barmodel (.01); .01's bar model is a take-away that crosses a ten (75 − 26 = 49) and its move acts out make ten; .04 drops "Level" (theme word 3 times), its off-skill blocks screen is now a 2 × 5 tray on the ten frame, and names no longer repeat lesson to lesson (Shimon, Savta). Only .03 keeps a mistake-flagged activity (the unit's mismix rule).

## Batch 2 (.05, .02, .06), planned and built by master prompt version 4
Unit rules checked with batch 1 in both orders (boy .03 .04 .01 .05 .02 .06; id .01 … .06): styles story / case / discover / levels / mission / workshop; hooks story (buttons) / mystery (no buttons) / puzzle (no buttons) / notice (no buttons) / challenge (no buttons) / guess (buttons): never two button hooks in a row; first Try it barmodel / tiles / sort / storymap / sort / storymap, never the same twice in a row either way; no hop and no order strip in batch 2 (the unit's one hop and one order strip are in .01); mistake activities in .03 and .05 only (2 of 6); Who's right in .04 and .06 (never in a row); moves, no chants.
- **.05 Column adding**, `mission` (four classes' tzedakah). THINK (no buttons): the tzedakah table, how would you add all four? LEARN: build 23 + 18 on one mat (blocks) → move: point down the ones column, then the tens → the carried ten on a place table (fill in). TRY IT: the gabbai's towers, right or "forgot the carried ten" (sort, mistake) → the tower steps for 23 + 18 + 35 (tiles) → 35 + 28 dollars as a bar model (barmodel).
- **.02 Three-digit regrouping**, `case` (the gabbai's count of 524 − 163). THINK (no buttons): is 461 right? LEARN: trade 10 ones for a ten (blocks picture + fill in) → move: ten small claps become one stomp → 368 + 254 place by place (storymap). TRY IT: the steps for 450 − 178 (tiles) → 524 − 163 as a bar model, which answers the case (barmodel) → which problems need a trade (findall).
- **.06 Two-step stories**, `workshop` (was WAITING-KIT; barmodel is now DONE). THINK: Avi's stickers, how many steps? LEARN: build step 1 as a bar model (barmodel) → move: one finger, two fingers, thumbs up → Who's right: stop at step 1 (33) or use it (53). TRY IT: step 1 / step 2 / answer for the seforim shelf (storymap) → Yossi and Dovi's pages, "6 more than" (blocks) → one step or two (sort).
- Real making: .05 blocks, barmodel · .02 storymap, barmodel · .06 barmodel, storymap, blocks.
**Batch 2 review round 1 and fixes:** scores .05 2,3,3,3,3,3,2,1,4,2,3, fun 3 · .02 3,2,2,3,3,3,1,3,4,2,2, fun 2 · .06 4,4,4,3,3,4,4,3,3,3,3, fun 3; every key right. Fixes: **.05** now teaches the method its check-question help box already teaches (add all the tens, all the ones, put them together), so 2 or 3 carried tens are natural; it adds four numbers (27 + 18 + 36 + 12 = 70 + 23 = 93); the bar model's numbers match the hook table; no sort and no tiles (the gabbai's "forgot" sort no longer repeats .01's). **.02** moves to Bubby's bakery (no shul back to back with .01); take-away with a trade is taught on the ten frame (53 − 8: trade a ten, 13 − 8); a hundreds/tens/ones table; one word, "trade" (the check-question hints no longer say carry or borrow); no tiles; Try it opens with a match of the bakery sums. **.06** is all Avi's stickers; the one-step/two-step rule ("how many times does his number change?") fits every card; Moshe's card no longer says "that is step 1"; the storymap cards no longer print the answer. Batch 2 has no hop, no order strip, no tiles.
