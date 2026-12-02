# G7-WRIT.ESSAY: Grade 7 essays (WRIT.ESSAY.L08.04-.08), Round 2 unit plan (master prompt 5)

**What the HoS asked for, in his words:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**One-line check for this unit:** a Grade 7 boy plans and writes the parts of an essay, each skill taught step by step and then used on a whole real text: an explanation linked cause to effect, a story plan whose stakes climb, a compare paragraph that ends with why (batch 1); a draft fixed for a new reader and edited in three passes (batch 2).

- **File:** `src/U_G7_WRIT_ESSAY.html`. The Round 1 versions (`src/CoreDataW489.html` .04, `src/CoreDataW4814.html` .05, `src/CoreDataW4824.html` .06) stay and are replaced. Reused from them: the snow-day chain, the flipped link ("School closed, which led to snow"), the sukkah-in-the-wind plan, the speech plan solved too early, Benny's story and Yoni's news item on returning lost things, the camp letter and brochure.
- **Cast:** the Beacon newsroom (Eli, Benny, Gavriel, Akiva, Yoni, Mr. Gross), as in Grade 6 paragraphs.
- **The ladder (boy's order, `src/SkillFlowData.js`):** ... WRIT.PARA.L08.04 -> **.04** cause and effect -> WRIT.PARA.L08.05-.07 -> **.05** plot plan -> WRIT.PARA.L08.08, .10, .11 -> **.06** compare two texts -> **.07** revise for a reader -> **.08** edit in three passes.
  The lesson right before .04 in that order is WRIT.PARA.L08.04 (qualify a claim), which a cause-and-effect piece does not use. .04's bridge stays **WRIT.PARA.L07.01** (Glue Words: "As a result," shows a result), the skill the lesson really stands on; its review pulls exactly that glue.
- **Flow:** all three `flow:'explicit'` (review, I do, we do, you do, check). No puzzle-first lesson in batch 1, so batch 2 may use one (Grades 6-8 allow half; the unit keeps it to one).
- **Unit rules kept in view (the gate counts them across the unit):** one "Who's right?" (.06 only); one reading organizer he fills (.04 only); one order strip (none in batch 1); one lesson ends on "write" (.06); at most 2 card-in-a-slot screens per lesson.
- **Pictures (all from the library):** black-dominoes-falling-row, w48-bakery-friday, frozen-outdoor-tap-icicles (.04); core-c45-p-sukkah, inkjet-printer, w48-close-case (.05); brown-wallet-in-pocket, core-math-meas0403-today, core-c45-p-bakery (.06). The I-do cards carry drawn models (a cause web, a chain, a compare chart, tables).
- **Big moments have no picture on screen** (.04 edit, .05 plot line; the .06 we-do join and line-4 pick): with a picture band the work sat under the bottom bar at 1366x768.
- **Pictures to order later (none ordered; the lessons ship with the best existing art):** (1) `g7-essay-storm-branch`: a big branch lying on a power line on a Baltimore street after a night storm, a father and boy in kippot looking from the porch (the .04 edit, if a picture band ever fits). (2) `g7-essay-matzah-walk`: a boy in a raincoat carrying a wrapped shmurah matzah box through rain toward a grandfather's front steps, Erev Pesach dusk (the .05 plot line). (3) `g7-essay-diary-sign`: an open diary with pencil scribbles (no letters) beside a bakery window sign drawn as plain bars, a challah between them (the .06 write).

## Check questions (read before planning; fixed lists, the first choice right, shown shuffled)
- **.04:** Eli's library report ("Because of this, boys can borrow books ..., the chess club has a room, and the Beacon staff has a quiet room"): one cause, many effects. "The crowd cheered, which led to Benny scoring the winning point": flipped. Order the leaves / "This blocked the drains." / "As a result, the street flooded." (extra "Also, leaves are pretty.").
- **.05:** Eli's debate plan (partner sick, argue alone, notes soaked, one minute left and the hardest question): builds tension. Akiva's printer plan (fixed by eight, then fold papers and talk about the weather): solved too early. Order Gavriel's fort plan (camera gone, not in the gift shop, the bus honks; extra "Also, the fort has old cannons.").
- **.06:** "The poem was written so readers feel ...; the report was written so families know ...": why they differ. "The poem uses soft, dreamy words, but the report uses numbers." then stops: no why. Order Gavriel's compare paragraph: both texts' topic, what each says, how each says it, why they differ (extra "Snow is white.").
- **Fairness:** each has one defensible answer once the lesson is taught (a one-link sentence cannot be a chain or many effects; "solved too early" is a fix in the middle, "peaks too soon" the biggest moment first). No lesson screen prints a check answer: the lessons use other topics (snow day, frozen pipe, storm and freezer; sukkah, speech, matzah; lost things, garden, camp letter, challah diary). **One change:** .04 check 2, "The crowd cheered, which led to Benny scoring the winning point.", could be defended (a cheering crowd can spur a player); the unit file rewords it in BANK_ALL at load to "The grass got wet, which led to the sprinkler turning on." (plainly backwards), with its HOW box under the new text. src/CoreDataW489.html is unchanged. **Help boxes:** all 9 get their own box (unit file `HOW`), 2-3 steps and a worked example on other words, never naming the answer (the .04 and .05 examples show a different kind than the right answer).

## WRIT.ESSAY.L08.04 Cause and Effect (style `build`)
- **SKILL:** I can explain how one thing causes another.
- **BUILDS ON:** WRIT.PARA.L07.01 (Glue Words: "As a result," shows a result).
- **READY WHEN:** he tells one cause with many effects (each effect straight from the cause) from a chain (each effect causes the next), spots a flipped link (the effect written first, as in "X, which led to Y" the wrong way), and builds a chain from the first cause with "This ..." and "As a result, ...".

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`notice`, dominoes) | One push: how does it reach the last domino? -> each one knocks the next: a *chain*. | The picture of a chain before any rule. | 1, 3 |
| 2 | Try it 1, REVIEW (cloze, bakery) | "The big oven broke ... ___ there was no fresh challah by noon": As a result, (However, For example,). | Pulls the bridge: result glue. | (bridge) |
| 3 | I do 1 (drawn web) | Benny's snow day: Heavy snow -> roads iced, pipes froze, lawns white. Plan 1: one cause, many effects. | The first plan, by name (check 1). | 1 |
| 4 | I do 2 (drawn chain) | Snow -> This iced the roads -> As a result, the buses could not run -> Because of this, school closed. | The chain and its link words (checks 1, 3). | 1, 3 |
| 5 | I do 3 (combine) | "School closed, which led to snow." is flipped. He joins Snow fell all night + School closed with so (because flips it). | The flipped link, felt (check 2). | 2 |
| 6 | Teach it back (write) | Fix "The street flooded, which led to the rain." for a chavrusa: flipped, rain first. | Says the check. | 2 |
| 7 | Try it 2, WE DO (organizer chain, frozen pipe) | The basement flood: first box shown; he places The water in a pipe froze -> This cracked the pipe -> As a result, water filled the basement; a flipped card fits nowhere. Then: is it one cause, many effects, or a chain? (a chain) | Builds a chain with help (check 3's shape, other words) and tells the two plans apart. | 1, 3 |
| 8 | Try it 3, BIG MOMENT (edit) | Benny's storm explainer: However (a result: As a result,), "went out because the freezer warmed up" (flipped: so), Meanwhile (the cause hidden: Because of this,); "This cut the power" is right. | The whole skill on a real text. | 1, 2, 3 |
| 9 | Show me, Done | | | |

## WRIT.ESSAY.L08.05 Plot Plan (style `story`)
- **SKILL:** I can plan a plot where the stakes keep climbing.
- **BUILDS ON:** WRIT.ESSAY.L06.05 (Story Mountain: the review picks the turning point, the biggest change).
- **READY WHEN:** he names the stakes (what the hero could lose), tells builds tension (each event worse, the peak near the end) from solved too early (fixed in the middle, then calm) and peaks too soon (the biggest moment first), and orders events so the stakes climb, leaving out an event that changes nothing.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`predict`, sukkah) | A gust shakes the frame: what next keeps you reading? -> make it worse: the stakes. | The feel of rising stakes. | 3 |
| 2 | Try it 1, REVIEW (cloze, printer) | Akiva's deadline-night story: the turning point is "At midnight, Akiva finds the stuck page, and it prints." (not a small event, not the ending). | Pulls the story mountain: where the biggest moment sits. | (bridge) |
| 3 | I do 1 (drawn chain) | Stakes (what Shimon could lose) and tension (the worry that keeps you reading); Benny's sukkah plan: a wall down, Worse, Worse still, The peak (ten minutes to Yom Tov). | The climbing plan, by name. | 1, 3 |
| 4 | I do 2 (table) | builds tension / solved too early (someone fixes it at two, then all is calm) / peaks too soon (the frame flies off first; not fixed, only smaller troubles after). | The three names the check uses. | 1, 2 |
| 5 | I do 3 (sort, with help) | Six short plans (a speech, a bike) into the three bins. | Tells the three apart with help. | 1, 2 |
| 6 | Teach it back (write) | His chavrusa's plan (a neighbor fixes the sukkah, they decorate): solved too early; keep it going. | Says the check. | 2 |
| 7 | Try it 2, WE DO (write, speech) | Yoni's plan (one event per line) is solved too early: he writes event 3 after the given "With five minutes left," so it gets worse (a fix, a copy or a new speech, and a copy of event 1 or 2 are refused). | Makes it worse, with the clock given. | 1, 2 |
| 8 | Try it 3, BIG MOMENT (timeline, plot line) | Nissim's Erev Pesach plan: car will not start -> bus full, he walks -> rain soaks the matzah box -> ten minutes to Yom Tov, he slips: onto Problem, Worse, Worse still, The peak. | A whole plan ordered by stakes (check 3, other words). | 3 |
| 9 | Show me, Done | | | |

## WRIT.ESSAY.L08.06 Compare Two Texts (style `workshop`)
- **SKILL:** I can compare how two texts tell about one topic.
- **BUILDS ON:** WRIT.ESSAY.L06.08 (Two Texts, One Piece: name the text each detail comes from).
- **READY WHEN:** he says what each text says, how each says it (the writer's tools) and why they differ (its job and reader), names the mistakes two summaries (only what) and no why (stops at how), and writes or orders a compare paragraph: both texts' topic, what, how, why.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`notice`, wallet) | Benny's story ("My hands shook ...") and Yoni's news ("Boys returned 31 lost items."): why do they sound different? -> each has a job: why they differ. | The question of the lesson. | 1 |
| 2 | Try it 1, REVIEW (cloze, garden) | Shimon's tomato story and the Beacon news item: "___ that boys planted 40 tomato plants." The Beacon news item reports (not Shimon's story, not both). | Pulls the bridge: name the text a detail comes from. | (bridge) |
| 3 | I do 1 (drawn compare chart) | Eli's chart: what it says (one wallet / 31 items), how it says it (thoughts and a scene / numbers and a quote). | Steps 1-2 by name (check 1). | 1 |
| 4 | I do 2 (table) | Step 3, why, and Eli's four lines in order: topic, what, how, why ("They differ because a story moves us, and news informs us."). | The paragraph order (check 3). | 1, 3 |
| 5 | Who's right? | Eli's first try retells both: two summaries (Dovid) or no why (Shimon)? Two summaries: no how yet; no why has how, then stops. | The two mistakes by name (check 2). | 2 |
| 6 | Teach it back (write) | A chavrusa's "The recipe gives steps, but the story gives smells." then stops: add the why. | The no-why fix (check 2). | 2 |
| 7 | Try it 2, WE DO (combine) | Yoni's line 3: "Yoni's letter tells jokes." + "The brochure lists trips." joined with while (because, so). | The how line, with help. | 1, 3 |
| 8 | Try it 3, WE DO (evidence) | After that line 3, he taps line 4: "They differ because a letter shares his summer, and a brochure signs up families." (not the how again, not "more fun"). | The why line, with help. | 1, 2 |
| 9 | Try it 4, BIG MOMENT (write) | Moshe's diary ("I could not sleep. Would Zaidy like my first challah?") and a bakery sign: after "Both texts tell of challah." he writes what, how and why, in order (the order and each part are checked). | The whole compare paragraph on two real texts. | 1, 2, 3 |
| 10 | Show me, Done | | | |

## Write screens: tested through the real checker
Fair answers pass; copying the prompt and mixed-up answers get a tip, not a pass (`es/wt.js` in the builder's scratchpad; each sample run as the model through `OBK.err`). After the independent review (every write screen first passed the very mistake its lesson teaches against), the builder's and the reviewer's 87 samples were run again: all right, except one fair 41-word paragraph that gets the kit's "say it in 40 words" note.
- .04 teach back also refuses "The flood is the cause", "The flood came before the rain, so keep it that way", "It is not flipped"; passes "Say the rain made the street flood."
- .05 event 3 also refuses a copy, a new speech, help from Zaidy or the rebbe, "by heart", and a copy of event 1 or 2; passes "Abba's coat pocket is empty.", "the guests sit down and Yoni has no words."
- .05 teach back also refuses "fix it faster" and "It is fine ... happy"; passes "The problem goes away too fast. Add more trouble before the end."
- .06 teach back also refuses "the recipe and the story are different" and judging (likes, better); passes "a recipe teaches, but a story makes us feel."
- .06 paragraph also allows Moshe, the bakery and challah to repeat; why-first and two-summary answers are refused.
- .04 teach back: "It is flipped. The rain came first, so put the rain first." passes; the prompt copied, "The flood comes first ...", "Put the street first" are caught.
- .05 teach back: "The neighbor fixes it in the middle. Keep it going and make it worse." passes; the plan copied and an off-topic fix are caught.
- .05 event 3: "Abba's phone dies.", "the rav calls Yoni's name.", "the printer breaks too." pass; "Abba finds the speech", "Yoni eats some cake" are caught.
- .06 teach back: "Tell him to add the reason they are different." passes; the line copied and "two summaries" are caught.
- .06 paragraph: four fair answers pass; the two texts copied, two summaries, and no why are caught.
- **Known limits:** the write kit shows the text (p) as one paragraph, so the two .06 texts cannot sit on separate lines (the .05 events moved to the numbered plan chips, one per event); the kit caps a write at 40 words, so a very long fair paragraph gets "say it in 40 words" (a note, not a strike); the order check cannot see a why line written first when the same sentence also names the texts and their tools (the self-compare with the model shows the order).

## WRIT.ESSAY.L08.07 Revise for a Reader (style `case`, batch 2)
- **SKILL:** I can fix what will confuse a new reader.
- **BUILDS ON:** WRIT.ESSAY.L06.09 (Revise the Whole Thing: parts in the right order, missing parts, fit). Why not .06: comparing two texts is not a step of revising; the lesson before .07 in the boy's order is only the one before it. Revising the whole piece (a part out of order, a part missing) is the skill .07 zooms in on, line by line, and its review pulls it (paragraphs back in the order things happen).
- **READY WHEN:** he reads a draft as a boy who was not there, stops where that boy would have to ask, names the stop (an unclear he or it, an undefined word, a missing step, a jump) and fixes it (the name, the meaning, the step put back in order).
- **Rules kept:** no "Who's right?" (.06 has one); the reading organizer (the unit's second); ends on edit, not write.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`mystery`, lost-and-found note) | "Owners must give a siman." A fifth grader stops: why? (he does not know what a siman is). | A new reader cannot ask you. | 2 |
| 2 | Try it 1, REVIEW (timeline, matzah) | Avi's matzah paragraphs back in the order things happen: mix, roll, bake. | Pulls the bridge: whole-piece order. | (bridge) |
| 3 | I do 1 (table) | Yoni's draft and where a new reader stops: "Who cried?" "What is a siman?" "How do they know?" "How does it connect?" | Step 1: read as a boy who was not there. | 1, 2 |
| 4 | I do 2 (table) | The four stops by name and Yoni's fix for each (the name, the meaning, the step, a link). | Step 2: name it, fix it (the check's names). | 1, 2, 3 |
| 5 | I do 3 (sort, with help) | Six lines from Benny's drafts into unclear he or it / undefined word / missing step. | Tells the stops apart with help. | 1, 2 |
| 6 | Teach it back (write) | "Moshe told Ari that he was late.": unclear, use the name. | Says the check. | 1 |
| 7 | Try it 2, WE DO (organizer chain, newsroom) | Eli skipped who checks the story: first box shown; he places Akiva checks every line, prints, hands out; "Then he smiled." fits nowhere (who is he?). | The missing step put back in order (check 3's shape, other words). | 3 |
| 8 | Try it 3, BIG MOMENT (edit) | Eli's game report: "he" -> Tzvika, "give-and-go." -> its meaning, "Then" -> "Tzvika hit two threes. Then". | The whole skill on a real text. | 1, 2, 3 |
| 9 | Show me, Done | | | |

## WRIT.ESSAY.L08.08 Edit Like a Pro (style `levels`, batch 2)
- **SKILL:** I can edit a whole piece in three passes.
- **BUILDS ON:** WRIT.ESSAY.L05.07 (Edit with COPS). Why not .07: .07 revises what a reader understands; .08 edits sentences, words and marks, the COPS checks regrouped into three passes (order of words and whole thoughts: sentences; spelling: words; capitals and punctuation: marks). Its review is a COPS line.
- **READY WHEN:** he names the pass that catches a mistake (a fragment or run-on: sentences pass; a wrong word or spelling: words pass; a capital or end mark: marks pass), knows each pass's tool (read aloud, read backward, a finger on each mark), spots "out of order" and "wrong tool", and orders fixes big to small, leaving out a change that is revising.
- **Rules kept:** the unit's second "Who's right?" (not next to .06's); the unit's one order strip; the unit's one "What's wrong?" opening; ends on edit.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`whatswrong`, page proof) | Benny read once, fast, to fix everything; three mistakes slipped through: one read hunted too many things. | Why passes. | 2 |
| 2 | Try it 1, REVIEW (dictation) | Yitzy's Hatzalah line "Does the ambulance have a siren?" built with the right spelling and mark (ambulanse, siren. are extra). | Pulls COPS. | (bridge) |
| 3 | I do 1 (table) | The three passes, big to small, what each hunts and its tool. | The check's names. | 1, 2 |
| 4 | I do 2 (table) | Benny's draft pass by pass: a fragment joined, Their -> There, mr. -> Mr. | One worked example per pass. | 1, 3 |
| 5 | Who's right? | Shimon fixed commas first, then split run-ons: out of order (Yossi), not "commas are quick" (Ari). | Out of order (check 2). | 2 |
| 6 | Teach it back (write) | A chavrusa reads forward, fast, for spelling: wrong tool; read backward. | Wrong tool (check 2). | 2 |
| 7 | Try it 2, WE DO (order, sukkah) | Akiva's three fixes in pro order (split a run-on, past -> passed, a period), a new fact left out. | Check 3's shape, other words. | 1, 3 |
| 8 | Try it 3, BIG MOMENT (edit) | Yoni's chesed fair report: "rugelach, we sold out" joined with and; their -> there; mr. -> Mr.; year. -> year?; each fix's rule names its pass. | The three passes on a whole piece. | 1, 3 |
| 9 | Show me, Done | | | |

## Batch 2 check questions
- **.07:** "Mr. Gross showed Yoni the map, and he pointed to the trail.": unclear he or it. "What is a switchback?": undefined word. Order Gavriel's trip paragraph with the missing step (extra "Then he smiled.").
- **.08:** "After the judges added up the points.": sentences pass. Gavriel backward first, then aloud: out of order. Eli's fixes in pro order (extra "Add a new reason for the trophy.").
- **Fairness:** one defensible answer each once taught; no lesson screen prints a check answer (other drafts: lost and found, Benny's drafts, the newsroom chain, a game report; Benny's wallet story, Akiva's sukkah, the chesed fair). No check question changed. All 6 get their own HOW box (unit file); the .07 and .08 examples show the other kinds of stop or pass, and the .08 order example uses other fixes.

## Batch 2 write screens (es/wt2.js on the builder's scratchpad)
- .07 teach back passes "Which boy was late? Use his name.", "He could be Moshe or Ari. Write the name instead of he."; refuses the line copied, "It is fine", "add a comma", spelling, "Keep he". Keys are phrases (who was late, which boy, use moshe ...), not bare topic words.
- .08 teach back passes "Read it backwards, last word first.", "Do not read forward. Start from the end, one word at a time."; refuses the prompt copied, "Read it again more carefully", "Read it aloud", spell check, "Read it faster".
- **Pictures to order later (none ordered):** a boy reading a classmate's draft with question marks in the margin (the .07 edit), a Beacon page with three red-pen marks (the .08 edit). The big-moment edits show no picture: with one, the text sat under the bottom bar at 1366x768.
- **After the independent review:** the .07 teach back no longer passes keeping "he" (traps: ari that he, told ari he, use he, like he, he instead, at the start) and now passes "Change he to Ari", "Swap he for Ari", "Replace he with Ari's name"; the .08 teach back takes only direction words (backward, from the end, last word, bottom up, reverse, back to front) and refuses reading from the start, slowly, aloud or for run-ons. 63 samples (builder's and reviewer's) all right.
- .07 check 3's picture chips (adds, Build, fixed) come from its words; rewording it in BANK_ALL would change them unpredictably for no gain, so it stays as it is.
- **Known limit:** the timeline (.07 review) stacks its cards down the page at 1366x768, so the last card needs a scroll.
