# G2-LANG.MECH: Grade 2 capitals and letter commas (LANG.MECH.L03.02, .03), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... not so much judging. Every screen should look different."
**The one-line check for this unit:** a Grade 2 boy WRITES special names with capitals and puts the commas in a real letter's greeting and closing: he builds the sentence and the letter himself and fixes real mistakes in real writing.

**The unit:** the set the gate checks is `LANG.MECH.L03` = .02 (Big Names) and .03 (Dear and Love), both in `src/CoreDataG5.html` (BITE and LESSONS). Apostrophe Basics (L03.01) is in another system and is not part of this set. The boy's order (`src/CoreDataG.js`): .02 comes before L03.01, .03 after it, so .02 and .03 are not next to each other for him; the gate's id order puts them side by side, so every "different from the lesson before" rule is met between them.

**Check questions (Show me):** no generator; 3 fixed `check` items in each `LESSONS[id]` (+3 `re` retries). Read and judged fair:
- .02: (1) "Next week is ___." Shavuos / shavuos / shaVuos. (2) "Shimon's house is on ___." Park Heights Avenue / park heights avenue / Park heights avenue. (3) "Our family drove to Lakewood for Purim." Which word does NOT get a capital? family / Lakewood / Purim.
- .03: (1) "Dear Rabbi Gold" ... which mark comes next? a comma / a period / a question mark. (2) Where does the comma go in a closing? after the closing / before the closing / under your name. (3) Writing to Zeidy, which closing is right? Your grandson, / Your Grandson, / Your grandson.
- The lessons never reuse these exact sentences.

**Kit:** `dictation`, `organizer`, `label`, `findall`, `sort`, `order` are live. `edit` (tap the wrong word in a real text and fix it, KIT-WISHLIST line 8) is in its kit pull request (#761), so each lesson's edit screen is **WAITING-KIT**: the lessons are built and shipped with three Try its, and the edit screen is added as Try 4 when `edit` is DONE.

## The lessons

| | **LANG.MECH.L03.02: Big Names** | **LANG.MECH.L03.03: Dear and Love** |
|---|---|---|
| **Skill** (L.2.2a / L.2.2b) | Capitals for holidays, places and the special name of a thing; every big word in a place name; plain words stay small | A comma after the greeting (Dear + name) and after the closing; only the first word of a closing gets a capital; the name goes under the closing, no comma |
| **What a person with this skill does** | Reads his own writing, spots each special name, gives it (every big word of it) a capital, and leaves plain words small | Writes a real letter: greeting with a comma, the message, a closing with a comma, then signs underneath |
| **Method** | I do (the two-column picture: plain word / special name), we do (sort with How showing; Who's right about every big word), you do (he builds the sentence from what he hears; he builds the chart; he finds the names in a postcard). Retrieval: names of people get capitals (Gr 1, LANG.MECH.L02.02) | I do (a real letter picture with its parts), we do (he labels where the commas live), you do (he builds a greeting and a closing from what he hears, finds the lines that need a comma, puts a letter in order). Retrieval: Big Names (Zeidy, Rabbi Gold get capitals) and the parts of a friendly letter (WRIT.PARA.L03.15) |
| **Style** | `discover`: he sees names and plain words side by side, finds the pattern, then the rule gets its name | `workshop`: he makes a real thank-you letter to Zeidy, then fixes one |
| **Setting** | Zeidy's postcard from Eretz Yisroel before Sukkos | Yaakov writes a thank-you letter to Zeidy for a new sefer |
| **Hook** | kind `whatswrong`, look: Zeidy's postcard (scene card): "we are in jerusalem for sukkos! love, zeidy". No buttons. t: "A postcard came from *Zeidy* in Eretz Yisroel." q: "Some words look wrong. Which ones?" Pay: "*Jerusalem* and *Sukkos* are special names. They get capitals." | kind `puzzle`, look: a tiny letter with no commas (tiles picture: Dear Zeidy / Thank you for the sefer. / Love / Yaakov). No buttons. t: "Yaakov wrote to *Zeidy*. Two little marks are missing." q: "Where do they go?" Pay: "A *comma* after Dear Zeidy, and one after Love." |
| **Learn 1** | Picture (table): Plain word / Special name: holiday → Pesach; city → Baltimore; street → Park Heights Avenue; juice → Sunny Day juice. t: "A *special name* gets a capital. A plain word does not." | Picture + act `label` (pic letter, words: greeting "Dear Zeidy,", body "Thank you for the new sefer.", closing "Your grandson,", name "Yaakov"; spots greeting, closing, name, each with a tell: "A greeting ends with a comma." / "A closing ends with a comma." / "Your name goes under it. No comma."). t: "A letter has a *greeting* and a *closing*." Say: "Put each label on its part of the letter." |
| **Learn 2** | Act `sort` (bins: Special name / Plain word): Pesach, holiday, Baltimore, city, Lakewood, street. t: "Names of people get capitals. So do *Yom Tov* and places!" (retrieval). Say: "Sort each word: special name or plain word." How: "A special name is one exact one." / "A plain word is any one." | Picture (tiles): "Your grandson," and "With love," with the first word lit. t: "Only the *first word* of a closing gets a capital." |
| **Learn 3** | Who's right? "Shimon lives on Park Heights Avenue. How do you write it?" Moshe: "Park heights avenue". Refoel: "Park Heights Avenue". a: Refoel. Why: "*Every big word* in a place name gets a capital." | Act `sort` (bins: Gets a comma / No comma): "Dear Bubby", "With love", "Yaakov", "Thank you for the cake." t: "The greeting and the closing end with a *comma*." Say: "Sort each line of the letter." How: "Greeting or closing? It gets a comma." / "Your name and the message do not." |
| **Learn 4** | Move: t: "Special names stand *tall*." m move: "Hear a special name? Stand up tall like a capital. Plain word? Sit down." | Move: t: "Dear and a name, then a *comma*." m move: "Say Dear Zeidy. Draw a comma in the air: a little tail down!" |
| **Try 1** | `dictation`: hear "We went to Lakewood for Purim." Tiles: We, went, to, Lakewood, for, Purim. Extra: lakewood, purim. Say: "Build the sentence you hear." How: steps: "Listen again." / "Special names get a capital." / "End with a period." | `findall`: Yaakov's new letter, one line per tile (Dear Bubby / Thank you for the cake. / We ate it on Shabbos. / With love / Yaakov). Find: Dear Bubby, With love. findSay "line that needs a comma". Say: "Tap each line that needs a comma." How: "Look for the greeting and the closing." / "Your name never gets a comma." |
| **Try 2** | `organizer` compare (the whole screen): cols Plain word / Special name; rows 🎉 a Yom Tov, 🏙️ a city, 🛣️ a street, 🧃 a juice; cards holiday, Sukkos, city, Jerusalem, street, Main Street, juice, Sunny Day juice; show row 0; extra sukkos. Say: "Build Zeidy's chart: each word in its box." How: "Plain word on the left." / "Its special name, with capitals, on the right." | `dictation`: hear "Dear Rabbi Gold,". Tiles: Dear, Rabbi, Gold, (with its comma). Extra: Gold (no comma), dear. Say: "Build the greeting you hear." How: "Dear first, with a capital." / "The comma goes right after the name." |
| **Try 3** | `findall`: Zeidy's postcard as word tiles: are, in, jerusalem, for, sukkos, the, kosel. Find: jerusalem, sukkos, kosel. findSay "word that needs a capital". Say: "Tap every word that needs a capital." How: "Is it one exact place, or a Yom Tov?" / "Then it is a special name." | `order`: put Yaakov's letter in order: Dear Zeidy, / Thank you for the sefer. / Your grandson, / Yaakov. Say: "Put Yaakov's letter in order, top to bottom." How: "Greeting first, your name last." |
| **Try 4** | WAITING-KIT `edit`: "On sukkos we go to the kosel in jerusalem." fix: sukkos → Sukkos, kosel → Kosel, jerusalem → Jerusalem | WAITING-KIT `edit`: "Dear Zeidy / Thank you for the sefer. / Your Grandson / Yaakov" fix: Zeidy → Zeidy,; Grandson → grandson, |
| **Done** | "Special names get *capitals*: Yom Tov, places, things." | "A *comma* after Dear and a name, and after the closing." |
| **Real making** (A4) | dictation, organizer (+ edit when DONE): 2 now, 3 then | label, dictation (+ edit when DONE): 2 now, 3 then. Hands-on learn cards: label, sort (2 of 4) |
| **Judging screens** | 1 (Who's right: every big word) | 0 |
| **Song or move** | move (stand tall for a special name) | move (draw a comma in the air) |
| **New words** (at most 2) | *special name* (taught with the table) | *greeting*, *closing* (taught with the letter picture) |

Names: Zeidy, Bubby, Shimon, Moshe, Refoel, Yaakov, Ari, Eli, Rabbi Gold. Places: Jerusalem, the Kosel, Lakewood, Baltimore, Park Heights Avenue.

## Checks
- **Read-aloud (Grade 2 reading alone):** postcard, Eretz Yisroel, Jerusalem, Kosel, Sukkos (frum everyday words, read aloud); "special name", "greeting", "closing" taught with pictures; "sefer", "talmid" not used except sefer (everyday). No school words; no word-parts; sentences 10 words or fewer; says 12 or fewer, each starting with an action word, never a question.
- **Capped list:** hop none; tiles none (dictation is building a heard sentence, not answer tiles); order strip once, in .03 only (1 of 2 lessons; it is the real order of a letter); sort once (.02 learn 2), no match; storymap and barmodel (capped now) not used; hook buttons none in either lesson.
- **Across the unit (id order):** styles discover / workshop; hooks whatswrong / puzzle (looks: postcard / bare letter); first Try it dictation / findall; Try orders dictation-organizer-findall / findall-dictation-order (different); Who's right in .02 only (1 of 2, never two in a row); sort once in each lesson, no match.

## Which check question each part teaches
- .02 (1) Shavuos: learn 1 (Pesach), learn 2 sort, Try 1 (Purim), Try 2 (Sukkos), Try 3 (sukkos fixed). (2) Park Heights Avenue: learn 1, learn 3 (every big word), Try 2 (Main Street). (3) family stays small: learn 1 (plain words), learn 2 (holiday, city, street stay small), Try 2 (plain-word column).
- .03 (1) comma after Dear Rabbi Gold: hook pay, learn 1 label tells, Try 2 (he builds "Dear Rabbi Gold,"). (2) comma after the closing: learn 1 label tell, learn 3 sort, Try 1 (With love needs a comma). (3) Your grandson,: learn 2 (first word only, picture), Try 3 (Your grandson, in order), Try 4 edit when DONE.

## Plan review (fresh reviewer, round 1) and what was built
Gate: would pass. REQUIRED points and fixes (the table above is the first draft; the lesson data is the truth):
1. .02 Who's right printed the answer and copied check 2 (Shimon, Park Heights Avenue) → "How do you write the name of Dovid's *street*?" Moshe "Old court road" / Refoel "Old Court Road".
2. .03 dictation "Dear Rabbi Gold," was check 1's answer and thin → "Dear Bubby and Zeidy," (4 tiles, extras Zeidy without its comma, dear); the How no longer names the mark ("A greeting ends with a little mark").
3. .02 dictation was nearly check 3 → "In Toronto we ate latkes on Chanukah." (extras toronto, chanukah.).
4. .02 hook pay missed we/love/zeidy → a little brother's postcard: "Bubby took us to monsey for shavuos!" (only Monsey and Shavuos are wrong).
5. "Yom Tov" was taught as a name → "So do names of *holidays* and places!"; done: "Names of holidays, places and things get *capitals*."
6. .02 sort cards showed the capitals → all in small letters (purim, holiday, toronto, city, ohio, state): he sorts by meaning.
7. .02 chart decoy was on the filled row → decoy "Elm street" on the empty street row.
8. Retry 2 (Maryland) was untaught → a state row in learn 1 (Maryland) and in the chart (New Jersey), and ohio in the sort.
9. .03 "Your grandson," was never his choice → the order strip has the decoy "Your Grandson,"; story "One closing is wrong."
10. .03 findall repeated the sort → .03 has no findall now.
11. .03 retrieval was from a later lesson → retrieval is Big Names (.02, earlier for the boy): Zeidy, Rabbi Cohen, Bubby get capitals.
12. The two lessons felt alike → .03 Try it is order, dictation, write (he writes the message line of a real thank-you letter: thank + game, capital and period checked); .02 Try it is dictation, organizer, findall. First Try it kinds differ (dictation / order).
Optional taken: plain How words ("names just one: Baltimore" / "names any one: a city"); the findall text is in `story:`; the move lists 6 words to react to; a 4th label spot (the message) so the last label never places itself; the letter has a date (Sunday).

Built (CoreDataG5.html): .02 learn table / sort / Who's right / move; Try dictation / organizer / findall (+ edit WAITING-KIT). .03 learn label / picture / sort / move; Try order / dictation / write (+ edit WAITING-KIT). Real making: .02 dictation, organizer; .03 label, dictation, write. Judging: .02 one (Who's right), .03 none.

## Lesson review round 1 (fresh strict reviewer) and fixes
Scores .02: 4 4 4 3 3 4 4 **1** 5 4 3, fun 3 (wrong key). .03: **2** 4 3 3 3 4 4 4 5 3 4, fun 3.
REQUIRED and fixed:
- .02 Try 3: "we" starts the sentence, so "every word that needs a capital" had a wrong key → the line starts with a capital and the task is "Tap every word of a special name": "We got sunny day juice on main street." (find sunny, day, main, street; juice stays small). This also teaches "things" and breaks the "went to [place] for [Yom Tov]" pattern (optional 3, 4).
- .02 Try 2: the plain-word cards matched the row labels → plain words are filled in (rows are pictures only) and he puts each special name next to its plain word; decoys Elm street and jerusalem.
- .03 Try it did not practise commas → Try 1 order has comma decoys ("With love" without its comma, "Dear, Uncle Shlomo"); Try 2 dictation builds a closing, "Your loving grandson," (extras grandson without the comma, Grandson,). Try 3 write stays: he writes a real line of his own letter.
- .03 the same letter three times → the label letter is to Bubby (a warm hat), Try 1 is Avi's letter to Uncle Shlomo (a siddur).
- .03 Try 3 had the instruction twice → the top line is the story ("Bubby and Zeidy sent you a new game."), the orange line the one instruction.
Optional taken: the hook postcard is one line (the question shows on a Chromebook); the move says "Say each word"; the label's body is called "the body" in its tell; learn 2 shows ❌ Your Grandson, beside ✅ Your grandson,.

## Lesson review round 2 (a new fresh reviewer) and fixes
No wrong answer key. Scores .02: 4 4 4 4 4 4 5 4 4 4 3, fun 3. .03: 3 4 4 3 4 4 5 5 5 4 3, fun 3.
REQUIRED and fixed:
1. .03 Try 3 (write) never asked for a comma → replaced by `findall` on a new letter (Dovid to Rabbi Katz): "Tap each line that needs a comma." (Dear Rabbi Katz, With thanks; not the message, "Thank you!", or the name). .03 learn 3 is now a guided `cloze` "With love___" (, . ?) so the learn sort and the find screen are not the same job. Real making in .03: label, dictation (the edit screen joins when the kit is DONE).
2. .03 Try 2 How line 1 helps alone now: "Only the first word gets a capital."
3. .02 Show me 1 showed a July calendar for Shavuos: the shared keyword picture for calendar/week/month/year (src/Pictures.html) is now 🗓️ (no date on it) instead of 📅 (which shows July 17), for every lesson.
4. .02 learn 1 table's last row sat under the Next bar → the street row is gone (street is taught by Who's right and the chart), so "Sunny Day juice" shows.
Optional taken: the chart's How line 1 is "Find a special name for each plain word."

## Lesson review round 3 (a new fresh reviewer, the last round)
No wrong answer key; nothing below 3. REQUIRED and fixed: .02 Show me 3 and retry 3 printed their answer (only the right word was capitalized / small) → both now show every word in small letters ("our family drove to lakewood for purim." Which word stays small? / Which word needs a capital? jerusalem, city, street); .02 done line said all names of things get capitals → "*Special names* of holidays, places and things get capitals." Optional taken: .03 learn 3 card no longer says "comma" above the question ("ends with the same mark as the *greeting*"); .02 find-all uses a new brand (crunchy time pretzels) so he applies the rule instead of copying learn 1.
| # | Point | .02 R1 | R2 | R3 | .03 R1 | R2 | R3 |
|---|---|---|---|---|---|---|---|
| 1 | Goal | 4 | 4 | 4 | 2 | 3 | 4 |
| 2 | Method | 4 | 4 | 4 | 4 | 4 | 4 |
| 3 | Progression | 4 | 4 | 4 | 3 | 4 | 4 |
| 4 | Thinking | 3 | 4 | 4 | 3 | 3 | 3 |
| 5 | Mistakes used well | 3 | 4 | 4 | 3 | 4 | 4 |
| 6 | Age fit and supports | 4 | 4 | 4 | 4 | 4 | 4 |
| 7 | Taught then asked | 4 | 5 | 5 | 4 | 5 | 5 |
| 8 | Correct and clear | 1 | 4 | 3 → fixed | 4 | 5 | 4 |
| 9 | Warm | 5 | 4 | 4 | 5 | 5 | 5 |
| 10 | Variety and real making | 4 | 4 | 4 | 3 | 4 | 3 |
| 11 | Visuals | 3 | 3 | 3 | 4 | 3 | 4 |
| | Fun | 3 | 3 | 3 | 3 | 3 | 3 |

## Bored-boy test (A6) and fixes
Shared items found: find-all as the third Try it in both lessons (and in NUM, OPS, USE); dictation in both (and USE); grandparents in every setting; Dovid in both lessons, Avi in math too; one rule repeated 3+ times in help boxes; .03 bridged to "Proper Names". Fixed: .03 Try order is now find-all, order, dictation (no shared last screen; first Try it differs from .02's dictation); the .02 postcard is a family trip (no Bubby), the .03 label letter goes to a cousin (Dovid, "Your cousin,"), the order letter is Shmuli's, the find-all letter Moshe's, the Who's right street Nosson's; the chart's How no longer repeats "every big word"; .03's bridge is Big Names (LANG.MECH.L03.02). Kept: dictation in both (building the heard sentence IS writing capitals and commas); the app's own screen order.

## WAITING-KIT screens added (kit `edit` live, #761) and the find-all fix live (#764)
- .02 Try 4 `edit`: "On purim we drove to chicago on bay street." He fixes Purim, Chicago, Bay, Street (choices are the all-capitals spelling; each fix shows its rule).
- .03 Try 4 `edit`: Ari's letter to Uncle Eli: "Dear Uncle Eli Thank you for the book. Your Nephew Ari" → Eli, and nephew, (choices Eli. / Eli? and Nephew, / nephew.).
- Real making now: .02 dictation, organizer, edit; .03 label, dictation, edit. Played again at both sizes: mastered, 0 page errors; the find-all screens no longer show their answers. These two screens were added after review round 3 (A9: no 4th round); I checked their keys myself.
- Known small: the edit kit has no line breaks, so on a phone Ari's letter reads as one run of words.
