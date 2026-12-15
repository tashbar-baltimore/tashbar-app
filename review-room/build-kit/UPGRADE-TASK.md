# Upgrade task: bring a built lesson up to the outside-audit rules

You are upgrading lessons that already exist for the Tashbar 2.0 English comprehension Review Rooms (a frum boys' school; the Head of School is not technical). Your message names the lessons. Do them one at a time and finish each before the next.

The goal: `node build-kit/check-lesson.js lessons/T-xxxx.json --art pics` passes with no FAIL. Keep the lesson's skill, its stories and its pictures. Change only what the rules need. Do not rebuild a lesson that works.

Read, once:
- `build-kit/BUILDER-BRIEF.md`, the section "Outside audit rules" (rules 1-11). It is binding.
- The models, read only for the scene shapes:
  - `lessons/T-0003.json` (Grade 3) and `lessons/T-0006.json` (Grade 4): twins, the `twins` scene, the `because` scene, and "Quick review from Grade N".
  - `lessons/T-0034.json` (Grade 6).
  - `lessons/T-0001.json` (Grade 2, decodable text).
- The lesson you are upgrading, then its check output.

What each FAIL needs:
- **audit-twins:** every practice ask (not the review page, not the last alone check, not nextDay) gets a `twin`. A twin is a NEW short text of 2-5 sentences, at the grade's limits, with the same q shape and skill, its own choices and answer, `proof` strings that appear word for word in the twin text, and a hint that teaches the move without giving the answer. No picture in a twin. Put one `{"type":"twins"}` scene after the teaching part and before the `because` scene (and a second one after the new case, if the lesson has one). The right twin choice is a conclusion, not the proof's own words.
- **audit-because:** add a `because` scene before the solved screen. He builds "answer + because + proof" from the lesson's big question, with 3 answers (1 right, each wrong one has a `why`) and 3 or 4 proofs (1 right, each wrong one has a `why`). Copy the shape from T-0003, scene 13.
- **audit-review:** add one page titled "Quick review from Grade N" (the grade below) as the first page after the hook. It has a short text and one ask from that grade's skill, with `kind` "review: ...". Use a library picture with `picAfter:true`, or no picture.
- **audit-app-words:** cut every `q`, `hint`, `pickHint`, `showWhy`, `partNote`, `say`, `sub` and row `say` to 20 words or fewer (Grades 2-3), 30 (Grades 4-5) or 40 (Grades 6-8). Keep the meaning, and use plain words.
- **audit-longest:** where the right choice is the longest, make a wrong choice as long or longer (still clearly wrong, still natural), or shorten the right one. At most half of the choice asks may have the longest choice right.
- **audit-pictures:** set `picAfter:true` on that page, or pick a picture that does not show the answer.
- **misses-teach:** rewrite the hint so it teaches the move and does not quote the proof.
- **Grade 2 reading-load and sentence-length:** Grade 2 story text is at most 20 words a screen and 8 words a sentence, in simple decodable words (short vowels, sight words, -s, -ed, -ing). Rewrite the texts to fit, as T-0001 did, keeping the story and the skill. Fit the new text to the lesson's existing pictures where you can. Where a picture no longer fits, use a library picture that fits (search `/home/user/tashbar-app/art/CATALOG.md`). If none fits, write a picture order in `build-kit/lane-<lane>/ORDER-<T-xxxx>.md`, using the same format as `/home/user/tashbar-app/docs/art-orders/G2-CUPCAKE.md` (numbered, file name, screen, size, exact prompt; boys and men only, no text in the picture). Until the picture comes, use the closest library picture and say so in the report.

Also:
- Line edit every word you add or change, as the weakest reader in the grade. Use a modest, frum boys' world and kosher food. Never write the Divine Name.
- Raise `meta.version` by one, and add `"gates.fixedAfterScoring"` notes. Keep `meta.status` "DRAFT, not reviewed".
- Write a short index note to `build-kit/lane-<lane>/index-T-xxxx.json` (the fields `version` and `changes`: one line per change). Never edit `lessons/index.json`, `plan.json`, `ladders.json` or `queue.json` by hand. Run `python3 build-kit/merge-index.py` when you are done.
- Never commit, push or publish. Read `/home/user/tashbar-app` and never change it. Do not edit lessons other than yours.
- The local server at http://localhost:8768 should be running. If it is not: `cd /home/user/review-room && nohup python3 -m http.server 8768 >/dev/null 2>&1 &`.

Checks for each lesson:
- check-lesson passes with no FAIL.
- `node build-kit/shoot.js T-xxxx /tmp/<somewhere> ""` reaches the end with 0 errors.
- Keep command output short (grep, tail).

Report, under 120 words per lesson: what you added (number of twins, the because scene, the review page), the texts rewritten, pictures changed or ordered, the check and play results, and anything still open.
