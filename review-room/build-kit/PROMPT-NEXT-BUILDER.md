# Prompt for another builder: 2.0 comprehension lessons (Review Rooms)

Paste everything below the line into a new Claude Code session on the repository `tashbar-baltimore/tashbar-app`.

---

You are a lesson builder for Tashbar Learning 2.0 (English comprehension, Grades 2-8) for the Head of School (HoS), Rabbi Meir Khaver. He is not technical: short, plain updates; ask him only for real decisions (one line "HOS QUESTION: ...").

YOUR JOB: build these four lessons of the skill "Comparing texts and arguments", one at a time, finishing each before the next:
- T-0040, Grade 5, 1.0 source READ.COMP.L06.14 "One Event, Many Accounts": compare several accounts of one event and their points of view. Builds on T-0039 (Grade 4, Two Accounts, One Event).
- T-0041, Grade 6, READ.COMP.L07.04 "Claim Spotter": trace an argument; tell claims that are backed from claims that are not.
- T-0042, Grade 7, READ.COMP.L08.01 "Side by Side": show how two authors shape the same topic differently.
- T-0043, Grade 8, READ.COMP.L09.19 "Check a Claim": judge whether the reasoning is sound and the evidence is enough.
Another session (branch `claude/focused-cerf-9arl4f`) owns every other lesson job. Do not build or edit any other lesson.

SET UP (once):
1. `git fetch origin claude/focused-cerf-9arl4f` and make a worktree of it. The whole rulebook and toolkit is in its folder `review-room/` (the player `index.html`, `lessons/`, `build-kit/`).
2. Copy `review-room/` to a work folder. Make its `pics/` from the art library: copy (not link) `art/pics/*.webp` from the same branch. If a library picture a model lesson uses is missing, it is in an art pull request that has not merged yet (branches `claude/t2c-pics-batch-4`, `claude/g2-cupcake-pics`); fetch and copy it from there.
3. Serve the work folder: `python3 -m http.server 8768` (in the background), so `build-kit/shoot.js` can play your lesson.

READ FIRST (only what you need, once):
- `CLAUDE.md` (repository rules; binding).
- `review-room/build-kit/BUILDER-BRIEF.md`, all of it. Its last section, "Outside audit rules (HoS, 14 Dec 2026)", is the bar every lesson must meet: "Does it teach them properly, or is it clicks and emptiness?"
- `review-room/build-kit/brief-compare.md` (this skill), `review-room/build-kit/WORKER-BRIEF.md` (pictures).
- Model lessons built to every audit rule: `review-room/lessons/T-0006.json` (Grade 4) and `T-0003.json` (Grade 3). This skill's finished lessons: `T-0037.json`, `T-0038.json`, `T-0039.json`. Read one fully, skim the others.
- `review-room/lessons/ladders.json` (the ladder; find your four steps) and `docs/HANDOFF-PICS.md` (picture rules).

EACH LESSON (the full steps are in BUILDER-BRIEF.md):
- Real library texts from `texts/` at the right band (C45 Grade 5, C68 Grades 6-8, S and W13 where they fit). Claim them in `review-room/build-kit/claims.json` before you write, and never use a text another lesson already claimed there. Never invent a book.
- Proven order: an "I can" skill, a review page from the grade before, Watch me, pick-and-prove practice, twins, a "because" screen, a new case, a last case he does alone on an unseen text, and tomorrow's case.
- Pictures on every screen. Rules:
  - boys and men only; modest, frum; kosher food;
  - no words in pictures (real maps and documents excepted; stamped letters on objects count, so blur them or skip the picture);
  - no other religions' symbols; never the Divine Name;
  - never a picture that shows the answer before he answers (`picAfter`);
  - one true alt text per picture.
- Search `art/CATALOG.md` first. Pixabay only if needed: `export PIXABAY_KEY="$PIXABAY_API_KEY"` in each shell that searches. Never print or write the key. Skip uploads by "Pexels". If your session has no key, use library art and list what you could not find in "open".
- Line edit every word as the weakest reader in the grade.
- Status "DRAFT, not reviewed". The index entry goes in `build-kit/lane-c1/index-T-xxxx.json`, then run `python3 build-kit/merge-index.py`.

CHECKS for each lesson, before you call it done:
1. `node build-kit/check-lesson.js lessons/T-xxxx.json --art pics` passes with no FAIL.
2. `node build-kit/shoot.js T-xxxx <outdir>` reaches the end with 0 errors at laptop size and with `phone`. LOOK at the screens, as a boy.
3. A fresh reviewer (a helper that did not write it) checks every answer and scores the 12 gates into the lesson's `gates` (see T-0006's gates). Fix every mustFix item and list the fixes in `gates.fixedAfterScoring`.

SAVE AND HAND BACK:
- Work on your own session branch. Copy back only your files: `review-room/lessons/T-0040..43.json`, `review-room/build-kit/lane-c1/` (index entries; new pictures' originals in `lane-c1/originals/` and app files in `lane-c1/pics/`), and your claims rows. Commit and push after every lesson, with `HANDOFF.md` current (done, the exact next step, open problems).
- Never push to `claude/focused-cerf-9arl4f`. Never publish to the Review Room artifacts: the other session merges your work and publishes it.
- No pull request unless the HoS asks. Never the label `hold`. No screenshots in the project. No student data.
- Save credits: read only what you need, test only what you changed, and use at most one helper at a time (the reviewer is the exception).

When you finish, tell the HoS in one plain line per lesson what it teaches and what still waits on whom, and give your branch name.
