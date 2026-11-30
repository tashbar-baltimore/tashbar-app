# G3-WRIT.ESSAY: Grade 3 planning, revising and editing (WRIT.ESSAY.L04.01-.06), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Constant variety."
**The one-line check:** a Grade 3 boy PLANS a true story with POW notes, PLANS an opinion with TREE, PLANS a fact piece with TIDE, BUILDS a page with headings and a caption, REVISES a draft with ARMS and EDITS a sign with COPS; he writes in every lesson, and no two lessons feel alike.

## Read this first
- **Rows:** the board's 6 lessons, in the boy's order (id order): .01 POW + W-W-W (W.3.3), .02 TREE (W.3.1), .03 TIDE (W.3.2), .04 Group the Facts (W.3.2a), .05 ARMS Revise (W.3.5), .06 COPS Edit (W.3.5). The ladder in `src/CoreDataW13.js` puts them inside the Grade 3 writing units (story, opinion, fact piece, revising).
- **File (4.2):** `src/U_G3_WRIT_ESSAY.html` (`L(id, lesson)`, `HOW(id, {...})`). The old versions in `src/CoreDataW13H1.html`, `H3`, `H6` stay untouched and are replaced at load. None is on the to-fix list.
- **Check questions:** the fixed `check` lists in `LESSONS` (3 each, first option right, shuffled). All 18 are fair (one right answer each, nothing printed): no check-question fix needed. Each gets its own "How to do it" box (`HOW`), which shows the way, not the answer.
- **Strategies:** POW, TREE, TIDE, ARMS and COPS are the SRSD and classroom names the lessons already use; Grade 2 met POW and TREE, so .01 and .02 start from them (retrieval).
- **Kit kinds used:** organizer (chain, web, compare, page), storymap, write (note, sentence, caption, heading), edit (mistakes, and weak-word mode), dictation, findall, evidence, match, sort, cloze, tiles. All DONE.

## The plan
| | **.01** POW + W-W-W | **.02** TREE | **.03** TIDE | **.04** Group the Facts | **.05** ARMS | **.06** COPS |
|---|---|---|---|---|---|---|
| **What a writer with the skill does** | Picks a true idea, answers each W-W-W question with a short note, then turns notes into sentences | States an opinion, finds reasons that tell why, explains each, ends by saying it again | Names the topic, picks only facts about it, describes each, wraps up | Sorts facts into groups, names each group with a heading, captions a picture | Rereads a draft and adds, removes, moves or swaps | Checks capitals, word order, end marks and spelling, one at a time |
| **Style / setting** | `story` · Erev Shabbos snowstorm, the lights go out | `workshop` · Ephraim's note to Rebbi: a class garden | `build` · the honey farm before Rosh Hashana | `mission` · the class pet book: Shelly the box turtle | `discover` · Aharon's fire station trip draft | `case` · Mordechai's Chanukah bake-sale sign |
| **Hook** | `whatswrong`, 3 buttons (a story with no details) | `wouldyou`, no buttons (garden or library?) | `fact`, 3 buttons (nectar) | `notice`, no buttons (a jumbled page) | `compare`, 2 buttons (big truck or longer than our bus) | `mystery`, no buttons (the sign with no capitals) |
| **Learn** | organizer chain: POW in order · storymap: Elchanan's W-W-W notes · write: a sentence becomes a note · move: count the questions | organizer web: opinion and reasons · Who's right: which line explains · move: head to toes | organizer chain: the TIDE plan · write: describe how bees dry nectar · chant | organizer compare: facts under headings · write: a caption · move: two hands | evidence: remove · organizer chain: move · edit weak: substitute · write: add · move | findall: capitals · tiles: word order · cloze: end mark · dictation: spelling · move |
| **Try it** | findall: questions Shaul's notes answer · match: Dovi's notes · write: a note becomes a sentence | write: Ephraim's ending · sort: a reason or not · tiles: a topic sentence | findall: notes on the topic · evidence: Meir's topic sentence · write: a topic sentence for spider facts | organizer page: the food page · cloze: a heading · write: a heading | match: problem → ARMS step · findall: tired words · cloze: the how detail | edit: four mistakes on the sign · match: mistake → COPS letter · write: one line for the sign |
| **Real making** | organizer, storymap, write ×2 | organizer, write | organizer, write ×2 | organizer ×2, write ×2 | organizer, write (+ edit) | dictation, write (+ edit, tiles) |
| **Judging** | none | one Who's right | none | none | none | none |
| **New words (Gr 3: at most 2)** | *note* (POW is retrieved) | *opinion*, *reason* | *fact piece* (*detail* is known) | *heading*, *caption* | *revise* | *edit* (COPS letters are the method) |

## Every text, written out (generated from the lesson data)

### WRIT.ESSAY.L04.01 (`story`)
- today: "Plan a story with POW and W-W-W notes"
- hook (`whatswrong`, pic 📝): t "Elchanan wrote a story: "We had Shabbos. It was fun. The end."" q "What is wrong with his story?" o It has no details / It is too long / Nothing is wrong. pay "No *details*! Who? Where? What happened? A *plan* helps him remember."
- learn 1: t "*POW*: Pick my idea. Organize my notes. Write and say more." act `organizer` {shape:chain, slots:[First, Next, Last], join:then, cards:[Pick my idea, Organize my notes, Write and say more], extra:[Print it first], tell:{Print it first:Printing comes after the writing. POW is the plan.}}. say "Put the POW steps in order." how "You met POW in Grade 2.,First you choose. Then you plan. Then you write."
- learn 2: t "Elchanan picks his *idea*: the night the lights went out." m scene "Erev Shabbos. Snow fell. Then every light went out." act `storymap` {slots:[Who? When? Where?, What does he want?, What happens?, How does it end?], cards:[Elchanan,  Erev Shabbos,  home, to eat the Shabbos meal in light, the lights go out in the snow, Abba lights an old lantern], extra:[Elchanan likes snow]}. say "Put each note under its W-W-W question." how "Read the question in the box.,Which note answers it?"
- learn 3: t "A *note* is a few words, not a whole sentence." act `write` q "Elchanan wrote a whole sentence: "Then, all of a sudden, every light in our house went out."" {what:note, sentence:false, min:2, max:5, keys:[{w:[light, lights, dark, power], neg:false, tip:Keep the main thing: the lights.}], model:the lights go out}. say "Write it as a note of just a few words." how "What is the one main thing?,Keep it. Drop the extra words."
- learn 4: t "Count the W-W-W *questions* on your fingers!" m move "One finger: Who? Two: When? Three: Where? Four: wants! Five: happens! Fist: the end!"
- Try 1: `findall` q "Shaul’s notes: "Shaul, Chol Hamoed, the zoo, wants to see a lion, the lion is asleep."" {grid:[Who?, When?, Where?, What does he want?, What happens?, How does it end?], find:[Who?, When?, Where?, What does he want?, What happens?], findSay:question his notes answer}. say "Tap every question Shaul’s notes answer." how "Take one note at a time.,Which question does it answer?"
- Try 2: `match` q "Dovi’s notes for his story." {pairs:[[When?, after Maariv on Purim], [Where?, the shul parking lot], [How does he feel?, surprised and glad]]}. say "Match each question to Dovi’s note." how "Is the note a time, a place, or a feeling?"
- Try 3: `write` q "Now W: write and say more. Elchanan’s note: "Abba lights an old lantern."" {sentence:true, caps:true, min:5, max:16, keys:[{w:[lantern, lamp], neg:false, tip:Use the note: the lantern.}], model:Abba found an old lantern and lit it on the table.}. say "Write a whole sentence from the note. Say a bit more." how "Start with the note.,Add one more thing: where, or how it looked."
- done: "*POW* and *W-W-W* notes: now the story is easy to write."

### WRIT.ESSAY.L04.02 (`workshop`)
- today: "Plan an opinion with TREE"
- hook (`wouldyou`, pic 🌱): t "Rebbi asks the class: a garden, or a class library?" q "Which would you pick? Why?" (no buttons). pay "You gave an *opinion* and a *reason*. TREE makes it strong."
- learn 1: t "*TREE*: Topic sentence, Reasons, Explain, Ending. The *topic sentence* tells your opinion." act `organizer` {shape:web, center:Our class should plant a garden., hub:Topic sentence, slots:[Reason, Reason, Reason], cards:[We can watch seeds grow., We can share the vegetables., Working outside is calm.], extra:[Ephraim has a red shirt.], tell:{Ephraim has a red shirt.:A reason tells why the class should plant a garden.}}. say "Put Ephraim’s reasons around his opinion." how "Read the opinion in the middle.,Does the card tell why?"
- learn 2: Who's right: q "Reason: "We can share the vegetables." Which line *explains* it?" Tuvia: We could bring cucumbers to the old age home. · Gavriel: Cucumbers are green. (right: Tuvia). why "Tuvia tells *more* about sharing. Gavriel gives a fact, but not about sharing."
- learn 3: t "Show *TREE* from your head to your toes!" m move "Touch your head: topic! Your arms: reasons! Wiggle fingers: explain! Toes: ending!"
- Try 1: `write` q "Ephraim’s plan has no ending yet." {p:[Our class should plant a garden., We can watch seeds grow., We can share the vegetables., Working outside is calm.], start:So, sentence:true, caps:true, min:4, max:14, keys:[{w:[garden, plant, planting, seeds, grow], neg:false, tip:Tell the opinion again: the garden.}], model:So let’s plant our class garden this spring!}. say "Write Ephraim’s ending. Tell his opinion again." how "The ending tells the opinion one more time.,Use new words, and end strong."
- Try 2: `sort` q "Nosson’s opinion: "Every boy should learn to swim."" {bins:[A reason for it, Not a reason], cards:[[Swimming keeps you safe near water., 0], [It is great exercise., 0], [The pool has a blue slide., 1], [Nosson’s goggles are new., 1]]}. say "Sort each line: a reason for Nosson’s opinion, or not." how "Ask: does it tell why a boy should swim?"
- Try 3: `tiles` q "Yaakov wants a Sunday ball game on his street." {w:[Our street, should have, a Sunday ball game.], extra:[had, I liked]}. say "Build Yaakov’s topic sentence. Tell his opinion." how "An opinion says what should be."
- done: "*Topic* sentence, *reasons*, *explain*, *ending*: a TREE that stands strong."

### WRIT.ESSAY.L04.03 (`build`)
- today: "Plan a fact piece with TIDE"
- hook (`fact`, pic 🐝): t "Did you know? Bees make honey from flowers." q "Which part of the flower do bees use?" o the sweet nectar / the green leaves / the roots. pay "*Nectar*! A *fact piece* shares facts like that. TIDE plans one."
- learn 1: t "*TIDE*: Topic sentence, Important details, Describe, Ending." act `organizer` {shape:chain, slots:[Topic sentence, Detail 1, Detail 2, Ending], join:then, cards:[Bees work hard to make honey., Bees sip nectar from flowers., They dry the nectar in wax cells., Now you know where Rosh Hashana honey comes from!], extra:[Pinchas got a bee sticker.], tell:{Pinchas got a bee sticker.:A fact piece tells facts about the topic,  not about Pinchas.}}. say "Build Pinchas’s TIDE plan, from the topic to the ending." how "The topic sentence tells what it is all about.,The details go in the order bees do them."
- learn 2: t "*D*: describe each detail. Tell *how*." act `write` q "Detail: "They dry the nectar." Pinchas’s farm notes tell how." {p:[Bees fan the nectar with their wings., The moving air dries it., It turns thick and sweet.], sentence:true, caps:true, own:true, min:5, max:16, keys:[{w:[wings, fan, fans, fanning, flap, flapping], neg:false, tip:Tell how they dry it: with what?}], model:The bees flap their wings fast to dry it.}. say "Write how bees dry the nectar, in your own words." how "Read the notes.,Tell it your way."
- learn 3: t "Say *TIDE* out loud!" m chant "{type:chant,lines:[T, tell the topic!,I, important facts!,D, describe each one!,E, end it with a snap!]}"
- Try 1: `findall` q "Pinchas’s notes from the farm. His topic: how bees make honey." {grid:[Bees sip nectar., The farm has a red barn., Bees store nectar in wax cells., The gift shop sells hats., Bees fan the nectar dry., Pinchas rode the bus.], find:[Bees sip nectar., Bees store nectar in wax cells., Bees fan the nectar dry.], findSay:important detail about making honey}. say "Tap every note about how bees make honey." how "Read the topic again.,Does the note tell how honey is made?"
- Try 2: `evidence` q "Meir’s plan about apples got mixed up." {p:[Apples grow on trees., Now you can tell a good apple at the store!, Apple trees grow in many places., A ripe apple is firm and shiny.], a:2, look:what the whole piece is about}. say "Tap Meir’s topic sentence." how "Which line tells what every other line is about?"
- Try 3: `write` q "Nissim’s facts need a topic sentence." {p:[A spider makes silk inside its body., It spins the silk into a web., Bugs get stuck on the sticky web.], sentence:true, caps:true, min:4, max:12, keys:[{w:[spider, spiders], neg:false, tip:Name the topic: who is it about?}, {w:[web, webs, silk, spin, spins, catch, catches, bugs, food], neg:false, tip:What do all the facts tell about?}], model:Spiders spin webs to catch food.}. say "Write a topic sentence for Nissim’s facts." how "What are all three facts about?,Tell it in one sentence."
- done: "*Topic*, *important* details, *describe*, *ending*: TIDE plans a fact piece."

### WRIT.ESSAY.L04.04 (`mission`)
- today: "Group facts under headings, and add a caption"
- hook (`notice`, pic 🐢): t "Yehoshua’s page about Shelly the turtle is one long jumble." q "How could a reader find the food facts fast?" (no buttons). pay "Group them! A *heading* over each group shows the way."
- learn 1: t "A *heading* names a group of facts." act `organizer` {shape:compare, cols:[Body, Food, Staying Safe], rows:[Fact], cards:[It has a hard shell., It eats worms and berries., It pulls its head into its shell.], extra:[Shelly’s tank is in Room 4.], tell:{Shelly’s tank is in Room 4.:That is about the class,  not about how a turtle lives.}}. say "Put each fact under its heading." how "Read the heading.,Which fact answers it?"
- learn 2: t "A *caption* tells what the picture shows." m scene "The picture: Shelly, with her head pulled into her shell." act `write` q "Yehoshua’s picture shows Shelly with her head pulled into her shell." {what:caption, min:4, max:12, keys:[{w:[shell], neg:false, tip:Tell where her head is.}, {w:[head, hides, hiding, safe, inside, pulls, pulled], neg:false, tip:Tell what Shelly does.}], model:Shelly pulls her head into her shell to stay safe.}. say "Write a caption for Yehoshua’s picture." how "What do you see in the picture?,Tell it in a few words."
- learn 3: t "Sort the facts with your *hands*!" m move "Left hand up: body facts! Right hand up: food facts! Clap: a heading on top!"
- Try 1: `organizer` q "Yehoshua’s food page has a picture of Shelly crunching a worm." {shape:page, img:🐢, cards:[Food, Shelly crunches a worm., Box turtles eat worms,  bugs and berries.], extra:[Shelly’s shell]}. say "Build the food page: heading, caption and fact." how "The heading names the page.,The caption tells what is in the picture."
- Try 2: `cloze` q "Yehoshua has two more facts. It digs into the dirt in the fall. It sleeps there all winter." t "The heading for this group: ___" {o:[Winter, Food, Body], a:Winter}. say "Pick the heading for these two facts." how "What are both facts about?"
- Try 3: `write` q "One more group: It has a hard shell. It has four short legs. Its shell has yellow spots." {what:heading, sentence:false, min:1, max:5, keys:[{w:[body, look, looks, shell, parts, outside, legs], neg:false, tip:What are all three facts about?}], model:What It Looks Like}. say "Write a heading for this group of facts." how "A heading is a few words.,It names what the facts are about."
- done: "Group the facts. Give each group a *heading*. Add a *caption*."

### WRIT.ESSAY.L04.05 (`discover`)
- today: "Make a draft better with ARMS"
- hook (`compare`, pic 🚒): t "Draft one: The truck was big. Draft two: The truck was longer than our bus!" q "Which draft lets you see the truck?" o Draft two / Draft one. pay "Draft two! Writers *revise* to make it better. ARMS shows how."
- learn 1: t "Aharon’s draft has a sentence that wandered off. *Remove* it!" act `evidence` q "Aharon’s draft about the fire station trip." {p:[We visited the fire station., The firefighters showed us the truck., My cousin has a puppy., We tried on a heavy helmet.], a:2, look:a sentence that is not about the trip}. say "Tap the sentence Aharon should remove." how "Read each sentence.,Is it about the fire station trip?"
- learn 2: t "*Move* a sentence that is out of order." act `organizer` {shape:chain, slots:[First, Next, Last], join:then, cards:[We rode the bus to the station., We climbed into the truck., We waved goodbye from the bus.], extra:[The truck is red.], tell:{The truck is red.:That does not happen at a time. It tells how the truck looks.}}. say "Put Aharon’s sentences in the order they happened." how "Look for what came first.,What happened next?"
- learn 3: t "*Substitute*: swap a tired word for a sharp one." act `edit` t "The siren was loud. The hose was big." {mode:weak, fix:[{at:loud, to:booming, ok:[blaring], o:[okay, soft], hint:Think: how did the siren sound?}, {at:big, to:huge, ok:[enormous, giant], o:[fine, tiny], hint:Think: how big was the hose?}]}. say "Tap each tired word. Swap in a sharper word." how "Find a word that tells little.,Pick a word that shows more."
- learn 4: t "*Add* a detail the reader wants to know." act `write` q "Aharon wrote: "We tried on a heavy helmet." The reader asks: what was it like?" {start:It, min:3, max:14, sentence:true, caps:true, keys:[{w:[heavy, big, hot, shiny, hard, loose, tight, huge, giant, fell, slid, wobbled, eyes, nose, ears, head], neg:false, tip:Tell what the helmet was like on you.}], model:It slid down over my eyes!}. say "Write one more detail about the helmet." how "Close your eyes. Picture the helmet on you.,Tell what happened."
- learn 5: t "Show *ARMS* with your arms!" m move "Arms open: Add! Push away: Remove! Swing across: Move! Swap hands: Substitute!"
- Try 1: `match` q "Pinny’s draft about the science fair has four problems." {pairs:[[a sentence about his lunch, Remove], [the word nice three times, Substitute], [the ending is at the top, Move], [nothing about how his volcano works, Add]]}. say "Match each problem to the ARMS step that fixes it." how "Is something missing, extra, out of place, or tired?"
- Try 2: `findall` q "Words from Gedalya’s draft. Some are tired words." {grid:[nice, crunchy, good, sparkling, big, buzzing], find:[nice, good, big], findSay:tired word}. say "Tap every tired word to substitute." how "Does the word show you something?"
- Try 3: `cloze` q "Aharon’s draft: "We put out the pretend fire." The reader asks: how?" t "We put out the pretend fire ___." {o:[with a real hose, on a Tuesday, and it was nice], a:with a real hose}. say "Pick the detail that answers how." how "Which one tells how?"
- done: "*Add*, *Remove*, *Move*, *Substitute*: ARMS makes a draft better."

### WRIT.ESSAY.L04.06 (`case`)
- today: "Edit with COPS: capitals, order, end marks, spelling"
- hook (`mystery`, pic 🍩): t "Mordechai’s sign says: come buy donuts on sunday" q "What is wrong with his sign?" (no buttons). pay "No *capitals*, and no end mark! *COPS* checks it all."
- learn 1: t "*C*: capitals start a sentence, a name and a day." act `findall` q "Mordechai’s next line: on sunday mordechai and chaim baked." {grid:[on, sunday, mordechai, and, chaim, baked], find:[on, sunday, mordechai, chaim], findSay:word that needs a capital}. say "Tap every word that needs a capital." how "Which word starts the sentence?,Which words are names or days?"
- learn 2: t "*O*: the order of the words must make sense." act `tiles` q "Mordechai wrote: "Jelly donuts we sell at the door."" {w:[We sell, jelly donuts, at the door.], extra:[door we]}. say "Build the sentence in an order that makes sense." how "Who does it? Start with that."
- learn 3: t "*P*: a period, question mark or exclamation mark ends it." act `cloze` t "Do you want a jelly donut___" {o:[?, ., , ], a:?}. say "Pick the mark that ends this sentence." how "Is it telling, or asking?"
- learn 4: t "*S*: sound the word out. Then check how it looks." act `dictation` {hear:My friend made the jelly donuts., w:[My, friend, made, the, jelly, donuts.], extra:[frend, jely]}. say "Build the sentence you hear. Pick the right spellings." how "Listen to each word.,Which spelling looks right?"
- learn 5: t "Check with *COPS* from head to toe!" m move "Tap your head: capitals! Roll your hands: order! Poke a dot: punctuation! Write in the air: spelling!"
- Try 1: `edit` q "Mordechai’s sign for the door." t "the bake sale is on tuesday. come at four o’clock We sell cookys too." {fix:[{at:the, to:The, o:[THE], why:A sentence starts with a capital.}, {at:tuesday., to:Tuesday., o:[tuesday!], why:A day of the week gets a capital.}, {at:o’clock, to:o’clock., o:[o’clock, ], why:A telling sentence ends with a period.}, {at:cookys, to:cookies, o:[cookeys], why:One cookie,  two cookies.}]}. say "Tap each mistake on the sign. Pick the fix." how "Check C, then O, then P, then S.,The count shows how many are left."
- Try 2: `match` q "Mistakes from the bake sale flyers." {pairs:[[the chanukah party, C · Capitals], [Latkes we fry hot., O · Order], [Who wants a donut., P · Punctuation], [We sell bred., S · Spelling]]}. say "Match each mistake to its COPS letter." how "Is it a capital, word order, an end mark, or a spelling?"
- Try 3: `write` q "Mordechai needs one more line for the sign." {sentence:true, caps:true, min:4, max:12, keys:[{w:[donut, donuts, sufganiyos, latkes, cookies, cake, bake, sale, buy, come, sell], neg:false, tip:Tell something about the bake sale.}], model:Come and buy the hot donuts after Maariv!}. say "Write one line for the sign. Check it with COPS." how "Write the line.,Check C, O, P and S."
- done: "Capitals, order, punctuation, spelling: *COPS* gets it ready."


## Variety check
| | .01 | .02 | .03 | .04 | .05 | .06 |
|---|---|---|---|---|---|---|
| style | story | workshop | build | mission | discover | case |
| hook / buttons | whatswrong / 3 | wouldyou / none | fact / 3 | notice / none | compare / 2 | mystery / none |
| first Try it | findall | write | findall | organizer | match | edit |
| Try it order | findall match write | write sort tiles | findall evidence write | organizer cloze write | match findall cloze | edit match write |

- Six styles and six hook kinds; a button hook never two lessons in a row; the first Try it never the same two lessons in a row; no Try it order repeats. One Who's right in the unit (.02). Tiles at most once a lesson. Sort or match at most once a lesson.

## Which check question each part teaches
- **.01** "Erev Shabbos, just before candle lighting" answers When? · the note that answers "What does he want?" · which question has no note yet: learn 2 (the story map), Try 1 (which questions the notes answer), Try 2 (time, place, feeling).
- **.02** which line is the ending · which line is a reason · "A bike helps you get places" is a Reason: learn 1 (reasons around the opinion), the Who's right (reason or explain), Try 1 (the ending), Try 2 (a reason or not).
- **.03** the topic sentence · the ending · which fact belongs: learn 1 (the TIDE chain), Try 1 (notes on the topic), Try 2 (the topic sentence).
- **.04** which fact goes under a heading (twice) · which caption fits the picture: learn 1 (facts under headings), learn 2 (a caption), Try 1 (the page), Try 2 (a heading).
- **.05** remove the off-topic sentence · a Substitute revision · wrong order: Move: learn 1-3, Try 1 (problem → step), Try 2 (tired words).
- **.06** a missing capital · a question mark · words out of order: learn 1-3, Try 1 (the sign), Try 2 (mistake → letter).

## Visual support
`docs/visual-plans/WRIT.ESSAY.L04.md`: the Move chain (.05) and the TIDE chain (.03) are HIGH (order); the story map, the opinion web, the facts chart and the book page are MEDIUM.

## Reviews
(filled in after the review rounds)
