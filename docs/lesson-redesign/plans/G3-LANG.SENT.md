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

## The lessons, every text in full (version 2, after the plan review; generated from the lesson data)
The hook's `pay` line is shown on the DONE screen, never on the hook itself.

### LANG.SENT.L04.01 (levels)
- today: Tell simple, compound and complex sentences apart
- **Hook** (compare, pic 🔥): t "We sang. We sang, and Eli drummed. When the fire grew, we sang." q "What changes from one sentence to the next?" (no buttons). pay (shown on DONE) "Simple: one idea. Compound: two joined. Complex: one leans on another!"
- **Learn**
  1. t "A *simple* sentence is one whole idea." act {"type":"sort","bins":["a whole idea","not a whole idea"],"cards":[["The fire crackled.",0],["when the wood burned",1],["We roasted corn.",0],["after the bus came",1],["Ari found sticks.",0],["because the bus was late",1]],"say":"Sort each one: a whole idea, or not.","how":"Read it alone. Does it tell a whole thought?"}
  2. t "Join two whole ideas with a *joiner*: and, but, so." act {"type":"cloze","t":"The fire was hot, ___ we stepped back.","o":["so","when","because"],"a":"so","say":"Pick the word that joins the two ideas.","how":"Two whole ideas, and the second is what happened next. Which joiner fits?"}
  3. t "When, if or because starts a part that leans: *complex*." m {"type":"organizer","shape":"compare","cols":["simple","compound","complex"],"rows":["example"],"cards":["We sang.","We sang, and Eli drummed.","When the fire grew, we sang."]}
  4. t "Show the three *kinds* with your hands!" m {"type":"move","t":"One finger: simple! Two fingers side by side: compound! One hand resting on the other: complex!"}
- **Try it**
  1. {"type":"organizer","shape":"compare","title":"Bonfire sentences","cols":["simple","compound","complex"],"rows":["the fire","the food"],"cards":["The fire crackled.","The fire crackled, and sparks flew.","When the fire crackled, Moshe jumped.","We ate corn.","We ate corn, but Ari ate potatoes.","Because we were hungry, we ate corn."],"say":"Put each sentence in its box.","how":"Count the whole ideas. Look for and, but, so, or when and because."}
  2. {"type":"combine","a":"Ari added a log.","b":"The fire grew taller.","o":["so","because","if"],"j":"so","say":"Join the two ideas into one compound sentence.","how":"The second idea is what happened next. Which joiner shows that?"}
  3. {"type":"dictation","hear":"When the fire grew big, we stepped back.","w":["When","the","fire","grew","big,","we","stepped","back."],"extra":["big","We"],"say":"Tap Hear it. Build the complex sentence.","how":"The *when* part comes first. A comma ends it."}
- done: "You know *simple*, *compound* and *complex* sentences!"

### LANG.SENT.L04.02 (case)
- today: Join ideas with when, if and since
- **Hook** (whatswrong, pic 🚪): t "A sign on the door says: When the rain stops." q "What is wrong with the sign?" o It needs the rest. / It needs a question mark. / Nothing is wrong.. pay (shown on DONE) "When the rain stops ... what? A *when* part needs the rest of the sentence!"
- **Learn**
  1. t "*When*, *if* and *since* start a part that needs more." act {"type":"findall","q":"Rainy Sunday notes","grid":["when the rain stops","we play ball","if it thunders","Ima made soup","since it is wet","after lunch ends"],"find":["when the rain stops","if it thunders","since it is wet","after lunch ends"],"findSay":"part that needs more","say":"Tap every part that needs more.","how":"Read it alone. Does it leave you asking: then what?"}
  2. t "*When* tells the time. *If* means maybe. *Since* means because." act {"type":"match","pairs":[["when","at that time"],["if","maybe, nobody knows yet"],["since","because"]],"say":"Match each joiner to what it means.","how":"Say a sentence with each one. What does it tell you?"}
  3. t "The part that needs more *leans* on a whole idea." m {"type":"move","t":"Hold up one hand: the leaning part. Catch it with your other hand: the whole idea!"}
- **Try it**
  1. {"type":"combine","a":"Eli wore boots.","b":"The street was wet.","o":["since","but","or"],"j":"since","say":"Join them to tell why Eli wore boots.","how":"The second idea is the reason. Which joiner means *because*?"}
  2. {"type":"write","q":"The lights flicker in the storm. Finish the sentence.","what":"sentence","start":"If the power goes out,","model":"If the power goes out, we will light candles.","keys":[{"w":["will","can","could","might","would","should","i'll","we'll","they'll","he'll","stay","play","read","bake","go","build","learn","light","use","get","find","sit","sing","tell","eat","wear","have","draw","wait","call","look","grab","take","drive","bring","turn","make","hold","open","sleep","tell","need","put","ask","help"],"tip":"Tell what you will do if the power goes out."}],"min":2,"max":10,"say":"Finish the sentence. Tell what you will do.","how":"The *if* part is done. Add a whole idea: what will you do?"}
  3. {"type":"dictation","hear":"When the rain stopped, we jumped in puddles.","w":["When","the","rain","stopped,","we","jumped","in","puddles."],"extra":["stopped","If"],"say":"Tap Hear it. Build the sentence with its comma.","how":"When the *when* part comes first, a comma follows it."}
- done: "*When*, *if* and *since* start a part that leans on a whole idea!"

### LANG.SENT.L04.03 (workshop)
- today: Fix a run-on: split it or join it
- **Hook** (notice, pic 📰): t "The class paper says: The bell rang we ran out the door." q "Read it out loud. Where should you stop?" (no buttons). pay (shown on DONE) "After *rang*! Two ideas need a stop, or a joiner like *so*."
- **Learn**
  1. t "Stop at the end of each *idea*!" m {"type":"move","t":"Read a sentence out loud. Clap at each period. Two ideas need two claps!"}
  2. t "A *run-on* has two ideas, no period, no joiner." act {"type":"sort","bins":["written right","a run-on"],"cards":[["The kettle whistled Abba poured tea.",1],["The kettle whistled, so Abba poured tea.",0],["Dovi slipped he got up fast.",1],["Dovi slipped. He got up fast.",0],["The phone rang, Eli answered it.",1],["The phone rang, and Eli answered it.",0]],"say":"Sort each one: written right, or a run-on.","how":"Find the two ideas. Is there a period, or a comma plus a joiner?"}
  3. t "Fix it: *split* it with a period, then a capital." act {"type":"dictation","hear":"The bell rang. We ran outside.","w":["The","bell","rang.","We","ran","outside."],"extra":["rang","we"],"say":"Tap Hear it. Build the two sentences.","how":"The first idea ends with a period. The next starts with a capital."}
- **Try it**
  1. {"type":"edit","t":"The fair was fun we won a prize. Rebbe smiled at us.","fix":[{"at":"fun","to":"fun.","o":["fun,"],"why":"Two ideas: put a period after fun."},{"at":"we","to":"We","o":["wee"],"why":"A new sentence starts with a capital."}],"say":"Fix the run-on in our class paper.","how":"Find where the first idea ends. Then fix the start of the next one."}
  2. {"type":"combine","a":"The bus was late.","b":"We walked to school.","o":["so","because","if"],"j":"so","say":"Join the two ideas with a joiner.","how":"The second idea is what happened *next*. Which joiner shows that?"}
  3. {"type":"organizer","shape":"compare","title":"Run-on or fixed?","cols":["run-on","fixed"],"rows":["the snow","the game"],"cards":["It snowed we built a snowman.","It snowed, so we built a snowman.","The game ended we went home.","The game ended. We went home."],"say":"Put each sentence in its box.","how":"Look between the two ideas. Is there a period, or a comma plus a joiner?"}
- done: "You fixed run-ons: *split* them, or join them with a joiner!"

### LANG.SENT.L04.04 (mission)
- today: Combine two short sentences into one
- **Hook** (riddle, pic ✉️): t "I am one sentence made from two. Nothing repeats in me." q "Which one am I?" o Ari read and wrote. / Ari read. Ari wrote. / Ari read Ari wrote.. pay (shown on DONE) "*Ari read and wrote.* The part that repeats is said only once!"
- **Learn**
  1. t "Short sentences that *repeat* sound choppy. Say the repeat once." act {"type":"combine","a":"Yossi skated.","b":"Yossi slid.","o":["and","so","because"],"j":"and","r":"Yossi skated and slid.","say":"Join the two sentences into one.","how":"Yossi is in both. Say his name *once*."}
  2. t "Fold the *repeat* away!" m {"type":"move","t":"Hold up two hands: two sentences. Fold one finger down: the repeat is gone!"}
  3. t "Gray and soft are *describers*. Join them with *and*." act {"type":"tiles","w":["The","kitten","is","gray","and","soft."],"extra":["kitten."],"say":"Build one sentence from: The kitten is gray. The kitten is soft.","how":"Say *The kitten is* once. Then join the two describers."}
- **Try it**
  1. {"type":"write","q":"Your letter to Zeidy says: \"The soup is warm. The soup is tasty.\"","what":"sentence","start":"The soup is","model":"The soup is warm and tasty.","keys":[{"w":["warm"],"tip":"Keep the first describer: warm."},{"w":["tasty"],"tip":"Keep the second describer: tasty."}],"min":3,"max":4,"say":"Finish it as one smooth sentence.","how":"The repeat is already there. Join the two describers."}
  2. {"type":"match","pairs":[["Shimon ran. Shimon jumped.","Shimon ran and jumped."],["The bag is heavy. The bag is blue.","The bag is heavy and blue."],["Eli sang. Moshe sang.","Eli and Moshe sang."]],"say":"Match each choppy pair to its smooth sentence.","how":"Find what repeats. The smooth sentence says it once."}
  3. {"type":"dictation","hear":"We baked and decorated cookies for you.","w":["We","baked","and","decorated","cookies","for","you."],"extra":["baked.","cookie"],"say":"Tap Hear it. Build a line for your letter to Zeidy.","how":"We is said once. *And* joins the two things we did."}
- done: "You combined short sentences: say the *repeat* once!"


## Variety check
| | Learn | Try it | sort+match | tiles |
|---|---|---|---|---|
| .01 | sort, cloze, compare picture, move | organizer, combine, dictation | 1 | 0 |
| .02 | findall, match, move | combine, write, dictation | 1 | 0 |
| .03 | move, sort, dictation | edit, combine, organizer (compare) | 1 | 0 |
| .04 | combine, move, tiles | write, match, dictation | 1 | 1 |

Four styles, four hook kinds (buttons in .02 and .04 only), four first Try it kinds (organizer, combine, edit, write), no Try it order twice, no Who's right, no mistake activity, no hop, no order strip, tiles once (.04). Combine in all four lessons: it is the skill itself (joining ideas), each time a different job (compound with so; since; fixing a run-on; combining two actions). No wrapper words.

## Which check question each part teaches
- **.01** simple: learn 1 (a whole idea), Try 1. compound: learn 2 (so), learn 3 picture, Try 1-2. complex: learn 3 (when, if, because lean), Try 1, Try 3. Retry: but (learn 2: and, but, so), if (learn 3), Shimon read, and Eli drew (Try 1).
- **.02** "When the lights went out" needs the rest: hook, learn 1, move. If (nobody knows yet): learn 2 (if = maybe, nobody knows yet), Try 2. since = because: learn 2, Try 1. Retry: cannot stand alone (learn 1), comma after the when part (Try 3), When = at that time (learn 2).
- **.03** a comma alone is not enough: learn 2 (the oven beeped, ...), Try 2 how, Try 3 extra. split with a period: learn 3, Try 1, Try 3. run-on: hook, learn 2. Retry: which is correct (learn 2), so shows the result (Try 2-3), the bus came we got on (learn 2).
- **.04** join the actions: learn 1 (swam and dove), Try 2-3. join the describers: learn 3 (small, fluffy puppy), Try 1 (hot and sweet). say the repeat once: hook, move, every how. Retry: icy road (Try 2), hopped and skipped (learn 1), "the tea is" repeats (Try 1).

## Fresh plan reviewer's verdict (NOT READY: 13 required, all fixed)
- **Check-question answers on lesson screens:** the .02 write starter was the check's "If it rains tomorrow" (now "If the power goes out,"); the .03 sort used the retry's "The bus came we got on" and the check's "The oven beeped, ..." (new sentences: the kettle, Dovi, the phone); the .03 chain used the check's "Naftali was cold ..." (the chain is now a run-on / fixed compare chart about the snow and the game); .04 used the check's "Naftali swam. Naftali dove." and "The puppy is small ...", and the retry's "The tea is ..." and "icy road" (now Yossi skated and slid; the kitten is gray and soft; the soup is warm and tasty; the bag is heavy and blue).
- **Arguable:** .03's combine offered *when* ("The bus was late when we walked" is fair): now *so / because / if*; the chain's extra comma splice fit "the run-on" box (the chain is gone); the sort's bin "one good sentence" held two sentences, and "no stop" did not cover a comma splice: bins are "written right / a run-on" and the card says "no period, no joiner".
- **Dictation and tiles:** "Dear Zeidy, we ..." (letter punctuation) is now "We baked and decorated cookies for you."; the tiles no longer add *barked* or teach "small, fluffy puppy" (now "The kitten is gray and soft.", the check's method), and *describers* is taught on that card; .02's comma rule now says "when the when part comes first".
- **Write keys:** .02 accepts I'll, we'll and many more verbs (tested: "I'll eat soup", "we have a picnic", "Abba drives us" pass); .04 uses the start "The soup is" with 3-4 of his own words, so "The soup is warm. The soup is tasty." is too long (tested).
- **.01 real making:** the evidence screen (the check question again as 4 choices) is now a dictation of a complex sentence; .01's why and pay are shorter; *levels* is no longer a starred word (the move says "kinds"); *joiner* is taught on learn card 2.
- Optional taken: .01 sort cards "when the wood burned", "because the bus was late"; .02 findall has "after lunch ends" (an after part); clearer move cards in .01 and .03.
