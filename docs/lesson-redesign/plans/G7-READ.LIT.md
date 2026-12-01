# G7-READ.LIT: Grade 7 literature (READ.LIT.L08), Round 2 unit plan (master prompt 5)

**What the HoS asked for, in his words:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**One-line check for batch 1:** a Grade 7 boy compares how two characters see one moment, then checks a story against a history of the same events, then shows how setting, choices and plot turn each other, each skill taught step by step on short real texts and used on a whole one.

- **File:** `src/U_G7_READ_LIT.html`. The older versions (.02 in the packs `KindsMore`/`ReadMore`; .09 in `src/CoreDataC68H1.html`; .10-.12 in `src/CoreDataC68H8.html`) stay and are replaced. Reused from them: Dovi's polio story and its history (`texts/C68/C68.POL.06`, `.04`: Mama and Tatty at the kitchen table, spring 1954, three shots, the lollipop and the Polio Pioneer button), the "gears" idea for .10.
- **Standards:** RL.7.6 (.02), RL.7.9 (.09), RL.7.3 (.10).
- **The ladder (boy's order, `src/SkillFlowData.js`):** READ.LIT.L07.01 -> READ.LIT.L08.01 (Theme Tracker: a theme from seed to fruit; a real skill id with no One Bite lesson) -> **.02** whose view -> **.09** story and history -> **.10** how the parts fit -> (batch 2) .11 suspense -> .12 theme with three proofs.
- **Flow:** all three `flow:'explicit'` (review, I do, we do, you do, check). No puzzle opening in batch 1 (Grades 6-8 may use one in up to half the unit; batch 2 may).
- **Facts kept the same on every screen:** polio history: about 58,000 Americans caught polio in 1952; the first shots of the test in April 1954; three shots for each child; a lollipop and a Polio Pioneer button; results on April 12, 1955 (check question). Spring is March, April and May.
- **Pictures (all from the library):** read-flu-counting-thunder, old-carpentry-workshop, snow-covered-cars-street, w48-bakery-friday-wide (NEW: a wide crop of w48-bakery-friday for the label screen, added to `art/` with its catalog row), w48-check-source, outdoor-swimming-pool, kitchen-white-fridge, calendar-page-dates, core-c45-b4-ch3-microfilm, core-w13-g3u4-opener, school-bus-drawing-side, neighborhood-rowhouses. The braiding boy in the bakery picture is cast member Tzvi Hirsch Gold (his family runs the bakery), so the label story names him.
- **Pictures to order later (none ordered; the lessons ship with the best existing art):** (1) `g7-lit-polio-line`: a 1954 school hallway, boys in 1950s clothes and kippot waiting in line for a shot, a man doctor in a white coat, one boy holding a lollipop and a round button (for .09 T2/T3, replacing calendar-page-dates and the microfilm picture). (2) `g7-lit-kitchen-note`: night, a 1950s kitchen table with a folded school note and a pen, a father and a boy in the doorway, no faces of women (for the .09 review, replacing kitchen-white-fridge). (3) `g7-lit-bus-wallet`: a boy standing by a bus driver, a brown wallet on the bus steps (for .10 T2).
- **Unit rules kept in view for batch 2 (.11, .12):** with 5 Round 2 lessons, the reading organizer may be in at most 2 lessons (it is in .09 only, so ONE more lesson may use it); "Who's right?" in at most 2 lessons and never two in a row (it is in .10, so .11 may NOT have one, .12 may); "write" as the LAST Try it in at most 1 lesson (none yet); at most half the unit may open with a puzzle instead of the proven order (none yet).

## Check questions (read before planning; fixed lists, the first choice right)
- **.02:** "Why does Yanky understand how Avromi feels?" (he remembers striking out three times last week) and "What does the reader know that Avromi does not know?" (that Yanky is thinking about his own bad game last week), both on the two-voice story "The Last Out"; "Which sentence best contrasts the two boys' views of the rain at the START?" (Yaakov sees the rain as ruining his day; Eli sees it as a present), on "The Rainy Sunday" (a long passage, about 230 words).
- **.09:** History 1916 / story "Shloimy's street was silent" -> what the story adds (feelings and daily life); history April 12, 1955 / story "That winter" -> what the author did (he changed the date: he must know April is spring, not winter); why an author writes fiction about a real event (to make readers feel what it was like).
- **.10:** the rockslide on the wedding day (the setting shapes the problem); Yaakov tells the coach and is benched (a choice changes the plot); Ari laughs at the new boy, then defends him (the plot changes the character). The distractor "a cliffhanger" is not taught here (it is .11); a boy who knows the three links rules it out.
- **Fairness:** every check question has one defensible answer and nothing on the lesson screens prints it as the answer to that item. One was unfair and is fixed in the unit file: .09 check 2 now asks what the author did *with the date* (see the end of this plan). The two long .02 passages are shown by the check as before (a story card he opens). **Help boxes:** every one of the 9 check questions gets its own "How to do it" box (unit file `HOW`; for .02 also under the long key "question || first 60 letters of the story", so the old pack boxes never win): 2-3 steps and a worked example on other words, never naming the answer.

## READ.LIT.L08.02 Whose View? (style `build`)
- **SKILL:** I can contrast how two characters see one event.
- **BUILDS ON:** READ.LIT.L08.01 (Theme Tracker: follow a theme from the start, through the middle, to the lesson).
- **READY WHEN:** for a two-voice story he names how each character sees the moment and the reason in that character's own past, joins the two views in one contrast sentence ("A sees it as ..., but B sees it as ..."), and finds what the reader knows that a character does not (a thought the other boy never hears).

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`notice`, read-flu-counting-thunder) | "Thunder booms on Friday night. Two brothers watch the same storm." Do both see it the same way? -> "Each boy has his own *point of view*." | One moment, two people: the idea of a point of view before any words. | 3 |
| 2 | Try it 1, REVIEW (storymap, old-carpentry-workshop) | Naftali's shtender (the Theme Tracker story): seed at the start, how it grows in the middle, the theme. Extras: "Naftali likes wood." | Pulls the bridge skill: track a theme through a story. | (bridge) |
| 3 | I do 1 (table model) | Yossi (8) and Dani (11) in the storm: sees it as a danger / a fun game; reason: lightning hit his tree last summer / Abba taught him to count the booms. | Step 1 and 2 of the skill: each view, and its reason in his past (check 1 asks exactly for the reason). | 1, 3 |
| 4 | I do 2 (tiles model) | "Yossi sees the storm as a danger, / but / Dani sees it as a game." | Step 3: the contrast sentence, the form of check 3. | 3 |
| 5 | I do 3 (table model + evidence) | Who hears Yossi's thought "Dani must not see me shake"? Dani: no; the reader: yes. Then Shmuly's siyum speech (SHMULY / AVI lines): tap the thought only the reader hears ("I thought of last year, when I froze in my own speech."). | What the reader knows that a character does not (check 2), first shown, then tried once with the model on screen. | 2 |
| 6 | Teach it back (write) | Teach a chavrusa the steps: how each sees it, why (his past), join with but. | Says the whole method in his own words. | 1, 2, 3 |
| 7 | Try it 2, WE DO (combine, snow-covered-cars-street) | Pinny's snow day and Abba's Hatzolah night; both views are given; he joins them with the word that shows contrast. | The contrast sentence with the views given as help. | 3 |
| 8 | Try it 3, BIG MOMENT (label, w48-bakery-friday-wide) | Tzvi Hirsch's first challah for the line ("They must be impatient") and old Reb Chaim ("Crooked, like my first!"): he labels each view on a face and each reason below it on the real picture (men in a hurry, first challah, a sweet memory, his first braid). | The whole skill on a new text: two views, two reasons, on the scene itself (the "two thought bubbles" of the old lesson, now built). | 1, 3 |
| 9 | Show me, Done | "Find each *point of view* and its reason. *Contrast* them. Ask what the *reader* knows." | | |

## READ.LIT.L08.09 Story and History (style `workshop`)
- **SKILL:** I can compare a story and history of one event.
- **BUILDS ON:** READ.LIT.L08.02 (Whose View?: two views of one moment; the review uses Mama's and Tatty's views of the polio note).
- **READY WHEN:** he tells what only the history gives (dates, numbers, real names) from what a story adds (feelings and daily life); checks a fact in a story against the history, including a story's season against the history's month (April is spring, not winter), and says kept or changed; and says why an author writes fiction about a real event (to make readers feel what it was like).

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`puzzle`, w48-check-source) | Two texts about polio in 1954, a story and a history: which shows how a boy felt? -> "The *story*! A *history* gives facts." | The two kinds of text, side by side. | 1 |
| 2 | Try it 1, REVIEW (combine, kitchen-white-fridge) | Spring 1954, the note about the shot: Mama "What if it is not safe?", Tatty "If it is safe, why say no?" He joins the two views. | Pulls the bridge skill (contrast two views) in Dovi's story, the story this lesson checks. | (bridge) |
| 3 | I do 1 (table model) | The history gives: a date and a number (1952, about 58,000), real names (Dr. Jonas Salk). The story adds: feelings ("I cried all the way home"), daily life ("Camp sent everyone home early"). | The exact words of check 1: a story adds *feelings and daily life*. | 1 |
| 4 | I do 2 (table model) | Line up the times: spring is March, April and May. History "first shots: April 1954" / Dovi's story "That spring..." -> April is spring: kept. History "three shots each" / Eli's story "one shot" -> one is not three: changed. | The kept-or-changed check, with a month turned into a season (the step check 2 needs). | 2 |
| 5 | I do 3 (pool picture + cloze) | A history counts the sick; a story lets you live one boy's summer. He completes: an author writes fiction about a real event to make readers ___ (feel what it was like / skip the hard facts / forget the history). | Why fiction about real events (check 3). | 3 |
| 6 | Teach it back (write) | Teach a chavrusa to check a story against the history. | Says the method: find the facts, line up the times, kept or changed. | 1, 2 |
| 7 | Try it 2, WE DO (write, calendar-page-dates) | History: a lollipop and a button; Yehuda's story: a nurse gave him a lollipop and a Polio Pioneer button. He writes what the author did with that fact (kept it). The prompt never says "kept", so copying it does not pass. | One fact, checked and named in his own words. | 2 |
| 8 | Try it 3, BIG MOMENT (organizer compare, core-c45-b4-ch3-microfilm) | Yehuda's story ("One snowy February day, Yehuda got his first shot. His knees shook. He got three shots in all.") against the history. He builds the chart: the history, the story, and in the middle his check, row by row. The "how many shots" row is filled in as the example; he fills "the first shot" (April 1954 / "one snowy February day" / changed: February is winter) and "how it felt" (not told / "His knees shook." / added by the story). | The whole skill as one tool: kept, changed and added, on one text. | 1, 2 |
| 9 | Show me, Done | "A *history* gives facts. A *story* adds feelings and daily life. Check each fact: *kept* or *changed*?" | | |

## READ.LIT.L08.10 How the Parts Fit (style `teachback`)
- **SKILL:** I can show how setting, choices and plot connect.
- **BUILDS ON:** READ.LIT.L08.09 (Story and History: the review asks what a story adds to a history).
- **READY WHEN:** he names each of three links and proves it with its test: the setting shapes the problem (move the story: is the problem gone?), a choice changes the plot (what if he chose the other way?), the plot changes the character (compare him at the start and the end).

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`riddle`, core-w13-g3u4-opener) | "Turn one gear, and the others turn too." Which parts of a story turn each other? -> setting, choices, plot; "Each link has a test." | The big idea: the parts move each other. | all |
| 2 | Try it 1, REVIEW (write, outdoor-swimming-pool) | History: about 58,000 caught polio in 1952; story: Yehuda at the pool fence, missing his friends. He writes what the story adds (keys: a feeling word and a daily-life word; copying the story does not pass; the number is caught with a tip). | Pulls the bridge skill in his own words. | (bridge) |
| 3 | I do 1 (organizer chain model) | Ben Gurion Airport, packed on Erev Pesach -> so -> Moshe Chaim loses his family in the crowd. "Test it: move the story." | Link 1, the exact words of check 1, with its test. | 1 |
| 4 | I do 2 (table model) | He chooses the help desk, they call Abba / What if he ran around? Still lost. He ran ahead; now he holds his brother's hand / Start and end: he changed. | Links 2 and 3 in the same story, each with its test. | 2, 3 |
| 5 | Who's right? | Shy Yehoshua shows his cousins the city; by Sukkos he talks to everyone. Pinchas: the plot changes the character; Ezra: the setting shapes the problem. | Tells link 3 from link 1 (the mix-up the check tests). | 3 |
| 6 | Teach it back (write) | One test for each link, for a chavrusa who mixes them up. | The three tests in his own words. | 1, 2, 3 |
| 7 | Try it 2, WE DO (combine, school-bus-drawing-side) | Binyamin gives his bus seat to an old man, so he stands by the driver and finds a lost wallet. He joins the choice to what it led to (so / but / because / although); the help asks the what-if test. | Link 2 with help showing. | 2 |
| 8 | Try it 3, BIG MOMENT (storymap, neighborhood-rowhouses) | Shimmy's rowhouse shares a thin wall; his bar mitzvah practice wakes the Levys' baby; he chooses the shul basement and meets Reb Sender; he hated practice and now loves it. He puts each part of the whole story on its link (extra: "The Levys have a new baby."). | All three links, kept apart, in one whole story. | 1, 2, 3 |
| 9 | Show me, Done | "The *setting* shapes the problem. A *choice* changes the plot. The *plot* changes the character." | | |

## Decisions and what was tried
- **.02 big moment:** a label on the real bakery picture. The full picture (4:3) put the pins under the Chromebook's bottom bar, so a wide crop (`w48-bakery-friday-wide`, 800x450) was added to the library, the story band was cut to one line and the labels to one row; at 1366x768 every pin is now above the bar.
- **Timelines were tried and dropped** (.09 seasons, .10 the gear chain): the timeline kit stands its cards in one tall column, so at 1366x768 the cards sat below the bottom bar. .09 now checks one fact in writing (we do) and builds the compare chart (you do); .10 joins the choice link (we do) and maps the whole story (you do).
- **Only one reading organizer in batch 1** (.09): with 3 Round 2 lessons in the set, the gate allows it in one; a cause chain organizer for .10 waits (batch 2 may use one organizer in .11 or .12).

## Changes after the independent review (batch 1)
- **.02 label:** the reasons cannot be swapped any more ("his very first try" for Tzvi Hirsch, "a braid long ago" for Reb Chaim); views "impatient men", "sweet memory"; Reb Chaim's reason pin moved under his white beard; the story says "The men in line must be impatient." **.02 help box** for "Why does Yanky understand how Avromi feels?": step 2 is now "Find a line where he thinks, not speaks. What is it about?" (both keys).
- **.09 check 2 fixed (unfair):** "What did the story author do?" let a boy defend "he kept the fact" (the vaccine working is kept). The question lives in `src/CoreDataC68H1.html` (not a pack); the unit file now rewrites it in BANK_ALL to "... What did the story author do with the date?" (the shared file is unchanged), and its help box uses the new text.
- **.09:** learn 1 starts "Step 1:"; learn 3 is now a choice between two true fact lines and Gedalya's line ("Which line lets you feel what that polio summer was like?"), not a cloze that repeats check 3; the teach-back keys no longer pass on the prompt's own words ("history", "check"); the lollipop write no longer passes by copying, and takes "He used the real fact" or "He changed nothing" (traps "changed it", "not the same").
- **.10:** learn 1 works the move test ("Move it home: he would not get lost. So the setting made the problem."); links 2 and 3 are now two cards, each with its own worked test (what if he ran around looking? He stays lost; at the start he ran ahead of everyone, at the end he holds his brother's hand), and the link 3 card has him tap the start and the end of the change; the Binyamin story no longer prints "So"; the teach-back needs the three test words, not the link names; the Shimmy map has a believable distractor ("Reb Sender teaches the tune": a result, not his choice); the review write takes "lonely and could not swim" and no longer traps the number; the 1952 boy is Gedalya (as in .09); hook choice "The title and the author".

# Batch 2 (.11, .12)
- **Check questions:** .11: Reuven and the noon bus at 11:40 (a ticking deadline); the sealed box opened only in the last chapter (a question held back); the chapter that ends behind the locked cellar door (a cliffhanger ending). .12: "Friendship" (a topic); Chaim's three proofs all from chapter 1 (the beginning, middle and end); "A true friend tells you the hard truth" (a theme). All fair; each gets its own help box with a worked example on other words.
- **Unit rules after batch 2 (5 Round 2 lessons):** the reading organizer in .09 and .11 (the limit, 2 of 5); "Who's right?" in .10 and .12 (not in a row); no lesson ends on a write; one "What's wrong?" opening (.12); all five lessons in the proven order.
- **Pictures (all from the library):** core-c45-b5-ch5 (Reb Shimon on the dark lighthouse stairs, his own cast picture), library-bookshelves-lamps, w48-shabbos-prep, hand-plane-on-workbench, core-math-meas0404-today, old-carpentry-workshop, w48-close-case. The .11 edit screen has no picture, so the whole paragraph fits at 1366x768.

## READ.LIT.L08.11 Keep Them Reading (style `build`)
- **SKILL:** I can name the tools that keep me reading.
- **BUILDS ON:** READ.LIT.L08.10 (How the Parts Fit: the review joins a choice to what it led to).
- **READY WHEN:** he names each of three suspense tools by its clue and keeps them apart: a ticking deadline (a set time running out), a question held back (the story asks, then waits to answer), a cliffhanger ending (a chapter stops at the worst moment); and he can build each one into a flat paragraph.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`story`, core-c45-b5-ch5) | Reb Shimon climbs the dark lighthouse stairs; a board creaks. Do you want the next line? -> "That pull is *suspense*. Authors build it on purpose, with tools." | The feeling the lesson names. | all |
| 2 | Try it 1, REVIEW (combine, library-bookshelves-lamps) | Tuvia chooses to stay late, so he sees the smoke and runs for help (so / but / because / although). | Pulls the bridge skill: a choice changes the plot. | (bridge) |
| 3 | I do 1 (table) | "Shabbos starts at 4:12." = a set time; "It is 3:40. The oven just died." = time running out. | Tool 1, *ticking deadline*, the exact name, with its clue. | 1 |
| 4 | I do 2 (table + evidence) | Chapter 1: Zeidy says "I stopped the clock" and will not say why; chapter 6: at last we learn why. Then he taps the line that holds a question back (Eli reads the old letter, hides it, tells no one). | Tool 2, *question held back*, shown then tried once. | 2 |
| 5 | I do 3 (tiles) | "Akiva reached the top of the attic stairs. / Then the light went out. / END OF CHAPTER 3" | Tool 3, *cliffhanger ending*: where the chapter stops. | 3 |
| 6 | Teach it back (write) | One clue for each tool, for a chavrusa who mixes them up (keys: a time word, a waiting word, an ending word; naming the tools alone is too short). | Keeps the three apart in his own words. | 1, 2, 3 |
| 7 | Try it 2, WE DO (organizer compare, w48-shabbos-prep) | Erev Shabbos, Zeidy's becher is gone: for each tool its line and the question it makes you ask. The deadline column is filled in as the example. | Each tool with what it does to the reader. | 1, 2, 3 |
| 8 | Try it 3, BIG MOMENT (edit, weak words) | Mendy's flat lulav paragraph: "sometime" -> "by 7:00" (deadline), "told" -> "never told" (held back), "full." -> "empty." (cliffhanger). Wrong choices are believable flat words (soon, today; showed, asked; clean, heavy). | He builds all three tools into a real paragraph, as a writer. | 1, 2, 3 |
| 9 | Show me, Done | "A *ticking deadline*, a *question held back* and a *cliffhanger ending* keep you reading." | | |

## READ.LIT.L08.12 What the Whole Story Says (style `workshop`)
- **SKILL:** I can state a theme and prove it three times.
- **BUILDS ON:** READ.LIT.L08.11 (Keep Them Reading: the review names a suspense tool and its question).
- **READY WHEN:** he tells a topic (a word or two) from a theme (a sentence about life) from a summary (what happens), knows a proof is a moment that shows the theme, and proves a theme from the beginning, the middle and the end of a story.

| # | Screen | What he sees and does | How it teaches the skill | Check |
|---|---|---|---|---|
| 1 | Hook (`whatswrong`, hand-plane-on-workbench) | Yisroel says Naftali's theme is "Naftali builds a shtender." What is wrong? -> it is a summary. | The most common mistake, first. | 3 |
| 2 | Try it 1, REVIEW (write, core-math-meas0404-today) | "Shabbos starts at 4:12. It is 3:55. The challah dough has not risen." He writes the tool and the question it raises (copying the lines does not pass). | Pulls the bridge skill. | (bridge) |
| 3 | I do 1 (table + sort) | Naftali's story: topic "patience", theme "Good work takes patience.", summary "Naftali builds a shtender twice." Then he sorts six new cards into topic, theme, summary. | The three words of checks 1 and 3, worked then tried. | 1, 3 |
| 4 | I do 2 (table) | A *proof* is a moment that shows the theme: beginning (he rushes, it tips), middle (he measures twice), end (it stands strong in shul). | Proofs across the story (check 2). | 2 |
| 5 | Who's right? | Gavi's three proofs all come from the last page. Shloimy: yes, three proofs; Naftali: no, spread them across the story. | The mistake check 2 tests, on other words. | 2 |
| 6 | Teach it back (write) | His chavrusa gave the topic "kindness" as his theme: teach the two steps. | Both steps in his own words. | 1, 2, 3 |
| 7 | Try it 2, WE DO (combine, old-carpentry-workshop) | "Good work takes patience." + "Naftali measured every board twice." with For example, / However, / Instead,. | A theme stands on a proof. | 2 |
| 8 | Try it 3, BIG MOMENT (storymap, w48-close-case) | Shaul is new; Dovid saves him a seat, splits his sandwich; at the siyum Shaul says "Dovid made school my home." He builds the theme map: the theme and a proof from the beginning, middle and end (extras: "Shaul is new.", "The class has a siyum.": true, but not proofs). | The whole skill on a new story. | 1, 2, 3 |
| 9 | Show me, Done | "A *theme* is a sentence about life. Prove it from the *beginning*, the *middle* and the *end*." | | |

- **Pictures to order later (none ordered):** `g7-lit-attic-stairs` (a boy at the top of dark attic stairs with a flashlight, for .11 learn 3); `g7-lit-new-boy-seat` (a boy saving a seat for a new boy in a yeshiva classroom, for the .12 big moment).
