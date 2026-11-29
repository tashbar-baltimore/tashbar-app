# G2-LANG.USE: Grade 2 word choice (LANG.USE.L03.01 "Talk or Write?"), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... boys learning and producing: building, explaining, solving. Every screen should look different." "Simple, quick, super kid-friendly language."
**The one-line check for this unit:** a Grade 2 boy asks "who is it for?", then BUILDS a chart of friend words and their full school words, and REWRITES a friend-talk line into school writing for his rebbe; friend talk stays fine for friends.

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
| **Skill** | Tell friend talk (yeah, gonna, wanna, dunno) from school writing (full words, whole sentences); pick the way by who it is for; change friend words into full words |
| **What an expert does** | Before he writes, asks "who is it for?" A friend: he talks the easy way. His rebbe, a report, a thank-you letter: he writes full words in whole sentences, and fixes any friend word he catches in his draft |
| **Method** | I do (the friend words lit on Eliyahu's bus line; the same line in full words), we do (he taps the friend words; he builds the school sentence from what he hears, help showing), you do (he builds the chart, picks the way for each reader, rewrites the report line himself, help hidden until he asks). Retrieval: a whole sentence with a capital and a period (LANG.SENT.L03.01, LANG.MECH). Feedback shows why: the chart's tell line, the write box's tips |
| **Style** | `workshop`: he makes a real thing (Eliyahu's report for Rabbi Mizrahi) and improves it |
| **Setting** | One real moment: the bus home from the class trip to a farm (it was the matzah bakery until the bored-boy test: baking is in 3 other new lessons). Eliyahu tells his friend Yanky about it, then writes about it for Rabbi Mizrahi |
| **Hook** | `story`, **no buttons**: a bus scene (m scene 🚌) with Eliyahu's words in a speech line. A story moment, then "Let's find out!" |
| **Learn cards** | 1. I do, model (m tiles: the bus line, friend words lit; gonna squishes going to). 2. we do, `findall`: tap Yanky's friend words. 3. move (who is it for? friend talk is fine with friends). 4. we do + retrieval, `dictation`: the bus line the school way |
| **Try it** (no kind twice) | 1. `organizer` compare: build the friend talk / school writing chart. 2. `sort`: who is it for? (6 real moments). 3. `write`: fix Eliyahu's report line for Rabbi Mizrahi |
| **Real making screens** (A4) | dictation (learn 4), organizer chart (Try 1), write (Try 3): **3**. New kit kinds used: **organizer**, **write** (both DONE in the last 7 days) |
| **Visuals** | Bus scene (hook); the friend line as word tiles with friend words lit (learn 1-2); the move figure; the compare chart with a row per meaning (👍 🗓️ ⭐ 🤷) he fills (the big model of the lesson, whole screen); bins with a friend 👦 and a page 📝; the report page with Eliyahu's line. No library art needed; nothing ordered |
| **Retrieval** | LANG.SENT.L03.01 Whole Thought and LANG.MECH (capital first, period last): learn 4 |
| **Judging screen** | **None.** No "Who's right?", no `mis:true`. The sort is a choice of reader, not a mistake hunt |
| **Move or chant** (A8) | **move** (acts out the skill: switching by reader): "Turn and wave to a friend: friend talk! Sit up tall, pencil up: school writing!" |
| **New words** (A3, Grades 2-3: at most 2) | *friend talk*, *school writing* (each taught with a picture: Eliyahu and Yanky on the bus; the report page). Everything else is everyday Grade 2 words |

## Every text, in full

**today:** "Friend talk or school writing: who is it for?"

**Hook** (`kind:'story'`, `pic:'🚌'`, no `o`):
- m: `{type:'scene', e:'🚌', t:'"Yeah! The matzah bakery was fun. We are gonna bake again!"'}`
- t: "Eliyahu tells his friend *Yanky* about the class trip."
- q: "Now he writes about it for Rabbi Mizrahi. Same words?"
- pay: "Not the same! *Friend talk* for Yanky. *School writing* for Rabbi Mizrahi."

**Learn**
1. I do: t: "*Friend words* are quick. *Gonna* squishes *going to*." m tiles: Eliyahu's bus line, Yeah! The bakery was fun. We are gonna bake again! (Yeah! and gonna lit).
2. We do, `findall`: t: "Now Yanky uses *friend talk*." q: "Yanky: \"Yeah, I wanna come! I dunno the way.\"", grid: Yeah, wanna, come, dunno, the, way; find: Yeah, wanna, dunno; findSay: "friend word". say: "Tap every *friend word* Yanky said." how: "Would you write it for your rebbe? Squished words are friend words."
3. Move: t: "First ask: *who* is it for? Friend talk is fine with friends." m move: "Turn and wave to a friend: friend talk! Sit up tall, pencil up: school writing!"
4. We do + retrieval, `dictation` (the bus line, the school way): t: "For Rabbi Mizrahi: a *whole sentence*, *full words*." hear "We are going to bake again.", w: We, are, going, to, bake, again.; extra: gonna, we (the small-letter decoy makes the capital count). say: "Hear it. Build it the *school way*." how: "A capital first. Full words. A period at the end."

**Try it**
1. `organizer`, shape compare, pic 📒. q: "Eliyahu makes a chart for his desk." cols: Friend talk, School writing. rows: 👍 Saying OK, 🗓️ A plan, ⭐ Wanting, 🤷 Not sure. cards (row by row): yeah, yes, gonna, going to, wanna, want to, dunno, don't know. show: row 1 (yeah, yes) as the worked example. extra: wanted. tell: wanted → "Wanted already happened. Wanna means want to." say: "Build the chart: each word in its row." how: "Read the row. Friend word on the left. Full words on the right. Don't is fine in school writing." (don't know, not do not know: a contraction is NOT friend talk.)
2. `sort`, pic 🤔. q: "Who is it for? Pick the way." bins: 👦 Friend talk, 📝 School writing. cards: a joke with Yanky at recess (friend) · a report for Rabbi Mizrahi (school) · a thank-you letter to the baker (school) · a game with his little brother (friend) · a story for the class book (school) · jokes with his cousin at the seder (friend). say: "Who is it for? Friend talk or school writing?" how: "Playing with friends or family: friend talk. Rebbe, a book, a letter: school writing."
3. `write`, pic 📝. q: "Eliyahu's report has friend talk. Write it for Rabbi Mizrahi." p: "Yeah, we wanna bake matzah again!" keys (both neg:false): want / would like / hope / wish (tip: "Wanna is friend talk. Write the full words: want to."); bake / matzah (tip: "Keep the rest: bake matzah again."). traps: wanna, gonna, gotta, kinda (tip: "That is friend talk. Use the full words."); yeah, ya, yah, yea, yup, yep (tip: "Yeah is friend talk. Leave it out, and start with We."). caps: true. min 4, max 10. model: "We want to bake matzah again!" say: "Write his line the *school way*." how: "Change each friend word to full words. Keep the rest."
   Checked with the kit's own write check: passes "We want to ...", "Yes, we want to ...", "We would like to ...", "We hope to ...", "We would want to ...", "We really want to ..."; stops "Yup/Yeah, we want to ..." and "We wanna ..." (trap), "We want to go home." (keep the rest); a missing capital or period is a soft note.

**done:** "You ask *who* it is for, then pick your words."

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
| 1. a science report → school writing | Hook (writing for Rabbi Mizrahi), learn 3 (who is it for?), Try 2 (a report for Rabbi Mizrahi, a story for the class book) |
| 2. wanna → want to | Learn 1 (wanna is a friend word), Try 1 (the ⭐ row: wanna / want to; the wanted trap), Try 3 (he writes want to) |
| 3. "Yeah, the game was fun!" at recess → friend talk | Hook and learn 1 (yeah on the bus), Try 1 (the 👍 row), Try 2 (a joke with Yanky at recess) |

## Plan review (fresh reviewer, round 1)
Verdict: not ready (correct and clear 2; method 3; age fit 3; the rest 4-5). Required fixes, all done above:
1. write: fair answers failed (only key want; would/hope cancelled it) → keys want / would like / hope / wish, neg:false.
2. write: Yup/Yep/Yea passed, and "We want to go home." passed → more traps; a second key bake / matzah ("keep the rest").
3. sort: how said "a letter" is school writing but a note to his cousin was friend talk → the card is now "jokes with his cousin at the seder".
4. sort: "Who will read it?" did not fit a joke or a game → "Who is it for?" (also the re item's words), and the move card too.
5. learn help "Would a book say it?" was not true → "Would you write it for your rebbe?"
6. contractions: dunno → do not know hinted don't is friend talk → don't know, and the chart's help says don't is fine; learn 1 names the idea: gonna squishes going to.
7. row "Wishing" was the wrong meaning → "Wanting".
8. we do came before I do → learn 1 is now the model (the bus line, friend words lit), then Yanky's new line to find.
9. "Yes!" as a report opening → the school line drops Yeah ("We are going to bake again.", "We want to bake matzah again!").
Suggested, done: dictation decoy "we" (the capital counts); one bus line all the way (hook, learn 1, learn 4); "friend talk is fine with friends" said once (learn 3). Not done: "Hey → Dear" (one idea per lesson; the letter is in Try 2).

## Lesson review (fresh reviewer, round 1) and fixes
Scores: goal 3, method 4, progression 4, thinking 3, mistakes 3, age fit 4, taught then asked 3, correct and clear **1**, warm 5, variety and making 4, visuals 3, fun 3. Fixes (the lesson data in `src/CoreDataG5.html` is now the source; texts above that differ are replaced by these):
1. write accepted "We wanted to..." and "We want bake..." → key phrases want to / would like / hope to / wish to; trap wanted ("Wanted already happened."); bake and matzah are two keys, so "We want to eat matzah." is stopped.
2. chart: don't know broke the squish idea → do not know; the help no longer mentions contractions, and "squished words are friend words" is gone from the findall help ("Would you write it for your rebbe? If not, it is a friend word.").
3. Check question 1 printed its answer ("a science report for school") with a throwaway choice → "Chaim writes a thank-you letter to the menahel. Which way should he write?" school writing / friend talk / silly jokes (`LESSONS` in the same file).
4. The goal is who it is for, not talking vs writing → the move card: "Your rebbe: *full words*, even out loud."; the sort's school bin is "🎓 The school way" and has "telling Rabbi Mizrahi about the trip".
5. Word chips three times → learn 1 is now a two-column table (Eliyahu said / For Rabbi Mizrahi: Yeah! → leave it out, gonna → going to), which also explains Yeah.
6. Hook key word is *friend*, not the name; the sort no longer says "Who is it for?" twice.
Not fixable in lesson data: the player lays every kit activity out as text left, activity right on a Chromebook, so with the gate's minimum (2 hands-on learn cards, 3 Try it) 5 of 8 screens use that layout. The hook, learn 1 (table) and learn 3 (move) are whole-width. A kit-level change, noted in the pull request.

## Lesson review (fresh reviewer, round 2) and fixes
Scores: goal 5, method 4, progression 4, thinking 4, mistakes 4, age fit 3, taught then asked 3, correct and clear 3 (no wrong key), warm 5, variety and making 4, visuals 3, fun 4. Fixes:
1. "yeah" was taught two ways (leave it out / yes) → one rule everywhere: *Yeah* becomes *yes* (learn 1 table, the chart's example, the write tip, retry 2).
2. "telling Rabbi Mizrahi about the trip" fought "Talk or Write?" → back to "a story for the class book"; the move card is again friends / school writing.
3. Three names for one idea (school writing, the school way, full words) → **school writing** everywhere a boy sees a name (sort bin, dictation, write, check question 2 "How do we write \"wanna\" in school writing?"); "full words" stays only as a plain description in help boxes.
Suggested, done: menahel → "his rebbe" (check 1) and "your rebbe" (retry 3); "jokes with his cousin on the bus" (not at the seder); the table rows use 👍 🗓️ like the chart, columns "To a friend / For Rabbi Mizrahi"; one dictation decoy (gonna), so both tile rows show at 1366x768.
Not changed: the Show me picture chips (picked by the player, not the lesson); the findall and the sort are noticing and choosing, not mistake hunts (judging screens 0).

## Lesson review (fresh reviewer, round 3, the last: A9) and fixes
Scores: goal 4, method 4, progression 4, thinking 4, mistakes 4, age fit 4, taught then asked 4, correct and clear 4 (no wrong answer), warm 5, variety and making 4, **visuals 3**, **fun 3**. Fixes:
1. The chart's "wanted" decoy could be defended (a school word about wanting) → the help says "The same words, written out in full, on the right." (and its tell: "Wanted already happened. Wanna means want to.").
2. "a thank-you letter to the baker" in the School writing bin was arguable for a literal boy → "a page for the class newsletter".
3. Suggested, done: learn 1's table also shows ⭐ wanna → want to (taught before check question 2); "squishes" → "is short for"; Yanky's line fits the bus ride ("Yeah, I wanna go back! I dunno when.").
4. Visuals 3: every picture is emoji or drawn in code; no real scene of Eliyahu and Yanky. Two pictures ordered in `docs/art-orders/QUEUE.md` (the bus scene, the report page). Fun 3: not fixed by a 4th round (A9); the pull request carries the label hold and one HOS QUESTION.
Player-side, not lesson data: Show me picture chips, "LEVEL CLEAR!" on the done screen, the text-left layout on every kit activity.

## Bored-boy test (A6)
A fresh agent saw every screen of this lesson and of MATH.GEO.L03.01, MATH.NUM.L03.01-.02, MATH.OPS.L03.01, .03, .04 (other builders). Same in this lesson and 2+ of theirs, and what was done:
- **Baking** (matzah here; rugelach, cookies, rolls in NUM.02, OPS.03, OPS.04) → the trip is now **a farm**: "Yeah! The farm was fun. We are gonna visit again!", the dictation "We are going to visit again.", the write line "Yeah, we wanna pet the goats again!" (keys pet and goats, tested). The two picture orders follow (goats, a red barn).
- **The move card is always learn card 3** → here it is learn card 2, before the boy practises.
- **"Name: rule." beats** ("First ask: who ...") → "Before you write, ask: *who* is it for?"
- Two-bin sort (also GEO, NUM.01): kept as the one sort (A5 allows one); it is the reader choice, not a shape or number rule.
- Player-side, not lesson data (for the coordinator and kit seats): the same frame on every lesson (cream page, yellow button, dots, coins), "FIRST TRY!" / streak banners and coins covering the words, the "Remember?" + "You ___" done screen, "LEVEL CLEAR!", the Show me picture chips (a chain link for "help", a blue circle for a name).

## Screen layout (DESIGN.md 6b, master prompt 4.1)
After the new layout went live (#756): every orange instruction starts with an action word and is never a question (the sort: "Put each one in its bin: friend talk or *school writing*."); every help box is a list of short steps whose first line helps alone and none gives the answer; the sort has no second instruction in the read panel; the write's read panel says only "Eliyahu's report for Rabbi Mizrahi has friend talk." The new read panel printed a find-all's answers (it shows `find:`); fixed in the player in #764 (also merged here). Ship rule 4.1: no wrong answer and no score below 3, so no hold; the 3s (visuals, fun) are listed in the pull request.

## Batch 2 (after going live in #758): the ordered picture, one file per unit
- The lesson now lives in `src/U_G2_LANG_USE.html` (master prompt 4.2, one file per unit). The copy in `src/CoreDataG5.html` stays as a fallback; the unit file wins.
- The hook shows the art desk's picture `lang-use-bus-chat` (order A1: Eliyahu and Yanky on the bus, the farm outside), with the friend line as the hook's text.
- Player: a `photo` picture model (`m:{type:'photo', id, file, w, h, alt, cap}`, drawn with the shared RealPics figure) and no big emoji over a hook whose model is a photo.
- `lang-use-report-page` (same order) is not used yet: on the write screen it showed twice and pushed the typing box down. It stays in the library for a later look.
