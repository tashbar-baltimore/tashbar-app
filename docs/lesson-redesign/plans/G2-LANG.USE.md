# G2-LANG.USE: Grade 2 word choice (LANG.USE.L03.01 "Talk or Write?"), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... boys learning and producing: building, explaining, solving. Every screen should look different." "Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 2 boy asks "who will read it?", then BUILDS a chart of friend words and their full school words, and REWRITES a friend-talk line into school writing for his rebbe; friend talk stays fine for friends.

## Read this first
- **One lesson.** In the boy's order it comes after LANG.MECH.L03.03 "Dear and Love" (commas in a letter), a different row still in the old shape, so no Round 2 neighbour rule applies inside this unit. Its bridge lesson is LANG.SENT.L03.01 "Whole Thought".
- **Where it lives:** `src/CoreDataG5.html`, `BITE['LANG.USE.L03.01']` (a Core Growth lesson). The new shape replaces `ready`, `do` and `your` with `style`, `hook`, `learn`, `play`, as `READ.COMP.L05.06` in `src/CoreDataC451.html` does. `watch`, `oops`, `board` stay for staff.
- **Check questions (Show me):** no generator. The 3 fixed `check` items in `LESSONS['LANG.USE.L03.01']` (same file, line 10), plus 3 `re` retry items. Every boy gets the same 3:
  1. "Chaim is writing a science report for school. Which way should he write?" school writing / friend talk / any way at all. **Fair.**
  2. "\"I wanna help Bubby.\" What is the school way to write \"wanna\"?" want to / wants / wanted. **Fair** (wants and wanted change the meaning).
  3. "At recess, Avi told Dovid, \"Yeah, the game was fun!\" Which way is that?" friend talk / school writing / a letter. **Fair.**
  The lesson never uses these sentences; every text below is new.
- **Standard:** L.2.3a, compare formal and informal uses of English. The lesson says **friend talk** and **school writing** (the standard's idea in a Grade 2 boy's words). It never says formal, informal, slang or register.
- **Kit:** everything needed is DONE: `write` (live, #741), `organizer` (live, #734). No WAITING-KIT screen. `edit` (tap a word in a sentence and fix it) is not DONE; `write` does the fixing here, in his own words, which is stronger.

## The plan

| | **L03.01 Talk or Write?** |
|---|---|
| **Skill** | Tell friend talk (yeah, gonna, wanna, dunno) from school writing (full words, whole sentences); pick the way by who will read it; change friend words into full words |
| **What an expert does** | Before he writes, asks "who will read it?" A friend: he talks the easy way. His rebbe, a report, a thank-you letter: he writes full words in whole sentences, and fixes any friend word he catches in his draft |
| **Method** | I do (the friend words lit on Eliyahu's bus line; the same line in full words), we do (he taps the friend words; he builds the school sentence from what he hears, help showing), you do (he builds the chart, picks the way for each reader, rewrites the report line himself, help hidden until he asks). Retrieval: a whole sentence with a capital and a period (LANG.SENT.L03.01, LANG.MECH). Feedback shows why: the chart's tell line, the write box's tips |
| **Style** | `workshop`: he makes a real thing (Eliyahu's report for Rabbi Mizrahi) and improves it |
| **Setting** | One real moment: the bus home from the class trip to the matzah bakery before Pesach. Eliyahu tells his friend Yanky about it, then writes about it for Rabbi Mizrahi |
| **Hook** | `story`, **no buttons**: a bus scene (m scene 🚌) with Eliyahu's words in a speech line. A story moment, then "Let's find out!" |
| **Learn cards** | 1. we do, `findall`: tap Eliyahu's friend words. 2. I do, model (m tiles, the full words lit). 3. move. 4. we do + retrieval, `dictation`: build the school sentence he hears |
| **Try it** (no kind twice) | 1. `organizer` compare: build the friend talk / school writing chart. 2. `sort`: who will read it? (6 real moments). 3. `write`: fix Eliyahu's report line for Rabbi Mizrahi |
| **Real making screens** (A4) | dictation (learn 4), organizer chart (Try 1), write (Try 3): **3**. New kit kinds used: **organizer**, **write** (both DONE in the last 7 days) |
| **Visuals** | Bus scene (hook); the friend line as word tiles with friend words lit (learn 1-2); the move figure; the compare chart with a row per meaning (👍 🗓️ ⭐ 🤷) he fills (the big model of the lesson, whole screen); bins with a friend 👦 and a page 📝; the report page with Eliyahu's line. No library art needed; nothing ordered |
| **Retrieval** | LANG.SENT.L03.01 Whole Thought and LANG.MECH (capital first, period last): learn 4 |
| **Judging screen** | **None.** No "Who's right?", no `mis:true`. The sort is a choice of reader, not a mistake hunt |
| **Move or chant** (A8) | **move** (acts out the skill: switching by reader): "Turn and wave to a friend: friend talk! Sit up tall, pencil up: school writing!" |
| **New words** (A3, Grades 2-3: at most 2) | *friend talk*, *school writing* (each taught with a picture: Eliyahu and Yanky on the bus; the report page). Everything else is everyday Grade 2 words |

## Every text, in full

**today:** "Friend talk or school writing: who will read it?"

**Hook** (`kind:'story'`, `pic:'🚌'`, no `o`):
- m: `{type:'scene', e:'🚌', t:'"Yeah! The matzah bakery was fun. We are gonna bake again!"'}`
- t: "Eliyahu tells his friend *Yanky* about the class trip."
- q: "Now he writes about it for Rabbi Mizrahi. Same words?"
- pay: "Not the same! *Friend talk* for Yanky. *School writing* for Rabbi Mizrahi."

**Learn**
1. t: "On the bus, Eliyahu uses *friend talk*." act `findall`: q: "Eliyahu: \"Yeah! I wanna go back. We are gonna bake again!\"", grid: Yeah, I, wanna, go, back, We, gonna, bake; find: Yeah, wanna, gonna; findSay: "friend word". say: "Tap every *friend word* Eliyahu said." how: "Friend words are quick, easy words. Would a book say it?"
2. t: "*School writing* uses *full words*." m tiles: Yes! · We · are · going to · bake · again. (Yes! and going to lit). (I do: the same line, the school way.)
3. t: "First ask: *who* will read it?" m move: "Turn and wave to a friend: friend talk! Sit up tall, pencil up: school writing!"
4. t: "School writing is a *whole sentence*." act `dictation`: hear "We are going to bake again.", w: We, are, going, to, bake, again.; extra: gonna. say: "Hear it. Build it the *school way*." how: "A capital first. Full words. A period at the end."

**Try it**
1. `organizer`, shape compare, pic 📒. q: "Eliyahu makes a chart for his desk." cols: Friend talk, School writing. rows: 👍 Saying OK, 🗓️ A plan, ⭐ Wishing, 🤷 Not sure. cards (row by row): yeah, yes, gonna, going to, wanna, want to, dunno, do not know. show: row 1 (yeah, yes) as the worked example. extra: wanted. tell: wanted → "Wanted already happened. Wanna means want to." say: "Build the chart: each word in its row." how: "Read the row. Friend word on the left. Full words on the right."
2. `sort`, pic 🤔. q: "Who will read it? Pick the way." bins: 👦 Friend talk, 📝 School writing. cards: a joke with Yanky at recess (friend) · a report for Rabbi Mizrahi (school) · a thank-you letter to the baker (school) · a game with his little brother (friend) · a story for the class book (school) · a note to his cousin: come play! (friend). say: "Who will read it? Friend talk or school writing?" how: "A friend or family at play: friend talk. Rebbe, a book, a letter: school writing."
3. `write`, pic 📝. q: "Eliyahu's report has friend talk. Write it for Rabbi Mizrahi." p: "Yeah, we wanna bake matzah again!" keys: want (tip: "Wanna is friend talk. Write the full words: want to."). traps: wanna, gonna (tip: "That is friend talk. Use the full words."), yeah (tip: "Yeah is friend talk. Write yes, or start with We."). caps: true. min 4, max 10. model: "Yes, we want to bake matzah again!" say: "Write his line the *school way*." how: "Change each friend word to full words. Keep the rest."

**done:** "You ask *who* will read it, then pick your words."

## Read-aloud check (A3), every line as a Grade 2 boy reading alone
- Names: Eliyahu, Yanky, Rabbi Mizrahi are read aloud by 🔊; the boy does not need to sound them out to do the task.
- *friend talk*, *school writing*: the two new words, taught with the bus scene and the report page, highlighted.
- matzah, bakery, Pesach-time trip: every frum Grade 2 boy knows matzah; "bakery" is a Grade 2 word (and pictured).
- report: Grade 2 school word he hears daily; also in check question 1; shown as 📝 a page.
- thank-you letter, cousin, recess: everyday.
- "do not know", "going to", "want to": plain.
- Not used: formal, informal, slang, identify, determine, categorize, code, secret, mission, detective, expert.
No untaught hard word left.

## Variety check
**Inside the lesson:** style workshop · judging screens 0 · Try it kinds organizer, sort, write (all different) · sort + match: 1 · making screens: dictation, organizer, write (3 real) · learn card with a model: yes (tiles, scene) · hands-on learn cards 2 of 4 · move: yes · no kind used twice anywhere (findall, dictation, organizer, sort, write) · no hop, no order strip, no word tiles activity (the only tiles is a picture model) · "card left, tap-tiles right": the chart screen gives the whole screen to the chart.
**Across the unit:** one lesson, nothing to repeat. Against PATTERNS.md AVOID NOW: no frog hop, no order strip, no plain match, no "Mistake Detective", no stock "Who's right?". Hook kinds used so far in Round 2 (secret, predict, guess, notice): `story` is new. First Try it so far (findall, ten frame, match): `organizer` is new.
**Gimmick rule (A7):** no wrapper word at all.

## Which check question each part teaches
| Check | Taught by |
|---|---|
| 1. a science report → school writing | Hook (writing for Rabbi Mizrahi), learn 3 (who will read it?), Try 2 (a report for Rabbi Mizrahi, a story for the class book) |
| 2. wanna → want to | Learn 1 (wanna is a friend word), Try 1 (the ⭐ row: wanna / want to; the wanted trap), Try 3 (he writes want to) |
| 3. "Yeah, the game was fun!" at recess → friend talk | Hook and learn 1 (yeah on the bus), Try 1 (the 👍 row), Try 2 (a joke with Yanky at recess) |

## Plan review
(Fresh reviewer's verdict and fixes are added below.)
