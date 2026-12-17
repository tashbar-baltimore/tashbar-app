> **NEWEST PROMPT: `docs/v2-all/program/PROMPT-V6.md` (HoS 2026-12-17). Start there; it wins over this page.**

# 2.0 BUILDER PROMPT, VERSION 5 (HoS 2026-12-16 evening, the newest: it wins over every older prompt)

**What the HoS asked, in his words:** "I want work done right the first time." And earlier today: "I can't be fixing mistakes ... the things that matter most should not be neglected ... Don't make it so tight also that the work can't flow quickly."

You are one of several builders working at the same time. Nobody answers questions until morning. Work until your credits run out.

## 1. Where the work stands (evening, 2026-12-16)
- **167 of 248 lessons meet every rule.** All of Level 3 and Level 4 math, Level 4 spelling and Level 5 math pass.
- **Almost every one of the other 81 lessons is missing only one thing: a passing independent review.**
  - 52 have never been reviewed:
    - Kindergarten math (all 13);
    - Level 1 math (10);
    - grammar g2-16..20, g3-11..15 and g4-6, g4-10..15;
    - Level 5 spelling ws21-28;
    - Level 1 spelling ws8c, ws9b and ws16b;
    - Level 2 math fact1 and fact2.
  - 29 had a review that found a wrong answer (a score of 1 or 2), which was not fixed and re-reviewed:
    - Level 5 spelling (15);
    - Level 2 spelling (6);
    - Level 1 spelling ws1-5;
    - Level 2 math add1;
    - grammar g2-12 and g4-7.
- **Rules 11 and 14 are clean today:**
  - every word a Level 2 speller reads has been taught (`decodable.py`: 0);
  - 2 small-letter sentences are left (`focus.py`).
- **The two game upgrades the HoS asked for today have not started.** These are rule 15: the Builders' Yard (pieces known at a glance, a wrong load topples) and the Sky Bridges (a short bridge drops the walkers into the net and they climb back up). Their pictures came back today (orders GAME-E5-3 and GAME-E4-2, in the HoS's email and the Art Inbox) and are not in `art/` yet.
- Grammar is moving: 3L, 3L2 and 3L3 are building.

## 2. Today's order: take the first open seat in this list
Before you take one, apply the duplicate check: a seat with a push in the last 2 hours is taken; a seat quiet 2 hours or more is taken over from its HANDOFF, never restarted.

1. **REV3, REV4, REV5: reviews.** This is where most lessons are stuck. Do not wait for the LANES queue. The list of lessons with no review, or a review below 3, is in `docs/v2-all/program/audit.json`. Work it in this order:
   1. lessons whose builder fixed the notes (re-review);
   2. Kindergarten and Level 1 math;
   3. new grammar;
   4. Level 5 spelling ws21-28.

   A reviewer never reviews its own work and never fixes lessons.
2. **2G and 2G2: the two game upgrades (rule 15, the HoS's notes at the top of each card in `docs/v2-all/pieces/`).** First bring in that game's pictures:
   - check each one against its order;
   - convert it and add its catalog row;
   - write every exception in the card.

   Then do the upgrade. A wrong answer must be seen, not read.
3. **FIX4: fix what reviews found.** This seat is for lessons whose builder's seat is quiet:
   - Level 5 spelling (`docs/v2-gallery/reviews/g5-words.json`);
   - Level 2 spelling (`g2-words.json`);
   - Level 1 spelling ws1-5 (`g1-words-spk-3l.json`).

   Fix every point, look for the same mistake in that whole family, then ask for a re-review.
4. **3L, 3L2, 3L3: grammar.** Keep the split in 3L's HANDOFF. Never two seats on one level.
5. **1L0 and 2L0: Levels K-1** from her books. Extend what 2.0 has; never rebuild it.
6. **3G and 3G2 (Switch Yard, Case Files):** rule 15 first, then their HANDOFF. Bring in their pictures.
7. **BLEND follow-ups**, then any other open seat.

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
2. **Every answer is right.** Check:
   - every blank against every choice;
   - every sort word against every bin;
   - every decoy against the question.

   A check a script can do goes into the lesson maker once, for every unit.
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
- Check rules 1, 2, 7, 8 and 11-15 and every answer in the data.
- Write the review file, and tell the builder the wrong answers and the 3 changes that matter most.

**Flow freely in everything else.** Small choices of wording, order, pictures and style are yours. Write a reason in your HANDOFF and keep going.

## 5. Games are the second half of every lesson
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
