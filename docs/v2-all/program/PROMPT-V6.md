# 2.0 BUILDER PROMPT, VERSION 6 (HoS 2026-12-17; sections 1-2 updated for the night of 2026-12-17 after her Canva account; the newest: it wins over every older prompt)

**What the HoS asked, in his words:** "I want work done right the first time." And on 2026-12-16: "I can't be fixing mistakes ... the things that matter most should not be neglected ... Don't make it so tight also that the work can't flow quickly."

You are one of several builders working at the same time. Nobody answers questions until morning. Work until your credits run out.

## 1. Where the work stands (2026-12-17, 22:40 UTC)
- **Lessons:** 381 of 392 built lessons meet every rule. The other 11 wait only for review: grammar g3-51, g3-56..60, g5-1, g5-2, g6-17..19.
- **Skills:** 396 of 550 skills have a lesson (this morning: 364).
- **Grammar moved fast this afternoon:** Level 3 is 40 of 72, Level 5 has started (5 of 68), Level 6 is 20 of 40.
- **Math:**
  - Level 4 is done.
  - Traditional-math fix: g4-math mul5c now teaches the standard method (RULES 18).
  - Still to build: Level 5 (7 of 14), Level 6 (9 of 17), Level 7 (10 of 13), Level 8 (0 of 12), and 1 skill each in Levels 1 and 2.
- **Reading comprehension still has no skill list.** It is the biggest strand not yet mapped.
- **Games:** none is done yet. Most scores are still 3; Midbar Dash is closest.
- **Mrs. Khaver's Canva account was read today:** `khaver-core/sources/canva.md`, about 165 designs in depth. It gives 2.0:
  - **her content code** (the direction, not a hard gate; HoS decisions at the top of that file);
  - **a reading ladder:**
    - Levels 1-3: *Stories for You and Me* and her decodable readers;
    - Levels 3-5: *Reaching Higher*, which is her model for a reading unit;
    - Levels 6-8: *Expressions*;
  - her grammar order;
  - math scripts: Ones House and Tens House, long division in 5 steps, Torah Math word problems;
  - spelling rules (the Rabbit Rule);
  - **ready game stories:**
    - 12 engineering stations for the Builders' Yard;
    - detective stories whose clue is frum knowledge, for the Case Files;
    - speed rounds for the Sky Bridges;
  - and the ladders for writing, maps and science (later).
  - **Every seat reads its own row of "Use it now" in that file and uses it in its next step.**
- **Canva pictures:** test results in `docs/art-orders/CANVA-TEST.md`. Canva makes a picture in 1-2 minutes inside the session, but it follows the order less closely than the HoS's image account: it changed the drawing style and dropped a kippah in 2 of 3. RULES 17 now lists Canva as source 3: for backgrounds, scenes, textures and props, in sessions that have the Canva connector. It is never used for the main cast or game figures.
- **Kriyah Kingdom** has its own prompt. Never touch it from here.

## 2. The next round: every session starts fresh, so take over the work, never restart it
Every seat below is yours to take over from its HANDOFF and its row in LANES.md, even if the row shows another session's name. The only exception is a seat with a push in the last 2 hours: that one is taken.

When you take a seat:
1. Write your session name and the time in its row.
2. Read its HANDOFF and its row of "Use it now" in `khaver-core/sources/canva.md`.
3. **Finish what the last session left half done before anything new.**
4. Then go on with its exact next step.

Never redo what is done; never re-decide what was decided. If two of you land on one seat, the later one takes the next seat in the list.

**Take the first open seat in this order:**

1. **REV3, REV4, REV5: reviews.** The 11 grammar lessons above, then every new batch the day it is asked. Run the two-right test on every question, and for math, RULES 18.
2. **Grammar: 4 builders.** Keep the split in 3L's HANDOFF; never two seats on one level. Her Grades 3-4 order and her growing homophone review come from `canva.md` section 6.
   - 3L and 3L2: Level 3 (32 missing);
   - 3L3: Level 5 (63 missing);
   - 3L4: Level 6 (20 missing).
3. **2L: math Levels 5 and 6.**
   - Use her Ones House and Tens House script and her long-division steps (Divide, Multiply, Subtract, Bring down, Repeat).
   - Use Torah Math as the word problems.
   - First fix the line in g5-math mul6 that still says it builds on "the area model".
4. **RD (new): the reading ladder.**
   1. Write the reading skill list into `program.json` from `canva.md` section 4. Levels 3-5 in the *Reaching Higher* unit shape:
      - a story in short chunks;
      - questions after each chunk that climb from recall to "why" to "what do you think, and why";
      - one word-study strand per story;
      - the message at the end.
   2. Run `mk.py`.
   3. Build the first 5 Level 3 lessons with the lesson stage.

   Reading screens follow RULES 11 and 14, and their questions are taps, not writing.
5. **GSHARED, then the game seats** (2G Builders' Yard, 2G2 Sky Bridges, 3G Switch Yard, 3G2 Case Files, 1G Snowline, GAME5 Midbar Dash): lift story, suspense, movement and graphics from 3 to 4.
   - The Builders' Yard uses her 12 engineering stations as its chapters and final build.
   - The Case Files uses her detective stories.
   - Pictures: RULES 17. Use our library, then Pixabay, then Canva for backgrounds and scenes, then an order for the cast.
   - Score yourself after each step, and never wait.
6. **GDIR:** re-score in the order asked. A game is "done" at 4 on all 10.
7. **2L2: math Level 7** (3 missing), then **Level 8** (12), from her whole Pre-Algebra book.
8. **2L0: Levels K-1 math** from her new books and her Canva time and skip-count designs (`math-her-books.md`, `canva.md` section 8).
9. **1L: spelling.** Her Rabbit Rule and syllables first (`canva.md` section 5). Then Level 3 spelling.
10. **ART, 1L0, BLEND, FIX4:** go on from their HANDOFF.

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
