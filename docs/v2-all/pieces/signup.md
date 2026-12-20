# Piece: Sign up a new boy for 2.0 (one boy at a time)

- **What the HoS asked, in his words (2026-12-20):** "we're not doing bulk joining. It's one kid at a time ... there's no automatic sign up. As a boy signs up, that's when he's given everything he needs. There's no like default." Who: "usually it's going to be a teacher or his parent ... it can be different people." What is set: "his own personal work that he's doing every day ... this level math, this level English." A teacher adds him to a class later.
- **One line to check against:** one boy per sign-up, by a staff member or parent, every field filled in by that person (name, grade, code, a level on each ladder), and from then on his Morning Door and My Learning give him his own next approved lesson per subject, then its game.
- **Code:** server `src/V2Boys.js`, `src/V2Ladder.js` (made by `tools/v2-ladder.js`), `msSignInCode(code,'v2')` in `src/Kiosk.js`, `sgCodeTaken_` in `src/StaffGrid.js`, `API_ALLOW` in `src/ApiRoute.js`; test `tests/lib/v2signup.js`. Royal Road: `v2/app/index.html` (doors in Headquarters and the Parent Clubhouse, the 2.0 boy's day), `v2/app/royal/today.js`, `v2/app/demo.js`.
- **Open it:** /all/ → Royal Road (`/?demo`): staff code, parent code, then the new boy's code (codes for the preview school are in `v2/app/demo.js`).
- **Status:** building. Server part done and tested; Royal Road part next.
- **Shared core it uses:** the Royal Road (tool cards, the My Learning garden), the lesson player's `{tl2:'done'}` message.
- **Its own pull requests to main:** server: #1525, branch `claude/v2-signup-server` (goes live by itself when its tests pass). Royal Road: a 2.0 pull request (waits for an approver's yes after the HoS looks at its look link).
- **Open questions:** none yet.

## HANDOFF (newest first)

### 2026-12-20, session_01JPKZXFr3ZXoSNG8nCrq5JK
**Done**
- Server pull request #1525 (branch `claude/v2-signup-server`, also in `claude/v2-all`): `v2bLadders`, `v2bSignUp`, `v2bList`, `v2bBoy`, `v2bSetLevel`, `v2bClasses`, `v2bAddToClass`, `v2bMyDay`, `v2bFinished`. Test `tests/lib/v2signup.js`: 14 checks pass (made-up people only). 1.0's canteen, Keser, self-test and Firestore-store tests still pass.

**Done (step 2)**
- Royal Road on `claude/v2-all`: "Sign up a new boy" in Headquarters and in the Parent Clubhouse (every field picked by the person, nothing preselected; a parent sees "Your sons"); "Boys' Levels" in Headquarters (his levels, Change with who/when recorded, add to one of your classes, the list of changes); the 2.0 boy (`kid2`) signs in with `msSignInCode(code,'v2')`, My Learning shows per subject his next approved lesson then its game, or "No lesson is ready at your level yet."; the lesson's Done calls `v2bFinished` and he moves up; no money (`?nomoney=1` hides the jar and coins on the stage). Preview: `?demo`, codes 7777 staff, 5555 parent, 8888 a made-up 2.0 boy.
- Played at 1366x768 and 390x844 as staff, parent and new boy; every screen looked at; no page errors. Fixed from the look: plainer ladder words, "signed up by <name>", "Boys' Levels" is a button on the done screen, long tool title wraps on the phone.

**Next step**
- 2.0 pull request #1526 is open (branch `claude/v2-signup-royal`, stacked on #1524, 4 files in `v2/`); it waits for an approver's yes after the HoS looks. Server PR #1525 passed (part 3 needed one re-run: the 1.0 "Calm celebrations" timing check) and is merged: the sign-up server is live. Any change to the Royal Road part: make it here on `claude/v2-all` and the same on `claude/v2-signup-royal`.

**Decided, and why**
- The approved list in `src/V2Ladder.js` follows the LESSONS.json of its own branch: on `claude/v2-all` 4 lessons (Grade 2 Place Value); on main none (the Royal Road launch, #1524, starts LESSONS.json empty). For a server pull request to main run `LESSONS=<main's LESSONS.json> node tools/v2-ladder.js`. The test uses its own made-up approved lessons (only inside its SELFTEST database).
- The 2.0 Royal Road pull request is stacked on #1524 (the Royal Road is not on main yet).
- A 2.0 boy is a new tab `V2_Boys` (not `MS_Roster`), so nothing of 1.0 is copied or changed; 1.0 keeps its boys.
- A ladder rung = one skill of the 2.0 program (`v2/app/program/data.js`), grade by grade, in teaching order; Grade 2 and 3 Math use My Learning's unit order and names (`MATH_ROOMS`), so the words read "Grade 3 Math: Times and Divide · Times 0, 1, 2, 5 and 10". The person signing up picks a grade, then where he is in it. "Not this subject yet" is a choice he must make on purpose (a Kindergarten boy has no Grammar ladder rung of his own grade); nothing is preselected.
- His next lesson = the first approved lesson (on `V2_APPROVED`, from `LESSONS.json`) from his rung to the end of that grade's part of the ladder that he has not finished. None: "No lesson is ready at your level yet." Never a lesson from another level or grade.
- A finish moves him only when it is his next lesson on that subject: to the rung after it. The finish is reported by the lesson's Done screen (passed); the server cannot see the answers.
- The server keeps its own copy of the approved list (`src/V2Ladder.js`), because it cannot read the 2.0 site. A newly approved lesson reaches boys when `node tools/v2-ladder.js` is run on `claude/v2-all` and the result goes to main in a server pull request. The test refuses a copy with a lesson that is not on LESSONS.json or has no approver.
- Staff see every 2.0 boy (any signed-in staff member may sign one up); only teachers change levels and classes. A teacher picks one of his own classes (the head: any class); the 1.0 class row is not changed: the class is kept on the 2.0 boy's record.
- 1.0 sign-in (no `'v2'`) never lets a 2.0 boy in; 2.0 codes count as taken in 1.0's code checks.
- No money: a `kid2` token is paid nothing (GameCore pays only role `kid`); nothing on his card or day is money.

**How to run the checks**
- `node -e "require('./tests/lib/v2signup.js')().then(r=>{console.log(r.oks);console.log(r.fails)})"`
- `node tools/v2-ladder.js --check` (on `claude/v2-all`)
