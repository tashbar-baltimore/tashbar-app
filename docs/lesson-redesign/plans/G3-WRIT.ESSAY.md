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
| **Style / setting** | `story` · a Sunday night snowstorm, the lights go out | `workshop` · Ephraim's note to Rebbi: a class garden | `build` · the honey farm before Rosh Hashana | `mission` · the class pet book: Shelly the tortoise | `discover` · Aharon's fire station trip draft; Pinny's volcano | `case` · Mordechai's Chanukah bake-sale flyer |
| **Hook** | `whatswrong`, 3 buttons (a story with no details) | `wouldyou`, no buttons (garden or library?) | `fact`, 3 buttons (nectar) | `notice`, no buttons (the jumbled page, shown) | `compare`, 2 buttons (big truck or longer than our bus) | `mystery`, no buttons (how many mistakes on the flyer) |
| **Learn** | cloze: O in POW · storymap: Elchanan's W-W-W notes · tiles: a sentence becomes a note · move | organizer web: opinion and reasons · Who's right: which line explains · cloze: the ending · move | organizer chain: the TIDE plan · write: describe how bees dry nectar (photo) · chant | sort: facts under three headings · write: a caption for the photo of Shelly · move (stand-up) | sort: keep or remove · evidence: the sentence to move · edit weak: substitute · cloze: add how · move | findall: capitals · tiles: word order · cloze: end mark · dictation: spelling · move |
| **Try it** | evidence: Shaul's ending note · match: Dovi's notes · write: a note becomes a sentence | write: Ephraim's ending · sort: a reason or not · storymap: an explain line for each reason | findall: notes on the topic · evidence: Meir's topic sentence · tiles: a topic sentence for spider facts | organizer compare: Taking Care of It / Body · cloze: How It Works · findall: facts for the Food page | storymap: Pinny's draft (photo, draft on screen) → ARMS steps · write: revise "The trip was nice." · findall: tired words | edit: four mistakes on the flyer · match: mistake → COPS letter · write: one line for the flyer |
| **Real making** | storymap, write | organizer, write, storymap | organizer, write | write, organizer | storymap, write (+ edit) | dictation, write (+ edit, tiles) |
| **Judging** | none | one Who's right | none | none | none | none |
| **New words (Gr 3: at most 2)** | *note* (POW is retrieved) | *opinion*, *reason* | *fact piece* (*detail* is known) | *heading*, *caption* | *revise* | *edit* (COPS letters are the method) |

- **No activity kind twice in a lesson** (learn and Try it together), and tiles at most once.

## Every text, written out (generated from the lesson data)
### WRIT.ESSAY.L04.01 (`story`)
- today: "Plan a story with POW and W-W-W notes"
- hook (`whatswrong`, pic 📝): t "Elchanan wrote a story: "We had snow. It was fun. The end."" q "What is wrong with his story?" o It is too long / It has no details / Nothing is wrong. pay "No *details*! Who? Where? What happened? A *plan* helps him remember."
- learn 1: t "*POW* is how a writer gets ready." act `cloze` t "POW: Pick my idea. ___ my notes. Write and say more." {o:[Organize, Open, Only], a:Organize}. say "Pick the word that finishes O in POW." how "You met POW in Grade 2.,After you pick an idea, you plan it."
- learn 2: t "Elchanan picks his *idea*: the night the lights went out." m scene "Sunday night. Snow fell. Then every light went out." act `storymap` {slots:[Who? When? Where?, What does he want?, What happens?, How does it end?], cards:[Elchanan,  Sunday night,  home, to finish his model ship, the lights go out in the snow, they play games by flashlight], extra:[Elchanan likes snow]}. say "Put each note under its W-W-W question." how "Read the question in the box.,Which note answers it?"
- learn 3: t "A *note* is a few words, not a whole sentence." act `tiles` q "Elchanan wrote a whole sentence: "Then, all of a sudden, every light in our house went dark."" {w:[every light, went dark], extra:[all of a sudden, in our house]}. say "Build a short note. Leave out the extra words." how "What is the one main thing?,Keep it. Drop the extra words."
- learn 4: t "Count the W-W-W *questions* on your fingers!" m move "One finger: Who? Two: When? Three: Where? Four: wants! Five: happens! Fist: the end!"
- Try 1: `evidence` q "Shaul’s notes for his zoo story." {p:[Shaul,  Chol Hamoed,  the zoo, wants to hear a lion roar, the lion hides in its den, at closing time,  it roars at last], a:3, look:how the story ends}. say "Tap the note that tells how it ends." how "Which note is the last thing that happens?"
- Try 2: `match` q "Dovi’s notes for his Purim story." {pairs:[[When?, after Maariv on Purim], [Where?, the shul parking lot], [What does he want?, to find his lost grogger]]}. say "Match each question to Dovi’s note." how "Is the note a time, a place, or a hope?"
- Try 3: `write` q "Last step of POW: write and say more. Elchanan’s note: "they play games by flashlight."" {sentence:true, caps:true, min:5, max:16, keys:[{w:[flashlight, flashlights, light], neg:false, tip:Use the note: the flashlight.}, {w:[game, games, played, play, checkers, cards, puzzle], neg:false, tip:Tell what they did: the games.}], model:We played checkers on the floor by flashlight.}. say "Write a whole sentence from the note. Say a bit more." how "Start with the note.,Add one more thing: where, or which game."
- done: "Notes for every W-W-W *question*: now the story is easy to write."

### WRIT.ESSAY.L04.02 (`workshop`)
- today: "Plan an opinion with TREE"
- hook (`wouldyou`, pic 🌱): t "Rebbi asks the class: a garden, or a class library?" q "Which would you pick? Why?" (no buttons). pay "Picking one is an *opinion*. Saying why is a *reason*. TREE makes it strong."
- learn 1: t "*TREE*: Topic sentence, Reasons, Explain, Ending. The *topic sentence* tells your opinion." act `organizer` {shape:web, center:Our class should plant a garden., hub:Topic sentence, slots:[Reason, Reason, Reason], cards:[We can watch seeds grow., We can share the vegetables., Working outside is calm.], extra:[Ephraim has a red shirt.], tell:{Ephraim has a red shirt.:A reason tells why the class should plant a garden.}}. say "Put Ephraim’s reasons around his opinion." how "Read the opinion in the middle.,Does the card tell why?"
- learn 2: Who's right: q "Reason: "We can share the vegetables." Which line *explains* it?" Tuvia: We could bring cucumbers to the old age home. · Gavriel: Cucumbers are green. (right: Tuvia). why "Tuvia tells *more* about sharing. Gavriel gives a fact, but not about sharing."
- learn 3: t "The *ending* tells the opinion again, in new words." act `cloze` q "Ephraim’s opinion: Our class should plant a garden." t "Ending: ___ let’s plant a class garden this spring!" {o:[So, But, Because], a:So}. say "Pick the word that starts Ephraim’s ending." how "The ending sums it all up.,Which word tells: here is what we should do?"
- learn 4: t "Show *TREE* from your head to your toes!" m move "Touch your head: topic! Your arms: reasons! Wiggle fingers: explain! Toes: ending!"
- Try 1: `write` q "Ephraim’s plan has no ending yet." {p:[Our class should plant a garden., We can watch seeds grow., We can share the vegetables., Working outside is calm.], sentence:true, caps:true, min:4, max:14, keys:[{w:[garden, plant, planting, seeds, grow], neg:false, tip:Tell the opinion again: the garden.}], model:Let’s plant our very own class garden this spring!}. say "Write Ephraim’s ending. Tell his opinion again." how "The ending tells the opinion one more time.,Use new words, and end strong."
- Try 2: `sort` q "Nosson’s opinion: "Every boy should learn to swim."" {bins:[A reason for it, Not a reason], cards:[[Swimming keeps you safe near water., 0], [Swimming makes you strong., 0], [The pool has a blue slide., 1], [Nosson’s goggles are new., 1]]}. say "Sort each line: a reason for Nosson’s opinion, or not." how "Ask: does it tell why a boy should swim?"
- Try 3: `storymap` q "Nosson’s TREE plan needs an explain line for each reason." {slots:[Reason: it keeps you safe, Reason: it makes you strong], cards:[If you slip into a lake,  you can reach the side., Your arms and legs work hard in the water.], extra:[Many pools are open in summer.]}. say "Put each explain line under its reason." how "Read a reason.,Which line tells more about it?"
- done: "Each *reason* tells why. Explain it, and your opinion stands strong."

### WRIT.ESSAY.L04.03 (`build`)
- today: "Plan a fact piece with TIDE"
- hook (`fact`, pic 🐝): t "Bees make honey from flowers." q "Which part of the flower do bees use?" o the green leaves / the nectar / the roots. pay "*Nectar*! A *fact piece* shares facts like that. TIDE plans one."
- learn 1: t "*TIDE*: Topic sentence, Important details, Describe, Ending." act `organizer` {shape:chain, slots:[Topic sentence, Detail 1, Detail 2, Ending], join:then, cards:[Bees work hard to make honey., Bees sip nectar from flowers., They dry the nectar in wax cells., Now you know where Rosh Hashana honey comes from!], extra:[Pinchas got a bee sticker.], tell:{Pinchas got a bee sticker.:A fact piece tells facts about the topic,  not about Pinchas.}}. say "Build Pinchas’s TIDE plan, from the topic to the ending." how "The topic sentence tells what it is all about.,Think: what must bees do first?"
- learn 2: t "*D*: describe each detail. Tell *how*." m photo "{type:photo,id:honey-bees-on-yellow-comb,cap:Bees on the wax cells at the honey farm}" act `write` q "Detail: "They dry the nectar." Pinchas’s farm notes tell how." {p:[Bees fan the nectar with their wings., The moving air dries it., It turns thick and sweet.], sentence:true, caps:true, own:true, min:5, max:16, keys:[{w:[wings, fan, fans, fanning, flap, flapping, air, wind, breeze, blow, blows], neg:false, tip:Tell how they dry it: with what?}], model:The bees flap their wings fast to dry it.}. say "Write how bees dry the nectar, in your own words." how "Read the notes.,Tell it your way."
- learn 3: t "Say *TIDE* out loud!" m chant "{type:chant,lines:[T, tell the topic!,I, important facts!,D, describe each one!,E, end so it sticks!]}"
- Try 1: `findall` q "Pinchas’s notes from the farm. His topic: how bees make honey." {grid:[Bees sip nectar., The farm has a red barn., Bees store nectar in wax cells., The gift shop sells hats., Bees fan the nectar dry., Pinchas rode the bus.], find:[Bees sip nectar., Bees store nectar in wax cells., Bees fan the nectar dry.], findSay:important detail about making honey}. say "Tap every note about how bees make honey." how "Read the topic again.,Does the note tell how honey is made?"
- Try 2: `evidence` q "Meir’s fact piece about apple trees got mixed up." {p:[In summer,  small green apples grow., Now you know how an apple tree changes!, An apple tree changes all through the year., In fall,  the apples turn ripe.], a:2, look:what the whole piece is about}. say "Tap Meir’s topic sentence." how "Which line tells what every other line is about?"
- Try 3: `tiles` q "Nissim’s facts: A spider makes silk inside its body. It spins the silk into a web. Bugs get stuck on the sticky web." {w:[Spiders, spin webs, to catch food.], extra:[have eight legs., Bugs get stuck.]}. say "Build a topic sentence for all of Nissim’s facts." how "What are all three facts about?,One fact alone is too small."
- done: "Pick facts on the topic, *describe* them, then wrap it up."

### WRIT.ESSAY.L04.04 (`mission`)
- today: "Group facts under headings, and add a caption"
- hook (`notice`, pic 🐢, m scene: It eats grass. It has four legs. It hides its head. It eats leaves. Its shell is hard.): t "Yehoshua’s page about Shelly the tortoise is one long jumble." q "How could a reader find the food facts fast?" (no buttons). pay "Group them! A *heading* over each group shows the way."
- learn 1: t "A *heading* names a group of facts." act `sort` q "Yehoshua’s jumbled facts about Shelly." {bins:[Body, Food, Staying Safe], cards:[[It has four short legs., 0], [It eats grass and leaves., 1], [It pulls its head into its shell., 2], [It has a long neck., 0], [It munches strawberries., 1], [It hides under a log., 2]]}. say "Sort each fact under its heading." how "Read the heading.,Which facts answer it?"
- learn 2: t "A *caption* tells what the picture shows." m photo "{type:photo,id:tortoise-walking,cap:Yehoshua’s photo of Shelly}" act `write` q "Yehoshua took this photo of Shelly." {what:caption, min:4, max:12, keys:[{w:[Shelly, tortoise, turtle, she, it], neg:false, tip:Name who is in the photo.}, {w:[walk, walks, walking, crawl, crawls, crawling, moves, moving, steps, path, slowly, goes, shell, head, legs, flowers, flower, brown, bumpy, ground], neg:false, tip:Tell what you see Shelly doing,  or how she looks.}], model:Shelly walks slowly down the path.}. say "Write a caption for Yehoshua’s photo." how "Look at the photo. What is she doing?,Tell it in a few words."
- learn 3: t "Play *heading* stand-up!" m move "Stand up for a food fact! Sit down for a body fact! Eats grass? Four legs?"
- Try 1: `organizer` q "Two more pages for the pet book." {shape:compare, cols:[Taking Care of It, Body], rows:[Fact], cards:[Give Shelly fresh water each day., Its shell is made of bone.], extra:[Yehoshua likes the zoo.], tell:{Yehoshua likes the zoo.:That is about Yehoshua,  not about Shelly.}}. say "Put each fact under its heading." how "Read each heading.,Is the fact about the tortoise, or about what we do for it?"
- Try 2: `cloze` q "Yehoshua’s class page about the pencil sharpener: You push the pencil in. The blade turns and shaves the wood." t "The heading for this group: ___" {o:[How It Works, What It Looks Like, Taking Care of It], a:How It Works}. say "Pick the heading for these two facts." how "Do the facts tell parts, or what happens when you use it?"
- Try 3: `findall` q "Yehoshua’s last page has the heading Food. Which facts belong on it?" {grid:[It eats clover., It has a hard shell., It crunches carrots., It sleeps in winter., It nibbles lettuce., It has claws.], find:[It eats clover., It crunches carrots., It nibbles lettuce.], findSay:fact for the Food page}. say "Tap every fact that belongs under Food." how "Read the heading.,Does the fact answer it?"
- done: "Group the facts. Give each group a *heading*. Add a *caption*."

### WRIT.ESSAY.L04.05 (`discover`)
- today: "Make a draft better with ARMS"
- hook (`compare`, pic 🚒): t "Draft one: The truck was big. Draft two: The truck was longer than our bus!" q "Which draft lets you see the truck?" o Draft one / Draft two. pay "Draft two! Writers *revise* to make it better. ARMS shows how."
- learn 1: t "One sentence wandered off. *Remove* it!" act `sort` q "Aharon’s draft about the fire station trip." {bins:[Keep, Remove], cards:[[We visited the fire station., 0], [The firefighters showed us the truck., 0], [My cousin has a puppy., 1], [We tried on a heavy helmet., 0]]}. say "Sort each sentence: keep it, or remove it." how "Read each sentence.,Is it about the fire station trip?"
- learn 2: t "*Move* a sentence that is in the wrong place." act `evidence` q "Aharon’s next part." {p:[We tried on the helmets., We climbed into the truck., First,  we rode the bus to the station., We waved goodbye.], a:2, look:a sentence in the wrong place}. say "Tap the sentence Aharon should move to the top." how "Look for a time word.,Does it belong where it is?"
- learn 3: t "*Substitute*: swap a tired word for a sharp one." act `edit` t "The siren was loud. The hose was big." {mode:weak, fix:[{at:loud, to:booming, ok:[blaring], o:[okay, soft], hint:Think: how did the siren sound?}, {at:big, to:huge, ok:[enormous, giant], o:[fine, tiny], hint:Think: how big was the hose?}]}. say "Tap each tired word. Swap in a sharper word." how "Find a word that tells little.,Pick a word that shows more."
- learn 4: t "*Add* a detail the reader wants to know." act `cloze` q "Aharon’s draft: "We put out the pretend fire." The reader asks: how?" t "We put out the pretend fire ___." {o:[with a real hose, on a Tuesday, and it was fun], a:with a real hose}. say "Pick the detail that answers how." how "Which one tells how?"
- learn 5: t "Show *ARMS* with your arms!" m move "Arms open: Add! Push away: Remove! Swing across: Move! Swap hands: Substitute!"
- Try 1: `storymap` {m:{type:photo, id:model-volcano-pink-foam, cap:Pinny’s volcano at the science fair}, story:Pinny’s draft: So that is my volcano. I made a volcano. It was nice. Lunch was pizza. The foam was nice and the colors were nice., find:Which ARMS step fixes each problem?, slots:[Add, Remove, Move, Substitute], cards:[nothing about how the volcano works, the sentence about lunch, the last sentence is at the top, the word nice three times], extra:[his name is spelled right]}. say "Put each problem under the ARMS step that fixes it." how "Is something missing, extra, out of place, or tired?"
- Try 2: `write` q "Aharon’s last line: "The trip was nice." Revise it." {start:The trip was, sentence:true, caps:true, min:2, max:12, keys:[{w:[exciting, amazing, awesome, thrilling, great, best, fun, special, cool, loud, wonderful, fantastic, interesting, noisy, busy, because, when, since], neg:false, tip:Swap nice for a sharper word,  or add why.}], traps:[{w:[nice, good, fine, okay, ok], tip:That is a tired word. Swap it for a sharp one.}], model:The trip was exciting because we sat in a real fire truck.}. say "Write Aharon’s last line again, sharper." how "Swap out nice.,Add why, if you can."
- Try 3: `findall` q "Words from Gedalya’s draft. Some are tired words." {grid:[nice, crunchy, good, sparkling, fine, buzzing], find:[nice, good, fine], findSay:tired word}. say "Tap every tired word to substitute." how "Does the word show you something?"
- done: "*Add*, *Remove*, *Move*, *Substitute*: ARMS makes a draft better."

### WRIT.ESSAY.L04.06 (`case`)
- today: "Edit with COPS: capitals, order, end marks, spelling"
- hook (`mystery`, pic 🍩): t "Mordechai’s flyer says: come buy donuts on sunday" q "How many mistakes can you find?" (no buttons). pay "Three: two *capitals* and an end mark! *COPS* finds them all."
- learn 1: t "*C*: capitals start a sentence, a name and a day." act `findall` q "Mordechai’s next line: on sunday mordechai and chaim baked." {grid:[on, sunday, mordechai, and, chaim, baked], find:[on, sunday, mordechai, chaim], findSay:word that needs a capital}. say "Tap every word that needs a capital." how "Which word starts the sentence?,Which words are names or days?"
- learn 2: t "*O*: the order of the words must make sense." act `tiles` q "Mordechai wrote: "Donuts jelly sell we at the door."" {w:[We sell, jelly donuts, at the door.], extra:[Jelly donuts, sell we]}. say "Build the sentence in an order that makes sense." how "Who does it? Start with that."
- learn 3: t "*Punctuation* ends it: a period, question mark or exclamation mark." act `cloze` t "Do you want a jelly donut___" {o:[?, ., , ], a:?}. say "Pick the mark that ends this sentence." how "Is it telling, or asking?"
- learn 4: t "*S*: sound the word out. Then check how it looks." act `dictation` {hear:My friend made the potato latkes., w:[My, friend, made, the, potato, latkes.], extra:[frend, potatoe]}. say "Build the sentence you hear. Pick the right spellings." how "Listen to each word.,Which spelling looks right?"
- learn 5: t "Play *COPS* stand-up!" m move "Stand tall: capital! Roll your hands: order! Clap: end mark! Sit down: spelling!"
- Try 1: `edit` q "Mordechai’s flyer for the door." t "the bake sale is on tuesday. Come at four o’clock We sell cookys too." {fix:[{at:the, to:The, o:[THE], why:A sentence starts with a capital.}, {at:tuesday., to:Tuesday., o:[tuesday!], why:A day of the week gets a capital.}, {at:o’clock, to:o’clock., o:[o’clock, ], why:A telling sentence ends with a period.}, {at:cookys, to:cookies, o:[cookeys], why:One cookie,  two cookies.}]}. say "Tap each mistake on the flyer. Pick the fix." how "Check capitals, end marks and spelling.,A missing period? Tap the word before it."
- Try 2: `match` q "Mistakes from other bake sale flyers." {pairs:[[We bake on sunday., C · Capitals], [Fry we the latkes., O · Order], [Who wants a donut., P · Punctuation], [We sell bred., S · Spelling]]}. say "Match each mistake to its COPS letter." how "Is it a capital, word order, an end mark, or a spelling?"
- Try 3: `write` q "Mordechai needs one more line for the flyer." {sentence:true, caps:true, min:4, max:12, keys:[{w:[donut, donuts, sufganiyos, latkes, cookies, cake, bake, sale, buy, come, sell], neg:false, tip:Tell something about the bake sale.}], model:Come and buy the hot donuts after Maariv!}. say "Write one line for the flyer. Check it with COPS." how "Write the line.,Check C, O, P and S."
- done: "Four quick checks with *COPS*, and the flyer is ready."

## Variety check
| | .01 | .02 | .03 | .04 | .05 | .06 |
|---|---|---|---|---|---|---|
| style | story | workshop | build | mission | discover | case |
| hook / buttons | whatswrong / 3 | wouldyou / none | fact / 3 | notice / none | compare / 2 | mystery / none |
| first Try it | evidence | write | findall | organizer | storymap | edit |
| Try it order | evidence match write | write sort storymap | findall evidence tiles | organizer cloze findall | storymap write findall | edit match write |

- Six styles and six hook kinds; a button hook never two lessons in a row, and its right answer is never the first button; the first Try it never the same two lessons in a row; no Try it order repeats. One Who's right in the unit (.02). No kind twice inside a lesson.

## Which check question each part teaches
- **.01** "Erev Shabbos, just before candle lighting" answers When? · the note that answers "What does he want?" · which question has no note yet: learn 2 (the story map), Try 1 (the ending note, apart from what happens), Try 2 (time, place, hope).
- **.02** which line is the ending · which line is a reason · "A bike helps you get places" is a Reason: learn 1 (reasons around the opinion), the Who's right (reason or explain), learn 3 (the ending), Try 1 (write the ending), Try 2 (a reason or not), Try 3 (explain lines under reasons).
- **.03** the topic sentence · the ending · which fact belongs: learn 1 (the TIDE chain), Try 1 (notes on the topic), Try 2 (the topic sentence), Try 3 (build a topic sentence).
- **.04** "Taking Care of It" · "How It Works" · which caption fits the picture: learn 1 (facts under headings), learn 2 (a caption for a real photo), Try 1 (Taking Care of It), Try 2 (How It Works), Try 3 (facts for one heading).
- **.05** remove the off-topic sentence · a Substitute revision · wrong order: Move: learn 1-3, Try 1 (problem → step), Try 2 (revise a tired line), Try 3 (tired words).
- **.06** a missing capital · a question mark · words out of order: learn 1-3, Try 1 (the flyer), Try 2 (mistake → letter).

## Visual support
`docs/visual-plans/WRIT.ESSAY.L04.md`: the Move chain (.05) and the TIDE chain (.03) are HIGH (order); the story map, the opinion web, the facts chart and the book page are MEDIUM.

## Reviews
Fresh reviewers only (none wrote the lessons). Lesson review: 3 rounds (the cap). Bored-boy test: 1 fresh agent (these six lessons plus Grade 3 vocabulary and Grade 2 writing).

| Round | .01 | .02 | .03 | .04 | .05 | .06 | What was fixed |
|---|---|---|---|---|---|---|---|
| 1 | lowest 2 | lowest 3 | lowest 1 | lowest 2 | lowest 2 | lowest 1 | two wrong keys (.03 apples, .06 "come" needed a capital); a lantern lit at the Shabbos meal (now a Sunday snowstorm and a flashlight); printed captions; real photos (bees, tortoise); Try it with real making in .05; fewer chains and tap-every grids; new hooks and moves |
| 2 | lowest 3 | lowest 3 | lowest 3 | lowest 3 | lowest 3 | lowest 3 | no kind twice in a lesson; the ending taught on a learn card; hook answers not first; a fair book page; no printed POW word; tired words not accepted as fixes |
| 3 | lowest 3 | lowest 3 | lowest 3 | lowest 2 | lowest 2 | lowest 3 | the apple text is a fact piece; fair food facts; Taking Care of It and How It Works headings taught; Pinny's draft and his volcano photo on screen; fair revisions accepted |

Round 3 scores, before its fixes (points 1-11, then Fun):

| Lesson | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | Fun |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| .01 | 4 | 4 | 4 | 3 | 3 | 3 | 4 | 4 | 4 | 4 | 3 | 3 |
| .02 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 3 | 3 |
| .03 | 4 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | 3 |
| .04 | 4 | 4 | 3 | 3 | 3 | 4 | 3 | 2 → fixed | 4 | 4 | 3 | 3 |
| .05 | 4 | 4 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 2 → fixed | 3 |
| .06 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 4 |

All 18 check answers right in every round; round 3 found no wrong answer key.

Bored-boy test: fixed in the lessons: the .01 and .06 hooks no longer ask the same question; "head to toe" only once; First → Next → Last chains only in .03; tap-every grids fewer; done lines no longer one formula; the .06 sign is now a flyer. Player-wide (not lesson data): the same hook card and LEVEL CLEAR screen, three A/B/C check cards with emoji pictures ("writing" pencil on most; a ruler for "foot" in .04 check 3), streak and "+$" banners over the hook, the Check bar over the bottom of tall cards.
