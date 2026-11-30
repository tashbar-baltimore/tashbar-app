# G4 WRIT.PARA.L05 inventory (read-only research, 2026-11-30)

Source: working tree at e6021291 (= origin/main 07a542a9 + claim note; no diff in lesson files). Check questions and How-to boxes below were read from the LIVE page build (tests/lib/build.js kid page in Playwright, buildMission(id) phase 'check', TL_DO resolved the same way packs/HowToDo.html textFor() does: q-text match, then f, then skill s:, then item h). Three builds per id gave identical check sets: no GEN generator and no randomness in which check questions appear (only choice order / tile order is shuffled at runtime). For order items "Right" lists tiles in the correct order.

## Count: 21 ids exist, board says 16
- Ids WRIT.PARA.L05.01-.21 all exist. BOARD.md row G4-WRIT.PARA says "16 lessons, 9 of 16 Round 1".
- 16 = .06-.21 (the Core Growth W48 ids, src/CoreDataW48.js). The 9 "Round 1" = .06-.14 (each has a Round 1 new-shape transform IIFE that adds hook/learn/play and deletes do/your/ready). .15-.21 are old One Bite shape (do/your/ready). .01-.05 are the older pre-Core-Growth skills (Placement.js:102-109, CgIntent.html:422-426) and are not counted by the board, but they are the same set for the quality gate: tests/lib/obquality.js:114-115 groups a Round 2 set by id minus the last number (WRIT.PARA.L05), sorted by id.
- No lesson in this unit has style: anywhere. src/U_G4_WRIT_PARA.html does NOT exist (named in src/Units.js:17). No Round 2 version exists anywhere (only branches: origin/claude/claim-G4-WRIT.PARA, origin/claude/work-G4-WRIT.PARA-1 = HANDOFF.md only).
- None of the 21 is on tests/quality-baseline.json.

## Shape summary
| Id | Name | Std | Data file | Shape now |
|---|---|---|---|---|
| .01 | Smooth Moves / Road Sign Words | W.4.2c | QuestPage.html bank, rebuilt by packs/HowToDo3.html | old One Bite (OneBiteDataWrit.html:39: ready/watch/oops/ways) |
| .02 | How-To Hero | W.4.2a | QuestPage.html bank, rebuilt by HowToDo3.html | no One Bite (auto-lesson) |
| .03 | Story with Dialogue | W.4.3b | packs/ReadMore.html | no One Bite |
| .04 | Opinion Paragraph | W.4.1a | packs/ReadMore.html | no One Bite |
| .05 | Fix It Up | W.4.5 | packs/ReadMore.html | no One Bite |
| .06-.09 | Umbrella / Belongs / Say More / Tie It Up | W.4.2a,2a,2b,2e | src/CoreDataW481.html | Round 1 new shape (hook/learn/play, no style) |
| .10-.14 | Open the Scene / Then What? / Five-Senses / Show the Feeling / Story Ending | W.4.3a,3c,3d,3b,3e | src/CoreDataW486.html | Round 1 new shape |
| .15-.18 | Reason or Not? / Back It Up / Linking Words / Opinion Ending | W.4.1b,1b,1c,1d | src/CoreDataW4811.html | old One Bite (do/your/ready) |
| .19-.20 | Facts and Quotes / Expert Words | W.4.2b, 2d | src/CoreDataW4816.html | old One Bite |
| .21 | Answer from the Text | W.4.9 | src/CoreDataW4820.html | old One Bite |

CgIntent.html one-line intents exist only for .01-.05 (lines 422-426). For .06-.21 the objective is in src/CoreDataW48.js (lines 7-10, 28-32, 52-55, 77-78, 96). Core Growth lessons (.06-.21) all have 3 teach, 7 practice, 3 check, 3 re; checks are mc, mc, order (first o choice is right in the source).

## Boy's order (LANG ladder, plList_('LANG') after Core merge; Grade 4 writing L05)
1 .06 Umbrella · 2 .07 Belongs or Not? · 3 .08 Say More · 4 .01 Smooth Moves · 5 .09 Tie It Up · 6 .02 How-To Hero · 7 ESSAY.01 POW+WWW · 8 .10 Open the Scene · 9 .11 Then What? · 10 .03 Story with Dialogue · 11 .12 Five-Senses · 12 .13 Show the Feeling · 13 .14 Story Ending · 14 ESSAY.02 POW+TREE · 15 .04 Opinion Paragraph · 16 .15 Reason or Not? · 17 .16 Back It Up · 18 .17 Linking Words · 19 .18 Opinion Ending · 20 ESSAY.03 TIDE · 21 ESSAY.04 Group It · 22 ESSAY.05 Headings Help · 23 .19 Facts and Quotes · 24 .20 Expert Words · 25-27 RES.01-.03 · 28 ESSAY.06 ARMS · 29 ESSAY.07 COPS · 30 .21 Answer from the Text · 31 .05 Fix It Up.
W48 map units (docs/core-growth/W48-map.md:80-154): U1 Paragraph Power .06,.07,.08,.01,.09,.05 · U2 Real Stories ESSAY.01,.10,.11,.03,.12,.13,.14 · U3 My Opinion ESSAY.02,.04,.15,.16,.17,.18 · U4 Explain It ESSAY.03,.02,ESSAY.04,ESSAY.05,.19,.20 · U5 Little Researcher RES.01-.04, ESSAY.06,.07, .21. (Map puts .02 in U4 and .05 in U1; the live ladder puts .02 after .09 and .05 last.)

## Neighbours
- WRIT.ESSAY.L05.01-.07 exist (CoreDataW486/4811/4816/4820): .01 POW+WWW (Round 1 new shape, hook "notice"), .02 POW+TREE, .03 TIDE, .04 Group It, .05 Headings Help, .06 ARMS, .07 COPS (old shape). Row G4-WRIT.ESSAY is claimed (origin/claude/claim-G4-WRIT.ESSAY, session_01L63diatMaJeesyk41oo2L2); its HANDOFF (origin/claude/work-G4-WRIT.ESSAY-1) says it will build in src/U_G4_WRIT_ESSAY.html and differ from G3-WRIT.ESSAY (#820).
- WRIT.RES.L05.01-.03 exist (CoreDataW4820). WRIT.SENT.L05 does NOT exist (no id anywhere).
- Plans: docs/lesson-redesign/plans/ has no Grade 4 file (G2-* and G3-MATH.MEAS/PV/STAT, G3-READ.VOC only). Nearest: plans/G2-WRIT.PARA.md (+ src/U_G2_WRIT_PARA.html). No docs/visual-plans file for any G4 writing unit.
- Earlier reviews: docs/core-growth/reviews/R1-W48.md:23-31 (scores for .06-.14; fix notes :134-193), R2-W48.md (.15). BOARD-ROUND1.md:45 play-through of .07 (mastered, 0 errors).

## Per lesson

### WRIT.PARA.L05.01
- Name: Smooth Moves / "Road Sign Words" (bank name: Paragraph with transition words)
- Skill: Transition words (first, next, also, finally) that link the sentences of a paragraph. W.4.2c
- Data: Bank: src/QuestPage.html:1083 (WRIT bank; copy in src/MiddleSchoolPage.html:652), REBUILT at runtime by packs/HowToDo3.html:2331-2332 (TL_DEEP_WRIT45: BK teach/practice/check + DO how-to boxes). 3 teach, 10 practice, 3 check, 0 re.
- Shape: OLD One Bite: src/OneBiteDataWrit.html:39 (band E45; ready/watch/oops/ways/board; no do/your). Teacher Time: packs/KindsMore.html:8373 (TL_TEACH hook/big). No new shape, no style:.
- How-to source: TL_DO q-level from packs/HowToDo3.html:2332 (overrides older packs/HowToDo.html:2118). Alt how-to pc() patches for other L05.01 questions in packs/HowToDo2.html:7009-7013.
- Flags: #1 walks to the answer ("Trick: did the wobble cause the brace?" = cause/result -> As a result). #2 practically names it ("The other side." -> On the other hand). #3 is a write (min 50 words).
- Check questions (Show me):
```
1. [mc] Q: Transitions, on your own. "The shelf wobbled. ___, we added a brace."
   Choices: As a result / For example / However
   Right: As a result
   How (q): On Your Own! / Trick: did the wobble cause the brace? / Go: tap the word.
2. [mc] Q: Transitions, on your own. "Some boys walk to school. ___, others take the bus."
   Choices: On the other hand / As a result / First
   Right: On the other hand
   How (q): On Your Own! / Trick: some walk, others ride. The other side. / Go: tap the word.
3. [write] Q: Write a paragraph of at least 5 sentences about your morning routine. Use at least three transitions, such as first, next, then, after that or finally.
   Right: (written, min 50)
   How (q): Your Paragraph! / Trick: topic sentence, steps joined by order bridges, then a closing. / Sister: 'My morning has three parts. First... Next... Finally... That is how my day starts.' / Go: write it.
```

### WRIT.PARA.L05.02
- Name: How-To Hero (bank: Step-by-step how-to paragraph)
- Skill: How-to paragraph: steps in order with clear time words; then write one. W.4.2a
- Data: Bank: src/QuestPage.html:1102 (copy MiddleSchoolPage.html:672), REBUILT at runtime by packs/HowToDo3.html:2391-2392 (TL_DEEP_WRIT8). 3 teach, 10 practice, 3 check, 0 re.
- Shape: No One Bite entry at all (plays the old auto-lesson / Teacher Time: packs/KindsMore.html:8373 "Meet the Robot"). No style:.
- How-to source: TL_DO q-level from packs/HowToDo3.html:2392 (DO block). Older boxes: packs/HowToDo.html:2118, HowToDo2.html:7014-7021 (pc patches); KindsMore2.html:6185 tryFix.
- Flags: #1 and #2 boxes are generic ("use the move from the worked examples") - do not name the answer but give no method. #3 write.
- Check questions (Show me):
```
1. [order] Q: How-to, on your own. Put the steps in order to change a light bulb.
   Choices: tiles: Turn off the light. | Unscrew the old bulb. | Screw in the new bulb. | Turn the light on.
   Right: Turn off the light. | Unscrew the old bulb. | Screw in the new bulb. | Turn the light on. (correct=Turn off the light. Unscrew the old bulb. Screw in the new bulb. Turn the light on.)
   How (q): On Your Own! / Trick: use the move from the worked examples. / Go: tap it.
2. [mc] Q: How-to, on your own. Which step is clearest?
   Choices: Sand the edges until they feel smooth. / Do the sanding thing. / Sanding happens.
   Right: Sand the edges until they feel smooth.
   How (q): On Your Own! / Trick: use the move from the worked examples. / Go: tap it.
3. [write] Q: Write a how-to paragraph that teaches a skill you know, such as folding a paper airplane or setting the table for Shabbos. Give at least four steps in order.
   Right: (written, min 50)
   How (q): Your Turn to Write! / Trick: plan first: what are the parts this task asks for? / Sister: look back at the lesson's worked examples. / Your turn: check the three boxes under the task before you send it. / Go: write it.
```

### WRIT.PARA.L05.03
- Name: Story with Dialogue ("Talking Characters" in W48 map)
- Skill: Story with dialogue: exact words in quotation marks, a new line for each speaker. W.4.3b
- Data: Bank: packs/ReadMore.html:2449 (check: line 2463). Extra items/reps: ReadMore.html:6020-6029, KindsMore2.html:6385-6398 (practice reps). 3 teach, 14 practice, 3 check, 3 re.
- Shape: No One Bite entry (old auto-lesson; Teacher Time packs/KindsMore.html:8373 "Lights, places, read!"). No style:.
- How-to source: TL_DO q-level from packs/HowToDo.html:2127-2138 (skill s: at :2127); HowToDo2.html:7022-7023 pc patches.
- Flags: #1 ok (method, not answer). #2 "Look for a surprise word" points to "Suddenly" sentence (leads strongly). #3 "what do you learn about him" leads to "how Yechezkel feels" (mild).
- Check questions (Show me):
```
1. [mc] Q: Which sentence writes the dialogue correctly?
   Choices: "Please pass the salt," said Savta. / "Please pass the salt, said Savta. / Please pass the salt," said Savta.
   Right: "Please pass the salt," said Savta.
   How (q): Find the spoken words. / Check: a " before AND after them? / Check: the ! or , inside the closing "? / Tap the one that passes both.
   Hint h: Quotation marks go around the exact words, one pair before and one after. The comma sits inside the closing marks.
2. [mc] Q: In this story, which sentence is the problem?
   Text: "Yechezkel pedaled toward the yeshiva, his backpack bouncing. Suddenly his chain slipped off with a loud clank. "Not today!" he groaned. Mr. Katz, the crossing guard, knelt beside him, and together the"
   Choices: Suddenly his chain slipped off with a loud clank. / Yechezkel pedaled toward the yeshiva, his backpack bouncing. / Mr. Katz, the crossing guard, knelt beside him, and together they hooked the greasy chain back on.
   Right: Suddenly his chain slipped off with a loud clank.
   How (q): Read the story from start to end. / Ask: where does something go wrong? / Look for a surprise word. / Tap that sentence.
   Hint h: The problem is the thing that goes wrong. Look for a signal word like suddenly.
3. [mc] Q: Why did the writer add the words "Not today!" he groaned?
   Text: "Yechezkel pedaled toward the yeshiva, his backpack bouncing. Suddenly his chain slipped off with a loud clank. "Not today!" he groaned. Mr. Katz, the crossing guard, knelt beside him, and together the"
   Choices: They let us hear how Yechezkel feels. / They tell where the story happens. / They solve the problem.
   Right: They let us hear how Yechezkel feels.
   How (q): Act It Out! / Say "Not today!" the way Yechezkel would. / Ask: what do you learn about him from those words? / Tap it.
   Hint h: Dialogue lets the reader hear the character. Ask what those words show about Yechezkel at that moment.
```

### WRIT.PARA.L05.04
- Name: Opinion Paragraph ("Say What You Think" in W48 map)
- Skill: Opinion paragraph: opinion, reasons with examples, and a closing. W.4.1a
- Data: Bank: packs/ReadMore.html:2474 (check: line 2488; story WT5.garden). Practice reps: KindsMore2.html:554, 6401-6402; KindsMore3.html:1460. 3 teach, 14 practice, 3 check, 3 re.
- Shape: No One Bite entry (old auto-lesson; Teacher Time packs/KindsMore.html:8373 "OREO"). No style:.
- How-to source: TL_DO q-level from packs/HowToDo.html:2143-2155 (skill s: at :2143); HowToDo2.html:7024-7025.
- Flags: Check #2 at runtime is a "Tap every line where the answer after the arrow is right" board (spotall, chk:true) built from teach/check facts; bank source ReadMore.html:2490 was mc "Which is the strongest opinion sentence to start a paragraph?". #3 box ("Find the main words of the opinion ... Tap the choice that comes back to them") leads closely.
- Check questions (Show me):
```
1. [mc] Q: Which sentence is a reason, not an example?
   Text: "I think our yeshiva should plant a vegetable garden. First, a garden would teach us how food grows. For example, we could watch a tiny seed turn into a tomato plant. Second, working outside together b"
   Choices: Second, working outside together builds friendship. / When boys dig and water side by side, they help each other. / For example, we could watch a tiny seed turn into a tomato plant.
   Right: Second, working outside together builds friendship.
   How (q): Why or Show! / A reason tells why. An example shows it happening, like a little story. / Ask of each: does it tell why, or show it? / Tap it.
   Hint h: A reason tells why. An example shows the reason in action. Reasons often start with First, Second or Finally.
2. [spotall] Q: Tap every line where the answer after the arrow is right.
   Choices: What backs up each reason in an opinion paragraph? → a new opinion [✗] ; What backs up each reason in an opinion paragraph? → an example [✓] ; Which is the strongest opinion sentence to start a paragraph? → I believe our school should start a Mishnah club. [✓] ; Which is the strongest opinion sentence to start a paragraph? → Our school has many clubs. [✗]
   Right: What backs up each reason in an opinion paragraph? → an example ; Which is the strongest opinion sentence to start a paragraph? → I believe our school should start a Mishnah club.
   How (q): Read each line: the question, then the answer after the arrow. / Ask yourself: is that answer true? / Tap only the lines that are right. There can be more than one.
3. [mc] Q: Which closing fits this opinion? Every family should have a fire escape plan.
   Choices: For these reasons, every family should make a fire escape plan today. / Fires are very hot. / I like my family a lot.
   Right: For these reasons, every family should make a fire escape plan today.
   How (q): Find the main words of the opinion. / The closing must say them again. / Tap the choice that comes back to them.
   Hint h: The closing says the same opinion again in new words. Which one comes back to the fire escape plan?
```

### WRIT.PARA.L05.05
- Name: Fix It Up
- Skill: Fix it up in two steps: revise (ideas, order) then edit (spelling, punctuation). W.4.5
- Data: Bank: packs/ReadMore.html:2499 (check: line 2513). Extra: ReadMore.html:6030; practice reps KindsMore2.html:6405-6416. 3 teach, 12 practice, 3 check, 3 re.
- Shape: No One Bite entry (old auto-lesson; Teacher Time packs/KindsMore.html:8373 "two hats"). No style:.
- How-to source: TL_DO q-level from packs/HowToDo.html:2160-2172 (skill s: at :2160); HowToDo2.html:7026-7028.
- Flags: #1 walks to it ("Tap the change that is not a mistake fix" - only one choice is not). #2 names it ("Find the word that should mean it is ... needs an apostrophe. Tap it" -> Its). #3 ok-ish.
- Check questions (Show me):
```
1. [mc] Q: Which is a REVISING change, not an editing change?
   Choices: Joining two short sentences into one smooth sentence / Adding a period at the end / Fixing the spelling of a word
   Right: Joining two short sentences into one smooth sentence
   How (q): Editing fixes mistakes: periods, spelling, capitals. / Revising makes it better. / Tap the change that is not a mistake fix.
   Hint h: Editing fixes mistakes like periods and spelling. Revising makes the writing better, like making sentences flow.
2. [mc] Q: Which word in this sentence needs fixing?
   Text: "Its his favorite job of the week."
   Choices: Its / favorite / week
   Right: Its
   How (q): Read the sentence with it is in each spot. / Find the word that should mean it is. / That word needs an apostrophe. Tap it.
   Hint h: Read the sentence as it is his favorite job. When a word stands for two words, like it is, it needs an apostrophe. Which word is missing one?
3. [mc] Q: Which revised sentence uses a transition word to connect ideas?
   Choices: After that, he sweeps the floor. / He sweeps the floor. / The floor he sweeps.
   Right: After that, he sweeps the floor.
   How (q): Linking Words! / A linking word ties a sentence to the one before it, like a bridge. / Read how each one starts. Which tells how it connects? / Tap it.
   Hint h: Transition words like First, Next and After that link one idea to the next. Which sentence starts with one?
```

### WRIT.PARA.L05.06
- Name: Umbrella Sentence
- Skill: Write a topic sentence that covers every detail. W.4.2a
- Data: src/CoreDataW481.html:11 (LESSONS; check: line 34), Teacher Time :150, HOWTO s: :181, BITE :188, Round 1 transform :321-339.
- Shape: Round 1 new shape (no style:). Hook kind oddone; learn: sort, sort, who, tiles; play: sort, evidence, match, tiles.
- How-to source: skill-level s: in src/CoreDataW481.html:181 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box is the skill-level s: (same text on all 3 checks); last line "Pick the one that covers all of them" does not fit the just-right/too-small/too-big wording. Does not name answers. REVIEWS.md:201: .06/.07/.09 are close copies of Grade 2 WRIT.PARA.L03.04-.06.
- Check questions (Show me):
```
1. [mc] Q: Details: Tzvi Hirsch rakes the leaves. He bags them. He sweeps the walk. Topic sentence: “Fall is a busy season.” Is it just right, too small, or too big?
   Choices: too big / too small / just right
   Right: too big
   How (s): Read all the details first. / Ask: what do they have in common? / Too small covers one detail. Too big covers everything. / It must tell, not ask a question. / Pick the one that covers all of them.
   Hint h: Hold it over the 3 details. Covers all 3 and names who? Just right. Leaves some out? Too small. About everything? Too big.
2. [mc] Q: Details: Dovid oils the chain. He pumps the tires. He tightens the seat. Topic sentence: “Dovid gets his bike ready to ride.” Is it just right, too small, or too big?
   Choices: just right / too small / too big
   Right: just right
   How (s): Read all the details first. / Ask: what do they have in common? / Too small covers one detail. Too big covers everything. / It must tell, not ask a question. / Pick the one that covers all of them.
   Hint h: Does it cover all 3 details, only 1, or everything in the world?
3. [order] Q: Details: Avrumi waters the plants. He pulls the weeds. He picks the tomatoes. Build the umbrella sentence. Tap the tiles in order.
   Choices: tiles: Avrumi | takes care of | the | garden.
   Right: Avrumi | takes care of | the | garden. (correct=Avrumi takes care of the garden.)
   How (s): Read all the details first. / Ask: what do they have in common? / Too small covers one detail. Too big covers everything. / It must tell, not ask a question. / Pick the one that covers all of them.
   Hint h: Start with WHO. Then one phrase that covers all 3 jobs.
```

### WRIT.PARA.L05.07
- Name: Belongs or Not?
- Skill: Keep every detail on the topic and cut the one that wanders. W.4.2a
- Data: src/CoreDataW481.html:45 (LESSONS; check: line 68), Teacher Time :157, HOWTO s: :182, BITE :222, Round 1 transform :341-357.
- Shape: Round 1 new shape (no style:). Hook kind whatswrong; learn: match, sort, who; play: evidence, tiles, sort, order.
- How-to source: skill-level s: in src/CoreDataW481.html:182 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box generic s:, no answer named. CHECK 3 DEFECT (docs/core-growth/REVIEWS.md:175): order item has extra:["His science fair table is made of wood."] but the engine order kind ignores extra, so the "leave out the detail that wanders off" sentence is never shown; the 4 tiles are all correct.
- Check questions (Show me):
```
1. [mc] Q: Topic: Avrumi’s map shows three ways to get to shul. Detail: “The map is drawn in green ink.” Belongs, or wanders off?
   Choices: it wanders off / it belongs / it is the topic sentence
   Right: it wanders off
   How (s): Read the topic sentence: it is the umbrella. / Test each detail: does it tell about THAT? / Watch for the sneaky one: same person, wrong idea. / Cut the one that does not fit.
   Hint h: Watch for the sneaky one. It is about the map, but does it tell about the WAYS to shul?
2. [mc] Q: Topic: Dovid’s family moved to a new house. Detail: “The moving truck came at 8 o’clock.” Belongs, or wanders off?
   Choices: it belongs / it wanders off / it is the topic sentence
   Right: it belongs
   How (s): Read the topic sentence: it is the umbrella. / Test each detail: does it tell about THAT? / Watch for the sneaky one: same person, wrong idea. / Cut the one that does not fit.
   Hint h: Test it: does it tell about the MOVE?
3. [order] Q: Fix the paragraph: leave out the detail that wanders off. Tap the sentences that belong, in order.
   Choices: tiles: Dovid sets up his science fair table. | First, he spreads the cloth. | Next, he stands up his poster. | Last, he puts his robot in front.
   Right: Dovid sets up his science fair table. | First, he spreads the cloth. | Next, he stands up his poster. | Last, he puts his robot in front. (correct=Dovid sets up his science fair table. First, he spreads the cloth. Next, he stands up his poster. Last, he puts his robot in front.)
   How (s): Read the topic sentence: it is the umbrella. / Test each detail: does it tell about THAT? / Watch for the sneaky one: same person, wrong idea. / Cut the one that does not fit.
   Hint h: Topic sentence first. Then the order words. Watch for the sneaky one: it is about the table, but is it about SETTING IT UP?
```

### WRIT.PARA.L05.08
- Name: Say More
- Skill: Stretch a detail with an example or a fact. W.4.2b
- Data: src/CoreDataW481.html:79 (LESSONS; check: line 102), Teacher Time :164, HOWTO s: :183, BITE :254, Round 1 transform :359-379.
- Shape: Round 1 new shape (no style:). Hook kind challenge; learn: match, match, who, tiles; play: sort, tiles, sort, evidence.
- How-to source: skill-level s: in src/CoreDataW481.html:183 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box lines "An example starts with For example ... A fact starts with In fact, often with a number" map straight onto check 1 choices (a fact) and check 3 first tile (For example,). "Repeating it louder does not say more" maps onto check 2 (just says it again).
- Check questions (Show me):
```
1. [mc] Q: Detail: The shul library is big. Next sentence: “It has over 2,000 sefarim.” What does the next sentence add?
   Choices: a fact / an example / just says it again
   Right: a fact
   How (s): Ask: how do I know the detail is true? / An example starts with For example or For instance. / A fact starts with In fact, often with a number. / Repeating it louder does not say more.
   Hint h: A number or record you could check is a fact. One time it happened is an example.
2. [mc] Q: Detail: Mr. Halpern makes science fun. Next sentence: “Science is really, really fun with him.” What does the next sentence add?
   Choices: just says it again / an example / a fact
   Right: just says it again
   How (s): Ask: how do I know the detail is true? / An example starts with For example or For instance. / A fact starts with In fact, often with a number. / Repeating it louder does not say more.
   Hint h: Does it add anything new, or is it the detail again, louder?
3. [order] Q: Detail: Tzvi Hirsch’s Abba is a great baker. Build the sentence that says more. Tap the tiles in order.
   Choices: tiles: For example, | his challah | won the shul | bake-off.
   Right: For example, | his challah | won the shul | bake-off. (correct=For example, his challah won the shul bake-off.)
   How (s): Ask: how do I know the detail is true? / An example starts with For example or For instance. / A fact starts with In fact, often with a number. / Repeating it louder does not say more.
   Hint h: Start with the example words. Then WHAT. Then what it won.
```

### WRIT.PARA.L05.09
- Name: Tie It Up
- Skill: Write a closing sentence that says the big idea a new way. W.4.2e
- Data: src/CoreDataW481.html:113 (LESSONS; check: line 136), Teacher Time :171, HOWTO s: :184, BITE :285, Round 1 transform :381-397.
- Shape: Round 1 new shape (no style:). Hook kind riddle; learn: match, tiles, who, sort; play: sort, order, sort, tiles.
- How-to source: skill-level s: in src/CoreDataW481.html:184 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box s: lists the rule labels; "no new details" maps onto check 2 (new detail); "Closing words: ... In the end" = first tile of check 3.
- Check questions (Show me):
```
1. [mc] Q: Topic: Dovid’s family loves Sukkos. Closing: “All in all, Sukkos is the favorite Yom Tov in Dovid’s house.” Ties it up, copies, or new detail?
   Choices: ties it up / copies / new detail
   Right: ties it up
   How (s): Reread the topic sentence. / The closing says the big idea in NEW words. / No copying, no new details, and never just stop. / Closing words: All in all, That is why, In the end.
   Hint h: Same big idea in new words? It ties it up. Same words? It copies. Something new? A new detail.
2. [mc] Q: Topic: The Crew’s newsletter comes out every month. Closing: “The newsletter costs 50 cents.” Ties it up, copies, or new detail?
   Choices: new detail / ties it up / copies
   Right: new detail
   How (s): Reread the topic sentence. / The closing says the big idea in NEW words. / No copying, no new details, and never just stop. / Closing words: All in all, That is why, In the end.
   Hint h: Did the paragraph talk about the price? Or is it something new?
3. [order] Q: Topic: Avrumi’s maps help his friends. Build the closing sentence. Tap the tiles in order.
   Choices: tiles: In the end, | Avrumi’s friends | never | get lost.
   Right: In the end, | Avrumi’s friends | never | get lost. (correct=In the end, Avrumi’s friends never get lost.)
   How (s): Reread the topic sentence. / The closing says the big idea in NEW words. / No copying, no new details, and never just stop. / Closing words: All in all, That is why, In the end.
   Hint h: Start with the closing words. Then say the big idea a new way.
```

### WRIT.PARA.L05.10
- Name: Open the Scene
- Skill: Start a story with who, where and the problem. W.4.3a
- Data: src/CoreDataW486.html:43 (LESSONS; check: line 66), Teacher Time :221, HOWTO s: :259, BITE :299, Round 1 transform :484-499.
- Shape: Round 1 new shape (no style:). Hook kind wouldyou; learn: storymap, evidence, who; play: sort, tiles, sort, match.
- How-to source: skill-level s: in src/CoreDataW486.html:259 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Tell where he is" maps to check 1 (where); "No slow start" names check 2 answer (a slow start).
- Check questions (Show me):
```
1. [mc] Q: Opening: “In the shul kitchen, Binyamin held the tray. The kiddush cake had slid onto the floor.” What do the words “in the shul kitchen” tell?
   Choices: where / who / the problem
   Right: where
   How (s): Tell who the story is about. / Tell where he is. / Get to the problem fast: what goes wrong? / No slow start, and no announcing.
   Hint h: Is it a person, a place, or something that went wrong?
2. [mc] Q: Avrumi’s story begins: “I packed my bag. I zipped my coat. I walked to the corner.” What kind of opening is this?
   Choices: a slow start / jumps right in / an ending
   Right: a slow start
   How (s): Tell who the story is about. / Tell where he is. / Get to the problem fast: what goes wrong? / No slow start, and no announcing.
   Hint h: Is anything going wrong yet? Does the reader have to wait?
3. [order] Q: Build Dovid’s opening. Tap the sentences in order.
   Choices: tiles: Dovid stood in the school gym on the morning of the science fair. | His robot sat on the table, ready to go. | But when he pressed the button, nothing happened.
   Right: Dovid stood in the school gym on the morning of the science fair. | His robot sat on the table, ready to go. | But when he pressed the button, nothing happened. (correct=Dovid stood in the school gym on the morning of the science fair. His robot sat on the table, ready to go. But when he pressed the button, nothing happened.)
   How (s): Tell who the story is about. / Tell where he is. / Get to the problem fast: what goes wrong? / No slow start, and no announcing.
   Hint h: Who and where first. Then a detail about the scene. The problem comes last.
```

### WRIT.PARA.L05.11
- Name: Then What?
- Skill: Order story events with time words. W.4.3c
- Data: src/CoreDataW486.html:77 (LESSONS; check: line 100), Teacher Time :228, HOWTO s: :260, BITE :331, Round 1 transform :501-519.
- Shape: Round 1 new shape (no style:). Hook kind puzzle; learn: match, tiles, sort, who; play: sort, order, sort, tiles.
- How-to source: skill-level s: in src/CoreDataW486.html:260 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box NAMES answers: "Middle words: Next, After that" = check 1 answer (the middle); "Surprise words: Just then" = check 2 answer. REVIEWS.md:204: uses Gr 1-2 time words.
- Check questions (Show me):
```
1. [mc] Q: Yehuda’s story: he loses his esrog box, he searches the house, and he finds it. Where in the story do the words “After that,” belong?
   Choices: the middle / the beginning / the end
   Right: the middle
   How (s): Beginning words: First, One morning. / Middle words: Next, After that, Later. / Surprise words: Just then, Suddenly. End words: Finally, In the end. / How much time? Meanwhile (same time), A moment later (short), Three weeks later (long). / Never and then, and then.
   Hint h: Does the word start a story, keep it moving, or wrap it up?
2. [mc] Q: Dovid is flying his kite in the park. All at once, a gust of wind snaps the string. Which time word fits that moment?
   Choices: Just then, / First, / In the end,
   Right: Just then,
   How (s): Beginning words: First, One morning. / Middle words: Next, After that, Later. / Surprise words: Just then, Suddenly. End words: Finally, In the end. / How much time? Meanwhile (same time), A moment later (short), Three weeks later (long). / Never and then, and then.
   Hint h: Is this the start, a sudden surprise, or the wrap-up?
3. [order] Q: Put Avrumi’s story in order. Tap the sentences in order.
   Choices: tiles: First, Avrumi drew a map for the Chanukah party. | Next, he hung it by the shul door. | Just then, a guest knocked it down. | In the end, he taped it up higher.
   Right: First, Avrumi drew a map for the Chanukah party. | Next, he hung it by the shul door. | Just then, a guest knocked it down. | In the end, he taped it up higher. (correct=First, Avrumi drew a map for the Chanukah party. Next, he hung it by the shul door. Just then, a guest knocked it down. In the end, he taped it up higher.)
   How (s): Beginning words: First, One morning. / Middle words: Next, After that, Later. / Surprise words: Just then, Suddenly. End words: Finally, In the end. / How much time? Meanwhile (same time), A moment later (short), Three weeks later (long). / Never and then, and then.
   Hint h: Beginning word first. Then the middle words, with the surprise. The end word goes last.
```

### WRIT.PARA.L05.12
- Name: Five-Senses Camera
- Skill: Add details the reader can see, hear, smell, taste and touch. W.4.3d
- Data: src/CoreDataW486.html:111 (LESSONS; check: line 134), Teacher Time :235, HOWTO s: :261, BITE :363, Round 1 transform :521-535.
- Shape: Round 1 new shape (no style:). Hook kind mystery; learn: sort, match, who; play: evidence, tiles, sort, match, sort.
- How-to source: skill-level s: in src/CoreDataW486.html:261 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Ears hear" -> check 1 (hear); "Swap vague words like nice" names check 2 answer (vague).
- Check questions (Show me):
```
1. [mc] Q: Which sense does this detail use: “The kettle whistled in the kitchen.”?
   Choices: hear / see / smell
   Right: hear
   How (s): Stand in the scene in your head. / Ask: what do I see, hear, smell, taste, touch? / Ears hear, nose smells, hands touch. / Swap vague words like nice or good for a sense detail.
   Hint h: Would you know it with your eyes, your ears, or your nose?
2. [mc] Q: Dovid writes: “The science fair was nice.” Mr. Halpern says it is not a sense detail. What is it?
   Choices: vague / smell / touch
   Right: vague
   How (s): Stand in the scene in your head. / Ask: what do I see, hear, smell, taste, touch? / Ears hear, nose smells, hands touch. / Swap vague words like nice or good for a sense detail.
   Hint h: Can the reader see, hear or feel “nice”?
3. [order] Q: Build a sense detail for a fall morning. Tap the tiles in order.
   Choices: tiles: The leaves | crunched | under | his sneakers.
   Right: The leaves | crunched | under | his sneakers. (correct=The leaves crunched under his sneakers.)
   How (s): Stand in the scene in your head. / Ask: what do I see, hear, smell, taste, touch? / Ears hear, nose smells, hands touch. / Swap vague words like nice or good for a sense detail.
   Hint h: Start with WHAT. Then the sound. Then WHERE.
```

### WRIT.PARA.L05.13
- Name: Show the Feeling
- Skill: Show a feeling with actions, face and words, not just a feeling word. W.4.3b
- Data: src/CoreDataW486.html:145 (LESSONS; check: line 168), Teacher Time :242, HOWTO s: :262, BITE :395, Round 1 transform :537-553.
- Shape: Round 1 new shape (no style:). Hook kind secret; learn: sort, match, who, tiles; play: sort, evidence, sort, tiles.
- How-to source: skill-level s: in src/CoreDataW486.html:262 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Or face: eyes, mouth, cheeks" -> check 2 (cheeks -> face) named; check 1 maps to "show it with actions".
- Check questions (Show me):
```
1. [mc] Q: Nosson is new in class, and Rabbi Feldman calls on him to read aloud. “Nosson’s voice shook, and he gripped the edge of his desk.” Does this sentence show the feeling or tell it?
   Choices: shows the feeling / tells the feeling / has no feeling
   Right: shows the feeling
   How (s): Find the feeling word and cross it out. / Show it with actions: what his body does. / Or face: eyes, mouth, cheeks. Or words: what he says. / Let the reader figure out the feeling.
   Hint h: Is there a feeling word? Or do you see what his body and voice do?
2. [mc] Q: Binyamin’s story: “Binyamin smiled so wide his cheeks hurt.” Which way does it show the feeling?
   Choices: face / words / actions
   Right: face
   How (s): Find the feeling word and cross it out. / Show it with actions: what his body does. / Or face: eyes, mouth, cheeks. Or words: what he says. / Let the reader figure out the feeling.
   Hint h: Which part of him does the sentence tell about?
3. [order] Q: Show that Binyamin is proud. Build the sentence. Tap the tiles in order.
   Choices: tiles: Binyamin | stood tall | and showed Zeidy | his trophy.
   Right: Binyamin | stood tall | and showed Zeidy | his trophy. (correct=Binyamin stood tall and showed Zeidy his trophy.)
   How (s): Find the feeling word and cross it out. / Show it with actions: what his body does. / Or face: eyes, mouth, cheeks. Or words: what he says. / Let the reader figure out the feeling.
   Hint h: Start with WHO. Then what his body does. Then what he shows.
```

### WRIT.PARA.L05.14
- Name: Story Ending
- Skill: End a story with how it worked out and what the character learned. W.4.3e
- Data: src/CoreDataW486.html:179 (LESSONS; check: line 202), Teacher Time :249, HOWTO s: :263, BITE :426, Round 1 transform :555-569.
- Shape: Round 1 new shape (no style:). Hook kind predict; learn: storymap, tiles, who; play: sort, evidence, sort, tiles.
- How-to source: skill-level s: in src/CoreDataW486.html:263 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Save what he learned for the last line" -> check 1 (what he learned); "No sudden stop" -> check 2 (just stops); box gives check 3 order (worked out, felt, learned).
- Check questions (Show me):
```
1. [mc] Q: Binyamin’s chess story ends: “From that day on, Binyamin knew that every loss teaches you something.” What does the last line tell?
   Choices: what he learned / how it worked out / how he felt
   Right: what he learned
   How (s): First tell how the problem worked out. / Then show how he felt. / Save what he learned for the last line. / No sudden stop, and no new problem.
   Hint h: Is it about the problem, his feeling, or a lesson he keeps?
2. [mc] Q: Avrumi’s story about the Purim snowstorm ends: “Then everyone went to sleep. The end.” What kind of ending is it?
   Choices: just stops / new problem / good ending
   Right: just stops
   How (s): First tell how the problem worked out. / Then show how he felt. / Save what he learned for the last line. / No sudden stop, and no new problem.
   Hint h: Does the reader find out how it worked out? Does something new go wrong?
3. [order] Q: Build Yehuda’s ending. He lost Abba’s key to the shul. Tap the sentences in order.
   Choices: tiles: In the end, the key was hiding in his own coat pocket. | Yehuda laughed and opened the shul door. | He learned to look closely before worrying.
   Right: In the end, the key was hiding in his own coat pocket. | Yehuda laughed and opened the shul door. | He learned to look closely before worrying. (correct=In the end, the key was hiding in his own coat pocket. Yehuda laughed and opened the shul door. He learned to look closely before worrying.)
   How (s): First tell how the problem worked out. / Then show how he felt. / Save what he learned for the last line. / No sudden stop, and no new problem.
   Hint h: How it worked out first. Then how he felt. What he learned goes last.
```

### WRIT.PARA.L05.15
- Name: Reason or Not?
- Skill: Tell a real reason from a feeling or "everyone wants it". W.4.1b
- Data: src/CoreDataW4811.html:43 (LESSONS; check: line 67), Teacher Time :188, HOWTO s: :219, BITE :258.
- Shape: OLD One Bite (do: sort, tiles; your: match, sort, tiles, match, sort, ready). No hook/learn/play.
- How-to source: skill-level s: in src/CoreDataW4811.html:219 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Like, love, fun, best ... not a reason" walks check 1 (coolest -> only a feeling). Old shape (do/your/ready).
- Check questions (Show me):
```
1. [mc] Q: Yehuda thinks the class should have a reading corner. He writes: “Because reading corners are the coolest.” What is this?
   Choices: only a feeling / a real reason / off topic
   Right: only a feeling
   How (s): Read the reason. / Ask: “Why is that good for the class?” / Like, love, fun, best, “everyone wants it”: not a reason. / True, but not about why: off topic.
   Hint h: Ask: why is that good for the class? Does the sentence answer that?
2. [mc] Q: Yehuda’s next reason: “A quiet corner helps boys read longer.” What is this?
   Choices: a real reason / only a feeling / off topic
   Right: a real reason
   How (s): Read the reason. / Ask: “Why is that good for the class?” / Like, love, fun, best, “everyone wants it”: not a reason. / True, but not about why: off topic.
   Hint h: Does it tell why the corner is good for the class?
3. [order] Q: Binyamin wants a chess club. Build his real reason. Tap the tiles in order.
   Choices: tiles: Our class should | start a chess club | because chess teaches us | to keep trying.
   Right: Our class should | start a chess club | because chess teaches us | to keep trying. (correct=Our class should start a chess club because chess teaches us to keep trying.)
   How (s): Read the reason. / Ask: “Why is that good for the class?” / Like, love, fun, best, “everyone wants it”: not a reason. / True, but not about why: off topic.
   Hint h: Start with the opinion. Then because. Then the reason that helps the class.
```

### WRIT.PARA.L05.16
- Name: Back It Up
- Skill: Back up a reason with proof that fits that reason. W.4.1b
- Data: src/CoreDataW4811.html:78 (LESSONS; check: line 101), Teacher Time :195, HOWTO s: :220, BITE :292.
- Shape: OLD One Bite (do: match, sort; your: tiles, sort, match, tiles, sort, ready). No hook/learn/play.
- How-to source: skill-level s: in src/CoreDataW4811.html:220 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "The proof must match that reason, not another one" maps to check 2 (wrong reason). Old shape.
- Check questions (Show me):
```
1. [mc] Q: Yehuda wants a class reading corner. Reason: a quiet corner helps boys read longer. Proof: “In the quiet library last month, boys read for 30 minutes, not 10.” What is the proof?
   Choices: good proof / a feeling or a guess / wrong reason
   Right: good proof
   How (s): Read your reason. / Ask Yehuda’s question: “But how do we know?” / A fact can be checked. A detail tells what you will see or do. / The proof must match that reason, not another one.
   Hint h: Does it match the reason? Could you check it?
2. [mc] Q: Binyamin wants a chess club. Reason: chess teaches us to keep trying. Proof: “A chess set costs only $10.” What is the proof?
   Choices: wrong reason / good proof / a feeling or a guess
   Right: wrong reason
   How (s): Read your reason. / Ask Yehuda’s question: “But how do we know?” / A fact can be checked. A detail tells what you will see or do. / The proof must match that reason, not another one.
   Hint h: It is a true fact. But does it prove THIS reason?
3. [order] Q: Build Avrumi’s reason with its proof. Tap the sentences in order.
   Choices: tiles: I think our shul needs a map of Glen Avenue. | First, guests could find their way. | For example, three guests got lost last Shabbos.
   Right: I think our shul needs a map of Glen Avenue. | First, guests could find their way. | For example, three guests got lost last Shabbos. (correct=I think our shul needs a map of Glen Avenue. First, guests could find their way. For example, three guests got lost last Shabbos.)
   How (s): Read your reason. / Ask Yehuda’s question: “But how do we know?” / A fact can be checked. A detail tells what you will see or do. / The proof must match that reason, not another one.
   Hint h: The opinion comes first. Then the reason. The proof comes right after the reason it backs up.
```

### WRIT.PARA.L05.17
- Name: Linking Words
- Skill: Join opinion, reasons and proof with the right linking word. W.4.1c
- Data: src/CoreDataW4811.html:112 (LESSONS; check: line 135), Teacher Time :202, HOWTO s: :221, BITE :326.
- Shape: OLD One Bite (do: sort, match; your: tiles, sort, match, tiles, sort, ready). No hook/learn/play.
- How-to source: skill-level s: in src/CoreDataW4811.html:221 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box NAMES answers: "Bring in proof: For instance" (check 1), "Join the opinion and a reason: because, in order to" + "After in order to, put an action word" (check 2). Old shape.
- Check questions (Show me):
```
1. [mc] Q: Mr. Halpern asks if the class should build a weather station. Dovid writes: “We should build one because we would learn to read the weather. ___ each morning we would read the rain gauge and write the number on a chart.” Which linking word fits?
   Choices: For instance, / In addition, / because
   Right: For instance,
   How (s): Ask: what job does this sentence do? / Join the opinion and a reason: because, in order to. / Add the next reason: In addition, Also. Bring in proof: For instance. / After in order to, put an action word.
   Hint h: Is it a new reason, or a detail that shows exactly how we would learn the weather?
2. [mc] Q: Binyamin writes: “Our class should start a chess club ___ learn to keep trying when we lose.” Which linking word fits?
   Choices: in order to / For instance, / In addition,
   Right: in order to
   How (s): Ask: what job does this sentence do? / Join the opinion and a reason: because, in order to. / Add the next reason: In addition, Also. Bring in proof: For instance. / After in order to, put an action word.
   Hint h: What comes right after the blank: an action word, or a whole new sentence?
3. [order] Q: Glue Tzvi Hirsch’s paragraph about baking challah together. Tap the sentences in order.
   Choices: tiles: I think our class should bake challah for Shabbos. | First, we would learn a real skill. | For instance, we would braid the dough ourselves. | In addition, we could give challos to families.
   Right: I think our class should bake challah for Shabbos. | First, we would learn a real skill. | For instance, we would braid the dough ourselves. | In addition, we could give challos to families. (correct=I think our class should bake challah for Shabbos. First, we would learn a real skill. For instance, we would braid the dough ourselves. In addition, we could give challos to families.)
   How (s): Ask: what job does this sentence do? / Join the opinion and a reason: because, in order to. / Add the next reason: In addition, Also. Bring in proof: For instance. / After in order to, put an action word.
   Hint h: The opinion comes first. The proof comes right after its reason. In addition brings the next reason.
```

### WRIT.PARA.L05.18
- Name: Opinion Ending
- Skill: End an opinion piece: the opinion again, then a polite push. W.4.1d
- Data: src/CoreDataW4811.html:146 (LESSONS; check: line 169), Teacher Time :209, HOWTO s: :222, BITE :359.
- Shape: OLD One Bite (do: sort, tiles; your: match, sort, tiles, match, sort, ready). No hook/learn/play.
- How-to source: skill-level s: in src/CoreDataW4811.html:222 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Stay on your side" -> check 2 (switches sides); box order "opinion again ... Then push" matches check 3. REVIEWS.md:49: check 3 has two right orders (L06.12 keys the other one right). Old shape.
- Check questions (Show me):
```
1. [mc] Q: Avrumi wants a crosswalk by the shul. His ending: “That is why Glen Avenue needs a crosswalk. Please ask the city for one today!” What kind of ending is it?
   Choices: strong ending / switches sides / no push
   Right: strong ending
   How (s): Say your opinion again in new words: For all these reasons, or That is why. / Then push: So please … or Let’s … / Stay on your side to the very end. / No new reason in the ending.
   Hint h: Does it say the opinion again? Does it stay on one side? Does it push?
2. [mc] Q: Binyamin wants a chess club. His ending: “For all these reasons, sign up for chess club! But a drawing club would be good too.” What is wrong?
   Choices: switches sides / no push / strong ending
   Right: switches sides
   How (s): Say your opinion again in new words: For all these reasons, or That is why. / Then push: So please … or Let’s … / Stay on your side to the very end. / No new reason in the ending.
   Hint h: Read the last sentence. Which side is it on?
3. [order] Q: Build Yehuda’s ending for a class reading corner. Tap the sentences in order.
   Choices: tiles: A quiet corner helps us read longer and share more books. | For all these reasons, our class needs a reading corner. | So please help us set it up this week, Rabbi Feldman!
   Right: A quiet corner helps us read longer and share more books. | For all these reasons, our class needs a reading corner. | So please help us set it up this week, Rabbi Feldman! (correct=A quiet corner helps us read longer and share more books. For all these reasons, our class needs a reading corner. So please help us set it up this week, Rabbi Feldman!)
   How (s): Say your opinion again in new words: For all these reasons, or That is why. / Then push: So please … or Let’s … / Stay on your side to the very end. / No new reason in the ending.
   Hint h: Name the reasons again first. “For all these reasons” points back to them. The push comes last.
```

### WRIT.PARA.L05.19
- Name: Facts and Quotes
- Skill: Develop a topic with a fact and an expert's exact words, and say who said them. W.4.2b
- Data: src/CoreDataW4816.html:111 (LESSONS; check: line 133), Teacher Time :200, HOWTO s: :219, BITE :324.
- Shape: OLD One Bite (do: sort, tiles; your: match, sort, tiles, match, sort, ready). No hook/learn/play.
- How-to source: skill-level s: in src/CoreDataW4816.html:219 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box shows the quote pattern "says Mr. Gold, the baker" = model for check 3 (sister example). Old shape.
- Check questions (Show me):
```
1. [mc] Q: Dovid writes about the class weather station: “It rained 2 inches last Tuesday.” What kind of sentence is it?
   Choices: A fact / A feeling / A quote with who said it
   Right: A fact
   How (s): Add a fact you can check: a number, a date or a name. / Find an expert: who knows this from his work or his learning? / Put his exact words inside quotation marks. / Then tell who said it: says Mr. Gold, the baker.
   Hint h: Does it have a number you can check, an expert’s words, or what someone likes?
2. [mc] Q: Binyamin writes about chess: “Think three moves ahead,” says Zeidy Yusupov, who has played chess for 50 years. What is this?
   Choices: A quote with who said it / A feeling / A fact with a date
   Right: A quote with who said it
   How (s): Add a fact you can check: a number, a date or a name. / Find an expert: who knows this from his work or his learning? / Put his exact words inside quotation marks. / Then tell who said it: says Mr. Gold, the baker.
   Hint h: Look for quotation marks and a name.
3. [order] Q: Build Avrumi’s sentence with a quote. Tap the tiles in order.
   Choices: tiles: “A sofer checks | every letter,” | says Mr. Katz, | a sofer.
   Right: “A sofer checks | every letter,” | says Mr. Katz, | a sofer. (correct=“A sofer checks every letter,” says Mr. Katz, a sofer.)
   How (s): Add a fact you can check: a number, a date or a name. / Find an expert: who knows this from his work or his learning? / Put his exact words inside quotation marks. / Then tell who said it: says Mr. Gold, the baker.
   Hint h: The expert’s exact words go inside the quotation marks. Then say who said it, and his job.
```

### WRIT.PARA.L05.20
- Name: Expert Words
- Skill: Use the exact topic word, not thing or stuff. W.4.2d
- Data: src/CoreDataW4816.html:144 (LESSONS; check: line 167), Teacher Time :207, HOWTO s: :220, BITE :357.
- Shape: OLD One Bite (do: sort, match; your: tiles, sort, match, tiles, sort, ready). No hook/learn/play.
- How-to source: skill-level s: in src/CoreDataW4816.html:220 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Hunt for thing, stuff" -> check 1 (Thing word). Old shape.
- Check questions (Show me):
```
1. [mc] Q: Dovid writes about the weather station: “The thing on the roof shows where the wind blows.” What kind of word is “the thing”?
   Choices: Thing word / Exact word / Wrong word
   Right: Thing word
   How (s): Read your sentence. Hunt for thing, stuff and an unclear it. / Ask: what exactly do I mean? / Swap in the exact topic word: the mixer, the yeast, the oven. / Check that the word names exactly what you mean.
   Hint h: Does it name exactly what Dovid means?
2. [mc] Q: Avrumi writes about his Abba’s work: “A sofer writes on the klaf with a feather quill.” What kind of word is “klaf”?
   Choices: Exact word / Thing word / Wrong word
   Right: Exact word
   How (s): Read your sentence. Hunt for thing, stuff and an unclear it. / Ask: what exactly do I mean? / Swap in the exact topic word: the mixer, the yeast, the oven. / Check that the word names exactly what you mean.
   Hint h: Is it the real name of what a sofer writes on?
3. [order] Q: Binyamin wrote: “Zeidy cooks the stuff in the big pot thing.” Fix it with exact words. Tap the tiles in order.
   Choices: tiles: Zeidy cooks | the rice | and carrots | in a kazan.
   Right: Zeidy cooks | the rice | and carrots | in a kazan. (correct=Zeidy cooks the rice and carrots in a kazan.)
   How (s): Read your sentence. Hunt for thing, stuff and an unclear it. / Ask: what exactly do I mean? / Swap in the exact topic word: the mixer, the yeast, the oven. / Check that the word names exactly what you mean.
   Hint h: Swap the stuff for what he cooks. Swap the big pot thing for the pot’s real name: a kazan is the big pot for plov.
```

### WRIT.PARA.L05.21
- Name: Answer from the Text
- Skill: Answer a question about a text with a detail from it. W.4.9
- Data: src/CoreDataW4820.html:179 (LESSONS; check: line 202), Teacher Time :249, HOWTO s: :263, BITE :431.
- Shape: OLD One Bite (do: sort, match; your: tiles, sort, match, tiles, sort, ready). No hook/learn/play.
- How-to source: skill-level s: in src/CoreDataW4820.html:263 (no per-question q: boxes; the same box shows on all 3 checks). Item h: is the slip hint.
- Flags: Box "Find the sentence in the text ... No guesses" maps onto checks 1-2. Text for all 3 checks is inline in check 1 (tugboat, 2 sentences). Old shape.
- Check questions (Show me):
```
1. [mc] Q: Text: “A tugboat is small but strong. It pushes big ships into their place at the dock.” Question: What does a tugboat do? Binyamin answers: “It pushes big ships into their place at the dock.” What kind of answer is it?
   Choices: Answers from the text / Guess, not from the text / Detail does not answer
   Right: Answers from the text
   How (s): Read the question: what does it ask? / Find the sentence in the text that answers it. / Turn the question around into a full sentence. / Add the detail from the text. No guesses.
   Hint h: Is his answer in the text? Does it tell what a tugboat does?
2. [mc] Q: Same tugboat text. Same question: What does a tugboat do? Dovid answers: “I think tugboats carry fish.” What kind of answer is it?
   Choices: Guess, not from the text / Answers from the text / Detail does not answer
   Right: Guess, not from the text
   How (s): Read the question: what does it ask? / Find the sentence in the text that answers it. / Turn the question around into a full sentence. / Add the detail from the text. No guesses.
   Hint h: Look for fish in the text. Is it there?
3. [order] Q: Same tugboat text. Question: What does a tugboat do? Build Yehuda’s answer. Tap the tiles in order.
   Choices: tiles: A tugboat | pushes big ships | into their place | at the dock.
   Right: A tugboat | pushes big ships | into their place | at the dock. (correct=A tugboat pushes big ships into their place at the dock.)
   How (s): Read the question: what does it ask? / Find the sentence in the text that answers it. / Turn the question around into a full sentence. / Add the detail from the text. No guesses.
   Hint h: Turn the question around: A tugboat… Then the detail from the text.
```
