# LOOK-WS2B handoff (session_01RanvkmNQFv2F4bBDimMPvS; work branch `claude/clever-ptolemy-mkkphy`, merged into `claude/v2-all`)

| Field | Value |
|---|---|
| Seat | LOOK-WS2B (MONDAY.md, claimed 2026-12-23 02:05 UTC) |
| Base commit of `claude/v2-all` | 86324b809 |
| HoS ask, his words | "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone ... No filler, no repeated answers" + the teaching gate |
| Files I own | none; fixes in `v2/app/g2-words/ws3.js ws6.js ws14.js ws30.js` (owner WS2-0A quiet since 12-22 05:02) |
| Must not edit | `ws-unit.js` (shared), `stage/*` |

## Job
Fresh person look at 1366x768 and 390x844 + teaching gate + `look.js add` for the 21 g2-words lessons LOOK-WS2 fixed: ws3 6 8 9 10 11 12 13 14 16 19 20 21 22 23 24 26 27 28 29 30. I built none of them.

## Done
- Restored LOOK-WS2's 9 g2-words look records (ws1 2 4 5 7 15 17 18 25) dropped by merge 0508d46ca (0bf818fd4).
- Fixed (59a7fa02c), so these 4 now need a look by ANOTHER session:
  - ws30: the air pile (hairy, chair, hair) was taught only in a tacked-on clause; now its own Watch me (hairy) + coached turn (chair).
  - ws14: coached turn said "Like thief: ie" though thief was never shown.
  - ws6: "A pine tree drops a cone" shown with a traffic-cone picture.
  - ws3: "The mask hid his nose and chin" vs the Purim eye mask.
- Looked (contact sheets of every screen at 390 + zooms at 1366): ws3 6 8 14 16 24 26 so far.

## Result (2026-12-23 ~03:10 UTC)
- Robot play of all 21 at 1366 and 390: FAILS 0 (42 plays); the 5 changed ones replayed on their final files: FAILS 0; rules audit: they meet every rule.
- Look records (look.js, f9120a988) for the 16 unchanged: ws8 9 10 12 13 16 19 20 21 22 23 24 26 27 28 29.
- Also fixed ws11 (steak/break taught: Watch me + coached break; sort card st?k hid the ea).
- Ledger: Grade 2 Word Study 25 DONE, 5 VERIFY (look). Claim released.

## Exact next step (for ANOTHER session, not this one)
Fresh look at 1366 and 390 of g2-words ws3 ws6 ws11 ws14 ws30 on https://tashbar-learning-v2--board-att1d7su.web.app/g2-words/wsN.html (after the board refreshes), then `look.js add` for each.

## SHOULDs for the owner WS2-0A (not failing)
- ws14 keys (ey) and ws11 prey (ey): heart words taught only through practice and the Look again.
- ws8 "The cop has a badge": plainer "The policeman".
- Shared (ws-unit.js / stage): pay coin flies over the Check label; signboard pile names small at 390.

## Checks
- Play: `G2ONLY=g2-words/ws3,... G2SHOTS=<dir> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
- `node docs/v2-all/program/mistakes.js g2-words` (0), `node docs/v2-all/program/hint-answer.js | grep ^g2-words`
