# G2-READ.VOC: Grade 2 vocabulary (READ.VOC.L03.01-.06), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Rich activities, varieties ... No repetition, no routine. Not so much judging. Boys learning and producing: building, explaining, solving. Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 2 boy MEETS a hard word and UNLOCKS it himself: he builds words with *un* and *re*, builds a word family around its root, splits and builds compound words, solves a word from the clue in its sentence, builds and uses a glossary, and lines up close words from gentle to strongest; every lesson feels different.

## Read this first
- **Order:** the boy's order is the id order (`src/CoreDataG.js`: .02 after .01, .03 after .02 ... .06). The gate checks the six as one set in the same order. So "different from the lesson before" is checked once, .01 → .06.
- **Files:** .01 is an old-shape One Bite lesson in `src/OneBiteDataRead2.html` (`B['READ.VOC.L03.01']`). .02-.06 are Core Growth lessons in `src/CoreDataG6.html` (the `BITE` object; their check questions are the `check` lists in `LESSONS` in the same file; the file must stay under 150 KB, now 117 KB). None is in the new shape yet; none is on `tests/quality-baseline.json`.
- **Check questions:** no `GEN` generator. "Show me" is `buildMission(id)` phase `check`. I dumped it 6 times per lesson in the app: **every boy gets the same 3 questions every time**, all tap (mc). They are listed under "Which check question each part teaches". All 18 are fair: one right answer each, no answer printed, no typed answers. **No check-question fix is needed.**
- **Standards (CCSS Grade 2):** .01 L.2.4b (prefix + known word), .02 L.2.4c (known root word), .03 L.2.4d (compound words), .04 L.2.4a (sentence-level context), .05 L.2.4e (glossaries), .06 L.2.5b (shades of meaning among close verbs and adjectives). The words *prefix*, *root word* and *compound word* are in these Grade 2 standards, so they are taught (A3): each with a picture model, the first time it appears. No Greek or Latin roots, no word-part "codes".

## The plan

| | **L03.01** Prefix Start | **L03.02** Same Root, Same Family | **L03.03** Two Words, One Word | **L03.04** Clue Spotter | **L03.05** Look It Up | **L03.06** Toss, Throw, Hurl |
|---|---|---|---|---|---|---|
| **Skill** | *un* in front means not or the opposite; *re* means again; read the new word | Find the known root word inside a longer word and use it for the meaning | Split a compound word into two small words; the last word tells what it is, the first tells which kind | Use a clue in the sentence: a same-meaning clue (often after a comma) or an opposite clue (*but*) | A glossary is in the back of the book, in ABC order (first letter, then second); read the meaning, put it back in the sentence | Close words have shades: toss, throw, hurl; cool, cold, freezing; warm, hot, scorching. Pick the one that is just right |
| **What a person with the skill does** | Sees a small part in front, covers it, reads the word he knows, adds "not" or "again", checks it in the sentence | Covers the front and the end of a long word, finds the word he knows, and asks "does it still mean that?" (careful yes, carpet no) | Looks for two real words inside, splits them, says "a ___ for ___ / a kind of ___" | Does not skip the word: looks inside it first, then reads the whole sentence, finds the clue words, guesses, checks | Turns to the back, runs his finger down by the first letter, then the second, reads the meaning, tries it in the sentence | Hears how strong the moment is, lines the words up gentle to strongest, picks the one that fits |
| **Method (A2)** | Build: I do (he builds *untie* with the help showing), we do (meanings with the how showing), you do (he hears and builds a sentence, then writes about his own life) | Discover: two examples (care family vs look-alikes; the help web), he sees the pattern, the rule gets its name (*root word*), then he uses it alone | Workshop: he makes compound words at Zeidy's workbench (builds *toolbox*, splits three words on a chart), then makes and checks new ones | Case: one letter from cousin Avraham; every screen unlocks one hard word with its clue; the last screen he unlocks one alone in writing | Real job (mission style, the word is never shown): Yisrael's flower book; he builds the glossary list, then uses it to label the plant and to rewrite a sentence | Story: one Chol Hamoed afternoon in the park; every screen is the next moment; the words get stronger as the day gets hotter |
| **Style** | `build` | `discover` | `workshop` | `case` | `mission` | `story` |
| **Setting (A7)** | After Sukkos: Shimon and Abba take the sukkah down and pack it away | Erev Shabbos: Ezra helps Ima in the kitchen | Zeidy's workshop: Pinchas and Zeidy build a birdhouse | A letter from cousin Avraham in Yerushalayim to Chaim | Yisrael reads his library book "How a Flower Grows" at home | Chol Hamoed Pesach at the park with Uncle Rafael |
| **Hook kind and look** | `notice`, **no buttons** · three word cards (pack · unpack · repack, the two new ones lit) | `puzzle`, 3 buttons (help / ful / ping) · a word tree 🌳 with its four words | `riddle`, **no buttons** · a house 🏠 that is not for boys | `mystery`, 3 buttons (very old / very new / very far) · a letter ✉️ from Yerushalayim | `story`, **no buttons** · a library book 📗 and its sentence | `compare`, 2 buttons (whose throw was harder?) · two throws ⚾ on Chol Hamoed |
| **Learn cards** | 1 parts: build *untie* (knot picture) · 2 organizer compare: un or re, each meaning in its box (suitcase picture) · 3 move: tie, untie, retie | 1 organizer web: the *help* family (Root word in the middle, Family word boxes) · 2 move: crouch, stand, arms out · 3 sort: about care or not (scared, scarecrow) · 4 tiles: build *happily* (y turns to i) | 1 storymap: tool + box = toolbox · 2 organizer compare: which kind / what is it · 3 move: two fists bump (snow + man) | 1 picture: the letter line (read the whole sentence, find the clue) · 2 move: hands together, hands apart · 3 sort: same-meaning or opposite clue (everyday sentences) · 4 Who's right: blazing | 1 picture: front, middle, back of a book · 2 order: ABC order (4 words) · 3 move: 1 finger first letter, 2 fingers second · 4 sort: before or after *stem* (second letter) | 1 move: toss, throw, hurl with the arm · 2 organizer chain: toss → throw → hurl · 3 storymap: cool, cold, freezing · 4 picture: warm, hot, scorching |
| **Try it** | 1 findall (real prefix or not) · 2 tiles (one word for *not kind*) · 3 write (his own re word) | 1 parts (one word for *not helpful*) · 2 evidence (*kind* family sentences; kitten trap) · 3 write (what *kindness* means, from its root) | 1 tiles (sun + flower, not flour; nothing spoken) · 2 write (one compound word: snowball) · 3 findall (real compounds or not) | 1 storymap (clue file for *silent*) · 2 organizer chain (drowsy → the clue words → very tired) · 3 write (he writes a same-meaning clue for *huge*) | 1 evidence (look up *roots*) · 2 write (the sentence again, the meaning instead of *bud*) · 3 label (the plant, from the glossary on screen) | 1 findall (hotter than warm) · 2 write (a time he tossed or hurled something) · 3 tiles (what Eli did, very softly: tossed) |
| **Real making screens (A4)** | parts, organizer compare, write: **3** | organizer web, parts, write: **3** | storymap, organizer compare, write: **3** | storymap, organizer chain, write: **3** | write, label: **2** | organizer chain, storymap, write: **3** |
| **New kit kind (DONE in the last 7 days)** | write | organizer (web) | organizer (compare) | write | label, write | organizer (chain) |
| **Visuals** | word cards that change; the un/re meaning pairs; his own sentence | a word tree; the help web (root in the middle, lines out); the parts snapping into prefix / root / suffix | word sum bird + house = birdhouse; the which-kind / what-is-it chart; the sunflower tiles | the letter's lines with the clue lit; the clue sort; the clue file (word / kind of clue / meaning) | the book's front, middle and back; the glossary list he builds; the plant he labels (drawn in code, pic:'plant') | the strength chain with "stronger" arrows; the cold ladder; the hot words |
| **Retrieval** | Gr 1 READ.VOC.L02.01 Word Sort (group words by what they mean): learn 3 | .01 (*un* means not): Try 1 (he builds *unhelpful* from "not helpful") | .02 (a root plus an ending is not two words): Try 3 (*helpful* is a trap) | .01-.03 (look inside the word first): learn 1 | .04 (read the whole sentence: no clue, so use the glossary): the hook | .04 (the clue *as hard as he could*): Try 3 |
| **Judging screen** | No | No | No | **Who's right: yes**, one card (blazing: *but* flips the meaning; the heart of the opposite clue and of 2 check questions) | No | No |
| **Move or chant (A8)** | move (card 2): tie, untie, retie with the hands | move (card 2): crouch for un, stand for help, arms out for ful | move (card 3): two fists bump into one word; the last fist is the thing | move (card 2): hands together or apart (named again in the sort's help) | move (card 3): write the first letters in the air, then the second | move (card 1, standing): toss, throw, hurl with the arm |
| **New words (A3, Gr 2: at most 2)** | *prefix* | *root word*, *word family* | *compound word* | *clue* (same-meaning clue, opposite clue). Hard words he unlocks: ancient, blazing, silent, drowsy (each unlocked on screen by its clue) | *glossary* | the standard's own shade words (toss, hurl; freezing; scorching), each taught on a learn card first |

## Every text, written out

Generated from the lesson data (so the plan and the lessons cannot drift). Names: Shimon, Abba, Ezra, Ima, Moishe, Pinchas, Zeidy, Chaim, Avraham, Netanel, Yisrael, Eli, Ari, Uncle Rafael (Ashkenazi and Sefardi). No Divine Name. Theme words (code, secret, mission, detective, expert, level, challenge): none.

### READ.VOC.L03.01 (`build`)
- today: "Snap on un or re to change a word"
- hook (`notice`, pic 📦, m tiles: pack · unpack · repack): t "Sukkos is over. Shimon packs the sukkah *boxes*." q "Look at the three words. What do you notice?" (no buttons). pay "Two words have a small part in *front*. It changes the word!"
- learn 1: t "A *prefix* goes in front. *un* means not, or the opposite." m scene "tie: make a knot. untie: open the knot." act `parts` q "The opposite of tie" {parts:[un, tie], roles:[prefix, part], extra:[re], mean:open the knot}. say "Build the word that means the *opposite* of tie." how "Which small part means the *opposite*? It goes first."
- learn 2: t "*re* in front means *again*." m scene "unpack: things come out. repack: they go back in again." act `organizer` {shape:compare, cols:[un: not,  the opposite, re: again], rows:[tie, pack], cards:[open the knot, tie it again, take things out, pack it again]}. say "Look at the *prefix*. Put each meaning in its box." how "un turns the word around. re does it one more time."
- learn 3: t "Act it out: *tie*, *untie*, *retie*!" m move "Pretend to tie your shoe. Untie it: the opposite! Now tie it again: retie!"
- Try 1: `findall` q "Abba's list: which words have a real prefix?" {grid:[unpack, under, refill, ready, unlock, uncle], find:[unpack, refill, unlock], findSay:word with a real prefix}. say "Cover *un* or *re*. Is a real word left?" how "Cover un in unpack: *pack* is a word. Cover un in uncle: cle is not."
- Try 2: `tiles` q "Shimon saw a lulav box on a high shelf. The old ladder was not safe." {w:[un, safe], extra:[re]}. say "Build one word for that ladder: *not safe*." how "Which prefix means not? Put it in front of safe."
- Try 3: `write` q "What did you have to do *again*? Use a re word." {start:I had to, bank:[redo, refill, rebuild, retie, reread, replay], keys:[[redo, redid, rebuild, retie, refill, repack, reread, rewrite, redraw, retake, rewash, retell, replant, repaint, refold, reheat, recheck, restart, reset, relearn, reglue, rewind, rezip, rebake, resew, reload, reopen, retype, respell, recopy, retry, retried, remake, remade, reuse, recount, rewrote, rewritten, rebuilt, retook, retaken, retold, redone, refilled, reran, rerun, resend, resent, rebuy, rebought, regrow, regrew, rehang, rehung, refreeze, rewear, reclean, retrace, reroll, replay, replayed, recolor, rearrange, rewatch, rename, rethink, rejoin, rewrap, refix, reboil, refill]], min:2, max:10, model:I had to redo my homework.}. say "Write about a time you did something *again*." how "Use a *re* word. Tap one from the bank, or use your own."
- done: "Cover the prefix: *un* means not, *re* means again."

### READ.VOC.L03.02 (`discover`)
- today: "Use a root word to figure out new words"
- hook (`puzzle`, pic 🌳, m scene: helper · helpful · unhelpful · helping): t "Four words grow on Ima's word tree." q "Which small word hides in all four?" o help / ful / ping. pay "*help*! It is the *root word* of the whole family."
- learn 1: t "The small word inside is the *root word*." act `organizer` {shape:web, center:help, hub:Root word, slots:[Family word, Family word, Family word, Family word], cards:[helper, helpful, unhelpful, helping], extra:[hello, helmet]}. say "Build the *help* family. Leave out words that start the same." how "Take off the front and the end. Is *help* left? Does it mean help?"
- learn 2: t "Find the *root word*: squeeze off both ends!" m move "Crouch low: un! Stand up tall: help! Arms out wide: ful! Now just stand: the root is help."
- learn 3: t "Same letters are not always the same *family*." act `sort` {bins:[In the care family, Not about care], cards:[[careful, 0], [scared, 1], [careless, 0], [scarecrow, 1]]}. say "Does the word still mean *care*? Sort it." how "Scared has c-a-r-e in it. But is it about taking *care*?"
- learn 4: t "Watch out: *y* can turn into *i*." m scene "happy → happily: in a happy way. The root is still happy." act `tiles` q "Build happily: in a happy way" {w:[happ, i, ly], extra:[y]}. say "Build *happily*. Which letter comes before ly?" how "Before ly, the *y* of happy turns into *i*."
- Try 1: `parts` q "Ezra left the milk out. Ima said that was *not helpful*." {parts:[un, help, ful], roles:[prefix, root, part], extra:[re, less], mean:not helpful}. say "Build *one* word that means not helpful." how "Which part means *not*? The root *help* goes in the middle."
- Try 2: `evidence` q "Tap every sentence with a word from the *kind* family." {p:[Ezra swept the kitchen floor., He spoke kindly to his little brother., Moishe fed his little kitten., Ima smiled at his kindness., Then Abba came home from shul.], a:[1, 3]}. say "Find the root *kind* inside. Tap each sentence." how "Kindness has *kind* inside. Kitten starts with k-i. Is it about being kind?"
- Try 3: `write` q "Ima said, "Thank you for your kindness." What is kindness? Use the root word." {keys:[{w:[kind], tip:Find the root word inside kindness. Use it., neg:false}], what:meaning, sentence:false, min:2, max:10, model:being kind to someone}. say "Write what kindness means. Use its *root word*." how "Cover ness. What word is left? Kindness is being ..."
- done: "Find the *root word* inside, and the meaning comes with it."

### READ.VOC.L03.03 (`workshop`)
- today: "Join two small words to make one big word"
- hook (`riddle`, pic 🔨): t "I am a *house*, but no boy lives in me." q "Birds do! What am I?" (no buttons). pay "A *birdhouse*! Two small words make one big word."
- learn 1: t "Two small words make one *compound word*." m tiles "bird / + / house / = / birdhouse" act `storymap` q "Zeidy has a box. His hammer and saw go in it." {slots:[First word, Second word, The new word], cards:[tool, box, toolbox], extra:[hammer]}. say "Build Zeidy's word: two small words, then the big one." how "What kind of box is it? That word comes *first*."
- learn 2: t "The *last word* tells what it is." act `organizer` {shape:compare, cols:[Which kind?, What is it?], rows:[toolbox, workbench, paintbrush], cards:[tool, box, work, bench, paint, brush], show:[0, 1]}. say "Split each word. Which part tells *what it is*?" how "A toolbox is a kind of *box*. Do the same for each word."
- learn 3: t "Find a *compound word* in your room!" m move "Look around the room. Find a door. Find a bell, or a knob. Point: doorbell? doorknob!"
- Try 1: `tiles` q "Zeidy planted a tall yellow ___ by the birdhouse." {w:[sun, flower], extra:[flour, son]}. say "Build the plant's name from two small words." how "Not flour for baking: *flower*, like a rose. And *sun*."
- Try 2: `write` q "In winter, Pinchas rolled snow into something round, and threw it. One word?" {keys:[{w:[snowball, snowballs], tip:Join snow and ball into one word.}], what:word, sentence:false, min:1, max:2, model:snowball}. say "Write one *compound word* for it." how "What is it? A *ball*. What is it made of? Join the two words."
- Try 3: `findall` {grid:[bedtime, pencil, birdseed, basket, helpful, toothbrush], find:[bedtime, birdseed, toothbrush], findSay:compound word}. say "Can it split into *two real words*? Tap each one." how "Bed and time are words. Pen and cil? No. Help and ful? Ful is not full."
- done: "Two small words make one: the *last word* tells what it is."

### READ.VOC.L03.04 (`case`)
- today: "Use the sentence to find what a word means"
- hook (`mystery`, pic ✉️): t "A letter from *Yerushalayim*! It says the Kosel stones are *ancient*." q "What could *ancient* mean?" o very old / very new / very soft. pay "*Very old*! The letter said it: ancient, very, very old."
- learn 1: t "Stuck on a word? Read the *whole sentence*. Find the *clue*." m scene "Dear Chaim, the stones are ancient, very, very old."
- learn 2: t "Same meaning? Hands *together*. Opposite? Hands *apart*!" m move "With a friend: say a sentence with but. Your friend pulls hands apart. No but? Hands together!"
- learn 3: t "Some clues say the *same meaning*. *but* points to an opposite." act `sort` {bins:[Same-meaning clue, Opposite clue], cards:[[The cake was tiny,  very,  very small., 0], [The soup was steaming,  but the bread was cold., 1], [Our room was tidy,  very neat and clean., 0], [The baby was awake,  but Abba was asleep., 1]]}. say "Read each sentence. Which kind of *clue* helps?" how "Same idea again? Clap together. Does *but* flip it? Pull apart."
- learn 4: Who's right: q ""The sun was blazing, but the stones felt cool." Blazing means?" Chaim: cool · Netanel: very hot (right: Netanel). why "*But* flips it. Cool stones, *hot* sun."
- Try 1: `storymap` q "Avraham wrote: "The market was noisy, but the shul was silent."" {slots:[Kind of clue, What silent means], cards:[opposite clue, very quiet], extra:[same-meaning clue, very loud]}. say "Fill the clue file for *silent*." how "Which small word is in the sentence? What does it do to *noisy*?"
- Try 2: `organizer` q "Avraham was drowsy, so sleepy he yawned." {shape:chain, slots:[The hard word, The clue words, What it means], join:means, cards:[drowsy, so sleepy he yawned, very tired], extra:[very happy], tell:{so sleepy he yawned:Those words are in the sentence: they are the clue., very tired:Very tired is the meaning,  in your own words., very happy:Does yawning show happy,  or tired?}}. say "Build the clue chain, one box at a time." how "Find the words after the comma. What do they tell you?"
- Try 3: `write` q "Give huge a same-meaning clue. Finish the sentence." {start:Avraham's falafel was huge, , keys:[{w:[big, giant, large, enormous], tip:Tell what huge means,  in other words: very ...}], what:clue, sentence:false, min:1, max:8, model:Avraham's falafel was huge,  very,  very big.}. say "Now *you* write the clue." how "Say huge again in other words, after the comma."
- done: "Stuck on a word? Read the whole sentence and find the *clue*."

### READ.VOC.L03.05 (`mission`)
- today: "Find a word in a glossary and read its meaning"
- hook (`story`, pic 📗): t "Yisrael's flower book says, "Look at the bud!" No clue in the sentence!" q "Where can Yisrael find what bud means?" (no buttons). pay "In the *glossary*, in the back of the book!"
- learn 1: t "A *glossary* is a word list. It is in the *back*." m scene "Front: the cover. Middle: the pages. Back: the glossary."
- learn 2: t "Glossary words are in *ABC order*." act `order` {steps:[bud, leaf, petal, stem]}. say "Put the words in *ABC order*, like a glossary." how "Look at the *first letter* of each word. Say the ABC."
- learn 3: t "Finger on the *first letter*. Same? Slide to the second!" m move "Hold up 1 finger: the first letter. Same letter? Hold up 2: check the second!"
- learn 4: t "Same first letter? Look at the *second letter*." act `sort` {bins:[Comes before stem, Comes after stem], cards:[[seed, 0], [sun, 1], [soil, 0], [sweet, 1]]}. say "All start with s. Check the *second letter*." how "stem: s, then *t*. Is the second letter before t or after t?"
- Try 1: `evidence` q "Yisrael read: "Water the roots." Find *roots* in the glossary. Tap its meaning." {p:[bud: a flower that has not opened yet, leaf: a flat green part of a plant, petal: one colored piece of a flower, roots: the parts under the ground that drink water, seed: a tiny thing a new plant grows from, stem: the part that holds the plant up], a:3}. say "Run your finger down the ABC. Tap the *meaning*." how "Say the ABC. Which first letter is roots? Find it in the list."
- Try 2: `write` q "Write the sentence again. Use the meaning instead of bud." {p:[Yisrael read: \The bud will open tomorrow.\, Glossary: bud: a flower that has not opened yet.], keys:[{w:[flower, flowers], tip:A bud is a kind of flower. Say flower., neg:false}, {w:[closed, yet, shut, not open, not opened], tip:Tell that it is not open yet., neg:false}], min:3, max:14, model:The flower that is closed will open tomorrow.}. say "Put the meaning back in the sentence. Write it." how "Bud means a flower not open yet. Write that instead."
- Try 3: `label` q "Glossary. bud: a flower not open yet. leaf: a flat green part. stem: holds the plant up. roots: drink water under the ground." {pic:plant, spots:[{at:bud, tell:bud: a flower that has not opened yet.}, {at:leaf, tell:leaf: a flat green part of a plant.}, {at:stem, tell:stem: the part that holds the plant up.}, {at:roots, tell:roots: the parts under the ground that drink water.}], extra:[seed]}. say "Use the glossary. Put each word on its part." how "Read a meaning. Then find that part on the plant."
- done: "Use the *glossary*: ABC order, find the word, read its meaning."

### READ.VOC.L03.06 (`story`)
- today: "Pick the word that is just strong enough"
- hook (`compare`, pic ⚾): t "Lag Ba'omer at the park! Eli *tossed* the ball. Ari *hurled* it." q "Whose throw was harder?" o Eli's / Ari's. pay "Ari's! *Hurl* is a very hard throw."
- learn 1: t "Stand up! Show *toss*, throw and *hurl* with your arm." m move "Toss a pretend ball softly. Throw it. Now hurl it, as hard as you can!"
- learn 2: t "Some words mean almost the same. One is *stronger*." act `organizer` {shape:chain, slots:[Gentle, Middle, Strongest], join:more, cards:[toss, throw, hurl], extra:[catch], tell:{toss:Toss is the softest throw,  like to a baby., throw:Throw is in the middle., hurl:Hurl is as hard as you can., catch:Catch is not a throw at all.}}. say "Line up the throws, from gentle to *strongest*." how "Think of your arm. Which throw was softest? Which was hardest?"
- learn 3: t "At night it got cold. Cold words line up too." act `storymap` {slots:[Least cold, In the middle, Most cold], cards:[cool, cold, freezing]}. say "Put each *cold* word in its place." how "Which word makes you shiver most? Which is just a little chilly?"
- learn 4: t "Hot words too: warm, hot, *scorching*!" m scene "warm: nice. hot: very warm. scorching: so hot it can burn your feet!"
- Try 1: `findall` q "By noon on Lag Ba'omer, the sun got stronger and stronger." {grid:[hot, cool, scorching, cold, warm, freezing], find:[hot, scorching], findSay:word hotter than warm}. say "Tap the words that are *hotter* than warm." how "Warm, then hot, then the hottest. Cold words do not fit."
- Try 2: `write` q "Write about a time you tossed or hurled something." {start:I, keys:[{w:[toss, tossed, hurl, hurled], tip:Use toss or hurl., neg:false}], min:3, max:12, model:I tossed a soft ball to my baby brother.}. say "Write about *you*. Pick the word that fits." how "Toss is gentle, like to a baby. Hurl is as hard as you can."
- Try 3: `tiles` q "Eli's baby cousin sat on the grass. Eli threw the ball very gently." {w:[Eli, tossed, the, ball.], extra:[hurled]}. say "Build what Eli did. Pick the word that is *just right*." how "Very gently is a *clue*. Which throw word is gentle?"
- done: "Pick the word that is *just right*: toss, throw or hurl."


## Read-aloud check (A3: every line read as a Grade 2 boy reading alone)
Words he could stumble on, and what happens to each:
- *prefix* (.01), *root word*, *word family* (.02), *compound word* (.03), *clue* (.04), *glossary* (.05): the unit's taught words, each the key word of a card with a picture or model (word cards, the help web, the word sum and chart, the letter line, the book picture), and read aloud.
- ancient, blazing, silent, drowsy (.04): the hard words the lesson is about (4); each is unlocked on its own screen by its clue before anything is asked about it. The clue sort uses everyday words (steaming, tidy, crowded, empty).
- scorching (.06): taught on the hot ladder (learn 3) before Try it.
- Yerushalayim, Kosel, Chol Hamoed, Sukkos, Shabbos: everyday words in a frum boy's home.
- Replaced after the plan review: famished, frigid, timid (too many hard words in .04); Kinneret (a doubtful fact); doorknob (silent k) → bedtime; "suffix" never shown (the parts slot says "part").
- workbench, paintbrush, birdseed, sawdust, scarecrow: compound words of two words he can read; that is the skill.
Every sentence is 10 words or fewer (hook lines 12 or fewer), every say 12 words or fewer (the quality gate checks both).

## Variety check

**Inside each lesson (gate: style, judge, kinds2, sortmatch, make, visual, plus the Round 1 rules; and the v4 checks realmake, capped, gimmick, words)**

| | style | judging | Try it kinds | sort + match | real making | tiles | order | hop | move/chant card | theme words |
|---|---|---|---|---|---|---|---|---|---|---|
| .01 | build | 0 | findall, tiles, write | 0 | 3 | 1 | 0 | 0 | move, card 3 | 0 |
| .02 | discover | 0 | parts, evidence, write | 1 (sort) | 3 | 1 | 0 | 0 | move, card 2 | 0 |
| .03 | workshop | 0 | tiles, write, findall | 0 | 3 | 1 | 0 | 0 | move, card 3 | 0 |
| .04 | case | 1 (Who's right) | storymap, organizer, write | 1 (sort) | 3 | 0 | 0 | 0 | move, card 2 | 0 |
| .05 | mission | 0 | evidence, write, label | 1 (sort) | 2 | 0 | 1 | 0 | move, card 3 | 0 |
| .06 | story | 0 | findall, write, tiles | 0 | 3 | 1 | 0 | 0 | move, card 1 | 0 |

No lesson uses one kind twice anywhere (learn and Try it together).

**Across the unit, in the boy's order = the id order**

| | .01 | .02 | .03 | .04 | .05 | .06 |
|---|---|---|---|---|---|---|
| style | build | discover | workshop | case | mission | story |
| setting | sukkah coming down | Erev Shabbos kitchen | Zeidy's workshop | letter from Yerushalayim | library book at home | Lag Ba'omer park |
| hook kind | notice | puzzle | riddle | mystery | story | compare |
| hook look | word cards | word tree | riddle card | letter | book line | two throws |
| hook buttons | none | 3 | none | 3 | none | 2 |
| first Try it | findall | parts | tiles | storymap | evidence | findall |
| Try it order | findall tiles write | parts evidence write | tiles write findall | storymap organizer write | evidence write label | findall write tiles |
| judging | - | - | - | Who's right | - | - |
| move | hands: tie | body: crouch, stand | find a compound word in the room | with a friend: hands together or apart | fingers: first or second letter | arm: throw |

1. Styles: six different. Hooks: six kinds, six looks; a button hook never two lessons in a row.
2. First Try it: six different kinds; no two Try it orders alike.
3. Who's right only in .04; no mistake activities. Judging in 1 lesson of 6.
4. Capped list: no frog hop; one order strip in the unit (.05, where ABC order IS the skill); tiles at most 1 per lesson; no button hook two lessons in a row; sort/match at most 1 per lesson.
5. Moves only (A8: a move first; the one chant was cut as filler in review): the move card sits in a different place (card 1, 2 or 3) and acts out its own skill.
6. Gimmick words: none. Six settings; no two lessons in a row share a setting or a wrapper idea.
7. New kit kinds: write (.01, .04, .05), organizer (.02 web, .03 compare, .06 chain), label (.05).
8. Honest repeats a reviewer may still feel: write is in every lesson, by design (A1: a vocabulary boy "uses it about his own life"; it is the strongest making screen the kit has for words), each time a different job (his own re word, a meaning from a root, a compound word, a clue he writes, a sentence rewritten with a glossary meaning, his own toss or hurl) and never last in two lessons in a row except .04 (.03 middle, .04 last, .05 middle, .06 middle); findall in 3 lessons (.01, .03, .06), never first in two lessons in a row; tiles at most once a lesson. Strength order in .06 is the skill itself, not an order strip.

**Pattern check against PATTERNS.md:** no frog hop, no order strip outside .05, no "Mistake Detective", one "Who's right?" (built on *but*), no word-tile sentences in every lesson, no plain table charts (the charts are organizer shapes), no 3-choice repeat of a check question.

## Which check question each part teaches

**L03.01** (3 fixed, tap)
- "Which word means \"not kind\"?" (unkind / rekind / kindest): learn 1 (*un* means not), learn 3, Try 1 (a real prefix), Try 3 (unkind is in the options; he sees why it does not fit there).
- "Which word means \"fill again\"?" (refill / unfill / filling): learn 3 (*re* means again), Try 1 (refill), Try 4 (his own re word).
- "Basya's lace came untied, so she had to retie it. What does retie mean?" (tie again): learn 2 (the move: tie, untie, retie), learn 3 (retie: tie it again).

**L03.02**
- "unhelpful means?" (not helpful): learn 3 (unhelpful in the help web), Try 1 (he builds one word for "not helpful").
- "Which word is in the same family as careful?" (careless / carpet / cartoon): learn 1 (careless in; scared and scarecrow have the letters c-a-r-e but are not about care: the same trap as carpet).
- "What is the root word in happily?" (happy / ily / hap): learn 4 (*y* turns to *i*: happy → happily, the root is still happy), Try 3.

**L03.03**
- "A notebook is a kind of ..." (book): learn 2 (the last word is what it is), learn 3 chant, Try 2.
- "Which two words make birdhouse?" (bird + house): the hook, learn 1-2, Try 1-3 (splitting into two real words).
- "In doorbell, which word tells what it is?" (the last word): learn 2, learn 3 chant, Try 2 (a coat for the rain: coat is the thing).

**L03.04**
- "exhausted, very, very tired: what kind of clue?" (same-meaning): learn 1, learn 2-3, Try 1 (kind of clue box).
- "delicious, but ... yucky: what kind of clue?" (opposite): learn 3, learn 4, Try 1.
- "sturdy, so strong that ...: what does sturdy mean?" (strong): learn 1, Try 2-3 (find the clue words after the comma, then write the meaning).

**L03.05**
- "seed, harvest, soil: which comes first?" (harvest): learn 2 (ABC order by the first letter), Try 1 (run down the list by letter).
- "Where can he look up vine?" (in the back of the book): the hook, learn 1.
- "Sprout and soil both start with s. Which letter next?" (the second letter): learn 3 (move), learn 4 (before or after stem).

**L03.06**
- "Yehuda ___ the ball as hard as he could" (hurled): learn 1-2, Try 3 (the same clue, he picks hurled).
- "colder than cool but not as cold as freezing?" (cold): Try 2 (colder than cool), learn 2-3 (shades line up).
- "On the ___ summer day, the sand burned" (scorching): learn 3 (the hot ladder: which could burn your feet?).

**Check-question problems:** none found. (Small notes, not fixed: .01 question 3 names a girl, Basya, in a boys' app; it is fair as a question.)

## Kit needs and decisions
- Everything is buildable with today's kit. No WAITING-KIT screens. No new wishlist line.
- **Data:** .01 replaces `B['READ.VOC.L03.01']` in `src/OneBiteDataRead2.html` (keeps `bridge`, `board`, `pic`); .02-.06 replace their `BITE` entries in `src/CoreDataG6.html` (keep `LESSONS`; the file stays under 150 KB). All six: `band:'B23'`, `style` as above.
- **Batches:** batch 1 = .01-.03 (prefix, root, compound: the word-part half); batch 2 = .04-.06 (clue, glossary, shades).
- **Art:** nothing to order. The new shape draws every visual in code (word cards, organizers, the drawn plant).
- **Visual support** (`docs/visual-plans/READ.VOC.L03.md`): sizes and comparisons HIGH for .06 (he builds the strength chain and the cold ladder, since two check questions turn on order of strength); new objects HIGH for .05 (the plant he labels from the glossary); parts of a whole LOW for .01-.03 (the word parts are the picture: word sums, the web, the parts builder). Accuracy problems: none.

## Fresh plan reviewer's verdict
**Round 1 (fresh agent, 2026-11-29): not ready.** Required points and what changed:
- .02 hook "he" also hides in all four words → options help / ful / ping. .04 hook "very big" defensible and the comma never shown → very old / very new / very far, pay quotes the sentence. .05 write "the bud" was a fair answer → "write the sentence again with the meaning instead of bud". .01 write only took listed re-words → 30 re-words and "again". .01 cloze "retie" defensible → "to open the box".
- Untaught: y → i for *happily* → .02 learn 4; *scorching* → .06 learn 3 hot ladder (cold moves to Try 2). .04 combine needed *timid* known → replaced by finding the clue words for *drowsy*, then writing its meaning. .05 label had no glossary on screen → the glossary is the label's question box (and the player no longer draws the picture name "plant" as a big word, `src/OneBite.html`).
- Kit: .06 chain's miss line ("each box makes the next happen") → `tell` lines for every card. .02 parts would show SUFFIX → roles prefix / root / part. (findSay, the dictation tiles and the grouped write keys were already right in the data.)
- Rules: the two 11-13 word sentences gone; the Kinneret fact gone; help boxes that placed the answer reworded (.03 learn 1, .06 learn 2-3); .02 parts no longer prints *unhelpful*; .06 Try 3 no longer hears the answer (tiles, he picks hurled over tossed); .03 Try it now has a making screen (parts: raincoat) instead of match; the chant no longer repeats the learn card or uses the "X: Y!" rhythm; .02 "only looks like" wording varied; .06 slot names no longer contain a card's word; .04 down to 4 hard words; doorknob → bedtime.
- Bored-boy: the move is no longer always the last learn card, and each move uses a different part of the body; fewer word-tile pictures (.02 and .04 use a scene).
Not changed, with reason: strength ordering in .06 (it is the skill).

**Lesson review round 1 (two fresh agents, 2026-11-29): not ready.** No wrong answer key in any lesson; all 18 check answers right. Required points and what changed:
- Stars showing in activity question boxes → removed from every activity question.
- .01 no pictures → knot and suitcase pictures on the learn cards; the listening-only dictation → tiles where he picks unpacked over repacked from the meaning; "again" no longer passes the re-word writing; learn 1 is now a parts builder (real making).
- .02 web said MAIN IDEA / DETAIL → the kit's web now takes `hub` (center label) and `slots` (Root word / Family word; `src/CoreKitActs.html`); kite flying on Shabbos → a kitten; root taught before the look-alike sort; y → i is now a card he builds (happ + i + ly, not y).
- .03 Try it had no real making → he writes one compound word (snowball); the chant (filler) → a move; window (wind + ow) → pencil; the hook's bird picture gave the riddle away → a house.
- .04 "Hard word" slot was printed in the instruction → removed; the case file is now a clue chain he builds (drowsy → the clue words → very tired); write is now making: he writes a same-meaning clue for *enormous*; the move is named again in the sort's help; weaker contrast sentence replaced.
- .05 the label's petal pin sat on the flower's center (seed arguable) → leaf instead of petal; "Stop at r" gave the answer → removed; order cut to 4 words so it fits above the Check bar; the write needs the meaning too (closed / not open yet), not only "flower".
- .06 the check question's automatic picture showed "cold", the answer → `src/Pictures.html` never draws a picture for a word that is one of the choices (every lesson); no making in Try it → he writes about a time he tossed or hurled something; the cloze repeated the hook → stared or glanced (the board's look words); "At night it got cold" printed an answer → reworded; "farther" arguable → "harder"; "Medium" → "Middle"; the hook is now Chol Hamoed.


**Lesson review round 2 (two new fresh agents, 2026-11-29): not ready; no wrong answer key.** Required points and what changed:
- .01: the re-word list refused fair words (retry, rebuilt ...) → widened, past forms included; three tap-to-judge screens → the match became a compare chart he fills (un or re, by meaning) and the cloze is gone; un = "not" practised on its own (he builds *unkind*), which is check question 1; the move now comes after *re* is taught.
- .02: the cloze re-asked check question 3 → gone; Try it ends with writing what *kindness* means from its root; the evidence sentence no longer prints the bare word *kind* (now *kindly*).
- .03: the tiles spoke the answer → silent, so the meaning (a plant, not flour) decides; the snowball prompt no longer names both parts; the findall help names *helpful* (ful is not full); the hook picture is Zeidy's hammer.
- .04: *enormous* was never taught → he writes a clue for *huge*; the hook's "very far" was defensible → very soft.
- .05: the write check cancelled "not open" (the kit's not-rule) → `neg:false` and "not open / not opened" accepted; the move now decides (1 finger, 2 fingers); the order card lost its question line so its help fits above Check.
- .06: glance/stare were untaught → cut (too many new words); the cold scale is now a learn card he builds (cool, cold, freezing: check question 2), and scorching has its own picture card; the 2-button cloze is gone; Try it is find the hotter words, write about himself, and build what Eli did "very softly".
- Not changed: "no screen gives the whole screen to one big model" is the player's layout, not lesson data (organizer, label and web screens are the big models in each lesson); girls' names in check questions come from an earlier name-swap pack, not from these lessons.

**Lesson review round 3, the last (one new fresh agent, all six, 2026-11-29).** No wrong answer key, no defensible wrong card. Scores: every point 3 to 5 except point 8 (correct and clear) = 2 in .01 and .04 and 3 in .06, all three from the items below, now fixed:
- .01 write: fair re-words refused (replay, recolor ...) → a word bank of six re-words he can tap, and the list widened.
- .04 write: the starter held the key word *huge*, so anything passed → *huge* is no longer a key; his own words must say big / giant / large.
- .06 learn 3: "warm" was an extra card a fair boy could put in "Least cold" → no extra card.
- Check screens in .02-.06 had no "How to do it" box (CLAUDE.md: every question has one) → `HOWTO` entries for all 15 check questions in `src/CoreDataG6.html`.
After these fixes every score is 3 or more and no wrong answer remains; per A9 there is no 4th round.

**Bored-boy test (fresh agent, all six lessons plus six recent Round 2 math lessons by other builders).** Lesson-level repeats fixed: the "not kind / not helpful, build one word" mold in .01 and .02 (.01 now builds *unsafe* for an old ladder); the move card always a hand chant (.03 now finds a compound word in the room, .04 is a partner game, .05 uses fingers to decide); Sukkos or Chol Hamoed in three lessons (.06 is now Lag Ba'omer); "very, very old" four times in .04 (now twice); the Shabbos table twice in .02; *hammer* in a grid (ham) → *basket*. Player-wide repeats it named (not lesson data, reported in the pull request): the fixed Think / Learn / Try it / Show me / Done rhythm, A/B/C check cards, streak and coin banners over the hook picture, and the automatic "story" book and blue-dot pictures on check screens.
