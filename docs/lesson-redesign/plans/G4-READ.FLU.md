# G4-READ.FLU: Grade 4 reading fluency (READ.FLU.L05), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. No repetition, no routine, not so much judging."
**The one-line check:** a Grade 4 boy reads long words by their beats, reads in scoops, lets the marks steer his voice, fixes a slip that makes no sense, and reads 19 real pieces (stories, plays, letters, talks, poems) three times, each with the one voice skill that piece needs.

## Read this first
- 23 lessons: `READ.FLU.L05.02`-`.05` (four skill lessons) and `.11`-`.29` (the "Read It 3 Times" lessons, one real piece each, `texts/C45/C45.FL4.01`-`.19`). There is no .06-.10. `.01` "Stamina Reader" is an old pack skill with no lesson screen; it is not in this unit (as READ.COMP.L05.01-.04 were not in G4-READ.COMP).
- All in one file, `src/U_G4_READ_FLU.html` (`L()`), which replaces the old lessons in `src/CoreDataC45*.html`. None is on the quality baseline.
- **Check questions** are fixed lists of 3 tap questions in `src/CoreDataC45*.html` (`LESSONS[id].check`), on a cold passage of 35-158 words. None needs sound or the microphone. `.02`-`.05` had no "How to do it" box: this file adds them (`HOW`). Unfair ones found in the inventory, to fix with their batch: `.11` q2 (a where-question keyed "voice goes up"), `.16` q1 (two numbered rules on one line), `.19` q1 and q3 (the same setup; q3 answered by the next line), `.27` q1 (find a word said twice: not fluency), `.20` q3 (recall).
- **Kit:** `voice` (DONE 2026-11-29; read aloud with a timer, the microphone stays off) is the fluency tool itself and is in every lesson, placed differently (learn or Try it, first or last). `read` opens the whole piece in the Reader for the "Read It 3 Times" lessons. Real making in a reading unit (write does not count): `dictation` (he builds a line in scoops from what he hears), `parts`, `graph`, `organizer`, `storymap` (story parts only), `timeline`, `label` (the drawn letter for the two letters), `map` (no base map fits yet).
- **Pictures:** `.02` brass telescope, `.03` microphone, `.04` bunk beds, `.05` muffins (all in `art/`). Seven pieces already have art: FL4.01, .02, .03, .07, .08, .09, .18. The others are ordered in `docs/art-orders/QUEUE.md` with their batch.

## The unit (boy's order follows the `after:` chain; the checks look at id order)
| Id | Skill | Style | Setting | Hook | Try it (first → last) | Real making |
|---|---|---|---|---|---|---|
| .02 | Long word: parts, beats, known endings | workshop | Abba's new telescope booklet (Yonah) | puzzle, photo, no buttons | graph (beats per word) → edit (wrong splits) → voice | parts, graph |
| .03 | Scoops; pause at a comma, stop at a period | discover | Mordechai reads the morning news on the school speaker | story, photo, no buttons | tiles (scoops) → dictation → voice | storymap (the news parts: who, does what, where, when), dictation |
| .04 | Marks steer the voice (? up, ! strong, , pause, . stop, " " his voice) | teachback | Pinchas reads Shloimy (6) a bedtime story | riddle, photo, no buttons | dictation (hear the voice rise, pick the mark) → organizer (same words, . vs ?) → write (teach Shloimy !) | dictation, organizer |
| .05 | Notice a slip; fix it if it makes no sense; keep reading if it does | case | Elchonon reads Bubby's muffin recipe | whatswrong (the one in the unit), photo | sort (keep or fix) → parts (tested, not tasted) → dictation (Bubby's line in scoops) | parts, dictation |
| .11-.29 | Read It 3 Times: one piece, one voice skill each (below) | rotate | the piece's own world | rotate; no two alike in a row | a different first kind each | 2 each, from the list above |

The 19 pieces and the skill each one practises (from the old lessons and `docs/core-growth/C45H-fluency.md`):
.11 Inside the Silver Box (story: end marks steer the voice) · .12 The Empty Box (play: a voice for each character) · .13 A Letter to Montreal (letter: smooth phrases, feeling) · .14 Ship of the Desert (talk: smooth scoops) · .15 Desert Night (poem: pause where the sense pauses) · .16 Flash Flood Warning (news: pace, numbers) · .17 Binyamin's Hardest Game (story: the voice shows the feeling) · .18 Who Ate the Rugelach? (play: stress the key word) · .19 The Sukkah in the Wind (poem: no sing-song; fix slips) · .20 A Cloud in a Jar (demonstration: every step clear) · .21 Counting the Thunder (poem: even counting, wait at the dots) · .22 The Snow Day Phone Call (play: pass a message slowly) · .23 Rules of the Trail (safety talk: every rule heard) · .24 Campfire Night (quiet poem) · .25 Dear Zeidy, from Camp (letter: feelings) · .26 Twelve Seconds (play: rising excitement) · .27 If I Could Fly (poem: speed up, land gently) · .28 Fourteen Years (history talk: dates and names) · .29 Bridges (poem: beat and pictures).
Each "Read It 3 Times" lesson: learn opens the whole piece in the Reader (read 1), teaches its one skill on a short part of it, then Try it: he builds and reads (read 2 and read 3 with `voice`). Making per piece, so no two in a row repeat: story and play → storymap or organizer (who feels what); letter → label (the drawn letter); talk and demonstration → timeline (steps or dates); poem → dictation (a line in its scoops) and graph (his three read times) where it fits.

## Batch 1 (.02-.05), as built
Every text is in `src/U_G4_READ_FLU.html`. Master prompt 4.4 went live while this batch was built: each lesson now has a big moment in Try it (voice, edit or graph) and at most 2 slot screens.
| Id | Style | Hook | Learn | Try it | Real making |
|---|---|---|---|---|---|
| .02 | workshop | puzzle: how many beats in "adjustable"? (telescope photo) | parts (unbreakable), Who's right (beats in telescope), endings | voice (booklet step) → edit (wrong beat splits) → graph (beats per word) | parts, graph |
| .03 | discover | story: Mordechai reads the news word by word (microphone photo) | sort (good or broken scoop), comma and period, storymap (the news parts: who, does what, where, when) | edit (commas where the pauses go) → voice (the news) → dictation (a line in scoops) | storymap, dictation |
| .04 | teachback | riddle: what steers your voice? (bedroom photo) | yes-or-no question rises, match (each mark's job) | dictation (hear the rise, pick "?") → organizer (same words, . or ?) → write (tell Shloimy what ! means) → voice (the bear story) | dictation, organizer |
| .05 | case | What's wrong: "Add two cups of salt" (muffins photo) | does it fit the recipe, Who's right (large for big still makes sense), dictation (Bubby's line, reread right) | organizer (keep reading or fix) → voice (the next steps) → edit (two slips: even, rock) | dictation, organizer |
Unit checks: one What's wrong opening (.05); Who's right in .02 and .05 only; storymap only in .03 (a news item's parts); every "How to do it" box for the check questions has steps and an example that does not name the answer.
- **Which check question each part teaches.** .02: beats (who, edit, graph), endings (learn 3). .03: good and broken scoops ("phrase" named on learn 1), comma pause (edit, dictation). .04: yes-or-no question rises (learn 1, dictation, organizer); ! strong (match, write); quotation marks = his voice (match). .05: no sense, fix (hook, organizer, edit); same meaning, keep reading (who, organizer).
- **Kit limit noted:** `dictation` must join into exactly what he hears, so its tiles are already cut into scoops: he orders scoops by ear, he does not choose where one ends (the edit with commas and the storymap do that).

### Review round 1 (fresh agent) and the bored-boy test
Scores 2-4, every answer right. Fixed: two help boxes named the answer (.02 -tion, .04 strong feeling); Try it had no big moment (4.4); learn 1 of .02 printed check q1's word; "-able" taught as one chunk but counted as 2 beats; the .04 write refused fair answers (yell, loudly, scream ...) and trapped "go up" inside right answers; the .04 dictation gave the ? away with "Is that"; the .04 story mixed a bear and a light; .05 parts copied the printed word (wrong tool) and "warm/hot" could go either way. Bored-boy: the read-aloud always last (now first, middle or last), the fix-it box in 3 lessons (now 3, each a different job: beats, commas, slips), "X says Y" rhythm, repeated names (Ovadia, Elchonon twice).

### Review round 2 (a new fresh agent)
| Lesson | Goal | Method | Progr. | Think | Mistakes | Age | Taught→asked | Correct | Warm | Variety | Visuals | Simple | Fun |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| .02 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 3 | 3 |
| .03 | 5 | 4 | 4 | 3 | 3 | 4 | 5 | 3 | 4 | 4 | 3 | 4 | 3 |
| .04 | 5 | 4 | 4 | 3 | 3 | 4 | 5 | 3 | 4 | 4 | 3 | 3 | 3 |
| .05 | 5 | 4 | 4 | 3 | 4 | 4 | 5 | 3 | 5 | 4 | 3 | 3 | 3 |
Every answer right. Fixed after round 2: help boxes whose example ended in the right choice's words (all rewritten as a question on other words); wrong "reason" choices that were also true (.02 "It has a dash", .03 "Rings is a verb", .04 "It is a short word", .05 "It came last"); .04 write keys (happy, cry, stress, stronger ...; "raise" removed); .04 dictation now 5 tiles and "said", not "whispered"; .05 "two legs" (chicken legs!) is now "two pegs", and the last edit has two slips. Points that stay at 3, and why: thinking and correct-and-clear (the fixed check questions are label choices: "Good phrase", "Go up ..."; the lesson teaches what they ask); visuals (teaching pictures are drawn scenes and the kit's own models; the opening is a real photo); simple (on a phone the work sits under the reading panel and scrolls, as in every unit).

## Batch 2 (.11-.15), as built
"Read It 3 Times": each lesson opens its whole piece in the Reader (read 1), teaches one voice skill on a part of it, then he builds and reads it aloud (`voice`).
| Id | Piece | Hook | Try it (first → last) | Real making |
|---|---|---|---|---|
| .11 | Inside the Silver Box (story): end marks steer the voice | predict (silver box photo) | storymap (what happens) → edit (two wrong end marks) → organizer (how each line sounds and why, 3 lines) → voice | storymap, organizer |
| .12 | The Empty Box (play): a voice for each boy | notice (empty box photo); Who's right: skip the names | dictation (Yehuda's line) → storymap (cast card) → voice (with the cast card) | dictation, storymap |
| .13 | A Letter to Montreal (letter): scoops and feelings | mystery (the class photo, the passage's own picture) | learn dictation (the long sentence in 3 scoops) · findall (lines that rise) → storymap (problem, what he did, hope) → voice | dictation, storymap |
| .14 | Ship of the Desert (talk): a word, a scoop, a whole talk | notice (camel photo); Who's right: stop at the period | parts (eyelashes) → dictation (a sentence in scoops) → voice | parts, dictation |
| .15 | Desert Night (poem): meaning, not sing-song | compare (hawk photo) | learn dictation (lines 1-2 in meaning scoops) · edit (two line-end marks) → voice (the first part) → timeline (day, sunset, night) | dictation, timeline |
Rounds 1 and 2 of batch 2 were reviewed and fixed by the earlier owner (commits 6a4d4f131, 8c3e436f7); their scores were not written down.

### Review round 3 (the last) and the bored-boy test
Scores as passed on by the coordinator: every answer key right; .15 scored 2 on method (→ fixed) and 2 on correct-and-clear (→ fixed); no other score below 3. (The full per-point table stayed with the reviewer.)
Every answer key right. Fixed after round 3: .15 timeline "why" asks about "slowly, slowly, sinks the sun" (the night part is not quiet); .15 combine (it wrote a new "but" sentence: wrong tool) is now an edit of the first part's line-end marks (glows. → glows, and alone, → alone.); .15 learn 2 shows sing-song in capitals beside the meaning reading (check Q3 uses capitals), with a dictation of lines 1-2 in meaning scoops; .15 voice reads the first part, so the "pause at a line end with no period" tip fits; .13 learn dictation is the letter's own sentence in 3 whole scoops (no broken "I walked back / up the stairs"); .11 organizer has the "Please clear your desks." row (down and stop: he is telling) and the voice text is word for word ("whispered Dovid Lerner", "said the rebbe"); .12 cast card comes before the voice screen; long sentences split (.11, .13 storymaps, .15 timeline, .12 Who's right); .13 opens on the passage's own picture.
Bored-boy fixes: the "copied two lines ... tap each wrong mark" edit now only in .11 (.13 has a findall of lines that rise; .15's edit is about line-end marks, in its own words); help-box lines in .11, .13 and .14 rewritten with their own examples; joke "why" choices replaced by tempting near-misses; silly extras replaced (the schoolyard, scared and whispering, real near-miss scoops); pay-off lines no longer all "*X and Y!*"; .14/.15 hook captions differ (Sheba at the zoo; a hawk on the lookout).
What stays at 3, and why: thinking and correct-and-clear (the fixed check questions in src/CoreDataC45H1.html are label choices; the lessons teach what they ask); visuals (real photos and the kit's own models, no drawn models for voice); simple (on a phone the work sits under the reading panel and scrolls); .12 two checks in a row start with "Calm and slow" (shared check file, not this unit's).

## Batch 3 (.16-.20): review round 1 and the bored-boy test
| Point | .16 | .17 | .18 | .19 | .20 |
|---|---|---|---|---|---|
| Goal | 4 | 4 | 4 | 4 | 4 |
| Method | 3 | 4 | 4 | 4 | 3 |
| Progression | 4 | 4 | 4 | 4 | 3 |
| Thinking | 3 | 3 | 4 | 4 | 3 |
| Mistakes | 3 | 3 | 4 | 5 | 2 → fixed |
| Age | 4 | 4 | 4 | 4 | 3 |
| Taught | 4 | 4 | 4 | 5 | 4 |
| Correct | 3 | 4 | 4 | 2 → fixed | 2 → fixed |
| Warm | 5 | 5 | 5 | 5 | 5 |
| Variety | 3 | 4 | 4 | 5 | 3 |
| Visuals | 4 | 4 | 3 | 4 | 4 |
| Fun | 3 | 4 | 4 | 4 | 4 |
Every answer key right. Must-fixes done: .20 timeline cards First / Second / Now (example "First, wash. Now, dry."); .20 check help for the question points to its first word ("Is"); .20 combine gone (its long sentence now sits, split, in the timeline panel); .19 voice quotes the poem exactly ("WHOOSH!" ... "It banged against the sukkah door."); .16 learn match replaced by a Who's right on stress (Avrumi: "NEVER cross moving water"); .20 now has a mistake activity (edit: Yitzy left out the commas after First and Second) and its Try it is timeline → edit → voice.
Should and bored-boy fixes: every why list in .16-.20 has believable wrong choices, every leftover card a real near-miss (.17 "That's not fair!" he shouted; .19 Abba fixed the schach; .19 dictation "as slowly as it came," / "it stayed."); storymap and timeline cards shuffled, timeline questions no longer give the order away; every Try it panel holds the passage (8+ words); .16 is dictation (rule two in scoops, train or truck) → voice → combine (calm news, then "but"), the web is gone; .17 dictation is a new pair with 4 tiles (face hot / hands cold, and the swapped pair), the organizer how names "happy and proud", "quiet and tense" and "calm and curious", and the voice reads the calm, curious part after checkmate; .17, .19, .20 learn 2 now has a tap (tap where to stop; tap the lines that run on; a dictation of the first step); .18 case file comes first with the "packed" why, the timeline has six, seven, eight and now with the "Oh. Oh, no." why, its Who's right is about a pause with new readers (Eli, Moshe); .19 "Shimmy and I held the walls tight."; .20 hook is a notice (not a Yes/No coin flip, not .19's puzzle); voice pictures differ from the openings (storm cloud, chess pieces, bakery shelves, flag in the wind, steaming kettle); help-box openings, pay-offs and done lines varied; .16 check 1 help now says a safety rule is a warning.
Kit note: the Try it reading panel does not show line breaks, so the .18 case-file panel separates speakers with " · " (as .12 does).
Checks after the fixes: quality gate 0 failures; every check answer taught; played as a TEST boy at 1366x768 and 390x844: all mastered, 0 page errors.

### Batch 3 review round 2
| Point | .16 | .17 | .18 | .19 | .20 |
|---|---|---|---|---|---|
| Goal | 4 | 4 | 4 | 4 | 4 |
| Method | 3 | 3 | 2 → fixed | 4 | 4 |
| Progression | 4 | 3 | 3 | 4 | 4 |
| Thinking | 3 | 3 | 3 | 4 | 3 |
| Mistakes | 3 | 2 → fixed | 3 | 5 | 4 |
| Age | 4 | 4 | 4 | 4 | 4 |
| Taught | 4 | 4 | 3 | 4 | 5 |
| Correct | 4 | 1 → fixed | 1 → fixed | 1 → fixed | 4 |
| Warm | 5 | 5 | 5 | 5 | 5 |
| Variety | 4 | 4 | 3 | 4 | 4 |
| Visuals | 4 | 4 | 4 | 3 | 3 |
| Fun | 3 | 3 | 4 | 4 | 4 |
The 1s: organizer and storymap judge by position (card 0 goes in box 0), so the round 1 shuffle of `cards` made .17's organizer and the .18 and .19 storymaps impossible. Cards are back in box order; the kit already shuffles what the boy sees (`shufNot` in `init` of both kinds in src/CoreKitActs.html), and a timeline shuffles its events too. Each of the three was played by hand with Playwright (the right card tapped into each box, then Check, not the solver): all three judged right.
Fixed: .17 cards in order with "again" back, plus a `tell` for the "Check" card (still the climb); .17 Try it 1 is now an edit (Shloimy rushed past two stops: "stared He", "hot His"), and the dictation has 4 scoops (Binyamin's face / grew hot. / His hands / felt cold.); .18 timeline replaced by a fluency task, a dictation of Abba's line in scoops ("At six o'clock, / I packed / Mrs. Stern's order / myself."), holding the "Oh. Oh, no." why; .18 voice is one continuous run (Abba's line and Tzvi Hirsch's answer) and its help names a new place to look ("the coat pocket?") for check Q3; .19 learn example line is no longer in the tap grid ("leaves everywhere, a branch, a pail, (no stop) and yet our sukkah did not fail!"); .19 voice picture is boys holding a sukkah wall; .20 voice is one continuous run ("Now, here is the secret ingredient ... Cover it again."); .20 voice picture stays the steaming kettle until G4-READ.FLU-5 (a cloud in a jar under an ice plate) arrives from the queue; .16 Who's right quotes the real line ("never, ever try to cross moving water").

## Batch 3 (.16-.20), as built
| Id | Piece | Hook | Learn | Try it (first → last) | Real making |
|---|---|---|---|---|---|
| .16 | Flash Flood Warning (news): slow warnings, the key word stressed | fact (flood photo) | read · Who's right: "NEVER, EVER try to cross" | dictation (rule two in scoops) → voice (the rules) → combine (calm news, then "but") | dictation, combine |
| .17 | Binyamin's Hardest Game (story): the voice follows the feelings | story (chess photo) | read · findall (where to stop) | edit (Shloimy rushed past two stops) → organizer (story mountain) → dictation ("He counted to five / in his head, / the way his rebbe / had taught him.") → voice (after checkmate) | organizer, dictation |
| .18 | Who Ate the Rugelach? (play): stress the clue word | mystery (bakery photo) | read · Who's right: "Oh." Stop. "Oh, no." | storymap (case file) → dictation (Abba's six o'clock line) → voice (Abba, then Tzvi Hirsch) | storymap, dictation |
| .19 | The Sukkah in the Wind (poem): sense, not sing-song; fix slips | puzzle (sukkah photo) | read · findall (lines that run on) | edit (sheet → street, snack → schach) → storymap → dictation → voice ("WHOOSH!" ... sukkah door) | storymap, dictation |
| .20 | A Cloud in a Jar (demonstration): every step clear | notice (cloud photo) | read · dictation (the first step) | timeline (First, Second, Now) → edit (commas after the signal words) → voice (the secret ingredient ... "Do you see it?") | dictation, timeline |

### Batch 3 review round 3 (the last)
| Point | .16 | .17 | .18 | .19 | .20 |
|---|---|---|---|---|---|
| Goal | 5 | 4 | 4 | 4 | 4 |
| Method | 4 | 4 | 4 | 4 | 4 |
| Progression | 4 | 3 | 4 | 4 | 4 |
| Thinking | 4 | 3 | 3 | 4 | 3 |
| Mistakes | 3 | 4 | 3 | 4 | 4 |
| Age | 4 | 4 | 4 | 4 | 4 |
| Taught | 4 | 4 | 3 | 4 | 3 |
| Correct | 3 | 4 | 4 | 4 | 4 |
| Warm | 4 | 5 | 5 | 5 | 4 |
| Variety | 4 | 4 | 3 | 4 | 4 |
| Visuals | 4 | 4 | 4 | 3 | 4 |
| Fun | 4 | 4 | 4 | 4 | 4 |
Fit to ship: no wrong answer, nothing below 3. Fixed after round 3: the .18 voice help no longer names check Q3's answer (its example is "under the BED?"); .17 dictation is a new phrasing line, not the edit's sentences; .18 voice question names the speaker change (the voice kind has no speaker marks); .19 voice shows the sukkah photo, the hook asks "Which words make the wind's sound?", the edit's decoy is "snap." and its why choice "Snack is a shorter word"; .20 voice now ends "Look! / Do you see it?" (a question to practise, the next words in the passage). Checked again: gate 0, all taught, all five mastered at both sizes with 0 page errors, and the three card-in-box screens played by hand were judged right.

## Batch 4 (.21-.25), as built
"Read It 3 Times", pieces 11-15 (`texts/C45/C45.FL4.11`-`.15`), after review rounds 1-3. Each reader card is worded differently and followed by a different hands-on step; the read-aloud screens have no photo (a short story line instead), so the lines sit on screen. Openings are library photos; better scenes are ordered (`docs/art-orders/QUEUE.md`, G4-READ.FLU-6 to -10).
| Id | Piece and skill | Style | Hook | Learn | Try it (first → last) | Real making |
|---|---|---|---|---|---|---|
| .21 | Counting the Thunder (poem): count evenly, wait at the dots, a voice for quoted words | discover | guess, 3 buttons, right one second (lightning photo) | read · dictation (Abba's "Now count!" line in scoops) | graph (bars First count / Hold tight! / CRASH! / Next flash: 5, 2, 1, 3; the count lines in the panel) → edit (Gedalya's recording: "threefive", "nineand" run together) → voice (four, three, two, CRASH!) | dictation, graph |
| .22 | The Snow Day Phone Call (play): pass a message slowly | immersive | story, no buttons (snowy street photo) | read · organizer compare (Avrumi / Rabbi Feldman: how he feels, how he sounds) | edit (the rebbe's message in the panel; the Golds' rushed note: "todaystay", the time lost) → dictation (Avrumi's line, the way he says it) → voice (the rebbe's three points) | organizer, dictation |
| .23 | Rules of the Trail (safety talk): every rule heard | mission | wouldyou, 3 buttons (forest path photo) | read · Who's right ("BEFORE you are thirsty") | findall (Shaul read rules one and two in one breath: where to pause) → combine (rule three and its reason: a breath before "because") → voice (rule four, slow and firm; "act right away") → storymap (a voice for the welcome, the rules, the goodbye) | combine, storymap |
| .24 | Campfire Night (quiet poem): soft, with a few bright sparks | story | oddone, no buttons (bonfire photo) | read · label the bonfire photo (flames = quick and bright, lake = soft and still; extras loud all the way, fast and bouncy) | voice (the niggun, almost a whisper) → findall (Yoel read the whole poem: raced the end, loud at "ash and gray", rushed past the period; two right moves) → organizer mountain, 5 boxes named by voice only (calm / climbing / quick, bright / gentle / sleepy) | label, organizer |
| .25 | Dear Zeidy, from Camp (letter): each feeling in the voice | workshop | predict, 3 buttons (flashlight photo) | read · combine ("The water was freezing, but I did not complain.") | storymap (the letter's own lines in the panel; a feeling for each part, "Scared" as the decoy) → edit (Tuvia read it aloud, his voice going the wrong way: "for what?" / "tomorrow.") → voice (homesick to proud) | combine, storymap |
Unit checks: hook kinds differ lesson to lesson (notice → guess → story → wouldyou → oddone → predict) and buttons never two in a row; Who's right only in .23; dictation in .21 and .22 only; first Try it kinds graph, edit, findall, voice, storymap; at most 2 card-in-a-slot screens per lesson; a mistake screen in Try it 1-3 of each; new names added: Gedalya, Ariel, Yisroel, Shaul, Yoel, Tuvia (Avrumi, Rabbi Feldman, Reb Akiva come from the fixed passages).
- **Which check question each part teaches.** .21: ! lines strong and excited (voice help), commas between counts (edit), quotation marks = the speaker's own voice (dictation). .22: count the numbered points (edit panel, voice), surprised and up at each question (dictation), excited and fast (compare chart). .23: stress the word that changes (Who's right), pause after the rule's number (findall), bright and friendly at the end (storymap why); "right away" (voice help). .24: quick and sudden, then still (label), softly, almost a whisper (label, voice), softly and slowly at the end (findall why). .25: proud and excited (storymap, voice), scared vs homesick (storymap decoy and help), plain with a little pause before a joke (edit why).
Checks (final): quality gate 0 failures for this unit after merging origin/main; untaught audit 0; played as a TEST boy at 1366x768 and 390x844: all five mastered, 0 page errors; every sheet looked at; the four card-in-box screens (.22 compare, .23 storymap, .24 mountain, .25 storymap) played by hand, right card into each box, then Check: all judged right, and the mountain's peak is the "quick, bright" box. Still true: at 1366x768 the bottom of the graph and the charts need a short scroll (kit layout); on a phone the work sits under the reading panel and scrolls.

### Batch 4 review round 1 and the bored-boy test
| Point | .21 | .22 | .23 | .24 | .25 |
|---|---|---|---|---|---|
| Goal | 4 | 4 | 4 | 4 | 4 |
| Method | 4 | 3 | 4 | 3 | 4 |
| Progression | 4 | 4 | 4 | 4 | 4 |
| Thinking | 3 | 3 | 3 | 3 | 3 |
| Mistakes | 4 | 3 | 4 | 2 → fixed | 4 |
| Age | 4 | 4 | 4 | 4 | 4 |
| Taught | 4 | 4 | 5 | 4 | 3 |
| Correct | 2 → fixed | 2 → fixed | 4 | 3 | 4 |
| Warm | 5 | 5 | 5 | 5 | 5 |
| Variety | 4 | 4 | 4 | 4 | 4 |
| Visuals | 3 | 3 | 3 | 3 | 3 |
| Fun | 4 | 4 | 4 | 4 | 4 |
All 15 check answers right. Must-fixes done: .22 dictation no longer names its answer ("Build Avrumi's line, the way he says it." / "Listen to how each part ends."); .22 edit asks "What would have kept the message right?" and shows the slips a rush really causes (two points run together, "todaystay"; the time lost, "on the phone." → "at ten"); .21 graph bars are First count / Hold tight! / CRASH! / After CRASH (14-letter kit limit), the question is "Find each count in the poem." and the poem's count lines are in the panel; .24 has a find-and-fix in Try it 2 (Yoel: raced the end, loud at "ash and gray", no pause after "At last", plus two right moves).
Should-fixes done: .21 voice help calls "Hold tight!" someone's own words; .21 check Q2 help example uses dots ("Ding... ding... ding"), no answer choice; .21 hook's right button is second; the 11-word sentences are split; .25 hook caption fits the photo ("A flashlight for writing in the dark"); the .25 storymap help says "Scared fits a scary moment. Missing home is softer." (storymap has no tell); the .24 dictation is gone (see below).
Bored-boy fixes: the reader card is worded differently in each lesson and each is followed by a different hands-on step (.21 dictation, .22 compare chart of two voices, .23 Who's right, .24 label the campfire photo with its voices, .25 combine "freezing, but I did not complain"); dictation now only in .21 and .22; no "someone copies it" edit: .21 is Gedalya's recorded reading with the counts run together, .22 is the Golds' note after a rushed call, .25 is Tuvia reading aloud with his voice going the wrong way; why options are shuffled by the player (whyOrder in src/OneBite.html), and the right one is no longer first in the data; .23 has no Avrumi option and the voice line says "a hike leader"; the .22 phone chain (memory) is now a compare chart of the two voices (fluency); .24 ends on a story mountain of the night's voice (still → bright → soft → sleepy) instead of a second chart; the .22 read-aloud picture is ordered (G4-READ.FLU-11), the others fit their lines (rain on a window, mountains, the lake, envelopes). New names added in this batch: Gedalya, Ariel, Yisroel, Shaul, Yoel, Tuvia; Avrumi, Rabbi Feldman and Reb Akiva come from the fixed passages only.
Checks after the fixes: gate 0 for this unit; untaught 0; all five mastered at 1366x768 and 390x844, 0 page errors; the four card-in-box screens (.22 compare chart, .23 storymap, .24 mountain, .25 storymap) hand-played right.

### Batch 4 review round 2 (same reviewer)
| Point | .21 | .22 | .23 | .24 | .25 |
|---|---|---|---|---|---|
| Goal | 4 | 4 | 4 | 4 | 4 |
| Method | 4 | 4 | 3 | 3 | 4 |
| Progression | 4 | 4 | 3 | 3 | 4 |
| Thinking | 3 | 3 | 3 | 3 | 3 |
| Mistakes | 4 | 4 | 4 | 3 | 4 |
| Age | 4 | 4 | 4 | 4 | 4 |
| Taught | 4 | 4 | 3 | 4 | 3 |
| Correct | 4 | 4 | 3 | 2 → fixed | 3 |
| Warm | 5 | 5 | 5 | 5 | 5 |
| Variety | 4 | 4 | 4 | 4 | 4 |
| Visuals | 3 | 3 | 3 | 2 → fixed | 3 |
| Fun | 4 | 4 | 3 | 4 | 4 |
All 15 answers right. Fixed: the .24 mountain has 5 boxes so the kit's peak (box 3) is "Top: bright" (Start: still / Climbing: we build / Top: bright / Down: soft / End: sleepy), played by hand and judged right, picture and judge agree; the .24 label has 3 spots (flames, lake, trees and sky) with "loud all the way" as the extra; the .24 find-and-fix says 'rushed past the period after "gray."'; the .23 timeline (memory, rule four not on screen) is gone: Try it is findall → combine (rule three and its reason, a breath before "because") → voice → storymap, and the voice help says "A lost boy must act right away."; the read-aloud screens of .21, .22, .23 and .25 have no photo now (a short story line instead), so the lines sit on screen at 1366 (order G4-READ.FLU-11 withdrawn); the .25 storymap panel quotes the letter's own lines and the .24 mountain panel quotes the poem's voice words; cards no longer repeat their box ("Eager, can't wait", "Bright and cheerful"; "Bright and friendly, the talk is done" moved to the .23 storymap's why).
Checks: gate 0 for this unit; untaught 0; all five mastered at both sizes, 0 page errors; the four card-in-box screens hand-played right; every sheet looked at, .23 included.

### Batch 4 review round 3 (the last, same reviewer)
| Point | .21 | .22 | .23 | .24 | .25 |
|---|---|---|---|---|---|
| Goal | 4 | 4 | 4 | 4 | 4 |
| Method | 4 | 4 | 3 | 3 | 4 |
| Progression | 4 | 4 | 3 | 3 | 4 |
| Thinking | 3 | 3 | 3 | 2 → fixed | 3 |
| Mistakes | 4 | 3 | 4 | 3 | 4 |
| Age | 4 | 4 | 3 | 4 | 4 |
| Taught | 4 | 4 | 4 | 4 | 3 |
| Correct | 2 → fixed | 2 → fixed | 4 | 2 → fixed | 3 |
| Warm | 5 | 5 | 5 | 5 | 5 |
| Variety | 4 | 4 | 4 | 4 | 4 |
| Visuals | 3 | 3 | 3 | 3 | 3 |
| Fun | 4 | 4 | 3 | 4 | 4 |
All 15 answers right; the mountain picture and judge agree. Fixed: the .24 label has 2 spots (flames, lake) with the extras "loud all the way" and "fast and bouncy" (two soft labels fitted two spots); the .24 mountain boxes are named by voice only and the panel is a voice prompt that quotes no card (hand-played right again); the .21 bar "After CRASH" is "Next flash" and the panel ends "The next flash: three. Then five, then seven." (the poem: "three, five, then seven"); the .22 edit panel shows the rebbe's real message, so the note can be compared with it; the .25 storymap help asks "Scared fits a scary moment. Is anything in this letter scary?"; the .24 findall story says Yoel read the whole poem (its two right moves come from the middle); the 15-word sentences (.23 combine story, .24 findall story) are split; the .24 read-aloud photo is gone, as in the other four.

## Batch 5 (.26-.29), as built
"Read It 3 Times", pieces 16-19 (`texts/C45/C45.FL4.16`-`.19`), the last four lessons of the unit. Every lesson keeps batch 4's rules: the reader card worded differently and followed by a different hands-on step (storymap, dictation, parts, voice); read-aloud screens quote one continuous run of the piece (numbers as words: the voice kind cannot read digits) and carry no photo; a reader's real mistake to find and fix in Try it 1-3; at most 2 card-in-a-slot screens; new names Meir, Shimon, Nachum, Kalman.
| Id | Piece and skill | Style | Hook | Learn | Try it (first → last) | Real making |
|---|---|---|---|---|---|---|
| .26 | Twelve Seconds (play): the narrator steady, the climb building, the characters excited | levels | fact, no buttons (the 1903 flight photo) | read · storymap (a voice for each speaker) | dictation (the narrator's climb in scoops) → findall (Meir shouted every line; each line shows its speaker) → voice ("Go, go, go!" to "It's really flying!", 21 words) | storymap, dictation |
| .27 | If I Could Fly (poem): dreamy, faster in the wind, slow and soft to land | build | riddle, 3 buttons: "the first tiny light in the dusk sky" (The sun / A kite / The evening star) | read · dictation (the landing line, its commas as soft pauses) | organizer mountain (Start: dreamy / Rising: faster / Top: quick, strong / Down: slowing / End: soft and still) → edit (Shimon's reading notes: "Too fast!": calm → faster, Landing: louder → softer; "Start: soft and dreamy" is right) → voice ("Too fast!" to the landing, 28 words) | dictation, organizer |
| .28 | Fourteen Years (history talk): years in two parts, names clear, a stop at the big moment | teachback | mystery, no buttons (Brooklyn Bridge photo) | read · parts (in + struct + ion) | edit (Nachum read "John Robbing", "May two-four", "one-eight-eight-three") → voice ("He led twenty-one elephants" to "It held.", 24 words) → organizer compare ("Was it really strong enough?" / "It held.": how it ends, why) | parts, organizer |
| .29 | Bridges (poem): a soft beat, each bridge painted by the voice | discover | notice, no buttons (the stone arch photo: "What holds the heavy road up?") | read · label the arch photo (one round arch, heavy stones; extras cables, a simple beam) | findall (Kalman: some bridges lost their picture; three wrong moves, two right) → organizer compare (log, arch, long bridge × picture word, voice) → voice (the stone-arch stanza, the big moment) | label, organizer |
Unit checks for the batch: hook kinds fact → riddle → mystery → notice, buttons only in .27 (never two in a row); styles levels, build, teachback, discover (after .25 workshop); first Try it kinds dictation, organizer, edit, findall (after .25 storymap); voice last in .26, .27 and .29 and in the middle of .28; dictation in .26 and .27 only; no Who's right, no combine, no "someone copies it" edit.
- **Check-question fix:** `.27` q1 ("Which word is said twice?", not fluency) is now "Find the second line of the sled poem. How should it sound?" (Slow and steady / Faster and louder / Go up, like asking a question) in `src/CoreDataC45H5.html`; the rebbe's answer key there says so.
- **Which check question each part teaches.** .26: the narrator plain and steady (storymap, findall why, done), Calm and careful, giving advice (storymap: Orville's camera advice), climbing words build up (dictation why, voice). .27: the words tell the pace, "slow and steady" (edit notes), faster and louder (voice, mountain top), slow down and soften (learn dictation, edit, done). .28: years in two parts (edit, voice), a question to the crowd goes up and a short last sentence lands with a stop (compare chart). .29: light and friendly (findall right move), heavy words make a heavy voice (timeline why, label tell), the sing-song mistake (findall why).
- **Pictures:** the openings are library photos (first-airplane-flight-1903, crescent-moon-twilight-trees, brooklyn-bridge-stone-tower, s-u08-roman-stone-road); better scenes are ordered as G4-READ.FLU-11 to -14 in `docs/art-orders/QUEUE.md`.


### Batch 5 review (one fresh reviewer, master prompt 4.6) and the bored-boy test
Taken over at 02:10Z on 2026-12-01 from the earlier owner (quiet since 23:29). All 12 check answers right. First pass scores: .27 correct 1 (the riddle: the photo shows the moon, "The moon" a wrong button, the clue "I shine at dusk" fits it), .27 progression and taught-then-asked 2 (the read-aloud came before the pace map), .29 progression, thinking, mistakes, correct, visuals and variety 2 (no real big moment; a findall that contradicted itself; a timeline used as a sort). Read-aloud blocks of 31-40 words in .26, .27 and .28 (limit 30).
Fixed: .27 riddle "I am the first tiny light in the dusk sky" (fits the photo and the ordered painting) (The sun / A kite / The evening star); .27 Try it mountain → edit → voice (the mountain first so .27 and .28 do not both open with an edit), the voice from "Too fast!" (28 words), the edit's right note "Start: soft and dreamy." with the poem's first line in the panel, "Rising: faster"; .27 check Q1 answer "Calm and even, one step at a time" (it was the poem's own words "Slow and steady"; rebbe's key updated in src/CoreDataC45H5.html); .26 voice from "Go, go, go!" with the speaker switches in the story, the findall lines carry their speakers; .28 voice from "He led twenty-one elephants" (24 words), parts in + struct + ion, 🔭 for 📅 (the emoji showed a wrong date), compare "why" cards that do not answer themselves; .29 hook a no-button notice with the arch in view, learn 2 the label, Try it findall (no contradiction) → compare chart of the three bridges → the stone-arch stanza read aloud as the big moment.
Fix check (same reviewer): every item yes, no new wrong answer. Scores after the fixes:
| Point | .26 | .27 | .28 | .29 |
|---|---|---|---|---|
| Goal | 4 | 4 | 5 | 4 |
| Method | 4 | 3 | 4 | 4 |
| Progression | 4 | 4 | 4 | 4 |
| Thinking | 3 | 3 | 4 | 3 |
| Mistakes | 4 | 3 | 5 | 4 |
| Age and words | 3 | 3 | 3 | 4 |
| Taught then asked | 4 | 4 | 4 | 3 |
| Correct | 4 | 4 | 4 | 4 |
| Warm | 4 | 4 | 4 | 4 |
| Variety and making | 3 | 3 | 3 | 3 |
| Visuals | 4 | 3 | 4 | 4 |
| Simple | 4 | 3 | 4 | 3 |
| Fun | 3 | 3 | 4 | 3 |
What stays at 3, and why: words (Grade 4 boys meet propellers, narrator, Roebling, Chesapeake: names from the fixed passages); variety (every "Read It 3 Times" lesson keeps the same frame: the Reader, one skill, a read-aloud; .28 and .29 both have a compare chart, .27's mountain is close to .24's); simple (at 1366x768 the mountain and charts need a short scroll, a kit layout). Bored-boy list: the same lesson skeleton across 14 pieces; Show me is always three "How should it sound?" rows (fixed check lists in src/CoreDataC45*.html); edit with "Your fixes" in .19, .22, .25, .27, .28. Fixed in this batch: no "someone copies it" edit; voice now the last Try it where it is the big moment.
Checks: played as a TEST boy at 1366x768 and 390x844, all four mastered, 0 page errors; sheets looked at.
