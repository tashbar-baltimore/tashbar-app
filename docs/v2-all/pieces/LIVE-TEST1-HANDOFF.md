# LIVE-TEST1 / RELEASE-TRAIN handoff (COORD, 2026-12-23 17:40 UTC)

| Piece | Where | State | Next step |
|---|---|---|---|
| Batch 1 website (pv1-pv4, The Cedar Peak Cup) | #1538 | LIVE: main d0ec0e750, publish-v2 run 51375274991 | none |
| Batch 1 server (approved list, game name) | #1539, head 4fb3c0f1d | test kit part 2 failed on the 1.0 sign-in doorway check (`tests/lib/signin.js:41`; not touched by this diff; passed on #1538 and #1540); one re-run started | if it fails again: show it fails on main too, or fix it in its own pull request |
| Honest finish (check / game / complete kept apart; Done only after a played game and a saved finish; failed save: Try again) | `claude/v2-finish-honest` ae7d91677 (from main, 5 files, no pull request) | preview tests pass at 1366 and 390: failed check, game left early then played, failed save then retry, the day's game piece left early | open its 2.0 pull request for a look link; the passed check is kept on this device only (a check passed on one Chromebook is not known on another until the server keeps it) |
| Give Work for 2.0 | `claude/v2-give-server` 4995f45f6 (from main, no pull request) | tests/lib/v2give.js 8 ok, 1 fail: 'Started' needs V2_PayState (src/V2Money.js, not on main) | add a narrow 'opened' record or bring the pass record; then the staff Give Work screen's 2.0 part (v2/app/index.html on claude/v2-all, lines ~579-684) in a 2.0 pull request |
| Desk | #1540, head c07783d19 | green before this push; desk opens at once: Start to usable desk 0.18 s (1366) / 0.10 s (390), door 0.19 / 0.06 s, tile to lesson 0.1 s (headless) | its look link, the HoS's yes; time it on a real Chromebook |
| Batch 2 website (47 lessons, ladder order, Grades 2-4) | #1541, head e8f9dc055 | tests running | look link, one batch-level yes from the HoS; then its server half: main's ladders unchanged, V2_APPROVED = 51 (file ready: built from tools/v2-ladder.js output, approved list only) |

Two acceptance checks on the Chromebooks are different and are tested apart: (A) level: staff sets his Math level and his day shows the next approved lesson at that level (live after #1539); (B) Give Work: staff gives an exact lesson and it shows first on his day (needs the Give Work row above).

## Update 17:50 UTC
| Piece | Where | State | Next step |
|---|---|---|---|
| PV1 QA fixes (a stone is 1; Together follows him and lets him fix; no lit bin in the check; no money in games) | #1542, head 589104847; same in claude/v2-all e5bf15d88 | robot pv1-pv4 FAILS 0; seen at 1366 | look link, HoS yes (with batch 2) |
| Give Work staff screen + server | `claude/v2-give-server` 4995f45f6 | open for any free seat (two-hour rule): the 'Started' state needs an opened record; the staff Give Work screen's 2.0 part (v2/app/index.html on claude/v2-all ~579-684) goes in a 2.0 pull request from main | |
| Cedar Peak signs and steering help; race6 passive credit and controls | rows G-SKI, G-HOVER-FLIGHT | routed to their seats | |

## Update 18:10 UTC (QA PV2 + PV3)
- #1542 now also: PV3 compare needs the deciding bin before a sign (Enter cannot skip it); in the check a wrong bin is a wrong answer with no hint; `v2/tests/pv-live-qa.js` holds all 9 findings (all 9 fail on main, pass here); robot pv1-pv4 FAILS 0. Same in claude/v2-all. An independent reviewer is checking it.
- Art planning (Meir): no new image generation until a legitimate source is available; the art desk lists, per batch-2 game (Builders' Yard, Snowline, Switch Yard, Word Tower, Sky Bridges) and per Cedar Peak, what pictures exist in art/CATALOG.md, what is missing, and which existing ChatGPT visuals could fill it (to be checked against the picture rules first), in docs/art-orders/QUEUE.md.

## Update 18:50 UTC
- #1539 merged (ad0d95ee6), server deployed (firebase-deploy 51405124624 success): main's V2_APPROVED = g2-math pv1-pv4, Cedar Peak named. Test A (level pick) can run on the test Chromebooks; Test B (Give Work) waits on V2Give.
- #1541 batch 2: part 3 found the word "bite" in 8 files a boy sees (school rule, tests/lib/v2check.js); fixed with meaning-keeping swaps in 1d86c8695 (same in claude/v2-all). Batch 2 has no "bite" left.
- **BEFORE THE NEXT BATCH (sweep):** claude/v2-all still has "bite" where a boy sees it in 16 files: reading/t0034, t0027, t0010, t0032, t0052, r4-7; g2-words/ws16, ws15; grammar/g3-63, g3-16, g3-48, g2-30; g6-words/ws9, ws15; g7-words/ws10; games/quiz-show/boards/lesson-bank.js. Swap each for a word that keeps the item's skill and answer (see 1d86c8695 for examples). The v2-all ledger's DONE does not include this gate, so a lesson in these files is not release-ready until it is fixed.
- #1540 desk: two 1.0 checks failed (K-1 FIRST crash, bonus offer), neither touched by the PR; one re-run started; one comment on the PR.

## Update 21:40 UTC: train 2 released to the controlled test (Meir "Approve all three for testing", 4:09 PM ET)
- Approval posted on each exact head (comments 8009016276, 8009026913, 8009037423). v2-gate merged: #1542 f49e28494 -> **dd7f068f3**, #1541 5a50026e5 -> **448715bf2**, #1540 b4e1ea712 -> **9e440a783**. publish-v2: all three success; deploy log "2.0 LIVE: 1374 files on https://tashbar-learning-v2.web.app" from 9e440a783.
- Server half: **#1543** (`claude/v2-batch2-server` 8d314af3a): V2_APPROVED = 51 (4 PV + 47 batch 2), ladders untouched, v2signup 14/0. Auto-publishes when its tests pass. Until then the server approves only the 4 PV lessons: batch 2 lessons show on the site but a test student cannot finish/move up on them (the server refuses a lesson not on its list).
- Rollback: site -> main ad0d95ee6 (front d0ec0e750 content); server -> revert #1543.
- Not yet verified live by COORD (this session cannot open *.web.app): the synthetic sign-in -> assign (level) -> lesson -> game -> finish -> reopen -> staff log on a test Chromebook. Give Work (B) is not in this release.

## Update 21:45 UTC (private branches, not in the release)
- `claude/v2-finish-honest` **c88c736e9** (main merged): new fix: the desk tile showed "✓ Done" when he passed the check and left before the game; now Done only after lesson + game + confirmed save. fin4 at 1366 and 390: fail -> Try again; pass then leave -> Start; game saved -> next lesson; save fails, retry -> next lesson. pv-live-qa 11/0 on the merged branch. Open problem: fin4's 'gamepiece-exit' case can no longer find the Cedar tile after batch 2 (test needs its selector updated). PR after #1543 is live.
- `claude/v2-give-server` **fb14237b5** (main merged): v2give 9/0, v2signup 14/0. Next: the staff Give Work 2.0 screen, then one PR with finish-honest.
- ARENA-RACE: Yosef owns it (399d002c2); COORD's claim withdrawn.

## Update 22:11 UTC
- **#1543** (server, 51 approved): test parts 2 and 3 green; part 1 failed only on "k-kriyah u9g3 (chromebook): the screen looks blank (5 colours)", a 1.0 Kriyah screenshot this diff (only V2_APPROVED in src/V2Ladder.js) does not touch; the same lesson passed its other checks in that run. One re-run of part 1 started (run 51439590112). If it fails again on the same check: reproduce on main and fix in its own PR. Not live until green.
- `claude/v2-give-server` **ecf10b55e**: the staff part is built: Give Work > "2.0 lessons" (pick 2.0 test boys, approved lessons, due day; Give; list Given/Opened/Done; Take back), calling v2bGiveSetup/v2bGive/v2bGiven/v2bUngive. Preview teacher (7777) at 1366 and 390: give, give again (already given), take back; no page errors. Separate approval candidate with `claude/v2-finish-honest` c88c736e9; not in this release.
- Kriyah candidate 2 **f1b845988** (B e4f1e6665 + itemSkills line): all flows ok.

## Update 23:25 UTC: server half live
- **#1543 merged as af15fc1ec** (part 1 re-run green; all parts green); **firebase-deploy run 51460770906 success**. main's V2_APPROVED = 51. Site (9e440a783 content) and server now both carry the 51 lessons. Rollback: revert af15fc1ec (server back to the 4 PV lessons).
- Scope unchanged: three test Chromebooks, made-up test students only.
- Still owed (needs a person on a test Chromebook; this session cannot open *.web.app): sign-in -> level -> lesson + game -> finish ("✓ Saved") -> reopen (next lesson) -> staff log, once with a PV lesson and once with a batch 2 lesson.
- Not in the release: `claude/v2-finish-honest` c88c736e9 and `claude/v2-give-server` ecf10b55e (separate approval). The Give Work branch changes src/ (server), which would publish by itself on green tests, so it is NOT opened as a pull request until Meir approves it.

## Update 00:55 UTC (Dec 24): finish + Give Work, one private candidate
- `claude/v2-finish-give` **3cf949c71** = Give Work (ecf10b55e) + honest finish (c88c736e9) + main af15fc1ec + one fix found by the end-to-end run (the staff Given list did not refresh). NOT a pull request: it changes src/ (server), which would publish by itself on green tests; it waits for Meir's separate approval.
- Evidence: `tools/e2e-finish-give.js` (real 2.0 page + real server code on a stand-in Firestore; made-up teacher and boy) at 1366 and 390, FAILS 0: give -> his desk shows it first -> opens (staff: Opened) -> check passed, left before the game -> "Play the game to finish" -> game with nomoney -> "✓ Saved" -> reopen: not waiting -> staff "✓ Done"; server row done; no money call; no page errors. Shortcut: the lesson and game steps send their own finish messages (not played through). Also v2give 9/0, v2signup 14/0, fin4 4 cases at both sizes, preview teacher give/give-again/take-back.

## Update 01:55 UTC (Dec 24): finish + Give Work, REAL play end-to-end
- `claude/v2-finish-give` **(see branch tip)**: `tools/e2e-finish-give-real.js` replaces the shortcut (removed). At 1366 and 390, FAILS 0, made-up teacher and boy, real 2.0 page + real server code on a stand-in Firestore, no deploy, no pull request:
  give on the screen -> first on his desk -> opens (staff Opened) -> he answers the whole lesson and check with taps, 6 of 6 -> the game opens over the lesson by itself (staff Opened, not Done) -> 20 gates skied with number keys + Space at normal speed (293 s at 1366, 119 s at 390) -> end card "Back to the lesson" -> "✓ Saved" -> sign in again: not waiting -> staff "✓ Done"; server row done. Refused: boy gives, unapproved lesson, no due day, boy reads the staff list, no sign-in. No money call, no page errors.
- How it answers (honest): the 2.0 robot's answer loop (right answer read from the stage, real taps); the game's right gate looked up in its bank on the test side. 390 used keys, not touch.
- Found: the game frame has no keyboard focus when it opens (G-SKI row). Waits for Meir's separate approval; changes src/, so no pull request before that.

## Update 04:31 UTC (Dec 24): Finish + Give with the Cedar Peak fixes, a separate private candidate

- **Branch `claude/v2-finish-give-cedar`, version 1430fb8d1** = Finish + Give 31e16af15 + faaa62941 (the game frame gets the keyboard when it opens over the lesson, half.js; Cedar Peak's end card has its own Cup, no slide-in from off the card) + 1430fb8d1 (the Cup row is the card's full width, so the Cup is centred). Private: no pull request, nothing published. 31e16af15 stays as it was.
- **Real play, keys only, no click into the game** (`NOCLICK=1 tools/e2e-finish-give-real.js`, made-up teacher and boy, local test server): the teacher gives Zeidy's Slips; the boy opens it, answers the lesson and the check by tapping (6 of 6); the game opens over the lesson **with keyboard focus**; 20 gates by number key + Space at normal speed (1366: 320 s; 390: 121 s); the end card shows the whole Cup in the middle (Cup centre = card centre: 683 at 1366, 195 at 390); Back to the lesson, then ✓ Saved; sign in again: not waiting; staff list ✓ Done; server row done. Refused: boy gives work, unapproved lesson, no due day, boy reads the staff list, no sign-in. No money call, no page errors. **FAILS 0 at 1366 and at 390.**
- Honest limits: answers come from the robot loop and the game's bank on the test side; 390 used keys, not touch; Chromium emulation, not a real Chromebook.
