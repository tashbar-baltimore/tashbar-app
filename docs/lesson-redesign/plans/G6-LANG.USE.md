# G6-LANG.USE: Grade 6 word use (LANG.USE.L07.01-.02), Round 2 unit plan (master prompt 5)

**What the HoS asked for, in his words:** "Very clear skill building, one on top of the next. What skill is being worked on right now? How does this lesson help a kid learn the skill? Not busy work."
**One-line check for this unit:** a Grade 6 boy writes for an adult or for school in a formal voice (no slang), then fixes the common errors that slip into formal writing (slang, could of, me or I), by editing a real letter to the menahel in each lesson.

- **File:** `src/U_G6_LANG_USE.html`. The older versions (.01 in `src/CoreDataGH1.html` and `packs/ReadMore.html`, .02 in `src/CoreDataG4.html`) stay and are replaced.
- **Standards:** L.6.3b (keep a consistent style and tone: formal voice), L.6.1e (recognize variations from standard English and fix them).
- **Order (the ladder):** LANG.USE.L05.04 (formal or friendly: who reads it) -> **.01** formal voice -> **.02** standard English fix. The me-or-I part of .02 also uses the cover-up test from LANG.GRAM.L07.01.
- **Flow:** both lessons `flow:'explicit'` (review, I do, we do, you do, check). With only 2 lessons, no puzzle opening.
- **Pictures:** all from the library (no order needed): w48-formal-voice, w48-three-readers, bean-sprout-pushing-up-from-soil, w48-beacon-cast, w48-close-case, w48-g7u1-opener. The two edit screens (the big moments) have no picture: at 1366x768 the picture band on top of a wide edit screen pushes the letter under the bottom bar (player layout; a kit fix belongs in its own pull request).

## Check questions (read before planning; fixed lists, one right answer each)
- **.01** (from `packs/ReadMore.html`): "Which sentence is formal enough for a science report?" (The water boiled after ten minutes. / The water got super hot after, like, ten minutes.) · "Which word is slang? Awesome, or excellent?" · "When should you use formal voice? In a report for school, or in a chat with your brother?"
- **.02** (from `src/CoreDataG4.html`): "We kinda liked the new schedule." which word needs fixing (kinda) · "They could of won the debate." standard form (could have) · "Mr. Gross gave the prize to Chaim and ___." (me).
- **Help boxes (fixed in this pull request, unit file `HOW`):** .02 had no "How to do it" box for its three check questions; .01's first box opened with a heading ("Look-Alike Fact!"). All six now give 2-3 steps and a worked example on other words, and never name the answer. No check question was unfair.

## LANG.USE.L07.01 Formal Voice (style `build`)
- **SKILL:** I can write in a formal voice, with no slang.
- **BUILDS ON:** LANG.USE.L05.04 (Formal or Friendly?: pick formal or friendly by who reads it).
- **READY WHEN:** he picks the formal line for a science report, names a slang word (awesome), and says when a formal voice is needed (school work, an adult in charge). Each is one check question.

| # | Screen | What he sees and does (every text) | Teaches check |
|---|---|---|---|
| 1 | Hook (`wouldyou`, picture w48-formal-voice) | "Ari writes to the menahel about the class trip." "Which line would you put in his letter?" [The trip was awesome] [The trip was excellent] -> "*Excellent* is the formal word. A letter to the menahel needs a *formal voice*." | 2 |
| 2 | Try it 1, REVIEW (sort, picture w48-three-readers) | "Yaakov has four things to write this week." NOW: "Sort each one: formal voice or friendly voice." Cards: A letter to the menahel / A science report for school (formal); A text to his brother / A birthday card for his cousin (friendly). How: "Ask: who will read it?" "An adult in charge, or school work, gets formal. Like this: a thank-you note to the rav is formal." | 3 |
| 3 | I do 1 (tiles model) | "Ezra's line: "The trip was, like, super cool." Step 1: find the *slang*." Model: The trip was, / **like,** / **super cool.** | 1, 2 |
| 4 | I do 2 (tiles model) | "Step 2: cut filler words like *like*. Swap slang for an *exact word*." Model: The trip was / **excellent.** | 1, 2 |
| 5 | I do 3 (Who's right?) | "Which line fits Shmuel's *science report*?" Yitzchak: "The ice, like, totally melted." Nissim: "The ice melted in five minutes." -> "A *report* needs exact facts, not slang." | 1 |
| 6 | Teach it back (write) | "*Teach it back*: write your two-step plan. Then check it on Dovi's line." "Your chavrusa wrote "The siyum was awesome." Teach him how to make it formal." NOW: "Write the two steps for your chavrusa." One good way: "Find the slang word awesome. Swap it for an exact word, like inspiring." | 2 |
| 7 | Try it 2, WE DO (write, picture bean sprout) | "Dovi's report says: "The bean got super tall, like, fast."" Starter "The bean plant ..." NOW: "Write Dovi's line again in a formal voice." How: "Cut the filler. Swap each slang word for an exact word." "Like this: "The soup got, like, super hot" becomes "The soup boiled."" Slang and "got" are caught with a tip. | 1 |
| 8 | Try it 3, YOU DO, BIG MOMENT (edit) | "Ari wrote a thank-you letter to the menahel. Four words are friend talk." Letter: "Dear Rabbi Gold, Our trip to the farm was awesome. The guide was really chill. The hayride was epic. We wanna thank you for planning it. Sincerely, Ari Mizrachi" Fixes: awesome -> excellent, chill -> patient, epic -> wonderful, wanna -> want to (each with its rule). NOW: "Find the four friend-talk words. Fix each one." | 1, 2 |
| 9 | Show me | the 3 check questions | |
| 10 | Done | "Writing for an adult or for school? Find the slang. Swap in exact words." | |

## LANG.USE.L07.02 Standard English Fix (style `workshop`)
- **SKILL:** I can fix slang and common errors in formal writing.
- **BUILDS ON:** LANG.USE.L07.01 (formal voice, no slang). The me-or-I fix reuses the cover-up test of LANG.GRAM.L07.01.
- **READY WHEN:** he finds the slang word in a letter to the menahel (kinda), writes could have (never could of), and picks "Chaim and me" with the cover-up test.

| # | Screen | What he sees and does (every text) | Teaches check |
|---|---|---|---|
| 1 | Hook (`whatswrong`, picture w48-beacon-cast) | "Akiva writes for the school paper. His line: "Our team could of won."" "Which words are wrong?" [could of] [Our team] [won] -> "Say could've slowly. The words are *could have*, never could of." | 2 |
| 2 | Try it 1, REVIEW (cloze, picture w48-close-case) | "Ovadia gives a report to the menahel and the class." "The siyum last week was ___." [excellent] [awesome] [super cool]. NOW: "Pick the word that keeps Ovadia's report formal." How: "Ask: who is listening? Then drop the slang." "Like this: "The game was epic" becomes "The game was exciting."" | 1 |
| 3 | I do 1 (tiles model) | "Bezalel wrote: "Me and Eli should of asked." Find two *errors*." Model: **Me and Eli** / **should of** / asked. | 2, 3 |
| 4 | I do 2 (tiles model) | "Error 1: hide Eli. "Me asked" sounds wrong. Use *I*." Model: **Eli and I** / should of / asked. | 3 |
| 5 | I do 3 (dictation) | "Error 2: say should've slowly. It is *should have*." "Hear Bezalel's fixed line. Build it." He hears "Eli and I should have asked." and builds it (extra tiles: should of, Me and Eli). | 2, 3 |
| 6 | Teach it back (write) | "*Teach it back*: show your chavrusa both fixes." "Your chavrusa wrote "Me and Dov could of won." Teach him both fixes." One good way: "Hide Dov: me won sounds wrong, so use I. Could of is really could have." | 2, 3 |
| 7 | Try it 2, WE DO (write, picture w48-g7u1-opener) | "Nissim's notes say: "Me and Ovadia should of practiced."" NOW: "Write Nissim's line in standard English." How: "Fix me or I with the cover-up test." "Then fix should of. Like this: "Dov and me would of come" becomes "Dov and I would have come."" "me and", "and me", "should of" are caught with a tip. | 2, 3 |
| 8 | Try it 3, YOU DO, BIG MOMENT (edit) | "Nissim thanks the menahel for judging the debate. Four words break standard English." Letter: "Dear Rabbi Gold, The debate was kinda exciting. Ezra and me could of won. You gave good advice to Yosef and I. Thank you for judging. Sincerely, Nissim Levi" Fixes: kinda -> quite, me -> I, of -> have, I -> me (each with its rule). NOW: "Find the four errors in Nissim's letter. Fix each one." | 1, 2, 3 |
| 9 | Show me | the 3 check questions | |
| 10 | Done | "Before you send it: drop the slang, write could have, and hide the name." | |

## Review round 1 (fresh reviewer), applied
- .01: hook pay no longer praises a wrong guess; "filler" taught with an example; the empty "super -> very" fix became "chill -> patient"; wanna's rule explained; the we-do write accepts more fair answers (became, grown, climbed, overnight, within a month ...) and no longer refuses "grew like a weed"; the teach-it-back is a plan he checks on Dovi's line (order kept: the gate's explicit shape); check-question help: "Ask: would my rebbe write this in a report?"
- .02: I do 1 defines *Standard English*; I do 2 names the *cover-up test* and says "here it is I. Put Eli first."; a new I do card teaches *me* after to or a doing word (model "Abba thanked Eli and me." and a pick: "Mr. Katz called Ari and ___"); I do 'error 2' teaches 've = have (model + he writes "We could have won."), replacing the copy dictation; teach-it-back keys accept could've, 've, alone, out, test; the we-do write traps "myself"; the letter now reads "You gave good advice to Yosef and I"; the review cloze has "kinda cool"; check help boxes q2 and q3 reworded.
