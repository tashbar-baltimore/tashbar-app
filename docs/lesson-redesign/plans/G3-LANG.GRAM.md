# G3-LANG.GRAM: Grade 3 grammar (LANG.GRAM.L04.04-.07), Round 2 unit plan

**What the HoS asked for, in his words:** "Rich activities, varieties ... no repetition, no routine. Not so much judging. Boys learning and producing: building, explaining, solving." "Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 3 boy finds each word's job by its meaning, builds and writes sentences that use the jobs, makes idea words, puts sentences on a past/now/future line, and fixes real notes with the wrong word in them.

## Read this first
- **The unit is .04-.07** (BOARD.md: 4 lessons, all Round 1 new-shape upgrades; .01-.03 have no hand-written lesson). The data lives in `src/U_G3_LANG_GRAM.html` (one file per unit, master prompt 4.2); the Round 1 copies stay in `src/CoreDataG3.html` / `src/CoreDataG4.html` as the fallback.
- **The boy's order:** .04 (after LANG.SENT.L04.04), .05, .06 (after .05), .07 (src/CoreDataG.js). The gate checks .04-.07 in id order, which is the same.
- **Check questions** (dumped with `buildMission`, 6 times each; and the `re:` retry sets in CoreDataG3/G4):
  - .04: "Chaim works hard": hard = adverb; "The hard test was long": hard = adjective; "Zeidy fixed the clock": fixed = verb. Retry: big = adjective, happily = adverb, shul = noun.
  - .05: which is an abstract noun (friendship / pillow / sukkah); "Yanky's honesty made his rebbe proud": honesty; what an abstract noun names (an idea or a feeling you cannot touch). Retry: which can you touch (a ladder); make an abstract noun from kind (kindness); which is abstract (courage).
  - .06: "Bubby will visit on Sunday": future; "Avi fixed the wagon": past; "Last Sunday, the boys ___ ball": played. Retry: which is past (jumped); which is future (will sing); which is present (sings; was "Every morning, I ___ my teeth", arguable, rewritten in this unit).
  - .07: "Last Purim, Shimon ___ a new niggun" (sang / sings / singed); "Yesterday, Ari ___ hard about the answer" (thought); which one is a mistake (swimmed / wrote / bought). Retry: ride → rode (option "ridden" changed to "rides"); buy → bought; swim → swam.
  - All fair: one right answer each, nothing printed. One small note: .07's "singed" is a real word (it means burned), but it does not fit the sentence, so the key holds.
- **Kit:** edit (fix the wrong word in a real note) is DONE and was first shown in .07; here it is in .04 and .07. Also write, organizer, parts, timeline, dictation. No WAITING-KIT screen.

## The plan

| | **.04** word jobs | **.05** abstract nouns | **.06** past, present, future | **.07** past verbs that change |
|---|---|---|---|---|
| **What a writer does** | Asks what each word does in THIS sentence (the same word can do two jobs) | Names ideas and feelings, makes idea words (kind + ness), shows what an idea looks like | Picks the verb form by when it happens, keeps a story in one time | Knows the verbs that change, hears "bringed" as wrong, fixes it |
| **Method (A2)** | Discover: one word (hard) in two jobs; retrieval of verbs; sort which-kind vs how; then he writes, builds and fixes | Workshop: model web, find, make (kind + ness), then show kindness in acts and in his own sentence | Build: the time line he builds is the model; I do (cloze), we do (find -ed), you do (timeline, dictation, match) | Story: Shimon's Purim day; sort, chant the families (a real fact to memorize), fix his diary, write his own |
| **Style** | `discover` | `workshop` | `build` | `story` |
| **Setting (A7)** | building the sukkah with Saba Yosef | Yanky's bikur cholim visit | the class siyum on Mishnayos | Purim (Shimon, Rebbe, Abba, Moshe) |
| **Hook** | `puzzle`, no buttons | `riddle`, 3 buttons | `predict`, no buttons | `whatswrong`, 3 buttons |
| **Real making** | write, dictation (+ edit) | parts, organizer, write | timeline, dictation | write, dictation (+ edit) |
| **Judging** | Who's right? (fast) | - | - | - |
| **Move or chant** | move | move | move | chant (the irregular families) |
| **New words (A3)** | adjective, adverb | abstract (concrete is not used) | future (past and present are known) | none |
| **Retrieval** | verbs (Grade 2) | nouns name things (Grade 2) | -ed endings (.07 builds on it; Grade 2 past tense) | sort by -ed vs change (from .06) |

## The lessons, every text in full (version 5, final: after the plan review and lesson review rounds 1-3; generated from the lesson data)
The hook's `pay` line is shown on the DONE screen ("Remember? ..."), never on the hook itself. Learn cards may show a small `tiles` picture model (not the capped tiles activity).

### LANG.GRAM.L04.04 (discover)
- today: Find the job each word does
- **Hook** (puzzle, pic 🔨): t "Saba says: "A *hard* job! You boys worked *hard*!"" q "Same word twice. Does it do the same job?" (no buttons). pay (shown on DONE) "*A hard job*: hard tells which kind. *Worked hard*: hard tells how. Two jobs!"
- **Learn**
  1. t "Every word has a *job*. You know nouns and verbs." act {"type":"findall","q":"Saba cut the long board fast.","grid":["Saba","cut","the","long","board","fast"],"find":["cut"],"findSay":"verb: the word that does it","say":"Tap the verb: the word that tells what Saba did.","how":"Ask: what did Saba do? That word is the *verb*."}
  2. t "An *adjective* tells which kind. An *adverb* tells how." act {"type":"sort","bins":["tells which kind","tells how it is done"],"cards":[["a loud hammer",0],["banged loudly",1],["a hard job",0],["worked hard",1],["a soft cloth",0],["wiped softly",1]],"say":"Sort each one: which kind, or how it is done.","how":"Find the describing word. Does it tell about a thing, or an action?"}
  3. t "Act out each *job* with Saba!" m {"type":"move","t":"Noun: point at it! Verb: do it! Adjective: show what kind! Adverb: do it fast, then slowly!"}
  4. Who's right: q "In "The boys ran *fast*," what job does fast do?" Refael: "adjective" / Yehuda: "adverb"; a Yehuda; why "Fast tells *how* they ran: an adverb."
- **Try it**
  1. {"type":"write","q":"Saba hammers the nail. Tell how he does it.","what":"sentence","start":"Saba hammers the nail","model":"Saba hammers the nail carefully.","keys":[{"w":["carefully","hard","fast","slowly","quickly","loudly","gently","softly","quietly","firmly","neatly","strongly","nicely","safely","straight","steadily","perfectly","evenly","lightly","happily","tightly","proudly","skillfully","beautifully","smoothly","correctly","calmly","patiently","properly","exactly","powerfully","expertly","precisely"],"tip":"Add a word that tells how he hammers."}],"traps":[{"w":["careful","gentle","quick","slow","loud","soft","quiet","neat","perfect","correct","beautiful","skillful","patient","calm","proper","exact","powerful","smooth","happy","proud","tight"],"tip":"That word tells which kind. Add -ly to tell how."}],"min":1,"max":6,"say":"Write how Saba hammers. Finish the sentence.","how":"Ask: how does he hammer? Add one word that tells *how*."}
  2. {"type":"dictation","hear":"The tall boy lifted the heavy board slowly.","w":["The","tall","boy","lifted","the","heavy","board","slowly."],"extra":["slow.","heavily"],"say":"Tap Hear it. Build what Saba said, word by word.","how":"Build it one word at a time. Which word tells *how* he lifted?"}
  3. {"type":"edit","t":"We wrote: Saba works careful. He uses a sharp saw. We built a beautifully sukkah.","fix":[{"at":"careful","to":"carefully","o":["careless","cared"],"why":"It tells how he works: carefully."},{"at":"beautifully","to":"beautiful","o":["beauty","beautify"],"why":"It tells which kind of sukkah: beautiful."}],"say":"Fix our note. Tap each word in the wrong job.","how":"Find each describing word. Does it tell *how*, or which kind?"}
- done: "You found each word's *job*: verb, adjective, adverb!"

### LANG.GRAM.L04.05 (workshop)
- today: Find nouns you cannot touch
- **Hook** (riddle, pic 💛): t "You cannot touch me. Yanky showed me to a sick friend." q "What am I?" o kindness / a cookie / a blanket. pay (shown on DONE) "*Kindness*! It is a noun you cannot touch: an *abstract* noun."
- **Learn**
  1. t "Can you *touch* it? Show with your hand!" m {"type":"move","t":"Pat a chair: you can touch it! Hand on your heart: an idea!"}
  2. t "You can *touch* some nouns. Others are *ideas* and feelings." m {"type":"organizer","shape":"web","center":"nouns you cannot touch","cards":["love 💗","peace 🕊️","pride 🏅","fear 😨"],"slots":["idea","idea","idea","idea"]} act {"type":"findall","q":"Yanky's visit","grid":["basket","joy","soup","courage","flower","hope","card","honesty"],"find":["joy","courage","hope","honesty"],"findSay":"noun you cannot touch","say":"Tap every noun you cannot touch.","how":"Ask: could I hold it in my *hand*?"}
  3. t "An idea noun is *abstract*. Add -ness to *kind* to make one." act {"type":"parts","parts":["kind","ness"],"roles":["part","part"],"extra":["ly","er"],"pic":"💛","mean":"being kind","say":"Build the idea word from kind.","how":"Start with kind. Which ending names the *idea*?"}
- **Try it**
  1. {"type":"organizer","shape":"compare","title":"Describing word or idea noun?","cols":["describes","abstract noun"],"rows":["kind","honest","happy"],"cards":["a kind boy","his kindness","an honest boy","his honesty","a happy face","his happiness"],"extra":["joyful"],"say":"Put each one in its box.","how":"Does it describe a person or thing? Or does it *name* the idea?"}
  2. {"type":"write","q":"Think of a time you showed a good middah.","what":"sentence","model":"I showed kindness when I helped my brother carry bags.","keys":[{"w":["kindness","courage","honesty","bravery","happiness","friendship","patience","respect","thankfulness","gratitude","love","joy","hope","peace","caring","generosity","responsibility","helpfulness","care"],"tip":"Use the idea noun: kindness, courage or honesty.","neg":false}],"traps":[{"w":["honest","courageous","patient","loving","joyful","hopeful","peaceful","respectful","thankful","grateful"],"tip":"That word describes. Use the idea noun, like honesty."}],"min":5,"max":16,"say":"Write about a time you showed kindness, courage or honesty.","how":"Start with *I showed*. Then tell what you did."}
  3. {"type":"cloze","t":"Moshe's ___ made his rebbe trust him.","o":["honesty","honest","honestly"],"a":"honesty","say":"Pick the word that names the idea.","how":"After *Moshe's* comes a noun. Which one names an idea?"}
- done: "You found *abstract* nouns: ideas like kindness and courage!"

### LANG.GRAM.L04.06 (build)
- today: Tell past, present and future
- **Hook** (predict, pic 📜): t "Look at three verbs: *learned*, *learn*, *will learn*." q "Which one is about tomorrow?" (no buttons). pay (shown on DONE) "*Will learn* is later: the *future*. Verbs tell when!"
- **Learn**
  1. t "Verbs have a *tense*: past, present, *future*. Present is now or every day." m {"type":"tiles","w":["learned","learn","will learn"],"hi":[2]} act {"type":"cloze","t":"Next week, the boys ___ a cake for the siyum.","o":["will bake","baked","bake"],"a":"will bake","say":"Pick the verb that fits next week.","how":"Next week is *later*. What word shows later?"}
  2. t "Point to *when* it happens!" m {"type":"move","t":"Point behind you: past! Point down: now! Point ahead: future!"}
  3. t "Many past verbs end in *-ed*." act {"type":"findall","q":"Which already happened?","grid":["jumped","jumps","will jump","cleaned","will clean","cleans"],"find":["jumped","cleaned"],"findSay":"past verb","say":"Tap every verb that already happened.","how":"Look at the end of each verb. Past often ends in *-ed*."}
- **Try it**
  1. {"type":"timeline","start":"Last month","end":"Next month","cards":["Past","Now","Future"],"events":[["We started the last perek.",0],["We learned many mishnayos.",0],["Today we review the hard parts.",1],["We will make a siyum.",2],["Abba will come to the seudah.",2]],"say":"Put each sentence on its time.","how":"Look at the verb. Did it happen, is it now, or will it be?"}
  2. {"type":"dictation","hear":"Tomorrow the class will finish the last mishnah.","w":["Tomorrow","the","class","will","finish","the","last","mishnah."],"extra":["finished","finishes"],"say":"Tap Hear it. Put Rebbe's words in order.","how":"Tomorrow is later. Find the word that shows *future*."}
  3. {"type":"match","pairs":[["Yesterday, we","cleaned the shul."],["Every Friday, we","clean the shul."],["Tomorrow, we","will clean the shul."]],"say":"Match each time to the right verb.","how":"Yesterday is past. Every Friday is present. Tomorrow is *future*."}
- done: "You told *past*, present and *future*. Verbs show when!"

### LANG.GRAM.L04.07 (story)
- today: Use past tense verbs that change
- **Hook** (whatswrong, pic 🎭): t "Shimon wrote: "Last Purim, I bringed shalach manos."" q "Which word is wrong?" o bringed / Purim / shalach. pay (shown on DONE) "*Bringed* should be *brought*. Some verbs change inside!"
- **Learn**
  1. t "Most verbs add *-ed*. Some *change*." m {"type":"tiles","w":["sing","→","sang"],"hi":[2]} act {"type":"sort","bins":["adds -ed","changes"],"cards":[["jump",0],["sing",1],["play",0],["write",1],["help",0],["bring",1]],"say":"Sort each verb by how its past looks.","how":"Say: Yesterday I... Does it end in *-ed*, or change?"}
  2. t "Sing the *verbs* that change!" m {"type":"chant","lines":["Sing, sang! Swim, swam! Ride, rode! Write, wrote!","Bring, brought! Think, thought! Buy, bought!"]}
- **Try it**
  1. {"type":"edit","t":"Last Purim, I buyed a mask. We ate a big seudah. Then Abba thinked of a joke.","fix":[{"at":"buyed","to":"bought","o":["buys","boughted"],"why":"Buy changes: bought."},{"at":"thinked","to":"thought","o":["thank","thunk"],"why":"Think changes: thought."}],"say":"Fix Shimon's Purim diary. Tap each wrong verb.","how":"Say each verb with *Yesterday I...* Does it sound right?"}
  2. {"type":"organizer","shape":"chain","title":"Shimon's Purim","cards":["I bought a mask.","I wore it to shul.","Everyone laughed."],"slots":["First","Next","Then"],"join":"then","extra":["I weared it to shul."],"say":"Build the chain of Shimon's Purim. Skip the wrong verb.","how":"Read each card. Is the verb the right past form?"}
  3. {"type":"dictation","hear":"On Purim, Moshe wore a crown and ate hamantaschen.","w":["On","Purim,","Moshe","wore","a","crown","and","ate","hamantaschen."],"extra":["weared","eated"],"say":"Tap Hear it. Build Moshe's Purim sentence.","how":"Two verbs *change* in the past. Pick the right ones."}
- done: "You used past verbs that *change*: sang, brought, thought!"


## Variety check (version 2)

| | style | Learn | Try it | real making | judging | sort+match | tiles activity | song/move |
|---|---|---|---|---|---|---|---|---|
| .04 | discover | findall, sort, move, who | write, dictation, edit | write, dictation | 1 (who) | 1 | 0 | move |
| .05 | workshop | move, findall + web picture, parts | organizer (compare), write, cloze | parts, organizer, write | 0 | 0 | 0 | move (1st) |
| .06 | build | cloze + tiles picture, move, findall | timeline, dictation, match | timeline, dictation | 0 | 1 | 0 | move (2nd) |
| .07 | story | sort + tiles picture, chant | edit, organizer (chain), dictation | organizer, dictation | 0 | 1 | 0 | chant |

Across the unit: four styles, four hook kinds (buttons in .05 and .07 only), four first Try it kinds (write, organizer, timeline, edit), no Try it order twice, Who's right in 1 of 4, one chant, no hop, no order strip, no tiles activity. Dictation in 3 of 4 (each with different traps: slow./heavily, finished/finishes, weared/eated), write in 2 of 4 (a how-word, an idea noun), organizer in 2 (a compare chart in .05, a story chain in .07), edit in 2 (.04, .07). No wrapper words.

## Which check question each part teaches (version 4)
- **.04** hard = adverb ("works hard"): hook (worked hard: how), learn 2 (worked hard / tells how it is done), Who's right (ran fast), Try 1 (he writes how Saba hammers), Try 3 (careful → carefully). hard = adjective ("the hard test"): hook (a hard job), learn 2 (a hard job / which kind), Try 2 (tall, heavy), Try 3 (a beautiful sukkah). fixed = verb: learn 1 (cut: what Saba did), move card. Retry shul = noun: learn 1 ("you know nouns and verbs"), move card (noun: point at it).
- **.05** which is abstract (friendship): move card, learn 2 (find the nouns you cannot touch), Try 2 (friendship is a key). honesty in a sentence: Try 1 (his honesty), Try 3 (Moshe's honesty). what it names (an idea or a feeling): learn 2 ("ideas and feelings"), move card. Retry kindness: learn 3 (kind + ness); courage: learn 2, Try 2.
- **.06** future (will visit): hook, learn 1 (will bake), Try 1-3. past (fixed): learn 3 (-ed), Try 1, Try 3 (cleaned). "Last Sunday ... played": learn 3, Try 1 (we started ... last month), Try 3 (yesterday ↔ cleaned). Retry present (sings): learn 1 (present is now or every day), Try 3 (every Friday, we clean).
- **.07** sang: learn 1 (sing → changes), chant. thought: chant, Try 1 (thinked → thought). swimmed is a mistake: chant (swim, swam), Try 1, Try 3 (weared, eated are wrong). Retry rode, bought, swam: chant, Try 1 (buyed → bought), Try 2 (bought, wore).

## Kit needs and decisions
- None waiting. Visual support: no check question depends on a place, sequence or comparison he must picture; the time line in .06 is the picture of "when". LOW.

## Fresh plan reviewer's verdict (11 required, all fixed)
- Write keys and the kit's spelling-slip rule: *careful* passed as *carefully* (.04), *kind/brave/honest* passed as idea nouns (.05), *sing*, *gived*, *rided* passed as changed past verbs (.07). Now: wider key lists, traps for the near-miss forms (adjectives in .04, made-up -ed forms and present forms in .07; describing words are a soft note in .05), and every say states the rule. Tested in the page with fair and unfair sentences.
- .04: "the sukkah looks beautifully" broke the rule taught (looks is a verb): now "a beautifully sukkah"; "slow" in the move card is "slowly"; the sort has *a hard job / worked hard* (the check's word).
- .05: the kindness web was a one-bin sort judging kindness, not grammar: now a compare chart (a kind boy / his kindness, an honest boy / his honesty, a happy face / his happiness; extra *kindly*); the listen screen that repeated the check question is a cloze on noun form (kindness / kind / kindly); the web picture no longer shows the findall's answers; "and feelings" and "Add -ness to *kind*" added.
- .06: *tense* and *present* are now taught on learn card 1; the match uses *Every Shabbos, we sing* (the retry asks "every morning, I brush"); "the seudah".
- .07: the diary's first fix is *buyed → bought* (not the hook's *bringed*); the chant has *ride, rode* and *write, wrote* (the retry and a check option); sort card *help*, not *bake*; the third Try it is a compare chart (every day / last Purim, extra *I bringed a gift.*) instead of a third dictation. Retry option *ridden* (arguable as "past") is now *rides* (src/CoreDataG4.html).
- Optional taken: *hard* cards in the .04 sort. Not taken: the write `q` and `say` overlap (the q is the story line, the say the action).

## Lesson review round 1 and bored-boy test (fixed)
- .07 (point 8 = 1): the write refused fair answers (*read*, *was*, and any sentence with a present verb like *give* after *went to*): keys widened, present-form traps removed (only made-up forms are traps now); the hook no longer highlights *bringed* (the answer). Known small leak, listed in the pull request: a present form one letter from a key (*sing*/*sang*) still passes the key check; the boy then compares his sentence with the model.
- .06 (point 8 = 2): the retry "Every morning, I ___ my teeth" (brush) was arguable (*will brush*): now "Which is present?" (sings / sang / will sing), src/CoreDataG4.html. Present is taught as "now or every day"; the timeline no longer says every mishnah is learned; the match uses *clean* (no changing verb before .07).
- .05: *abstract noun* is now a column of the compare chart; the write's q and say differ; the soft trap that blocked fair answers is gone; the cloze frame is no longer the check question's.
- .04: the dictation's punctuation no longer gives away *slowly* (the extra is *slow.*); the note is the boys' note about Saba; the DONE line no longer claims nouns; the move says "what kind", not "how big".
- Bored-boy: the move card now sits 1st (.05), 2nd (.06), 3rd (.04); Who's right uses Refael and Yehuda (Eli and Moshe were in this week's math); .07's third Try it is a story chain, not a second compare grid; the two sentence builders have different lines; .06's hook is not a quote.

## Lesson review round 2 (fixed)
- .04 (point 8 = 2): the write refused fair how-words (happily, tightly, proudly, skillfully, beautifully ...): key list widened.
- .05 (point 8 = 2): the chart's extra *kindly* could fairly go in "describes": now *joyful* (fits no row); *kindness* was the answer 3+ times: the cloze is now *honesty / honest / honestly*; the write question is "a time you showed a good middah" and accepts friendship, patience, respect, gratitude.
- .06: "Every Shabbos, we clean the shul" (not on Shabbos!) is "Every Friday"; the timeline no longer says the last mishnah is reviewed today before the dictation says it is finished tomorrow.
- .07 (point 8 = 2): the free write let the very mistakes it teaches pass (the kit's spelling-slip rule turns *give, come, want* into *gave, came, went*): the third Try it is now a sentence he builds (*wore*, *ate*; extras *weared*, *eated*), so no wrong form can pass. The chain boxes are First / Next / Then (a sequence, not cause and effect); the diary and the chain agree (I bought a mask); "Sing the verbs that change" (no "families").

## Lesson review round 3 (final, A9) and what was fixed after it
Scores: .04 4 4 4 4 4 4 4 2 4 4 3 3 · .05 4 4 4 3 3 4 4 2 4 4 3 3 · .06 4 4 4 3 3 4 4 4 4 3 3 3 · .07 4 4 4 3 4 4 4 4 4 3 3 4 (points 1-11, then Fun).
- .04 point 8 (2): the write accepted adjective slips of its keys (*perfect, correct, beautiful, skillful, patient* pass as *perfectly ...* by the kit's spelling-slip rule) and "into the wall" (a slip of the key *well*). Fixed: those adjectives are traps, *well* is no longer a key, and *properly, exactly, powerfully, expertly, precisely* were added. Tested in the page: all 12 sentences behave as meant.
- .05 point 8 (2): the write accepted *honest*, *courageous*, *patient* as slips of the idea nouns and refused *love, joy, hope, peace, caring*. Fixed: traps only for the describing words that slip into a key (honest, courageous, patient, and the -ful forms), keys widened. Tested: 9 sentences behave as meant, including "I showed kindness when I was kind to a new boy" (accepted).
- .07: the chain's arrows now read "then", not "so" (it is a sequence).
- No 4th round (A9). Remaining 3s are listed in the pull request.
