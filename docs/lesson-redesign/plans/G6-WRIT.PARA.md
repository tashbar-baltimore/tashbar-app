# G6-WRIT.PARA: Grade 6 paragraphs (WRIT.PARA.L07.01-.10), Round 2 unit plan (master prompt 5)

**What the HoS asked for, in his words:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**One-line check for batch 1:** a Grade 6 boy builds an argument paragraph one skill at a time (glue words, a formal voice, a strong close), then signals a flashback in a story, and in every lesson he revises a real Beacon paragraph with that one skill.

- **File:** `src/U_G6_WRIT_PARA.html`. The Round 1 versions (.01-.03 in `src/CoreDataW483.html`, .04 in `src/CoreDataW488.html`) stay and are replaced; what was good in them (the Beacon newsroom cast, the "However" trap, the three closing jobs, Gavriel's cracked camera) is reused.
- **Standards:** W.6.1c (.01), W.6.1d (.02), W.6.1e (.03), W.6.3c (.04).
- **The ladder (boy's order, `src/SkillFlowData.js`):** WRIT.PARA.L06.11 (because, so, therefore) -> **.01** glue words -> **.02** formal voice -> **.03** close the case (also on WRIT.PARA.L06.12, ending that pushes) ... WRIT.PARA.L06.06 (time jumps) -> **.04** flashback and back. In the boy's order two essay lessons (WRIT.ESSAY.L07.05, .06) sit between .03 and .04; .04 builds straight on the Grade 5 time-jump skill.
- **Flow:** all four `flow:'explicit'` (review, I do, we do, you do, check). No puzzle opening in batch 1 (Grades 6-8 may use one in up to half the unit: later batches may).
- **Pictures:** all from the library, none ordered: w48-glue-words, coats-on-hangers-rail, w48-g8u1-opener, garden-with-wooden-fence, w48-formal-voice, simple-sandwich-lunch, core-t-workshop, core-math-frac0401-today, w48-close-case, bicycle-at-rack, core-w13-letter-today, core-math-ops0502-today, w48-beacon-cast, w48-g7u1-opener. The edit screens (the big moments) carry their scene in the story line and no picture, so the whole paragraph fits at 1366x768 (as in G6-LANG.USE).
- **Unit rules kept in view for later batches:** "Who's right?" is in .01 and .03 (never two lessons in a row, at most half the unit); `order` only in .03 (at most a third of the unit); no lesson ends on a write; no "What's wrong?" opening yet; no mistake-sort (`mis:true`).

## Check questions (read before planning; fixed lists, the first choice right)
- **.01:** "The school bought new chairs. ___, the boys sit up straighter." What should the glue show? (a result) · "Chess teaches patience. ___, it teaches planning." What should the glue do? (add a reason) · tiles: The garden works. / For instance, / it grew / 40 tomatoes.
- **.02:** "The new library has a lot of good stuff in it." Which word makes it informal? (stuff) · "The evidence shows that students need more time to eat." formal or informal? (formal) · tiles: Therefore, / our class / requests / a longer recess.
- **.03:** "But maybe typing is not that important after all." (weakens the claim) · "For these reasons, a Shabbos shiur would give boys a place to learn ..." (follows from the argument) · order: claim, strongest reason, action, with the extra "Also, the school needs new lockers." left out.
- **.04:** which sentence brings the reader back to the present (Now Eli stepped up to the podium.) · "The week before, Akiva had argued with the printer." moves the story (back in time) · tiles: Two days earlier, / Gavriel / had tested / the new camera.
- **Fairness:** every check question has one defensible answer and nothing on the page gives it; none was unfair. **Help boxes:** the lessons had only the general steps; all 12 check questions now get their own "How to do it" box (unit file `HOW`): 2-3 steps and a worked example on other words, never naming the answer.

## WRIT.PARA.L07.01 Glue Words (style `build`)
- **SKILL:** I can join my ideas with glue words that fit.
- **BUILDS ON:** WRIT.PARA.L06.11 (Because, So, Therefore: link a reason to its result).
- **READY WHEN:** he decides how two ideas connect (one more reason, a result, proof) and picks glue for that job; he builds claim + proof glue + proof.

| # | Screen | What he sees and does | Teaches check |
|---|---|---|---|
| 1 | Hook (`puzzle`, w48-glue-words) | "We collected 200 cans. ___, ten families ate." One glue word is missing. Which glue word fits the gap? [As a result,] [However,] [For example,] -> "*As a result*! The families ate *because of* the cans." | 1 |
| 2 | Try it 1, REVIEW (cloze, coats) | "The shul's heater broke on a cold Shabbos morning." "The heater broke, ___ the men wore their coats." [so] [because] [but]. NOW: "Pick the word that links the cause to its result." How: Find the cause: what happened first? / Like this: "It rained, so the game moved inside." | 1 |
| 3 | I do 1 (tiles model) | "Akiva joins two ideas. Step 1: how do they *connect*? The old news came from the late paper: a result." The paper came late. / **As a result,** / boys read old news. | 1 |
| 4 | I do 2 (table model) | "Step 2: pick *glue* for that *job*. Each job has its own glue." Add one more reason: In addition, / Furthermore, · Show a result: **As a result, / Consequently,** · Point to proof: For example, / For instance, | 1, 2, 3 |
| 5 | Who's right? | "The bell rang. ___, the boys lined up." Dovid: However, · Shimon: As a result, -> "*However* turns the other way. Lining up is a *result*." | 1 |
| 6 | Teach it back (write) | "Your chavrusa wrote "It rained. However, the trip was cancelled." Teach him the fix." NOW: "Write the two steps for your chavrusa." One good way: "The rain caused it, so it is a result. Swap However for As a result." | 1 |
| 7 | Try it 2, WE DO (tiles, w48-g8u1-opener) | "Eli wants a weekly Beacon. He needs proof for his claim." The Beacon helps boys. / For example, / fifty boys read / every issue. (extra: However, As a result,). NOW: "Build Eli's claim, then the glue, then the proof." | 3 |
| 8 | Try it 3, YOU DO (write, garden) | "Yoni has two reasons for a school garden." Reason 1: A garden teaches science. Reason 2: Its vegetables can help Tomchei Shabbos. NOW: "Write reason 2 with glue that adds a reason." Result or proof glue is caught with a tip. | 2 |
| 9 | Try it 4, BIG MOMENT (edit) | "Eli wrote a Beacon editorial for a weekly paper. Three glue words do the wrong job." "The Beacon should be weekly. Its news would be timely. Therefore, issues would be short. However, more boys would finish them. Consequently, Lakewood's weekly paper doubled its readers." Fixes: Therefore -> In addition (one more reason, not caused), However -> As a result (short issues cause it), Consequently -> For example (Lakewood is proof). NOW: "Find the three glue words that do the wrong job. Fix them." | 1, 2, 3 |
| 10 | Show me, Done | "First ask how the ideas *connect*. Then pick the *glue* for that job." | |

## WRIT.PARA.L07.02 Formal Voice (style `workshop`)
**Refocused after review (see the end): the table below is the first draft; the lesson now teaches formal style INSIDE an argument paragraph.**
- **SKILL:** I can keep my argument formal: a claim and evidence.
- **BUILDS ON:** WRIT.PARA.L07.01 (glue words: "As a result", "For these reasons" are the formal signposts of an argument).
- **READY WHEN:** he spots a vague or slang word (stuff), judges a line formal or not, and builds a formal request.

| # | Screen | What he sees and does | Teaches check |
|---|---|---|---|
| 1 | Hook (`wouldyou`, w48-formal-voice) | "Two letters reach Rabbi Rosen about the small gym. Which one would you take seriously?" ["The gym is too small for two classes."] ["The gym is, like, SO tiny, you guys!!!"] -> "The *formal* one! Exact, *respectful* words get heard." | 2 |
| 2 | Try it 1, REVIEW (combine, lunch) | "Benny writes to Rabbi Rosen about the lunch line." The lunch line takes twenty minutes. + Many boys cannot finish eating. [As a result,] [However,] [For example,]. NOW: "Join Benny's two lines with the glue that fits." | (bridge) |
| 3 | I do 1 (tiles model) | "Gavriel's first draft is not formal. Step 1: find the *slang* and the shouting." The gym is, / **like, way** / too small, / **you guys!!!** | 1, 2 |
| 4 | I do 2 (tiles model) | "Step 2: cut them. Swap in an *exact fact*. End with one period." The gym is / too small / **for two classes.** | 2 |
| 5 | I do 3 (findall) | "Vague words like *stuff* and *things* are not formal either." NOW: "Tap every informal word or phrase." many students, **stuff**, therefore, **you guys**, **totally**, evidence shows, **things**, I respectfully ask | 1, 2 |
| 6 | Teach it back (write) | "Your chavrusa wrote "The shul is, like, freezing, you guys!!!" Teach him to make it formal." One good way: "Cut the slang and you guys. Write an exact fact, like the shul was 55 degrees, with one period." | 1, 2 |
| 7 | Try it 2, WE DO (tiles, core-t-workshop) | "Benny ends his letter with a polite request." For these reasons, / our class / respectfully requests / a longer lunch. (extra: you guys, totally). NOW: "Build Benny's formal request from the tiles." | 3 |
| 8 | Try it 3, YOU DO (write, bus stop) | "Dovid wrote to Rabbi Rosen. His line is friend talk." Dovid's line: "The bus is super late, you guys!!!" The fact: the bus comes ten minutes late most days. NOW: "Write Dovid's line again in a formal voice." Slang is caught with a tip. | 1, 2 |
| 9 | Try it 4, BIG MOMENT (edit) | "Benny writes to the shul's rav about the shul library. Four spots are not formal." "Dear Rav Abergel, The shul library has many great things. Boys wait forever for a seat. The tables are totally full. Please add more chairs!!! Respectfully, Benny Weiss" Fixes: things -> sefarim, forever -> twenty minutes, totally -> often, chairs!!! -> chairs. | 1, 2 |
| 10 | Show me, Done | "Writing to an adult? Cut the *slang* and shouting. Use *exact* facts." | |

## WRIT.PARA.L07.03 Close the Case (style `teachback`)
- **SKILL:** I can close my argument: claim, strongest reason, action.
- **BUILDS ON:** WRIT.PARA.L06.12 (Ending That Pushes: the opinion again, a sum-up, one push). It also uses .01's "For these reasons" and .02's formal voice.
- **READY WHEN:** he tells a closing that follows from the argument from one that weakens it or adds a new argument, and orders claim, strongest reason, action.

| # | Screen | What he sees and does | Teaches check |
|---|---|---|---|
| 1 | Hook (`story`, w48-close-case) | "Yoni argued well for longer library hours. Then he ended: "But maybe it does not matter." What happens to his argument?" [It gets stronger] [It falls apart] [Nothing changes] -> "It *falls apart*. The *last words* stay with the reader." | 1 |
| 2 | Try it 1, REVIEW (cloze, bike rack) | "Ari's opinion: our shul needs a bike rack." "For these reasons, ___" [our shul needs a bike rack.] [bikes come in many colors.] [maybe it does not matter.] NOW: "Pick the last line that says Ari's opinion again." | 2 |
| 3 | I do 1 (table model) | "A strong close has *three jobs*. Here is Yoni's fixed close." 1. Claim with force: For these reasons, the library must stay open. 2. Strongest reason: Every boy would gain an hour of learning. 3. Call to action: Sign the request at the office today. | 2, 3 |
| 4 | I do 2 (tiles model) | "Two mistakes undo a close: a *new argument*, or *doubt*." **Also, the carpet is old.** / **But maybe it does not matter.** | 1, 3 |
| 5 | Who's right? | "Argument: our school should recycle. Which last line closes the *case*?" Benny: "Also, the bins should be green." · Shlomo: "For these reasons, start recycling today." -> "Benny adds a *new argument*. Shlomo closes the case." | 2 |
| 6 | Teach it back (write) | "Your chavrusa asks how to end his argument. Teach him the three jobs." One good way: "Say the claim again with force. Give the strongest reason. Tell the reader what to do." | 3 |
| 7 | Try it 2, WE DO (order, core-w13-letter-today) | "Argument: our class should visit the old-age home before Pesach." Therefore, our class should visit the old-age home. / The residents said our last visit was their happiest day. / Sign up with Mr. Gross by Friday. (extras: Also, the home has a garden. But maybe it is too far.) NOW: "Put the close in order. Leave out the two extras." | 1, 3 |
| 8 | Try it 3, YOU DO (write, chesed) | "Akiva argues for a chesed club. Write his close." Argument: our yeshiva should start a chesed club. Strongest reason: boys could visit sick children every week. Plan: Claim with force / Strongest reason / Call to action. Doubt words are caught; "Also" gets a note. | 1, 2, 3 |
| 9 | Try it 4, BIG MOMENT (edit) | "Benny ends his Beacon editorial about the gym. Each of his three lines has one weak spot." "Anyway, the gym might open on Sunday mornings. Boys would get two more hours of exercise. Maybe ask Rabbi Rosen tomorrow." Fixes: Anyway -> For these reasons (start strong), might -> must (claim with force), Maybe -> Please (no doubt in the action). | 1, 2 |
| 10 | Show me, Done | "Close the case: *claim*, strongest *reason*, *action*. No new argument, no doubt." | |

## WRIT.PARA.L07.04 Flashback and Back (style `story`)
- **SKILL:** I can signal a flashback and the return to now.
- **BUILDS ON:** WRIT.PARA.L06.06 (Time Jumps: move the clock forward with a phrase or clause).
- **READY WHEN:** he names which way a signal moves the story (back in time with an earlier time and had), finds the sentence that returns to now (Now, no had), and builds a back-in-time sentence.

| # | Screen | What he sees and does | Teaches check |
|---|---|---|---|
| 1 | Hook (`mystery`, w48-beacon-cast) | "Printing day. Gavriel's camera is cracked. Nobody saw it happen. How can his story show what happened?" [Jump back in time] [Skip that part] [Start a new story] -> "Jump *back*! A *flashback* shows the past. Then it *returns* to now." | 2 |
| 2 | Try it 1, REVIEW (cloze, w48-g8u1-opener) | "Akiva locked the newsroom on Thursday night." "Akiva locked the newsroom. ___ the papers were gone." [The next morning,] [Across the hall,] [Because]. NOW: "Pick the time jump that moves the clock ahead." | 2 |
| 3 | I do 1 (tiles model) | "Gavriel holds the cracked camera. Step 1: go *back* with a signal and *had*." **The day before,** / **he had left it** / on the bleachers. | 2, 3 |
| 4 | I do 2 (tiles model) | "Step 2: come back to *now*. Start with Now, and drop had." **Now** / he needed / a cover photo by noon. | 1 |
| 5 | I do 3 (timeline) | "Story order is not clock order. See it on a *timeline*." Start: earliest -> The day before / That night / Printing day (now) -> now. Events: He had left it on the bleachers. Rain had soaked it. Gavriel stares at the cracked camera. NOW: "Put each part of Gavriel's story on its time." | 1, 2 |
| 6 | Teach it back (write) | "Your chavrusa's story jumps to the past. Teach him to go back and come back." One good way: "Go back with a signal like The day before, and use had. Come back with Now, and drop had." | 1, 2, 3 |
| 7 | Try it 2, WE DO (tiles, w48-g7u1-opener) | "Eli steps up to the podium. Show his loss last year." A year earlier, / Eli / had lost / his first debate. (extra: Now, loses). NOW: "Build the sentence that goes back in time." | 3 |
| 8 | Try it 3, YOU DO (combine, bus stop) | "Benny opens his folder at the debate. His notes are not there." Benny stared at his empty folder. + He had left his notes on the bus. [That morning,] [Meanwhile,] [Two hours later,]. NOW: "Join Benny's lines with the signal that goes back." | 2 |
| 9 | Try it 4, BIG MOMENT (edit) | "Gavriel wrote the camera story for the Beacon. Three shifts in time lose the reader." "Gavriel stared at the cracked camera. Meanwhile, he had left it on the bleachers. That night, rain soaked it. Then he needed a cover photo by noon." Fixes: Meanwhile -> The day before, soaked -> had soaked, Then -> Now. | 1, 2, 3 |
| 10 | Show me, Done | "Go *back* with a signal and *had*. Come home with *Now*." | |

## Review round 1 (fresh reviewer), applied
- **.01:** hook "ten families got food", options without a trailing comma; I do 1 is "The Beacon came out late. As a result, its news was old."; the review is now a combine (so / because / but); Who's right is about PROOF ("Our chesed club works. ___, it packed 90 food boxes.") and the teach-it-back about ADD ("Reading is relaxing. As a result, it teaches new words."), so each glue job is worked before he works alone; we-do tiles prove the claim ("its lost-and-found page returned twelve coats"), extras However / Meanwhile; the you-do write says "Join reason 2 with glue that fits how it connects." and notes a repeat of reason 1; the edit has two wrong glue words and one right one he must leave ("As a result, more boys would finish them"); "editorial" and "timely" are gone (article, fresh).
- **.02 refocused on W.6.1d (formal style inside an argument):** hook `oddone` (w48-best-evidence): "Three lines from Akiva's Beacon argument about recycling. Which line does not sound formal?" I do 1, a table of three habits (I think = a hedge; you = talks to the reader; the best thing ever = an exaggeration); I do 2, the formal version (Our school should recycle; Our school throws out ten bags a day; Recycling cuts our trash by a third); a findall (I feel, everyone knows, in my opinion, the worst ever, good stuff); teach-it-back ("I think you guys should read more. Books are the best!"). Review combine (lunch line, As a result); we do tiles "For these reasons, / our school / should open / a second lunch line." with extras I think, Please, please; you do write: Dovid's bus line with his own evidence (traps guys, dude, honestly, I think, I feel); big moment: edit Benny's Beacon argument paragraph (Benny timed the wait: twenty minutes): forever -> twenty minutes, You -> The school, line!!! -> line., with "As a result, many cannot finish eating." left alone. Check 3's help box uses "the boys ask for a quiet room".
- **.03:** edit story/say "His close has three weak spots" / "Find the three weak spots. Fix them."; the you-do write is about packing food boxes (matches its picture "Packing chesed boxes"), its action key takes start, help, give, write, volunteer, contact, sign, and its traps catch might, perhaps, maybe; I do 2 is a labeled table (mistake / example / why it hurts); I do 1 says "must stay open later"; the we-do order has no picture, shorter strips and one extra ("Also, it has a garden."), so it fits at 1366x768; check 3's help box no longer names Therefore or Also.
- **.04:** the you do is a WRITE ("Write what Benny had done that morning. Use a signal and had.": keys had + an earlier-time signal + notes/bus; traps meanwhile, later, then, next); the timeline has two cards (Before now / Printing day (now)) with clue events ("Rain had soaked it overnight.", "He stared at the cracked camera.") so it fits at 1366x768; the review picture is the newsroom (w48-g6u1-opener), the write picture w48-qualify-claim.

## Batch 2 (.05-.07), master prompt 5
**Check questions (first choice right):** .05: "Walking home, Yoni kept thinking ..." (a reflection) · the leaky-pen ending (ties back to the opening) · tiles Yoni realized / that his hardest question / had made / the best story. .06: the sukkah's three numbers (one kind only) · "Trays of warm challah crowd every shelf." (a concrete detail) · tiles For example, / one bakery / baked 400 challos / last Friday. .07: "Once the walls are standing, it is time to lay the s'chach." (points back and forward) · "Also, there are decorations." (forward only) · tiles Once the s'chach / is on top, / the boys hang / the decorations. All fair; each gets its own HOW box (steps and a worked example on other words, never the answer's words or frame).
**Unit rules over all 7:** Who's right in .01, .03, .07 only; order strips only in .03; the only lesson ending on a write is .05; the one "What's wrong?" opening is .07; no mistake sorts; every edit has 3 real fixes and at least one right item he must leave alone (.05 has no edit Try it: its big moment is a combine).

### WRIT.PARA.L07.05 Ending That Lands (style `levels`)
- **SKILL:** I can end a story so it lands and ties back.
- **BUILDS ON:** WRIT.PARA.L06.08 (It Follows: an ending that grows out of the events).
- **READY WHEN:** he names a reflection, a resolution and a pasted-on moral, spots an ending that ties back to the opening, and builds a reflection.
- Screens: 1 Hook `predict` (Zeidy's old photo): "Yehuda's story opens: Zeidy holds an old, torn photo. Which ending ties back to that opening?" · 2 Try it REVIEW (cloze, challah): "Moshe practiced braiding challah with Abba all week." On Friday, ___ · 3 I do 1 (table): Gavriel's blurry siyum photo: resolution / reflection / tie back · 4 I do 2 (table): the two mistakes, pasted-on moral and just stops, with why · 5 I do 3 (edit, one fix): "Opening: Eli's notes were gone. Ending: Eli spoke well without his hat." hat -> notes · 6 Teach it back (write): "So always be brave." -> cut the moral, show what he understands, tie back · 7 WE DO (tiles, Avi reads his poem): Avi understood / that his shaky voice / had made everyone / listen closely. (extras The moral is, So, boys,) · 8 YOU DO, BIG MOMENT (combine): Benny's new story ran on the front page. + He saw it was better than the one he lost. [That night,] [The lesson is,] [For example,] · 9 YOU DO (write, own words, Yehuda's old bike): opening "On the first day of camp, Yehuda's old bike had a flat tire." He writes the ending: the bike back, changed; a moral or "The end" is caught · Show me, Done.

### WRIT.PARA.L07.06 Develop the Point (style `build`)
- **SKILL:** I can develop a point with three kinds of support.
- **BUILDS ON:** WRIT.PARA.L06.10 (Proof from the Text: back a reason with proof).
- **READY WHEN:** he names each kind (fact, definition, concrete detail, quote, example), sees "one kind only", and builds an example sentence.
- Screens: 1 Hook `compare` (matzah): two paragraphs, three numbers vs three kinds · 2 Try it REVIEW (combine, no picture so it fits): The shul library helps boys learn. + Forty boys borrowed sefarim last week. [For example,] · 3 I do 1 (table): the chesed club's Pesach point: fact, definition, concrete detail · 4 I do 2 (table): quote, example · 5 sort by kind (Point: the siyum was joyful) · 6 Teach it back (write): three numbers in a row -> add other kinds · 7 WE DO (tiles, packing boxes): For example, / Dovid's team / packed 60 boxes / on Sunday. · 8 YOU DO (write, bonfire): one concrete detail; "exciting/fun" (says it again) is caught · 9 BIG MOMENT (edit): Ari's labeled Purim paragraph: Example: -> Definition: (mishloach manos), Definition: -> Detail: (groggers), the second Fact: -> Example: (Zeidy danced); the first Fact: is right and stays · Show me, Done.

### WRIT.PARA.L07.07 Smooth Transitions (style `workshop`)
- **SKILL:** I can start a paragraph with a bridge that points back and forward.
- **BUILDS ON:** WRIT.PARA.L07.01 (glue words link sentences; a bridge links paragraphs).
- **READY WHEN:** he tells back-and-forward from forward only and back only, and builds a bridge.
- Screens: 1 Hook `whatswrong` (the Beacon at print): "Paragraph 2 was about the writing. Paragraph 3 starts: "Also, there is a printer."" · 2 Try it REVIEW (cloze, rain): The field flooded. ___ the game moved into the gym. · 3 I do 1 (tiles): After the stories are written, (points back) · 4 I do 2 (tiles): Akiva lays out the pages. (points forward) · 5 Who's right: Moshe "Next, the pages are printed." (forward only), Refael "The layout took hours, as we said." (back only), Shlomo "Once the pages are laid out, they go to print." · 6 Teach it back (write) · 7 WE DO (tiles, Pesach): Once the kitchen / is clean, / the family sets / the Seder table. (extras Also, Next,) · 8 YOU DO (write, kneading dough): the bridge from kneading to braiding; back-only phrases caught, "also/next" noted · 9 BIG MOMENT (edit): Chaim's Chanukah party essay: Next, -> After the shopping, / Also, -> With tables set, / Then, -> Once the menorah is lit, ; "With latkes fried, we set tables." is already a bridge and stays · Show me, Done.

## Next batches
.08 Charts and Captions, .09 RACE Answer, .10 The Author's Craft (older Round 1 data in `src/CoreDataW488.html`, `src/CoreDataW4813.html` and `src/CoreDataW4823.html`).
