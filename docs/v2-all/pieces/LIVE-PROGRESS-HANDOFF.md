# LIVE-PROGRESS: staff see a 2.0 boy's work in progress, and his work log

**One line to check against:** "Staff needs one obvious way to ... see assignments in progress" (2026-12-21). Split from LIVE-STAFF, whose owner keeps sign-in, adding a boy, giving work and the live run.

## Done (2026-12-21, session_016N866vx2if7D4yGhL5CGEg)
- **Server** (`src/V2Boys.js`, `v2bWork_`): a boy's card now carries `work: { working, done, games }`; the list carries `working` (the newest open lesson), `workingCount`, `doneCount`. Read from what already exists (V2_PayState from `src/V2Money.js`: when he first opened each lesson, answers, passed; and his finished list in V2_Boys). **Nothing new is written, no money is read, 1.0 is not touched.** His log also gets "opened <lesson>" lines next to the level changes.
- A staff member or parent opening a lesson "to look" gets a look id and does not count as the boy's work.
- **Headquarters → Boys' Levels** (`v2/app/index.html`): the list row says "working on <lesson> · N done"; his card opens with **Working on** (opened date, answers so far), **Done**, Games, then Levels, Classes, Changes. Preview stand-in in `v2/app/demo.js` (Preview N. has Zeidy's Kiddush open).
- Looked at as staff (7777, `/?demo=1`) at 1366x768 and 390x844: list and card read right, nothing cut off.

## Checks
- `node -e "require('./tests/lib/v2signup.js')().then(r=>{console.log(r.oks);console.log(r.fails)})"` → 0 fails (2 new checks: opened = working on, on the list and the card, log line; finished = moves to done, "finished" in log).
- `tests/lib/v2money.js` 17 ok / 0 fails, `tests/lib/v2loop.js` 18 ok / 0 fails.
- `tests/lib/v2check.js`: 17 fails, the same 17 before this change (the word "bite" in other lessons and games); none in these files.

## Next step
1. Server half to main (goes live by itself when tests pass): `src/V2Boys.js` + `tests/lib/v2signup.js` only, on its own branch from main.
2. The Boys' Levels part rides with #1526 (LIVE-ROYAL owns it): copy the `index.html` and `demo.js` change onto `claude/v2-signup-royal`, or LIVE-ROYAL picks it up from `claude/v2-all`.
3. Live run (LIVE-STAFF): a test boy opens one approved lesson → staff card shows it under Working on → he finishes → Done + level moved + log lines.

## Open
- Answers count only lessons on the approved list (`LESSONS.json`); a lesson not approved never shows (by design, as the money).
