# G3-READ.VOC: Grade 3 vocabulary (READ.VOC.L04.04-.07), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Constant variety."
**The one-line check:** a Grade 3 boy BUILDS words with re, pre, dis and un, BUILDS words with ful, less and able, FINDS the root in a long word and the family around it, and LINES UP words by how sure someone is; every lesson feels different, and different from the Grade 2 vocabulary unit.

## Read this first
- **Rows:** the board's 4 lessons are L04.04-.07 (the Core Growth lessons with a One Bite lesson; L04.01-.03 have none yet). Order: the id order.
- **File (4.2):** `src/U_G3_READ_VOC.html` (`L(id, lesson)`); the old versions in `src/CoreDataG6.html` stay untouched and are replaced at load. None is on the to-fix list.
- **Check questions:** the fixed `check` lists in `src/CoreDataG6.html` (every boy gets the same 3). All 12 are fair (one right answer each, nothing printed). L04.06 asks about company / companion (same root, same idea: together): taught on its own learn card.
- **Standards:** L.3.4b (prefixes and suffixes: re, pre, dis, un; ful, less, able), L.3.4c (a known root word), L.3.5c (shades of meaning: knew, believed, suspected, wondered). *prefix*, *suffix*, *root* are the standard's own words (Grade 3 may name word parts).
- **Different from the Grade 2 unit:** new settings (day camp, a bike repair shop, a siyum program, a ball field), new names, and a different first Try it in each lesson.

## The plan
| | **.04** Un-, Re-, Pre-, Dis- | **.05** -ful, -less, -able | **.06** Root Finder | **.07** Thought, Believed, Suspected |
|---|---|---|---|---|
| **What a person with the skill does** | Sees a small part in front, covers it, checks a real word is left, adds its meaning | The same at the end of the word | Covers both ends, finds the root, guesses the meaning from it, sees the whole family | Hears how sure someone is: a question, a guess, pretty sure, or sure with proof |
| **Style / setting** | `workshop` · day camp | `build` · Uncle Dov's bike repair shop | `case` · the siyum program | `story` · the ball field, a missing glove |
| **Hook** | `oddone`, 3 buttons (uncle has no prefix) | `riddle`, no buttons (endless) | `puzzle`, 3 buttons (the root of unbelievable) | `compare`, no buttons (knew or wondered) |
| **Learn** | parts: pre + heat · move: thumb back, point ahead, shake head · organizer compare: re / pre / dis (uncle fits none) | parts: help + ful · organizer compare: ful / less / able (table fits none) · move: full, empty, thumbs up | parts: re + build + ing · move: squash both ends · organizer web: the read family (ready, bread left out) · picture: company and companion | move: hands from low to high · organizer chain: wondered → suspected → believed → knew |
| **Try it** | findall: real prefixes (press, dish, read, under are traps) · evidence: the before word · match: preview, review, disagree | storymap: wash + able = washable · tiles: soundless · cloze: the useless tire | findall: the root play (plan, plane, please are traps) · match: meanings from the root · write: what kindness means | evidence: when he could say knew · sort: not sure yet or sure with proof · write: something he wondered or knew |
| **Real making** | parts, organizer | parts, organizer, storymap | parts, organizer, write | organizer, write |
| **Judging** | none | none | none | none |
| **New words (Gr 3: at most 2)** | *prefix* (known from Gr 2), pre, dis | *suffix* | *root* | *suspected* (wondered, believed, knew are everyday) |

## Every text, written out (generated from the lesson data)

### READ.VOC.L04.04 (`workshop`)
- today: "Add re, pre, dis or un to change a word"
- hook (`oddone`, pic 🏕️): t "Day camp sign-up! Nachum reads three words on the board." q "Which word has no prefix?" o preview / dislike / uncle. pay "*uncle*! Cover un: cle is not a word. The others have a real *prefix*."
- learn 1: t "*pre* means before. *dis* means not, or the opposite." m scene "preheat: heat before. dislike: not like." act `parts` q "Heat the oven before the camp cookies go in." {parts:[pre, heat], roles:[prefix, root], extra:[dis, re], mean:heat before}. say "Build one word for heat before." how "Which prefix means before?,Put it in front of heat."
- learn 2: t "Point it out: *re*, *pre* and *dis*!" m move "Thumb back over your shoulder: re, again! Point ahead: pre, before! Shake your head: dis, not!"
- learn 3: t "Each *prefix* changes the word its own way." act `organizer` {shape:compare, cols:[re: again, pre: before, dis: not], rows:[Camp words], cards:[rebuild, preview, disobey], extra:[uncle], tell:{uncle:Cover un in uncle. Is a real word left?}}. say "Put each camp word under the prefix it has." how "Look at the front of each word.,Cover it. Is a real word left?"
- Try 1: `findall` q "Words from the camp list. Some only look like they have a prefix." {grid:[preview, press, dislike, dish, reheat, read, unlock, under], find:[preview, dislike, reheat, unlock], findSay:word with a real prefix}. say "Tap every word with a real prefix." how "Cover the first letters.,Is a real word left? Press: ss is not a word."
- Try 2: `evidence` q "Tap the sentence with a word that means "before"." {p:[Nachum packed his camp bag., He had to prepay for the trip., He did not dislike the bus ride., Then he reread the camp rules.], a:1}. say "Tap the sentence with a before word." how "Which prefix means before?,Find a word that starts with it."
- Try 3: `match` q "Words from the camp newsletter." {pairs:[[preview, see before], [review, see again], [disagree, not agree]]}. say "Match each word to its meaning." how "Cover the prefix. Read the word left.,Add the prefix meaning."
- done: "*re* again, *pre* before, *dis* and *un* not."

### READ.VOC.L04.05 (`build`)
- today: "Add ful, less or able to the end of a word"
- hook (`riddle`, pic 🚲): t "I go on and on. I never stop." q "I am end plus an ending. What word am I?" (no buttons). pay "*endless*! *less* at the end means without: without an end."
- learn 1: t "A *suffix* goes at the end. *ful* means full of." act `parts` q "Akiva carried every tool for Uncle Dov." {parts:[help, ful], roles:[root, suffix], extra:[less, able], mean:full of help}. say "Build the word for what Akiva was." how "Which ending means full of?,Put it after help."
- learn 2: t "*less* means without. *able* means it can be done." act `organizer` {shape:compare, cols:[ful: full of, less: without, able: can be], rows:[Bike shop words], cards:[careful, careless, fixable], extra:[table], tell:{table:Cover able in table. Is a real word left?}}. say "Put each bike shop word under its suffix." how "Look at the end of each word.,Cover it. Is a real word left?"
- learn 3: t "Act out each *suffix*!" m move "Hug a big pile: full! Show empty hands: less! Thumbs up, you can do it: able!"
- Try 1: `storymap` q "Uncle Dov can wash Akiva's muddy bike seat cover." {slots:[The root, The suffix, The new word, What it means], cards:[wash, able, washable, it can be washed], extra:[washful]}. say "Build the new word for the seat cover." how "Can it be washed?,Which suffix means can be?"
- Try 2: `tiles` q "The bell on the old bike made no sound at all." {w:[sound, less], extra:[ful, able]}. say "Build one word for that bell." how "No sound means without sound.,Which suffix means without?"
- Try 3: `cloze` q "Uncle Dov held up a tire with a big hole. It could not hold air." t "The old tire was ___." {o:[useless, useful, usable], a:useless}. say "Pick the word for the old tire." how "Can anyone use it now?,Which ending means without?"
- done: "*ful* full of, *less* without, *able* can be."

### READ.VOC.L04.06 (`case`)
- today: "Find the root inside a long word, then the meaning"
- hook (`puzzle`, pic 📜): t "The siyum card has a long word: unbelievable." q "Which part is the root, the main part?" o believe / un / able. pay "*believe*! Cover un and able. The *root* is left."
- learn 1: t "Cover the front and the end. The *root* is left." act `parts` q "They are rebuilding the old shul for the siyum." {parts:[re, build, ing], roles:[prefix, root, suffix], extra:[dis, ful], mean:building again}. say "Build rebuilding. Put the root in the middle." how "Which part is the main word?,The prefix goes first. The ending goes last."
- learn 2: t "Squash off both ends. Find the *root*!" m move "Press your hands together from both sides. Squash off the front and the end!"
- learn 3: t "One *root*, a whole family of words." act `organizer` {shape:web, center:read, hub:Root word, slots:[Family word, Family word, Family word, Family word], cards:[reader, reread, readable, reading], extra:[ready, bread]}. say "Build the read family. Leave out look-alikes." how "Cover the front and the end.,Is read left? Does it mean read?"
- learn 4: t "Some roots hide in harder words: *company*, *companion*." m scene "company: people together with us. companion: a friend together with you. Same root, same idea: together."
- Try 1: `findall` q "Words on the siyum program. Some have the root play." {grid:[player, plan, replay, plane, playful, please], find:[player, replay, playful], findSay:word with the root play}. say "Tap every word built on the root play." how "Cover the front and the end.,Is play left?"
- Try 2: `match` q "The siyum helpers." {pairs:[[singer, someone who sings], [reread, read again], [thankful, full of thanks]]}. say "Match each word to its meaning, using the root." how "Find the root.,Then add what the front or end means."
- Try 3: `write` q "Rabbi Abittan thanked Gedalya for his kindness at the siyum. What is kindness? Use the root." {keys:[{w:[kind], tip:Find the root inside kindness. Use it., neg:false}], what:meaning, sentence:false, min:2, max:12, model:being kind to other people}. say "Write what kindness means. Use its root." how "Cover ness at the end.,What word is left? Kindness is being ..."
- done: "Find the *root*, and the long word opens up."

### READ.VOC.L04.07 (`story`)
- today: "Pick the word that shows how sure someone is"
- hook (`compare`, pic ⚾): t "At the ball field, Rafi knew it would rain. Binyomin wondered if it would." q "Who was more sure? What word tells you?" (no buttons). pay "Rafi! *Knew* means sure, with proof. He saw the dark clouds."
- learn 1: t "Show how *sure* you are with your hands!" m move "Hands low: wondered. A bit higher: suspected. Higher: believed. All the way up: knew!"
- learn 2: t "Some words tell how *sure* someone is." act `organizer` {shape:chain, slots:[Not sure at all, A guess, Pretty sure, Sure,  with proof], join:surer, cards:[wondered, suspected, believed, knew], extra:[jumped], tell:{wondered:Wondered is just a question in his head., suspected:Suspected is a guess,  with no proof yet., believed:Believed is pretty sure,  like thought., knew:Knew is sure,  with proof., jumped:Jumped does not tell how sure.}}. say "Line up the sure words, from not sure to sure." how "Which is only a question?,Which one has proof?"
- Try 1: `evidence` q "Binyomin's glove was missing after the game." {p:[Binyomin wondered where his glove was., He suspected it was in the dugout., Rafi thought it was on the bench., Then Binyomin saw it in his own bag.], a:3}. say "Tap the sentence where Binyomin could say he knew." how "Knew needs proof.,Which sentence shows he saw it?"
- Try 2: `sort` {bins:[Not sure yet, Sure,  with proof], cards:[[Rafi suspected the game was off., 0], [Rafi read the coach's note: no game., 1], [Binyomin wondered who won., 0], [Binyomin saw the score board himself., 1]]}. say "Sort each sentence: not sure yet, or sure with proof." how "Is there proof, like seeing or reading it?,A guess or a question is not sure yet."
- Try 3: `write` q "Write about something you wondered about, or something you knew." {start:I, keys:[{w:[wondered, wonder, knew, know, suspected, believed, thought], tip:Use one of the sure words., neg:false}], min:3, max:14, model:I wondered if it would snow on Shabbos.}. say "Write about you, with one sure word." how "Pick wondered, suspected, believed or knew.,Did you have proof?"
- done: "Wondered, suspected, believed, *knew*: from a question to proof."


## Variety check
| | .04 | .05 | .06 | .07 |
|---|---|---|---|---|
| style | workshop | build | case | story |
| hook / buttons | oddone / 3 | riddle / none | puzzle / 3 | compare / none |
| first Try it | findall | storymap | findall | evidence |
| Try it order | findall evidence match | storymap tiles cloze | findall match write | evidence sort write |
| move card | 2 | 3 | 2 | 1 |

- Styles and hook kinds all different; a button hook never two lessons in a row; first Try it never the same two in a row; no two Try it orders alike. No Who's right, no mistake activity, no hop, no order strip; tiles once. Sort/match: one per lesson at most.
- Against the Grade 2 vocabulary unit: no setting, name or hook look repeats; organizer shapes differ by job.

## Which check question each part teaches
- **.04** reheat (heat again), reread (one more time), dislike (does not like): learn 1 (pre, dis), learn 3 (re, pre, dis chart), Try 1 (real prefixes), Try 3 (meanings).
- **.05** fixable (can be fixed), endless (no end), helpful (carried the bags): the hook (endless), learn 1 (helpful), learn 2 (fixable), Try 1-3.
- **.06** reader (someone who reads), company / companion (together), the root of helpless: learn 1-3 (cover the ends; the read family), learn 4 (company, companion), Try 2 (meanings from roots).
- **.07** knew (saw it), wondered (no idea), suspected (not sure yet): learn 1-2 (the ladder), Try 1 (proof), Try 2 (not sure yet or sure with proof).

## Visual support
`docs/visual-plans/READ.VOC.L04.md`: the "how sure" ladder (HIGH: two check questions turn on its order) is a chain he builds; word parts are the picture everywhere else (LOW).

## Reviews
