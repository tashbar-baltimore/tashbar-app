# G4-LANG.MECH: Grade 4 speaker tags and capital rules (LANG.MECH.L05.02, .03), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... not so much judging. Every screen should look different." "Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 4 boy WRITES what people said with the right commas and quotation marks (tag first and tag after), and FIXES and EXPLAINS capitals in titles, names and places in real writing: he builds, fixes and explains; he does not just pick.

## Read this first
- **The unit:** the set the gate checks is `LANG.MECH.L05` = .02 ("Quote," He Said) and .03 (Capital Rules Review), both in `src/CoreDataG5.html` (LESSONS lines 14-15, BITE lines 33-34). LANG.MECH.L05.01 (Comma Rules) is an older lesson in another file, not Round 2, so it is not in the gate's set. Boy's order (`src/CoreDataG.js`): L05.01, then .02, then .03. Id order is the same, so every "different from the lesson before" rule is met in both orders.
- **Where it will live:** `src/U_G4_LANG_MECH.html` (copy of `docs/lesson-redesign/UNIT-FILE-TEMPLATE.html`): `L(id, {...})` for each lesson, `HOW(id, {...})` for the check questions. Nothing goes in CoreDataG5.html or packs/ for the lessons.
- **Standards:** L.4.2b (commas and quotation marks for direct speech) and L.4.2a (capitals).
- **Kit:** everything needed is DONE: `edit` (#761), `organizer` (#734), `write` (#741), `dictation`, `cloze`, `findall`, `tiles`. No WAITING-KIT screen. New kit kinds used: .02 organizer + edit; .03 organizer + write + edit.
- **Band:** E45. Gate needs `why` ("tap the reason") on 2+ Try it activities: .02 Try 1 and 2; .03 Try 1 and 3. No song or move (Grade 4, A8: it would not help here).

## Check questions (Show me): every one read, with a verdict
No generator: 3 fixed `check` items + 3 `re` (retry) items in each `LESSONS[id]` (`src/CoreDataG5.html` lines 14-15). Right answer is `o[0]`. None of them has a "How to do it" box of its own (no TL_DO entry), so today the check items show the player's general box and the `re` items show their `h` line. Every boy gets the same 3.

**.02 "Quote," He Said**
| # | Question (choices; right first) | Verdict |
|---|---|---|
| check 1 | Moshe said___ "The sukkah is ready." Which mark fills the gap? (`,` / `.` / `!`) | **Fair.** One right answer. |
| check 2 | "We are late," Shmuel said. Where is the comma? (inside the quotation marks / outside the quotation marks / after said) | **UNFAIR: answer printed on the page.** The sentence shows the comma inside; he only has to look. Fix (separate small pull request on `src/CoreDataG5.html`, 4.2 "a shared check is its own pull request"): q: `Shmuel's words are We are late. The tag Shmuel said comes after. Where does the comma go?` (same 3 choices). HOW box below. |
| check 3 | "Where is my siddur___" Eli asked. Which mark fills the gap? (`?` / `,` / `.`) | **Fair.** |
| re 1 | Which is right? ("Time to daven," Rabbi Feldman said. / "Time to daven." Rabbi Feldman said. / "Time to daven", Rabbi Feldman said.) | **Fair**, but its `h` ("A comma inside the quote, a period after the tag.") gives the answer. Fix: HOW box. |
| re 2 | The tag comes first. Where does the comma go? (after the tag / after the last word / nowhere) | **Fair**, but `h` ("Yehuda said, then the quote.") shows the comma. Fix: HOW box. |
| re 3 | "Is it raining___" Dovid asked. (`?` / `,` / `.`) | **Fair**, but `h` ("A question keeps its question mark inside, with no comma.") gives it. Fix: HOW box. |

**.03 Capital Rules Review**
| # | Question (choices; right first) | Verdict |
|---|---|---|
| check 1 | In the title "A Mitzvah for Moshe," which word stays small? (for / Mitzvah / Moshe) | **UNFAIR: answer printed.** The title already shows "for" as the only small word. Fix (same separate pull request): q: `Title: a mitzvah for moshe. Which word stays small?` choices `for / mitzvah / moshe`. |
| check 2 | Avrumi wrote: "We met rabbi Gold at the shul." Which word needs a capital? (Rabbi / shul / met) | **UNFAIR: answer printed in the choices.** Only "Rabbi" is written with a capital. Fix: choices `rabbi / shul / met`. |
| check 3 | Which one needs a capital? (a city name / a plain place word / a short word in the middle of a title) | **Fair** if the lesson teaches the words *plain place word* and *short word* (it does: .03 learn 1 and 3). |
| re 1 | Which title is right? (Stories of the Gedolim / Stories Of The Gedolim / stories of the gedolim) | **Fair.** `h` states the rule only; HOW box anyway (steps, not the answer). |
| re 2 | Which needs a capital? (Baltimore / city / street) | **UNFAIR: answer printed in the choices** (only Baltimore is capitalized). Fix: choices `baltimore / city / street`. |
| re 3 | Which is right? (Mr. Halpern is our teacher. / mr. Halpern is our teacher. / Mr. Halpern is our Teacher.) | **Fair.** HOW box (its `h` points straight at it). |

**HOW boxes (in the unit file, `HOW(id, {...})`; first line helps alone, no line gives the answer).** Keys are the exact question texts; if the fix pull request lands, the keys of the changed questions change with it.
- .02 check 1: "Find the speaker tag. Is it before or after his words?" / "Say it out loud. Where does your voice pause?" / "That pause gets a mark."
- .02 check 2 (fixed text): "Picture it: his words first, then Shmuel said." / "His words end with a comma, not a period." / "Does that comma sit inside or outside the marks?"
- .02 check 3: "Read his words. Is Eli telling or asking?" / "His own end mark stays inside the marks." / "Does it need a comma too?"
- .02 re 1 (Which is right?): "Find the tag. Is it first or after?" / "Look at the mark at the end of his words." / "Is it inside or outside the closing marks?"
- .02 re 2: "Say it out loud: Abba said, then his words." / "Where did your voice pause?"
- .02 re 3: "Read Dovid's words. Is he telling or asking?" / "His own end mark stays inside." / "Does it need a comma too?"
- .03 check 1 (fixed text): "The first word of a title always gets a capital." / "Big words get one too." / "Look for a short word in the middle."
- .03 check 2: "Read the sentence. Who did Avrumi meet?" / "Is any word part of a person's name?"
- .03 check 3: "Does it name just one exact thing?" / "Then it gets a capital."
- .03 re 1 (Which title is right?): "The first word gets a capital." / "Big words get capitals." / "Short words in the middle stay small."
- .03 re 2 (Which needs a capital?): "Does it name just one exact place?" / "Then it gets a capital."
- .03 re 3 (Which is right?): "Find the name in each sentence." / "Is a title like Mr. right before it?" / "Check the plain words too."
- The lessons never reuse a check sentence (no sukkah, late, siddur, Mitzvah for Moshe, rabbi Gold, Halpern, Gedolim).

## The lessons

| | **LANG.MECH.L05.02: "Quote," He Said** | **LANG.MECH.L05.03: Capital Rules Review** |
|---|---|---|
| **Skill** (L.4.2b / L.4.2a) | Write speech with a speaker tag: tag first, a comma after the tag; tag after, a comma INSIDE the closing marks and a period after the tag; a ? or ! stays inside with no comma | Capitals: the first word and big words of a title (short words a, an, the, and, of, to, in, on, at, for stay small in the middle); names of people, and a title like Rabbi or Dr. right before a name; exact places. Plain words (a city, the shul, our rabbi) stay small |
| **What a person with this skill does** (A1) | Writes down what someone said, word for word, inside quotation marks; chooses to put the tag first or after; reads his page back and checks each comma sits on the right side of the marks | Writes a book title, a name or a place and asks of each word: first word? exact name? short word in a title? Fixes the capitals in a real note, and can explain the reason to someone younger |
| **Method** (A2) | I do (learn 1: the tag-first line with its parts lit), we do (learn 2: tag after, the gap sits inside the marks, help showing; learn 3: Who's right on the comma after a question mark), you do (he builds Abba's question from what he hears; he builds the flip chart; he fixes Ezra's page, help hidden until he asks). Retrieval: quotation marks (Gr 3, LANG.MECH.L04.02 Talking Marks) and the comma after an opening word, "Yes," (LANG.MECH.L05.01 Comma Rules, Try 3) | I do (learn 1: a real book cover and its title), we do (learn 2: he finds the words that need a capital in a title; learn 3: he finishes the plain word / exact name chart, row 1 shown), you do (he builds a title; he writes the reason for his little brother; he fixes a newsletter note). Retrieval: exact places (LANG.MECH.L03.02 Big Names, L04.01 Capital Check) and a tag-first quote from .02 inside the note (Try 3) |
| **Style** | `levels`: three rising steps, each a little harder: tag first, tag after, tag after with a question. (The word "level" is never shown.) | `teachback`: he learns the three questions (first word? exact name? short word in a title?), then explains them to his little brother, Avraham Chaim |
| **Setting** (A7) | Shabbos lunch at the Peretz home: Saba (Ezra's grandfather) runs a riddle game; Ezra writes it up for the class book "Our Shabbos Table" | The shul library: Binyamin Katz helps Rabbi Toledano with the new shelf; his little brother Avraham Chaim writes the labels |
| **Hook** | kind `notice`, look: a comic-strip scene (🍽️, the table talk as one run of words with no marks). **No buttons.** | kind `whatswrong`, look: the real library photo (`core-t-cover-e45`, a boy on a library ladder). **3 guess buttons** (1 / 2 / 3) |
| **Learn 1** | I do, picture (tiles): Saba said, / "Let's start the riddles." (tag lit) | I do, picture (photo `core-c45-b4-cover`, caption The Map in Zeidy's Attic) |
| **Learn 2** | We do, act `cloze`: "I know it___" Meir said. | We do, act `findall`: shabbos at the lighthouse |
| **Learn 3** | Who's right? (comma after a question mark) | We do, act `organizer` compare: plain word / exact name |
| **Try 1** | `dictation` (tag first, with a question) + why | `tiles`: build the title Checkmate on Glen Avenue + why |
| **Try 2** | `organizer` compare, whole screen: the flip chart (tag first / tag after) + why | `write`: the reason, for Avraham Chaim |
| **Try 3** | `edit`: Ezra's page, 4 mistakes (incl. "Yes," retrieval) | `edit`: Binyamin's newsletter note, 5 capital mistakes + why |
| **Real making** (A4) | dictation, organizer, edit: **3** | organizer (learn 3), write, edit: **3** |
| **Judging screens** | 1 (Who's right) | 0 |
| **Song or move** (A8) | none (Grade 4) | none (Grade 4) |
| **New words** (A3, at most 3) | *speaker tag* (new, shown lit on learn 1). *quotation marks* is a Grade 3 word, retrieved | *exact name*, *plain word* (with *plain place word*), *short words* (each with a picture: the chart, the lit title) |
| **Visuals** | Comic scene (hook); the lit tiles of a speech line (learn 1); the gap drawn inside the marks (learn 2); the flip chart, the whole screen (Try 2); the edit page with each fixed mark shown (Try 3). Library art: `challah-on-shabbos-tray` as the read-panel picture for Try 2 (optional). Nothing to order | Library photo (hook); the real cover of a book he reads (learn 1); the title as word tiles (learn 2, Try 1); the plain / exact chart (learn 3); the note with fixes (Try 3). All art from the library: `core-t-cover-e45`, `core-c45-b4-cover`. Nothing to order |

Names: Ezra, Meir, Saba, Abba (Peretz family); Nissim, Shloimy; Binyamin and Avraham Chaim Katz; Rabbi Toledano. Places: Chicago, Lake Erie, Glen Avenue, Lake Roland. Books (the boys' own Grade 4-5 readers): The Missing Esrog, The Map in Zeidy's Attic, Shabbos at the Lighthouse, Checkmate on Glen Avenue.

## Every text, in full

### LANG.MECH.L05.02 "Quote," He Said
`style:'levels'`, `band:'E45'`, `pic:'💬'`
**today:** "Commas and quotation marks with a speaker tag"

**Hook** (`kind:'notice'`, `pic:'💬'`, no `o`):
- m: `{type:'scene', e:'🍽️', t:'Saba asked who has a riddle Meir said I do'}`
- t: "Saba, Ezra's grandfather, runs a riddle game at lunch. In a comic, a *bubble* shows who is talking."
- q: "Ezra wrote the table talk with no bubbles. Who said what?"
- pay: "*Quotation marks* work like a bubble. They hug the exact words."

**Learn**
1. I do, picture. t: "A *speaker tag* tells who is talking: Saba said. Tag first? Put a *comma* right after it." m: `{type:'tiles', w:['Saba said,', '"Let\'s start the riddles."'], hi:[0]}`
2. We do, act `cloze`. t: "Tag after? End his words with a comma *inside* the marks." act: `{type:'cloze', t:'"I know it___" Meir said.', o:[',', '.', '?'], a:',', say:'Put the right mark in the gap.', how:['The tag comes after his words.', 'Which mark lets the sentence keep going?']}`
3. Who's right? `{who:{q:'Meir makes a guess. How should Ezra write it?', o:[['Nissim', '"Is it Moshe?," Meir asked.'], ['Shloimy', '"Is it Moshe?" Meir asked.']], a:1, why:'The *question mark* does the job. No comma.'}}`

**Try it**
1. `dictation` (step 1, tag first). story: "Abba has the next riddle for the table." `{type:'dictation', hear:'Abba asked, "Who has the next riddle?"', w:['Abba', 'asked,', '"Who', 'has', 'the', 'next', 'riddle?"'], extra:['asked', 'riddle?",']}` say: "Build what Abba asked, with the tag first." how: ["Start with who is talking: the speaker tag.", "A tag that comes first needs a mark after it.", "His words go inside the quotation marks."] why: `{q:'Why is there a comma after asked?', o:['The tag comes before his words.', 'Abba is asking a question.', 'The sentence is over.', 'It starts a list.'], a:'The tag comes before his words.'}`
2. `organizer` compare (step 2, the whole screen). story: "Ezra makes a chart for the class book. Each line goes two ways." `{type:'organizer', shape:'compare', cols:['Tag first', 'Tag after'], rows:['👴 Saba', '👦 Meir', '👨 Abba'], cards:['Saba said, "Here is a hard one."', '"Here is a hard one," Saba said.', 'Meir said, "I need a hint."', '"I need a hint," Meir said.', 'Abba asked, "Who is ready?"', '"Who is ready?" Abba asked.'], show:[0, 1], extra:['"I need a hint", Meir said.', '"Who is ready?," Abba asked.']}` say: "Put each line in its box: tag first or tag after." how: ["Find the speaker tag. Is it first or last?", "Tag after? Look where the comma sits.", "A question mark needs no comma."] why: `{q:'In "I need a hint," Meir said, why is the comma inside?', o:['Commas go inside the closing marks.', 'The comma belongs to Meir.', 'It ends the whole sentence.', 'Meir is asking.'], a:'Commas go inside the closing marks.'}`
3. `edit` (step 3, his own page). story: "Ezra checks his page for the class book." `{type:'edit', t:'Saba asked "Who built the teivah?" "Is it Noach?," Meir asked. "Yes it is", Saba said.', fix:[{at:'asked', n:0, to:'asked,', o:['asked.', 'asked?'], why:'A tag that comes first gets a comma.', hint:'Look at the end of the tag.'}, {at:'Noach?,"', to:'Noach?"', o:['Noach,"', 'Noach"?'], why:'A question mark is enough. No comma after it.', hint:'Look at the marks after his question.'}, {at:'"Yes', to:'"Yes,', o:['"Yes.'], why:'Yes opens his words. A comma follows it.', hint:'Remember the comma after an opening word.'}, {at:'is",', to:'is,"', o:['is".', 'is"'], why:'Commas go inside the closing marks.', hint:'Where do commas sit: inside or outside?'}]}` say: "Fix the four mistakes on Ezra's page." how: ["Read each line out loud.", "Check each tag and each comma.", "Look at every mark next to a quotation mark."]
   Right text: Saba asked, "Who built the teivah?" "Is it Noach?" Meir asked. "Yes, it is," Saba said. (17 words; each sentence 10 or fewer; no hint names its own fix, as the kit requires.)

**done:** "Tag first: comma after the tag. Tag after: comma *inside* the marks."

### LANG.MECH.L05.03 Capital Rules Review
`style:'teachback'`, `band:'E45'`, `pic:'🔠'`
**today:** "Capitals for titles, names and places"

**Hook** (`kind:'whatswrong'`, guess buttons):
- m: `{type:'photo', id:'core-t-cover-e45', file:'core-t-cover-e45.webp', alt:'A boy on a library ladder reaches for a book', cap:'The shul library'}`
- t: "Avraham Chaim wrote the labels for the shul library."
- q: "His label says: the missing esrog. How many words need a capital?"
- o: ['1', '2', '3']
- pay: "All *three*! The first word of a title always gets one."

**Learn**
1. I do, picture. t: "A *title* gets a capital on each big word. The first word always gets one. *Short words* in the middle stay small." m: `{type:'photo', id:'core-c45-b4-cover', file:'core-c45-b4-cover.webp', alt:'A boy and his grandfather with an old map', cap:"The Map in Zeidy's Attic"}`
2. We do, act `findall`. t: "*Short words*: a, an, the, and, of. Also to, in, on, at, for." act: `{type:'findall', grid:['shabbos', 'at', 'the', 'lighthouse'], find:['shabbos', 'lighthouse'], findSay:'word that needs a capital', story:'A new label: shabbos at the lighthouse', say:'Tap each word that needs a capital.', how:['Is it the first word? It gets a capital.', 'Is it a short word in the middle? It stays small.']}`
3. We do, act `organizer` compare (the chart; row 1 shown). t: "A *plain word* names any one. An *exact name* names just one. City, lake and street are *plain place words*." act: `{type:'organizer', shape:'compare', cols:['Plain word: small', 'Exact name: capital'], rows:['🧔 a person', '🏙️ a city', '🌊 a lake', '🛣️ a street'], cards:['our rabbi', 'Rabbi Toledano', 'a city', 'Chicago', 'a lake', 'Lake Erie', 'the street', 'Glen Avenue'], show:[0, 1], extra:['rabbi Toledano', 'Lake erie'], say:'Put each word in its box: plain or exact.', how:['Does it name just one? It is an exact name.', 'Rabbi before a name is part of the name.']}`
   (3 key words on this card: the gate allows 1-3.)

**Try it**
1. `tiles`. story: "Avraham Chaim wrote a label: checkmate on glen avenue." `{type:'tiles', w:['Checkmate', 'on', 'Glen', 'Avenue'], extra:['On', 'glen', 'avenue']}` say: "Build the title with the right capitals." how: ["The first word always gets a capital.", "Ask of each word: big word or short word?", "Is any part an exact name?"] why: `{q:'Why does "on" stay small?', o:['It is a short word in the middle.', 'It is the first word.', 'It is part of a street name.', 'It ends the title.'], a:'It is a short word in the middle.'}`
2. `write` (teach it back). q (read panel): 'Avraham Chaim asks: "Why is on small, but Glen gets a capital?"' `{type:'write', keys:[{w:['short', 'little', 'tiny'], tip:'Tell what kind of word on is.'}, {w:['name', 'street', 'place', 'avenue'], tip:'Tell what Glen is part of.'}], min:6, max:25, caps:true, model:'On is a short word, but Glen is part of a street name.'}` say: "Write the answer for Avraham Chaim." how: ["First tell why on stays small.", "Then tell why Glen gets a capital."] ("small" is not a key, so copying the question does not pass.)
3. `edit`. story: "Binyamin wrote a note for the shul newsletter." `{type:'edit', t:'After Shul, rabbi toledano took us to lake roland. Then he said, "Bring the pretzels."', fix:[{at:'Shul', to:'shul', o:['SHUL'], why:'Shul is a plain word. It stays small.', hint:'Is it a plain word or an exact name?'}, {at:'rabbi', to:'Rabbi', o:['RABBI'], why:'Rabbi before a name is part of the name.', hint:'What comes right after it?'}, {at:'toledano', to:'Toledano', o:['TOLEDANO'], why:'Toledano is his family name.', hint:'Whose name is it?'}, {at:'lake', to:'Lake', o:['LAKE'], why:'Lake Roland is one exact place.', hint:'Does it name one exact place?'}, {at:'roland', to:'Roland', o:['ROLAND'], why:'Roland is part of the place name.', hint:'Which place did they visit?'}]}` say: "Fix the five capital mistakes in Binyamin's note." how: ["Read it out loud.", "Ask each word: first word, exact name or plain word?"] why: `{q:'Why does Rabbi get a capital here?', o:['It comes right before his name.', 'It is a long word.', 'Every rabbi gets a capital.', 'It ends the sentence.'], a:'It comes right before his name.'}`
   Right text: After shul, Rabbi Toledano took us to Lake Roland. Then he said, "Bring the pretzels." (Tapping After, Then, he or "Bring is a miss: "that word is right", which teaches the first-word rule and the .02 quote.)

**done:** "First words, big title words and *exact names* get capitals."

## Checks

**Read-aloud check (A3: every line as a Grade 4 boy reading alone).** Words checked and kept: speaker tag (new, lit on learn 1), quotation marks (Grade 3 word), comma, question mark, inside, riddle, bubble, comic, teivah, Noach, Moshe, label, library, shul, newsletter, lighthouse, Checkmate, Avenue, esrog, pretzels; names read aloud (Toledano, Avraham Chaim, Nissim, Shloimy). Fixed in this check: "Saba" may be new to an Ashkenazi boy, so the hook says "Saba, Ezra's grandfather"; "flip chart" became "chart"; "punctuate", "dialogue", "proper noun", "capitalize" and "important word" are never shown (he reads "speaker tag", "exact name", "gets a capital", "big word"). Every sentence 10 words or fewer (hook lines 12 or fewer); every say 12 or fewer, starting with an action word, never a question. No school words. No wrapper words (code, secret, mission, detective, expert, level, challenge: 0).

**Capped list (A5), id order and boy's order (the same here):**
- hop: none. order strip / sequence: none (so ordermix cannot fire). tiles: .03 Try 1 only (1 in 1 lesson); the tiles on .02 learn 1 are a picture, not an activity.
- sort / match: none in either lesson. storymap, barmodel (capped now): not used. Move card: none.
- "card left, tap-tiles right": the organizer screens (.02 Try 2, .03 learn 3) and both edit screens give the whole screen to one model.
- Hooks: notice (no buttons) / whatswrong (3 buttons): different kinds and looks (comic scene / library photo); guess buttons in one lesson only. Neither is the STORY TIME card look.
- Styles levels / teachback; first Try it dictation / tiles; Try orders dictation-organizer-edit / tiles-write-edit (different); Who's right in .02 only (1 of 2, not more than half); mis:true in neither.
- Same kind in both lessons: edit as the last Try it in both, organizer in both (Try 2 / learn 3). Kept on purpose: fixing real writing is the heart of mechanics. The bored-boy test (A6) decides; if it flags them, .03's edit moves to Try 1 and tiles to Try 3.

**Pattern check (PATTERNS.md, 2026-11-29):** reaches for the under-used kinds (write, organizer, edit) and styles (levels, teachback); no storymap, no barmodel, no move card, no 2-button re-ask of the hook, no plain table chart. Never ends with write.

## Which check question each part teaches
- .02 check 1 (comma after a tag that comes first): learn 1, Try 1 (he builds "asked,"), Try 3 (fix 1), Try 2 (tag-first column).
- .02 check 2 (comma inside the closing marks): learn 2 (the gap is inside), Try 2 (decoy with the comma outside), Try 3 (fix 4), Try 2 why.
- .02 check 3 (a question keeps ?, no comma): learn 3 Who's right, Try 1 (riddle?"), Try 2 (Who is ready?" Abba asked; decoy ?,"), Try 3 (fix 2).
- .03 check 1 (a short word in a title stays small): hook pay, learn 1, learn 2, Try 1 (+ why), Try 2.
- .03 check 2 (a title right before a name gets a capital; shul stays small): learn 3 (our rabbi / Rabbi Toledano), Try 3 (fix 1 Shul, fix 2 rabbi, why).
- .03 check 3 (a city name, not a plain place word or a short title word): learn 3 (a city / Chicago; plain place words), learn 1-2 (short words), Try 3 (Lake Roland).

## Plan review
Pending: one fresh reviewer (D1 step 3), with the step 5 brief, the read-aloud check and the capped list.

## Not decided here
- The four unfair check questions (.02 check 2; .03 check 1, check 2, re 2) need their text or choices changed in `src/CoreDataG5.html`, a shared file. By 4.2 that is its own small pull request, opened with the first lesson batch. The unit file cannot change them. If that pull request is held, the HOW boxes above still help, but the printed answers stay.
