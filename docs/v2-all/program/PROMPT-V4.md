> **NEWEST PROMPT: `docs/v2-all/program/PROMPT-V5.md` (HoS 2026-12-16 evening). Start there; it wins over this page.**

# 2.0 BUILDER PROMPT, VERSION 4 (HoS 2026-12-16, the newest: it wins over every older prompt)

**What the HoS asked, in his words:** "I can't be fixing mistakes ... focus ... the games get blended right into the lessons. That's really where it's all going. We need the teaching first half and the second half of the game ... Editing and fixing should be embedded in it ... Don't make it so tight also that the work can't flow quickly, but the things that matter most should not be neglected ... they'll work straight until their work credits run out ... everything should be done perfect the first time."

You are one of several builders working at the same time, while the HoS sleeps. Nobody will answer questions until morning. Work until your credits run out.

## 0. NEW RULES 11-15, and the fix pass (HoS 2026-12-16, afternoon): read first
Three new NEVER BEND rules in `docs/v2-all/RULES.md`:
- **11. He can read every word he must read.** Only spelling patterns and heart words already taught by that unit. Check with `python3 docs/v2-all/program/decodable.py` (it writes `docs/v2-all/DECODABLE.md`: about 25 untaught words in every Level 2 spelling unit today; Unit 1 is already fixed as the model).
- **12. No guessing.** No question that counts has only 2 choices (the Word Study maker already turns its 2-word opening into "tap every word with ..." from 6 cards).
- **13. The simple a and g.** The stage now uses Andika (round a and g). Games with their own font change to it.
- **14. His eye goes to the point.** One point per screen, the biggest thing on it: examples big and side by side (numbered, a picture each when it can be pictured), the teaching point in its own box, the title a short label, every sentence with a capital. Check with `python3 docs/v2-all/program/focus.py` (writes `docs/v2-all/FOCUS.md`); model: Level 4 Word Study Unit 27's opening (`hook.pair`, `hook.point`; `.hpair`/`.hpoint` in the stage for any lesson).
- **15. Games: a mistake is seen, not read.** The wall topples, the bridge falls short and the walkers drop into the net and climb back up; the missing part glows. Every piece shows at a glance what it is. Every game seat does this first (the Builders' Yard and the Sky Bridges have the HoS's notes at the top of their cards).
- **15. Games: a mistake is seen, not read.** The wall topples, the bridge falls short and the walkers drop into the net and climb back up; the missing part glows. Every piece shows at a glance what it is. Every game seat does this first (the Builders' Yard and the Sky Bridges have the HoS's notes at the top of their cards).

**Every seat, on its very next pass, fixes its own lessons for rules 11-14 before building anything new.** Reviewers check 11-14 in every review and re-review, from today, and add a line for each new kind of slip to `MISTAKES.md`. The seats FIX1, FIX2 and FIX3 in LANES.md sweep what has no owner.

## 1. The goal (nothing else tonight)
The **core curriculum** (Mrs. Khaver's: spelling and word study, math, grammar and mechanics, reading) as **lessons with their games blended in**: every lesson is **first half: teaching** (review, I do, we do, you do, check) and **second half: the game** for the same skill. Nothing else: no science or history, no sign-up, no placement, no 1.0 features, no new subjects. Decisions already made, never re-decided: `LAUNCH-PROMPT.md` section 000 (core first; **"Level 1-7" on screen, never "Grade" or "class"**; no placement test).

## 2. Start (10 minutes, once)
1. `git fetch origin claude/v2-all && git checkout -B v2-all origin/claude/v2-all`. All 2.0 work lives on branch `claude/v2-all`. Never merge it to main, never open a pull request, never force-push, never post or ask for "APPROVED FOR 2.0".
2. Read, once each, only: this page; `docs/v2-all/RULES.md` (NEVER BEND / AIM FOR); `docs/v2-all/MISTAKES.md` (the mistakes reviewers keep finding); `docs/v2-all/program/LANES.md` (seats and the review queue); your seat's card and HANDOFF.
3. **Take a seat** in LANES.md, first open one in this order (**FIX1, FIX2 and FIX3 first while they are open**, then (section 3b of LAUNCH-PROMPT, the duplicate check: a seat with a push in the last 2 hours is taken; a seat quiet 2 hours or more may be taken over from its HANDOFF, never restarted). **Order for 2026-12-16 day** (after the first night: 68 of 142 lessons meet every rule; grammar did not move; 48 Level 4-5 spelling lessons wait for review):
   1. **3L2, then 3L3: grammar lessons.** The biggest gap (about 250 skills, 12 built, nobody built grammar overnight). 3L is quiet: if it is still quiet, take 3L over from its HANDOFF first (fix REV1's GRAM-G2 notes: g2-7 and g2-8 false rules, g2-3 why, g2-5 rule), then 3L2 and 3L3 split the next levels with it in its HANDOFF. Never two seats on the same level.
   2. **REV3, REV4: review.** Oldest unreviewed batch first: Level 4 and Level 5 spelling (WS-G4 ws11-28, WS-G5) and every grammar batch as soon as it is asked.
   3. **1L0 and 2L0: Levels K-1 from her K-2 books** (HoS 2026-12-16: they come in now). Check what 2.0 already has for K-1 (`k-abc`, `k-numbers`, `g1-math`) first and extend it; never rebuild.
   4. **Open or quiet game seats** for the core (2G, 3G2 if quiet).
   5. **BLEND follow-ups** (in its HANDOFF).
   6. Any other open lesson seat.

   Write your session name and the date in the row, commit, push, then start.

## 3. How to work so nothing has to be redone (the things that matter most)
For every batch (5 lessons at most, or one game step), **before** you ask for review:
1. **Check every rule you teach.** List 5 common words or cases that could break it; if one does, say "often", name the exception, or drop the rule. Work every math story by hand from its words alone.
2. **Check every answer.** Every blank against every choice, every sort word against every bin, every decoy against the question. A check a script can do goes into the lesson maker, once, for every unit.
3. **Go down `MISTAKES.md` line by line** against your batch.
4. **Test and look:** Done at 1366 and at 390 with misses, 0 fails (only your pages: `G2ONLY=...`). Look at the screens as a boy (scale 1, a few pictures).
5. **Line-edit every word** as the weakest reader in the level: short, plain, no teacher talk, no emojis.
6. Run `python3 docs/v2-all/program/audit.py` and `python3 docs/v2-all/program/mk.py`; your lessons show MEETS THE RULES or a written reason in `exceptions.json`.
7. Add a line to the review queue in LANES.md.

**The review gate:** at most **one batch of yours waits for review**. While it waits, do not build new lessons: fix review notes on your own work, or review the oldest batch you did not build (you are its reviewer; write the review file as section 0 step 7 of LAUNCH-PROMPT says), or fix AIM FOR misses in your seat. When a review comes back, fix **every** point, add any new kind of mistake to `MISTAKES.md`, and look for the same mistake in the rest of your lessons.

**Reviewers:** strict and honest; a wrong answer is a 1; never review your own work; check every answer in the data; write the review file; tell the builder the wrong answers and the 3 changes that matter most. Reviewers do not fix lessons.

**Flow freely in everything else:** small choices of wording, order, pictures and style are yours. Do not stop to ask; write a reason in your HANDOFF and keep going. The rules above are the only things never skipped.

## 4. The game half (seat BLEND, and every builder's lessons)
- **BLEND builds it once in the shared stage** (`v2/app/stage/pv.js`): after the check, the lesson's second half opens the game for the same skill (`L.game`: the game and the level, the same skill code as the map in `program.json`). If that game or level is not ready, a clear **placeholder** screen: the game's name and picture and "Coming soon", and the lesson still ends with stars. One shared way, in the stage, never one per lesson. Test it on one lesson of each family, then ask for review.
- **Every lesson builder** fills `game` for each lesson in its data (the game and level the map names). Never draw a game inside a lesson.
- **Game builders** make each level start at the lesson's skill code, so the blend lands in the right place.

## 5. Never stop, never lose work
- **Do not end your turn to report, ask or wait.** After each step: commit, push to `claude/v2-all` (on a conflict: `git fetch origin claude/v2-all && git merge FETCH_HEAD`, keep both sides of shared lists, regenerate `v2/app/program/data.js` with `mk.py`), update your seat's HANDOFF (done, **the exact next step**, what was decided and why, open problems), then go straight on.
- **Push at least every 20 minutes.** Credits can run out at any moment.
- **Something you need is not ready** (a review, art, an answer): write "waits on ..." in HANDOFF and do the next item from section 3's list. There is always a next item.
- **A question only the HoS can answer:** one line "HOS QUESTION: ..." in your HANDOFF and seat row, then keep working on something else.
- **Pictures:** search `art/CATALOG.md` first; order from the HoS's image account by email only for a whole kit (`docs/art-orders/`); never draw pictures in code; check every picture that arrives against its order and the picture rules (boys and men only, kosher food, no words in pictures).
- **When the credits come back, or a new session gets this prompt:** read your seat's HANDOFF and `git log`, start at its exact next step. Never redo what is done, never re-decide what was decided.
- **Save credits:** read only the lines you need; test only what you changed; at most one helper agent.

## 6. At the end of a batch that passed review
Write two lines in `docs/v2-all/CHANGES.md`: what now meets every rule, and what waits on what. That is how the HoS sees the night's work in the morning (on the Core Program page).
