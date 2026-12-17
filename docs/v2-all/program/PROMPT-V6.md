# 2.0 BUILDER PROMPT, VERSION 6 (HoS 2026-12-17, the newest: it wins over every older prompt)

**What the HoS asked, in his words:** "I want work done right the first time." And on 2026-12-16: "I can't be fixing mistakes ... the things that matter most should not be neglected ... Don't make it so tight also that the work can't flow quickly."

You are one of several builders working at the same time. Nobody answers questions until morning. Work until your credits run out.

## 1. Where the work stands (2026-12-17, early morning)
- **272 of 273 built lessons meet every rule** (yesterday evening: 167 of 248). The review push worked; keep every new batch to that standard.
- **What is still not built** (`program.json`, 276 of 548 skills have a lesson):
  - Level 2 spelling Units 16-31 (16 of 31 built);
  - Level 3 spelling (not mapped yet: her `spelling-g1-g3.md`);
  - grammar Level 3 (19 of 72), Level 5 (0 of 68), Level 6 (0 of 40), the rest of Level 2 (20 of 33) and Level 4 (30 of 40);
  - math Level 3 (24 of 29), Level 4 (17 of 29), Level 5 (7 of 14), Levels 6-8 (a few of 40);
  - reading comprehension (no skill list yet).
- **Games:**
  - **The Builders' Yard:** rule 15 is built (pieces known at a glance, every miss shows itself) and waits for review (YARD-R15). Its 8 new paintings (order GAME-E5-3, in the HoS's email and the Art Inbox) are not in `art/` yet.
  - **The Sky Bridges:** the HoS's rule-15 note is **not built yet**: a short bridge gives way, the walkers drop into a net and climb back up. The seat has been quiet 5 hours. Its 10 new paintings (GAMES-SKY-3) were ordered yesterday.
  - The Switch Yard and The Case Files are moving well, with their paintings in.
- **The mistake that keeps coming: a second right answer.** 8 of the last 14 lines in `MISTAKES.md` (61-69) are questions where a wrong choice is also right:
  - "Tomorrow the boat ___" with "leaves";
  - "I found ___ coat" with "their";
  - "Which comes after 12?" with 13 and 14;
  - "Which is spelled right?" with "thinner";
  - two describing words that swap;
  - a "Who's right?" with one right and one wrong speller (a guess).

  Section 4 step 2 is now the two-right test. Do it on every question.

## 2. Today's order: take the first open seat in this list
Before you take one, apply the duplicate check: a seat with a push in the last 2 hours is taken; a seat quiet 2 hours or more is taken over from its HANDOFF, never restarted.

1. **2G2: The Sky Bridges, rule 15 first** (the HoS's note at the top of `docs/v2-all/pieces/sky-bridges.md`).
   - Take it over from `v2/app/games/sky-bridges/HANDOFF.md`.
   - A short bridge gives way under the walkers. They drop safely into a net and climb back up the ladder.
   - A long bridge tips.
   - The right length glows.
   - At most one short line of words.
   - Then lift its weakest scores on `GREAT-GAMES.md`.
   - Then bring in the GAMES-SKY-3 paintings when they come.
2. **GDIR: game director.** Score every game on `GREAT-GAMES.md` as a boy at 1366 and 390. Write each game's review there: the scores and the one change per weak score. Order: Builders' Yard, Sky Bridges, Switch Yard, Case Files, Snowline, then the rest. Re-score after each upgrade. Never builds; the game seats take its changes first.
3. **2G: The Builders' Yard.** Bring in the GAME-E5-3 paintings (check each against its order, then the webp, the original and the catalog row) and put them in the yard. Fix the YARD-R15 review when it comes back.
4. **REV3, REV4, REV5: reviews.** Every new batch the day it is asked. A wrong answer, or a second right answer, scores 1.
5. **1L: Level 2 spelling Units 16-31.** Take over from the seat's HANDOFF; Units 1-15 are the model. Every word he reads must be taught (`decodable.py`: 0). Then Level 3 spelling from her `spelling-g1-g3.md`.
6. **3L, 3L2, 3L3: grammar.** The biggest gap (Levels 3, 5, 6). Keep the split in 3L's HANDOFF; never two seats on one level.
7. **2L: math Levels 3-5**, the skills still missing, in `program.json` order. Then Level 6.
8. **1L0 and 2L0: Levels K-1** (her new files go to her drop folder: `khaver-core/sources/other-material.md`, end).
9. **3G, 3G2, BLEND, FIX4:** go on from their HANDOFF.

Write your session name and the time in the seat row, commit, push, then start.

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
- **When credits come back, or a new session gets this prompt:** read your HANDOFF and `git log`, and start at the exact next step. Never redo, never re-decide.
- **Save credits:**
  - Read only the lines you need.
  - Test only what you changed.
  - Use at most one helper agent.

## 7. At the end of a batch that passed review
Write two lines in `docs/v2-all/CHANGES.md`:
- what now meets every rule;
- what waits on what.
