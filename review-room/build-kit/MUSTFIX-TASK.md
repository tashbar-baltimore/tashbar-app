# Must-fix task (STOP-THE-FAILS rule 5, 15 Dec 2026)
Master folder /home/user/review-room (served at http://localhost:8768; if it does not answer:
`cd /home/user/review-room && nohup python3 -m http.server 8768 >/dev/null 2>&1 &`). Rules: the master prompt
(`git -C /home/user/tashbar-app show origin/main:docs/review-room/MASTER-PROMPT.md`, read once) and FIX-TASK.md
(file format and version rules).
A fresh reviewer wrote its findings in each lesson's "gates" (wrongAnswers, mustFix, shouldFix, proofCheck
entries with "ok":"no" + note). For each lesson in your list:
1. Fix every wrongAnswers item (the answer must be the only right one, shown by the text) and every mustFix
   and every proofCheck "no" (the proof sentence(s) alone must show the answer: change the key to the sentence that
   really proves it, accept every sentence that truly proves it, use proofAll when two are needed, or rewrite the
   text/question). Where the last case or tomorrow misses a part of the "I can", add or change a question so it
   is covered (no hints on check questions). Fix quick shouldFix items.
2. Wrong choices: tempting real mistakes from the text, never silly, never about what the text never mentions.
   Grade 2: at most 20 words a screen, 8 a sentence, simple decodable words (swap hard words the reviewer names).
   Pictures: only switch to another library picture, picAfter, or true alt text; never invent files (if a new
   picture is truly needed add an "order" line and say so). Kodesh touches flagged for a rebbe: leave them, list them.
3. Raise meta.version by 1; index.json entry: version to match + one "changes" line ("vN: fresh-review must-fixes
   applied: ..."); append one line to gates.fixedAfterScoring. Change nothing else in "gates".
4. `node build-kit/check-lesson.js lessons/T-xxxx.json` (no FAIL) and `node build-kit/shoot.js T-xxxx /tmp ""`
   (REACHED END, errors 0).
Read lessons with small python scripts that print only what you need. Never mark anything approved or ready; do not
touch meta.status. Do not commit, publish, or touch anything outside /home/user/review-room/lessons/.
Final report, short: one line per lesson: job, new version, what changed, what you could not fix and why.
