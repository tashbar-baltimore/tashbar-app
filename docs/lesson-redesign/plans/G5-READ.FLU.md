# G5-READ.FLU: Grade 5 fluency, batch 1 (READ.FLU.L06.01-.04), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Constant variety."
**The one-line check:** a Grade 5 boy BUILDS long words from their parts and reads them aloud, FINDS the tag in dialogue and reads each line the way it sounds, BREAKS a hard word into beats and paces a passage, and READS a poem by its marks, not its line ends.

## Read this first
- **Row:** 24 lessons. This batch is the 4 skill lessons, .01-.04. The 20 "Read It 3 Times" lessons (.11-.30) come in later batches in the same unit file, `src/U_G5_READ_FLU.html`.
- **Older versions** (`src/CoreDataC452.html`, `C454`, `C458`, `C4510`) stay and are replaced at load.
- **Voice screens:** the voice kit (hear the reader, then read aloud). The microphone stays OFF.
- **Check questions:** each skill's own bank (3 per lesson). All fair; their pack "How to do it" boxes are used.
- **Band E45:** "tap the reason" on 2+ Try it screens per lesson.
- **Pictures:** .03 opens on the anglerfish drawing ("Lights in the Deep"), .04 on a tree in the snow. .01 and .02 openings are ordered in `docs/art-orders/QUEUE.md` (G5-READ.FLU-1, -2).

## The plan
| | **.01** Word parts | **.02** Dialogue | **.03** Pace | **.04** Poetry |
|---|---|---|---|---|
| **Style / setting** | `build` · Chaim's letter to Zeidy | `story` · Dovid and Shimon, the class story | `workshop` · Binyamin reads to Shmuli at bedtime | `discover` · Mr. Halpern's poem "Snow on the Street" |
| **Hook** | `oddone`, 3 buttons | `puzzle`, no buttons | `compare`, 3 buttons (anglerfish picture) | `notice`, no buttons (snowy tree picture) |
| **Learn** | parts: un + break + able · voice: read the long words in parts | findall: tap the tags · voice: read it the way Ari feels · Who's right: who said it · a question goes up | sort: slow or smooth · parts: bioluminescence in beats · voice: read at talking speed | story map: each line under its end mark · voice: the whole poem · Who's right |
| **Try it** | sort: split right or wrong (mistake, why) · write: thank + ful + ness (why) · dictation | write: a line with a tag · organizer: who and how (why) · story map: how each of 4 lines sounds (why) | evidence: where to slow down (why) · write: a pace tip · organizer chain: steps for a hard word (why) | findall: lines to keep going at (why) · write: a tip for Yaakov (why) · dictation with marks |
| **Real making (not counting write)** | parts, dictation | organizer, story map | parts, organizer | story map, dictation |
| **Judging** | one mistake sort | one Who's right | none | one Who's right |

- The reading organizer is in 2 of 4 lessons; write is the last Try it in none. No activity kind twice inside a lesson. A different first Try it kind in every lesson.

## Every text, written out (generated from the lesson data)

### READ.FLU.L06.01 (`build`)
- today: "Peel prefixes and suffixes to read long words"
- hook (`oddone`, pic 🧅): t "Three long words sit in Chaim’s letter to his Zeidy." q "Which one is NOT built from parts?" o unhappily / comfortable / alligator. pay "*alligator*! The others come apart into parts, like comfort + able."
- learn 1: t "Find the *prefix* and the *suffix*. The *root* is left." act `parts` q "Zeidy’s new glasses case is unbreakable." {parts:[un, break, able], roles:[prefix, root, suffix], extra:[ful, re], mean:it cannot be broken}. say "Build unbreakable from its three parts." how "Find the root first.,The prefix goes in front. The suffix goes last."
- learn 2: t "Now read the long word in its *parts*, then whole." act `voice` q "Chaim reads a line from his letter to Zeidy." {text:I wrapped the glass jar / so it was un-break-able,  / and I packed it / care-ful-ly., focus:words}. say "Listen, then read the line out loud." how "Read each long word part by part.,Then say it whole and go on."
- Try 1: `sort` q "Avi split four long words." {mis:true, bins:[Split right, Split wrong], cards:[[re + build + ing, 0], [reb + uild + ing, 1], [help + less + ly, 0], [helpl + ess + ly, 1]], why:{q:Why is \reb + uild + ing\ wrong?, o:[\uild\ is not a real word, It has too many parts, It has no suffix], a:\uild\ is not a real word}}. say "Sort each one: split right, or split wrong." how "The root must be a real word, like build or help.,Does the root keep the word’s meaning?"
- Try 2: `write` q "Split the word "thankfulness" into its parts." {what:parts, sentence:false, min:3, max:8, keys:[{w:[thank], neg:false, tip:Find the root first.}, {w:[ful], neg:false, tip:Find the first ending.}, {w:[ness], neg:false, tip:Find the last ending.}], model:thank + ful + ness, why:{q:Why read a long word in parts?, o:[Small parts are easier to read, It makes the word shorter, Parts are always one letter], a:Small parts are easier to read}}. say "Write the three parts of thankfulness, with plus signs." how "Find the root word first.,Then the endings, one by one."
- Try 3: `dictation` q "Chaim’s last line has two long words." {hear:The bus ride was uncomfortable and endless., w:[The, bus, ride, was, uncomfortable, and, endless.], extra:[uncomfterble, endles.]}. say "Build the sentence you hear, part by part." how "Listen for the parts: un, comfort, able.,Listen for endless: end + less."
- done: "Find the *prefix* and the *suffix*, read the *root*, then read it whole."

### READ.FLU.L06.02 (`story`)
- today: "Read dialogue: who is talking, and how"
- hook (`puzzle`, pic 🎭): t ""Where is it?" "Under the bench." "Thanks!"" q "Who said each line?" (no buttons). pay "You cannot tell! A *tag* like "said Moshe" shows who is talking."
- learn 1: t "The *tag* tells who talks. The quote marks hold the *words*." act `findall` q ""Ready?" Dovid asked. "Almost," Shimon said quietly." {grid:[\Ready?\, Dovid asked, \Almost, \, Shimon said quietly], find:[Dovid asked, Shimon said quietly], findSay:tag}. say "Tap every tag, the narrator’s words." how "Words inside quote marks are spoken.,The tag is outside them."
- learn 2: t "Read the *words* the way the tag says." m scene "Ari is watching his baby brother in the next room." act `voice` q "Ari hears his friends at the door." {text:\Shh, \ / Ari whispered. / \The baby / is asleep.\, focus:feel}. say "Listen, then read it the way Ari feels." how "Whispered means a soft voice."
- learn 3: Who's right: q "Dovid looked at Shimon’s heavy box. "Want help?" he asked. Who *said* it?" Yehuda: Shimon, because the box is his · Nosson: Dovid, because "he" points back to him (right: Nosson). why "Find who "he" is. Look back to who was *doing* something."
- learn 4: t "A *question* goes *up* at the end." m scene ""Is anyone hurt?" Your voice rises on the last word."
- Try 1: `write` q "Moshe sees a rainbow after the storm." {sentence:true, min:4, max:16, keys:[{w:[said, asked, shouted, whispered, called, cried, yelled, sighed, answered, replied, exclaimed, laughed], neg:false, tip:Add a tag word that tells how he says it.}, {w:[Moshe], neg:false, tip:Name who is talking.}], model:\Look at the rainbow!\ Moshe shouted.}. say "Write one thing Moshe says, with a tag that tells how." how "Put his words in quote marks.,Then a tag: Moshe shouted, or Moshe whispered."
- Try 2: `organizer` q ""We won!" Avrumi shouted. "Is anyone hurt?" Yehuda asked quietly." {shape:compare, cols:[Who is talking, How it sounds], rows:[Line 1, Line 2], cards:[Avrumi, loud and excited, Yehuda, quiet and worried], extra:[the narrator], tell:{the narrator:The narrator tells the story. He does not say these lines.}, why:{q:Why does \Is anyone hurt?\ go up at the end?, o:[It is a question, He is shouting, It is a long line], a:It is a question}}. say "Put who is talking and how it sounds for each line." how "Read each tag.,What does the tag say about the voice?"
- Try 3: `storymap` q "Four lines from the class story. Read each tag and end mark." {slots:[Sounds sad, Sounds happy and loud, Goes up,  like a question, Sounds grumpy], cards:[\I lost my hat, \ Shimon sighed., \We did it!\ the boys cheered., \Is that you?\ he asked., \Fine, \ Avi grumbled.], why:{q:Where do you look to know how a line sounds?, o:[The tag and the end mark, The first word, The page number], a:The tag and the end mark}}. say "Put each line where it fits." how "Read the tag and the end mark."
- done: "The *tag* tells who is talking and how. Read the words that way."

### READ.FLU.L06.03 (`workshop`)
- today: "Pace it: slow for hard parts, smooth for easy"
- hook (`compare`, pic 🐢, m photo: {type:photo,id:anglerfish-drawing,file:anglerfish-drawing.webp,w:960,h:738,alt:Old drawing of a deep-sea anglerfish with a long rod on its head}): t "At bedtime, Binyamin reads "Lights in the Deep" to Shmuli." q "Which is harder to read aloud?" o the water is dark / bioluminescence / both the same. pay "The *hard word* gets slow. Easy parts flow at talking speed."
- learn 1: t "*Slow* for hard words. *Smooth* for easy parts." m kpic "{type:kpic,p:[🐢,🐇]}" act `sort` q "Parts of "Lights in the Deep"." {bins:[Slow down, Read smoothly], cards:[[anglerfish, 0], [chemical reaction, 0], [the water is dark, 1], [tiny lights, 1]]}. say "Sort each part: slow down, or read smoothly." how "Is it a long, new word?"
- learn 2: t "Break a *hard word* into *beats*." act `parts` q "Binyamin reaches "bioluminescence". It means light made by living things." {parts:[bio, lumi, nes, cence], roles:[part, part, part, part], extra:[lum, sense], mean:light made by living things}. say "Build bioluminescence beat by beat." how "Say it slowly: bi-o, lu-mi, nes, cence.,Snap each beat in order."
- learn 3: t "Hear the *pace*, then try it." act `voice` q "Binyamin reads Shmuli the start of "Lights in the Deep"." {text:Far below the waves,  / the water is as dark / as a closet at night. / Yet the darkness / is full of tiny lights., focus:pace}. say "Listen, then read it at talking speed." how "These words are easy. Let them flow."
- Try 1: `evidence` q "Three sentences from "Lights in the Deep"." {p:[Animals use their lights in clever ways., The glow comes from a chemical reaction inside their bodies., Who knows what lights are still waiting to be found?], a:1, look:the sentence with the hardest words, why:{q:Why slow down there?, o:[It has long,  new words, It is the last sentence, It has a period], a:It has long,  new words}}. say "Tap the sentence where you must slow down." how "Look for long, new words."
- Try 2: `write` q "Binyamin tries to read the whole page at top speed." {sentence:true, caps:true, min:5, max:18, keys:[{w:[slow, slower, slowly, beats, parts], neg:false, tip:Tell what to do at the hard parts.}, {w:[smooth, smoothly, talking, easy, normal], neg:false, tip:Tell what to do at the easy parts.}], traps:[{w:[fast, faster, quickly, speed], soft:true, tip:Fast is not the goal. Tell him where to slow down.}], model:Slow down for the hard words,  and read the easy parts smoothly.}. say "Write Binyamin a tip about pace." how "Hard parts: how?,Easy parts: how?"
- Try 3: `organizer` q "Binyamin reaches the word "bioluminescence"." {shape:chain, slots:[First, Then, Last], join:then, cards:[Slow down when you reach it., Break it into beats: bi-o-lu-mi-nes-cence., Put it back together,  then read on.], extra:[Guess and keep going.], tell:{Guess and keep going.:Guessing loses the meaning. Slow down instead.}, why:{q:Why go back to smooth after the hard word?, o:[Easy parts sound like talking, To finish first, Hard words come at the end], a:Easy parts sound like talking}}. say "Build Binyamin’s steps for a hard word." how "What do you do first when you see it?"
- done: "*Slow* for the hard part, *smooth* for the rest: that is good pace."

### READ.FLU.L06.04 (`discover`)
- today: "Read a poem aloud with its rhythm and pauses"
- hook (`notice`, pic ❄️, m photo: {type:photo,id:bare-tree-in-snow,file:bare-tree-in-snow.webp,w:1100,h:815,alt:A big tree with no leaves standing in the snow}): t "A snow poem line ends with "white" and no mark." q "Should you stop there?" (no buttons). pay "No! Keep going until a *mark* tells you to stop."
- learn 1: t "Each line’s end *mark* tells you what to do." act `storymap` q "The poem "Snow on the Street"." {slots:[Keep going, Short pause, Long pause], cards:[By morning all the world was white, The snow kept falling through the night, , and covered every street.]}. say "Put each line under what its end mark says." how "No mark: keep going.,Comma: short pause. Period: long pause."
- learn 2: t "Hear the poem flow from *mark* to mark." m scene "Line 3 ends with the word white, and no mark." act `voice` q "Mr. Halpern reads the whole poem." {text:The snow kept falling through the night,  / and covered every street. / By morning all the world was white / and crunched beneath our feet., focus:marks}. say "Listen, then read the poem out loud." how "Do not stop after white. There is no mark.,Pause only at the comma and the periods."
- learn 3: Who's right: q "How do you read a poem *aloud*?" Yaakov: Stop at the end of every line · Gavriel: Stop at the marks, not the line ends (right: Gavriel). why "A line with no *mark* keeps going. *Marks* tell you to pause."
- Try 1: `findall` q "Gavriel’s poem "The Wind"." {grid:[The wind came down the hill, and shook the tree, , it whistled at the door, and sang to me.], find:[The wind came down the hill, it whistled at the door], findSay:keep-going line, why:{q:Why keep going when a line has no mark?, o:[The thought is not finished yet, The poem is over, You are out of breath], a:The thought is not finished yet}}. say "Tap every line where you do not stop." how "Look at the end of each line.,No mark there means keep going."
- Try 2: `write` q "Yaakov stops at the end of every poem line." {sentence:true, caps:true, min:5, max:16, keys:[{w:[mark, marks, comma, commas, period, periods], neg:false, tip:Tell him what shows where to stop.}], model:Stop at the marks,  not at the end of every line., why:{q:What does a period at the end of a line tell you?, o:[Stop for a long pause, Keep going fast, Read the next line louder], a:Stop for a long pause}}. say "Write Yaakov a tip for reading a poem aloud." how "What tells you to pause?"
- Try 3: `dictation` q "One more line about the wind." {hear:The wind grew still,  and night came down., w:[The, wind, grew, still, , and, night, came, down.], extra:[still, down]}. say "Build the line you hear, with its marks." how "Listen for the short pause.,Where does the long pause come?"
- done: "Read a poem by its *marks*: keep going, short pause, long pause."


## Reviews
Fresh reviewers only (none wrote the lessons). Lesson review: 3 rounds (the cap). Bored-boy test: 1 fresh agent.

| Round | What was fixed |
|---|---|
| 1 | a fair splitting rule; fresh words and lines so the checks test the skill; pronoun tags and questions taught; exact article quotes; a new poem read by its marks |
| 2 | the root keeps the meaning; a word without the double-t trap; parts shown in the read-aloud line; real settings; short poem lines |
| 3 | a tip that pointed at the wrong part as the root; a Who's right card where "he" could be either boy; one reader (Binyamin) all through .03; a 12-word sentence; the poem in one order on every screen, printed line by line |

Round 3 scores (points 1-9, then Fun), before its fixes: .01 5 5 4 4 4 4 5 3 5 · 4; .02 5 4 4 4 4 5 5 3 5 · 4; .03 4 4 4 4 4 4 5 3 4 · 4; .04 5 4 4 4 4 4 5 4 4 · 4. No answer wrong. The three 3s (point 8) were fixed as the reviewer wrote.

Bored-boy test: fixed in the lessons: a harder odd-one-out (alligator); a 4th dialogue line with no ! or ? (grumbled); one reader in .03; the hook no longer gives the hard word away; the poem printed line by line. Kit notes, not lesson data: the word-parts slots show the parts in grey; reward banners cover the progress dots; the Show me passage needs a scroll hint.
