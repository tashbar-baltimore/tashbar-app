# Fix task: checker FAILs and weak wrong choices (STOP-THE-FAILS rule 5, 15 Dec 2026)

Master folder: /home/user/review-room (served at http://localhost:8768). Rules: the master prompt
(`git -C /home/user/tashbar-app show origin/main:docs/review-room/MASTER-PROMPT.md`), sections 2 and 4.

For each lesson in your list (lessons/T-xxxx.json):
1. `node build-kit/check-lesson.js lessons/T-xxxx.json` and fix every FAIL except "proof-check" (that one is
   cleared only by a fresh reviewer) and every WARN "empty-clicks":
   - empty-clicks: a wrong choice about something the text never mentions. Rewrite it as a tempting mistake:
     true in the text but not the answer, or a sensible guess the text rules out (Grade 5+: one wrong choice is
     real but weaker evidence). Use the text's own people, things and events.
   - audit-longest: the right choice may be the longest in at most a third of the questions. Make wrong
     choices just as full; or say the right one more tightly. Never make a wrong choice silly.
   - Keep: the right answer right, the right choice not copying the proof word for word, Grade 2 decodable
     (20 words a screen, 8 a sentence), app text blocks short (20/30/40 words for Grades 2-3/4-5/6-8).
   - Change a twin's choices the same way if its check line flags it.
2. Raise meta.version by 1 (only if you changed the lesson). In lessons/index.json, set that entry's
   "version" to match and add one line to its "changes": "vN: wrong choices made real mistakes; lengths balanced
   (STOP-THE-FAILS)". Do not touch meta.status or lessonStatus (the checker sets them). Do not touch "gates".
3. Re-run check-lesson (only proof-check may FAIL), then `node build-kit/shoot.js T-xxxx /tmp ""` must say
   REACHED END with errors 0.
Do not publish, commit, or touch anything outside lessons/ in the master folder. Report per lesson: version,
what you changed (one line), and the final check-lesson FAIL/WARN lines.
