# G3-LANG.SENT: Grade 3 sentences (LANG.SENT.L04.01-.04), Round 2 unit plan

**What the HoS asked for, in his words:** "Rich activities, varieties ... no repetition, no routine. Not so much judging. Boys learning and producing: building, explaining, solving."
**The one-line check for this unit:** a Grade 3 boy builds, joins, splits and smooths real sentences: he sorts sentences by how they are built, joins two ideas with the right joiner, fixes run-ons two ways, and combines choppy sentences for a letter.

## Read this first
- **The unit is .01-.04** (BOARD.md: 4 lessons, all Round 1 new-shape upgrades). Data: `src/U_G3_LANG_SENT.html` (one file per unit, master prompt 4.2); the Round 1 copies stay in `src/CoreDataG1.html` as the fallback. The boy's order is the id order.
- **Check questions** (dumped with `buildMission`; retry sets in CoreDataG1):
  - .01: "Yaakov fixed his bike." simple; "The sun set, and the stars came out." compound; "Because it was late, we went home." complex. Retry: which word makes a compound sentence (but); which word starts a complex part (if); "Shimon read, and Eli drew." compound.
  - .02: "When the lights went out": it needs the rest; "___ it rains tomorrow, we will play inside. Nobody knows yet." If; "Since Eli was sick, he stayed home": since = because. Retry: which part cannot stand alone; where the comma goes; "___ it gets dark, we light the lamp" (When).
  - .03: "The oven beeped, Ima took out the kugel": a comma alone is not enough; fix "Naftali was cold he put on a coat": split it with a period; "The baby smiled we all laughed.": a run-on. Retry: which is correct; which word shows the result (so); "The bus came we got on." a run-on.
  - .04: "Naftali swam. Naftali dove.": join the actions; "The puppy is small. The puppy is fluffy.": join the describers; what you say only once: the part that repeats. Retry: combine the icy road; Chaim hopped and skipped; what repeats in "The tea is hot. The tea is sweet."
  - All fair: one right answer each, nothing printed on screen.
- **Kit:** combine (join two sentences, the right joiner), edit (fix a run-on in a real text: a period and a capital), organizer (compare chart, chain), write, dictation. Tested in the page: edit accepts a punctuation fix (fun → fun.), combine accepts a custom result (Naftali swam and dove.), write cannot use and/but/so as keys (the kit treats them as clause breaks), so joining is done with combine.

## The plan

| | **.01** simple, compound, complex | **.02** when, if, since | **.03** run-ons | **.04** combining |
|---|---|---|---|---|
| **What a writer does** | Counts whole ideas and looks at the joiner | Uses a leaning part (when, if, since) with a whole idea and a comma | Hears where one idea stops; splits it or joins it | Hears the repeat and says it once |
| **Style** | `levels` (one idea, two joined, one leaning) | `case` (the half sentences) | `workshop` (the class paper) | `mission` (a smooth letter to Zeidy) |
| **Setting** | the Lag BaOmer bonfire | a rainy Sunday at home | the Yeshiva Weekly class paper | a letter to Zeidy in Eretz Yisrael |
| **Hook** | `compare`, no buttons | `whatswrong`, 3 buttons | `notice`, no buttons | `riddle`, 3 buttons |
| **Real making** | organizer (compare), combine, dictation | combine, write, dictation | dictation, combine, organizer (compare) (+ edit) | combine, write, dictation |
| **Judging** (sorts and matches) | the learn sort | the learn match | the learn sort | the match |
| **Move** | move (4th) | move (3rd) | move (1st) | move (2nd) |
| **New words (A3)** | compound, complex (simple is known) | none (when, if, since are known words) | run-on | none |

## The lessons, every text in full (version 4, after lesson review round 2; generated from the lesson data)
The hook's `pay` line is shown on the DONE screen, never on the hook itself.

### LANG.SENT.L04.01 (levels)
- today: Tell simple, compound and complex sentences apart
- **Hook** (puzzle, pic 🔥): t "We sang. We sang, and Eli drummed. When the fire grew, we sang." q "What changes from one sentence to the next?" (no buttons). pay (shown on DONE) "Simple: one idea. Compound: two joined. Complex: one leans on another!"
- **Learn**
  1. t "A *simple* sentence is one whole idea." act {"type":"sort","bins":["a whole idea","not a whole idea"],"cards":[["The fire crackled.",0],["when the wood burned",1],["We roasted corn.",0],["after the bus came",1],["Ari found sticks.",0],["because the bus was late",1]],"say":"Sort each one: a whole idea, or not.","how":"Read it alone. Does it tell a whole thought?"}
  2. t "Join two whole ideas with and, but or so: *compound*." act {"type":"cloze","t":"The fire was hot, ___ we stepped back.","o":["so","or","because"],"a":"so","say":"Pick the word that joins the two ideas.","how":"Two whole ideas, and the second is what happened next. Which joiner fits?"}
  3. t "When, if or because starts a part that leans: *complex*." m {"type":"organizer","shape":"compare","cols":["simple","compound","complex"],"rows":["example"],"cards":["We sang.","We sang, and Eli drummed.","When the fire grew, we sang."]}
  4. t "Show the three *kinds* with your hands!" m {"type":"move","t":"One finger: simple! Two fingers side by side: compound! One hand resting on the other: complex!"}
- **Try it**
  1. {"type":"organizer","shape":"compare","title":"Bonfire sentences","cols":["simple","compound","complex"],"rows":["the fire","the food"],"cards":["The fire crackled.","The fire crackled, and sparks flew.","When the fire crackled, Moshe jumped.","We ate corn.","We ate corn, but Ari ate potatoes.","Because we were hungry, we ate corn."],"say":"Put each sentence in its box.","how":"Count the whole ideas first. Then look at the joiner between them."}
  2. {"type":"write","q":"The fire burned down. What happened next?","what":"sentence","start":"When the fire died down,","model":"When the fire died down, we walked home.","keys":[{"w":["went","was","were","walked","sang","packed","cleaned","sat","said","got","put","left","ate","saw","ran","came","slept","talked","looked","poured","carried","drove","took","made","stayed","waited","cheered","yawned","davened","thanked","played","told","heard","felt","smelled","counted","helped","watched","danced","stood","drank","hugged","rode","grabbed","lit","clapped","laughed","jumped","climbed","picked","washed","swept","kept","found","brought","gave","threw","stamped","roasted","stretched","whispered","shouted","smiled","rested","opened","closed","turned","hurried","said"],"tip":"Add a whole idea: tell what you did."}],"min":3,"max":10,"say":"Finish the complex sentence. Tell what you did.","how":"The *when* part is done. Add a whole idea after the comma."}
  3. {"type":"dictation","hear":"When the fire grew big, we stepped back.","w":["When","the","fire","grew","big,","we","stepped","back."],"extra":["big","We"],"say":"Tap Hear it. Build the complex sentence.","how":"The *when* part comes first. A comma ends it."}
- done: "You know *simple*, *compound* and *complex* sentences!"

### LANG.SENT.L04.02 (case)
- today: Join ideas with when, if and since
- **Hook** (mystery, pic 🚪): t "A sign on the door says: When the rain stops." q "What is wrong with the sign?" o It needs the rest. / It needs a question mark. / Nothing is wrong.. pay (shown on DONE) "When the rain stops ... what? A *when* part needs the rest of the sentence!"
- **Learn**
  1. t "Parts with *when*, *if*, *since* or *after* need more." act {"type":"findall","q":"Rainy Sunday notes","grid":["when the rain stops","we play ball","if it thunders","Ima made soup","since it is wet","after lunch ends"],"find":["when the rain stops","if it thunders","since it is wet","after lunch ends"],"findSay":"part that needs more","say":"Tap every part that needs more.","how":"Read it alone. Does it leave you asking: then what?"}
  2. t "Each *joiner* has its own meaning." act {"type":"match","pairs":[["when","at that time"],["if","maybe, nobody knows yet"],["since","because"]],"say":"Match each joiner to what it means.","how":"Say a sentence with each one. What does it tell you?"}
  3. t "The part that needs more *leans* on a whole idea." m {"type":"move","t":"Hold up one hand: the leaning part. Catch it with your other hand: the whole idea!"}
- **Try it**
  1. {"type":"combine","a":"Eli wore boots.","b":"The street was wet.","o":["since","but","or"],"j":"since","say":"Join them to tell why Eli wore boots.","how":"The second idea is the reason. Which joiner means *because*?"}
  2. {"type":"write","q":"The lights flicker in the storm. Finish the sentence.","what":"sentence","start":"If the lights shut off,","model":"If the lights shut off, we will light candles.","keys":[{"w":["will","can","could","might","would","should","i'll","we'll","they'll","he'll","stay","play","read","bake","build","learn","light","use","get","find","sit","sing","tell","eat","wear","have","draw","wait","call","look","grab","take","drive","bring","turn","make","hold","open","sleep","tell","need","put","ask","help","fix","hide","hug","cuddle","sing","daven","count","listen","go","gets","get","feel","run","search","pull"],"tip":"Tell what you will do if the lights shut off."}],"min":3,"max":10,"say":"Finish the sentence. Tell what you will do.","how":"The *if* part is done. Add a whole idea: what will you do?"}
  3. {"type":"dictation","hear":"When the rain stopped, we jumped in puddles.","w":["When","the","rain","stopped,","we","jumped","in","puddles."],"extra":["stopped","If"],"say":"Hear it, then build the sentence with its comma.","how":"When the *when* part comes first, a comma follows it."}
- done: "*When*, *if* and *since* start a part that leans on a whole idea!"

### LANG.SENT.L04.03 (workshop)
- today: Fix a run-on: split it or join it
- **Hook** (notice, pic 📰): t "The class paper says: The bell rang we ran out the door." q "Read it out loud. Where should you stop?" (no buttons). pay (shown on DONE) "After *rang*! Two ideas need a stop, or a joiner like *so*."
- **Learn**
  1. t "Stop at the end of each *idea*!" m {"type":"move","t":"Read a sentence out loud. Clap at the end. Two ideas: two claps, or one joiner!"}
  2. t "A *run-on* has two ideas, no period, no joiner." act {"type":"sort","bins":["written right","a run-on"],"cards":[["The kettle whistled Abba poured tea.",1],["The kettle whistled, so Abba poured tea.",0],["Dovi slipped he got up fast.",1],["Dovi slipped. He got up fast.",0],["The phone rang, Eli answered it.",1],["The phone rang, and Eli answered it.",0]],"say":"Sort each one: written right, or a run-on.","how":"Find the two ideas. Is there a period, or a comma plus a joiner?"}
  3. t "Fix it: *split* it with a period, then a capital." act {"type":"tiles","w":["The","bell","rang.","We","ran","outside."],"extra":["rang","we"],"say":"Split the run-on: The bell rang we ran outside.","how":"The first idea ends with a period. The next starts with a capital."}
- **Try it**
  1. {"type":"edit","t":"The fair was fun we won a prize. Rebbe smiled at us.","fix":[{"at":"fun","to":"fun.","o":["fun,"],"why":"Two ideas: put a period after fun."},{"at":"we","to":"We","o":["wee"],"why":"A new sentence starts with a capital."}],"say":"Fix the run-on in our class paper.","how":"Find where the first idea ends. Then fix the start of the next one."}
  2. {"type":"combine","a":"It rained hard.","b":"We played inside.","o":["so","if","or"],"j":"so","say":"Fix \"It rained hard we played inside\" by joining it.","how":"Which joiner shows the *result* of the rain?"}
  3. {"type":"organizer","shape":"compare","title":"Run-on or fixed?","cols":["run-on","fixed"],"rows":["the snow","the game"],"cards":["It snowed we built a snowman.","It snowed, so we built a snowman.","The game ended we went home.","The game ended. We went home."],"say":"Sort the sentences: run-on or fixed.","how":"Look between the two ideas. Is there a period, or a comma plus a joiner?"}
- done: "You fixed run-ons: *split* them, or join them with a joiner!"

### LANG.SENT.L04.04 (mission)
- today: Combine two short sentences into one
- **Hook** (riddle, pic ✉️): t "I am one sentence made from two. Nothing repeats in me." q "Which one am I?" o Ari read and wrote. / Ari read. Ari wrote. / Ari read Ari wrote.. pay (shown on DONE) "*Ari read and wrote.* The part that repeats is said only once!"
- **Learn**
  1. t "Skated and slid are *actions*. Say Yossi once." act {"type":"combine","a":"Yossi skated.","b":"Yossi slid.","o":["and","if","because"],"j":"and","r":"Yossi skated and slid.","say":"Join the two sentences into one.","how":"Yossi is in both. Say his name *once*."}
  2. t "Say the *repeat* only once." m {"type":"move","t":"Stand up for each sentence. Choppy: stand, sit, stand. Smooth: stand once!"}
  3. t "Gray and soft are *describers*. Join them with *and*." act {"type":"tiles","w":["The","kitten","is","gray","and","soft."],"extra":["kitten."],"say":"Build one sentence from: The kitten is gray. The kitten is soft.","how":"Say *The kitten is* once. Then join the two describers."}
  4. t "A describer can sit *before* the thing: the steep hill." m {"type":"tiles","w":["We","climbed","the","steep","hill."],"hi":[3]}
- **Try it**
  1. {"type":"write","q":"Your letter to Zeidy says: \"The pond was frozen. We skated on the pond.\"","what":"sentence","model":"We skated on the frozen pond.","keys":[{"w":["frozen"],"tip":"Keep the describer: frozen."},{"w":["skated"],"tip":"Keep what we did: skated."}],"min":4,"max":7,"say":"Write it as one smooth sentence.","how":"Say *the pond* once. Tuck the describer in front of pond."}
  2. {"type":"match","pairs":[["The box was big. Moshe opened the box.","Moshe opened the big box."],["The box was big. The box was heavy.","The box was big and heavy."],["Moshe opened the box. Moshe smiled.","Moshe opened the box and smiled."]],"say":"Match each choppy pair to its smooth sentence.","how":"Find what repeats in each pair. Then find the sentence that says it once."}
  3. {"type":"findall","q":"Your letter to Zeidy","grid":["We baked and ate.","We baked. We ate.","We ate the sweet cake.","The cake was sweet. We ate the cake.","Abba read and smiled.","Abba read. Abba smiled."],"find":["We baked and ate.","We ate the sweet cake.","Abba read and smiled."],"findSay":"smooth sentence","say":"Tap every smooth sentence for the letter.","how":"A smooth sentence says the repeat only once."}
- done: "You combined short sentences: say the *repeat* once!"


## Variety check (version 3)
| | Hook | Learn | Try it | real making | tiles |
|---|---|---|---|---|---|
| .01 | puzzle, no buttons | sort, cloze, compare picture, move | organizer (compare), write, dictation | organizer, write, dictation | 0 |
| .02 | mystery, 3 buttons | findall, match, move | combine, write, dictation | combine, write, dictation | 0 |
| .03 | notice, no buttons | move, sort, tiles | edit, combine, organizer (compare) | combine, organizer | 1 |
| .04 | riddle, 3 buttons | combine, move, tiles | write, match, findall | combine, write | 1 |

Four styles, four hook kinds, four first Try it kinds (organizer, combine, edit, write), no Try it order twice, no Who's right, no hop, no order strip. Combine in 3 of 4 lessons (each a different job: since; fixing a run-on by joining; joining two actions). Dictation in 2 of 4. No wrapper words.

## Lesson review round 1 and bored-boy test (fixed)
- Round 1 scores (points 1-11, Fun): .01 5 4 4 3 3 3 4 4 4 4 4 3 · .02 5 4 4 3 3 4 5 4 4 4 3 3 · .03 4 4 4 3 4 4 4 4 4 3 3 3 · .04 5 3 4 3 3 4 3 3 4 4 3 3. Every answer key right; nothing below 3.
- REQUIRED: .04's combine offered *so* ("Yossi skated, so Yossi slid" is fair): now *and / if / because*, and the card teaches *actions* (the check question's word).
- Bored-boy: the unit was "the same three games" (join two sentences, write with a starter, "Tap Hear it. Build ..."). Now .01 has no combine (a write: "When the fire died down, ..."), .03's split is built from tiles (not a dictation), .04 ends with a find-the-smooth-sentences screen (not a dictation); the help lines differ; .02's hook is a mystery; .04's move is a whole-body move; the .04 match pairs all start with the same name, so he must read to match.
- Also: .03's join now fixes a real run-on ("It rained hard we played inside"); .02's learn card names *after*; the write starters no longer contain a key word (tested: a starter with a key let any ending pass; "When the fire died down, the big blue sky." now fails, fair endings pass).

## Lesson review round 2 (fixed)
- Scores (points 1-11, Fun): .01 4 4 4 3 3 4 4 3 4 4 4 3 · .02 4 3 4 3 3 4 4 3 4 4 3 3 · .03 5 4 3 3 4 4 4 3 4 3 3 3 · .04 4 3 3 2 3 4 3 4 4 3 3 3. Every answer key right.
- .01 and .02 writes refused fair answers: key lists widened (watched, danced, stood, drank, rode, lit ...; go, get, gets ...), at least 3 of his own words, and .02's starter is "If the lights shut off," (the old one contained *goes*, a key). Tested in the page with fair and junk endings.
- .03: the move said "two ideas need two claps", but joining with a joiner is also right: now "two claps, or one joiner".
- .04 (thinking = 2; retry untaught): a new learn card teaches tucking a describer before the thing (the steep hill); the write is now "The pond was frozen. We skated on the pond." with no starter (he must find what repeats and tuck *frozen* in: tested); the match pairs are three different kinds of combining from the same two sentences about Moshe's box (so spotting a shared verb no longer works); the findall no longer has an untaught doer-join, and each smooth sentence's choppy pair is on screen.
- Optional taken: .01's cloze offers *or* instead of the defensible *when*; .01's organizer help no longer teaches the "look for and" shortcut.

## Lesson review round 3 (final, A9) and what was fixed after it
Scores (points 1-11, Fun): .01 4 4 4 3 3 4 4 2 4 3 3 3 · .02 4 3 4 3 3 4 4 2 4 3 3 3 · .03 4 4 3 3 4 4 4 4 4 3 3 3 · .04 4 3 3 3 3 4 3 2 4 3 3 3.
- .01 (8 = 2): the write still refused fair answers (had, toasted, listened, started, became): many more verbs, including base forms the kit's ending rule extends (toast → toasted). Tested: 6 fair answers pass, a non-sentence fails.
- .02 (8 = 2): check question 1 ("___ it rains tomorrow ... Nobody knows yet. Which word fits?") let *After* be defended: now "Which word means maybe, nobody knows yet?" (src/CoreDataG1.html).
- .04 (8 = 2): the write accepted "We skated. The pond was frozen." and the run-on: a trap on *was frozen* ("Tuck frozen in front of pond"); the help line no longer writes the answer. Tested.
- .03: the edit's silly choice *wee* is now *Us*.
- Visual Support Plan added: docs/visual-plans/LANG.SENT.L04.md. No 4th round (A9).

## Master prompt 4.3 (2026-11-30): changes to pass the new rules
- A real opening picture in every hook, all reused from the art library: .01 *bonfire-by-lake* (Lag BaOmer night), .02 *puddles-on-dirt-road* (a rainy Sunday), .03 *kettle-with-steam* (the run-on is now "The kettle whistled Zeidy poured tea."; the sort card and the split tiles swap to the bell sentence and the kettle sentence to match), .04 *core-w13-letter-today* (a letter for Zeidy).
- Every sentence 8 words or fewer and every block 20 words or fewer (hook, learn, Try it questions).
- No move two lessons in a row: moves only in .01 and .03. .02 gets a picture model instead (the leaning part shown in orange tiles: *When the rain stops,* we play ball.).
- No write as a counted "making" problem (this is a LANG unit); organizer in 2 of 4; write as the last Try it in 0 of 4; no "What's wrong?" hook.
- Played again as a made-up boy at 1366x768 and 390x844: all four reach the end; pictures refreshed in docs/screens/G3-LANG.SENT/.
