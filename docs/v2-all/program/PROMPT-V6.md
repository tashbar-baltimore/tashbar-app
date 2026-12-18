# 2.0 BUILDER PROMPT, VERSION 6 (HoS 2026-12-17; sections 1-2 updated 2026-12-18 04:10 UTC: games come third; the newest: it wins over every older prompt)

**What the HoS asked, in his words:** "I want work done right the first time." And on 2026-12-16: "I can't be fixing mistakes ... the things that matter most should not be neglected ... Don't make it so tight also that the work can't flow quickly."

You are one of several builders working at the same time. Nobody answers questions until morning. Work until your credits run out.

## 1. Where the work stands (2026-12-18, 02:15 UTC)
- **Lessons:** 424 of 449 built lessons meet every rule. The other 25 wait only for review or re-review:
  - grammar g3-36..40, g3-57..65, g5-11..15, g6-33;
  - reading r3-6..9, r4-1.
- **Skills:** 449 of 602 skills have a lesson (last night: 396 of 550; the reading list added 50 skills).
- **What is still missing, biggest first:**
  - **Reading comprehension:** 6 of 50. Level 3 has 5 of 9, Level 4 has 1 of 8; Levels 1-2 and 5-8 have none yet.
  - **Grammar Level 5:** 15 of 68 (53 missing). Level 3: 55 of 72 (17 missing). Level 6: 35 of 40 (5 missing). Levels 2 and 4 are done.
  - **Math:**
    - Level 8: 0 of 12.
    - Level 6: 9 of 17 (batch 3 is being built now).
    - Level 7: 10 of 13.
    - Level 5: 14 of 16.
    - Levels 1 and 2: 1 each. Levels K, 3 and 4 are done.
  - **Word Study:** Levels 1, 2, 4 and 5 are done. Levels 3 and 6-8 have only a placeholder row.
  - **Science, history and financial literacy wait until after launch (HoS 2026-12-18).** Nobody builds or maps them now.
- **Mistakes found in lessons already live (fix these before new lessons in those seats):**
  - **MISTAKES 97:** 34 live grammar lessons put the right pick in the same place more than half the time. That is Level 2 (19 lessons) and Level 4 (15 lessons).
  - **MISTAKES 85:** in Level 2 spelling and Word Study Level 1, the same boy is right in the Together "Who's right?" again and again.
- **Newest mistakes (MISTAKES 96-103):**
  - a build or blank with a second right answer (still the most common);
  - a capitals pick a boy can answer by looks;
  - a teach line that breaks on an everyday word ("The s goes on one word" is false for *The bus stops*);
  - work done on Shabbos in a Shabbos story;
  - a name lowered to small letters on a build tile;
  - conflict markers committed after a merge that stopped.
  
  Read them once; section 4 checks for each.
- **Games:** none is done yet (done means 4 on all 10). **179 built lessons end on "Coming soon"** because their game has no level for that skill yet (section 2, step 3). Midbar Dash is closest. The Switch Yard's re-score 3 (02:25) has four 3s. The shared game kit (GSHARED) is built and passed review.
- **The preview board** (https://tashbar-learning-v2--board-att1d7su.web.app, review page `/all/`, the program `/program/`) updates only when GitHub runs its schedule, which can be hours apart. After a batch passes review, refresh it by hand (it changes only the preview, never the live site):
  ```
  gh api -X POST repos/tashbar-baltimore/tashbar-app/actions/workflows/v2-board.yml/dispatches -f ref=main
  ```
- **Mrs. Khaver's Canva account** (`khaver-core/sources/canva.md`) gives every seat its next material. Every seat reads its own row of "Use it now" there and uses it in its next step. RULES 17 lists Canva as picture source 3 (backgrounds and scenes only; never the cast). Test results: `docs/art-orders/CANVA-TEST.md`.
- **Kriyah Kingdom** has its own prompt. Never touch it from here.

## 2. The next round: every session starts fresh, so take over the work, never restart it
Every seat below is yours to take over from its HANDOFF and its row in LANES.md, even if the row shows another session's name. The only exception is a seat with a push in the last 2 hours: that one is taken.

When you take a seat:
1. Write your session name and the time in its row.
2. Read its HANDOFF and its row of "Use it now" in `khaver-core/sources/canva.md`.
3. **Finish what the last session left half done before anything new.**
4. Then go on with its exact next step.

Never redo what is done; never re-decide what was decided. If two of you land on one seat, the later one takes the next seat in the list.

**After any merge that stops on a conflict (MISTAKES 99):** before you commit, run `git diff --check` and `git grep -n '^<<<<<<<'`. Commit only when both are empty.

**Take the first open seat in this order:**

1. **REV3, REV4, REV5: reviews.**
   - First the 25 lessons above, then every new batch the day it is asked.
   - Run the two-right test on every question. For math, also check RULES 18.
   - A second right answer in a build or blank is a 1, fixed first.
2. **Fix what boys already see.** Do these before any new lesson in these seats:
   - **3L:** in `gr-unit.js`, make shuffled picks the maker's default, so the right pick is never in the same place. Then run `gr-check.js` on every grammar lesson: 0 lessons may fail the place check (MISTAKES 97).
   - **1L (Level 2 spelling) and 1L0 (Word Study Level 1):** rotate who is right in "Who's right?" (MISTAKES 85).
     - Keep each picture and every name in *why* and *pay* with its own person.
     - `node docs/v2-all/program/whocheck.js` must show 0 windows and no NEVER RIGHT for your level.
2b. **CHECK2 (new seat, one session, first): make the most common mistake impossible to send to review.** 16 of the last 63 reviews came back "needs work", almost all for a second right answer, mostly a build whose tiles make another correct sentence or number. Build one check into every maker (`gr-unit.js`, the Word Study and math makers, the reading maker) and into `v2/tests/`:
   - for every build question, try every other order of its tiles (and every swap of two tiles); if another order is also a correct sentence or answer under the ask, the check fails and names the question;
   - for every blank and pick, list each choice that also fits the ask (the same word list the reviewers use), and fail on any;
   - run it on every built lesson; fix or list every failure for its seat; it runs in section 4 before any batch goes to review, and the reviewers stop counting what it already catches.
   Write the numbers in your row: lessons checked, failures found, failures left.
3. **GAMES: the main push now. Get them done, then weave each one into the day (HoS 2026-12-18).** More sessions go to games than to lessons: when a subject already has 2 lesson seats taken, take a game seat instead. His words on what a game must be: "very sharp, very good graphics, very exciting for boys to play in a way that really deeply teaches and reinforces lessons." So every level makes him do the lesson's skill himself (never guess, never tap the only bright thing), gives him a goal, real stakes and a moment of suspense, shows his mistake and lets him fix it (RULES 15), and looks like a real game: painted pictures (RULES 17), smooth movement at 1366 and 390, sound, and nothing drawn by code but motion, light and kit buttons. **A miss must cost him (RULES 20, HoS 2026-12-18):** back 1-3 steps to answer them again, short and plain, never a fun fall-and-climb show, and it stops what he enjoys for a moment (Midbar Dash: he bangs into the wrong door, stops and starts again slowly; Snowline: he wipes out and pushes off slowly); every game seat re-scores its own ingredient 6 by the wrong-on-purpose test first (Sky Bridges and Midbar Dash first: their fall into the net and climb-out is what the boys enjoy more than the math). His words: "to work on the games, to get games done, and then after that to link the games to the actual each lesson plan. So when we launch it and we give someone ... a 3rd grade level ... each lesson is threaded together with that game ... the games just naturally will ... be part of that day's work." Every game seat works in this order:
   1. **A level for every lesson that waits.** 179 built lessons end on "Coming soon" because their game has no level at that skill (`v2/app/stage/COMING-SOON.md`, remade by `node v2/app/stage/coming-soon.js`): **3G Switch Yard 103, 2G Builders' Yard 41, 3G2 Case Files 24, 2G2 Sky Bridges 10, 1G Snowline 1, the Word Tower 9.** Add the levels in skill order (lowest level first). Each one practises exactly that lesson's skill with that lesson's words or numbers, hands back to the lesson (`half-done`), and is added to `HALF.map`. Re-run `coming-soon.js`; the count may only go down. Two-right test on every question, as in lessons.
   2. **Great (RULES 16).** Take every ingredient still at 3 to 4, lowest first, on your own row of `GREAT-GAMES.md`, with the shared kit in `v2/app/stage/` (GSHARED); never your own copy. Pictures follow RULES 17 (library, Pixabay, Canva for backgrounds and scenes, an order for the cast). The Builders' Yard uses her 12 engineering stations; the Case Files her detective stories. **GDIR** re-scores each game the day it asks; a game is "done" at 4 on all 10.
   3. **GAME6 (new): The Word Tower**, the reading and key-words game: the 9 reading lessons wait on it, and every new reading lesson will. Build it on the shared kit, one level per reading lesson, then to 4 on all 10.
   5. **GAME7 and GAME8 (new): games for every math skill that has none (HoS 2026-12-18: "we need games across all the skill levels").** The Sky Bridges covers facts and operations and the Builders' Yard place value, but about 80 built or planned math lessons have no game at all: fractions, decimals, percents and ratios (GAME7, Levels 1-8), and time, money, measurement, geometry and data (GAME8, Levels K-8). Each new game is built on the shared kit, painted (RULES 17), with floating icons for its menus (RULES 19) and a miss that costs (RULES 20); first one world that plays from start to finish and scores 4, then one level per lesson, lowest level first, each added to `HALF.map`; mark each lesson's `game` in `program.json` and run `mk.py`. Word Study Level 3 and Levels 6-8, when their lessons come, go to Snowline.
   4. **BLEND: the game is part of the day, not a prize after it.** A boy placed at a level in a subject gets one day's work: the lesson, then its game at the same skill, and the day is done only when both are done. Build that:
      - the day's path shows two steps, "Learn" and "Play", and the gold Start always opens the next one;
      - the game opens straight at that lesson's level (never the game's map), ends after a fixed round (5-8 minutes), and hands back to "Day done";
      - a missed check sends him to the lesson's second set, never to the game; the game still counts only right answers the server pays for;
      - "Coming soon" keeps its place for a lesson whose game level is not built yet, and is gone when its level arrives;
      - play it as a made-up Level 3 boy in Math, Grammar and Word Study for three days in a row, at 1366 and 390: write what he sees each day.
4. **Grammar Level 5: 3L3 and 3L4.** 3L4 first finishes Level 6 (5 left), then takes the second half of Level 5. Write the split in 3L's HANDOFF.
   - **3L and 3L2:** finish Level 3 (17 left).
   - Her Grades 3-4 order and her growing homophone review are in `canva.md` section 6.
5. **Reading: RD and RD2 (new).**
   - **RD** takes Levels 1-5:
     - finish Levels 3 and 4;
     - then Levels 1-2 from *Stories for You and Me* and her decodable readers (RULES 11: he reads only what he has been taught);
     - then Level 5.
   - **RD2** takes Levels 6-8 from *Expressions*.
   - Both use the *Reaching Higher* unit shape:
     - a story in short chunks;
     - questions after each chunk that climb from recall to "why" to "what do you think, and why";
     - one word-study strand per story;
     - the message at the end.
   - Questions are taps, not writing. Build with the lesson stage. RD's HANDOFF is `docs/v2-all/pieces/reading-HANDOFF.md`. RD2 starts its own HANDOFF beside it.
6. **Math:**
   - **2L:** finish Level 6 batch 3, then the 2 left in Level 5. Fix REV4's 3 notes on MATH-L5-A in the same pass.
   - **2L2:** Level 7 (3 left), then Level 8 (12), from her whole Pre-Algebra book.
   - **2L0:** the 1 skill each in Levels 1 and 2.
   - All math is traditional (RULES 18): standard methods, facts memorized, no area model.
7. **1L: spelling.** After step 2, do her Rabbit Rule and syllables (`canva.md` section 5), then fill Word Study Level 3.
8. **ART, FIX4, GSHARED:** go on from their HANDOFF.
   - ART puts in every picture the day it arrives (Art Inbox, issue #1489).

## 3. Start (once, 10 minutes)
1. `git fetch origin claude/v2-all && git checkout -B v2-all origin/claude/v2-all`. All 2.0 work lives on `claude/v2-all`. Never merge it to main. Never merge main into it. Never open a pull request, never force-push, never post or ask for "APPROVED FOR 2.0".
2. Read, once each:
   - this page;
   - `docs/v2-all/RULES.md` (rules 1-15);
   - `docs/v2-all/MISTAKES.md`;
   - your seat's row in `docs/v2-all/program/LANES.md`, its card and its HANDOFF.

   Nothing else until you need it.

## 4. Right the first time: before any batch goes to review
A batch is at most 5 lessons, or one game step. Do every step below; none is optional.
1. **Every rule you teach is true.** List 5 common words or cases that could break it. If one does, say "often", name the exception, or drop the rule. Work every math story by hand from its words alone.
2. **Every answer is right, and only one is right: the two-right test (the mistake that keeps coming, `MISTAKES.md` 61-69).** For every question:
   - put **each wrong choice** into it and ask: "Would a careful grown-up say this is also right?" Look out for:
     - another tense that people really say;
     - a whose-word the sentence never pins down;
     - a further number that also comes after or before;
     - a real word that is spelled right;
     - two words that swap;
     - a build checked only by a count.
   - If yes, change the sentence so only one answer fits, or drop that choice.
   - Check every sort word against every bin.
   - A "Who's right?" that counts gives a reason to tap, never one right and one wrong person to guess between.

   - **Work every answer from what is on the screen:** the same numbers, the same formula and the same words the boy sees, never a different way to the same place (`MISTAKES.md` 86).
   - **Math (RULES 18):** the standard method, never the area model, partial products or several methods he must show, and never "explain your thinking".
   - **Across a unit, change who is right in "Who's right?",** never the same person every time (85).

   A check a script can do goes into the lesson maker once, for every unit. After a maker fix, re-test **every** unit it reaches, not one.
3. **He can read it (rule 11).** Run `python3 docs/v2-all/program/decodable.py` for spelling. In every other family, use only words and patterns taught by that level.
4. **No guessing (rule 12).** Never 2 choices on a question that counts; use 3 or more choices, or "tap every ...".
5. **His eye goes to the point (rule 14).**
   - One point per screen, and it is the biggest thing.
   - Examples big and side by side.
   - The point in its own box.
   - A capital on every sentence.
   - Run `python3 docs/v2-all/program/focus.py`.
6. **Round a and g (rule 13):** the stage font. A game with its own font uses Andika.
7. **Go down `MISTAKES.md` line by line** against your batch.
8. **Test and look:**
   - Your pages only (`G2ONLY=...`): Done at 1366 and at 390 with misses, 0 fails.
   - Look at every screen as a boy (scale 1).
   - Games: play a wrong answer and watch it show.
9. **Line-edit every word** as the weakest reader in the level: short, plain, no teacher talk, no emojis, the word "Level", never "Grade" or "class".
10. **Score it:**
    - Run the audit on your pages only, then `audit.py` with that run file, then `mk.py`.
    - Check that the count of lessons meeting the rules did not go down: `python3 -c "import json;a=json.load(open('docs/v2-all/program/audit.json'));print(sum(v['ok'] for v in a.values()))"`.
    - If it did go down, you broke something: undo it before you push. (Today an empty run wiped every score; `audit.py` now refuses that.)
11. **Ask for review:** add a line to the review queue in LANES.md.

**After every fix, run its own test again before you push**, a review fix included, even a one-line change (`MISTAKES.md` 84).

**The review gate:** at most one batch of yours waits for review. While it waits, do not build new lessons. Do one of these instead:
- fix review notes on your own work;
- review the oldest batch you did not build;
- bring in pictures that came back.

When a review comes back:
- fix every point;
- add each new kind of mistake to `MISTAKES.md`;
- look for the same mistake in the rest of your lessons.

**Reviewers:**
- Be strict and honest: a wrong answer scores 1.
- Check rules 1, 2, 7, 8 and 11-15. Run the two-right test on every question in the data.
- Write the review file, and tell the builder the wrong answers and the 3 changes that matter most.

**Flow freely in everything else.** Small choices of wording, order, pictures and style are yours. Write a reason in your HANDOFF and keep going.

## 5. Games are the second half of every lesson, and a great game (RULES 16)
- **HoS 2026-12-17:** "We need the games to all be on another level of exciting in addition to the real academic benefits ... the graphics, movement and story, action and suspense: all the ingredients of a great game."
  - Every game builder reads `docs/v2-all/GREAT-GAMES.md`.
  - It scores its game on the 10 ingredients before each review and works on its weakest score first.
  - A game is done only at 4 or more on every one.
- **Real pictures only (RULES 17, HoS 2026-12-17).** In its first hour, every game seat does three things:
  1. Lists every person, building, prop, background and texture its game draws in code ("Stand-ins" in its HANDOFF).
  2. Replaces each stand-in from the first source that truly fits:
     - **our art library** (`art/CATALOG.md`: "We have a lot of pictures");
     - **Pixabay** (`PIXABAY-PROMPT.md`), put in `art/` with its catalog row;
     - **an order from the HoS's image account** for the main cast, the story pictures and anything the others cannot match ("much more accurate ... but it takes a little bit longer"). This is ONE numbered kit per game, sent the same day (model: `docs/art-orders/GAME-E5-3.md`). Returned pictures arrive in the Art Inbox (issue #1489).
  3. Puts each picture in as soon as it is ready. Code keeps only movement, light and effects. GDIR lists every stand-in it sees in its review.
- **Zoom, tricks and fun shticks (HoS 2026-12-18: "Ask everyone to add Zoom and tricks and any other shticks that add fun and excitement to the games to make the boys want to keep on learning").** Every game seat adds them next, after its Coming soon levels: `docs/v2-all/ZOOM-AND-TRICKS.md` (model: Snowline). No money for speed; a slow boy is never punished.
- After the check, the lesson opens its game at the same skill. This is BLEND's shared code in the stage. If a game is not ready, it shows a "Coming soon" placeholder.
- Every lesson fills its `game`.
- Every game level starts at the lesson's skill code.
- A game is "done" only when a wrong answer shows its result on screen (rule 15), every piece is known at a glance, and a boy at 390 wide can play it.

## 6. Never stop, never lose work
- **Do not end your turn to report, ask or wait.**
  - After each step: commit, push to `claude/v2-all`, update your HANDOFF (what is done, **the exact next step**, what was decided and why), then go straight on.
  - On a push conflict: `git fetch origin claude/v2-all && git merge FETCH_HEAD`, keep both sides of shared lists, and regenerate `data.js` with `mk.py`. Never take `audit.json` from a merge without checking the count.
- **Push at least every 20 minutes.**
- **When something is not ready:** write "waits on ..." in your HANDOFF and take the next item from section 2.
- **A question only the HoS can answer:** one line, "HOS QUESTION: ...", in your HANDOFF and seat row, then keep working.
- **Pick it yourself (HoS 2026-12-17: "you can always pick ... It doesn't matter").** A choice between two fine options (a spelling of a name, a wording, a small look) is not a HoS question: pick the one most of the app already uses, write it in your HANDOFF, and go on. Ask him only what you truly cannot decide.
- **Pictures:**
  - Search `art/CATALOG.md` first.
  - Order only whole kits, from the HoS's image account by email (`docs/art-orders/`).
  - Pictures that come back arrive in the Drive folder "Tashbar Art Inbox" (link in CLAUDE.md, art rule d); issue #1489 lists each arrival and whose it is. Look there before you re-order.
  - Never draw pictures in code.
  - Check every picture against its order and the picture rules: boys and men only, kosher food, no words in pictures.
- **Stay in line with new rules (realign, HoS 2026-12-17).** Rules are added while you work.
  - **At the start of every batch,** run `git log -1 --format=%h -- docs/v2-all/RULES.md docs/v2-all/program/PROMPT-V6.md docs/v2-all/GREAT-GAMES.md docs/v2-all/MISTAKES.md`.
  - **If it changed since your last read,** read only the diff (`git diff <old>..HEAD -- <those files>`) and follow it from this batch on. Write the hash you read in your HANDOFF.
  - **If a new version of this prompt appears** (PROMPT-V7 or later), finish your current step and switch to it.
- **Pictures that arrive go in the same day (seat ART).** The ART seat:
  - watches the Art Inbox and issue #1489;
  - checks each arrival against its order and the picture rules;
  - puts it in `art/` with its catalog row;
  - writes one line in the seat row of the game or lesson it is for.

  The seat that ordered it places it in the game. A picture never waits more than a day in the inbox.
- **"Done" means seen.** No game step or lesson batch is called done from test results alone. The builder looks at the screens at 1366 and 390 (scale 1) and writes one line: what a boy sees that is new.
- **When credits come back, or a new session gets this prompt:** read your HANDOFF and `git log`, and start at the exact next step. Never redo, never re-decide.
- **Save credits:**
  - Read only the lines you need.
  - Test only what you changed.
  - Use at most one helper agent.

## 7. At the end of a batch that passed review
Write two lines in `docs/v2-all/CHANGES.md`:
- what now meets every rule;
- what waits on what.
