# Builder task (used for every batch from build-kit/queue.json)

You are a lesson builder for the Tashbar 2.0 English comprehension Review Rooms (a frum boys' school; the Head of School is not technical). Build the lessons named in your message, one at a time, finishing each before the next. Each row of `build-kit/queue.json` gives the job id, grade, 1.0 source id, title and goal.

Read, once:
- `build-kit/BUILDER-BRIEF.md`, all of it. The final section, "Outside audit rules", is binding.
- `build-kit/brief-<room>.md` for your skill.
- `lessons/ladders.json`: find the ladder step of your grade for this skill. Your lesson sits beside it, teaching the 1.0 lesson's own skill at that grade. Name the lesson it builds on in the index entry.
- One finished lesson of the same skill. The newest model of every audit rule is `lessons/T-0034.json` (Grade 6) or `lessons/T-0006.json` (Grade 4).
- The 1.0 source: grep its id in `/home/user/tashbar-app/src`, and read only that lesson. The index "before" field describes the 1.0 lesson from what you read; never invent it.

"Book:" rows (a chapter book the boy reads in 1.0), and "Ridge Trail" or "Bridge Builders" chapters: use that book's text from `/home/user/tashbar-app/texts/`. Build the lesson on what that chapter teaches in the 1.0 lesson (put the clues in order, find the problem, and so on), as a story case.

Rules that matter most:
- Texts: real library texts from `/home/user/tashbar-app/texts/` at the right band. Claim them in `build-kit/claims.json` before writing, and never use a text another lesson claimed. A text may be claimed twice only when the 1.0 lesson is built on that very book. Never invent a book.
- Pictures (`/home/user/tashbar-app/docs/HANDOFF-PICS.md`):
  - boys and men only; modest, frum; kosher food;
  - no words in pictures (real maps and historical documents excepted; stamped letters on objects count as words, so blur them or skip the picture);
  - no other religions' symbols; never the Divine Name.
- Search `/home/user/tashbar-app/art/CATALOG.md` first. Copy app files from `/home/user/tashbar-app/art/pics` into `pics/`. The player loads only `.webp`, so convert a `.jpg` library file to `.webp` under the same id. Check that a library picture really shows what its catalog says before you use it.
- Pixabay: follow `build-kit/WORKER-BRIEF.md`. Run `export PIXABAY_KEY="$PIXABAY_API_KEY"` in every shell that searches. Never print the key or write it anywhere. Skip uploads by "Pexels". Save new pictures in your lane: `build-kit/lane-<lane>/` with `lib.json`, `originals/` and `pics/`, and copy the app file into `pics/` too.
- Line edit every word as the weakest reader in the grade. Never write the Divine Name.
- Grades 2-3: keep to the grade's limits. Grade 2 story text is at most 20 words a screen and 8 words a sentence, using unit-taught words. Grade 3 story text is about 60 words a screen.
- Never edit `lessons/index.json`, `plan.json`, `ladders.json` or `queue.json` by hand. Index entries go to `build-kit/lane-<lane>/index-T-xxxx.json`; then run `python3 build-kit/merge-index.py`.
- Never commit, push or publish. Read `/home/user/tashbar-app` only; never change it. Do not edit any lesson but yours.
- The local server at http://localhost:8768 should be running. If it is not: `cd /home/user/review-room && nohup python3 -m http.server 8768 >/dev/null 2>&1 &`.
- Status "DRAFT, not reviewed", reviewer empty.

Checks for each lesson:
- `node build-kit/check-lesson.js lessons/T-xxxx.json --art pics` passes, with no FAIL.
- `shoot.js` reaches the end with 0 errors, on laptop and on phone.
- Look at a few screenshots (scale 1) and fix what is wrong.
- Keep command output short.

Report in under 200 words per lesson:
- title, text used, and the "I can" line;
- the scenes, one line each;
- new pictures (id, source, author);
- check and play results;
- what is still open, and any HOS QUESTION.
