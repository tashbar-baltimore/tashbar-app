# COORD HANDOFF: one board, independent QA, art-to-lesson handoff

Seat COORD · session_01JPKZXHCAZ6Jw2Y2MzeX8iG · work branch `claude/sharp-pasteur-fsa9zw`.
No pull request, no merge, nothing live, no production data, no new workers. Dot checks every 3 hours from outside the session and
posts verified corrections to the owning line in `docs/v2-all/STATUS.md` (or to this seat).

## Last checkpoint
- Last inspected `claude/v2-all`: **afb4d5878** (2026-12-21). The QA counts below were run at **edbcc8c8c** (2026-12-21 03:53).
- This card, the board block and POOL P1-P7 in STATUS.md, the LANES.md banner, the BUILDER-PROMPT.md pointer and the ledger.js fix
  came in as one board change. LEDGER.md is generated, so it is not hand-edited: P1 re-runs it.

## How a status pass reads GitHub (light)
- Do not fetch the whole branch for a status pass. The first full fetch of `claude/v2-all` took about 8 minutes (03:49-03:57 UTC,
  a 2.6 GB pack) before any test ran; the check itself is fast (`mistakes.js g4-math`: about 2 s).
- Read the delta only: `gh api repos/tashbar-baltimore/tashbar-app/compare/<last inspected>...claude/v2-all --jq '.files[].filename'`,
  then the files you need with `gh api "repos/tashbar-baltimore/tashbar-app/contents/<path>?ref=<sha>" -H "Accept: application/vnd.github.raw"`.
  Write the new head here as "Last inspected".
- Fetch only when you must run lesson code (mistakes.js loads the lesson files).

## The board
- **One board: `docs/v2-all/STATUS.md`.** Its top block states the 7 fields a line needs, how to resume on waking, the two-hour rule,
  POOL pickup, and "a green check is evidence, not clearance".
- `program/LANES.md` stays for history; new claims go on STATUS.md. Its still-moving seat (GAME6, taken over 04:40) keeps its claim;
  it is already on STATUS.md (section B, B2).
- J2 and G-WATER lines were out of date and are corrected from their own handoffs (J2's pictures arrived; the River Run has 5 chapters).
- Entry pointer for every builder: first bullet of `docs/v2-all/BUILDER-PROMPT.md`.

## Owner handoffs
- **P1 (LEDGER):** a direct message to session_01Ub8m75t8ANpLXAFDoYCn24 failed ("not found", 2026-12-21 04:22). Not retried. The
  POOL line is the handoff; the ledger.js fix is already in this change, so LEDGER only re-runs it.
- P2-P7: written in their POOL lines with owner, test and next action. No messages were sent for them.

## Independent QA (at edbcc8c8c): Pass / Needs fixes / Can't verify
Tool: `node docs/v2-all/program/mistakes.js -v <folder>` (loads each lesson's real screens; every maker drawn 120 times). Counts are for
every math lesson it loads; none of this says the whole core passed.

| # | Finding | Verdict | Where | Minimum fix | Owner | Recheck |
|---|---|---|---|---|---|---|
| Q1 | The ledger showed excused failures as "meets": 536 of 764 shown, 124 true; math lessons failing S1: K 2, G2 21/27, G3 14/29, G4 25/28, G5 14/14, G6 14/17, G7 12/13, G8 9/17; G1 0 | Needs fixes (fixed in ledger.js) | LEDGER.md totals | re-run ledger.js | LEDGER | P1 |
| Q2 | The check can be passed by position (M3e, 120 of 120) | Needs fixes | g3-math col3, frac3a, pv10k; g4-math add5, mul5a, mul5b | fix in each maker's decoys | L-23, L-45 | P3 |
| Q3 | M7c, M7, W1, 3 stale baseline entries | Needs fixes | g4-math dec5, div5b, pv5b, pv5a, pv5c; g6-math prop7; g4 cmp5, fact12, fact5 | one pass per seat | L-45, L-68 | P4 |
| Q4 | Grade 1 math: 26 of 26 pass the MISTAKES test | Pass (checker only) | g1-math | none | L-K1 | its fresh review |
| Q5 | 2- and 4-week return: only Snowline, kept on the device (`games/snowline/game.js` 211); no math game | Needs fixes | F5 | keep it in server progress data so it follows a student across shared Chromebooks | F-LOOP | a skill marked 14 days ago returns in a warm-up on a different device |
| Q6 | Staff lines say "boys" ("The boys in it can open only your lessons", `v2/app/index.html` 527; "to some boys", 572) | Needs fixes (small) | Royal Road home | "students" | Royal Road owner | grep shows no "boy" about the user |
| Q7 | Played at both sizes: 0 of 764 in the ledger | Can't verify | LEDGER play test running | none | LEDGER | play.json filled |

Since edbcc8c8c the baseline shrank 445 → 407 (none added: g2-math add1-add3, sub1; g2-words; g4-words), so P1's count rises by itself.
Not verified: real Chromebooks, student pilots, voices, any screen not opened.

## Art: order → delivered → in the library → placed
- **J2-PV (g2-math pv1-pv4):** sent 2026-12-20 03:30, arrived 04:00, all 4 in `art/pics/` with catalog rows, **placed nowhere** → P2 (L-23).
- **Delivered to the Inbox (Dot verified in Sent and the Inbox) but not in `art/` at afb4d5878:** L23-SUKKAH 0 of 3, L23-FACTS -2
  revision (the wide scene) 0 of 1, L23-UNITS 0 of 6, MOTO1 0 of 11, WS4-1 7 of 14 still missing → P7 with every file name.
  Stage: delivered, not in the library, not placed. No re-order; Drive sharing untouched.

## The River prototype is a separate lane
The plain-shape "steer by strokes" proof (`v2/app/lab/steer/`, measures and screens in its own note on `claude/sharp-pasteur-fsa9zw`)
is not part of this board change. POOL P5 points G-WATER to it.

## Next (exact)
1. Each Dot check: delta read from afb4d5878 (above), then each P line's test; mark PASS with the commit or leave it open.
2. P1 and P7 are the ready ones: any builder may take P7 intake for a file whose owner has not brought it in within 2 hours.
