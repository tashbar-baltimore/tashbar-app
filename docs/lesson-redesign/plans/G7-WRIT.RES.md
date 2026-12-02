# G7-WRIT.RES: Grade 7 research (WRIT.RES.L08.01-.04), Round 2 unit plan (master prompt 5.1)

**What the HoS asked for, in his words:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**One-line check for this unit:** a Grade 7 boy does a small research project step by step: he asks a sharper question from each answer, turns it into sharp search words and opens the right result, takes notes in his own words from memory, and writes the source entry, each skill taught with a worked example and then used on a whole real case.

- **File:** `src/U_G7_WRIT_RES.html`. The Round 1 versions (`src/CoreDataW4819.html`) stay and are replaced. Reused from them: the Beacon's Rosh Hashanah honey report (How do bees make honey? Bees dry the nectar; they fan their wings; wax seals the cells), the three result-card kinds, the word swap / same shape / own words notes, the read-cover-write-check fix, and Hirsch's book and Ortiz's web page as model entries.
- **Cast:** the Beacon newsroom (Akiva, Eli, Gavriel, Yoni, Benny; Mr. Gross), as in Grade 6 research; Dovid, Shmuel, Nissim, Moshe, Raphael in single screens. The sources are practice sources made up for these lessons.
- **The spine:** every I-do card works on the honey report, so the four skills read as one project (question, search, notes, entry). The we-do and you-do screens use other topics: challah dough, steam trains, a harbor pilot, salt on icy roads, the ice house, Tom Thumb, Akiva's steam train source list.
- **The ladder (boy's order, `src/SkillFlowData.js`):** WRIT.RES.L07.04 -> **.01** -> **.02** -> **.03** -> **.04**.
- **Flow:** all four `flow:'explicit'` (review, I do ending in a teach-it-back, we do with the steps showing, you do with the big moment, check). No puzzle-first lesson.
- **Unit rules kept in view:** "Who's right?" in .02 and .04 (not in a row); one "What's wrong?" opening (.03); the reading organizer as an activity in one lesson (.01, the question chain); "write" as the last Try it in one lesson (.03); at most 2 card-in-a-slot screens per lesson.

## Bridges (honest: the skill each lesson really stands on)
- **.01 -> WRIT.RES.L07.01 (Narrow the Question), not L07.04.** A sharper question is a narrower question: a how or why question, the right size, that a source can answer. That is exactly L07.01's three tests. L07.04 (notes to outline) comes right before .01 in the boy's order but is not used: no outline is built or read. The review is Yoni's plan fixed by the three tests (too big, yes or no, no book could know).
- **.02 -> WRIT.RES.L08.01 (Follow-Up Questions), not WRIT.PARA.L08.02.** The search words come straight from the sharper question (Eli's "How do bees fan the nectar?" becomes "honey bees fan nectar wings"), so the search stands on asking it. WRIT.PARA.L08.02 (the Round 1 bridge) is a paragraph skill the search never uses. The review: from Eli's answer, tap the sharper question he will search.
- **.03 -> WRIT.RES.L07.02 (Quote or Paraphrase?), not .02.** Taking notes in his own words is paraphrasing done right (no word swap, no same shape); searching is not part of it. The review: Mr. Haddad's plain fact is paraphrased, not quoted.
- **.04 -> WRIT.RES.L07.03 (Credit the Source), not .03.** A source entry is full credit written out at the end: it names the author and the title, as a signal phrase does, plus the publisher or site and the date. Own-words notes are not used. The review: the signal phrase that gives full credit (title and author), not vague credit.

## Check questions (read before planning; fixed lists in src/CoreDataW4819.html, first choice right, shown shuffled)
- **.01:** "Why do trees stop making the green coloring in the fall?" after that answer: sharper question. "Do fall days have less sunlight?" after "Fall days have less sunlight.": already answered. Order Gavriel's chain: question, answer, sharper question, answer.
- **.02:** "shofar blower lips sound" for "How does a shofar make its sound?": sharp search words. "Sponsored: Bright Candle Company. Beeswax candles ..." for "How do bees make wax?": an ad. Order the smart search: he writes his question, picks its key words, reads each result card, opens the best one.
- **.03:** Gavriel's leaf note (a few words changed, the page's order): word swap. Eli's note (new words, new order): own words. Order the fix: reads the page twice, covers it, writes what he remembers, uncovers it and checks.
- **.04:** "Rubin, Moshe. Colors of the Forest. Pine Hill Press, 2017.": correct entry. Park's web page entry with no date: missing a part. Order Park's web page entry: author, "title," site, date.
- **Fairness:** each has one defensible answer once taught. The labels are taught word for word and kept apart (sharper question / already answered / off the track; sharp search words / too wide / two meanings; open it / an ad / off my question; own words / word swap / same shape; correct entry / missing a part / out of order). The ad card is also about candles, not wax-making; the lesson teaches the order of the test (look for "Sponsored" first: an ad, even when it seems on topic; then ask "is it about my question?"), so "an ad" is the one answer. The book title in .04 check 1 has no italics (the screen cannot show them); the lessons teach "a book title has no quotation marks; a web page title does", never italics, so the entry is correct. No lesson screen prints a check answer: the lessons use bees, challah, steam trains, a harbor pilot, salt, beavers, the ice house and Tom Thumb; the checks use leaves, a shofar and wax. **No check question changed** (no BANK_ALL block). **Help boxes:** all 12 get their own box (unit file `HOW`), 2-3 steps and a worked example on other words; the examples for the "which kind" checks show a different kind than the right answer.

## WRIT.RES.L08.01 Follow-Up Questions (style `build`)
- **SKILL:** I can ask a sharper question from each answer.
- **BUILDS ON:** WRIT.RES.L07.01 (Narrow the Question), reason above.
- **READY WHEN:** he finds the new word in an answer and asks how or why about it, tells a sharper question from one already answered and one off the track, and builds a question chain in order: question, answer, sharper question, answer.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`predict`, honeycomb photo) | "How do bees make honey?" The book: "Bees dry the nectar." What should Akiva ask next? -> a *sharper question*. | The question of the lesson. | 1 |
| 2 | Try it 1, REVIEW (edit) | Yoni's plan: "insects" (too big) -> honey bees, "Do" (yes or no) -> How do, "3000?" (no book could know) -> summer?. | Pulls L07.01's three tests. | (bridge) |
| 3 | I do 1 (drawn chain) | Akiva's chain: main question -> answer -> sharper question -> answer -> sharper question, the new word in each answer. | The chain, step by step (check 3). | 3 |
| 4 | I do 2 (table) | After "Bees dry the nectar in the hive.": How do bees dry...? sharper; Do bees dry...? already answered; Why do bees sting? off the track. | The three labels with their reasons. | 1, 2 |
| 5 | I do 3 (sort, with help) | Yoni's answer on wax: six questions into the three bins (the How box shows each test). | Tells the three apart with help. | 1, 2 |
| 6 | Teach it back (write) | His chavrusa asked "Do bees dry the nectar?": already answered; ask how or why about "dry". | Says check 2's mistake and its fix. | 2 |
| 7 | Try it 2, WE DO (write, challah dough photo) | "Yeast makes gas bubbles in the dough.": he writes the next sharper question, the three steps showing (the new word, how or why, stay on the question). | Makes the sharper question himself. | 1 |
| 8 | Try it 3, BIG MOMENT (organizer chain, steam engine photo) | "How did steam trains move?": answer, sharper question, answer, sharper question in the boxes; "Did coal fires boil the water?" (already answered) and "Why do trains blow a whistle?" (off the track) fit nowhere. | A whole question chain on a new topic. | 1, 2, 3 |
| 9 | Show me, Done | | | |

## WRIT.RES.L08.02 Search Smart (style `workshop`)
- **SKILL:** I can pick sharp search words and the right result.
- **BUILDS ON:** WRIT.RES.L08.01 (Follow-Up Questions), reason above.
- **READY WHEN:** he turns a question into sharp search words (key words, one exact word, a word with two meanings pinned), tells them from too wide and two meanings, reads each result card (Sponsored: an ad; not about the question: off my question; else open it) and does the four steps in order.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`challenge`, Chromebook keyboard photo) | Eli types "bees": millions of pages. How can he find the one he needs? | Why search words matter. | 3 |
| 2 | Try it 1, REVIEW (evidence, bees photo) | From "House bees fan their wings over the nectar." he taps the sharper question Eli will search (not the already answered or off-track one). | Pulls L08.01; the question he searches next. | (bridge) |
| 3 | I do 1 (table) | "How do bees fan the nectar?" -> cross out little words -> "honey bees fan nectar wings": sharp search words; "insects": too wide; "fan nectar": two meanings. | Step 2 and the three labels (check 1). | 1, 3 |
| 4 | Who's right? | "fan nectar" brought room fans: two meanings (Shmuel), not too wide (Nissim). | Keeps the two mistakes apart. | 1 |
| 5 | I do 2 (sort, with help, computer desk photo) | Eli's six result cards into open it / an ad / off my question; How: "Sponsored" first, then "about my question?". | Steps 3-4 and the card labels (check 2). | 2, 3 |
| 6 | Teach it back (write) | Chavrusa searched "animals" for "How do beavers build dams?": too wide; use the key words. | Says check 1's mistake and its fix. | 1 |
| 7 | Try it 2, WE DO (write, harbor photo) | "How do harbor pilots steer big ships?": he writes the search words, the steps showing (cross out, keep key words, pin "pilot"). | Makes sharp search words himself. | 1 |
| 8 | Try it 3, BIG MOMENT (edit) | Benny's search notes on salt and icy roads: "salt." -> "salt melt ice roads."; skipped the City Roads card -> opened; opened the Sponsored card -> skipped; read the Salt Water Taffy card -> skipped. | The whole smart search, words and cards, on one real case. | 1, 2, 3 |
| 9 | Show me, Done | | | |

## WRIT.RES.L08.03 No Copying (style `case`)
- **SKILL:** I can write notes in my own words from memory.
- **BUILDS ON:** WRIT.RES.L07.02 (Quote or Paraphrase?), reason above.
- **READY WHEN:** he tells own words (new words, new order) from a word swap (the page's sentence, a few words changed) and the same shape (new words, the page's order), and writes a note by the fix: read it twice, cover it, write what he remembers, uncover it and check (same meaning, his own shape, no three of its words in a row).

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`whatswrong`, boy checking sources photo) | "Bees fan their wings ..." -> Benny's "Bees flap their wings ...": one word changed, the rest kept: a *word swap*. | Why swapping is still copying. | 1 |
| 2 | Try it 1, REVIEW (cloze, water plant photo) | Mr. Haddad's "We test the water every day." is a plain fact, so Gavriel should paraphrase it. | Pulls L07.02. | (bridge) |
| 3 | I do 1 (table) | The page and Benny's three notes: word swap, same shape, own words (shape = the order of the parts). | The three labels on one example (checks 1, 2). | 1, 2 |
| 4 | I do 2 (drawn chain) | Benny's fix: He reads the page twice -> He covers it -> He writes what he remembers -> He uncovers it and checks. | The four steps in order (check 3). | 3 |
| 5 | I do 3 (sort, with help, honeycomb photo) | Six notes on "When the honey is dry, bees seal each cell with wax." into own words / word swap / same shape. | Tells the three apart with help. | 1, 2 |
| 6 | Teach it back (write) | His chavrusa keeps the page open and swaps words: read it twice, cover it, write, then check. | Says check 3's steps. | 3 |
| 7 | Try it 2, WE DO (combine) | The page: "Sawdust kept the ice frozen all summer." Akiva's memory notes "Ice lasted into August." + "Sawdust wrapped each block." joined with because (so flips the meaning). | Own shape, and the check step: same meaning. | 2, 3 |
| 8 | Try it 3, BIG MOMENT (write, Tom Thumb photo) | The museum page on Tom Thumb (1830, the belt, the horse won): he writes it his way, the four steps showing; three of its words in a row, or its sentence with words swapped, gets a tip. | A note from memory on a real page. | 1, 2, 3 |
| 9 | Show me, Done | | | |

## WRIT.RES.L08.04 Cite It (style `levels`)
- **SKILL:** I can write a source entry the standard way.
- **BUILDS ON:** WRIT.RES.L07.03 (Credit the Source), reason above.
- **READY WHEN:** he writes a book entry (author last name first, a comma, first name; title; publisher, year) and knows a web page entry (author; page title in quotation marks; site name, date), and names an entry correct, missing a part, or out of order.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`mystery`, library photo) | A reader wants Benny's book: what must Benny give him? -> a *source entry*, every part in order. | Why an entry. | 1 |
| 2 | Try it 1, REVIEW (cloze, study desk photo) | "___ explains that bees dry the nectar.": In his book The Busy Hive, Samuel Hirsch (not "A book about bees", "Someone online"). | Pulls L07.03: full credit names title and author. | (bridge) |
| 3 | I do 1 (drawn chain) | Benny's book entry: Hirsch, Samuel. -> The Busy Hive. -> Harbor Press, -> 2021.; every part in order: a *correct entry*. | The book parts and their order. | 1 |
| 4 | I do 2 (drawn chain) | Eli's web page entry: Ortiz, Daniel. -> "From Flower to Honey." -> Harborview Science Museum, -> 4 Mar. 2024. | The web parts and their order (check 3). | 2, 3 |
| 5 | Who's right? | "Samuel Hirsch. The Busy Hive. Harbor Press, 2021.": out of order (Moshe), not missing a part (Raphael). | Keeps the two mistakes apart. | 1 |
| 6 | Teach it back (write) | His chavrusa's web entry with no site name: missing a part; add the site. | Says check 2's mistake. | 2 |
| 7 | Try it 2, WE DO (write, freight train photo) | From three plain sentences about Rails of Baltimore he writes "Navon, Ezra. Rails of Baltimore. Patapsco Press, 2016.", the parts showing; the order and the backward name are checked. | Builds a book entry himself. | 1 |
| 8 | Try it 3, BIG MOMENT (edit) | Akiva's source list: "Ezra Navon." -> "Navon, Ezra." (two taps), "Patapsco Press." -> "Patapsco Press, 2016.", the web page entry gets its site, "Harbor Rail Museum,". | Fixes a real source list: out of order and missing parts. | 1, 2, 3 |
| 9 | Show me, Done | | | |

## Write screens: tested through the real checker
Fair answers pass; copying the prompt, mixed-up answers and the very mistake each lesson teaches against are refused (`rs/wt.js` on the builder's scratchpad, each sample run as the model through `OBK.err`; 92 samples, all right). Keys are phrases a right answer contains; traps catch each likely wrong answer.
- **.01 teach back** passes "It is already answered. Ask how bees dry the nectar.", "Already answered. Ask a how or why question about the new word."; refuses the prompt copied, "It is off the track", "It is a good question", "Ask what color the honey is", "already answered ... Ask why bees sting / how many bees live in a hive / how honey tastes".
- **.01 we do** passes "How do the gas bubbles make the dough rise?", "What keeps the gas bubbles inside the dough?", "Why does yeast make gas bubbles?"; refuses "Does yeast make gas bubbles?" (already answered), "Why does challah dough rise?" (the main question again), "What does yeast make?", "Why is challah braided?", "Why do bubbles fizz in soda?" (off the track).
- **.02 teach back** passes "It is too wide. Search beavers build dams."; refuses "two meanings", "it is fine", "wildlife", and "too wide. Search for beavers." (still one word).
- **.02 we do** passes "harbor pilots steer big ships", "pilots guide ships into port"; refuses the question copied (a soft note), "airplane pilots steer" (the other meaning), "harbor ships steer" (no "pilot"), one or two words.
- **.03 teach back** passes "Read it twice, then cover it. Write what you remember, then check.", "Do not look at the page while you write ..."; refuses "swap more words", "use a thesaurus", "keep looking at the page".
- **.03 big moment** passes four own-words notes ("A horse beat the steam engine Tom Thumb in 1830 ...", "Tom Thumb lost to the horse in 1830 when a belt came off during the race."); refuses the page copied, two word swaps (small steam train called, got ahead, strap slipped; tiny steam engine named, moved ahead), the task line copied, "Tom Thumb won" (wrong fact) and a note missing the race. Known strictness: "The horse won the race" is four of the page's words in a row, so it gets the three-in-a-row tip, as the lesson teaches.
- **.04 teach back** passes "missing a part: the site name", "He forgot the museum."; refuses "out of order", "missing the author", "add the year", "it is correct", "add the price", "the title needs quotation marks".
- **.04 we do** passes the entry with or without the last comma or period; refuses "Ezra Navon." (backward name), title first, no publisher, publisher before title, no year, and the labels copied (a soft note).

## Pictures
- **Used (all from the library):** honey-bees-on-yellow-comb, wpara3-honeycomb-dipper, core-math-meas0404-today, steam-engine-wheels-close (.01); chromebook-keyboard, bees-on-flower-pollen, desktop-computer-desk, baltimore-skyline (.02); w48-check-source, writ-res-g6-engineer-interview, wpara3-honeycomb-dipper, core-c45-p-tomthumb (.03); library-bookshelves-lamps, core-t-cover-m68, freight-train-cars (.04). The I-do cards carry drawn models (chains, tables).
- **Big moments with no picture:** the .02 and .04 edits and the .03 we-do combine: with a picture band the text sat under the bottom bar at 1366x768.
- **Pictures to order later (none ordered; the lessons ship with the best existing art):**
  1. `g7-res-search-screen` (WRIT.RES.L08.02, I do 2 and the edit, 1100x620): "A boy in a kippah at a school library computer, a friend beside him pointing at the screen; the screen shows a search page with five result cards drawn as plain gray bars and small picture squares, the top card with a small yellow tag; no letters or logos anywhere; warm afternoon light, bookshelves behind."
  2. `g7-res-cover-page` (WRIT.RES.L08.03, I do 2 and the big moment, 1100x620): "A boy in a kippah and sweater at a desk holds a sheet of paper face down over an open book with one hand and writes in a notebook with the other, eyes on his notebook; the book's text drawn as gray lines, no letters; a desk lamp; calm and focused."
  3. `g7-res-source-cards` (WRIT.RES.L08.04, the edit, 1100x440 wide): "A wide view of a wooden table with three index cards in a row, each with four short gray bars of different lengths in the same order, a stack of library books and a laptop showing a plain web page drawn as gray bars; no letters anywhere."
  4. `g7-res-salt-truck` (WRIT.RES.L08.02, the edit, 1100x440 wide): "A city salt truck spreading salt on a snowy Baltimore street of brick rowhouses at dusk, a father and boy in kippot watching from a porch; no writing on the truck."
