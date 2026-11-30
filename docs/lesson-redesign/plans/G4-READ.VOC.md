# G4-READ.VOC: Grade 4 vocabulary (READ.VOC.L05.02-.08), Round 2 unit plan (master prompt 4.3)

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Rich activities, varieties ... No repetition, no routine. Not so much judging. Boys learning and producing: building, explaining, solving." And on 2026-11-30: "the lesson text and layout really need to be exceedingly simple for kids to understand and beautiful to look at."
**The one-line check for this unit:** a Grade 4 boy MEETS a hard word and WORKS IT OUT himself: he splits Greek roots and joins their meanings, builds a long word from the root out, labels a real picture from the meanings a writer gave him, reads a dictionary entry (beats, the loud beat, the meaning that fits), reads a simile or metaphor for what the two things share, explains an idiom or a proverb, and does exactly the job a school question word asks; every lesson feels different, with real pictures, few words, and no routine ending.

## Changes for master prompt 4.3
The first draft (master prompt 4.2) broke five of the new checks. What changed:
- **writemake (write is not making in READ units):** every lesson now has 2 real making screens that are NOT write: storymap + parts (.02), parts + storymap (.03), label + combine (.04), parts + organizer (.05), storymap + combine (.06), organizer + storymap (.07), organizer + storymap (.08). write stays only where writing his own words is the point, and in .06 it is gone.
- **orgmix (organizer in at most half the unit) and A4 (only when its shape is the idea):** the organizer is now in 3 of 7 lessons, each a real compare chart: thing vs action (.05), plain words vs real meaning (.07), sukkah / both / house (.08). The two "then, then" chains of the first draft (root → suffix → prefix in .03; two things → clue → share in .06) are gone: those are rules, not steps that happen.
- **writelast (write last in at most one lesson):** only .04 ends with write (he writes his own definition clue, the lesson's goal). The others end with a model he finishes: parts (.02), a word file (.03), findall (.05), tiles (.06), cloze (.07), a teach-it-back card (.08).
- **A10 pictures are required (realpic):** every opening is a real picture: 4 from `art/` (core-c45-b4-ch1-photo, w48-sofer-quill, microphone-on-stand-warm-light until its own picture comes, w48-shabbos-prep) and 4 ordered (list below). Every lesson has a teaching picture (a real photo with its part, or the kit's drawn model). Emoji kept only on 3 small learn scene cards with no fitting art.
- **A3b exceedingly simple (wordy, short):** every block (hook t + q, a learn card, a Try it q + t) is 30 words or fewer, every sentence 10 or fewer (counted below each lesson); one idea per screen.
- **A10 reading panel:** every Try it panel now carries a story moment, a dictionary entry, a note or a real picture, never one bare line.
- **A8:** one move only (.05, clap the beats: the move IS the skill). **A5:** one "What's wrong?" hook (.07); the "Story time" hook card (capped in PATTERNS.md) is gone (.08 now `predict`).
- **Cast (CLAUDE.md, shared art (f)):** Grade 4-5 lessons use the E45 cast, the Glen Avenue Crew (`docs/core-growth/C45-map.md` section 5), so the existing pictures fit: Yehuda and Zeidy Benaim, Dovid Lerner, Avrumi Katz and his Abba the sofer, Binyamin Yusupov, Tzvi Hirsch Gold, Nosson Abergel.

## Read this first
- **Rows:** 7 lessons: L05.02, .03, .04, .05, .06, .07, .08. (L05.01 "Same and Opposite" is an older pack lesson, not One Bite, not in this unit.)
- **The boy's order = the id order.** `src/CoreDataG.js`: .02 before .01, .03 after .02, .04 after .03, .05 after .04, .07 after .05, .08 after .01; .06 (CoreDataG8) goes right after .05. The ladder: .02 .03 .04 .05 .06 .07 (.01 old) .08. The gate checks the seven in id order, the same chain.
- **File (ONE FILE PER UNIT):** `src/U_G4_READ_VOC.html` (from `docs/lesson-redesign/UNIT-FILE-TEMPLATE.html`): `L(id, lesson)` for the lessons, `HOW(id, {...})` for the 21 check-question help boxes, and one `TL_PIC_ADD({...})` call that registers the library pictures the lessons use as `photo:` / `m:{type:'photo'}` (id, file, w, h, alt). It replaces the old `BITE[...]` lessons in `src/CoreDataG6.html` and `src/CoreDataG8.html` at load; those files, OneBiteData*, packs/ and TL_PACKS are never touched. None of the seven is on `tests/quality-baseline.json` or `tests/quality-v43-before.json`.
- **Band E45:** "tap the reason" (`why`) on 2+ Try it activities in every lesson; no song or move needed.
- **Check questions:** fixed `check` lists (no `GEN`): every boy gets the same 3 tap questions. **All 21 are fair** (quoted and judged at the end). No help box exists for any of them today: the unit file adds all 21. **No shared-check pull request needed.**
- **Standards (CCSS Grade 4):** .02 .03 L.4.4b (Greek and Latin roots and affixes), .04 L.4.4a (definition and example clues), .05 L.4.4c (dictionary: syllables, stress, the meaning that fits), .06 L.4.5a (similes, metaphors), .07 L.4.5b (idioms, adages, proverbs), .08 L.4.6 (academic words). Greek roots are named because L.4.4b asks for them (A3).
- **Kit kinds (all DONE):** parts, storymap, label (photo mode), combine, organizer (compare), edit, evidence, cloze, findall, sort, tiles, write; learn models photo, scene, move. Nothing WAITING-KIT. Newest kinds: label (.04, on a real picture) and edit (.05, .08) fit; lines (handwriting), scene3d, balance, sequence, polygon, clock, coins do not fit word meaning, so they are not used.

## Unit skeleton (fixed before the details)

| | **.02** Tele, Photo, Graph | **.03** Word Part Builder | **.04** Definition Clues | **.05** Dictionary Pro | **.06** As Brave as a Lion | **.07** Idioms and Sayings | **.08** School Words |
|---|---|---|---|---|---|---|---|
| **Style** | `discover` | `build` | `case` | `mission` | `story` | `workshop` | `teachback` |
| **Setting (A7)** | Chanukah night: Yehuda and Zeidy Benaim open Zeidy's old box | Dovid Lerner in his Abba's basement workshop | Avrumi Katz watches his Abba, the sofer | Binyamin Yusupov reads the program at his little brother's Chumash party | Erev Shabbos at Avrumi's house | Purim: Tzvi Hirsch Gold and little Mordy bring mishloach manos | Motzaei Shabbos: Nosson Abergel helps his little brother Shimi with homework |
| **Hook kind / buttons** | `notice` / none | `puzzle` / 3 | `mystery` / none | `compare` / 2 | `riddle` / none | `whatswrong` / 2 | `predict` / none |
| **Opening picture** | core-c45-b4-ch1-photo (library) | ORDER g4voc-dovid-basement | w48-sofer-quill (library) | microphone-on-stand-warm-light (library) → ORDER g4voc-chumash-party | w48-shabbos-prep (library) | ORDER g4voc-purim-delivery | ORDER g4voc-homework-table |
| **Learn** | storymap (telephone) · findall + scene (graph) | parts (unbreakable) · scene (part meanings) | label on the sofer picture · findall (such as) · scene (the comma) | parts (beats) · move · organizer (thing / action) · cloze + photo (pitcher) | storymap + photo (challah) · Who's right · photo (beehive) | organizer (plain / real) · storymap (the proverb that fits) | organizer (sukkah / both / house) · evidence + photo (sukkah) · scene |
| **Try it (order)** | cloze · write · parts | findall · write · storymap | combine · evidence · write | edit · write · findall | sort · combine · tiles | findall · write · cloze | edit · write · storymap |
| **Real making, not write (≥2)** | storymap, parts | parts, storymap | label, combine | parts, organizer | storymap, combine | organizer, storymap | organizer, storymap |
| **Last Try it** | parts | storymap | write (the one) | findall | tiles | cloze | storymap (teach-it-back) |
| **Judging** | none | none | none | edit (mis) | Who's right | none | edit (mis) |
| **why (Try)** | cloze, parts | findall, storymap | combine, write | edit, findall | sort, combine | findall, cloze | edit, write |
| **Move** | - | - | - | clap the beats | - | - | - |
| **New words** | *Greek root* | *base word* | *definition clue*, *example clue* | *stress*, *sense* | *simile*, *metaphor* | *idiom*, *proverb* | the 5 school words (content) |
| **Retrieval** | Gr 3 L04.04-.06: a part has a meaning | Gr 3 part meanings; the "uncle" fake prefix | Gr 3 Clue Hunter: look around the word | .04: no clue? open the dictionary; Gr 3 numbered meanings | Gr 3 Literal or Not: can it really happen? | .06 and Gr 3 Literal or Not | L05.01: alike and different |

**Variety rules (the gate and A5), checked on the skeleton:**
- style: 7 different (stylerepeat, stylemix). Hook kinds: 7 different, 7 pictures (hookrepeat, hookmix). Guess buttons only .03, .05, .07 (guessrepeat). "What's wrong?" once (.07, wrongmix).
- First Try it: cloze, findall, combine, edit, sort, findall, edit: never the same twice in a row (firstrepeat). No two Try it orders alike (orderrepeat).
- Organizer: .05, .07, .08 = 3 of 7 (orgmix: at most half). write last: .04 only (writelast). Move: .05 only (songrepeat). No chant, no hop, no order strip; tiles once (.06).
- Who's right: .06 only (whorepeat). mis:true: .05, .08 (2 of 7, mismix). One judging screen at most per lesson (judge).
- realmake and writemake: 2+ real making screens that are not write, in every lesson. No kind twice anywhere in a lesson. Sort or match at most once a lesson (.06 sort only).
- storymap is in 5 lessons (its jobs: telephone's roots, reusable's parts, a simile's parts, the proverb that fits, a teaching card); never the first Try it (PATTERNS.md); 4% of all screens across Round 2, not capped.

## Pictures (A10): from the library first, the rest ordered
Library pictures the unit file registers with `TL_PIC_ADD` (id, file, w × h):

| Lesson, screen | Picture (art/pics) | Size | Why it fits |
|---|---|---|---|
| .02 hook | core-c45-b4-ch1-photo.webp | 1100 × 825 | Zeidy Benaim holds an old photograph on Chanukah night (cast: Yehuda, Zeidy Benaim) |
| .04 hook and learn 1 (label) | w48-sofer-quill.webp | 800 × 600 | Avrumi watches his Abba, a sofer: quill, inkwell, blank klaf on a slanted desk |
| .04 learn 3 (klaf, optional second view) | mezuzah-klaf-shema.webp | 900 × 950 | a real klaf written by a sofer |
| .05 hook (until its order comes) | microphone-on-stand-warm-light.webp | 1100 × 733 | the microphone he reads into |
| .05 learn 4 (pitcher, sense 1) | m2-orange-juice-pitcher.webp | 820 × 538 | a pitcher for pouring |
| .05 Try 2 (bark, sense 2) | rough-tree-bark-closeup.webp | 819 × 614 | the bark of a tree |
| .06 hook | w48-shabbos-prep.webp | 800 × 600 | Erev Shabbos at Avrumi's house (cast) |
| .06 learn 1 (soft as a pillow) | challah-on-shabbos-tray.webp | 930 × 720 | the fresh challah |
| .06 learn 3 (the kitchen was a beehive) | w48-beehive.webp | 800 × 600 | a beehive frame full of busy bees |
| .02 learn 2 / Try 2 (optional) | brass-telescope-on-stand.webp | 1100 × 977 | Zeidy's old telescope (tele: far) |
| .08 learn 2 (the sukkah walls) | core-c45-p-sukkah.webp | 1100 × 620 | father and son build a sukkah at night (cast: Yehuda; used as "a sukkah going up") |

Teaching pictures drawn by the kit: the parts blocks (.02, .03, .05), the word files (storymap), the compare charts (organizer), the labeled sofer picture (.04).

**Orders (lines for `docs/art-orders/QUEUE.md`, added by the builder in the batch pull request that uses them; not added now: QUEUE.md is a shared file).** Number them with the next free numbers. Size 640x400 (landscape) unless said. Every prompt ends: "Warm, bright, realistic illustration in the style of the Glen Avenue Crew pictures. No text, letters or numbers anywhere in the picture. Boys and men only; modest frum family life; kosher food."

| # | File name (art/pics/...) | Screen and size | Exact prompt | Lessons waiting | Ordered by (row) | Status |
|---|---|---|---|---|---|---|
| next | g4voc-dovid-basement.png | READ.VOC.L05.03 hook, 640x400 | Dovid Lerner (Glen Avenue Crew, age 10, see core-c45-cast-dovid) in his father's basement workshop, holding a sturdy plastic flashlight and smiling; his father, an engineer with a short beard and a kippah, sorts gadgets at a workbench behind him; shelves with a water bottle, cloth shopping bags, a plastic cup, small boxes; tools on a pegboard. (+ the ending above) | READ.VOC.L05.03 | G4-READ.VOC | |
| next | g4voc-chumash-party.png | READ.VOC.L05.05 hook, 640x400 | Binyamin Yusupov (Glen Avenue Crew, age 10, see core-c45-cast-binyamin) stands at a small wooden podium with a microphone, reading from a sheet of paper at his little brother's Chumash party in a school hall; in front, a row of five-year-old boys in kippot each hold a new Chumash with a blue cover; a few fathers sit behind them; one father holds up a phone to record. (+ the ending above) | READ.VOC.L05.05 | G4-READ.VOC | |
| next | g4voc-purim-delivery.png | READ.VOC.L05.07 hook, 640x400 | Purim morning on a Baltimore street of brick row houses: Tzvi Hirsch Gold (Glen Avenue Crew, age 10, see core-c45-cast-tzvi) in a simple king costume with a paper crown carries a basket of mishloach manos; beside him little Mordy (about 6, kippah, a small chef costume) looks up at the sky, puzzled, as if looking for rain clouds; the sky is clear and sunny. (+ the ending above) | READ.VOC.L05.07 | G4-READ.VOC | |
| next | g4voc-hamantaschen-tray.png | READ.VOC.L05.07 Try 3, 480x360 | A baker's metal tray of fresh, golden three-cornered hamantaschen, some with dark poppy filling and some with red jam, on the counter of a small kosher bakery early in the morning; soft light from a window. (+ the ending above) | READ.VOC.L05.07 | G4-READ.VOC | |
| next | g4voc-homework-table.png | READ.VOC.L05.08 hook, 640x400 | Motzaei Shabbos at a kitchen table: Nosson Abergel (Glen Avenue Crew, age 10: quiet, polite, dark hair, kippah) sits beside his little brother Shimi (about 7) and points kindly at Shimi's homework sheet (lines of gray scribble, nothing readable); a braided havdalah candle and a spice box on the counter behind them; a drawing of a sukkah and a house on Shimi's sheet. (+ the ending above) | READ.VOC.L05.08 | G4-READ.VOC | |
| next | g4voc-phonograph.png | READ.VOC.L05.02 Try 1, 480x360 | An old wind-up phonograph with a big brass horn and a black record, on a wooden table in an attic, beside an old cardboard box; warm lamplight. (+ the ending above) | READ.VOC.L05.02 | G4-READ.VOC | |
| next | g4voc-telephoto-camera.png | READ.VOC.L05.02 Try 2, 480x360 | An old camera with a long telephoto lens, resting on a wooden table next to a few old printed photographs of a city street; warm light. (+ the ending above) | READ.VOC.L05.02 | G4-READ.VOC | |

Until each order arrives: .03, .07 and .08 go live with their QUEUE line (the check accepts it) and the kit's default hook picture (core-math-ops0408-today was not borrowed for .03: it shows another cast); .05 shows the library microphone; .02 Try 1 and 2 and .07 Try 3 show their story text only.

## Per lesson: skill, method, and every text in full
Rules every text follows: a block he reads (hook t + q; a learn card's t; a Try it's q + t) is 30 words or fewer; every sentence 10 words or fewer; every `say` (the orange NOW strip) 12 words or fewer, starting with an action word, never a question; 1-2 *key words* a card; `how` is a step list whose line 1 helps alone and no line gives the answer; no theme words (code, secret, mission, detective, expert); never "bite"; no Divine Name. A check-answer phrase that is starred is starred whole (`*a simile*`, never `a *simile*`), so the "never taught" count finds it. Picture models are written `photo:<id>` = `m:{type:'photo', id, file, w, h, alt}` with the library's file and size.

---

### READ.VOC.L05.02 Tele, Photo, Graph · `discover` · Chanukah night, Zeidy's old box
- **Skill (L.4.4b):** five Greek roots: tele far, phon sound, photo light, graph write or draw, auto self. Split the word, join the meanings, check it.
- **What an expert does:** finds a root he knows inside a long word, says its meaning, joins it with the other root's meaning, and checks it fits ("a telephoto lens takes pictures of things far away").
- **Method:** discover: the hook's three tele words; he notices the shared part. I do (learn 1: read telephone root by root), we do (learn 2: find the real graph words among look-alikes), you do (Try: phonograph, telephoto, then he names Zeidy's old machine by building it from two roots). Retrieval: Grade 3 "a word part has a meaning".
- **Making:** storymap (learn 1), parts (Try 3). **Judging:** none. **New word:** *Greek root*.
- **Pictures:** hook photo:core-c45-b4-ch1-photo; Try 1 and 2 ordered (phonograph, telephoto camera); drawn: the word file, the root blocks.

**Every text**
- today: "Use Greek roots to read tele, photo and graph words"
- why: "Five small Greek roots open up dozens of long words."
- hook: kind `notice`, m photo:core-c45-b4-ch1-photo. t "Chanukah night. Zeidy's old box holds a telephone, a telescope and a television." q "Look at the three words. What part do they share?" (22 words). No buttons. pay "They all start with *tele*. tele means *far*: talk or see from far away."
- learn 1 (I do): t "Many English words use *Greek roots*. tele means far. phon means sound." (12) act `storymap` {q:'Yehuda holds up the old telephone.', slots:['tele means','phon means','telephone means'], cards:['far','sound','sound from far away'], extra:['light','self']}. say "Put each card in its box to read telephone." how ["Start with tele. What does it mean?", "Then phon. Join the two meanings."]
- learn 2 (we do): t "*photo* means light. *graph* means write or draw. *auto* means self." (11) m scene {e:'✍️', t:'*An autograph* is a name a person writes himself.'} act `findall` {q:"Words from Zeidy's box. Some only look like graph words.", grid:['autograph','grape','paragraph','photograph','giraffe','telephone'], find:['autograph','paragraph','photograph'], findSay:'word with the root graph'}. say "Tap every word with the root graph." how ["Look for all five letters: g, r, a, p, h.", "Is the whole root there?"]
- Try 1: `cloze` {q:'Zeidy winds up his old phonograph. Music fills the room.', m:photo:g4voc-phonograph (when it comes), t:'A phonograph is a machine for ___.', o:['sound','pictures','writing names'], a:'sound', why:{q:'How do you know?', o:['phon means sound','photo means sound','graph means sound'], a:'phon means sound'}}. say "Pick what a phonograph is for." how ["Find a root you know inside phonograph.", "What does that root mean?"] (q + t: 17 words)
  - Key: pictures is the photo trap (no photo in phonograph); writing names is the autograph trap (no auto). Only sound.
- Try 2: `write` {q:"Zeidy's camera has a telephoto lens. Write what it does.", m:photo:g4voc-telephoto-camera, keys:[{w:['far','away','distance'], tip:'tele is at the front. What does tele mean?'}, {w:['picture','pictures','photo','photos','photograph','photographs'], tip:'photo is in the middle. What does a camera make?'}], min:4, max:14, model:'It takes pictures of things far away.'}. say "Write what a telephoto lens does. Use both roots." how ["Split telephoto: tele and photo.", "Put the two meanings in one sentence."]
- Try 3: `parts` {q:"Zeidy's Zeidy had a machine. It sent written words far away.", parts:['tele','graph'], roles:['root','root'], extra:['photo','auto','phon'], mean:'it sent writing far away', why:{q:'Why tele and graph?', o:['far plus write: writing sent far','light plus self: a picture of you'], a:'far plus write: writing sent far'}}. say "Build the machine's name from two roots." how ["Which root means far?", "Which root means write?"] (q: 12 words)
  - Key: only tele + graph gives "writing sent far"; photo, auto, phon each change the meaning.
- done: "Split it, join the meanings: *tele* far, *photo* light, *phon* sound."

---

### READ.VOC.L05.03 Word Part Builder · `build` · Dovid's basement workshop
- **Skill (L.4.4b):** a long word = prefix + root (base word) + suffix; read the meaning from the root out: the root, then the suffix's meaning, then the prefix's.
- **What an expert does:** covers the front and the end, finds the root he can read alone, adds what the ending means ("can be broken"), then the front ("not"), and checks it.
- **Method:** build. I do (learn 1: build unbreakable, root first, help showing), retrieval (learn 2: the part meanings from Grade 3, with er and able), you do (Try: find the real three-part words, write what rechargeable means, fill the word file for reusable). 
- **Making:** parts (learn 1), storymap (Try 3). **Judging:** none. **New word:** *base word*.
- **Pictures:** hook ORDER g4voc-dovid-basement; drawn: the part blocks, the word file.

**Every text**
- today: "Build big words from a prefix, root and suffix"
- why: "Split a long word into parts, and its meaning opens up."
- hook: kind `puzzle`, m photo:g4voc-dovid-basement (ordered). t "Dovid's Abba fixes gadgets in the basement. A box says: Unbreakable!" q "How many word parts are in unbreakable?" o ['2','3','4'] (17 words). pay "*3*: un + break + able. *break* is the root, the main word."
- learn 1 (I do): t "Find *the root or base word* first. Add the suffix, then the prefix." (13) act `parts` {q:"Abba's flashlight will not break if it falls.", parts:['un','break','able'], roles:['prefix','root','suffix'], extra:['re','ful'], mean:'not able to be broken'}. say "Build unbreakable. Start with the root." how ["Put break in the middle first.", "Which ending means can be? Which front part means not?"]
- learn 2 (retrieval, picture): t "Each part adds a *meaning*. You know most of them." m scene {e:'🔑', t:'un = not · re = again · ful = full of · less = without · able = can be · er = one who'}
- Try 1: `findall` {q:"Labels on Abba's shelves. Some words have three parts.", grid:['unhelpful','redo','uncle','unreadable','helpful','table','retelling'], find:['unhelpful','unreadable','retelling'], findSay:'word with a prefix, a root and a suffix', why:{q:'Why is uncle not one?', o:['Cover un: cle is not a word','Uncle has too many letters'], a:'Cover un: cle is not a word'}}. say "Tap every word with a prefix, root and suffix." how ["Cover the front. Cover the end.", "Is a real root left in the middle?"]
  - Key: redo, helpful have two parts; uncle, table only look like it. Three parts: un-help-ful, un-read-able, re-tell-ing.
- Try 2: `write` {q:"Abba's flashlight is rechargeable. What does rechargeable mean?", keys:[{w:['charge','charged','charging'], tip:'Cover re and able. What root is left?'}, {w:['again'], tip:'What does re add?'}, {w:['can','able'], tip:'What does able add?'}], what:'meaning', sentence:false, min:3, max:10, model:'can be charged again'}. say "Write what rechargeable means. Start with the root." how ["Cover re and able. What root is left?", "Add able's meaning, then re's meaning."]
- Try 3: `storymap` {q:'Dovid packs his lunch in a reusable bag.', slots:['Prefix','Root','Suffix','Whole meaning'], cards:['re','use','able','can be used again'], extra:['un','not able to be used'], why:{q:'Why does re go in the first box?', o:['re is a prefix, so it comes first','re is the root of the word'], a:'re is a prefix, so it comes first'}}. say "Put each part and the meaning in its box." how ["Cover re and able. Which root is left?", "Read the meaning from the root out."]
- done: "Start with *the root or base word*. Add the suffix, then the prefix."

---

### READ.VOC.L05.04 Definition Clues · `case` · Avrumi watches his Abba, the sofer
- **Skill (L.4.4a):** the writer often gives the meaning: a definition clue (which means, that is, or, a comma, then the meaning) or an example clue (such as, for example, including, then examples).
- **What an expert does:** stops at the hard word, looks right after it for clue words or a comma, reads the meaning or the examples, and pictures the thing.
- **Method:** case: one visit, every screen opens one more word from the sofer's desk. I do / we do (learn 1: label the real picture from the meanings in the sentences), learn 2 (examples after such as), learn 3 (a comma alone); you do (join two sentences with the right clue words, find the example clue in Avrumi's notes, write his own definition clue). Retrieval: Grade 3 Clue Hunter.
- **Making:** label (learn 1, on the real picture: visual support, he builds the picture from the text), combine (Try 1). write last (the one lesson in the unit). **Judging:** none. **New words:** *definition clue*, *example clue*.
- **Pictures:** hook and learn 1 photo:w48-sofer-quill (registered with TL_PIC_ADD so the label kind can use it); learn 3 photo:mezuzah-klaf-shema may sit beside the kittel line if there is room (optional).

**Every text**
- today: "Find a word's meaning right in the sentence"
- why: "Writers often hand you the meaning. Spot it and keep reading."
- hook: kind `mystery`, m photo:w48-sofer-quill. t "Avrumi watches Abba, the sofer. Abba writes on klaf, that is, kosher animal skin." q "What does klaf mean? Where did you find it?" (23 words). No buttons. pay "In the *same sentence*! After *that is* comes the meaning."
- learn 1 (I do, we do): t "*A definition clue* gives the meaning in the sentence. Look for which means, that is, or a comma." (18) act `label` {q:'Abba holds a quill, a feather pen. Ink sits in an inkwell, a small jar. He writes on klaf.', photo:'w48-sofer-quill', spots:[{name:'quill', x:49, y:40, tell:'A quill is a feather pen.'}, {name:'inkwell', x:34, y:57, tell:'An inkwell is a small jar of ink.'}, {name:'klaf', x:52, y:72, tell:'Klaf is kosher animal skin.'}], extra:['mezuzah']}. say "Label Abba's desk. Use the clues in the sentences." how ["Read each hard word and the words right after it.", "Find that thing in the picture."] (x, y are first guesses in % of the 800 × 600 picture: the quill's feather, the blue inkwell, the blank sheet; the builder sets them by looking.)
- learn 2 (we do): t "*An example clue* lists examples. Look right after *such as*." act `findall` {q:'Abba buys supplies, such as quills, ink and klaf.', grid:['Abba','supplies','quills','ink','klaf','a store'], find:['quills','ink','klaf'], findSay:'example of supplies'}. say "Tap every example of Abba's supplies." how ["Find such as in the sentence.", "What comes right after it?"]
- learn 3 (a comma alone): t "Sometimes only *the comma* points to the meaning. Zeidy wore his kittel, a long white robe." (16) m scene {e:'🤍', t:'kittel, a long white robe'}
- Try 1: `combine` {q:'Help Avrumi write one sentence for the class news.', a:"Avrumi's Abba is a sofer.", b:'He writes sifrei Torah and mezuzos.', o:['which means','such as'], j:'which means', r:"Avrumi's Abba is a sofer, which means he writes sifrei Torah and mezuzos.", why:{q:'Why which means?', o:['The meaning of sofer comes next','A list of examples comes next'], a:'The meaning of sofer comes next'}}. say "Join the two sentences with the right clue words." how ["Does the second sentence tell what a sofer does?", "Which clue words bring a meaning?"]
  - Key: with such as the kit shows "... is a sofer, such as he writes ...", which makes no sense. Only two choices, so no third word (because, so) can be defended.
- Try 2: `evidence` {q:"Avrumi's notes about Abba's work. Which one has an example clue?", p:['Abba is patient, which means calm and slow.','He uses tools, such as a quill, a ruler and ink.','Each letter must be perfect.','Writing a Sefer Torah takes many months.'], a:1, look:'a list of examples'}. say "Tap the sentence with an example clue." how ["Look for such as, for example or including.", "Which sentence lists examples?"]
  - Key: sentence 0 is a definition clue (the trap); 2 and 3 have no clue.
- Try 3: `write` {q:"Finish Avrumi's sentence. Give the meaning of tik.", p:'A tik is a small bag that holds tefillin.', start:'Zeidy keeps his tefillin in a tik,', keys:[{w:['bag','bags','case','pouch'], tip:'Read what a tik is. Write that after the comma.'}], min:2, max:10, model:'Zeidy keeps his tefillin in a tik, which means a small bag.', why:{q:'What kind of clue did you write?', o:['a definition clue','an example clue'], a:'a definition clue'}}. say "Finish the sentence. Give the meaning of tik." how ["Read what a tik is.", "After the comma, write which means or that is."]
- done: "*Which means*, *that is*, a comma: a meaning. *Such as*: examples."

---

### READ.VOC.L05.05 Dictionary Pro · `mission` · Binyamin reads at the Chumash party
- **Skill (L.4.4c):** a dictionary entry shows syllables (dots), the stressed syllable (capitals) and numbered senses; some words move their stress when they change jobs (REC·ord a thing, re·CORD an action); try every sense in the sentence.
- **What an expert does:** claps the beats, says the capital beat loudest, asks "a thing or an action here?", reads sense 1 and sense 2 in his sentence and keeps the one that fits.
- **Method:** mission (a real job: Binyamin must read the program aloud without a slip; the word mission is never shown). I do (learn 1: build dic·tion·ar·y beat by beat), the move (learn 2), we do (learn 3: thing or action chart; learn 4: the pitcher's sense), you do (fix the wrong stress on his program, write bark in sense 2, find every bat sentence in sense 2). Retrieval: .04 (no clue in the sentence? open the dictionary) and Grade 3 Dictionary Detective.
- **Making:** parts (learn 1), organizer compare (learn 3: two ways to say one word side by side; the shape IS the idea). **Judging:** the edit (mis:true). **Move:** learn 2 (A8: stress is a sound; clapping and stomping it IS the skill). **New words:** *stress*, *sense* (*syllable* is known from Grade 2 READ.PHON.L03.01 "Syllable Splitter" and is shown again with its blocks).
- **Pictures:** hook photo:microphone-on-stand-warm-light until ORDER g4voc-chumash-party arrives; learn 4 photo:m2-orange-juice-pitcher; Try 2 photo:rough-tree-bark-closeup; drawn: the beat blocks, the chart.

**Every text**
- today: "Use a dictionary: syllables, stress and the right meaning"
- why: "A dictionary shows how to say a word and which meaning fits."
- hook: kind `compare`, m photo:microphone-on-stand-warm-light (later g4voc-chumash-party). t "Binyamin reads the program at his little brother's Chumash party." q "Two ways to say it. Which one is a thing?" o ['REC·ord','re·CORD'] (19 words). pay "*REC·ord* is a thing, a list. *re·CORD* is an action: Abba will re·CORD the songs."
- learn 1 (I do): t "Dots split a word into *syllables*. Each syllable is one beat." act `parts` {q:'Binyamin opens his dictionary.', parts:['dic','tion','ar','y'], roles:['part','part','part','part'], mean:'4 syllables: dic·tion·ar·y'}. say "Build dictionary, one syllable at a time." how ["Say it slowly. Clap each beat.", "Put the beats in the order you say them."]
- learn 2 (move): t "The *stress* is the syllable you say loudest. In DIC·tion·ar·y, it is on *the first syllable*." (18) m move "Clap each syllable: dic, tion, ar, y. Stomp on the loud one: DIC!"
- learn 3 (we do): t "A thing: stress first. An action, *a verb*: stress second." act `organizer` {shape:'compare', cols:['Thing: stress first','Action: stress second'], rows:['record','present'], cards:['REC·ord','re·CORD','PRES·ent','pre·SENT']}. say "Put each way to say it in its box." how ["Find the capitals. That is the loud syllable.", "Is the loud syllable first or second?"]
- learn 4 (we do): t "No clue in the sentence? A dictionary lists each *sense*. Try each one." m photo:m2-orange-juice-pitcher act `cloze` {q:'pitcher: 1. a jug for pouring 2. the player who throws the ball. Ima filled the pitcher with juice.', t:'Here, pitcher means sense ___.', o:['1','2'], a:'1'}. say "Pick the sense that fits Ima's pitcher." how ["Read sense 1 in the sentence. Does it fit?", "Now try sense 2."] (q + t: 26 words)
- Try 1: `edit`, mis:true {q:'Binyamin marked his program to read it right. One mark is wrong.', t:'Abba will REC·ord the singing. Then the boys pre·SENT a play.', fix:[{at:'REC·ord', to:'re·CORD', o:['re·cord'], why:'Here record is an action. The stress is second.'}], why:{q:'Why re·CORD here?', o:['Abba will do it: it is an action','It is a thing you hold'], a:'Abba will do it: it is an action'}}. say "Tap the word with the wrong stress. Fix it." how ["Is each word a thing or an action here?", "Where should the loud syllable be?"] (q + t: 23 words)
  - Key: pre·SENT is right (the boys do it), so tapping it is a miss; re·cord shows no loud syllable.
- Try 2: `write` {q:'bark: 1. the sound a dog makes 2. the outside of a tree', m:photo:rough-tree-bark-closeup, keys:[{w:['bark'], tip:'Use the word bark in your sentence.'}, {w:['tree','trees','trunk','branch','branches','log','wood','oak'], tip:'Sense 2 is part of a tree. Name the tree.'}], traps:[{w:['dog','dogs','woof','puppy','barked'], tip:'A dog is sense 1. Write about a tree.'}], min:4, max:14, model:'Binyamin touched the rough bark of the old tree.'}. say "Write a sentence that uses bark in sense 2." how ["Read sense 2 again.", "Write about something you can see or touch."]
- Try 3: `findall` {q:'bat: 1. a club for hitting a ball 2. a small animal that flies at night', grid:['A bat flew out of the attic.','Moshe swung the bat hard.','The bat slept upside down.','Pass me the bat and the ball.'], find:['A bat flew out of the attic.','The bat slept upside down.'], findSay:'sentence that uses sense 2', why:{q:'How did you choose?', o:['I tried sense 2 in each sentence','I picked the longest sentences'], a:'I tried sense 2 in each sentence'}}. say "Tap every sentence that uses sense 2." how ["Read sense 2. Try it in each sentence.", "Does it make sense there?"]
- done: "Clap the *syllables*, say the *stress* loud, try every *sense*."

---

### READ.VOC.L05.06 As Brave as a Lion · `story` · Erev Shabbos at Avrumi's house
- **Skill (L.4.5a):** a simile compares two different things with like or as; a metaphor says one thing IS another; ask what the two share. "Like" that means want compares nothing.
- **What an expert does:** finds the real thing and what it is compared to, looks for like or as, names it, then asks "how are they alike?" and says it plainly.
- **Method:** story: one Erev Shabbos afternoon runs through every screen. I do (learn 1: take one simile apart in its word file), the heart mistake (learn 2: "would like more kugel"), learn 3 the metaphor; you do (sort the house's sentences, join two sentences into a simile, turn a simile into a metaphor). Retrieval: Grade 3 Literal or Not, "can it really happen?" (hook).
- **Making:** storymap (learn 1), combine (Try 2). **Judging:** Who's right (the heart of check question 3). **New words:** *simile*, *metaphor*.
- **Pictures:** hook photo:w48-shabbos-prep; learn 1 photo:challah-on-shabbos-tray; learn 3 photo:w48-beehive; drawn: the simile file, the metaphor tiles.

**Every text**
- today: "Spot similes and metaphors, and say what they mean"
- why: "Similes and metaphors paint a picture in just a few words."
- hook: kind `riddle`, m photo:w48-shabbos-prep. t "Erev Shabbos. Ima says Avrumi ran like the wind for the challah." q "Did he really turn into wind? What does Ima mean?" (22 words). No buttons. pay "He ran *very fast*! Ima used *a simile*: like the wind."
- learn 1 (I do): t "*A simile* compares two things with like or as." m photo:challah-on-shabbos-tray act `storymap` {q:'The fresh challah was as soft as a pillow.', slots:['The real thing','Compared to','Clue word','They share'], cards:['the challah','a pillow','as','very soft'], extra:['like']}. say "Put each card in its box to read the simile." how ["What is the real thing? What is it compared to?", "Find the clue word. Then ask: how are they alike?"]
- learn 2 (Who's right): who {q:'"Moshe would like more kugel." Is it a simile?', o:[['Shmuel','Yes: it has like'],['Avrumi','No: there is no comparison']], a:1, why:'Here *like* means want. Nothing is compared.'}
- learn 3 (picture): t "*A metaphor* says one thing *is* another. The kitchen was a beehive: very busy!" (14) m photo:w48-beehive
- Try 1: `sort` {q:'Lines Avrumi heard on Erev Shabbos. Read each one.', bins:['Simile','Metaphor','No comparison'], cards:[["Abba's voice was like a bell.",0],['The hot kitchen was an oven.',1],['The soup was as hot as fire.',0],['Shmuel would like a drink.',2],['The challah was golden brown.',2],['The candles were little stars.',1]], why:{q:'Why is "would like a drink" no comparison?', o:['Here like means want','A drink is too small'], a:'Here like means want'}}. say "Sort each sentence: simile, metaphor or no comparison." how ["Look for like or as that compares two things.", "No like or as? Does it say one thing is another?"]
- Try 2: `combine` {q:'Avrumi tells Zeidy how busy the kitchen was.', a:'The kitchen was very busy.', b:'A beehive is very busy.', o:['like','but'], j:'like', r:'The kitchen was busy, like a beehive.', why:{q:'What makes it a simile?', o:['like compares the kitchen to a beehive','but shows they are different'], a:'like compares the kitchen to a beehive'}}. say "Join the two sentences into a simile." how ["Both are very busy. How are they alike?", "Which word compares two things?"]
  - Key: with but the kit shows "The kitchen was very busy, but a beehive is very busy.": no contrast, no comparison.
- Try 3: `tiles` {q:"Zeidy's laugh was like thunder. Make it a metaphor.", w:["Zeidy's",'laugh','was','thunder.'], extra:['like','as'], why:{q:'Why is it a metaphor now?', o:['It says the laugh was thunder, with no like','It still compares with like'], a:'It says the laugh was thunder, with no like'}}. say "Build it as a metaphor. Leave out like and as." how ["Keep the two things: the laugh and thunder.", "A metaphor says one thing is the other."]
- done: "*Like* or *as*: a simile. *Is* or *was*: a metaphor. Ask what they share."

---

### READ.VOC.L05.07 Idioms and Sayings · `workshop` · Purim with Tzvi Hirsch and Mordy
- **Skill (L.4.5b):** an idiom means something different from its plain words (a piece of cake, in hot water, lend a hand); a proverb (adage) is an old saying that gives advice; use the rest of the sentence, and pick the saying that fits what happened.
- **What an expert does:** notices words that cannot really happen, reads around them, and says the real meaning; for a proverb asks "what advice, and when does it fit?"
- **Method:** workshop: Tzvi Hirsch makes a "What it really means" card for little Mordy, who takes every word as it sounds. I do (learn 1: the plain words and the real meaning side by side), we do (learn 2: the proverb that fits Mordy), you do (find the idioms in his note to Bubby, write what lent a hand means, pick the proverb Abba says at the bakery). Retrieval: .06 and Grade 3 Literal or Not.
- **Making:** organizer compare (learn 1: two readings of one phrase, the shape IS the idea), storymap (learn 2). **Judging:** none (the hook is the unit's one "What's wrong?"). **New words:** *idiom*, *proverb*.
- **Pictures:** hook ORDER g4voc-purim-delivery; Try 3 ORDER g4voc-hamantaschen-tray; drawn: Mordy's chart, the proverb card.

**Every text**
- today: "Explain idioms and old wise sayings"
- why: "People say things that do not mean the plain words."
- hook: kind `whatswrong`, m photo:g4voc-purim-delivery (ordered). t "Purim morning. Mordy hears that Bubby is under the weather. He looks up for rain." q "What's wrong? What does it really mean?" o ['Bubby feels sick.','Bubby is out in the rain.'] (23 words). pay "She feels *sick*! *Under the weather* is an *idiom*."
- learn 1 (I do): t "*An idiom* does not mean its plain words. Ask: can it really happen?" act `organizer` {q:'Tzvi Hirsch makes a card for Mordy.', shape:'compare', cols:['The plain words','What it really means'], rows:['a piece of cake','in hot water'], cards:['a slice of cake','very easy','sitting in a hot bath','in trouble']}. say "Put each card in its box on Mordy's card." how ["Read the idiom word for word first.", "Then ask: what does a person really mean?"]
- learn 2 (we do): t "*A proverb* is an old saying. It gives advice." act `storymap` {q:'Mordy says he will get the biggest prize. Nobody has given out prizes yet.', slots:['The proverb that fits','What it tells Mordy'], cards:["Don't count your chickens before they hatch.","Don't be sure before it happens."], extra:['The early bird catches the worm.','Start early, and it helps you.']}. say "Put the proverb that fits Mordy, and its advice." how ["Is Mordy sure too early?", "Which proverb warns about that?"]
- Try 1: `findall` {q:'Tzvi Hirsch writes to Bubby: Delivering was a piece of cake. Mordy lent a hand. Now we are all ears for your story.', grid:['a piece of cake','Mordy','lent a hand','delivering','all ears','your story'], find:['a piece of cake','lent a hand','all ears'], findSay:'idiom', why:{q:'Why is "your story" not an idiom?', o:['It means just what it says','It is too short to be one'], a:'It means just what it says'}}. say "Tap every idiom in the note to Bubby." how ["Read each one word for word.", "Can it really happen, just as it says?"] (q: 23 words)
  - all ears is new on purpose (transfer): its words cannot really happen, so it passes the taught test.
- Try 2: `write` {q:'Mordy asks: What does lent a hand mean? Write it for him.', keys:[{w:['help','helped','helps','helping'], tip:'Mordy did not give his hand away. What did he really do?'}], traps:[{w:['gave his hand','hand away','lend his hand'], tip:'That is the plain words. What does it really mean?'}], what:'meaning', sentence:false, min:2, max:10, model:'He helped carry the baskets.'}. say "Write what lent a hand really means." how ["Do not read it word for word.", "What did Mordy really do?"]
- Try 3: `cloze` {q:'The boys came to the bakery at 6 in the morning. They got the first hot hamantaschen.', m:photo:g4voc-hamantaschen-tray, t:'Abba smiled and said: ___', o:['The early bird catches the worm.',"Don't count your chickens before they hatch.",'Practice makes perfect.'], a:'The early bird catches the worm.', why:{q:'Why does it fit?', o:['They came early, and it helped','They were sure too early'], a:'They came early, and it helped'}}. say "Pick the proverb that fits what happened." how ["What did the boys do first?", "Which proverb gives that advice?"] (q + t: 23 words)
- done: "*An idiom* means more than its words. *A proverb* gives advice."

---

### READ.VOC.L05.08 School Words · `teachback` · Motzaei Shabbos homework
- **Skill (L.4.6):** compare (alike), contrast (different), explain (why or how), describe (what it is like), summarize (only the main points).
- **What an expert does:** reads the whole question, finds the school word, says its job, and writes exactly that kind of answer.
- **Method:** teachback: Nosson explains each school word to his little brother Shimi, then builds a card to teach him. I do (learn 1: the sukkah / both / house chart), we do (learn 2: find the sentence that explains), learn 3 summarize; you do (fix Shimi's wrong school word, write a one-sentence summary, finish the teaching card). Retrieval: L05.01 Same and Opposite (alike, different).
- **Making:** organizer compare (learn 1: compare and contrast ARE a compare chart), storymap (Try 3, the teach-it-back card). **Judging:** the edit (mis:true). **New words:** the five school words are the content.
- **Pictures:** hook ORDER g4voc-homework-table; learn 2 photo:core-c45-p-sukkah; drawn: the chart, the teaching card.

**Every text**
- today: "Know what compare, contrast, explain, describe and summarize ask"
- why: "Know the question word, and you know exactly what to write."
- hook: kind `predict`, m photo:g4voc-homework-table (ordered). t "Motzaei Shabbos. Shimi's sheet says: Contrast a sukkah and a house. He writes: Both have walls." q "Will his rebbe say Shimi did what it asked?" (24 words). No buttons. pay "Not yet! *Contrast* means tell how they are *different*."
- learn 1 (I do): t "*Compare*: tell how they are alike. *Contrast*: tell how they are different." act `organizer` {q:'Nosson helps Shimi with a sukkah and a house.', shape:'compare', cols:['Sukkah','Both','House'], rows:['On top','Walls'], cards:['schach','covers us from above','a solid roof','walls taken down after Sukkos','walls around the table','walls that stay all year']}. say "Put each card in its box: sukkah, both or house." how ["Both is for what is the same.", "The sides are for what is different."]
- learn 2 (we do): t "*Explain* tells why or how. *Describe* tells what it is like." m photo:core-c45-p-sukkah act `evidence` {q:"Explain why Shimi's sukkah walls fell down.", p:['The walls were white and smooth.','The wind was too strong for the thin poles.','The sukkah stood in the back yard.'], a:1, look:'why the walls fell'}. say "Tap the sentence that explains why." how ["Explain means give the reason.", "Which sentence tells why they fell?"]
- learn 3 (picture): t "*Summarize*: tell only the main points, in a few words." m scene {e:'✂️', t:'A long story becomes 2 or 3 sentences. Skip the small details.'}
- Try 1: `edit`, mis:true {q:'Shimi wrote a question for his chavrusa. The school word is wrong.', t:'Describe why we eat matzah on Pesach.', fix:[{at:'Describe', to:'Explain', o:['Compare','Summarize'], why:'Why asks for a reason: explain.'}], why:{q:'Why Explain?', o:['The question asks why','The question asks how it looks'], a:'The question asks why'}}. say "Tap the wrong school word. Fix it." how ["Read the whole question. What does it ask for?", "Which school word asks for a reason?"]
- Try 2: `write` {q:'Summarize this for Shimi in one sentence.', p:['Chaim lost his siddur on Friday.','He looked under his bed and in the car.','He asked his rebbe.','On Sunday, a friend found it in shul.','He gave it back to Chaim.'], keys:[{w:['lost','missing'], tip:'What was the problem?'}, {w:['found','back','returned'], tip:'How did it end?'}], traps:[{w:['bed','car'], tip:'Skip the small details.', soft:true}], what:'summary', min:6, max:16, model:'Chaim lost his siddur, and a friend found it in shul.', why:{q:'What did you leave out?', o:['the small details, like the bed and the car','the problem and how it ended'], a:'the small details, like the bed and the car'}}. say "Write a summary in one sentence. Skip the small details." how ["What was the problem? How did it end?", "Leave out every place he looked."]
- Try 3: `storymap` {q:'Nosson makes a card to teach Shimi. Each answer does one job.', slots:['explain','describe','summarize'], cards:['The leaves fall because the days get cold.','The shul has tall windows and blue seats.','The Maccabees won, and a little oil lasted eight days.'], extra:['Both have walls.']}. say "Put each answer under the school word it does." how ["Which answer gives a reason?", "Which tells how it looks? Which tells the whole story short?"]
  - Key: only the leaves card gives a reason (because); only the shul card gives looks; only the Chanukah card is a whole story in one line; "Both have walls" is compare, which has no box. The answers never start with the school word, so the box name never gives a card away.
- done: "Find the *school word* first. Then do exactly that job."

---

## Read-aloud check (A3, A3b: every line read as a Grade 4 boy reading alone; read-aloud is on every screen)
- **The words each lesson is about** (the skill itself; each taught on a card with its picture or sentence before it is asked): Greek root, telephone, telescope, television, photograph, autograph, paragraph, phonograph, telephoto, telegraph (.02, read root by root, which IS the skill); unbreakable, unreadable, retelling, rechargeable, reusable (.03); definition clue, example clue, quill, inkwell, klaf, supplies, kittel, tik (.04, each opened by its own clue on screen, three of them on the real picture); dictionary, syllable, stress, sense, pitcher (.05); simile, metaphor, comparison (.06: "comparison" only in "No: there is no comparison", the check's own wording, built on "compares" in learn 1); idiom, proverb, all ears (.07); compare, contrast, explain, describe, summarize (.08).
- **Frum everyday words:** Chanukah, Zeidy, sofer, sifrei Torah, mezuzos, tefillin, Chumash, Erev Shabbos, challah, kugel, Purim, mishloach manos, hamantaschen, Motzaei Shabbos, sukkah, schach, Sukkos, chavrusa, siddur, matzah, Pesach, rebbe; "Maccabees" (the Chanukah story) is read aloud.
- **Replaced:** parchment → "kosher animal skin"; necessities, spatula, mild (check-question words, kept out so the check is a fresh try); philatelist, legumes, punctual (the old lesson's far-off examples); "signal words" → "clue words"; adage → proverb (one taught word); "noun" in the chart → "Thing" and "Action" ("a verb" stays, check 1 asks it, taught on learn 3); "engineer", "gadgets" kept only in the hook (gadgets is shown in the picture).
- **Counted (A3b):** the longest blocks are .02 hook 22, .04 hook 23, .04 learn 1 18 (+ the label's q 22), .05 learn 4 q + t 26, .05 Try 1 23, .07 Try 1 23, .08 hook 24: all within 30. Every sentence 10 words or fewer. Every say 12 or fewer.

## Variety check
**Inside each lesson** (gate: style, judge, kinds2, sortmatch, make, visual, realmake, writemake, capped, gimmick, nowline, why, wordy, short, realpic)

| | style | judging | Try it kinds | sort + match | real making (not write) | organizer | write last | tiles | move | why | opening picture |
|---|---|---|---|---|---|---|---|---|---|---|---|
| .02 | discover | 0 | cloze, write, parts | 0 | 2 | - | - | 0 | - | 2 | library |
| .03 | build | 0 | findall, write, storymap | 0 | 2 | - | - | 0 | - | 2 | ordered |
| .04 | case | 0 | combine, evidence, write | 0 | 2 | - | yes | 0 | - | 2 | library |
| .05 | mission | 1 | edit, write, findall | 0 | 2 | yes | - | 0 | yes | 2 | library → ordered |
| .06 | story | 1 | sort, combine, tiles | 1 | 2 | - | - | 1 | - | 2 | library |
| .07 | workshop | 0 | findall, write, cloze | 0 | 2 | yes | - | 0 | - | 2 | ordered |
| .08 | teachback | 1 | edit, write, storymap | 0 | 2 | yes | - | 0 | - | 2 | ordered |

No lesson uses one kind twice anywhere (learn and Try it together). Every lesson has a learn card with a picture or a model he works with.

**Across the unit (boy's order = id order)**

| | .02 | .03 | .04 | .05 | .06 | .07 | .08 |
|---|---|---|---|---|---|---|---|
| style | discover | build | case | mission | story | workshop | teachback |
| boy | Yehuda | Dovid | Avrumi | Binyamin | Avrumi | Tzvi Hirsch | Nosson |
| setting | Zeidy's box, Chanukah | basement workshop | the sofer's desk | Chumash party | Erev Shabbos kitchen | Purim street | Motzaei Shabbos homework |
| hook | notice, none | puzzle, 3 | mystery, none | compare, 2 | riddle, none | whatswrong, 2 | predict, none |
| first learn kind | storymap | parts | label | parts | storymap | organizer | organizer |
| first Try it | cloze | findall | combine | edit | sort | findall | edit |
| last Try it | parts | storymap | write | findall | tiles | cloze | storymap |
| judging | - | - | - | edit | Who's right | - | edit |

**Honest repeats a reviewer may still feel:** write is in 6 of 7 (never last except .04; each a different job: telephoto, rechargeable, a definition clue for tik, bark in sense 2, lent a hand, a summary); storymap in 5 (five jobs, never first); parts in 3 (roots, prefix-root-suffix, beats); findall in 5 (graph words .02 learn, three-part words .03 Try 1, such-as examples .04 learn, bat sentences .05 Try 3, idioms .07 Try 1: each a different job, on a different kind of grid); Avrumi in two lessons (.04, .06), because the library's sofer and Erev Shabbos pictures are of his family.

**Pattern check against PATTERNS.md (2026-11-30):** organizer in 3 of 7, every one a real compare chart, no chain; write last once; one move; no hop, no order strip, tiles once; storymap never first; 3 of 7 hooks with guess buttons; no "Story time" hook, no "Mistake Detective", one Who's right (the heart of check 3); new kinds used: label on a real picture (.04), edit (.05, .08).

## Which check question each part teaches
Quoted from `src/CoreDataG6.html` (.06 from `src/CoreDataG8.html`); the right answer first, as in the data. Every right answer appears, word for word, in the lesson's own text (the "never taught" count cannot go up). Each gets this `HOW()` box in the unit file (line 1 helps alone; no line gives the answer).

**L05.02**
- "Avrumi asked the visiting rebbe to sign his name in Avrumi's sefer. What did Avrumi get?" (an autograph / a photograph / a telephone). **Fair.** Taught: learn 2 (auto means self; "*An autograph* is a name a person writes himself"; autograph among the graph words). HOW: "Someone wrote his own name for Avrumi.\nauto means self. graph means write.\nWhich word is built from those two roots? Tap it."
- "A photometer is a tool that measures something. Use its first part. What does it measure?" (light / sound / writing). **Fair.** Taught: learn 2 (photo means light). HOW: "Find the first part of photometer.\nWhat does that Greek root mean?\nA photometer measures that. Tap it."
- "The word \"phonics\" has the part \"phon.\" So phonics is about..." (sound / light / self). **Fair.** Taught: learn 1 (phon means sound), Try 1 (phonograph). HOW: "phon is a Greek root.\nThink of telephone. What does it carry?\nTap what phon means."

**L05.03**
- "Tzvi Hirsch wants one word for \"not able to be read.\" Which word fits?" (unreadable / reader / rereading). **Fair.** Taught: learn 1 (not able to be broken → unbreakable), Try 1 (unreadable has three parts). HOW: "Find the root first: read.\nWhich ending means able to be? Which front part means not?\nTap the word that has all three."
- "Dovid splits \"unthankful\" into un + thank + ful. What does the suffix -ful mean?" (full of / not / again). **Fair.** Taught: learn 2 (ful = full of). HOW: "ful is the ending.\nThink of careful: full of what?\nTap what ful means."
- "Bubby calls her old candlesticks \"irreplaceable.\" Which part should you start with to find the meaning?" (the root or base word / the prefix / the suffix). **Fair** (a strategy, taught in the same words in learn 1 and the done line; ir- itself is not needed). HOW: "Think of how you built unbreakable.\nWhich part did you put in first?\nTap that part."

**L05.04**
- "\"The doctor said Zeidy's cold was mild, that is, not serious.\" Which kind of clue is this?" (a definition clue / an example clue / no clue at all). **Fair.** Taught: hook (that is), learn 1, Try 3 (he writes one; its why names it). HOW: "Find the hard word: mild.\nRead the words right after it: that is.\nDo they give a meaning or a list? Tap the kind of clue."
- "\"The shul closet holds necessities, such as soap, towels and blankets.\" Which kind of clue helps with \"necessities\"?" (an example clue / a definition clue / no clue at all). **Fair.** Taught: learn 2 (such as), Try 2. HOW: "Find the hard word: necessities.\nWhat comes after it: a meaning, or a list of things?\nTap the kind of clue."
- "\"The baker used a spatula, a flat tool for lifting and spreading.\" What shows where the meaning starts?" (the comma / such as / because). **Fair.** Taught: learn 1 ("or a comma"), learn 3 (the kittel: only the comma), Try 3 (after the comma). HOW: "Find the hard word: spatula.\nLook at what comes right after it.\nTap what shows the meaning is starting."

**L05.05**
- "\"Ima did not ob·JECT when we asked to learn late.\" Here, ob·JECT is..." (a verb / a noun / an adjective). **Fair.** Taught: learn 3 ("An action, a verb: stress second"), Try 1. HOW: "Find the capitals in ob·JECT.\nIs the loud syllable first or second?\nIs it a thing or an action here? Tap what it is."
- "bank: 1. the land along a river 2. a place that keeps money. \"Tatty took a check to the bank.\" Which sense fits?" (sense 2 / sense 1 / neither one). **Fair.** Taught: learn 4, Try 2, Try 3 ("Tap every sentence that uses sense 2"). HOW: "Read sense 1 in the sentence. Does it fit?\nNow read sense 2 in the sentence.\nTap the sense that fits."
- "A dictionary shows LEM·on. Which syllable is stressed?" (the first syllable / the second syllable / neither one). **Fair.** Taught: learn 2 ("it is on the first syllable"), learn 3. HOW: "Capitals show the loud syllable.\nFind the capitals in LEM·on.\nIs that syllable first or second? Tap it."

**L05.06**
- "\"Mr. Halpern's voice boomed like a drum.\" What is it?" (a simile / a metaphor / a plain fact). **Fair.** Taught: hook, learn 1, Try 1 (Abba's voice like a bell), Try 2. HOW: "Find the two things being compared.\nLook for like or as.\nTap what it is."
- "\"After the long hike, Dovid's legs were jelly.\" What is it?" (a metaphor / a simile / a plain fact). **Fair.** Taught: learn 3, Try 1, Try 3 (he builds one). HOW: "Find the two things: his legs and jelly.\nIs there like or as?\nDoes it say one thing is the other? Tap what it is."
- "\"Tzvi Hirsch would like a seat near the window.\" Is it a simile?" (No: there is no comparison / Yes: it has the word like / Yes: it compares him to a window). **Fair.** Taught: learn 2 (Who's right, the same words), Try 1 (would like a drink). HOW: "What does like mean in this sentence?\nAre two different things compared?\nTap your answer."

**L05.07**
- "Before the spelling bee, Binyamin said, \"I studied all week. This will be a piece of cake!\" What does he mean?" (very easy / a dessert / very hard). **Fair.** Taught: learn 1 (a piece of cake → very easy), Try 1. HOW: "Can a spelling bee really be cake?\nHe studied all week. How does he feel about it?\nTap what he means."
- "Dovid told everyone he would win the raffle before it was even drawn. Which saying fits?" (Don't count your chickens before they hatch. / The early bird catches the worm. / Practice makes perfect.). **Fair.** Taught: learn 2 (the proverb that fits Mordy, sure too early), Try 3. HOW: "Was Dovid sure too early?\nWhich saying gives advice about that?\nTap it."
- "Tzvi Hirsch forgot his homework again. \"Now I'm in hot water,\" he said. What does he mean?" (in trouble / in the bath / very warm). **Fair.** Taught: learn 1 (in hot water → in trouble, not sitting in a hot bath). HOW: "Is he really in water?\nHe forgot his homework again. How will that go?\nTap what he means."

**L05.08**
- "The test says, \"Contrast summer and winter.\" What should Avrumi write about?" (how they are different / how they are alike / why it snows). **Fair.** Taught: hook, learn 1 ("Contrast: tell how they are different"). HOW: "Find the school word in the test question.\nDoes it ask for alike or different?\nTap what Avrumi should write about."
- "Mr. Halpern wants the boys to tell WHY ice melts in the sun. Which school word will his question use?" (explain / describe / summarize). **Fair.** Taught: learn 2, Try 1, Try 3. HOW: "What does Mr. Halpern want them to tell?\nWhich school word asks for a reason?\nTap it."
- "Dovid read a long book about the Chofetz Chaim. His rebbe wants just the main points in three sentences. Which word is in the question?" (summarize / describe / compare). **Fair.** Taught: learn 3, Try 2, Try 3. HOW: "The rebbe wants only the main points.\nWhich school word asks for that?\nTap it."

**Unfair check questions found: none.** (Notes: L05.03's third question asks for a strategy, which learn 1 and the done line teach in the same words; L05.02's first calls a rebbe's signature an autograph, which is right: his own name.)

## Visual support (docs/VISUAL-SUPPORT.md)
Write `docs/visual-plans/READ.VOC.L05.md` with batch 1:
| # | Text | Visual the boy builds | Priority |
|---|---|---|---|
| V1 | .04: the sofer's sentences (quill, inkwell, klaf) | He labels the real picture from each word's clue | HIGH (the meaning IS the thing in the picture) |
| V2 | .05: a dictionary entry (dots, capitals, senses); all 3 check questions read one | The beat blocks he builds; the stress chart he fills; each entry shown next to a real picture of each sense (pitcher, bark) | MEDIUM |
| V3 | .06: what two compared things share | The simile file he fills beside the challah picture | MEDIUM |
| V4 | .02, .03: roots and word parts | The root blocks and word files he builds | LOW (the word parts are the picture) |
No text here asks him to picture a place, a route or a timeline. Facts checked: a sofer writes on klaf with a quill and ink; a Sefer Torah takes many months; leaves fall as the days get cold; the Chanukah oil lasted eight days.

## Batches
- **Batch 1 (the boy's first four): .02, .03, .04, .05.** Commit this plan with it; create `src/U_G4_READ_VOC.html` with these four `L()`, their twelve `HOW()` boxes and the `TL_PIC_ADD` call; add the order lines for .02, .03, .05 to `docs/art-orders/QUEUE.md` in that pull request; write `docs/visual-plans/READ.VOC.L05.md`.
- **Batch 2: .06, .07, .08** (nine `HOW()` boxes; the order lines for .07 and .08), in the same unit file.
The gate checks the unit as a set: batch 2 must keep the skeleton (styles, hooks, first and last Try it, organizer lessons, judging).

## Uncertain (for the plan reviewer)
1. **label on a library photo (.04):** the label kind needs `photo` to be a `TL_PICS` id with w and h. w48-sofer-quill is not in `TL_PICS` yet; the unit file adds it with `TL_PIC_ADD` (src/RealPics.html offers it). The unit file loads after the kit, but the gate checks `OBK.err` when it runs, so the builder must confirm the picture is registered before the lesson is checked; the spot x, y are first guesses to set by looking.
2. **realpic for the ordered openings (.03, .07, .08):** the check passes once the lesson id is in `docs/art-orders/QUEUE.md`; until the picture comes, those hooks show the kit's default picture. .05 uses the library microphone now and swaps later.
3. **New words:** the brief caps new words at 2 a lesson (A3 allows 3 for Grade 4); every lesson keeps 2, except .08, whose five school words are the lesson's content (like G2-READ.VOC's shade words).
4. **syllable** (.05) is treated as known from Grade 2 READ.PHON.L03.01 "Syllable Splitter" and is shown again with the beat blocks.
5. **edit with dotted words** (.05 Try 1, at 'REC·ord'): the edit kind strips only end marks, so the middle dot should match; play it once.
6. **Cast:** Avrumi leads .04 and .06 (the library's pictures of his family); Mordy (.07) and Shimi (.08) are one-lesson little boys, not new recurring cast, so they are not added to the C45 cast list.
7. A dictionary-entry picture to label (syllables, stress, part of speech, sense 1, sense 2) would be the strongest .05 screen; the label kind has no such picture. A drawn SVG for `art/` plus a label spot set could come later as its own small pull request.
