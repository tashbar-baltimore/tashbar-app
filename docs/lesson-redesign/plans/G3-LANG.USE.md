# G3-LANG.USE: Grade 3 word choice (LANG.USE.L04.01 "Say It Better"), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... boys learning and producing: building, explaining, solving. Every screen should look different." "Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 3 boy finds a plain word in his own writing (went, said, good, very big), asks "what is this moment like?", and swaps in ONE strong word that fits it: he builds a quiet/loud word chart, makes Refoel's letter stronger, and rewrites a line himself.

## Read this first
- **One lesson.** In the boy's order it comes after LANG.MECH.L04.05 "Add the Ending" (spelling), a different row still in the old shape, so no Round 2 neighbour rule applies inside this unit. Its set for the gate (LANG.USE.L04) has no other Round 2 lesson.
- **Where it lives:** the old lesson is `src/CoreDataG6.html` (`LESSONS['LANG.USE.L04.01']` line 17, `BITE['LANG.USE.L04.01']` line 35); its ladder entry is `src/CoreDataG.js` line 78. The new lesson lives only in `src/U_G3_LANG_USE.html` (master prompt 4.2, one file per unit; already named in `src/Units.js`). It clears `ready`, `do`, `your` (by `L()`) and `watch`, `oops`, `ways` (set to undefined). `board` and `bridge` stay for staff.
- **Check questions (Show me):** no generator. The 3 fixed `check` items in `LESSONS['LANG.USE.L04.01']`; every boy gets the same 3:
  1. "Shmuel could not wait to get to the Chanukah party, so he ___ down the street. Which word paints the best picture?" raced / went / tiptoed. **Fair**: the clue (could not wait) points to speed; went is plain; tiptoed is slow and quiet.
  2. "\"It is late, and Abba is sleeping,\" Ari ___. Which word fits best?" whispered / shouted / boomed. **Fair**: a sleeping Abba means a quiet moment; both wrong choices are loud.
  3. "\"The snowman in the yard was very big.\" Which word says it better?" huge / big / little. **Fair**: big is the plain word again, little changes the meaning.
  Retry items (`re`): marched (better than went), delicious (food), tiptoed (did not want to wake the baby). All three are taught below.
  Old "How to do it" boxes: none of their own (no `TL_DO` entry, no `packs/HowToDo.html` line); the player fell back to the general word steps. The unit file adds a `HOW()` box for each check question that shows the way (find the clue, ask what the moment is like) and never names the answer.
  The lesson never uses these sentences; every text below is new.
- **Standard:** L.3.3a, choose words and phrases for effect. In a Grade 3 boy's words: a **plain word** tells little; a **strong word** shows how (it *paints a picture*). It never says "effect", "precise", "vivid" or "verb".
- **Kit:** everything is DONE and live. `edit` with `mode:'weak'` (make plain words stronger, #808, the newest kit kind and made for exactly this skill), `write` (#741), `organizer` (#734). No WAITING-KIT screen. Note: the gate counts `edit` as neither making nor real making, so the 2 real making screens are `organizer` and `write`; `edit` is the third screen where he makes something new.

## The plan

| | **L04.01 Say It Better** |
|---|---|
| **Skill** | Swap a plain word (went, said, good, very big) for one strong word that fits the moment (raced, tiptoed, marched, whispered, delicious, huge) |
| **What an expert does** | Rereads his own draft, stops at a word that tells little, asks "what is this moment like: fast or slow, quiet or loud, how big, how did it taste?", and swaps in one word that shows it. A strong word that does not fit the moment (shouted near a sleeping baby) is worse than the plain one |
| **Method** | I do (the table: one plain word, went, becomes three strong words for three moments), act it out (the move), we do (find the strong words in Refoel's line; match "very ___" to one strong word, with help showing), you do (the quiet/loud chart, the letter he makes stronger, the line he rewrites himself; help fades). Retrieval: READ.VOC.L03.06 "Toss, Throw, Hurl" (some words are stronger: hurl = a very hard throw) on learn 4. Feedback shows why: the chart's tell line for a plain card, each edit's why line ("Now Zeidy hears how quiet the house is."), the write's tips |
| **Style** | `story`: one story runs through every screen. Refoel writes a letter to his Zeidy, far away, about his Erev Shabbos; the skill helps Zeidy *see* it |
| **Setting** | One real moment: Erev Shabbos at Refoel's house (Baby Ezra napping, Bubby's soup, Abba cutting the challah, running late for mincha). Warm, modest, kosher |
| **Hook** | `puzzle` with 4 buttons (the unit has no lesson before it, so guessrepeat cannot fire): Refoel writes "I went down the hall." How did he go? fast / softly / proudly / Zeidy can't tell! Pay-off: Zeidy can't tell; went paints no picture |
| **Learn cards** | 1. I do, model (m table: The bus is about to leave → raced, Baby Ezra is asleep → tiptoed, The Lag Ba'omer parade → marched). 2. move (tiptoe, march, race in place). 3. we do, `findall`: tap the strong words in Refoel's line. 4. we do + retrieval, `match`: very big / very cold / very good to eat → huge / freezing / delicious |
| **Try it** (no kind twice) | 1. `organizer` compare: the quiet/loud word chart (plain went and said fit no box). 2. `edit` weak: three plain words in Refoel's letter become strong. 3. `write`: he rewrites "I went to shul." so Zeidy sees his hurry |
| **Real making screens** (A4) | organizer (Try 1) and write (Try 3): **2** by the gate, plus edit (Try 2), where he makes the letter stronger. New kit kinds used: **edit** (weak mode), **organizer**, **write** |
| **Visuals** | The ✉️ letter (hook); the table with a picture per moment (learn 1, the model of the lesson); the move figure; the word grid of Refoel's line; the quiet/loud chart with row pictures 🚶 🗣️ 🚪 (the big model he builds, the whole work area); the letter text he edits, the old word staying small above the new one; the write box under the two lines. No library art needed; nothing ordered |
| **Retrieval** | READ.VOC.L03.06 "Toss, Throw, Hurl" (shades of meaning): learn 4, which says what hurl means in the same line, so a boy who never met it is not lost |
| **Judging screen** | **None.** No "Who's right?", no `mis:true`. The organizer's two plain cards and the edit's wrong choices are fit-the-moment thinking, not a mistake hunt |
| **Move or chant** (A8) | **move**, acting out the skill itself: the three strong words for one plain word feel different in his body ("Tiptoe in place. Now march. Now race in place!") |
| **New words** (A3, Grades 2-3: at most 2) | *plain word*, *strong word* (taught on learn 1 with the table). The check question's own phrase "paints a picture" is met on learn 3 and explained by its help ("tells how it sounded, moved or felt"). Everything else is everyday Grade 3 words |

## Every text, in full

**today:** "Swap a plain word for a strong word that fits." **why:** "Strong words let your reader see, hear and feel it."

**Hook** (`kind:'puzzle'`, `pic:'✉️'`):
- t: "Refoel writes to Zeidy, far away: \"I went down the hall.\""
- q: "How did Refoel go down the hall?"
- o: ⏰ fast · 🤫 softly · 🚩 proudly · 🤷 Zeidy can't tell!
- pay: "Zeidy can't tell! *Went* does not show how. A *strong word* does."

**Learn**
1. I do. t: "*Went* is a *plain word*. A *strong word* shows how." m table (head: What was going on / Strong word): 🚌 The bus is about to leave → raced · 👶 Baby Ezra is asleep → tiptoed · 🚩 The Lag Ba'omer parade → marched (strong words lit).
2. Move. t: "Act out each *strong word*. Each one feels different." m move: "Tiptoe in place. Now march. Now race in place!"
3. We do, `findall`. t: "Strong words *paint a picture*. Find them." q: Refoel writes: "The wind howled. I hurried home in the freezing rain." grid (one word per tile): The, wind, howled, I, hurried, home, in, the, freezing, rain; find: howled, hurried, freezing; findSay "strong word". say: "Tap every *strong word* in Refoel's line." how: "Read each word." / "Does it tell how: how it sounded, moved or felt?" / "Then it is a strong word."
4. We do + retrieval, `match`. t: "*Hurl* means throw very hard. One *strong word* can take the place of *very*." pairs: very big → huge · very cold → freezing · very good to eat → delicious. say: "Match each one to a strong word that means the same." how: "Read the plain words." / "Which one word means the same, only stronger?"

**Try it**
1. `organizer`, shape compare, no q and no pic (the chart gets the screen). cols: 🤫 Quiet moment, 📣 Loud moment. rows: 🚶 How he moves, 🗣️ How he talks, 🚪 The door. cards (row by row): tiptoed, stomped, whispered, shouted, clicked, slammed. show: tiptoed only (one worked card). extra: went, said. tell: went → "Went is plain. Is it quiet or loud? We can't tell."; said → "Said is plain. Is it quiet or loud? We can't tell." say: "Put each strong word in its box: quiet or loud." how: "Read the row name first." / "Is the word soft or noisy?" / "A plain word fits no box."
2. `edit`, mode weak. q: "Refoel reads his letter to Zeidy again." t: "Abba waved from far down the block. I said hello to him. Mommy made good soup. Abba cut a big challah."
   - said → **shouted** or called (wrong: whispered, mumbled). hint: "Abba is far away. How must you talk?" why: "Now Zeidy hears your voice carry down the block."
   - good → **delicious** or tasty (still weak: okay, fine). hint: "Pick a word that tells how it tasted." why: "Now Zeidy can almost taste the soup."
   - big → **giant** or enormous (wrong: little, nice). hint: "Pick a word that means very big." why: "Now Zeidy sees the size of the challah."
   say: "Find the plain words for sound, taste and size." how: "Find a word that tells very little." / "Ask: what is this moment like?" / "Pick the word that fits it."
3. `write`, pic 📝. q: "Refoel is late for mincha!" p: "Mincha starts in two minutes!" "I went to shul." keys: a hurry word (raced, ran, rushed, hurried, dashed, zoomed, sprinted, flew, darted, bolted, scurried, hustled, scrambled, sped, zipped, charged, scampered, galloped, whizzed, scooted; not cancelled by not/never; tip "Refoel is late. Pick a word that shows hurry."); shul (neg:false, tip "Keep the rest: to shul."). traps: went, walked, moved ("Went and walked are plain. Use one strong word for fast."); tiptoed, strolled, crept, marched, wandered, slowly ("That word is slow. Mincha starts soon!"); hurled ("Hurl is for a throw. How does a late boy move?"). caps, 3 to 12 words. model: "I raced to shul." say: "Write \"I went to shul.\" again with a hurry word." how: "Find the plain word." / "Ask: how does a late boy move?" / "Write the line with a stronger word."
   Checked with the kit's own write check (`OBK.types.write.judge`, round 1): every hurry key word passes in "I ___ to shul." (all 20, including sped, zipped, charged, scampered, galloped, whizzed, hurtled), and so do both lines rewritten and "Refoel raced to shul."; stopped: "I jogged to shul." (a jog is no hurry when late), "I went quickly to shul." and "I walked fast to shul." (plain), "went", "walked", "tiptoed", "ran slowly" (slow), "I raced home." (keep the rest); a missing capital is a soft note.

**done:** "You swap a *plain word* for a *strong word* that fits."

**HOW() boxes for the check questions** (show the way, never the answer):
1. "Find the clue: he could not wait." / "Ask: how does a boy move when he cannot wait?" / "Pick the strong word that shows that picture."
2. "Find the clue: Abba is sleeping." / "Ask: is this a quiet moment or a loud one?" / "Pick the word that fits that moment."
3. "Find the plain words: very big." / "Ask: which one word means very big?" / "One strong word says it better than two plain ones."

## Read-aloud check (A3), every line as a Grade 3 boy reading alone
- Names and frum words: Refoel, Zeidy, Bubby, Abba, Baby Ezra, mincha, shul, challah, Erev Shabbos, Lag Ba'omer: everyday words in a frum Grade 3 boy's life; 🔊 reads every screen.
- *plain word*, *strong word*: the two new words, taught on learn 1 with the table, highlighted.
- The strong words themselves (raced, tiptoed, marched, whispered, shouted, stomped, slammed, howled, freezing, delicious, huge, giant, tasty, boomed): Grade 3 words, each met inside a moment that shows what it means (most are in the old lesson or its check questions).
- "paints a picture" / "paint a picture": the check question's own phrase; learn 3 says what it means in its help.
- "hurl": met in READ.VOC.L03.06 (the retrieval), and the card says what it means.
- Replaced while writing: "very phrase" (phrase is a school word) became "Match each one to a strong word that means the same." / "Read the plain words."
- Not used: effect, precise, vivid, verb, adjective, identify, determine, categorize, code, secret, mission, detective, expert.
No untaught hard word left.

## Variety check
**Inside the lesson:** style story · judging screens 0 · Try it kinds organizer, edit, write (all different) · sort + match: 1 (the learn match) · real making (gate): organizer, write = 2 · learn card with a model: yes (table) · hands-on learn cards 2 of 4 · move: yes, acts out the skill · no kind used twice anywhere (findall, match, organizer, edit, write) · capped list (A5): no frog hop, no order strip, no tiles · "card left, tap-tiles right": the chart and the letter each fill the whole work area · gimmick words: none · every orange line starts with an action word (Tap, Match, Put, Find, Write) and is not a question.
**Across the unit:** one lesson, nothing to repeat inside it. Against the strand's Grade 2 lesson (LANG.USE.L03.01, a `workshop` with a `story` hook and Try it organizer / sort / write): a different style (story), a different hook kind (puzzle), a different first and middle Try it (the edit replaces the sort), a different setting (Erev Shabbos at home, not the farm trip bus). Shared: organizer and write, because they are the real making tools for word choice.
**Against PATTERNS.md AVOID NOW:** no storymap, no barmodel, no frog hop, no order strip, no plain sort, no "Mistake Detective", no stock "Who's right?", no word tiles; the hook has buttons, but no Round 2 lesson of this set comes before it. Reach-for list: organizer and write used; edit (the newest kind) used where the skill is exactly "make the plain word stronger". Move card: here it is learn card 2 and acts out the three strong words, not a generic "hold up a finger".

## Which check question each part teaches
| Check | Taught by |
|---|---|
| 1. could not wait → **raced** | Hook (went tells nothing), learn 1 (the bus is about to leave → raced), learn 2 (race in place), learn 3 (hurried), Try 3 (he writes a hurry word for a late boy) |
| 2. Abba is sleeping → **whispered** | Learn 1 (Baby Ezra is asleep → tiptoed: quiet moment, quiet word), Try 1 (the 🗣️ row: whispered is quiet, shouted is loud), Try 2 (the opposite moment: Abba is far away, so said → shouted; whispered is wrong there). Check 2 is the transfer back to a quiet moment |
| 3. very big → **huge** | Learn 4 (very big → huge; one strong word can take the place of very), Try 2 (big → giant or enormous: the same idea with a new word) |
| Retries: marched, delicious, tiptoed | Learn 1 and 2 (marched, tiptoed), learn 4 and Try 2 (delicious), Try 1 (tiptoed) |

## Lesson review (round 1, the coordinator's fresh reviewer) and fixes
Required, all done:
1. The write refused fair hurry words → sped, zipped, charged, scampered, galloped, whizzed, hurtled added; jogged removed (a jog is not a hurry when you are late). "went quickly" and "walked fast" stay refused (tested).
2. The plain-word trap tip → "Went and walked are plain. Use one strong word for fast."
3. The write is now first person, as in a letter: p "Mincha starts in two minutes!" "I went to shul.", model "I raced to shul.". The old "Fix his second line" pointed at a line the boy could not see as a line (the kit shows p as one paragraph) → q "Refoel was late! Make "I went to shul." show it." and say "Write "I went to shul." again with a hurry word."
4. Try 3 repeated learn 1's worked example (late for mincha → raced) → learn 1's first row is now "🚌 The bus is about to leave → raced". raced is still taught before check 1 (learn 1, learn 2's move).
Also done:
5. Learn 4 needed the earlier lesson ("Remember hurl?") → "Toss, throw, *hurl*: hurl is the hardest throw." It stands alone and keeps the retrieval.
6. Learn 3's two-word tiles ("The wind", "in the") looked like filler → one word per tile (10 tiles).
7. The edit's "was" could be defended as plain and was called "fine" → the letter has no "was" ("Baby Ezra slept. I said hello to Abba. Bubby made good soup. Abba cut a big challah.") and the instruction names what to look for: "Find the plain words for sound, taste and size."
8. The chart solved itself by elimination (one worked row, 4 cards for 4 boxes) → a fourth row (🎵 A song: hummed / boomed), only tiptoed shown, so he judges 7 cards and 2 plain ones; "clicked shut" is now "clicked".
Not fixable in this unit file: check question 3's choices (huge / big / little) are too easy, and the check items live in the shared `src/CoreDataG6.html`. That needs a separate small pull request for the shared check.
Seen after the fixes: at 1366x768 the chart's fourth row sits under the Check bar until he scrolls (the page scrolls; the kit draws the chart). On a phone the chart already needed a scroll.

## Bored-boy test (A6)
A fresh agent played every screen at both sizes and compared it with G2-LANG.USE and G2-LANG.SENT. What it found, and what was done:
- "Remember hurl?" needed the earlier lesson → the card now explains hurl itself.
- Two-word tiles ("The wind", "in the") looked like filler → one word per tile.
- The chart solved itself (one quiet and one loud card per row, rows named) → a fourth row and only one example, so he judges 7 cards.
- The write screen repeated the Learn 1 example (late for mincha → raced) → Learn 1 now uses the bus; the write is in Refoel's own voice ("I went to shul.").
- Check question 3 (huge / little / big) is too easy → a shared check (src/CoreDataG6.html), left for a separate small pull request.
- The same as other lessons (kept, with reasons below):
- Same as LANG.USE.L03.01: organizer then write in Try it, a letter or report for an adult, a move card. Kept: they are the real making tools for word choice, and the setting, the hook (puzzle, not story) and the middle screen (edit, not sort) differ.
- A 4-button hook (several Round 2 hooks have buttons): kept, because this is the only Round 2 lesson in its set; a later LANG.USE lesson should open with no buttons.
- Food (soup, challah) appears in many lessons: here it is one line of the letter, not the setting.
- Player-side, not lesson data: coin and "FIRST TRY!" pop-ups over the words, the same frame on every lesson, "LEVEL CLEAR!", the Show me picture chips.

## Lesson review (round 2) and fixes
Required, done:
1. The chart's song row let "boomed" fairly fit "How he talks / Loud" → the song row is gone: rows 🚶 How he moves, 🗣️ How he talks, 🚪 The door; cards tiptoed, stomped, whispered, shouted, clicked, slammed (tiptoed is the example; extra went, said and their tell lines stay). The chart now fits above the Check bar at 1366x768.
Cheap fixes, done:
2. Write: the hurry key no longer has neg:false, so "I never raced to shul." is refused; hurtled → scooted in the key list; a trap for hurled ("Hurl is for a throw. How does a late boy move?"). Re-tested with the kit's judge: every hurry word passes, "I did not walk, I ran to shul." and "I ran to shul so I would not be late." pass, "I never raced", "I hurled", "I jogged", "went quickly", "walked fast", "tiptoed" are refused. ("I hurtled to shul." still passes, through the kit's spelling slack; it is a fair hurry word.)
3. Less repetition: the edit's size word is now giant (or enormous), so huge is only in learn 4 and check 3. The edit's talking moment is loud: "Abba waved from far down the block. I said hello to him." → shouted or called (wrong: whispered, mumbled; hint "Abba is far away. How must you talk?"). So check 2 (whispered for a sleeping Abba) is a real transfer, taught on the chart's quiet row. The instruction "Find the plain words for sound, taste and size." stays true.
4. The chart has no q and no pic, so the work gets the screen (only the help box sits in the read panel on a Chromebook).
5. Learn 4: "*Hurl* means throw very hard. One *strong word* can take the place of *very*."
6. Write q is the story only: "Refoel is late for mincha!"; the instruction is only in say.
7. Hook pay no longer uses "paints a picture" before learn 3: "Zeidy can't tell! *Went* does not show how. A *strong word* does."
8. Setting: Bubby → Mommy in the letter (Zeidy and Bubby are far away). The letter is one Erev Shabbos moment at home.
Checks after round 2: kit and gate clean (0 other fails), untaught 0, played as a boy at 1366x768 and 390x844: mastered, 0 page errors, 44 taps (33 thinking). Pictures: scratchpad use/shots3.

## Checks run (this session, after round 1)
- Kit validation of every activity (`OBK.err`): no errors. Quality gate (`tests/lib/obquality.js`): no fail for this lesson, 0 other fails.
- Played as a made-up boy (`tools/lesson-redesign/audit.js`) at 1366x768 and 390x844: mastered at both sizes, 0 page errors, 12 screens each, 48 taps (37 thinking).
- Untaught check answers: 0 on this branch, 0 on origin/main.
- Not done yet: a fresh plan review and the bored-boy test by a fresh agent.

## Lesson review (fresh reviewer, round 3, the last: A9) and fixes
Scores: goal 4, method 4, progression 4, thinking 3, mistakes 3, age fit 4, taught then asked 5, correct and clear 3 (no wrong answer key), warm 5, variety and making 3, visuals 3, fun 3. Fixes:
1. REQUIRED: the write screen told "I marched to shul." "That word is slow." → marched and stomped have their own trap: "That is not a hurry word. How does a late boy move?"
2. Fair answers refused → run, rush, race added to the hurry key; "I raced to mincha." passes (the second key is shul or mincha).
3. The edit help "Find a word that tells very little." could read as size → "Find a word that does not show much."
Checked with the kit's own write check: marched/stomped get the new tip; run, rush, "raced to mincha", "I did not walk, I ran to shul." pass; "I never raced", "I hurled", "went quickly", "tiptoed" are refused.
Left as 3s (listed in the pull request): the chart is close to a quiet/loud sort (thinking, making); emoji only, no picture of Refoel's letter (visuals); fun. Check question 3 (huge / big / little) and a retry hint that names its answer live in the shared src/CoreDataG6.html: a separate small pull request.
