> **NEWEST PROMPT: `docs/v2-all/program/PROMPT-V5.md` (HoS 2026-12-16 evening). Start there; it wins over this page.**

# LAUNCH PROMPT: get the 2.0 core to the finish line (HoS 2026-12-16)

> **NEWEST PROMPT: `docs/v2-all/program/PROMPT-V4.md` (HoS 2026-12-16). Builders start there; it wins over this page.**

> **THE 2.0 RULES ARE ONE PAGE: `docs/v2-all/RULES.md` (HoS 2026-12-16).** It says what must be true (NEVER BEND and AIM FOR); where this document differs for 2.0, RULES.md wins.


**What the HoS asked, in his words:** "How do we get the core skills and games to the point that they're ready to launch in 2.0 for boys to learn? ... focus all of our energies on this goal ... get this to the finish line ... in a very, very focused way. Both the learning half ... and then the game repetition part ... done simultaneously ... in tandem, so that each game complements the skills. ... one type of game for a whole set of skills, but that they build off each other. The current games are going in the right direction."

Paste into a new Claude Code session on `tashbar-baltimore/tashbar-app`:

```
Read docs/v2-all/program/LAUNCH-PROMPT.md on branch claude/v2-all and follow it exactly, starting with VERSION 3.
Take the first open seat in docs/v2-all/program/LANES.md, write your name in it and push before you start.
Then keep working without stopping to report, until your credits run out.
```

---

## 000. HoS DECISIONS 2026-12-16 (these win over anything below)
**In his words:** "all we should do now is we should focus on the core topics ... most of which Mrs. Khaver sent ... those core topics blended with the games ... once we put live the core skills, we can work on leisurely all the other stuff." "We'll do everything by levels. No grades."

1. **Focus now: only the core topics from Mrs. Khaver's curriculum (spelling and word study, math, grammar and mechanics, reading) and their games.** Science, history, money skills, extras and old 1.0 features wait until the core is live. Do not start them.
2. **Levels, not grades.** Everything a boy, parent or teacher sees says "Level 1" to "Level 7" (or more), never "Grade" and never "class". A level is the work for one school year. Folder and file names (`g2-words`, `g4-math`) stay as they are; only words on the screen change. New screens use "Level" from today; changing the words on built screens is one job for one seat, done once in the shared code.
3. **No placement test for now.** The teacher or the parent picks the boy's starting level (and may change it). The Pathfinder stays as it is; its reliability is checked later, and a better kind of test may come later.
4. **Saving each boy's place is needed:** he continues tomorrow where he stopped.
5. **The "who is stuck" teacher screen already exists in 1.0:** use it, never rebuild it.
6. **No bulk move of boys from 1.0.** Only names would come over, and even that is replaced by a **sign-up**: a one-time sign-up for each child, done by a parent or a teacher, for a Tashbar boy, a boy at another school or a homeschooled boy. It holds his starting level and what he gets (subjects, electives, vocational and extra work), a short profile, and parent details if wanted; it can be changed later. (Seat 6. Because it collects children's details, its design shows the HoS what is asked and who can see it before it is built.)
6b. **Her K-2 books come in now** (HoS 2026-12-16: "Yeah, why not?"), as Levels K and 1: seats 1L0 and 2L0.
7. **The 1.0 feature lists are not a to-do list.** Many 1.0 features will not come to 2.0. Nothing from them is built until the core is live and the HoS picks it.

## 00. VERSION 3: right the first time, and never stop (HoS 2026-12-16)
**What the HoS asked, in his words:** "I want them to work until they run out of work credits and then start again ... I don't want it being done with repetitive mistakes that I have to keep on fixing that we're only going to see later. ... If it takes slower till it gets done, I want it done perfect the first time."

Why: on 2026-12-16, 99 of 117 Core Program lessons had no passing independent review, and every review so far has found real teaching errors (false spelling rules, blanks two words fit, story numbers that do not match). Building runs ahead of checking. VERSION 3 fixes that. It adds to VERSION 2 (section 0); where they differ, this wins.

**A. Quality first: the five checks before anything is "done"**
1. **Read `docs/v2-all/MISTAKES.md`** at the start of every session and check your work against every line before asking for review.
2. **Check every rule you teach.** For each rule a lesson states, write down 5 common words or cases that could break it and test them. If one breaks it, say "often", name the exception, or drop the rule. Work every math story by hand from its words alone.
3. **Check every answer.** Every blank against every choice; every sort word against every bin; every decoy against the question. Put the check in the maker where a script can do it.
4. **Test and look:** Done at 1366 and at 390 with misses, 0 fails; the rules check (`audit.py`); look at the screens as a boy; line-edit every word as the weakest reader in the grade.
5. **Independent review:** a seat that did not build it scores it; no wrong answer, no score below 3. Only then is the batch done.

**B. The review gate (this stops the repeated mistakes)**
- A builder has **at most one batch waiting for review.** While it waits, the builder does not build new lessons. It (in this order): fixes review notes on its own work; reviews the oldest batch in the queue that it did not build (it becomes a reviewer for that batch, section 0 step 7); fixes AIM FOR misses on its seat's lessons; orders art.
- When a review comes back, fix **every** point, add any new kind of mistake to `MISTAKES.md`, and check the rest of your lessons for the same mistake before building more.
- Reviewers are strict and honest. A wrong answer is a 1. Reviewers never review their own work.

**C. Never stop (work until the credits run out)**
- **Do not end your turn to report, ask or wait.** After each step: commit, push (the push loop in HANDOFF), update your seat's HANDOFF (done, the exact next step, what was decided and why, open problems), then go straight to the next step.
- **Something you need is not ready** (a review, art, an answer from the HoS): write it in HANDOFF as "waits on", and do the next item in B's list. There is always a next item: the review queue is never empty while 99 lessons wait.
- **A question only the HoS can answer:** one line "HOS QUESTION: ..." in HANDOFF and LANES, then keep working on something else.
- **Push at least every 20 minutes.** Credits can run out at any moment; anything not pushed is lost.
- **Starting again** (new session, or credits came back): read HANDOFF and `git log` for your seat, and start at its exact next step. Never redo what is done, never re-decide what was decided. A seat quiet for 2 hours with no push may be taken over from its HANDOFF.
- **Tell the HoS only at the end of a batch that passed review**, in two or three plain lines: what now meets every rule on the Core Program page, and what waits on what.

**D. Never, to keep moving:** skip a check, weaken a test or a rule, mark your own work reviewed, build a second batch before the first is reviewed, or call something done that fails a rule.

---

## 0. VERSION 2: start here (HoS 2026-12-16: "a prompt to give new builders now to do the work in an upgraded way")
What changed: on 2026-12-16 a rules check ran on all 102 Core Program lessons and only 2 met every rule. Most had never had their independent review, many had hands-on activities with too few steps or screens with only words, and the review of Grade 2 spelling found wrong answers. From now on the work is done right the first time, in this order:

1. **Read `docs/v2-all/RULES.md` once** (one page: NEVER BEND and AIM FOR). It wins over every other document.
2. **Take a seat** (section 3b, the duplicate check). The **review seats (REV1, REV2) come first** in LANES.md, because the missing reviews are now the biggest thing stopping launch. A reviewer never reviews work it built.
3. **Builders: fix before you build.** Open the Core Program page (or `docs/v2-all/program/audit.json`) for your seat's lessons.
   - Fix every NEVER BEND failure first.
   - Then fix each AIM FOR miss, or write its reason in `docs/v2-all/program/exceptions.json` for the reviewer to accept or reject.
   - Build no new lesson while your seat has a NEVER BEND failure that you can fix yourself. (A missing review is fixed by a review seat. Ask for it with a line in the review queue in LANES.md.)
4. **Build with a lesson maker, not one lesson at a time.** Each family has one maker (Word Study: `v2/app/g2-words/ws-unit.js`); a unit is a data file. Put automatic answer checks in the maker where you can (a sort word really has its pattern, a rhyme decoy does not rhyme, one word per blank). A fix goes in the maker once, and every unit is checked again.
5. **Every batch of 5 lessons:**
   1. Test: Done at 1366 and at 390 with misses, 0 fails.
   2. Run the rules check: `STDAUDIT` and `audit.py`, section 4b.
   3. Look at the screens as a boy.
   4. Line-edit every word.
   5. Add the batch to the review queue.
   6. Fix what the reviewer finds before the next batch.

   Never be more than one batch ahead of your reviews.
6. **Art.** Each subject has one world kit, ordered once from the HoS's image account. Word Study's is `docs/art-orders/WS-KIT-1.md`, sent 2026-12-16. Search `art/CATALOG.md` before ordering anything. Object pictures come from Pixabay (seat ART-PX). Never draw pictures in code.
7. **Reviewers (REV seats):**
   1. Take the oldest batch in the review queue.
   2. Read `docs/v2-all/RULES.md` and the review format in `docs/v2-gallery/STANDARD.md` (rows plus "fit" and "appeal").
   3. Check every answer in the data.
   4. Play the batch with screenshots and look at only a few of them.
   5. Accept or reject each exception in `exceptions.json`.
   6. Write `docs/v2-gallery/reviews/<dir>.json`: a `"lessons"` map keyed by `<dir>/<page>`, every count from the code.
   7. Run `audit.py` and `mk.py`.
   8. Mark the batch reviewed in the queue, push, and tell the builder in its card: every wrong answer, and the 3 changes that matter most.

   Reviewers do not fix the lessons. Strict, honest scores: a wrong answer is a 1.
8. **Tell the HoS** in two or three lines what now MEETS THE RULES on the Core Program page, and what is waiting on what.


## 1. The goal (the only goal)

2.0 launches when every line of the launch checklist on the review panel is green: https://tashbar-learning-v2--board-att1d7su.web.app/program/ (data: `docs/v2-all/program/program.json`). Launch is all at once, not one skill at a time. Every session works only on a line of that checklist, and on nothing else: no side projects, no new kinds of things, no work outside the core subjects (Word Study, Grammar and mechanics, Reading, Math, Writing).

## 2. The design: one game per family of skills, one skill ladder for both halves

- **The lesson teaches; the game makes it last.** A lesson teaches one new skill to mastery (`docs/v2-all/SYSTEM.md`). All repetition, review, speed and keeping old skills alive happen in the game.
- **One game per family**, with its levels in the same order as the family's lessons, so the game grows with him: level N plays skill N mixed with every earlier skill of the family (old skills keep coming back, more and faster). The families and their games:

| Family | Lessons (skill map) | Its game (in `v2/app/games/`) |
|---|---|---|
| Sounds and spelling, Grades 1-5 | Word Study (`v2/app/g2-words/` and the next grades) | Snowline (`snowline/`) |
| Key words of every lesson | each lesson's key words | The Word Tower (to move into 2.0) |
| Grammar | grammar ladder, Grades 2-6 | The Switch Yard (to move into 2.0) |
| Capitals, punctuation, usage | mechanics ladder, Grades 2-6 | The Case Files (`case/`) |
| Place value, trading, the four operations on big numbers | Math place value lessons | The Builders' Yard (`yard/`) |
| Facts: add, subtract, times, divide | Math fact lessons | The Sky Bridges (`sky-bridges/`) |
| Number line, fractions, decimals | Math number line and fraction lessons | The Harbour Pilot (to move into 2.0) |
| Reading comprehension, Writing | Reading Review Rooms, Writing | none: the lesson is the whole job (thinking skills) |

  A new game family only with the HoS's yes ("HOS QUESTION: ..."). Never a separate small game per lesson.
- **One skill code joins the two halves.** Every skill on the map has a code (the reading/math ladder codes, e.g. `READ.PA.L02.01`, `MATH.PV.L03.02`; for a new skill, the family prefix and the next free number). The lesson names it, the game level names it, and the handoff `v2/app/games/half.js` (`HALF.map`) joins them: when he passes the lesson's check, its gold button opens the game on that level. The same code goes in the skill's row in `program.json` (`code`, `game`: "Snowline, level A3").

## 3. Seats: build in pairs, one family at a time

Each family is worked by a **pair**: a lesson seat and a game seat, at the same time, on the same skill codes, in the same order. The two seats write to each other only through the files: the skill map rows in `program.json` (lesson seat writes skill + code first; game seat adds the level), `HALF.map`, and the family's card `docs/v2-all/pieces/<family>.md` ("Lessons done to skill N; game levels done to skill N; next").

**Order of families (finish one before opening the next):** 1. Sounds and spelling with Snowline; 2. Place value with The Builders' Yard and Facts with The Sky Bridges; 3. Grammar with The Switch Yard and Mechanics with The Case Files; 4. Number line and fractions with The Harbour Pilot; 5. Key words with The Word Tower; 6. Placement and routing (part 2 of SYSTEM.md) once families 1-3 are complete.

## 3b. The duplicate check (before you take a seat, and at every wake-up)

HoS 2026-12-16: "make sure that people aren't doing the same work twice, whether it be the curriculum or the games."
1. `git fetch origin claude/v2-all` and read `docs/v2-all/program/LANES.md`. It is the only claim. Take only an open seat, or a seat quiet over 2 hours (last commit in its folder and card: `git log -1 --format=%cd -- <folder> <card>`).
2. Before building anything, search for it: `git log origin/claude/v2-all --since="3 days ago" --oneline -- <the folder>`, the "Already built" table in LANES.md, and `program.json` (a skill whose `lesson` is set is built). Never build a lesson, a level or a game that exists: extend it.
3. A game also exists in 1.0 (`src/Game*.js`, claim branches `claude/claim-game-*`, `docs/games/BOARD.md`). The 2.0 seat ports the newest 1.0 version and works only in `v2/app/games/<game>/`; it never builds a second design of the same game. If a 1.0 builder is still working on that game (a commit in the last 2 hours), write in its card what you take and what you leave, and stay out of its 1.0 files.
4. Write only in your seat's folder and card. Shared files: add, never rewrite (LANES.md, "Shared files").
5. You were working on 2.0 before this prompt? Find your session in LANES.md. Not there: write yourself into the seat of the work you were doing if it is open; if someone holds it, push what you have, write a line in its card for the holder, and take the next open seat.

## 4. The lesson seat

Read only: `CLAUDE.md`, `docs/v2-all/SYSTEM.md`, `docs/v2-all/khaver-core/PLAN.md` sections 0-5, `docs/LESSON-STAGE.md`, `v2/app/stage/README.md`, `docs/v2-all/khaver-core/sources/` (Mrs. Khaver's skill orders and word lists).
1. Finish the family's skill map first (every skill, every grade, in order, each built on the one before, with its code) in `program.json`.
2. Build lessons in map order, 5 per batch, on the shared engine, with a unit maker when the lessons share a shape (example: `v2/app/g2-words/ws-unit.js`). Highly academic: each teaches a real rule; our own sentences; frum life, boys' names, kosher food; pictures only from `art/`.
3. Test each one: add it to `LESSONS` in `v2/tests/g2-math-pv.js`, run `G2ONLY=<dir>/<page>`; it reaches Done at 1366 (all right) and 390 (with misses), 0 fails; look at the screens; then section 4b.
4. Add its `HALF.map` line as soon as its game level exists.

## 4b. Done right the first time (HoS 2026-12-16: "I want work done right the first time. With all the rules that we put into place")

A lesson is built only when all of these are true. Until then it is a draft, and it is labeled that way everywhere.
1. **Read the rules before you write**, once a session: `docs/v2-all/RULES.md` (the one page: NEVER BEND and AIM FOR, with how exceptions work), then `docs/v2-all/SYSTEM.md` (which method for which kind of skill). LESSON-STAGE.md and STANDARD.md explain how, when you need detail.
2. **The rules check passes.** Run your lessons through it and fix every FAIL:
   `STDAUDIT=/tmp/aud.json STDAUDIT_FAST=1 G2ONLY=<dir>/<page>,... node <runner> v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py /tmp/aud.json`, then `mk.py`. The panel shows each lesson as MEETS THE RULES or FAILS with the reasons. It counts: review 2+, teach 3+, together 4+, practice ladder 12+ in 3 levels (K 8, Grades 6-8 15), big moment 5+ steps, What went wrong?, mixed 4+, check 6 with a second set, something he made plus an at-home line, the grower, a picture on every screen but the check, pictures only from `art/`, and an independent review.
3. **The independent review is in the same batch, not later** (RULES.md NEVER BEND 9; it also accepts or rejects any AIM FOR exception in `docs/v2-all/program/exceptions.json`). One fresh reviewer (a session or helper that did not write the lessons) scores each lesson on STANDARD.md's rows, plus "fit" and "appeal", against the code and the screens, and checks every answer. It writes `docs/v2-gallery/reviews/<dir>-<page>.json` (or one file with a `"lessons"` map). Every answer right and no score below 3, or you fix it first. Never build more than one batch (5 lessons) ahead of its review.
4. **The look, not only the frame.** A picture beside a worksheet is not enough (LESSON-STAGE.md, "The look"): the middle of each screen is something he acts on, with few, big words. The rules check cannot see this; the reviewer's "appeal" score (3 or more) and your own look at both sizes must.
5. **Line edit every word** as the weakest reader in the grade (CLAUDE.md), and keep the picture rules (boys and men only, kosher food, no other religions' symbols, no Divine Name, pictures only from `art/`, never drawn in code).
6. **Fix it once, for everyone.** A problem that shows in many lessons is fixed in the unit maker or the stage (`ws-unit.js`, `pv.js`), logged in `docs/v2-all/CHANGES.md`, and every lesson that uses it is checked again.
7. Never set a checklist line to `done`, call a batch finished, or send it to the HoS as ready while the panel shows FAILS on it.

## 5. The game seat

Read only: `CLAUDE.md`, `docs/games/PROMPTS.md` (the game gates and quality bars: B1-B12, C1-C5, gate 6 = the HoS look), `docs/games/TASTE.md`, `docs/games/CORE-API.md`, the game's folder in `v2/app/games/`, and the family's skill map in `program.json`.
1. Make the game's level list follow the family's skill map exactly: one level per skill, same order, same code; each level mixes in the earlier skills of the family. Items come from the lessons' words and rules (the same word lists), checked by the game's judge, never decided by the page.
2. Keep pace with the lesson seat: a level for every lesson built, in the same batch.
3. Money is set only by the server (`src/GameCore.js` rules). Art from `art/` (world kits), never drawn in code.
4. A game moving from 1.0 (Word Tower, Switch Yard, Harbour Pilot) moves into `v2/app/games/<name>/` first, the way Snowline, Case, Yard and Sky Bridges did, then follows the map.
5. Test it the game's own way (its look harness and judge tests), and look at it as a boy at both sizes.

## 6. Every batch, both seats (the HoS's review panel)

- Set the skill rows (`lesson`, `code`, `game`), change checklist statuses honestly (`done` only when true), run `python3 docs/v2-all/program/mk.py`, add lessons to `docs/v2-all/board/board.json` and `v2/app/all/index.html`, update the family card.
- Merge `origin/claude/v2-all` in, push to `claude/v2-all` (never force-push, never to main, no pull request, no approval line), start the panel rebuild: `gh api -X POST repos/tashbar-baltimore/tashbar-app/actions/workflows/v2-board.yml/dispatches -f ref=main`.
- Tell the HoS in two or three lines what is new on the panel to look at.
- His notes come as "2.0 REVIEW NOTES": fix each in the next batch; write it in the card.

## 7. When a family is finished

Every skill of the family has a lesson (tested, reviewed by an independent reviewer with every answer right and no score below 3, approved by the HoS on the panel) and a game level joined by `HALF.map`, and the game has passed gate 6 (the HoS look). Then mark its lines green and move the pair to the next family.

## 8. Never

Stop for an approval (do the next piece and write what waits); work outside the checklist; build a one-off mini-game for one lesson; draw pictures in code; copy her books' pages into the repository (it is public); put real student data anywhere. Save credits: read only the lines you need, test only what you changed, at most one helper agent. Push at least every 20 minutes with the card current, so a new session can take over at "next".
