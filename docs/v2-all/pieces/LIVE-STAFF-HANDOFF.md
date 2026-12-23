# LIVE-STAFF: staff end to end on the test Chromebook (handoff)

**Asked (one line):** staff need one obvious way to add a boy, give him work and see it in progress; give and finish one reviewed lesson as a test boy; reopen; check progress and logs; post the live link and the issues. Test accounts only; 1.0 left alone.

## 2026-12-21, session_01T4M7Xpa1nchNs8exvQNbnS

**Done: the whole path, locally, at 1366x768** (real `src/` server code on the Firebase engine with a stand-in Firestore, the real 2.0 site built from `claude/v2-all`; made-up teacher "Test Teacher" 4321, made-up boy "Test Z." 3907; nothing live touched)

| Step | Result |
|---|---|
| 1. Staff sign in (code on the Royal Road) | PASS: Headquarters |
| 2. Add a boy (Headquarters, "Sign up a new boy") | PASS: every field picked by the teacher, "Test Z. is signed up". Not obvious: it is the 5th room behind the arrows; the room opens on "Today" |
| 3. Give him work (Give Work) | **FAIL**: "Who?" lists only 1.0 classes (not Test Z., even after he is added to Test 2A in Boys' Levels); "What?" lists 1.0 lessons, not approved 2.0 lessons. Owner: LIVE-GIVE |
| 4. See it in progress (Check Work / Boys' Levels) | Check Work: 1.0 worksheets only. Boys' Levels: PASS (working on, done, games, levels, classes, change log, from LIVE-PROGRESS) |
| 5. Boy signs in, his day | PASS: gold "Start: my work for today", My Learning shows Math "Zeidy's Kiddush" (g2-math-pv1, approved 12-18) then its game |
| 6. Finish the lesson | PASS (robot with real taps, `live-staff/robot.js`); the server refuses a pass under 3 minutes (right: a guard) |
| 7. Reopen: does he move up? | **FAIL, FIXED HERE**: the lesson engine never sends the Royal Road `{tl2:'done'}` (it goes straight on to the game half), so `v2bFinished` was never called and the next day he got the same lesson again. Fix: when the server records the pass (`v2LessonSave`), it moves him up (`v2bPassedPage_` / `v2bMoveUp_` in `src/V2Boys.js`). Test added in `tests/lib/v2money.js` (fails without the fix). After the fix: his day shows "Zeidy's Slips", his level reads Place Value 2 |
| 8. Progress and logs for staff | PASS after the fix: Done "Zeidy's Kiddush", log "opened", "finished Zeidy's Kiddush", sign-up lines with who. Fixed: games showed their folder name ("cedar-peak"); now the game's name |

**Other findings (for their owners):**
- My Learning says "Then: The Builders' Yard" (LESSONS.json `game: yard`) but the lesson opens The Cedar Peak Cup (half.js, G-SKI). Owners: LIVE-ROYAL / G-SKI.
- `v2bFinished` trusts the page: a signed-in 2.0 boy could call it without passing. Now that the server moves him up on a real pass, the Royal Road could stop calling it (owner: SIGNUP / LIVE-ROYAL).
- The jar in the top bar stays at its old amount after the lesson (it refreshes only on the `done` message); right after a reload. Owner: MONEY.
- Math level list: rung 3 reads "Place Value · Compare and order numbers to 1,000" (no number, no lesson title) while 1, 2, 4 read "Place Value N · <title>". Owner: SIGNUP (tools/v2-ladder.js).
- A boy signed up for Math only still sees all 16 subject buttons at the bottom of My Learning. Owner: A1 Royal Road.

**Live (not done yet):** the live 2.0 site (main) has no Royal Road and no V2Money: LIVE-ROYAL is landing the Royal Road (#1533); the pass-records-and-moves-up path needs `src/V2Money.js` on main (MONEY seat). Until then a boy on live can never move up (nothing sends `done`). This session's network could not reach the web.app sites (an environment change was asked for, not yet answered).

**2026-12-22:** Give Work for 2.0 boys (LIVE-GIVE) landed: re-run steps 1-3 PASS (Test Z. listed, approved lessons listed, the given lesson first in his day). Merged LIVE-GIVE's given-lesson close into `v2bMoveUp_`, so the server's pass also closes a given lesson (v2give, v2money, v2signup, v2loop: 0 fails); not yet replayed in the browser. Live: #1533 look link loads at 1366 and 390, wrong code refused, no errors; the live server has sign-up but not `v2LessonStart`/`v2LessonSave`/`v2bGive`. Results posted: https://github.com/tashbar-baltimore/tashbar-app/issues/1536. This session now uses the `tashbar-app` environment (allows the v2 site, the #1533 look link and the school server).

## 2026-12-23, session_015qUdthpe4i2AYwuwYiSV6B (takeover: seat quiet since 12-22 01:18; the HoS's request "finish the remaining live-test workflow in the staff and F-LOOP seats ... test a full school period with fictional accounts, including errors and return the next day")

**Tested build:** `dc4bba183` on branch `claude/elegant-meitner-1qxs2r` (= `claude/v2-all` at ab1672f40 + this work). Local only: real `src/` server code on the stand-in engine (`server.js` here, now with a made-up clock), the real 2.0 site built from this branch. Made-up teacher "Test Teacher" 4321, made-up boy "Test Z." 3907. Nothing live touched, nothing published.

**Result: one school period, then days 2 and 5: 26/26 PASS at 1366x768, 26/26 PASS at 390x844, no page errors** (`period.js`; results `period-1366.json`, `period-390.json`):

| Step | 1366 | What the person saw |
|---|---|---|
| the Royal Road opens (sign-in ready) | PASS | 393 ms |
| staff: a wrong code is refused with a plain line | PASS | That code didn't work. Try again. |
| staff: sign in with his code to Headquarters | PASS | 1481 ms |
| staff: every room is one tap, in sight | PASS | Today · My Classes · Give Work · Check Work · Sign up a new boy · Boys' Levels · Families · Office |
| sign-up: a missing field is named in plain words | PASS | Please fill in the first letter of his last name, his grade, his sign-in code, his level in Math, his level in Word study and spelling, his  |
| sign-up: an easy code (1234) is refused | PASS | That code is too easy to guess (like 1234 or 1111). Pick a different one. |
| sign-up: Test Z. is signed up (grade 2, Math at Place Value 1, other subjects "not yet") | PASS |  IS SIGNED UP |
| sign-up: "Give him work" opens Give Work with him already picked | PASS | TZ Test Z. Grade 2 |
| Give Work: one 2.0 lesson given to Test Z., due today | PASS | Given: 1 lesson |
| boy: a wrong code is refused | PASS | That code didn't work. Try again. |
| boy: signs in; one gold Start (my work for today) | PASS | 16013 ms |
| boy: the given lesson is in front on his path (Math: Zeidy's Kiddush), its game behind it | PASS | G2.g2-math-pv1=✓ GameThen: The Cedar Peak Cup / V2.g2-math-pv1=✓ MathZeidy's Kiddush |
| lesson: answers while the network is down are kept on the computer | PASS | 1 batches waiting |
| staff: Boys' Levels shows the lesson he is working on, with his answers so far | PASS | working on, what he finished, his level in each subject, and his classes. ‹ All boys TEST Z. Grade 2 |
| boy: on another computer he plays the lesson to the end (with misses) | PASS | On to The Cedar Peak Cup  |
| boy: back on his day, the next lesson (Place Value 2) is there at once | PASS | G2.g2-math-pv2 / V2.g2-math-pv2 |
| staff: his card shows Done (Zeidy's Kiddush), who signed him up, his new level | PASS | DONE Zeidy's Kiddush Dec 23 GAMES The Cedar Peak Cup CHAZARA Zei / Place Value 2  |
| staff: his chazara is on his card (0 of 5 reviews done, next tomorrow) | PASS | CHAZARA Zeidy's Kiddush 0 of 5 reviews done · next Dec 23 LEVELS Grade 2 Math: Place Value 2 · Ze |
| staff: Give Work lists the given lesson as Done | PASS |  |
| day 2: "Chazara: Zeidy's Kiddush" is in his day, in its game | PASS | CB.g2-math/pv1.1=✓ GameChazara: Zeidy's Kiddush / G2.g2-math-pv2=✓ GameThen: The Cedar Peak Cup / V2.g2-math-pv2=✓ MathZeidy's Slips |
| day 2: the chazara opens his game at that skill | PASS | games/cedar-peak/index.html?skill=MATH.PV.L03.02&back=1&page=g2-math%2Fpv1&in=2 |
| day 2: his teacher sees the missed chazara under Today (Needs me now) | PASS | Test Z. Check sent back to learn it again · Zeidy's Kiddush |
| day 5: after two days away the chazara is still due | PASS | CB.g2-math/pv1.1 / G2.g2-math-pv2 / V2.g2-math-pv2 |
| day 5: right on his own, the chazara leaves today's list (next in 3 days) | PASS | G2.g2-math-pv2 / V2.g2-math-pv2 |
| day 5: staff see each chazara (missed, then right on his own) and the next day | PASS | CHAZARA Zeidy's Kiddush 1 of 5 reviews done · next Dec 29 · Dec 23 missed, Dec 26 right on his own LEVELS Grade 2 Math: Place Value 2 · Zeid |
| no page errors in the whole run | PASS |  |

**Changed to make it one simple path (all on this branch):**
- Headquarters: every staff room is one tap, its name in plain sight under the title (Give Work and Sign up a new boy were hidden behind the arrows). Phone: two rows.
- After "is signed up": **Give him work** (Give Work opens with him picked) and **Add him to a class**.
- Back from a lesson or game, his day comes fresh from the server (the next lesson shows at once; a played chazara is gone).
- The 4 launch lessons name their real game, The Cedar Peak Cup (HoS 12-22 11:31: "Make the registry match the real games"). Only the approved list's game field in `src/V2Ladder.js` was changed: re-running `tools/v2-ladder.js` now would also rename many Words / Grammar / Reading rung keys and leave saved boys on "a level that is no longer on the ladder" (owner: SIGNUP, before anyone re-runs it).
- Chazara (F-LOOP, see its handoff): his day says "Chazara: <lesson>"; his card shows every review.
- Not changed: the boy's palace walk (by design). Headless software drawing took 16 s from his code to the gold Start; time it on the weakest Chromebook (MONDAY "30+ fps", owner A1 / Royal Road).

**Exact remaining blockers for the LIVE run (each with its owner):**
1. **The server code is not on main.** `src/V2Money.js`, `src/V2Give.js`, `src/V2Loop.js` (with chazara), the `src/V2Boys.js` move-up and card, and their `API_ALLOW` lines are only on `claude/v2-all` / this branch. The live school server has sign-up only (no `v2LessonStart`/`v2LessonSave`, `v2bGive`, `v2Comeback`). A server pull request to main goes live by itself when its tests pass, so it is a production deploy: **HOS QUESTION: may the 2.0 server pull request (money, give work, progress, chazara) go to main now?** Owners: MONEY + LIVE-GIVE + this seat.
2. **No lesson on main's LESSONS.json** (empty since the Royal Road launch, HoS 12-20). A boy on live gets "No lesson is ready at your level yet". Needs an approver's yes for pv1-pv4 (or other reviewed lessons) on main. Owner: an approver (Mrs. Khaver, Esti, Rabbi Khaver).
3. **The 2.0 site part** (this branch's `v2/` changes) needs `RULES KEPT FOR 2.0` on its own 2.0 pull request after 1 and 2. Blocked meanwhile: `tests/lib/v2check.js` fails 23 times on `claude/v2-all` before this work ("bite" in `v2/app/reading/t00*.js`, `g2-words/ws16.js`; owners: the reading and word-study seats).
4. **A staff member at the test Chromebook** with a test teacher code and a made-up boy code, on https://tashbar-learning-v2.web.app, once 1-3 are in. Then this same run, by hand.
5. **Saved place inside a lesson:** reopening a half-done lesson starts it from the beginning (the server keeps his answers and staff see "working on ... N answers so far", but not the screen he was on). Owner: the lesson engine (`v2/app/stage/pv.js`, L-23 / M1).
6. **Answers kept offline are kept per tab** (sessionStorage): if he closes the tab while the network is down, those answers are lost (no money or pass lost twice; the lesson is reopened). Owner: MONEY (`stage/server.js`, docs/v2-all/OUTAGE.md).
7. **Staff Headquarters loads 5.8 MB / 79 files** after the code (palace and room pictures; three.js 655 KB unzipped). Owner: A1 / Royal Road (staff go straight in; the road pictures could wait).
8. Findings from run 1 still open: `v2bFinished` trusts the page (SIGNUP); the jar refreshes only on reload (MONEY); Math rung 3 label (SIGNUP); a Math-only boy still sees 16 subject buttons (A1).

**How to run it:** `V2_OUT=<dist> V2_API_URL=http://localhost:8787/api node v2/build.js`; `node docs/v2-all/pieces/live-staff/server.js <repo> <dist> &`; `node docs/v2-all/pieces/live-staff/period.js <shots>` (W=390 H=844 for the phone). Restart the server before each run (its data is in memory). About 4 minutes a run.

**Next step:** when blockers 1-3 are in, run steps 1-26 by hand on the live 2.0 site with a test staff code and a made-up boy, and post the results on https://github.com/tashbar-baltimore/tashbar-app/issues/1536.

**Next step (12-22, replaced by the 12-23 section above):** when #1533 is live and V2Money is on main, run the same steps on https://tashbar-learning-v2.web.app with a test teacher and a test boy (codes made for the test, never a real boy), post the results on the LIVE-STAFF issue, and check every owner above closed its finding.

**How to run the local check:** build `V2_OUT=<dir> V2_API_URL=http://localhost:8787/api node v2/build.js`; `node docs/v2-all/pieces/live-staff/server.js <repo> <dir>`; then `node step.js s_staff.js` (sign up), `s_give.js`, `s_lv.js`, `s_play2.js` (run it twice: the pass needs 3 minutes in the lesson), `s_re.js`, `s_lv2.js` from that folder. Server checks: `node -e "Promise.resolve(require('./tests/lib/v2money.js')()).then(r=>console.log(r.fails))"` and the same for v2signup, v2loop.
