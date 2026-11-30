# G4-READ.VOC: Grade 4 vocabulary (READ.VOC.L05.02-.08), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Rich activities, varieties ... No repetition, no routine. Not so much judging. Boys learning and producing: building, explaining, solving. Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 4 boy MEETS a hard word and WORKS IT OUT himself: he splits Greek roots and joins their meanings, builds a long word from the root out, finds a meaning the writer gave him in the sentence, reads a dictionary entry (beats, the loud beat, the meaning that fits), reads a simile or metaphor for what the two things share, explains an idiom or a proverb, and does exactly the job a school question word asks; every lesson feels different, and different from the Grade 2 and Grade 3 vocabulary units.

## Read this first
- **Rows:** the board row has 7 lessons: L05.02, .03, .04, .05, .06, .07, .08 (L05.01 "Same and Opposite" is an older pack lesson with no One Bite; it is not in this unit and is not a new-shape lesson, so the gate does not count it).
- **The boy's order = the id order.** `src/CoreDataG.js`: .02 goes before .01, .03 after .02, .04 after .03, .05 after .04, .07 after .05, .08 after .01; `.06` (in CoreDataG8) goes after .05, so it lands between .05 and .07. The ladder reads .02 .03 .04 .05 .06 .07 (.01 old) .08. The gate checks the seven in id order, which is the same chain. So "different from the lesson before" is checked once, .02 → .08.
- **File (master prompt 4.2, ONE FILE PER UNIT):** every lesson and every "How to do it" box goes in `src/U_G4_READ_VOC.html` (copy `docs/lesson-redesign/UNIT-FILE-TEMPLATE.html`; `L(id, lesson)` and `HOW(id, {question: steps})`). It loads after the Core Growth files, so it replaces the old `BITE[...]` lessons in `src/CoreDataG6.html` (.02-.05, .07, .08) and `src/CoreDataG8.html` (.06) without touching them. Never edit CoreData*, OneBiteData* or `packs/` for this unit; no TL_PACKS line changes. None of the seven is on `tests/quality-baseline.json`.
- **Band:** E45 (Grade 4). The gate wants "tap the reason" (`why:{q, o, a}`) on 2 or more Try it activities in every lesson; no song or move is required (A8: only where it truly helps; one move in .05, where stress is a sound he must feel).
- **Check questions:** the fixed `check` lists in `LESSONS` (CoreDataG6 / CoreDataG8). No `GEN` generator: every boy gets the same 3 tap questions (mc), and no help box exists for any of them today (`packs/HowToDo.html` has only L05.01). All 21 are quoted and judged below; **all 21 are fair** (one right answer each, nothing printed, no typing). **No shared-check pull request is needed.** The unit file adds a `HOW()` box for all 21 (written below).
- **Standards (CCSS Grade 4):** .02 and .03 L.4.4b (Greek and Latin affixes and roots as clues), .04 L.4.4a (context: a definition or examples in the sentence), .05 L.4.4c (dictionary: syllables, stress, the meaning that fits), .06 L.4.5a (similes and metaphors in context), .07 L.4.5b (idioms, adages, proverbs), .08 L.4.6 (academic words that tell what to do). Greek roots are named because L.4.4b asks for them (A3: Grade 4 vocabulary may teach roots when the standard does).
- **Kit kinds used (all DONE in the kit):** parts, organizer (compare, chain), storymap, write, edit, combine, evidence, cloze, findall, match, sort, tiles, and the learn models scene, move, tiles. **Nothing is WAITING-KIT.** New kinds of the last 7 days used: write (all 7), edit (.02 .05 .08), organizer (.02 .03 .05 .06 .08). label does not fit: the kit has no dictionary-entry picture (see "Uncertain").
- **Different from Grade 2 and Grade 3 vocabulary (plans G2-READ.VOC, G3-READ.VOC):** no "uncle" hook, no read-family web, no sure ladder; new settings and names; a different first Try it in every lesson; the move card is in one lesson only.

## Unit skeleton (fixed before the details)

| | **.02** Tele, Photo, Graph | **.03** Word Part Builder | **.04** Definition Clues | **.05** Dictionary Pro | **.06** As Brave as a Lion | **.07** Idioms and Sayings | **.08** School Words |
|---|---|---|---|---|---|---|---|
| **Style** | `discover` | `build` | `case` | `mission` | `story` | `workshop` | `teachback` |
| **Setting (A7)** | Erev Pesach: Ovadia and Zeidy Yaakov open an old box in the attic | The Grade 4 Chanukah sale: Yosef Chaim and Rephael run the table | Gavriel's class visits Rabbi Mizrachi, the sofer | Netanel reads the program at his little brother Chaim's Chumash party | Erev Shabbos at Eliyahu's house: Ima, Abba, Shmuel | Purim: Shaul and little Mordy bring mishloach manos; Bubby is sick | Motzaei Shabbos homework: Ari helps his brother Shimi |
| **Hook kind / buttons / look** | `notice` / none / three word cards (telephone, telescope, television) | `puzzle` / 3 / the sale sign 🕎 | `mystery` / none / the sofer's sentence 📜 | `compare` / 2 (REC·ord, re·CORD) / a microphone 🎤 | `riddle` / none / the wind 💨 | `whatswrong` / 2 / Purim mask 🎭 | `story` / none / Shimi's homework sheet 📝 |
| **Learn cards** | parts · organizer compare (+ scene) | organizer chain (+ tiles model) · scene | storymap · findall · scene | parts (beats) · move · organizer compare · cloze (+ scene) | organizer chain · Who's right · scene | storymap (+ scene) · match (+ scene) | sort · evidence · scene |
| **Try it (order)** | cloze · edit · write | parts · write · findall | combine · evidence · write | edit · write · findall | sort · tiles · write | findall · write · cloze | organizer · edit · write |
| **First Try it** | cloze | parts | combine | edit | sort | findall | organizer |
| **Real making (A4)** | parts, organizer, write: **3** | organizer, parts, write: **3** | storymap, combine, write: **3** | parts, organizer, write: **3** | organizer, write: **2** | storymap, write: **2** | organizer, write: **2** |
| **Judging screen** | edit (mis) | none | none | edit (mis) | Who's right | none | edit (mis) |
| **Tap the reason (why)** | cloze, write | parts, findall | combine, write | edit, findall | sort, tiles | findall, cloze | edit, write |
| **Move / chant** | none | none | none | move: clap the beats, stomp the loud one | none | none | none |
| **New words (max 2)** | *Greek root* | *base word* | *definition clue*, *example clue* | *stress*, *sense* | *simile*, *metaphor* | *idiom*, *proverb* | the five school words are the content (see Uncertain) |
| **Retrieval** | Gr 3 L04.04-.06 (a word part has a meaning; cover and find the root) | Gr 3 prefix and suffix meanings (learn 2); the Gr 3 "uncle" fake prefix (Try 3 why) | .03 and Gr 3 Clue Hunter (look in the sentence) | .04 (no clue in the sentence? open the dictionary) and Gr 3 Dictionary Detective (numbered meanings) | Gr 3 Literal or Not ("can it really happen?") in the hook | .06 and Gr 3 Literal or Not ("can it really happen?") | L05.01 Same and Opposite (alike, different) in learn 1 |

**Variety rules on the skeleton (all checked, both orders are the same chain):**
- Styles: 7 different; never the same twice in a row (stylerepeat), 7 ≥ 4 (stylemix).
- Hook kinds: 7 different (hookrepeat, hookmix). Hooks with guess buttons: .03, .05, .07 only, never two in a row (guessrepeat). Seven different looks.
- First Try it: 7 different kinds (firstrepeat). No two Try it orders alike (orderrepeat).
- Who's right: .06 only (1 of 7; whorepeat). mis:true: .02, .05, .08 (3 of 7, under half: mismix); one judging screen at most per lesson (judge).
- Tiles: once in the unit (.06 Try 2). Order strips: none. Number-line hop: none. Chant: none (chantrepeat). Sort or match at most once per lesson (.06 sort, .07 match, .08 sort).
- Every lesson has 2 or more real making screens (realmake) and no kind twice anywhere in the lesson (learn and Try it together).
- write is in every lesson, by design (A1: a vocabulary boy "uses it about his own life"; the strongest making screen for words), each with a different job, and never in the same Try it place two lessons in a row (place 3, 2, 3, 2, 3, 2, 3).

## Per lesson: skill, method, and every text in full

Rules every text below follows: learn sentences 10 words or fewer, hook sentences 12 or fewer, every `say` (the orange NOW strip) 12 words or fewer, starting with an action word and never a question; 1-3 *key words* a card; `how` is a step list whose line 1 helps alone and no line gives the answer; no theme words (code, secret, mission, detective, expert); never "bite"; no Divine Name. Names: Ovadia, Zeidy Yaakov, Yosef Chaim, Rephael, Gavriel, Rabbi Mizrachi, Netanel, Chaim, Eliyahu, Shmuel, Elchanan, Moshe, Shaul, Mordy, Ari, Shimi (Ashkenazi and Sefardi; none from the check questions). In the JSON, a check-answer phrase that is starred is starred whole (`*a simile*`, never `a *simile*`), so the "never taught" count finds it.

---

### READ.VOC.L05.02 Tele, Photo, Graph · `discover` · Erev Pesach, Zeidy's attic box
- **Skill (L.4.4b):** five Greek roots: tele far, photo light, graph write or draw, auto self, phon sound. Split the word, join the meanings, check it in the sentence.
- **What an expert does:** sees a long word, finds a root he knows inside it, says its meaning, joins it with the other root's meaning, and tries the result in the sentence ("a telephoto lens: a lens for pictures from far").
- **Method:** discover: the hook shows three tele words; he notices the shared part and guesses its meaning. I do (learn 1: build photograph with the help showing), we do (learn 2: sort Zeidy's words by root, help showing), you do (Try: a new word, phonograph; fix Ovadia's labels; write what a telephoto lens does). Retrieval: Grade 3 "a word part has a meaning; cover and find the root".
- **Style:** discover. **Setting:** Erev Pesach, cleaning the attic; Ovadia and Zeidy Yaakov open Zeidy's old box (a photograph from Zeidy's chasunah, an old telescope, a phonograph).
- **Hook:** `notice`, no buttons; look: three word cards.
- **Making screens:** parts (learn 1), organizer compare (learn 2), write (Try 3). **Visuals:** the roots snapping together into photograph; a three-column chart (tele / phon / auto); Ovadia's box labels; the scene cards.
- **Judging:** the edit (mis:true), the one judging screen. **Move/chant:** none. **New word:** *Greek root* (picture: the 🏛️ scene). The five roots are the lesson's content, each taught on a card before it is asked.

**Every text**
- today: "Use Greek roots to read tele, photo and graph words"
- why: "Five small Greek roots open up dozens of long words."
- pic: 📷
- hook: kind `notice`, pic 📦, m `{type:'tiles', w:['telephone','telescope','television']}`. t "Erev Pesach. Ovadia opens Zeidy's old box in the attic." q "Look at the three words. What part do they share?" (no buttons). pay "They all start with *tele*. tele means *far*: talk or see from far away."
- learn 1 (I do): t "Many English words use *Greek roots*. Each root has a meaning." m scene {e:'🏛️', t:'Long ago, people in Greece spoke Greek. English still uses their roots.'} act `parts` {q:"Zeidy's old photograph from his chasunah.", parts:['photo','graph'], roles:['root','root'], extra:['tele','auto'], mean:'a picture made with light'}. say "Build photograph from its two roots." how ["*photo* means light. *graph* means write or draw.", "Put the two roots together, photo first."]
- learn 2 (we do): t "*tele* means far. *phon* means sound. *auto* means self." m scene {e:'✍️', t:'Zeidy kept an autograph: his own name, written by himself.'} act `organizer` {shape:'compare', cols:['tele: far','phon: sound','auto: self'], rows:["In Zeidy's box"], cards:['telescope','microphone','autograph'], extra:['photograph'], tell:{photograph:'Photograph has photo and graph. Look for tele, phon or auto.', microphone:'Look inside microphone. Which root is in the middle?', autograph:'Look at the front of autograph. Which root is there?'}}. say "Put each word under the root it has." how ["Find tele, phon or auto inside each word.", "One word has none of them. Leave it out."]
  - The scene card holds the check phrase "an autograph" (in the scene text: "Zeidy kept *an autograph*: his own name, written by himself.").
- Try 1: `cloze` {q:"Zeidy winds up his old phonograph. Music fills the attic.", t:'A phonograph is a machine for ___.', o:['sound','pictures','writing names'], a:'sound', why:{q:'How do you know?', o:['phon means sound','photo means sound','graph means sound'], a:'phon means sound'}}. say "Pick what a phonograph is for." how ["Find a root you know inside phonograph.", "What does that root mean?"]
  - Key check: pictures is the photo trap (no photo in phonograph); writing names is the autograph trap (no auto). Only sound is defensible.
- Try 2: `edit`, mis:true {q:"Ovadia wrote labels for Zeidy's boxes. Two words are wrong.", t:'Box one: photographs, pictures made with sound. Box two: a telescope for seeing near.', fix:[{at:'sound', to:'light', o:['far','self'], why:'Photo means light.'}, {at:'near', to:'far', o:['close','small'], why:'Tele means far.'}]}. say "Tap each wrong word. Pick the right word." how ["Read each label. Find the root in the long word.", "Does the label say what that root means?"]
  - Key check: "pictures made with far / self" do not make sense; "seeing close" means the same as near (still wrong); "seeing small" is not what tele means. Only light and far are right.
- Try 3: `write` {q:"Zeidy's camera has a telephoto lens. Write what it does.", keys:[{w:['far','away','distance'], tip:'tele is at the front. What does tele mean?'}, {w:['picture','pictures','photo','photos','photograph','photographs'], tip:'photo is in the middle. What does a camera make?'}], min:4, max:14, model:'It takes pictures of things far away.', why:{q:'Which roots told you?', o:['tele and photo','auto and graph','phon and graph'], a:'tele and photo'}}. say "Write what a telephoto lens does. Use both roots." how ["Split telephoto: tele and photo.", "Put the two meanings together in a sentence."]
- done: "Split it, join the meanings: *tele* far, *photo* light, *phon* sound."

---

### READ.VOC.L05.03 Word Part Builder · `build` · the Grade 4 Chanukah sale
- **Skill (L.4.4b):** a long word is prefix + root (base word) + suffix; read the meaning from the root out: root, then the suffix's meaning, then the prefix's.
- **What an expert does:** covers the front and the end, finds the root he can read alone, says it, adds what the ending means ("can be broken"), then what the front means ("not"), and checks it in the sentence.
- **Method:** build. I do (learn 1: the chain break → breakable → unbreakable, first box filled), retrieval (learn 2: the Grade 3 part meanings, plus er and able), you do (Try: build refillable, write what reusable means from the root out, find the three-part words among look-alikes).
- **Style:** build. **Setting:** the Grade 4 Chanukah sale: unbreakable dreidels, refillable oil cups, reusable bags; Yosef Chaim and Rephael run the table.
- **Hook:** `puzzle`, 3 buttons; look: the sale sign 🕎.
- **Making screens:** organizer chain (learn 1), parts (Try 1), write (Try 2). **Visuals:** the chain with arrows growing from the root; the part blocks snapping into prefix / root / suffix; the meaning key card.
- **Judging:** none. **Move/chant:** none. **New word:** *base word* (a root he can read by itself; shown lit in the tiles model, break).

**Every text**
- today: "Build big words from a prefix, root and suffix"
- why: "Split a long word into parts, and its meaning opens up."
- pic: 🕎
- hook: kind `puzzle`, pic 🕎. t "The Chanukah sale sign says: Unbreakable dreidels! Rephael reads it slowly." q "How many word parts are in unbreakable?" o ['2','3','4']. pay "*3*: un + break + able. *break* is the root, the main word."
- learn 1 (I do): t "Find *the root or base word*: the main word. Add the suffix, then the prefix." m `{type:'tiles', w:['un','break','able'], hi:[1]}` act `organizer` {shape:'chain', slots:['1. The root','2. Add the suffix','3. Add the prefix'], cards:['break','breakable: can be broken','unbreakable: not able to be broken'], show:[0], join:'then'}. say "Put each step in its box, from the root out." how ["The root is in. What does the ending add?", "Add the front part last."]
- learn 2 (retrieval, picture): t "Each part adds a *meaning*. You know most of them." m scene {e:'🔑', t:'un = not · re = again · ful = full of · less = without · able = can be · er = one who'}
- Try 1: `parts` {q:'Rephael sells oil cups you can fill again.', parts:['re','fill','able'], roles:['prefix','root','suffix'], extra:['un','ful'], mean:'can be filled again', why:{q:'Why does re go first?', o:['re is a prefix, so it goes in front','re is the root, so it goes in front'], a:'re is a prefix, so it goes in front'}}. say "Build one word for a cup you can fill again." how ["Find the root: what do you do to the cup?", "Which front part means again? Which ending means can be?"]
  - Key check: un (not) and ful (full of) cannot make "can be filled again".
- Try 2: `write` {q:'The sale has reusable bags. What does reusable mean?', keys:[{w:['use','used','using'], tip:'Cover re and able. What root is left?'}, {w:['again'], tip:'What does re add?'}, {w:['can','able'], tip:'What does able add?'}], what:'meaning', sentence:false, min:3, max:10, model:'can be used again'}. say "Write what reusable means. Start with the root." how ["Cover re and able. What root is left?", "Add able's meaning, then re's meaning."]
- Try 3: `findall` {q:'Yosef Chaim sorts the sale signs. Some words have three parts.', grid:['unhelpful','redo','uncle','unreadable','helpful','table','retelling'], find:['unhelpful','unreadable','retelling'], findSay:'word with a prefix, a root and a suffix', why:{q:'Why is uncle not one?', o:['Cover un: cle is not a word','Uncle has too many letters'], a:'Cover un: cle is not a word'}}. say "Tap every word with a prefix, root and suffix." how ["Cover the front. Cover the end.", "Is a real root left in the middle?"]
  - Key check: redo and helpful have two parts; uncle and table only look like they have a part (cle, t are not words). unhelpful (un help ful), unreadable (un read able), retelling (re tell ing) have three.
- done: "Start with *the root or base word*. Add the suffix, then the prefix."

---

### READ.VOC.L05.04 Definition Clues · `case` · a visit to the sofer
- **Skill (L.4.4a):** the writer often hands you the meaning: a definition clue (which means, that is, or, a comma, then the meaning) or an example clue (such as, for example, including, then examples of the group).
- **What an expert does:** stops at the hard word, looks right after it for clue words or a comma, reads the meaning (or the examples) that follow, and says the meaning in his own words.
- **Method:** case: one visit, every screen opens one more hard word from the sofer's world (klaf, quill, supplies, kittel, tik). I do (learn 1: the word file for quill), we do (learn 2: the examples after such as), learn 3: a comma alone; you do (Try: join two sentences with the right clue words, find the example clue in Gavriel's notes, write his own definition clue). Retrieval: .03 and Grade 3 Clue Hunter (look inside the word, then around it).
- **Style:** case. **Setting:** Gavriel's class visits Rabbi Mizrachi, the sofer.
- **Hook:** `mystery`, no buttons; look: the sofer's sentence on a scroll 📜.
- **Making screens:** storymap (learn 1), combine (Try 1), write (Try 3). **Visuals:** the word file (word / clue words / meaning); the sentence with its examples lit; the kittel scene.
- **Judging:** none. **Move/chant:** none. **New words:** *definition clue*, *example clue* (each the key of its own card, with the sentence as its picture).

**Every text**
- today: "Find a word's meaning right in the sentence"
- why: "Writers often hand you the meaning. Spot it and keep reading."
- pic: 🪶
- hook: kind `mystery`, pic 📜, m scene {e:'📜', t:'The sofer writes on klaf, that is, kosher animal skin.'}. t "Gavriel's class visits Rabbi Mizrachi, the sofer. A hard word is on his sign." q "What does klaf mean? Where did you find it?" (no buttons). pay "In the *same sentence*! After *that is* comes the meaning."
- learn 1 (I do): t "*A definition clue* gives the meaning in the sentence. Look for which means, that is, or a comma." act `storymap` {q:'The sofer uses a quill, which means a feather pen.', slots:['New word','Clue words','Meaning'], cards:['quill','which means','a feather pen'], extra:['the sofer']}. say "Put each card in its box: word, clue, meaning." how ["Find the hard word first.", "Which words point to its meaning?"]
- learn 2 (we do): t "*An example clue* lists examples. Look right after *such as*." act `findall` {q:'The sofer buys supplies, such as quills, ink and klaf.', grid:['the sofer','supplies','quills','ink','klaf','a store'], find:['quills','ink','klaf'], findSay:'example of supplies'}. say "Tap every example of the sofer's supplies." how ["Find such as in the sentence.", "The examples come right after it."]
- learn 3 (a comma alone): t "Sometimes only *the comma* points to the meaning." m scene {e:'🤍', t:'Zeidy wore his kittel, a long white robe.'}
- Try 1: `combine` {q:'Help Gavriel write one sentence for the class news.', a:'Rabbi Mizrachi is a sofer.', b:'He writes sifrei Torah and mezuzos.', o:['which means','such as'], j:'which means', r:'Rabbi Mizrachi is a sofer, which means he writes sifrei Torah and mezuzos.', why:{q:'Why which means?', o:['The meaning of sofer comes next','A list of examples comes next'], a:'The meaning of sofer comes next'}}. say "Join the two sentences with the right clue words." how ["Does the second sentence tell what a sofer does?", "Which clue words bring a meaning?"]
  - Key check: with such as the kit shows "Rabbi Mizrachi is a sofer, such as he writes ...", which does not make sense. Only two choices, so no third joining word (because, so) can be defended.
- Try 2: `evidence` {q:"Gavriel's notes from the visit. Which one has an example clue?", p:['Rabbi Mizrachi is patient, which means calm and slow.','He uses tools, such as a quill, a ruler and ink.','Each letter must be perfect.','Writing a Sefer Torah takes many months.'], a:1, look:'a list of examples'}. say "Tap the sentence with an example clue." how ["Look for such as, for example or including.", "Which sentence lists examples of a group?"]
  - Key check: sentence 0 is a definition clue (the trap); 2 and 3 have no clue.
- Try 3: `write` {q:"Finish Gavriel's sentence. Give the meaning of tik.", p:'A tik is a small bag that holds tefillin.', start:'Zeidy keeps his tefillin in a tik,', keys:[{w:['bag','bags','case','pouch'], tip:'Read what a tik is. Write that after the comma.'}], min:2, max:10, model:'Zeidy keeps his tefillin in a tik, which means a small bag.', why:{q:'What kind of clue did you write?', o:['a definition clue','an example clue'], a:'a definition clue'}}. say "Finish the sentence. Give the meaning of tik." how ["Read what a tik is.", "After the comma, write which means or that is."]
- done: "*Which means*, *that is*, a comma: a meaning. *Such as*: examples."

---

### READ.VOC.L05.05 Dictionary Pro · `mission` · Netanel reads at the Chumash party
- **Skill (L.4.4c):** a dictionary entry shows the syllables (dots), the stressed syllable (capitals), and numbered senses; some words move their stress when they change jobs (REC·ord a thing, re·CORD an action); read every sense and pick the one that fits.
- **What an expert does:** looks the word up, claps the beats between the dots, says the capital beat loudest, asks "a thing or an action here?", reads sense 1 and sense 2 in his sentence, and keeps the one that fits.
- **Method:** mission (a real job: Netanel must read the program aloud without a mistake). I do (learn 1: build dic·tion·ar·y beat by beat), the move (learn 2: clap the beats, stomp the loud one), we do (learn 3: thing or action chart; learn 4: pick the pitcher's sense), you do (Try: fix the wrong stress in his program, write a sentence with bark in sense 2, find every bat sentence in sense 2). Retrieval: .04 (no clue in the sentence? open the dictionary) and Grade 3 Dictionary Detective (numbered meanings).
- **Style:** mission (the word is never shown). **Setting:** Netanel's little brother Chaim's Chumash party; Netanel reads the program; Tatty records the singing.
- **Hook:** `compare`, 2 buttons (REC·ord, re·CORD); look: a microphone 🎤.
- **Making screens:** parts (learn 1), organizer compare (learn 3), write (Try 2). **Visuals:** the beat blocks; the move; the thing/action chart; the pitcher and bark entries as dictionary cards.
- **Judging:** the edit (mis:true). **Move:** learn 2 (A8: stress is a sound; clapping and stomping is how a teacher shows it). **New words:** *stress*, *sense*. (*syllable* is known from Grade 2 READ.PHON.L03.01 "Syllable Splitter" and is shown again with its picture.)

**Every text**
- today: "Use a dictionary: syllables, stress and the right meaning"
- why: "A dictionary shows how to say a word and which meaning fits."
- pic: 📖
- hook: kind `compare`, pic 🎤. t "Netanel reads the program at his brother Chaim's Chumash party." q "Two ways to say it. Which one is a thing?" o ['REC·ord','re·CORD']. pay "*REC·ord* is a thing, a list. *re·CORD* is an action: Tatty will re·CORD the songs."
- learn 1 (I do): t "Dots split a word into *syllables*. Each syllable is one beat." act `parts` {q:'Netanel opens his dictionary.', parts:['dic','tion','ar','y'], roles:['part','part','part','part'], mean:'4 syllables: dic·tion·ar·y'}. say "Build dictionary, one syllable at a time." how ["Say it slowly. Clap each beat.", "Put the beats in the order you say them."]
- learn 2 (move): t "The *stress* is the syllable you say loudest. In DIC·tion·ar·y, it is on *the first syllable*." m move "Clap each syllable: dic, tion, ar, y. Stomp on the loud one: DIC!"
- learn 3 (we do): t "A thing: stress first. An action, *a verb*: stress second." act `organizer` {shape:'compare', cols:['Thing: stress first','Action: stress second'], rows:['record','present'], cards:['REC·ord','re·CORD','PRES·ent','pre·SENT']}. say "Put each way to say it in its box." how ["Find the capitals. That is the loud syllable.", "Is the loud syllable first or second?"]
- learn 4 (we do): t "No clue in the sentence? A dictionary lists each *sense*. Try each one." m scene {e:'📖', t:'pitcher: 1. a jug for pouring 2. the player who throws the ball'} act `cloze` {q:'Ima filled the pitcher with water for the party.', t:'Here, pitcher means sense ___.', o:['1','2'], a:'1'}. say "Pick the sense that fits Ima's pitcher." how ["Read sense 1 in the sentence. Does it fit?", "Now try sense 2."]
- Try 1: `edit`, mis:true {q:'Netanel marked his program to read it right. One mark is wrong.', t:'Tatty will REC·ord the singing. Then the boys pre·SENT a play.', fix:[{at:'REC·ord', to:'re·CORD', o:['re·cord'], why:'Here record is an action. The stress is second.'}], why:{q:'Why re·CORD here?', o:['Tatty will do it: it is an action','It is a thing you hold'], a:'Tatty will do it: it is an action'}}. say "Tap the word with the wrong stress. Fix it." how ["Is each word a thing or an action here?", "Where should the loud syllable be?"]
  - Key check: pre·SENT is right (the boys do it: an action), so tapping it is a miss; re·cord has no loud syllable marked.
- Try 2: `write` {q:'Netanel looks up bark. 1. the sound a dog makes 2. the outside of a tree', keys:[{w:['bark'], tip:'Use the word bark in your sentence.'}, {w:['tree','trees','trunk','branch','branches','log','wood','oak'], tip:'Sense 2 is part of a tree. Name the tree.'}], traps:[{w:['dog','dogs','woof','puppy','barked'], tip:'A dog is sense 1. Write about a tree.'}], min:4, max:14, model:'Netanel touched the rough bark of the old tree.'}. say "Write a sentence that uses bark in sense 2." how ["Read sense 2 again.", "Write about something you can see or touch."]
- Try 3: `findall` {q:'bat: 1. a club for hitting a ball 2. a small animal that flies at night', grid:['A bat flew out of the attic.','Moshe swung the bat hard.','The bat slept upside down.','Pass me the bat and the ball.'], find:['A bat flew out of the attic.','The bat slept upside down.'], findSay:'sentence that uses sense 2', why:{q:'How did you choose?', o:['I tried sense 2 in each sentence','I picked the longest sentences'], a:'I tried sense 2 in each sentence'}}. say "Tap every sentence that uses sense 2." how ["Read sense 2. Try it in each sentence.", "Does it make sense there?"]
- done: "Clap the *syllables*, say the *stress* loud, try every *sense*."

---

### READ.VOC.L05.06 As Brave as a Lion · `story` · Erev Shabbos at Eliyahu's house
- **Skill (L.4.5a):** a simile compares two different things with like or as; a metaphor says one thing IS another; to find the meaning, ask what the two things share. "Like" that means enjoy or want compares nothing.
- **What an expert does:** finds the two things, looks for like or as, says "simile" or "metaphor", then asks "how are they alike?" and says the meaning in plain words.
- **Method:** story: one Erev Shabbos afternoon runs through every screen, from Eliyahu running for challah to the candles. I do (learn 1: read one simile in three steps, help showing), the heart mistake (learn 2: "would like more kugel"), learn 3: the metaphor; you do (Try: sort the house's sentences, turn a simile into a metaphor, write his own simile). Retrieval: Grade 3 Literal or Not, "can it really happen?" (the hook).
- **Style:** story. **Setting:** Erev Shabbos at Eliyahu's house: Ima baking, Abba home for Kiddush, brother Shmuel, Zeidy laughing.
- **Hook:** `riddle`, no buttons; look: the wind 💨.
- **Making screens:** organizer chain (learn 1), write (Try 3). **Visuals:** the simile chain (two things → clue word → what they share); the beehive kitchen scene; the metaphor he builds from tiles.
- **Judging:** Who's right (learn 2), the heart of check question 3. **Move/chant:** none. **New words:** *simile*, *metaphor*.

**Every text**
- today: "Spot similes and metaphors, and say what they mean"
- why: "Similes and metaphors paint a picture in just a few words."
- pic: 🦁
- hook: kind `riddle`, pic 💨. t "Erev Shabbos. Ima says Eliyahu ran like the wind for the challah." q "Did he really turn into wind? What does Ima mean?" (no buttons). pay "He ran *very fast*! Ima used *a simile*: like the wind."
- learn 1 (I do): t "*A simile* compares two things with *like* or *as*." act `organizer` {q:'The fresh challah was as soft as a pillow.', shape:'chain', slots:['The two things','The clue word','What they share'], cards:['the challah and a pillow','as','both are very soft'], extra:['like'], join:'then', tell:{like:'Read the sentence again. Which clue word is in it?'}}. say "Put each card in its box to read the simile." how ["Which two different things are compared?", "Find the clue word. Then ask: how are they alike?"]
- learn 2 (Who's right): who {q:'"Shmuel would like more kugel." Is it a simile?', o:[['Elchanan','Yes: it has like'],['Moshe','No: there is no comparison']], a:1, why:'Here *like* means want. Nothing is compared.'}
- learn 3 (picture): t "*A metaphor* says one thing *is* another. No like, no as." m scene {e:'🐝', t:'The kitchen was a beehive. Everyone was very busy!'}
- Try 1: `sort` {q:"Sentences from Erev Shabbos at Eliyahu's house.", bins:['Simile','Metaphor','No comparison'], cards:[["Abba's voice was like a bell.",0],['The hot kitchen was an oven.',1],['The soup was as hot as fire.',0],['Shmuel would like a drink.',2],['The challah was golden brown.',2],['The candles were little stars.',1]], why:{q:'Why is "would like a drink" no comparison?', o:['Here like means want','A drink is too small'], a:'Here like means want'}}. say "Sort each sentence: simile, metaphor or no comparison." how ["Look for like or as that compares two things.", "No like or as? Does it say one thing is another?"]
- Try 2: `tiles` {q:"Zeidy's laugh was like thunder. Make it a metaphor.", w:["Zeidy's",'laugh','was','thunder.'], extra:['like','as'], why:{q:'Why is it a metaphor now?', o:['It says the laugh was thunder, with no like','It still compares with like'], a:'It says the laugh was thunder, with no like'}}. say "Build it as a metaphor. Leave out like and as." how ["Keep the two things: the laugh and thunder.", "A metaphor says one thing is the other."]
- Try 3: `write` {q:'Write a simile about your house on Erev Shabbos.', keys:[{w:['like','as'], tip:'Use like or as to compare two different things.'}], min:5, max:14, model:'Our kitchen smelled as sweet as a bakery.'}. say "Write a simile about Erev Shabbos at your house." how ["Pick one thing: the challah, the candles, the kitchen.", "Compare it to something different, with like or as."]
- done: "*Like* or *as*: a simile. *Is* or *was*: a metaphor. Ask what they share."

---

### READ.VOC.L05.07 Idioms and Sayings · `workshop` · Purim with Shaul and Mordy
- **Skill (L.4.5b):** an idiom means something different from its plain words (a piece of cake, in hot water, lend a hand); a proverb (adage) is an old saying that gives advice; use the rest of the sentence to find the real meaning, and pick the saying that fits what happened.
- **What an expert does:** notices words that cannot really happen, reads the rest of the sentence, and says the real meaning; for a proverb, asks "what advice is it giving, and when would it fit?"
- **Method:** workshop: Shaul makes a "What it really means" card for little Mordy, who takes every word as it sounds, and improves it screen by screen. I do (learn 1: one idiom on the card), we do (learn 2: proverbs to their advice), you do (Try: find the idioms in his note to Bubby, write what lent a hand means for Mordy, pick the proverb Abba says). Retrieval: .06 and Grade 3 Literal or Not ("can it really happen?").
- **Style:** workshop. **Setting:** Purim: Shaul and Mordy bring mishloach manos; Bubby is under the weather, so they bring hers first.
- **Hook:** `whatswrong`, 2 buttons; look: Purim mask 🎭.
- **Making screens:** storymap (learn 1), write (Try 2). **Visuals:** Mordy's card (idiom / plain words / real meaning); the bath scene for in hot water; the chick scene for the proverb.
- **Judging:** none. **Move/chant:** none. **New words:** *idiom*, *proverb*.

**Every text**
- today: "Explain idioms and old wise sayings"
- why: "People say things that do not mean the plain words."
- pic: 🎭
- hook: kind `whatswrong`, pic 🎭. t "Purim morning. Mordy hears that Bubby is under the weather. He looks up for rain." q "What's wrong? What does it really mean?" o ['Bubby feels sick.','Bubby is out in the rain.']. pay "She feels *sick*! *Under the weather* is an *idiom*."
- learn 1 (I do): t "*An idiom* does not mean its plain words. Ask: can it really happen?" m scene {e:'🛁', t:'in hot water: in trouble. Not in a bath!'} act `storymap` {q:"Shaul makes a card for Mordy: What it really means.", slots:['The idiom','The plain words say','What it really means'], cards:['a piece of cake','a slice of cake','very easy'], extra:['very hard']}. say "Put each card in its place on Mordy's card." how ["Read the idiom word for word first.", "Then ask: what does a person really mean?"]
- learn 2 (we do): t "*A proverb* is an old saying. It gives advice." m scene {e:'🐥', t:"Don't count your chickens before they hatch. Don't be sure too early!"} act `match` {pairs:[['The early bird catches the worm.','Start early, and it helps you.'],["Don't count your chickens before they hatch.","Don't be sure before it happens."],['Practice makes perfect.','Doing it again and again makes you good.']]}. say "Match each proverb to the advice it gives." how ["Read the proverb. Who would need this advice?", "Find the advice that fits."]
- Try 1: `findall` {q:'Shaul writes to Bubby: Delivering was a piece of cake. Mordy lent a hand. Now we are all ears for your story.', grid:['a piece of cake','Mordy','lent a hand','delivering','all ears','your story'], find:['a piece of cake','lent a hand','all ears'], findSay:'idiom', why:{q:'Why is "your story" not an idiom?', o:['It means just what it says','It is too short to be one'], a:'It means just what it says'}}. say "Tap every idiom in Shaul's note to Bubby." how ["Read each one word for word.", "Can it really happen, just as it says?"]
  - all ears is new on purpose (transfer): its words cannot really happen, so it passes the taught test.
- Try 2: `write` {q:'Mordy asks: What does lent a hand mean? Write it for him.', keys:[{w:['help','helped','helps','helping'], tip:'Mordy did not give his hand away. What did he really do?'}], traps:[{w:['gave his hand','hand away','lend his hand'], tip:'That is the plain words. What does it really mean?'}], what:'meaning', sentence:false, min:2, max:10, model:'He helped carry the baskets.'}. say "Write what lent a hand really means." how ["Do not read it word for word.", "What did Mordy really do for Shaul?"]
- Try 3: `cloze` {q:'Shaul and Mordy started at 7 in the morning. They got the first fresh hamantaschen.', t:'Abba smiled and said: ___', o:['The early bird catches the worm.',"Don't count your chickens before they hatch.",'Practice makes perfect.'], a:'The early bird catches the worm.', why:{q:'Why does it fit?', o:['They started early, and it helped','They were sure too early'], a:'They started early, and it helped'}}. say "Pick the proverb that fits what happened." how ["What did the boys do first?", "Which proverb gives that advice?"]
- done: "*An idiom* means more than its words. *A proverb* gives advice."

---

### READ.VOC.L05.08 School Words · `teachback` · Motzaei Shabbos homework
- **Skill (L.4.6):** compare (tell how they are alike), contrast (how they are different), explain (why or how), describe (what it is like, with details), summarize (only the main points, in a few words).
- **What an expert does:** reads the whole question, finds the school word, says its job, and writes exactly that kind of answer.
- **Method:** teachback: Ari explains each school word to his younger brother Shimi, then builds a teaching card for him. I do (learn 1: sort Shimi's sentences, alike or different), we do (learn 2: find the sentence that explains), learn 3 summarize; you do (Try: build Ari's teaching card, fix the wrong school word, write a one-sentence summary). Retrieval: L05.01 Same and Opposite (alike, different) in learn 1.
- **Style:** teachback. **Setting:** Motzaei Shabbos homework at the kitchen table; Ari helps Shimi; their sukkah in the yard.
- **Hook:** `story`, no buttons; look: Shimi's homework sheet 📝.
- **Making screens:** organizer compare (Try 1), write (Try 3). **Visuals:** the alike / different bins; the sukkah passage; the "long story → 2 or 3 sentences" scene; Ari's teaching card.
- **Judging:** the edit (mis:true). **Move/chant:** none. **New words:** the five school words (the lesson's content).

**Every text**
- today: "Know what compare, contrast, explain, describe and summarize ask"
- why: "Know the question word, and you know exactly what to write."
- pic: 📝
- hook: kind `story`, pic 📝, m scene {e:'📝', t:'Contrast a sukkah and a house. Shimi wrote: Both have walls.'}. t "Motzaei Shabbos. Shimi's sheet says: Contrast a sukkah and a house." q "Did Shimi do what the question asked?" (no buttons). pay "Not yet! *Contrast* means tell how they are *different*."
- learn 1 (I do): t "*Compare*: tell how they are alike. *Contrast*: tell how they are different." act `sort` {q:'Ari helps Shimi think about a sukkah and a house.', bins:['Compare: alike','Contrast: different'], cards:[['Both have walls.',0],['A family eats in both.',0],['A sukkah has schach, but a house has a roof.',1],['We use a sukkah one week, but a house all year.',1]]}. say "Sort Shimi's sentences: alike or different." how ["Both often means alike.", "But often shows a difference."]
- learn 2 (we do): t "*Explain* tells why or how. *Describe* tells what it is like." act `evidence` {q:"Explain why Shimi's sukkah walls fell down.", p:['The walls were white and smooth.','The wind was too strong for the thin poles.','The sukkah stood in the back yard.'], a:1, look:'why the walls fell'}. say "Tap the sentence that explains why." how ["Explain means give the reason.", "Which sentence tells why they fell?"]
- learn 3 (picture): t "*Summarize*: tell only the main points, in a few words." m scene {e:'✂️', t:'A long story becomes 2 or 3 sentences. Skip the small details.'}
- Try 1: `organizer` {q:'Ari makes a card to teach Shimi.', shape:'compare', cols:['Its job','An answer that does it'], rows:['explain','describe','summarize'], cards:['tell why or how','The leaves fall because the days get cold.','tell what it is like','The shul has tall windows and blue seats.','tell only the main points','The Maccabees won, and a little oil lasted eight days.']}. say "Build Ari's teaching card for Shimi." how ["Read the school word at the start of each row.", "Put its job first. Then an answer that does that job."]
  - Key check: only the leaves card gives a reason (because); only the shul card gives looks; only the Chanukah card is a whole story in one line. Answers do not start with the school word, so the row name never gives the card away.
- Try 2: `edit`, mis:true {q:'Shimi wrote a question for his chavrusa. The school word is wrong.', t:'Describe why we eat matzah on Pesach.', fix:[{at:'Describe', to:'Explain', o:['Compare','Summarize'], why:'Why asks for a reason: explain.'}], why:{q:'Why Explain?', o:['The question asks why','The question asks how it looks'], a:'The question asks why'}}. say "Tap the wrong school word. Fix it." how ["Read the whole question. What does it ask for?", "Which school word asks for a reason?"]
- Try 3: `write` {q:'Summarize this for Shimi in one sentence.', p:['Chaim lost his siddur on Friday.','He looked under his bed and in the car.','He asked his rebbe.','On Sunday, a friend found it in shul.','He gave it back to Chaim.'], keys:[{w:['lost','missing'], tip:'What was the problem?'}, {w:['found','back','returned'], tip:'How did it end?'}], traps:[{w:['bed','car'], tip:'Skip the small details.', soft:true}], what:'summary', min:6, max:16, model:'Chaim lost his siddur, and a friend found it in shul.', why:{q:'What did you leave out?', o:['the small details, like the bed and the car','the problem and how it ended'], a:'the small details, like the bed and the car'}}. say "Write a summary in one sentence. Skip the small details." how ["What was the problem? How did it end?", "Leave out every place he looked."]
- done: "Find the *school word* first. Then do exactly that job."

---

## Read-aloud check (A3: every line read as a Grade 4 boy reading alone; read-aloud is on every screen)
Words he could stumble on, and what happens to each:
- **The words each lesson is about** (the skill itself; each is taught on a card with its picture or sentence before anything asks about it): Greek root, telephone, telescope, television, photograph, microphone, autograph, phonograph, telephoto (.02, read part by part, which IS the skill); unbreakable, refillable, reusable, unreadable, retelling (.03, the same); definition clue, example clue, quill, supplies, kittel, tik (.04, each unlocked by its own clue on screen); dictionary, syllable, stress, sense, pitcher, REC·ord / re·CORD, PRES·ent / pre·SENT (.05); simile, metaphor, comparison (.06: "comparison" appears only in "No: there is no comparison", the check's own wording, read aloud and built on "compares" in learn 1); idiom, proverb, all ears (.07); compare, contrast, explain, describe, summarize (.08).
- **Frum everyday words** he knows from home and school: Erev Pesach, chasunah, Chanukah, dreidels, sofer, klaf, sifrei Torah, mezuzos, tefillin, Chumash, Erev Shabbos, challah, kugel, Kiddush, Purim, mishloach manos, hamantaschen, Motzaei Shabbos, sukkah, schach, chavrusa, siddur, matzah, Pesach, rebbe. "Maccabees" (Chanukah story) and "chavrusa" are read aloud.
- **Replaced in planning:** parchment (→ "kosher animal skin"), necessities and spatula (check-question words, kept out of the lesson so the check is a fresh try), philatelist and legumes (the old lesson's hard examples, too far from his life), punctual (only in a Try 2 distractor idea; cut), "signal words" (→ "clue words"), "adage" (→ "proverb", the one taught word; the standard names both), "noun" in the chart heads (→ "Thing" and "Action"; "a verb" stays because check 1 asks it, taught on learn 3).
- **Long words in help lines:** none beyond the words above.
Every learn sentence is 10 words or fewer, hook sentences 12 or fewer, every say 12 or fewer (the quality gate checks all three).

## Variety check

**Inside each lesson** (gate: style, judge, kinds2, sortmatch, make, visual, realmake, capped, gimmick, nowline, why)

| | style | judging | Try it kinds | sort + match | real making | tiles | order | hop | move/chant | why (Try) | theme words |
|---|---|---|---|---|---|---|---|---|---|---|---|
| .02 | discover | 1 (edit mis) | cloze, edit, write | 0 | 3 | 0 | 0 | 0 | none | 2 | 0 |
| .03 | build | 0 | parts, write, findall | 0 | 3 | 0 (model only) | 0 | 0 | none | 2 | 0 |
| .04 | case | 0 | combine, evidence, write | 0 | 3 | 0 | 0 | 0 | none | 2 | 0 |
| .05 | mission | 1 (edit mis) | edit, write, findall | 0 | 3 | 0 | 0 | 0 | move, learn 2 | 2 | 0 |
| .06 | story | 1 (Who's right) | sort, tiles, write | 1 (sort) | 2 | 1 | 0 | 0 | none | 2 | 0 |
| .07 | workshop | 0 | findall, write, cloze | 1 (match) | 2 | 0 | 0 | 0 | none | 2 | 0 |
| .08 | teachback | 1 (edit mis) | organizer, edit, write | 1 (sort) | 2 | 0 | 0 | 0 | none | 2 | 0 |

No lesson uses one kind twice anywhere (learn and Try it together). Every lesson has a learn card with a picture model or a model he works with (visual).

**Across the unit (boy's order = id order: .02 .03 .04 .05 .06 .07 .08)**

| | .02 | .03 | .04 | .05 | .06 | .07 | .08 |
|---|---|---|---|---|---|---|---|
| style | discover | build | case | mission | story | workshop | teachback |
| setting | attic box, Erev Pesach | Chanukah sale | the sofer | Chumash party | Erev Shabbos kitchen | Purim deliveries | Motzaei Shabbos homework |
| hook kind | notice | puzzle | mystery | compare | riddle | whatswrong | story |
| hook look | word cards | sale sign | scroll sentence | microphone | wind | Purim mask | homework sheet |
| hook buttons | none | 3 | none | 2 | none | 2 | none |
| first learn kind | parts | organizer chain | storymap | parts (beats) | organizer chain | storymap | sort |
| first Try it | cloze | parts | combine | edit | sort | findall | organizer |
| Try it order | cloze edit write | parts write findall | combine evidence write | edit write findall | sort tiles write | findall write cloze | organizer edit write |
| write place | 3 | 2 | 3 | 2 | 3 | 2 | 3 |
| judging | edit | - | - | edit | Who's right | - | edit |

1. Styles 7 different; hook kinds 7 different with 7 looks; a guess-button hook never two lessons in a row (.03, .05, .07).
2. First Try it: 7 different kinds; no two Try it orders alike; write never in the same place two lessons in a row.
3. Who's right only in .06; mis:true in .02, .05, .08 (3 of 7). No lesson has two judging screens. Four lessons have no judging screen at all... wait: four lessons have one; three (.03, .04, .07) have none.
4. Capped list: no frog hop, no order strip anywhere, tiles once in the unit (.06), no button hook two lessons in a row, sort or match at most one a lesson.
5. One move (.05, stress); no chants (A8, Grades 4-8).
6. No theme words (code, secret, mission, detective, expert) anywhere a boy reads; "case" and "clue" are the skill's own words in .04.
7. New kit kinds: write in all 7, organizer in 5 (.02 compare, .03 chain, .05 compare, .06 chain, .08 compare), edit in 3 (.02, .05 stress, .08).
8. **Honest repeats a reviewer may still feel:** write in every lesson (each a different job: what a telephoto lens does, what reusable means, a definition clue for tik, bark in sense 2, his own simile, lent a hand for Mordy, a one-sentence summary); organizer in 5 of 7 (five different shapes and jobs: a root chart, a root-out chain, a stress grid, a simile chain, a teaching card); parts in 3 (.02 roots, .03 prefix-root-suffix, .05 beats: the same kit, three different things built); edit in 3 (never first two lessons in a row; first only in .05).

**Pattern check against PATTERNS.md:** storymap (the current habit) in 2 of 7 lessons (.04, .07), never first in Try it; no barmodel, no frog hop, no order strip; the move look appears once; no 2-button screen that asks the hook's question again; no "Mistake Detective", no stock "Who's right?" (the one card is the heart of check 3); no plain table charts (charts are organizer shapes). Every lesson gives one screen to one big model he works with (the chain, the chart, the word file, the beat blocks, Ari's card).

## Which check question each part teaches
Every check question is quoted from `src/CoreDataG6.html` (`.06` from `src/CoreDataG8.html`); the right answer is listed first, as in the data. Every right answer appears, word for word, in the lesson's own text (so the "check answers never taught" count cannot go up). Each gets the `HOW()` box below in the unit file (line 1 helps alone; no line gives the answer).

**L05.02**
- "Avrumi asked the visiting rebbe to sign his name in Avrumi's sefer. What did Avrumi get?" (an autograph / a photograph / a telephone). **Fair.** Taught: learn 2 (auto means self; the autograph scene: "an autograph: his own name, written by himself"; autograph on the chart). HOW: "Someone wrote his own name for Avrumi.\nauto means self. graph means write.\nWhich word is built from those two roots? Tap it."
- "A photometer is a tool that measures something. Use its first part. What does it measure?" (light / sound / writing). **Fair.** Taught: learn 1 (photo means light), Try 2 (pictures made with light). HOW: "Find the first part of photometer.\nWhat does that Greek root mean?\nA photometer measures that. Tap it."
- "The word \"phonics\" has the part \"phon.\" So phonics is about..." (sound / light / self). **Fair.** Taught: learn 2 (phon means sound, microphone), Try 1 (phonograph). HOW: "phon is a Greek root.\nThink of microphone. What does it carry?\nTap what phon means."

**L05.03**
- "Tzvi Hirsch wants one word for \"not able to be read.\" Which word fits?" (unreadable / reader / rereading). **Fair.** Taught: learn 1 (not able to be broken → unbreakable, root out), Try 3 (unreadable as a three-part word). HOW: "Find the root first: read.\nWhich ending means able to be? Which front part means not?\nTap the word that has all three."
- "Dovid splits \"unthankful\" into un + thank + ful. What does the suffix -ful mean?" (full of / not / again). **Fair.** Taught: learn 2 (ful = full of). HOW: "ful is the ending.\nThink of careful: full of what?\nTap what ful means."
- "Bubby calls her old candlesticks \"irreplaceable.\" Which part should you start with to find the meaning?" (the root or base word / the prefix / the suffix). **Fair** (the strategy is taught; ir- itself is not needed). Taught: learn 1 ("Find the root or base word ... Add the suffix, then the prefix"), done. HOW: "Think of how you built unbreakable.\nWhich part did you find first?\nTap that part."

**L05.04**
- "\"The doctor said Zeidy's cold was mild, that is, not serious.\" Which kind of clue is this?" (a definition clue / an example clue / no clue at all). **Fair.** Taught: hook (that is), learn 1, Try 3 (he writes one). HOW: "Find the hard word: mild.\nRead the words right after it: that is.\nDo they give a meaning or a list? Tap the kind of clue."
- "\"The shul closet holds necessities, such as soap, towels and blankets.\" Which kind of clue helps with \"necessities\"?" (an example clue / a definition clue / no clue at all). **Fair.** Taught: learn 2 (such as), Try 2. HOW: "Find the hard word: necessities.\nWhat comes after it: a meaning, or a list of things?\nTap the kind of clue."
- "\"The baker used a spatula, a flat tool for lifting and spreading.\" What shows where the meaning starts?" (the comma / such as / because). **Fair.** Taught: learn 1 ("or a comma"), learn 3 (the kittel: only the comma), Try 3 (after the comma). HOW: "Find the hard word: spatula.\nLook at what comes right after it.\nTap what shows the meaning is starting."

**L05.05**
- "\"Ima did not ob·JECT when we asked to learn late.\" Here, ob·JECT is..." (a verb / a noun / an adjective). **Fair.** Taught: learn 3 ("An action, a verb: stress second"), Try 1 (re·CORD is an action). HOW: "Find the capitals in ob·JECT.\nIs the loud syllable first or second?\nIs it a thing or an action here? Tap what it is."
- "bank: 1. the land along a river 2. a place that keeps money. \"Tatty took a check to the bank.\" Which sense fits?" (sense 2 / sense 1 / neither one). **Fair.** Taught: learn 4 (try each sense), Try 2, Try 3 ("Tap every sentence that uses sense 2"). HOW: "Read sense 1 in the sentence. Does it fit?\nNow read sense 2 in the sentence.\nTap the sense that fits."
- "A dictionary shows LEM·on. Which syllable is stressed?" (the first syllable / the second syllable / neither one). **Fair.** Taught: learn 2 ("In DIC·tion·ar·y, it is on the first syllable"), learn 3. HOW: "Capitals show the loud syllable.\nFind the capitals in LEM·on.\nIs that syllable first or second? Tap it."

**L05.06**
- "\"Mr. Halpern's voice boomed like a drum.\" What is it?" (a simile / a metaphor / a plain fact). **Fair.** Taught: hook, learn 1, Try 1 (Abba's voice like a bell), Try 3. HOW: "Find the two things being compared.\nLook for like or as.\nTap what it is."
- "\"After the long hike, Dovid's legs were jelly.\" What is it?" (a metaphor / a simile / a plain fact). **Fair.** Taught: learn 3, Try 1, Try 2 (he builds one). HOW: "Find the two things: his legs and jelly.\nIs there like or as?\nDoes it say one thing is the other? Tap what it is."
- "\"Tzvi Hirsch would like a seat near the window.\" Is it a simile?" (No: there is no comparison / Yes: it has the word like / Yes: it compares him to a window). **Fair.** Taught: learn 2 (Who's right: the same words, "No: there is no comparison"), Try 1 (would like a drink, with its why). HOW: "What does like mean in this sentence?\nAre two different things compared?\nTap your answer."

**L05.07**
- "Before the spelling bee, Binyamin said, \"I studied all week. This will be a piece of cake!\" What does he mean?" (very easy / a dessert / very hard). **Fair.** Taught: learn 1 (Mordy's card: a piece of cake → very easy; very hard is the spare card), Try 1. HOW: "Can a spelling bee really be cake?\nHe studied all week. How does he feel about it?\nTap what he means."
- "Dovid told everyone he would win the raffle before it was even drawn. Which saying fits?" (Don't count your chickens before they hatch. / The early bird catches the worm. / Practice makes perfect.). **Fair.** Taught: learn 2 (scene and match: all three proverbs and their advice), Try 3. HOW: "Was Dovid sure too early?\nWhich saying gives advice about that?\nTap it."
- "Tzvi Hirsch forgot his homework again. \"Now I'm in hot water,\" he said. What does he mean?" (in trouble / in the bath / very warm). **Fair.** Taught: learn 1 (the scene: in hot water = in trouble, not in a bath). HOW: "Is he really in water?\nHe forgot his homework again. How will that go?\nTap what he means."

**L05.08**
- "The test says, \"Contrast summer and winter.\" What should Avrumi write about?" (how they are different / how they are alike / why it snows). **Fair.** Taught: hook, learn 1 ("Contrast: tell how they are different"). HOW: "Find the school word in the test question.\nDoes it ask for alike or different?\nTap what Avrumi should write about."
- "Mr. Halpern wants the boys to tell WHY ice melts in the sun. Which school word will his question use?" (explain / describe / summarize). **Fair.** Taught: learn 2, Try 1 (explain row), Try 2 (fix the why question). HOW: "What does Mr. Halpern want them to tell?\nWhich school word asks for a reason?\nTap it."
- "Dovid read a long book about the Chofetz Chaim. His rebbe wants just the main points in three sentences. Which word is in the question?" (summarize / describe / compare). **Fair.** Taught: learn 3, Try 1 (summarize row), Try 3 (he writes one). HOW: "The rebbe wants only the main points.\nWhich school word asks for that?\nTap it."

**Unfair check questions found: none.** (Two notes for the reviewer: L05.03's third question asks for a strategy, which learn 1 and the done line teach in the same words; L05.02's first question calls a rebbe's signature an autograph, which is right: auto, his own name.)

## Visual support (docs/VISUAL-SUPPORT.md)
Write `docs/visual-plans/READ.VOC.L05.md` with batch 1:
| # | Text | Visual the boy builds | Priority |
|---|---|---|---|
| V1 | .05: a dictionary entry (dots, capitals, numbered senses); all 3 check questions read one | The beat blocks he builds (dic·tion·ar·y), the stress grid he fills, each entry shown as a dictionary card before he picks the sense | MEDIUM |
| V2 | .06: what two compared things share | The simile chain he builds: two things → clue word → what they share | MEDIUM |
| V3 | .02, .03: roots and word parts | The parts snapping together; the root-out chain | LOW (the word parts are the picture) |
No text here makes him picture a place, a route or a timeline. Accuracy problems: none found (facts checked: a sofer writes on klaf with a quill; a Sefer Torah takes many months; leaves fall as days get cold; the Chanukah oil lasted eight days).

## Batches
- **Batch 1 (the boy's first four): .02, .03, .04, .05.** Commit this plan with it; create `src/U_G4_READ_VOC.html` with these four `L()` and their twelve `HOW()` boxes, and `docs/visual-plans/READ.VOC.L05.md`.
- **Batch 2: .06, .07, .08** (with their nine `HOW()` boxes), in the same unit file.
The gate checks the unit as a set, so batch 2 must keep the skeleton above (styles, hooks, first Try it, judging).

## Uncertain (for the plan reviewer)
1. **New words:** the brief caps new words at 2 a lesson; A3 allows 3 for Grade 4. Every lesson keeps to 2, except .08, whose five school words are the lesson's content (like the shade words of G2-READ.VOC .06). The reviewer should say if contrast and summarize need a picture each (planned: learn 1's two bins, learn 3's scene).
2. **syllable** (.05) is treated as known (Grade 2 READ.PHON.L03.01 "Syllable Splitter"); it is shown again with the beat blocks. If the Grade 2 phonics unit avoids the word, this becomes a third taught word (still within A3).
3. **A dictionary-entry picture to label** would be the best making screen for .05 (label: syllables, stress, part of speech, sense 1, sense 2), but the label kind has no such picture (plant, letter, insect, paper, decor). Planned without it; a KIT-WISHLIST line ("label pic 'entry': a dictionary entry") can be added by the builder in a separate small pull request if wanted.
4. **edit with dotted words** (.05 Try 1: at 'REC·ord'): the edit kind strips only end marks from a word, so the middle dot should match; the builder should play it once to be sure.
5. The `why` question after a `write` (.02, .04, .08) and after an `organizer` is supported by the player (OneBite.html asks it after any right answer); the builder should still see each once as a boy.
