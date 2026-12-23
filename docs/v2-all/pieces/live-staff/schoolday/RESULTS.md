# School-day run: results (LIVE-STAFF + F-LOOP, 2026-12-23)

**Tested build:** code at commit `3771875a0` on branch `claude/awesome-euler-kgjhwv` (based on `claude/v2-all` at `ab1672f40`). The 2.0 site was built from it with
`V2_OUT=<dir> V2_API_URL=http://localhost:8787/api node v2/build.js` and served with the real `src/` server code on the Firebase engine and a stand-in
Firestore (`server.js` here). **Nothing live was touched; nothing was deployed.** Chromium (Playwright), 1366x768, and a 390x844 phone for one visit.

**People (all made up):** Test Teacher (code 4321), Test Z. (Grade 2, code 3907, Math at Zeidy's Kiddush), Test Y. (Grade 3, code 5826, Math at Times 0, 1, 2, 5 and 10).
Each visit is a fresh browser: nothing is carried on the device, as on another Chromebook.

**The period:** day 1 the teacher signs in (a wrong code first), signs up both students (an empty form and a code already taken first), gives Test Z.
Zeidy's Kiddush due today; Test Z. signs in (a wrong code first), plays the whole lesson with misses on purpose while the school server is unreachable
for 20 seconds; the teacher checks his card and the Given list. Day 2 (another Chromebook) Test Y. opens his review, leaves before answering, comes back,
misses a fresh Downhill item, sees the short model, gets a different item right with no help; Test Z. on a phone sees his next lesson and his review.
Day 3 Test Y. is absent. Day 4 his review is still due; a fresh item, right on his own; the teacher sees the history.

**Result: 31 of 31 PASS, no page errors.** 31 lines below, as `run.js` wrote them.

| # | Step | | What happened |
|---|---|---|---|
| 1 | clock | PASS | school day 1 is 2026-12-22 (the stand-in server's day) |
| 2 | staff wrong code | PASS | a wrong code is refused in plain words: "That code didn't work. Try again." |
| 3 | staff sign-in | PASS | Headquarters, every room a button in view: Today, My Classes, Give Work, Check Work, Sign up a new boy, Boys' Levels, Families, Office |
| 4 | sign-up with nothing filled | PASS | refused; the page says:  HIS NAME First name First letter of his last name 2. |
| 5 | sign up Test Z. | PASS | Grade 2, Math /g2-math/pv1.html, other subjects off |
| 6 | a code already taken | PASS | refused: ) Divide by 1, 2, 5, 10 with fact families (her Book 7) Divide by 9 (her Book 7) Place value to 10,000 Add and subtract  |
| 7 | sign up Test Y. | PASS | Grade 3, Math times1 (Times 0, 1, 2, 5 and 10) |
| 8 | give work | PASS | students listed: TY Test Y. Grade 3 / TZ Test Z. Grade 2; gave Zeidy's Kiddush to Test Z., due today; the Given list shows it |
| 9 | day1-staff page errors | PASS | none |
| 10 | student wrong code | PASS | refused in plain words |
| 11 | his day | PASS | the given lesson is first: Zeidy's Kiddush Kodesh Chumash Lab Torah Tracks English Reading Math Science Electives Vocation |
| 12 | play the lesson (with misses) | PASS | robot with real taps, misses on purpose; lesson done, its game half (The Cedar Peak Cup) opened; 4 server calls failed while the network was down (20 s) |
| 13 | the pass is saved on the server | PASS | g2-math/pv1 pass on 2026-12-22 (sent after the network came back) |
| 14 | day1-testZ page errors | PASS | none |
| 15 | staff see his work | PASS | Test Z.'s card: Done Zeidy's Kiddush, his log "finished Zeidy's Kiddush"; level now: Place Value 2 |
| 16 | Given list | PASS | Zeidy's Kiddush for Test Z.: Test Z. Grade 2 2. WHICH LESSON? Zeidy's Kiddush Grade 2 Math: Place Value 1 Zeidy's Slips Grade  |
| 17 | day1-staff-check page errors | PASS | none |
| 18 | Test Y. learns 2 × 5 | PASS | g3-math/times1 passed on 2026-12-22 (seeded: times1 waits for approval) |
| 19 | next day: the review is in his day | PASS | 2026-12-23: "Review: Times 0, 1, 2, 5 and 10 Kodesh Chumash L" |
| 20 | left before answering | PASS | still due (g3-math/times1 day 1) |
| 21 | fresh item, a miss, the model, a different item | PASS | gates: 2 × 7 = ? then 9 × 1 = ?; sent {"item":"2x7","first":false,"item2":"9x1","after":true} |
| 22 | a coached answer is not mastery | PASS | next review 2026-12-24 (tomorrow); "review (day 1) of Times 0, 1, 2, 5 and 10: missed 2 × 7, saw the model, then right on a new one with no help (9 × 1); not counted as known; next review 2026-12-24" |
| 23 | day2-testY page errors | PASS | none |
| 24 | day 2 on a phone: Test Z. | PASS | next lesson Zeidy's Slips; review of Zeidy's Kiddush in its game (The Cedar Peak Cup) |
| 25 | day2-testZ-phone page errors | PASS | none |
| 26 | skipped a day: still due | PASS | 2026-12-25: the review waits for him |
| 27 | a fresh item, right on his own | PASS | gate 2 × 10 = ? (not one he had); next review 2026-12-28 |
| 28 | day4-testY page errors | PASS | none |
| 29 | staff see the review history | PASS |  / review (day 1) of Times 0, 1, 2, 5 and 10: right on his own (2 × 10); next review 2026-12-28  / review (day 1) of Times 0, 1, 2, 5 and 10: missed 2 × 7, saw the model, then right on a new one with no help (9 × 1); not counted as known; next review 2026-12-24  |
| 30 | day4-staff page errors | PASS | none |
| 31 | server calls | PASS | 69 calls; 2 answered with an error (v2bSignUp: Please fill in his first name, the first letter of his last name, his grade, his sign-in code, his level in Math, his level in Word study and spelling, his level in Grammar, his level in Reading comprehension.; v2bSignUp: That code is already used. Pick |

**Seen by eye (screenshots, not kept in the project):** Headquarters with the room buttons; the sign-up form and "Test Z. is signed up."; Give Work and
the Given list; Test Z.'s day and the lesson's end (The Cedar Peak Cup opens); Test Y.'s day with "Review: Times 0, 1, 2, 5 and 10"; the Downhill model
("9 × 10 = 90 · Put a 0 after 9." and the dot picture); Test Z. on the phone; Test Y.'s staff card (Review: next review Dec 28, reviewed 2 times).

**Notes, honestly:**
- Test Y.'s pass of g3-math/times1 is seeded on the stand-in server (`POST /__pass`): times1 is not on LESSONS.json yet. Everything after it is real taps.
- The lesson robot is faster than a boy; the stand-in clock moves 4 minutes during the lesson so the server's 3-minute guard passes, as it would in class.
- On this container (no graphics card) My Learning's pieces fade in 8 to 15 seconds after Start; server calls answered in at most 342 ms on the stand-in.
  Real Chromebook speed is not measured here.

**Re-run:** build as above, `node server.js <repo> <built site>` (port 8787), then `OUT=<dir> node run.js`.
