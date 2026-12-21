# LIVE-ROYAL: the Royal Road and one-boy sign-up, live on 2.0

- **Asked (2026-12-21, in the person's words):** "Staff needs one obvious way to add a student, assign work, and see assignments in progress on the test Chromebook. Assign and finish one reviewed lesson. Reopen, verify progress and logs. Post the live link." The end-to-end run is LIVE-STAFF's (session_01T4M7Xpa1nchNs8exvQNbnS); this seat lands what it is blocked on: the Royal Road is not on the live 2.0 site.
- **Inputs:** #1524 (`claude/adoring-ramanujan-royal-launch`, Royal Road front page), #1526 (`claude/v2-signup-royal`, stacked: sign-up doors, Boys' Levels, his own day). Both green on 2026-12-20, quiet since 18:34 UTC, waiting only on a yes. Server (#1525) is live.
- **Owner:** session_01T4M7XkyfTnaj3wMbAHdY9V, lock `claude/claim-v2-live-royal`, work branch `claude/vibrant-davinci-5bcyjq`.

## HANDOFF (newest first)

### 2026-12-21 14:45 UTC
**Done**
- #1526 (with #1524 under it) combined on `claude/vibrant-davinci-5bcyjq` and main merged in (clean). Checks pass: `v2/tests/royal-sound.js`, `v2/tests/royal-today.js`, `tests/lib/v2check.js`, `tests/lib/v2signup.js` (14), `tests/lib/v2give.js` (12); `node v2/build.js` builds.
- Played the preview (`?demo=1`) at 1366x768 and 390x844: gate, Headquarters, Sign up a new boy (filled, signed), Boys' Levels (add to class, Change), Parent Clubhouse + its sign-up, the boy's palace and My Learning ("Coming to 2.0"). No page errors.
- The money switch (`NO_MONEY`, v2/app/index.html) now says money is central (HoS 12-20 later); it stays on only until the 2.0 money server (seat MONEY) is live. Every money door and room is there.

**Decided, and why**
- LESSONS.json stays empty in this pull request (HoS 12-20 "the list starts empty"). pv1 is ready as a lesson (fresh review 2026-12-21 05:03 after its rebuild: 4/4/4/5, 0 wrong, 0 must-fix; mistakes 0; approved Rabbi Khaver 12-18), but its game half, The Builders' Yard, still fails LESSON-STAGE S0.3 (wagons, crane, gate frame drawn in code; order GAME-E5-4 not sent; launch1 checklist `docs/v2-all/LAUNCH.md`). The launch1 set goes in its own pull request.
- My own pull request (not a yes on #1524/#1526, which are someone else's): it holds their commits plus mine.

**Found (for LIVE-STAFF, sent to session_01T4M7Xpa1nchNs8exvQNbnS)**
- Give Work, Today and Check Work read 1.0 classes (`crClasses`, `crCatalog`); a 2.0 boy (`V2_Boys`, role `kid2`) is not in them, so staff cannot give him work or see his progress there. Only Boys' Levels shows him (levels + change log).

**Next step**
- Fresh review (running) → fix any must-fix → open the 2.0 pull request to main → RULES KEPT line on its newest commit → after it is live, sign in on https://tashbar-learning-v2.web.app and tell LIVE-STAFF.

### 2026-12-21 14:10 UTC
- Claimed. Next: combine #1526 (with #1524) on the work branch, merge main, run `v2/tests/royal-*.js`, the sign-up test and the build; then the money rooms check and one approved lesson.
