# Piece: Give Work gives 2.0 lessons to 2.0 students (board line LIVE-GIVE)

- **What the HoS asked, in his words (2026-12-20, decision 5):** "Give Work assigns 2.0 lessons." The request this session works from: "Staff needs one obvious way to add a student, assign work, and see assignments in progress on the test Chromebook."
- **One line to check against:** a teacher opens Give Work, picks 2.0 students, an approved 2.0 lesson and a due day, taps Give; the student's My Learning shows that lesson first on its subject; the teacher's Given list shows Given, then Started, then Done.
- **Code:** server `src/V2Give.js` (`v2bGiveSetup`, `v2bGive`, `v2bGiven`, `v2bUngive`; own tab `V2_Given`), hooks in `src/V2Boys.js` (`v2bMyDay` puts a given lesson first; `v2bFinished` marks it done), `API_ALLOW` in `src/ApiRoute.js`; test `tests/lib/v2give.js` (made-up people only, run from `tests/run.js`). Royal Road: `v2/app/index.html` (Give Work's 2.0 part on top; "Give a lesson" on a student's card in Boys' Levels), preview mirror `v2/app/demo.js`.
- **Open it:** `/?demo=1` on the 2.0 site: 7777 (staff) → Give Work; 8888 (the made-up 2.0 student) → Start.

## HANDOFF (newest first)

### 2026-12-21, session_01MRZDZHzQDYBunHinC7pXPZ
**Done**
- Server: approved 2.0 lessons only, 2.0 students only, staff only; not given twice; a finished lesson is not given again; Take back keeps the row (active false). Started = the lesson page opened a sitting on the server (`V2_PayState` `L:<page>`.first, written by `v2LessonStart`); Done = `v2bFinished` (or the lesson passed). His level moves only when the given lesson was also his ladder's next (V2Boys.js rule unchanged); otherwise his log says "finished <title> (given)". No money in any of it.
- `node -e "require('./tests/lib/v2give.js')().then(r=>console.log(r.oks,r.fails))"`: 9 checks pass; `v2signup` 14, `v2money` 17, `v2loop` 18 still pass.
- Royal Road: Give Work opens on "1. Who? (2.0 students, a class picks all its students) / 2. Which lesson? / 3. When is it due? / Give (the one gold button)" and the Given list (Given, Started, Done, Take back, Check again). The older 1.0 lessons and worksheets are kept, folded under "Lessons and worksheets from before 2.0" (nothing lost); its Give button is no longer gold. A student's card in Boys' Levels has "Give a lesson" (opens Give Work with that student picked).
- Played in the preview at 1366x768 and 390x844: staff gave "Load the Van" (g2-math-pv3) to Preview N.; his My Learning showed Math: Load the Van (ahead of Zeidy's Kiddush, his ladder's next); he opened it; staff saw Started; the lesson's Done message; staff saw Done; his card's log: "finished Load the Van (given)". No page errors. The Done message was sent from inside the lesson frame by the script, not by playing all of the lesson (the lesson itself is checked by `v2/tests/g2-math-pv.js`).

**Next step**
- Bring LIVE-PROGRESS's `v2bOpened` in when it lands (Started could then also come from it); keep `V2_PayState` as the fallback.
- When LIVE-ROYAL lands the Royal Road on main (#1524, #1526): the server pull request to main (src/V2Give.js, the V2Boys.js hooks, ApiRoute, the test) and the 2.0 pull request (index.html, demo.js) with RULES KEPT after a look on its look link.

**Decided, and why**
- Own tab `V2_Given` (not a column on `V2_Boys`, not 1.0's assignment tabs): 1.0 untouched, and the record of who gave what stays even after Take back.
- A given lesson comes first on its subject, earliest due first; the ladder's next comes back once it is done or taken back. A given lesson never moves his level by itself, because the level is his ladder (set at sign-up or by a teacher).
- Any staff member may give (as any staff member may sign a student up); parents and students may not.

**Open problems found on the way (owners named on the board)**
- Royal Road still says "boy" on staff screens ("Sign up a new boy", "Boys' Levels", "Find a boy"); HoS 2026-12-20: always "student". Owner: SIGNUP / LIVE-ROYAL.
- `tests/lib/v2check.js` on claude/v2-all: 17 fails, all the word "bite" in word-study and game banks (g1-words, g2-words, g6-words, g7-words, quiz-show, snowline). Not from this piece.
- The student's garden does not yet say who gave the lesson or when it is due (the server sends `given: {by, due}` on his day).

**How to run the checks**
- `node -e "require('./tests/lib/v2give.js')().then(r=>{console.log(r.oks);console.log(r.fails)})"`
- Preview: `V2_OUT=<dir> node v2/build.js`, serve the folder, open `index.html?demo=1`, codes 7777 and 8888.
