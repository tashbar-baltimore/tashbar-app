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

**Next step:** when #1533 is live and V2Money is on main, run the same steps on https://tashbar-learning-v2.web.app with a test teacher and a test boy (codes made for the test, never a real boy), post the results on the LIVE-STAFF issue, and check every owner above closed its finding.

**How to run the local check:** build `V2_OUT=<dir> V2_API_URL=http://localhost:8787/api node v2/build.js`; `node docs/v2-all/pieces/live-staff/server.js <repo> <dir>`; then `node step.js s_staff.js` (sign up), `s_give.js`, `s_lv.js`, `s_play2.js` (run it twice: the pass needs 3 minutes in the lesson), `s_re.js`, `s_lv2.js` from that folder. Server checks: `node -e "Promise.resolve(require('./tests/lib/v2money.js')()).then(r=>console.log(r.fails))"` and the same for v2signup, v2loop.

## 2026-12-23, session_015qUdtkexUwVaTUxnU88kvT (branch `claude/awesome-euler-kgjhwv`): a full school period and the days after, locally
**Asked (one line):** sign-in, assignment, learning, saved progress, staff activity and spaced chazara as one simple experience; a full school period with made-up accounts, errors, and the next day; light navigation; obvious controls; no production deploy; record the tested build and the exact blockers.
**Done:**
- The run: `docs/v2-all/pieces/live-staff/schoolday/` (`server.js`: the stand-in school server with a clock that moves; `run.js`: the period with real taps, each "device" a fresh browser). Results and the tested build: `schoolday/RESULTS.md`.
- Obvious controls: Headquarters shows every staff room as a plain button along the bottom (Today, My Classes, Give Work, Check Work, Sign up a new boy, Boys' Levels, Families, Office); before, "Sign up a new boy" was five turns of the ring away. The ring and arrows are unchanged.
- The registry matches the real games (HoS 11:31 ET): LESSONS.json pv1-pv4 `game: cedar-peak` (V2Ladder.js, LADDER.json regenerated). "Then: The Cedar Peak Cup" now names what opens.
- Chazara over days (F-LOOP, `F-LOOP-HANDOFF.md`): his day shows "Review: <lesson>"; staff see a Review section and the history in his log.
**Exact blockers for the live run (unchanged in kind; nothing deployed, as asked):**
1. The server pull request to main: V2Money, V2Give, V2Loop (this branch), the move-up fix c62bf2d90. Owners: MONEY / LIVE-GIVE; this branch must first be merged into `claude/v2-all`.
2. The 2.0 pull request with RULES KEPT after a person looks at its look link at 1366 and 390 (index.html, stage, focus-cart).
3. g3-math/times1 (the 2 × 5 lesson) is not on LESSONS.json: L-23 and an approver. Until then the live proof can use pv1 with Cedar Peak, which counts a review by its whole run (G-SKI: add the fresh item / model / different item gate).
4. A staff member at the test Chromebook with a test student code.
**Findings left with owners:** staff screens say "boy" (HoS: "student"): SIGNUP / LIVE-ROYAL; a Math-only student still sees every subject button on his day: A1 Royal Road; the jar refreshes only after a reload: MONEY.
**Next (exact):** merge this branch into `claude/v2-all`; when 1 and 2 are in, run `schoolday/run.js`'s steps on https://tashbar-learning-v2.web.app with test codes and post on https://github.com/tashbar-baltimore/tashbar-app/issues/1536.
