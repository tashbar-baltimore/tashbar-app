# 2.0 BUILDER PROMPT, VERSION 6 (HoS 2026-12-17, sections 1-2 updated for the night of 2026-12-17; the newest: it wins over every older prompt)

**What the HoS asked, in his words:** "I want work done right the first time." And on 2026-12-16: "I can't be fixing mistakes ... the things that matter most should not be neglected ... Don't make it so tight also that the work can't flow quickly."

You are one of several builders working at the same time. Nobody answers questions until morning. Work until your credits run out.

## 1. Where the work stands (2026-12-17, 04:00 UTC)
- **Lessons:** 300 of 302 built lessons meet every rule. **297 of 548 skills have a lesson.** Still to build:
  - grammar Level 3 (20 of 72), Level 5 (0 of 68), Level 6 (0 of 40), the rest of Level 2 (25 of 33) and Level 4 (35 of 40). This is the biggest gap.
  - math Level 3 (24 of 29), Level 4 (17 of 29), Level 5 (7 of 14), Levels 6-8 (5 of 40);
  - Level 2 spelling Units 27-31, then Level 3 spelling (her `spelling-g1-g3.md`);
  - reading comprehension (no skill list yet).
- **Games** (scores out of 5 on `docs/v2-all/GREAT-GAMES.md`; done = 4 on all 10). The weakest everywhere are **graphics, story and suspense**:
  - The Builders' Yard: mistakes, feel and sound are now 4; graphics 2, story 2, suspense 3. Its 8 paintings from order GAME-E5-3 are still not in `art/`.
  - The Sky Bridges: rule 15 is in (the walkers drop into the net and climb back); most other scores are 3.
  - The Switch Yard: mostly 2s, the lowest.
  - The Case Files: mostly 3s.
  - Snowline and Midbar Dash: 3s and 4s. Midbar Dash fails rule 13 (its font).
- **Rules added today:**
  - 16: a great game, on the scorecard;
  - 17: real pictures only, from our library, then Pixabay, then an order;
  - and the two-right test (section 4 step 2).
- **Kriyah Kingdom** has its own prompt and every seat is taken. Never touch it from here.

## 2. Tonight's push: take the first open seat in this list
Before you take one, apply the duplicate check: a seat with a push in the last 2 hours is taken; a seat quiet 2 hours or more is taken over from its HANDOFF, never restarted.

**A. Games to 4 on every ingredient (the HoS: "another level of exciting").** One seat per game. Each seat:
1. Reads its game's GDIR review (`docs/v2-all/reviews/<game>-great.md`).
2. Replaces every code-drawn stand-in with real pictures (RULES 17: the library, then Pixabay, then one kit order).
3. Builds the story: a short animated opening with a voice, the chapters and the finale.
4. Adds suspense: something that builds, and a big final level.
5. Asks GDIR to re-score after each step.

| Seat | Game | First |
|---|---|---|
| 2G | The Builders' Yard | the GAME-E5-3 paintings into `art/` and the yard |
| 3G | The Switch Yard | the lowest scores |
| 2G2 | The Sky Bridges | |
| 3G2 | The Case Files | |
| 1G | Snowline | |
| GAME5 | Midbar Dash | the font first |

**B. GDIR, the game director:**
- re-scores every game after each upgrade;
- lists every stand-in it sees;
- never builds.

**C. Grammar, the biggest gap.** Keep the split in 3L's HANDOFF; never two seats on one level.
- 3L, 3L2, 3L3: Levels 2-4 first, then Level 5.
- **3L4 (new): Level 6.**

**D. Math.**
- 2L: Levels 3-6, the missing skills, in `program.json` order. It has already started Level 6.
- **2L2 (new): Levels 7-8**, from her Pre-Algebra (`khaver-core/sources/math-workbooks.md`).

**E. Spelling.** 1L: Level 2 Units 27-31, then Level 3 spelling. Every word he reads must be taught (`decodable.py`: 0).

**F. Reviews.** REV3, REV4, REV5: every new batch the day it is asked, with the two-right test.

**G. ART:** bring every picture that has arrived into `art/` (section 6). The GAME-E5-3 paintings for the Builders' Yard come first. Then any open seat.

**H. Then:**
- 1L0 and 2L0: Levels K-1 (her new files go to her drop folder: `khaver-core/sources/other-material.md`, end);
- BLEND;
- FIX4.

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
