# LIVE1: Give Work for 2.0 students, and "how far they got" (staff)

- **Ask (user, 2026-12-21):** "Staff needs one obvious way to add a student, assign work, and see assignments in progress on the test Chromebook. Assign and finish one reviewed lesson. Reopen, verify progress and logs. Post the live link version issues for the test. Use test accounts. Leave 1.0 alone."
- **This line's part:** the piece LIVE-STAFF (session_01T4M7Xpa1nchNs8exvQNbnS) needs and nobody had built: give an approved 2.0 lesson to a 2.0 student, see Given / Started / Done, and a log. LIVE-STAFF keeps the whole live run on the Chromebook.
- **Lock:** `claude/claim-v2-live1` (session_01T4M7XpragwPstzaoJBU9Ep). Branch `claude/youthful-fermat-ygyg9p`, merged into `claude/v2-all`.

## Done (2026-12-21)
- **Server** (`src/V2Boys.js`, 1.0 untouched; new tabs `V2_Work`, `V2_WorkLog`): `v2bGive(token, studentIds, lessonIds, due)` (staff only, approved lessons only, never the same open lesson twice), `v2bTakeBack` (open work only), `v2bProgress` (staff: all; a parent: only their own children), `v2bOpened` (student; first open = Started; every open logged, "opened again" after Done), `v2bFinished(token, id, right, of)` now also marks given work Done with the score (and keeps the ladder move). `v2bMyDay` returns `given` first. `v2bBoy` card has `work` and the work events in `log`. `ApiRoute.js` allows the four new calls.
- **Test:** `tests/lib/v2signup.js` adds the give → started → done 15 of 16 → opened again path, refusals (parent, student, unapproved), take back, parents see only their own, no money. 15 checks, 0 fails.
- **Royal Road** (`v2/app/index.html`, `v2/app/demo.js`): Give Work has a "2.0 students" choice (tap each student; only approved 2.0 lessons listed; the same gold "Give work"; "Take it back"), and under it **"2.0 work: how far they got"** (Given, not opened yet · Started <time> · Done 16 of 18 right <time>; Take back on open work; Check again). After a sign-up: "Give work now: Give Work". The student card (Boys' Levels) shows "Work given" with states and the log. The student's day lists given lessons first; opening reports Started; Done reports the score. Sign out also closes any open card or lesson.
- **Walk** (preview, made-up only; `docs/v2-all/pieces/live1-walk.js`): staff signs up Testy Q. (Grade 2, code 3907) → Give Work → Zeidy's Kiddush (g2-math pv1, launch set, reviewed) → Given → student signs in, Start, opens it → Done 16 of 18 → signs in again: Kiddush done, next lesson Zeidy's Slips there, opened → staff: Done 16 of 18 right; card log: given (Preview Rebbe), opened, finished 16 of 18, moved up, next opened (Testy Q.). 1366x768 and 390x844.

## Next step
1. Server pull request to main for `src/V2Boys.js` + `src/ApiRoute.js` + `tests/lib/v2signup.js` (a 1.0-side file change that goes live by itself when tests pass): not opened yet (needs the person's go-ahead in this session).
2. The Royal Road part rides on #1524 / #1526 (each waits for a 2.0 approver after the HoS looks): add these `v2/` changes to `claude/v2-signup-royal` when it is next touched.
3. Then LIVE-STAFF runs it live on the Chromebook with test accounts.

## Decided, and why
- Given 2.0 work lives in its own tab, not 1.0's `libApply`: a 2.0 student is not on `MS_Roster`, and 1.0 stays untouched.
- Given lessons are always "has to do it" (no core/add-on choice for 2.0 yet); given lessons come before the ladder's next lesson.
- A lesson given and finished is added to the student's done list, so the ladder never serves it again.
- "Reopen" = sign out and in again: a finished lesson leaves the day and the next one appears (the comeback brings skills back at 2 and 4 weeks, V2Loop.js).

## Open problems
- Screens still say "boy" (Sign up a new boy, Boys' Levels, Find a boy, "his"): HoS 2026-12-20 words rule says student. Owner: SIGNUP / A1.
- Give Work opens on the 1.0 class when the staff member has classes; "2.0 students" is one tap away, and the progress list sits under the form.

## How to run the checks
- `node -e "require('./tests/lib/v2signup.js')().then(r=>{console.log(r.oks);console.log(r.fails)})"`
- `V2_OUT=/tmp/v2 node v2/build.js && V2_OUT=/tmp/v2 SHOTS=/tmp/shots node docs/v2-all/pieces/live1-walk.js` (W=390 H=844 for the phone)
