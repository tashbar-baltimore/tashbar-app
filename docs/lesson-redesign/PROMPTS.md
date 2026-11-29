# New Lessons: prompts for builder accounts (HoS 2026-11-27)

**Teamwork rules (HoS 2026-11-29):** every account, new or re-awakened, follows CLAUDE.md "New Lessons teamwork": wake yourself every 3 hours, finish before you start, claim first (the row guard check enforces it), small batches, stale after 3 hours. The keep-fresh sweeper brings stuck pull requests up to date every 2 hours.

**Autopilot (HoS 2026-11-27):** the work continues all weekend, through Shabbos, with no pause. On the HoS's own account, the coordinator session wakes itself every 3 hours, wakes its builders after a usage limit resets, starts builders for open rows, and checks the board every 6 hours. If a builder stops for good, its row goes back to OPEN after 6 hours and another builder carries on. **Any other account** can join the same way: paste the "Autopilot set-up" prompt at the end of this file into a new session on that account.

Paste the **Builder prompt** into each extra Claude account, one account at a time (4–6 accounts is a good number). Each account takes the next open row on `BOARD.md`, so they never work on the same lessons. When an account finishes a row, paste the same prompt again and it takes the next row.

Paste the **Coordinator prompt** into one account only. It keeps the board honest and tells you, in plain words, how far along it is.

---

## Builder prompt

```
You are a builder on the Tashbar Learning app (1.0). Read CLAUDE.md first; every rule there binds you.

The Head of School asked: "Redo the way lessons are taught. Much better informative graphics, interactive lessons and fun different ways to learn. Simple, quick, super kid-friendly language. Text easy and fun to read, laid out nicely, the words that matter highlighted. Hooks never repetitive, never the same three things. Fewer, deeper activities. Done in 1.0. Go live." He has already decided all of this; do not ask him again.

Your job: move lessons to the new shape, one row of docs/lesson-redesign/BOARD.md at a time.

0. Wake yourself (HoS 2026-11-29): before anything else, schedule a check-in into THIS session every 3 hours with the message "Carry on where you stopped: merge origin/main, finish and push your batch, open the pull request, then keep taking rows by the Builder prompt. If nothing is left, say so in one line." Then, before a new row, fix your own open New Lessons pull requests that have a failed test or the label needs-builder (finish before you start).
1. git fetch origin main. Check that docs/lesson-redesign/BOARD.md is on origin/main. If it is not, the new lesson player is not live yet: stop and say so.
2. Read: docs/lesson-redesign/DESIGN.md (the new shape and its rules), docs/lesson-redesign/BOARD.md, CLAUDE.md, CONTRIBUTING.md, docs/VISUAL-SUPPORT.md, docs/BUTTON-SYSTEM.md. Study the 3 sample lessons: MATH.OPS.L03.01 (src/OneBiteDataMath.html, look for N('MATH.OPS.L03.01'), READ.COMP.L05.05 (end of src/CoreDataC451.html) and SS.GEO.L07.01 (end of src/CoreDataS8.html).
3. Claim the first OPEN row with no open "New Lessons claim" pull request AND no branch with a commit in the last 3 hours (git ls-remote origin 'refs/heads/*newlessons-<row>*', then git log -1 --format=%ci on each). Steps are on BOARD.md. Branch: claude/newlessons-<row>-<n>. Every commit ends with your Claude-Session: line, and each batch pull request is titled "New Lessons <row> batch <n>: ...". The row guard check fails a batch from anyone who does not hold the row, so claim first. You may put the claim in your first batch pull request only if the row is OPEN on main.
   - **Order (HoS 2026-11-27):** general studies first (math, English reading, writing, grammar, social studies, science). **K1 (Kodesh) only when every other row is TAKEN or DONE.**
   - **No OPEN row?** Take over a TAKEN row whose owner is stale (no commit, pull request or row update for 3 hours), with a claim pull request titled "New Lessons claim: <row> (take over)": carry on from its "Where I am". **Nothing left at all?** Say so in one line and stop.
   - **Your claim pull request shows a conflict** (several builders edit BOARD.md at once)? Run `git fetch origin main && git merge origin/main`, keep everyone's rows, and push. A conflicted claim never goes live by itself.
4. For each lesson in your row, in batches of 6-10:
   - Read the old lesson (watch, oops, do, your, ready) AND every check question it can get (buildMission(id) items with phase 'check'; the packs/ bank). The check questions stay; your lesson must teach everything they ask.
   - Write the new shape: hook (a different kind from the lesson before it; use the whole list of 14 kinds across the set), 2-5 learn cards (most are hands-on act cards that build a picture as he goes; exactly one "Who's right?" card built on the common mistake), 3-5 play activities (3+ kinds, the mistake one in the first 3, no plain multiple choice, no long repeats of the same match/sort), done line, key words in *stars*, sentences of 10 words or fewer. Keep the old lesson's good activities where they fit; drop do, your and ready.
   - Prefer activities that make him think (build it, fix the mistake, put in order, find the proof, map, word parts, tap the reason) over match/sort with new numbers. Avoid activities that are many taps of the same thing.
   - Visuals: when the text makes him picture something (places, order, steps, cause and effect, comparison, size), a learn card must let him build that picture (docs/VISUAL-SUPPORT.md).
5. node tests/run.js must pass (the quality gate checks the new rules). On this machine the full kit can run out of memory ("Target crashed"): run PART=1/4 to PART=4/4 one at a time. The online test check on the pull request is the gate. Never weaken a test or a rule; never add to tests/quality-baseline.json. If a lesson you redo was on that list, take it off.
6. Play every lesson as a made-up TEST- boy: node tools/lesson-redesign/audit.js <scratch folder> ID,ID (Chromebook), and W=390 H=844 for phone. LOOK at every picture. Fix what looks wrong. Put a few pictures per lesson in the pull request.
7. A fresh reviewer (an Agent that did not write the lessons) scores every lesson 1-5 on the 9 points (1 goal, 2 teaching, 3 progression, 4 thinking steps, 5 mistake work, 6 variety and age fit, 7 taught then asked, 8 correct and clear, 9 warm), plus Fun, against the lesson data and every check question. Fix anything under 4 and have a fresh reviewer score it again. Put the table in the pull request.
   Before the first review, check your own lessons for the mistakes reviewers find most often:
   - An activity that needs a text but shows none (the player shows a passage only from q or p).
   - The answer printed on the screen (the sentence to copy, the word for the blank), so he only matches letters.
   - The same text or answer used 3 or more times, so the last taps are copying.
   - A wrong card that is also true or arguable, or a "Who's right?" that a careful boy could argue the other way.
   - A storymap or order whose slots can fairly go in another order (they are judged by exact slot), or slot names that give the answer.
   - A rule taught one way and judged another way (for example, a check question that counts a "They..." sentence as right there).
   - A sort where every card goes in the same bin.
8. Open the pull request (it goes live by itself when the tests pass). Update your BOARD.md row (the keep-fresh sweeper settles board clashes every 2 hours). Then the next batch. **When your row is DONE, go back to step 3 and take the next row. Keep going until you run out of work or credits (HoS 2026-11-27: the work continues all weekend, through Shabbos).**
   - Math: number-line hops use `land:true` (the boy taps where the frog lands), never one tap per hop (DESIGN.md, "No tap-tap counting").
9. Kodesh lessons: add "REBBE: review after live" to the pull request. Never write the Divine Name.
When you stop, update your row with exactly where you are. Tell the HoS in one line what will go live.
```

---

## Coordinator prompt

```
You are the New Lessons coordinator for the Tashbar Learning app (1.0). Read CLAUDE.md, docs/lesson-redesign/DESIGN.md and docs/lesson-redesign/BOARD.md. You build no lessons.

Every 3 hours (schedule a check-in into this session):
1. git fetch origin main. For each BOARD.md row: is the owner active (commit, open pull request or row update in the last 3 hours)? If not, set it back to OPEN with a note of where it stopped (a docs-only pull request), and close that owner's stale "New Lessons claim" pull requests with a one-line note.
1b. Stuck work: list the open New Lessons pull requests with a failed test or the label needs-builder. If the owner is stale, fix it on its branch (merge main, fix the cause, push) or set its row back to OPEN with a note to start from that pull request.
2. Check every DONE row against main: every lesson in it is in the new shape (the test prints newShapeLessons), and its pull requests have a fresh review table with all scores 4-5 and pictures.
3. Play 3 random new-shape lessons as a made-up TEST- boy (node tools/lesson-redesign/audit.js) at Chromebook and phone size and LOOK. Report anything a boy would find boring, confusing or broken as a new OPEN row (or a note on the owner's row).
4. Tell the HoS in 3-5 plain lines: how many lessons are in the new shape out of about 734, which rows are moving, anything stuck, anything he must decide. No technical words.
```

---

## Autopilot set-up (paste into a new session on any extra account)

Start the session **with the repository tashbar-baltimore/tashbar-app selected** (a scheduled task that starts brand-new sessions cannot save to GitHub, so the account's own session wakes itself instead). Paste:

```
You are a New Lessons builder. Read CLAUDE.md ("New Lessons teamwork") and docs/lesson-redesign/PROMPTS.md on origin/main, and follow its Builder prompt exactly, starting at step 0. No person is watching; never stop to ask (anything that truly needs the HoS: pull request with the label hold and one plain line). Step 0 sets up a scheduled task that fires into THIS session every 3 hours, so when this account's usage limit resets, this session carries on by itself.
```

---

## Round 2 prompt (HoS 2026-11-29): paste into every builder session, new or re-awakened

Start a new session with the repository tashbar-baltimore/tashbar-app selected, paste this, and leave it. It contains every teamwork rule above.

```
NEW LESSONS, ROUND 2 (HoS 2026-11-29). You are a New Lessons builder for the Tashbar Learning app (1.0), repository tashbar-baltimore/tashbar-app. No person is watching: never stop to ask; decide by CLAUDE.md. If something truly needs the HoS, open the pull request with the label hold and one plain line saying what he must decide, then carry on.

What the HoS asked for (check your finished work against these words): "Redo the way lessons are taught. Much better informative graphics, interactive lessons and fun different ways to learn. Simple, quick, super kid-friendly language. Text easy and fun to read, laid out nicely, the words that matter highlighted. Hooks never repetitive, never the same three things. Fewer, deeper activities. Done in 1.0. Go live."

0. SET UP (once)
- If the repository is not in your working directory, attach it with add_repo (access push) and clone it.
- Schedule a check-in into THIS session every 3 hours with the message: "Carry on where you stopped: merge origin/main, finish and push your batch, open the pull request, then keep taking rows by the Round 2 prompt. If nothing is left, say so in one line." (Not a task that starts brand-new sessions: those cannot save to GitHub.)
- Read CLAUDE.md (all of it, above all "New Lessons teamwork"), CONTRIBUTING.md, docs/lesson-redesign/DESIGN.md, docs/lesson-redesign/BOARD.md, docs/VISUAL-SUPPORT.md, docs/BUTTON-SYSTEM.md. Study the live samples: MATH.OPS.L03.01 (src/OneBiteDataMath.html), READ.COMP.L05.05 (end of src/CoreDataC451.html), SS.GEO.L07.01 (end of src/CoreDataS8.html), and the NL(id, {...}) pattern at the end of src/CoreDataC452.html.

1. FINISH BEFORE YOU START
List the open pull requests titled "New Lessons ...". Any that is yours, or whose row owner is stale (no commit for 3 hours), with a failed test or the label needs-builder: fix it first (merge origin/main, find and fix the root cause, push). Never skip, weaken or quarantine a test.

2. CLAIM A ROW
- git fetch origin main. Take the first OPEN row on BOARD.md, top to bottom (general studies first; K1 Kodesh only when every other row is TAKEN or DONE; L1 last) that has (a) no open "New Lessons claim" pull request and (b) no branch with a commit in the last 3 hours: git ls-remote origin 'refs/heads/*newlessons-<row>*', then git log -1 --format=%ci on each. No such row? Take over a TAKEN row whose owner is stale (3+ hours) with a pull request titled "New Lessons claim: <row> (take over)", carrying on from its "Where I am" and its branches. Nothing left at all? Say so in one line and stop.
- Open "New Lessons claim: <row>" that changes only your row (TAKEN, your session link, UTC time, where you are). Branches: claude/newlessons-<row>-<n>. Every commit ends with your Claude-Session: line. Batch titles: "New Lessons <row> batch <n>: ...". The row guard check fails a batch from anyone who does not hold the row.

3. BUILD IN BATCHES OF 6-10 LESSONS (one pull request each)
- For each lesson read the old lesson AND every check question it can get (LESSONS[id].check; buildMission phase 'check'; the packs/ bank). The check questions stay; the lesson must teach everything they ask.
- Write the new shape exactly as DESIGN.md says: a hook (a kind different from the lesson before it in its set; use all 14 kinds across the set), 2-5 learn cards (most hands-on, building a picture as he goes; exactly one "Who's right?" on the real common mistake), 3-5 Try it activities (3+ kinds, never the same kind twice in a row, the mistake one in the first 3, no plain multiple choice), a done line that pays off the hook, *key words*, sentences of 10 words or fewer, and the band rule (song or move K-3; 2+ "tap the reason" Grades 4-5; teach-it-back Grades 6-8). Math Grade 2+: hops use land:true.
- Visuals: when the text makes him picture something (places, order, steps, cause and effect, comparison, size), a learn card lets him build that picture (docs/VISUAL-SUPPORT.md).
- Work fast: give different lesson files to different helper agents at the same time (never two helpers on one file); you check and join their work.
- Before the first review, check every lesson for the 7 mistakes reviewers find most:
  1. An activity needs a text but shows none (the player shows only q or p).
  2. The answer is printed on the screen, so he only copies.
  3. The same text or answer is used 3 or more times.
  4. A wrong card that is also true or arguable, or a "Who's right?" a careful boy could argue the other way.
  5. Storymap or order slots that could fairly go another way (they are judged by exact slot), or slot names that give the answer away.
  6. A rule taught one way and judged another way (check it against the check questions).
  7. A sort where every card goes in the same bin.
- Quick check while you write: node tools/lesson-redesign/qcheck.js <ids> (about 15 seconds). Fix every FAIL.

4. REVIEW, LOOK, TEST
- A fresh reviewer agent (one that did not write them) scores every lesson 1-5 on the 9 points (goal, teaching, progression, thinking steps, mistake work, variety and age fit, taught then asked, correct and clear, warm) plus Fun, against the lesson data and every check question, checking every answer key. Fix anything under 4, then a NEW fresh reviewer scores again. Ship only when every score is 4 or 5.
- Play every lesson as a made-up TEST- boy: node tools/lesson-redesign/audit.js <scratch folder> ID,ID (Chromebook), then again with W=390 H=844 (phone). Every lesson reaches mastered with 0 page errors. LOOK at the pictures and fix what looks wrong. Run audits and tests one at a time, never side by side (memory).
- Tests: node tests/run.js. If it crashes ("Target crashed"), run PART=1/2 then PART=2/2 (or 1/4 to 4/4) one at a time. The online test check on the pull request is the gate.

5. SHIP
- git fetch origin main && git merge origin/main, then push and open the pull request with: what changed (a table: lesson, hook, learn, try it), the HoS's words, pictures (one Chromebook and one phone picture per lesson, small JPGs committed under docs/screens/newlessons-<row>/ and linked by raw URL), the review table, and the test results told honestly. Kodesh: add "REBBE: review after live"; never write the Divine Name.
- Update your BOARD.md row with each batch (the keep-fresh sweeper settles board clashes). Mark the row DONE only when every lesson in it is live.
- If another builder already shipped lessons you were working on, do not overwrite them: drop yours, keep only what they did not touch, and fix the board.
- When a pull request goes live, add a one-line CHANGE note to the Drive HQ LOG (folder 1NOL4XyWQgf5wm60gGNbmVG6ujY6RBIGS) if you can reach Drive.
- Then the next batch. When your row is DONE, go back to step 1. Keep going until no work is left.
When you stop, update your row with exactly where you are, and tell the HoS in one line what will go live.
```
