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
- hook (`oddone`, pic 🏕️): t "Sign-up day! Nachum reads three words." q "Which word has no prefix?" o prepay / dislike / pretty. pay "*pretty*! Cover pre: tty is not a word. The others have a real *prefix*."
- learn 1: t "*re* means again. *pre* means before. *dis* and *un* mean not." m scene "prewash: wash before. dislike: not like. unlock: the opposite of lock." act `organizer` {shape:compare, cols:[re: again, pre: before, dis or un: not], rows:[Words], cards:[rebuild, precook, unpack], extra:[dish], tell:{dish:Cover dis in dish. Is a real word left?}}. say "Put each word under the prefix it has." how "Look at the front of each word.,What does that front part mean?"
- learn 2: t "Point it out: *re*, *pre*, *dis* and *un*!" m move "Thumb over your shoulder: re, again! Point ahead: pre, before! Shake your head: dis, un, not!"
- Try 1: `edit` q "Nachum wrote the camp gate sign. Two prefixes are wrong." t "Please dislock the gate. Then prelock it at night." {fix:[{at:dislock, to:unlock, o:[relock], why:Opening a lock is the opposite: un.}, {at:prelock, to:relock, o:[unlock], why:Lock it again at night: re.}]}. say "Tap each wrong prefix word. Pick the right word." how "Read the sign. What should happen to the gate?,Which prefix means the opposite? Which means again?"
- Try 2: `write` q "Write a sentence about your day. Use a prefix word." {start:I, bank:[reread, refill, preheat, prepay, dislike, disagree, unpack, unlock], keys:[{w:[reread, refill, redo, rebuild, preheat, prepay, preview, dislike, disagree, disobey, unpack, unlock, untie, unkind, replay, repack, retell, rewrite], tip:Use a word with re,  pre,  dis or un., neg:false}], min:3, max:14, model:I had to unpack my bag after the trip.}. say "Write about your day with one prefix word." how "Pick a word from the bank, or your own.,Make it a whole sentence."
- Try 3: `match` q "Words on the board." {pairs:[[preview, see before], [review, see again], [disagree, not agree]]}. say "Match each word to its meaning." how "Cover the prefix. Read the word left.,Add the prefix meaning."
- done: "*re* again, *pre* before, *dis* and *un* not."

### READ.VOC.L04.05 (`build`)
- today: "Add ful, less or able to the end of a word"
- hook (`riddle`, pic 🚲): t "Akiva rides down the steep hill. He has no fear at all." q "Fear plus an ending. What kind of boy is he?" (no buttons). pay "*fearless*! *less* at the end means without: without fear."
- learn 1: t "A *suffix* goes at the end. *ful* means full of. *less* means without. *able* means it can be." act `organizer` {shape:compare, cols:[ful: full of, less: without, able: can be], rows:[Shop words], cards:[thankful, careless, breakable], extra:[table], tell:{table:Cover able in table. Is a real word left?}}. say "Put each word under its suffix." how "Look at the end of each word.,What does that ending mean?"
- learn 2: t "Act out each *suffix*!" m move "Hug a big pile: full! Show empty hands: less! Thumbs up, you can do it: able!"
- Try 1: `parts` q "Uncle Dov can wash the muddy seat cover in the machine." {parts:[wash, able], roles:[part, suffix], extra:[ful, less], mean:it can be washed}. say "Build one word for a cover you can wash." how "Can it be washed?,Which ending means can be?"
- Try 2: `findall` q "Words on Uncle Dov's shop wall. Some only look like they have a suffix." {grid:[careful, table, useless, bless, breakable, cable], find:[careful, useless, breakable], findSay:word with a real suffix}. say "Tap every word with a real suffix." how "Cover the ending.,Is a real word left?"
- Try 3: `cloze` q "Uncle Dov held up a tire with a big hole. It could not hold air." t "The old tire was ___." {o:[useless, useful, usable], a:useless}. say "Pick the word for the old tire." how "Can anyone use it now?,Which ending means without?"
- done: "*ful* full of, *less* without, *able* can be."

### READ.VOC.L04.06 (`case`)
- today: "Find the root inside a long word, then the meaning"
- hook (`puzzle`, pic 📜): t "A long word on the sign: replaying." q "Which part is the root, the main part?" o play / re / ing. pay "*play*! Cover re and ing. The *root* is left."
- learn 1: t "Cover the front and the end. The *root* is left." act `parts` q "They are rebuilding the old shul for the siyum." {parts:[re, build, ing], roles:[prefix, root, suffix], extra:[dis, ful], mean:building again}. say "Build rebuilding. Put the root in the middle." how "Which part is the main word?,The prefix goes first. The ending goes last."
- learn 2: t "Squash off both ends. Find the *root*!" m move "Press your hands together from both sides. Squash off the front and the end!"
- learn 3: t "One *root*, a whole family of words." act `organizer` {shape:web, center:read, hub:Root word, slots:[Family word, Family word, Family word, Family word], cards:[reader, reread, readable, reading], extra:[ready, bread]}. say "Build the read family. Leave out look-alikes." how "Cover the front and the end.,Is read left? Does it mean read?"
- learn 4: t "*er* at the end means someone who." act `tiles` q "Rabbi Peretz teaches the boys every day." {w:[teach, er], extra:[ing, ful]}. say "Build one word for someone who teaches." how "Start with the root teach.,Which ending means someone who?"
- learn 5: t "Some words share one *meaning*: company, companion." m scene "company: people with us. companion: a friend with us." act `cloze` t "Company and companion are both about being ___." {o:[together, alone, asleep], a:together}. say "Pick the idea both words share." how "Who is there when you have company?,Is a companion with you?"
- Try 1: `findall` q "Some words here have the root play." {grid:[player, plan, replay, plane, playful, please], find:[player, replay, playful], findSay:word with the root play}. say "Tap every word built on the root play." how "Cover the front and the end.,Is play left?"
- Try 2: `match` q "Words from the siyum." {pairs:[[singer, someone who sings], [companion, a friend together with you], [thankful, full of thanks]]}. say "Match each word to its meaning, using the root." how "Find the root.,Then add what the front or end means."
- Try 3: `write` q "Gedalya was a big helper at the siyum. What is a helper? Use the root." {keys:[{w:[help, helps, helped], tip:Find the root inside helper. Use it., neg:false}], what:meaning, sentence:false, min:3, max:12, model:someone who helps others}. say "Write what a helper is. Use its root." how "Cover er at the end.,What does er tell you?"
- done: "Find the *root*, and the long word opens up."

### READ.VOC.L04.07 (`story`)
- today: "Pick the word that shows how sure someone is"
- hook (`compare`, pic ⚾): t "Rafi felt raindrops. He knew it was raining. Binyomin only wondered." q "Who was more sure? Which word shows it?" (no buttons). pay "Rafi! *Knew* means sure, with proof: he felt the drops."
- learn 1: t "*Suspected* means a guess, with no proof yet." act `cloze` q "Binyomin thinks his glove is in the dugout. He has not looked yet." t "Binyomin ___ the glove was in the dugout." {o:[suspected, knew], a:suspected}. say "Pick the word for a guess with no proof." how "Did he look yet?,Knew needs proof."
- learn 2: t "Show how *sure* you are with your hands!" m move "Not sure? Hands low. A bit sure? Higher. Very sure, with proof? Hands up high!"
- learn 3: t "Some words tell how *sure* someone is." act `organizer` {shape:chain, slots:[Least sure, More sure, Even more sure, Most sure], join:more, cards:[wondered, suspected, believed, knew], extra:[heard], tell:{wondered:Wondered is just a question in his head., suspected:Suspected is a guess,  with no proof yet., believed:Believed is pretty sure,  like thought., knew:Knew is sure,  with proof., heard:Heard tells what he did,  not how sure he is.}}. say "Line up the sure words, from not sure to sure." how "Which is only a question?,Which one has proof?"
- Try 1: `evidence` q "Binyomin's glove was missing after the game." {p:[Binyomin wondered where his glove was., He suspected it was in the dugout., Rafi thought it was on the bench., Then Binyomin saw it in his own bag.], a:3}. say "Tap the sentence where Binyomin could say he knew." how "Knew needs proof.,Which sentence has proof?"
- Try 2: `sort` {bins:[Not sure yet, Sure,  with proof], cards:[[Rafi suspected the game was canceled., 0], [Rafi read the coach's note: no game., 1], [Binyomin wondered who won., 0], [Binyomin saw the scoreboard himself., 1]]}. say "Sort each sentence: not sure yet, or sure with proof." how "Is there proof, like seeing or reading it?,A guess or a question is not sure yet."
- Try 3: `write` q "Write about something you wondered about, or something you knew." {start:I, keys:[{w:[wondered, wonder, knew, know, suspected, believed, thought], tip:Use one of the sure words., neg:false}], min:3, max:14, model:I wondered if it would snow on Shabbos.}. say "Write about you, with one sure word." how "Pick wondered, suspected, believed or knew.,Did you have proof?"
- done: "Wondered, suspected, believed, *knew*: from a question to proof."

## Variety check
| | .04 | .05 | .06 | .07 |
|---|---|---|---|---|
| style | workshop | build | case | story |
| hook / buttons | oddone / 3 | riddle / none | puzzle / 3 | compare / none |
| first Try it | edit | parts | findall | evidence |
| Try it order | edit write match | parts findall cloze | findall match write | evidence sort write |
| move card | learn 2 | learn 2 | learn 2 | learn 2 |

- Styles and hook kinds all different; a button hook never two lessons in a row; first Try it never the same; no two Try it orders alike. Tiles once (.06 learn). Sort or match at most one per lesson. A likely mistake is used in every lesson (.04 the wrong-prefix sign, .05 the look-alike suffix words, .06 the look-alike roots, .07 heard, which is not a sure word).
- Against the Grade 2 vocabulary unit: no "uncle" trap, no "tap every real prefix" screen, new settings and names.

## Which check question each part teaches
- **.04** reheat (heat again), reread (one more time), dislike (does not like): learn 1 (the re / pre / dis-un chart, with its scene), Try 1 (fix the wrong prefixes on the sign: un, re), Try 3 (meanings).
- **.05** fixable (can be fixed), endless (no end), helpful (carried the bags): learn 1 (the ful / less / able chart), Try 1 (build washable), Try 2 (real suffixes), Try 3 (useless: less means without).
- **.06** reader (someone who reads), company / companion (together), the root of helpless: learn 1 and 3 (cover the ends; the read family), learn 4 (teacher: er means someone who), learn 5 (company and companion), Try 1 and 3 (find the root).
- **.07** knew (saw it), wondered (no idea), suspected (not sure yet): learn 1 (suspected), learn 3 (the how-sure chain), Try 1 (proof), Try 2 (not sure yet or sure with proof).

## Visual support
`docs/visual-plans/READ.VOC.L04.md`: the "how sure" ladder (HIGH: two check questions turn on its order) is a chain he builds; word parts are the picture everywhere else (LOW).

## Reviews
Fresh reviewers only (none wrote the lessons). Lesson review: 3 rounds (the cap). Bored-boy test: 1 fresh agent (these four lessons plus Grade 2 vocabulary and Grade 3 measurement).

| Round | .04 | .05 | .06 | .07 | What was fixed |
|---|---|---|---|---|---|
| 1 | lowest 2 | lowest 3 | lowest 2 | lowest 2 | HOW boxes for all 12 check questions; un taught; read trap replaced; grey answers off; fewer "camp" and "siyum" |
| 2 | lowest 3 | lowest 3 | lowest 3 | lowest 2 | no printed answer (prewash scene); help lines that solved a cell; preview used less; com no longer called a root; suspected taught before asked; an edit screen for un and re |
| 3 | lowest 3 | lowest 2 | lowest 3 | lowest 2 | .05 Try it rebuilt (build washable, find real suffixes, useless tire), help lines softened; .07 hook says knew, neutral chain slots, move card no longer recites the order; .06 er card is a build, company card hands-on, helper write; fewer "camp", "bike", "program" |

Round 3 scores, before its fixes (points 1-11, then Fun):

| Lesson | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | Fun |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| .04 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 3 |
| .05 | 4 | 3 | 3 | 2 → fixed | 2 → fixed | 4 | 4 | 4 | 4 | 2 → fixed | 3 | 3 |
| .06 | 4 | 4 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 |
| .07 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 2 → fixed | 4 | 3 | 3 | 3 |

No wrong answer key in any round (every Try it key and all 12 check questions solved by each reviewer).

Bored-boy test: fixed in the lessons: .04 no longer repeats Grade 2 L03.01 (no uncle trap, no tap-every-prefix screen; an edit screen instead); tiles build on learn 1 dropped from .04 and .05; help boxes no longer all start "Cover"; fake-word wrong answers removed. Player-wide repeats (not lesson data): the same hook card, A/B/C check cards with emoji "story" and chair pictures, streak and "+$" banners, and a $0.00 counter for the test boy.
