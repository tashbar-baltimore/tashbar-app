# G2-WRIT.PARA: Grade 2 paragraphs and letters (WRIT.PARA.L03.04, .05, .06, .15, .16), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Rich activities, varieties ... Not so much judging. Boys learning and producing: building, explaining, solving ... Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 2 boy LABELS a box and then a group of sentences, CUTS a sentence that wandered off and WRITES one that belongs, CLOSES a siyum speech in his own words, FIXES and builds a real letter to a friend far away, and WRITES a library card that proves what he thinks of a story. He writes in four of five lessons, and every lesson is a different moment, style and look.

## Read this first (builders)
- **The five lessons and their order.** The ladder (`src/CoreDataW13.js`) teaches .04 → .05 → .06 (right after WRIT.ESSAY.L03.01 POW Power), and much later .15 (after WRIT.ESSAY.L03.07) and .16 (after WRIT.RES.L03.02). **The boy's order is the id order** (.04 .05 .06 .15 .16), so every "different from the lesson before" rule is checked on one line. Neighbours from other rows: WRIT.ESSAY.L03.01 comes right before .04, WRIT.ESSAY.L03.07 right before .15, WRIT.RES.L03.02 right before .16 (A6 and A7 below look at them too).
- **Where they live.** .04-.06 in `src/CoreDataW131.html`, .15-.16 in `src/CoreDataW13H5.html`. All five are already in the Round 1 new shape (`NL(id, f)` builds hook, learn, play, done from the old do/your lists). Round 2 = rewrite each `NL` call with the content below (new activities; the old do/your lists are not reused) and set `style`. `NL` needs one line in each file: `if (n.style) b.style = n.style;` (G2-WRIT.ESSAY's plan adds the same line to `CoreDataW131.html`; if it is on main first, keep theirs; G2-WRIT.RES shares `CoreDataW13H5.html`). Keep `LESSONS`, `TEACH`, `HOWTO`, the units and `bridge`/`board`/`pic` as they are. None of the five is on `tests/quality-baseline.json`.
- **Check questions (Show me):** these five have no generator. Show me draws from the `check` list of each lesson in `LESSONS` (3 fixed questions each; the first option is the right one, the player shuffles). I read all 15 (below, "Which check question each part teaches"). All 15 are fair; .16 question 3 ("The squirrel hid in Ari's shoe": really in the story?) needs the story, so .16 has the boy read it first.
- **Batches:** batch 1 = .04, .05, .06 (one file); batch 2 = .15, .16. **Nothing is built until the screen layout (KIT-WISHLIST line 0) is live** (CLAUDE.md, HoS 2026-11-29).
- **Kit kinds:** `write`, `organizer`, `label` are DONE. **`edit` (KIT-WISHLIST line 8)** is finished on `claude/work-kit-edit-1` but not yet on main: .15 Try 1 is **WAITING-KIT** for it (if it is still not live when batch 2 is built, batch 2 waits for it; the screen is never faked with sort or tiles).

## The plan (in the boy's order)

| | **L03.04** Topic Sentence | **L03.05** Keep It or Cut It | **L03.06** Closing Sentence | **L03.15** Friendly Letter | **L03.16** Book Response |
|---|---|---|---|---|---|
| **Skill** | Start a group of sentences with one telling sentence that covers all the details (W.2.2) | Keep every detail that fits the topic sentence; cut the one that does not, even when it names the same boy, place or day (W.2.2) | End a paragraph with closing words and the big idea again in new words: no copy, no new detail (W.2.2) | Write a friendly letter with all five parts; a capital and a comma in the greeting and the closing (L.2.2b) | Tell what he thinks of a book, say why with *because*, and prove it with a detail that really happens in the book (W.2.1) |
| **What a person with this skill DOES** | Lays out his details, asks "what are they ALL about?", names it in a few words (a label), turns it into a whole telling sentence, then tests it on every detail: not one detail, not a question | Says his topic in a few words, holds each detail up to it ("does this show ___?"), cuts the one that wanders, rereads, and writes a new detail that fits in its place | Rereads his topic sentence, picks closing words (That is why, In the end, Now you know), says the same big idea a new way, checks: not a copy, nothing new | Lays the page out top to bottom (date, greeting, body, closing, name), writes Dear + name + comma, tells his news or his question in the body, signs off with a closing + comma and his name, then fixes what he missed | Reads the book, decides what he thinks, says why with *because*, goes back to the book for a detail that proves it, and checks that the detail is really there |
| **Method (A2)** | Concrete, then picture, then words: things in a box → a label → a whole sentence. Discover: two boxes, he finds the pattern, then it gets its name. I do (L2 picture), we do (L3 sort, How showing), you do (Try, help hidden) | Workshop on a real draft: I do (L1, the snip test on the hook's page), we do (L2, he rebuilds the page without the strays), the tricky case as Who's right (L3), you do (Try: he writes the missing detail, cuts on a new page, gives a page its topic sentence) | One story (Akiva's siyum speech). Worked example (L1, Binyamin's finished paragraph on a timeline), the rule (L2), we do (L3 sort), you do (Try: build, hear and build, then he writes Akiva's ending) | Real job: Refael writes to his friend Yosef, who moved to Yerushalayim. I do (L1 he labels Refael's letter), we do (L2 hear and build a greeting), chant (the five parts), you do (Try: fix Yosef's reply, write the body, lay out a new letter) | Three rising levels: read and think (L1), what I think + *because* + proof (L2 picture, L3 Who's right), then level by level in Try: find one proof in the book, rebuild the story's events, write the whole card |
| **Style** | `discover` | `workshop` | `story` | `mission` | `levels` |
| **Setting (A7)** | Erev Pesach at the Toledanos': Abba brings the Pesach boxes down from the attic; Yehuda and little Shimi help | Purim: Shmuel Abergel writes a page for the class Purim book about bringing mishloach manos with his brother Eli | The class siyum: Akiva reads his paragraph about learning with Zeidy to all the families | Refael Mizrachi lost his first tooth and writes to his friend Yosef, who moved to Yerushalayim; Ima will mail it | The class library corner: boys write a card for the inside cover of "The Noise in the Sukkah" so the next boy wants to read it |
| **Hook kind and look** | `puzzle`, no buttons · **an open attic box** seen from above (kiddush cup, matzah cover, Haggadah inside) with a blank strip of tape on its side | `whatswrong`, 3 buttons · **Shmuel's page in the class Purim book** (a lined page with a mask in the corner), one sentence about his costume | `story`, no buttons · **the siyum stage**: a microphone, a cake on a long table, rows of chairs | `mystery`, no buttons · **an airmail envelope** (red and blue edge, a stamp) open on a table, a letter with only two lines | `wouldyou`, 2 buttons · **two cards stuck inside a book cover**: "Good book." and "Funny! Dovid laughed so loud that Ari woke up." |
| **Learn cards** | 1. organizer web (we do): the label in the middle · 2. picture (I do): a web of sentences, the topic sentence in the middle · 3. sort (we do): just right / just one detail / a question · 4. move | 1. picture (I do): the snip test on the hook's page · 2. storymap (we do): rebuild Shmuel's page, the strays left out · 3. Who's right: same boy, wrong idea · 4. move | 1. timeline (I do, we do): Binyamin's paragraph from start to end · 2. picture: the three closing words lit, the rule · 3. sort (we do): good closing / copy / new detail · 4. move | 1. label (I do, we do): the five parts of Refael's letter · 2. dictation (we do): hear and build a greeting with its comma · 3. chant: the five parts | 1. read: "The Noise in the Sukkah" · 2. picture: an opinion joined to its proof by *because* · 3. Who's right: a proof that is not in the story · 4. move |
| **Try it** (no kind twice) | 1. `evidence` Abba's sentences got mixed up: which goes first? · 2. `tiles` build Shimi's topic sentence (a one-detail tile as the trap) · 3. `write` Yehuda's topic sentence | 1. `write` a new detail for the hole Shmuel's cut left · 2. `findall` Eli's seudah page: tap both details to cut · 3. `cloze` the shul page needs its topic sentence (retrieval of .04) | 1. `tiles` build Dov's closing (a new-detail tile as the trap) · 2. `dictation` hear Rabbi Gabay's closing, build it with its comma · 3. `write` Akiva's closing for the siyum | 1. `edit` fix Yosef's hurried reply (capitals and commas) **WAITING-KIT** · 2. `write` the body of Refael's next letter: ask for a picture of the Kosel · 3. `order` lay out Refael's letter to Rabbi Gabay, top to bottom | 1. `proof` find a sentence in the book that proves "the ending was funny" · 2. `organizer` mountain: climb the story's events (a made-up event left out) · 3. `write` the whole library card: what I think, because, proof |
| **Real making screens (A4)** | organizer, write: **2** (+ tiles, which this prompt does not count) | storymap, write: **2** | timeline, dictation, write: **3** (+ tiles) | label, dictation, edit, write: **4** (+ order) | organizer, write: **2** |
| **New kit kind used (A4)** | organizer (web), write | write | write | label, edit, write | organizer (mountain), write |
| **Visuals** | The attic box with blank tape (drawn in code, SVG); the box web (kit); the sentence web picture (kit, m); the move | Shmuel's page (drawn page card); the snip picture (scene ✂️); the page frame he rebuilds (storymap); Eli's page | The siyum stage (scene); Binyamin's paragraph on a timeline with Start and End (kit); the closing words card (m tiles); the move | Airmail envelope (drawn in code, SVG); Refael's letter he labels (kit `label` pic `letter`); Yosef's reply he fixes (edit) | Two cards inside a book cover (drawn in code); the story in the Reader; the *because* chain (kit, m); the story mountain (kit) |
| **Retrieval** | LANG.SENT.L03.01 Whole Thought (L2: a label is a few words; a topic sentence is a whole sentence: who and what he does). WRIT.ESSAY.L03.01 (L1 how: a label is short, like a POW note) | .04 (L2: he must find the topic sentence to rebuild the page; Try 3: give the shul page its topic sentence) | .04 (L1: the topic sentence starts it, on the timeline) and .05 (L3: a new detail at the end does not fit) | .06 (L1: the closing says goodbye, like a closing sentence) and LANG.MECH.L03.03 Dear and Love (L2: the comma) | WRIT.PARA.L03.01 My Opinion (L2: an opinion + *because*) and .04 (a detail) |
| **Judging screen** | No | **Yes, one: Who's right** (same boy, wrong idea: the decoy in all 3 check questions) | No | No (edit is fixing a real note: making, A1 "Grammar: edits a real note, letter or sign") | **Yes, one: Who's right** (a "proof" that is not in the story: check question 3) |
| **Song or move (A8)** | Move: three fingers up (three details), then arms wide over them (the topic sentence covers them all) | Move: thumbs up for a detail that fits; two fingers snip for one that does not | Move: point to the start, draw a big circle in the air, end where you began (the closing says the big idea again) | **Chant** (a real fact to memorize: the five parts in order; no chant in .06) | Move: hand on heart (what I think), tap the book (here is my proof) |
| **New words (A3, Grade 2: at most 2)** | *topic sentence*, *detail* | *paragraph* (with the picture of Shmuel's page) | *closing sentence* | *greeting*, *body* (*closing* is retrieved from .06) | *prove* (*opinion* is retrieved from L03.01) |

## Every text, in full

Sentences of 10 words or fewer on learn cards; spoken lines (`say`) of 12 words or fewer; *key words* 1-3 per card. Hebrew words a frum Grade 2 boy says every year (Pesach, Seder, Haggadah, afikoman, Purim, mishloach manos, seudah, siyum, Kosel, Yerushalayim, schach) are everyday words for him, not new words.

### L03.04 Topic Sentence (`discover`, Erev Pesach, the attic boxes)
- **today:** Start with a topic sentence that covers it all. **done:** 'A *topic sentence* goes first. It covers *all* the details.'
- **Hook** `{kind:'puzzle', pic:'📦'}` (look: the attic box, drawn in code: kiddush cup, matzah cover, Haggadah, a blank strip of tape)
  - t: 'Abba brought a box down from the attic. Nothing is written on the tape.'
  - q: 'What one *label* tells about everything inside?' (no buttons)
  - pay: '*Seder things*! One label covers it *all*. Sentences get a label too.'
- **Learn 1** (we do; making): t: 'A *label* tells about *everything* in the box.'
  act `{type:'organizer', shape:'web', cards:['Chanukah things','menorah','candles','dreidel'], extra:['Pesach things'], say:'Put the label in the middle. Put each thing around it.', how:'Which card tells about all three things? It goes in the middle. A label is short, like a POW note.'}`
- **Learn 2** (I do; picture): t: 'A label is a few words. A *topic sentence* tells it all in a *whole* sentence.'
  m `{type:'organizer', shape:'web', cards:['Yehuda gets the Seder table ready.','He sets out the Haggados.','He fills the salt water.','He polishes the becher.']}` (drawn filled in: the topic sentence in the middle, three details around it)
- **Learn 3** (we do): t: 'One *detail* is too small. A *question* does not tell.'
  act `{type:'sort', q:'Bubby covers the counters. She lines the shelves. She brings out the Pesach pots.', bins:['Just right','Just one detail','A question'], cards:[['Bubby gets her kitchen ready for Pesach.',0],['Bubby lines the shelves.',1],['Is Bubby's kitchen ready?',2],['Bubby is busy in her kitchen.',0]], say:'Just right, one detail, or a question? Sort each one.', how:'Does it cover all three? Is it only one? Does it ask?'}`
- **Learn 4** (move): t: 'Arms *wide*! A topic sentence covers *all* the details.' m `{type:'move', t:'Hold up three fingers: three details. Arms wide over them: I cover them all!'}`
- **Try 1** `{type:'evidence', q:'Abba's sentences got mixed up. Which one goes first?', p:['He buys the matzah.','He picks up the grape juice.','Abba runs to the stores before Pesach.','He gets a new broom.'], a:2, look:'the sentence that covers all the others', say:'Tap the sentence that goes first.', how:'Find the one sentence that covers all the others.'}`
- **Try 2** `{type:'tiles', q:'He asks the Mah Nishtanah. He hunts for the afikoman. He sings Dayeinu.', w:['Shimi','has fun','at the Seder.'], extra:['sings Dayeinu.'], say:'Build a topic sentence for Shimi's three details.', how:'What does Shimi do in all three? One detail is too small.'}`
- **Try 3** `{type:'write', q:'Write a topic sentence for Yehuda's details.', p:['Yehuda checks his coat pockets.','He shakes out his backpack.','He sweeps under his bed.'], sentence:true, caps:true, min:4, max:12, keys:[{w:['clean','cleans','cleaning','chametz','crumbs','Pesach','ready'], tip:'What is Yehuda doing in all three? Name it.'},{w:['Yehuda','he'], tip:'Who is it about? Name him.'}], traps:[{w:['does','do you'], tip:'A topic sentence tells. It does not ask.'},{w:['pockets','backpack','bed'], soft:true, tip:'That names one detail. Cover all three.'}], model:'Yehuda cleans his things for Pesach.', say:'Write one sentence that covers all three details.', how:'Ask: what is Yehuda doing in all three? Tell it. Do not ask.'}`

### L03.05 Keep It or Cut It (`workshop`, Purim, Shmuel's page for the class Purim book)
- **today:** Keep details that fit; cut the one that does not. **done:** 'Every detail must *fit* the topic. *Cut* the rest!'
- **Hook** `{kind:'whatswrong', pic:'🎭'}` (look: Shmuel's lined page with a mask in the corner, four sentences: "On Purim, we brought mishloach manos to our neighbors. First, we filled baskets with hamantaschen. My lion costume has a long tail. Next, we rang every doorbell on our street.")
  - t: 'Shmuel wrote a page for the class Purim book.'
  - q: 'What is wrong with Shmuel's page?' o: ['One sentence does not belong','It needs more sentences','Nothing is wrong']
  - pay: 'The *lion costume*! It is Purim, but not *bringing* mishloach manos.'
- **Learn 1** (I do; picture): t: 'A *paragraph* is sentences about one idea. Does each *detail* show it?'
  m `{type:'scene', e:'✂️', t:'Lion costume? It does not show bringing mishloach manos. Snip!'}`
- **Learn 2** (we do; making): t: 'Build Shmuel's page again. *Keep* what fits.'
  act `{type:'storymap', slots:['Topic sentence','First','Next','Last'], cards:['On Purim, we brought mishloach manos to our neighbors.','First, we filled baskets with hamantaschen.','Next, we rang every doorbell on our street.','Last, we gave the biggest basket to our rebbe.'], extra:['My lion costume has a long tail.','Purim comes in Adar.'], say:'Put each sentence that fits in its box. Leave the rest out.', how:'Does it show bringing mishloach manos? Then it fits. The topic sentence covers them all.'}`
- **Learn 3** (Who's right; the heart): `{who:{q:'Topic: Shmuel helps Abba on *Purim*. Detail: "Shmuel has a new red bike."', o:[['Yaakov','Keep it: it is about Shmuel.'],['Nissim','Cut it: it does not show helping.']], a:1, why:'Being about *Shmuel* is not enough. It must show the *topic*.'}}`
- **Learn 4** (move): t: 'Fits? *Thumbs up*! Does not fit? *Snip*!' m `{type:'move', t:'Read a detail. Fits the topic? Thumbs up! Does not fit? Snip, snip!'}`
- **Try 1** `{type:'write', q:'Shmuel cut the costume. Write a new detail that fits.', p:['On Purim, we brought mishloach manos to our neighbors.','First, we filled baskets with hamantaschen.','Next, we rang every doorbell on our street.'], start:'Last,', caps:true, own:true, min:4, max:14, keys:[{w:['basket','baskets','neighbor','neighbors','door','doors','gave','give','brought','walked','street','house','houses','knocked','hamantaschen','treat','treats','candy','Bubby','Zeidy','rebbe','mishloach manos'], tip:'Tell one more thing about bringing mishloach manos.'}], traps:[{w:['costume','mask','lion','tail'], soft:true, tip:'That is Purim, but not bringing mishloach manos.'}], model:'Last, we walked to Zeidy's house with a big basket.', say:'Write one new detail that fits Shmuel's topic.', how:'Read the topic sentence. Write something that shows bringing mishloach manos.'}`
- **Try 2** `{type:'findall', q:'Topic: Eli helped get the Purim seudah ready.', grid:['He set the long table.','He put out the challah.','His Purim mask is green.','He carried in the soup.','Eli is seven years old.'], find:['His Purim mask is green.','Eli is seven years old.'], findSay:'detail to cut', say:'Two details do not fit Eli's topic. Tap both.', how:'Ask each one: does it show getting the seudah ready?'}`
- **Try 3** `{type:'cloze', t:'___ Mr. Peretz hung up the Megillah sign. Boys set out the chairs. Abba brought the groggers.', o:['The shul got ready for the Megillah.','Boys set out the chairs.','Is the shul ready?'], a:'The shul got ready for the Megillah.', say:'Pick the topic sentence for the shul page.', how:'Which one covers all three? One detail is too small. A question does not tell.'}`

### L03.06 Closing Sentence (`story`, the class siyum)
- **today:** End with a closing sentence in new words. **done:** 'Close with *closing words* and the *big idea* again.'
- **Hook** `{kind:'story', pic:'🎤'}` (look: the siyum stage: a microphone, a big cake, rows of chairs)
  - t: 'At the siyum, Akiva read his paragraph. Then he just stopped. Everyone waited.'
  - q: 'How can Akiva show he is done?' (no buttons)
  - pay: 'With a *closing sentence*! It says goodbye to the paragraph.'
- **Learn 1** (I do, we do; making): t: 'A paragraph has a *start* and an *end*. The *closing sentence* is last.'
  act `{type:'timeline', start:'The reader starts', end:'The reader is done', cards:['Topic sentence','Details','Closing sentence'], events:[['Our class learned hard all year.',0],['We learned every morning.',1],['We wrote notes in our books.',1],['That is why the siyum feels so good.',2]], say:'Put each of Binyamin's sentences in its part.', how:'The topic sentence starts it. The closing sentence ends it.'}`
- **Learn 2** (the rule; picture): t: 'Start with *closing words*. Then say the *big idea* in *new words*.'
  m `{type:'tiles', w:['That is why','In the end,','Now you know']}`
- **Learn 3** (we do): t: 'No *copy*. No *new detail*.'
  act `{type:'sort', q:'Topic: The siyum was a happy night.', bins:['Good closing','Copy','New detail'], cards:[['In the end, everyone at the siyum was glad.',0],['The siyum was a happy night.',1],['Also, my shoes were new.',2],['That is why the siyum made us all smile.',0]], say:'Good closing, a copy, or a new detail? Sort each one.', how:'Same big idea, new words? Good. Same words? A copy. Something new? A new detail.'}`
- **Learn 4** (move): t: 'Draw a *circle*: end where you began!' m `{type:'move', t:'Point to the start. Draw a big circle in the air. End where you began!'}`
- **Try 1** `{type:'tiles', q:'Dov's topic: Dov loves the siyum cake.', w:['That is why','the cake is','Dov's best treat.'], extra:['The cake has nuts.'], say:'Build a closing for Dov's paragraph.', how:'Closing words first. Then the big idea in new words. No new detail.'}`
- **Try 2** `{type:'dictation', hear:'In the end, every boy finished his learning.', w:['In','the','end,','every','boy','finished','his','learning.'], extra:['end.','Every'], say:'Hear Rabbi Gabay's closing. Build it.', how:'Listen for each word. A comma comes after In the end.'}`
- **Try 3** `{type:'write', q:'Write Akiva's closing sentence for the siyum.', p:['Learning with Zeidy is my best time.','We learn every Tuesday night.','Zeidy makes me hot cocoa.','He tells me stories about his rebbe.'], bank:['That is why','In the end,','Now you know'], caps:true, own:true, min:5, max:14, keys:[{w:['that is why','in the end','now you know','so'], tip:'Start with closing words, like That is why.'},{w:['Zeidy','learn','learning','Tuesday','time','love','favorite','best'], tip:'Say the big idea again: learning with Zeidy.'}], traps:[{w:['also'], soft:true, tip:'Also brings a new detail. Say the big idea again.'}], model:'Now you know why I love learning with Zeidy.', say:'Write the closing. Say the big idea in new words.', how:'Pick closing words. Then tell why learning with Zeidy is best. No copy.'}`

### L03.15 Friendly Letter (`mission`, Refael's letter to Yerushalayim)
- **today:** Write a friendly letter with all five parts. **done:** 'Date, *greeting*, body, *closing*, name: all five!'
- **Hook** `{kind:'mystery', pic:'✉️'}` (look: an airmail envelope, drawn in code, open on a table; the letter inside has only two lines)
  - t: 'Yosef got a letter. It said: I lost my tooth! It fell out in my apple.'
  - q: 'Who wrote it? Who is it for?' (no buttons)
  - pay: 'Nobody knows! It has no *greeting* and no *name*. A letter needs *five parts*.'
- **Learn 1** (I do, we do; making): t: 'A *friendly letter* has five parts, top to bottom.'
  act `{type:'label', pic:'letter', words:{date:'May 4', greeting:'Dear Yosef,', body:'I lost my first tooth! It fell out in my apple.', closing:'Your friend,', name:'Refael'}, spots:[{at:'date', tell:'The date tells when you wrote it.'},{at:'greeting', tell:'The greeting says hello. A comma comes after the name.'},{at:'body', tell:'The body tells your news.'},{at:'closing', tell:'The closing says goodbye, like a closing sentence.'},{at:'name', tell:'Your name comes last. Now Yosef knows who wrote it!'}], say:'Label the five parts of Refael's letter.', how:'Read each line. Dear says hello. Goodbye comes just before the name.'}`
- **Learn 2** (we do; making): t: 'A *greeting* starts with a capital. A *comma* ends it.'
  act `{type:'dictation', hear:'Dear Rabbi Gabay,', w:['Dear','Rabbi','Gabay,'], extra:['dear','Gabay.'], say:'Hear the greeting. Build it.', how:'Dear starts with a capital. A comma comes after the name.'}`
- **Learn 3** (chant): t: 'Say the *five parts* in order.' m `{type:'chant', lines:['Date, then Dear,','the body, the news,','Closing says bye,','then my name: done!']}`
- **Try 1 (WAITING-KIT: edit)** `{type:'edit', q:'Yosef wrote back fast. He made four mistakes.', t:'dear refael. Your tooth story made me laugh. your friend. Yosef', fix:[{at:'dear', to:'Dear', o:['DEAR'], why:'Dear starts with a capital.'},{at:'refael.', to:'Refael,', o:['Refael.','refael,'], why:'A name gets a capital. A comma ends the greeting.'},{at:'your', to:'Your', o:['YOUR'], why:'A closing starts with a capital.'},{at:'friend.', to:'friend,', o:['friend!','friend'], why:'A comma ends the closing.'}], say:'Fix the greeting and the closing in Yosef's letter.', how:'Check each greeting and closing: a capital first, a comma last.'}`
- **Try 2** `{type:'write', what:'body', q:'Refael wants a picture of the Kosel. Write the body: ask Yosef.', caps:true, min:4, max:14, keys:[{w:['picture','photo'], tip:'Ask for the picture.'},{w:['Kosel','Wall'], tip:'Say which picture: the Kosel.'}], model:'Please send me a picture of the Kosel.', say:'Write the body. Ask Yosef for a Kosel picture.', how:'The body tells why you write. Ask nicely, in one sentence.'}`
- **Try 3** `{type:'order', steps:['October 2','Dear Rabbi Gabay,','May our class visit your sukkah?','Your student,','Refael'], say:'Put Refael's letter in order, top to bottom.', how:'The date is on top. Your name is last.'}`

### L03.16 Book Response (`levels`, the class library corner)
- **today:** Tell what you think of a book, and prove it. **done:** 'Say what you *think*. *Prove* it with the book.'
- **Hook** `{kind:'wouldyou', pic:'📚'}` (look: the inside cover of the book with two cards stuck in it, drawn in code)
  - t: 'Two boys left cards in the book. Card 1: "Good book." Card 2: "Funny! Dovid laughed so loud that Ari woke up."'
  - q: 'Which card makes you want to read it?' o: ['Card 1','Card 2']
  - pay: 'Card 2 *proves* it with the story. Today you write one.'
- **Learn 1** (read): t: 'Read the story. Do you *like* it? Think why.' act `{type:'read', text:'C23.ST.01', say:'Read the story "The Noise in the Sukkah".', how:'Read every page. Tap a word to see what it means.'}`
- **Learn 2** (picture): t: 'Say what you *think*. Then *prove* it with the story.'
  m `{type:'organizer', shape:'chain', join:'because', cards:['Dovid was brave.','He clicked on his flashlight.']}`
- **Learn 3** (Who's right; the heart): `{who:{q:'Opinion: The squirrel was *hungry*. Who proved it with the story?', o:[['Moshe','The squirrel ate a big carrot.'],['Avi','It was holding a piece of challah.']], a:1, why:'Moshe's detail is *not in the story*. Look back to check.'}}`
- **Learn 4** (move): t: 'Hand on heart: I *think*. Tap the book: I *prove*!' m `{type:'move', t:'Hand on your heart: what I think. Tap the book: here is my proof!'}`
- **Try 1** (level 1) `{type:'proof', text:'C23.ST.01', q:'Opinion: The ending was funny. Find a sentence that proves it.', proof:'A very small guest with a very big tail', look:'a funny line at the very end', say:'Find the proof in the story.', how:'Look at the last page. What did Dovid tell the club?'}`
- **Try 2** (level 2) `{type:'organizer', shape:'mountain', cards:['Dovid hears scratch, scratch.','He clicks on his flashlight.','Two shiny eyes look back: a squirrel!','They put the challah in a box.'], extra:['The squirrel eats a carrot.'], say:'Climb the story. Put what happened on the mountain.', how:'Start low with the noise. The big moment is on top. One card is not in the story.'}`
- **Try 3** (level 3) `{type:'write', q:'Write a card for the book. What do you think? Prove it.', plan:['What I think','Because ...','Proof from the story'], lines:3, min:8, max:30, keys:[{w:['like','liked','love','loved','funny','scary','great','fun','best','exciting'], tip:'Say what you think of the story.'},{w:['because'], tip:'Tell why with because.'},{w:['squirrel','flashlight','challah','eyes','scratch','Ari','laughed','tail','schach','guest','blanket','snoring'], tip:'Prove it with something from the story.'}], traps:[{w:['carrot','shoe'], tip:'Is that really in the story? Look back.'}], model:'I liked the story because it was funny. Dovid laughed so loud that Ari woke up.', say:'Write your card: what you think, because, and proof.', how:'Say what you think. Add because and why. Then a detail from the story.'}`

**Names across the unit:** Yehuda and Shimi Toledano, Abba, Bubby; Shmuel and Eli Abergel, Yaakov, Nissim, Mr. Peretz; Akiva, Binyamin, Dov, Zeidy, Rabbi Gabay; Refael Mizrachi, Yosef; Moshe, Avi, and the story's Dovid and Ari (Ashkenazi and Sefardi). **Food:** Pesach matzah and grape juice, hamantaschen, the Purim seudah's challah and soup, the siyum cake, Zeidy's hot cocoa, an apple. **Places:** the attic and the Pesach kitchen, the street on Purim, the shul, the siyum hall, a letter to Yerushalayim, the class library corner. No Divine Name anywhere; no kodesh text (the siyum is a setting only, with no text learned on screen).

## Checks on the plan

### The read-aloud check (A3): every line read as a Grade 2 boy alone
Words he might stumble on, and what the plan does with each:
- **attic** (.04 hook): kept; the hook picture shows the box coming down a ladder from the attic. **polishes**, **becher** (.04 L2, a picture only, read aloud): kept (becher is his word at home). **chametz** (.04 Try 3, only in the key list, never on screen): fine.
- **topic sentence**, **detail** (.04): the lesson's 2 new words, taught with the box and web pictures the first time they appear.
- **paragraph** (.05 L1): the lesson's 1 new word, taught with Shmuel's page on screen ("sentences about one idea"). It is kept out of .04 on purpose (.04 already has 2 new words).
- **neighbors**, **doorbell**, **hamantaschen**, **groggers**, **Megillah** (.05): everyday for a frum Grade 2 boy on Purim; read aloud on every screen.
- **closing sentence** (.06): the 1 new word, taught on the timeline. **cocoa** (.06 Try 3 text): kept (read aloud, and Zeidy's cocoa is the warm detail).
- **greeting**, **body** (.15): the 2 new words, each taught on the letter picture with its tell line. **Yerushalayim**, **Kosel** (.15): his words. **airmail** is not on screen (picture only).
- **opinion** (.16): retrieved from WRIT.PARA.L03.01 My Opinion, not new. **prove** (.16): the 1 new word, with the *because* chain picture. **schach** (the story): the story's word box explains it.
- **School words** (identify, determine, categorize ...): none. **Word parts or codes:** none.

### The capped-list check (A5), in the boy's order (= the id order)

| | .04 | .05 | .06 | .15 | .16 |
|---|---|---|---|---|---|
| style | discover | workshop | story | mission | levels |
| setting | Erev Pesach attic | Purim page | class siyum | letter to Yerushalayim | library corner, Sukkos story |
| hook kind | puzzle | whatswrong | story | mystery | wouldyou |
| hook buttons | none | 3 | none | none | 2 |
| hook look | attic box, blank tape | lined page with a mask | stage: microphone, cake | airmail envelope | two cards in a book cover |
| first Try it | evidence | write | tiles | edit | proof |
| Try it order | evidence tiles write | write findall cloze | tiles dictation write | edit write order | proof organizer write |
| the one big model (A5) | box web (L1) | page frame he rebuilds (L2) | paragraph timeline (L1) | the letter he labels (L1) | story mountain (Try 2) |
| judging | - | Who's right | - | - | Who's right |
| sort / match | sort (L3) | - | sort (L3) | - | - |
| hop / order / tiles | tiles | - | tiles | order | - |
| song or move | move | move | move | chant | move |

1. **Inside each lesson:** no kind twice anywhere (learn and Try together); sort + match at most 1 (only .04 and .06, one sort each); a model he works with in every lesson.
2. **Number-line hop:** none. **Order strip:** only .15 (1 of 5 lessons; gate `ordermix` allows 1). **Tiles:** .04 and .06, once each, never in a row. **Card left, tap-tiles right:** at most half the screens; every lesson gives one screen to one big model (row above).
3. **Hooks:** five kinds, five looks; guess buttons only .05 and .16, never two in a row (and .04 follows WRIT.ESSAY.L03.01's button-free hook; .15, button-free, follows WRIT.ESSAY.L03.07's two-button hook).
4. **Styles:** five styles in five lessons. **First Try it:** five different kinds. **Try orders:** all different; `write` sits third, first, third, second, third.
5. **Who's right:** .05 and .16 (2 of 5, not neighbours). **Mistake activities (`mis:true`):** none. Judging at most 1 per lesson.
6. **Gimmick words (A7):** code, secret, mission, detective, expert, level, challenge: none on any screen. "Label" runs through .04's hook, L1 and L2 only (the concrete model), never into the help boxes. No "Challenge" line, no "Mistake Detective".
7. **Settings (A7):** five different moments; none matches its other-row neighbour (WRIT.ESSAY.L03.01: Rabbi Feld's class book and the corner grocery; WRIT.ESSAY.L03.07: a Motzei Shabbos card for Bubby, so .15 writes to a friend, not a grandparent).
8. **Song or move (A8):** four moves, each acting out its own skill (cover, snip, circle back, heart and book); one chant, in .15 only (the five parts in order are a fact worth memorizing; 4 short lines; .06 before it has none).
9. **Real making (A4):** 2, 2, 3, 4, 2 screens (hop, tiles and order not counted). New kit kinds in every lesson (organizer, write, label, edit).

### Pattern check against PATTERNS.md (2026-11-29 15:50)
- **storymap** (the coordinator's "new habit"): once in the unit (.05 L2), where the skill is rebuilding a page; never a first Try it.
- **barmodel, the frog hop, order strips, plain sort and match, "Mistake Detective", stock "Who's right?"**: no barmodel or hop; one order strip; 2 sorts in 26 screens; no match; Who's right in 2 of 5, each on a different mistake (same boy wrong idea; a proof not in the story), both with new names and a new form of answer.
- **"Card left, small tap-tiles right"**: every lesson has one whole-screen model (above).
- **Reach for these**: write (4 lessons), organizer (3: web, mountain, and a chain picture), label (.15), edit (.15); hooks with no buttons (3 of 5), a real object (the attic box, the envelope, the book cover).
- **Same move look**: the player draws every move card alike; the plan varies the action (cover, snip, circle, heart and book) and puts a chant in .15.

## Which check question each part teaches

**L03.04** (3 fixed questions: "just right, just one detail, or a question?")
- Q1 (the club cleans up: just right): learn 1 (the label covers everything), learn 2 (the topic sentence covers all), learn 3 (the "Just right" bin), Try 2, Try 3.
- Q2 ("Yossi polishes the becher": just one detail): learn 3 (the "Just one detail" bin, the same shape), Try 2 (the one-detail trap tile), Try 3 (the soft note on one detail).
- Q3 ("Does Chaim like birds?": a question): learn 3 (the "A question" bin), Try 3 (the "does / do you" trap), learn 3 title ("A question does not tell").

**L03.05** (3 fixed questions: keep it or cut it; the decoy is always "keep it: it is about the shul / Dovid")
- Q1 (shul's brown door: cut, though it is about the shul): hook (same day, wrong idea), learn 2 (extra "Purim comes in Adar"), Try 2 (the green mask), Try 3.
- Q2 (Dovid's new shoes: cut, though it is about Dovid): learn 3 (Who's right: same boy, wrong idea), Try 2 ("Eli is seven years old").
- Q3 (Chaim puts his siddur in his bag: keep): learn 2 (four keeps), Try 1 (he writes a detail that fits).

**L03.06** (2 tap questions and 1 build)
- Q1 ("Now you know why the library is always neat": a good closing): learn 2 (closing words + the big idea), learn 3 (the "Good closing" bin), Try 1, Try 3.
- Q2 ("Chaim's new hat is blue": it adds a new detail): learn 3 (the "New detail" bin), Try 1 (the new-detail trap tile), Try 3 (the "also" note).
- Q3 (build "In the end, / the club is / Mr. Fine's best helper."): Try 1 (closing words first, then the big idea), Try 2 ("In the end," with its comma).

**L03.15** (3 fixed questions)
- Q1 ("Your friend," just before his name: the closing): learn 1 (he labels "Your friend," as the closing), Try 1 (fixes "your friend."), Try 3.
- Q2 (which closing is written right: "Love,"): learn 2 (a capital and a comma), learn 1 (closing tell line), Try 1 (capital and comma on the closing).
- Q3 (what goes at the very top: the date): learn 1 (date spot, "top to bottom"), learn 3 (chant: "Date, then Dear"), Try 3 (the date on top).

**L03.16** (3 fixed questions on "The Noise in the Sukkah")
- Q1 ("I liked the story because it was good": what is missing? a detail from the story): hook (Card 1 vs Card 2), learn 2 (opinion + *because* + proof), Try 3 (the proof key: a story detail).
- Q2 ("Dovid pulled his blanket up to his nose": a detail from the story): learn 1 (he reads it), Try 2 (he rebuilds the events), Try 1 (a detail is a sentence in the book).
- Q3 ("The squirrel hid in Ari's shoe": really in the story? no): learn 1 (reads it), learn 3 (Who's right: a detail not in the story), Try 2 (the carrot card fits nowhere), Try 3 (the carrot / shoe trap).

**Check-question problems:** none found. All 15 have one right answer, none prints its answer, none is typed. (.06 Q3 is a build in tiles; its three tiles go only one way.)

## Kit needs and decisions
- **K1: `edit` (KIT-WISHLIST line 8)**, finished on `claude/work-kit-edit-1`, not yet on main. .15 Try 1 waits for it (WAITING-KIT). It is the right tool: A1 "Grammar: edits a real note, letter or sign, fixes it". Never faked.
- Everything else is in today's kit: write, organizer (web, chain, mountain; m pictures), label (pic `letter` with `words`), storymap, timeline, dictation, findall, cloze, evidence, tiles, sort, order, read, proof.
- **Art:** nothing to order. Three small pictures drawn in code (SVG, added to `art/` with catalog rows): the attic box with blank tape (.04 hook), the airmail envelope (.15 hook), the book cover with two cards (.16 hook). The rest are kit models and emoji scenes.
- **Visual support (docs/VISUAL-SUPPORT.md):** parts of a whole (the parts of a paragraph, the parts of a letter) is HIGH: he builds each one (.04 web, .05 page frame, .06 timeline with Start and End, .15 letter label). Order of events in .16's story is HIGH (check Q2 and Q3 turn on what really happens): he builds the story mountain. The builder copies this into `docs/visual-plans/G2-WRIT.PARA.md` with batch 1.

## Fresh plan reviewer's verdict
(waiting for review)
