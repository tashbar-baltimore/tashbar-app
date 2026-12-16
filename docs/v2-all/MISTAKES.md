# Mistakes reviewers keep finding (read before you build; add to it after every review)

HoS 2026-12-16: "I don't want it being done with repetitive mistakes that I have to keep on fixing that we're only going to see later."
Every builder reads this page before building and checks its own work against every line before asking for review.
Every reviewer adds a line here when it finds a kind of mistake that is not on the list yet (one line: the mistake, a real example, the check).

## Teaching (the costliest: a boy learns something false)
1. **A rule that is not true.** "Long i at the end is always igh" (my, dry); "Most action words take -ance"; "short vowel, then /s/: ss" (bus, yes, this); "short vowel, then /ch/: tch" (much, such, rich, which); "g before e says /j/" (get). Check: before writing any rule, list 5 common words that break it. If you find one, say "often", name the exception, or drop the rule.
2. **A word called a "heart word" (learn by heart) that follows the rule.** Check: say the word by the rule; if it works, it is not a heart word.
3. **A sort or tap where a word fits two bins, or a decoy that is also right** (carpet in two bins; "carefully" has ful in the middle; mole and roll rhyme). Check every word against every bin and every decoy against the question.
3b. **A word said two ways with no sentence** (rhyme 'round': wound, read as the injury, does not rhyme; sort cards lead, dove, prints, route). Check: read every card cold, with no sentence; if a boy could say it another way, give it a 2-word cue or keep it to sentence items.
3b. **A made-up choice that equals the right one for some draw** (times3: for 9 × 9 the decoy "10 × c − 9" is "10 × 9 − 9", the right way). div2 prove(): when k = q, '3 × 3 = 9' is two cards. Check: for every value a maker can draw, no two options or cards are the same and no decoy is also true; put that check in the maker.
3c. **The answer always on the same side** (times5 same(): when they differ the left is always more). Check: the right choice moves at random.
3d. **A question whose answer is always the same** (MATH-G3/G4d: meas3a gaps() always No, div5a toobig() always No, div5b first() always 'In the tens'). He learns the answer, not the skill. Check: a maker with a Yes/No or a place answer draws each answer about half the time.
3e. **The right number is always the middle of three** (MATH-G6-FIX: div6a fit() offers q − 1, q, q + 1; mul6 est() and row2(), pv6a worth() and zeros() offer the answer ÷ 10, the answer and the answer × 10; ord6 first() is always '× first'). He picks the middle without working it out. Check: dump the maker and count how often the right one is the smallest, the middle and the biggest; give it decoys that are sometimes both bigger or both smaller.
3f. **The same question twice in a row** (L1-MATH-A tens1: the mixed review ended with I.trays() and the check began with I.trays(), so 1 time in 8 he got '7 trays' twice, and the test robot stopped: 'no new question'). Check: the check's first item is not the kind the mixed review ends with.
3g. **A color that names the answer** (L1-MATH-A tens2: 'How many tens are in 72?' showed the 7 red, and teach had just said red = tens, so he tapped the red digit). Check: the colors that teach a place stay in teach and together; practice and the check show plain digits.
4. **A blank that two words fit.** Check: try every other choice in the blank; the spoken sentence names the word first, like a spelling test.
5. **A story whose numbers or why do not match** (a "why" that shows different numbers; orders that do not chain). Check: work every story problem by hand from the words alone.
5b. **A list grows but the line that sums it up does not** (add1: a 5th van of 95 was added, and big2 still says 90 is "the most"). Check: after adding or changing an item, search the lesson for every later screen that names the totals, the most, the last or "all" and work it again.
6. **A skill used before it is taught** (a hook that asks for the build the lesson teaches; "not at 0" asked before shown). Check: every question uses only what came before it.
7. **Today's skill missing from the mixed review.** Check: the mixed review has at least one item of today's skill.
7b. **A task he can do by spotting one word** (word1: every story bolds 'in all' / 'left'; every add card says 'more', every take-away card 'away'). Check: hide the bold and cover the clue word; if the answer is still forced by one word, add items where that word misleads ("How many more does he need?" is a take-away).
7c. **A word sort he can do by looks** (g4/g5 word study: printed words sorted into piles named after their own letters, 'ends in ar', 'starts with dis'). Check: cover the pile names; if the letters on the card alone answer it, blank that part (moun__) and say the word, or sort by sound, meaning or parts (g4-words ws22, ws27, ws28 do it right).

7c. **The right choice is always the longest** (fact12: hookb, every "split" item and the oops answer are the longest choice, so he can pick by length). Check: `SHOW_LONGEST=1 MATH_ONLY=<pages> node v2/tests/math-status.js` lists them; the right one may be the longest in at most a third of a lesson's choice questions; give a decoy the same length.
7d. **Today's skill missing from the mixed review** keeps coming back (all six of MATH-G4b): the mixed review is the one place he must pick today's skill out from among the old ones.

## Words a boy reads
8. **Hard, rare or made-up words** (sigt, staps, uncomplete, spork, "Gemara" in a Grade 4 spelling list). Check: would the weakest reader in the grade know it?
9. **Shorthand or teacher talk** ("long word" for two-part word; "Write y" where it is only often y). Line-edit every word as the weakest reader.
10. **Emojis or clip art standing in for a picture.** No emojis in lessons.
11. **A box that gives the answer away** (spelling boxes that show how many letters).

## Pictures and story
12. **A picture that does not match the story** (mice on a space story). Check each picture against the line it sits beside.
13. **Food in a picture that is not plainly kosher** (a pink slice next to cheese). Look at every plate.
14. **A picture used for a label task he can do by looks alone.** At most one picture task per lesson, and it asks about what he read.

## Shape of the lesson
15. **`builds` empty or vague.** Name the exact unit and skill it builds on ("Unit 5: long i with a silent e (kite)").
16. **A big hands-on moment with too few steps, or every van/truck the same.** The items must differ (no trade, one trade, a trade that cascades), and a wrong answer shows what went wrong (the van too full).
17. **A screen that is only words.** Every Try it has a real reading panel or picture model.

## Process
18. **Building ahead of reviews.** At most one batch waiting for review per builder. While you wait, review someone else's batch or fix review notes.
19. **Fixing one unit and not the maker.** A fix that applies to every unit goes in the maker once; then re-test every unit.
20. **A part that can trap the boy** (BLEND-1: Snowline was mapped as a lesson's game half but never posts 'half-done', so he could never get back to Done). Check: every way into a screen has a way out that the test plays to the end; a test that plays only one game proves nothing about the others.
21. **One rule taught two ways in one game** (CASE-1: K1 marks "Before Pesach the families ..." wrong for its missing comma, while the fixed copies in C1 and Z1 show "On Tuesday the press ran all night." as right). When a level teaches a rule, search the whole bank for documents that break it, even in levels about something else.
22. **A WHY card that marks a right word wrong** (CASE-1: a missing comma struck out "Pesach"). Show exactly what is wrong: strike only wrong letters; mark a missing mark with a caret where it goes.
23. **A "new one of the same kind" re-ask that repeats a question still to come in the run** (CASE-1-FIX). Draw the re-ask only from questions the run does not already hold.
24. **Twists only on the old levels** (SW-1-FIX: 1.0's chapters had goals and twin cars, but the Level 2 lines the lessons send boys to were the same move car after car). Every chapter a lesson opens needs its own twist, not only the chapters ported from 1.0.
25. **A figure standing inside a prop at one screen size** (SW-1-FIX: at 1366 the signal lamp sat on Reb Yona's chest and the clock pole ran through him; the boy hid behind a lever button). Look at every screen size with every track count, and keep people clear of props and buttons.
26. **A move that hands him the answer and still pays** (SKY-2G2-FIX2: Fix it on a friend's beam that fits shows 'It did fit! Type its length.', and the number he copies is paid as right first time). Check: after a wrong judgment or a shown answer, the next answer is a re-ask (no pay, the streak breaks).
27. **Builder words on a boy's screen** (MATH-G4: `builds` lines like 'g3-math div2 (a times question backwards)'; the engine shows `builds` to the boy as 'Builds on: ...'). Name the earlier lesson's skill in his words ('Dividing with a times fact'); lesson ids and file names go only in comments and cards.
28. **An answer he cannot type** (MATH-G6 ord6: the 'par' generator, (a + b) × c − d with d up to 9, can make (2 + 2) × 2 − 9 = −1, and the keypad has no minus key; pv6a: a 10-digit answer pushes the pad past a phone screen). Dump every generator and check each answer fits the input: never below 0 unless the keypad has a minus, and the longest answer fits at 390px.
29. **A game clock on the wall clock while the world runs on frame time** (SNOW-2-FIX: the final-stretch sled moved on performance.now, the skier on frame time capped at 0.05 s a frame, so at 7.5 frames a second the sled always won). Every race, timer or countdown in a game runs on the world's own clock (stops while paused, slows with a slow screen); test it by holding that clock still and seeing the timer wait.
30. **A new CSS class with a name the engine already uses** (MATH-G6 pv6a: the 10-place chart's period cells used `.pcs`, which pv.css already gives `flex-wrap:wrap` for the pieces box, so each period broke into H T on one line and O below). Before adding a class to `stage/*.css`, grep the file for it; give lesson- or kind-specific parts a name that says whose they are (`.pcells`, `.mul2t`).
31. **A re-review that says Pass but gives no scores** (MATH-G4d re-review of col3, meas3a, pat1, pv10k: verdict Pass, no `scores`, so the audit still reads the first review's 2s and the lessons stay "not reviewed"). A re-review scores every point again (or at least every point that was below 3), in a `scores` block under the lesson's own id, and lists the files it `supersedes`.
32. **An "equal" item made of two copies of the same thing** (MATH-G3-FRAC-FIX frac3d eq(): 3/8 on one pan and 3/8 on the other, so '=' is tapped by looks; and it is always the last check question). Check: an '=' (or "same") item shows two different names for one amount (1/2 and 2/4), and the check order is shuffled.
32. **The end mark on screen gives the answer** (GRAM-G3-A g3-5: 'Which one is an exclamation?' How fast is Hop? / How fast Hop is!, and 'How hot the oven is!' with the ! shown; g3-2 'Which one is a question?' with only one ?). When the skill is telling the kind (or the mark) from the words, show the choices with no end mark or a ___; the same goes for commas when the skill is compound or complex (show both kinds with a comma, or none).
33. **A merge that commits conflict marks** (3L3, 2026-12-16: a hand-resolved LANES.md conflict was committed with `git add -A` while v2/tests/g2-math-pv.js still held
34. **A picture card whose other name has another vowel** (WS-G1-A: the gift picture is also "present", short e; the bed photo is white pillows, "pillow", short i; the dish is a plate). In a sound sort he names the picture himself. Check: name each picture card cold three ways a boy might; if any name has a different sound for the task, drop the picture or swap it.
35. **A choice that talks about a word not in the sentence** (GRAM-G4-A g4-4 oops: 'It needs a comma after Scout.' under 'The dog barked and the boys woke up.'; the story's dog is Scout, the sentence never says it). Check: every choice and every why names only words he can see on that screen.
36. **A decoy tile with a mark stuck to it that a right order needs** (GRAM-G2-B g2-13 big step 5: "Pick June 10 or 11", decoy tile '11,' and other right order 'June 11, 2026'; the maker splits the order into 11 and , so the line built from '11,' never matches, and the boy who picks 11 as told is marked wrong). Decoy tiles keep marks as their own tiles ('11', ','), and every other right order is built once from the real tiles before the batch goes in.
37. **A "keep both sides" merge of a table** (3L3, 2026-12-16: a union merge of LANES.md kept both copies of three review-queue rows changed on both sides, so GRAM-G4-A, GRAM-G2-B and WS-G1-A each showed twice, one copy stale). A table row changed on both sides is merged by hand, field by field; after any merge, `grep -c '^| <row>'` on the rows you touched is 1.
