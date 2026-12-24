# 2.0 Chromebook release candidate (private; COORD, 2026-12-24)

Meir 00:14 ET (MONDAY.md a6448bb91): build the whole core into the real 2.0 app now; fixes update it in place. **Private branch, no pull request, no deploy.** Production stays as it is (site main 9e440a783, server af15fc1ec, 51 approved).

## What is in it
- Branch `claude/v2-core-candidate` = main + Give Work + honest finish + Cedar Peak (`claude/v2-finish-give-cedar` 1430fb8d1) + the board's v2/ and art/ at `a0f81ba7e` (all 776 built and connected lessons, every current game).
- Rebuild in place: `LEDGER_JSON=rows.json node docs/v2-all/program/ledger.js` on the board commit, then here `node tools/v2-candidate.js --src <board commit> --rows rows.json && node tools/v2-ladder.js`. The sync only adds and updates (main's own files stay: Kriyah and Royal art, screenshots, main's documents). A file this branch changed is merged against the last synced board commit, and a clash stops the build.
- First sync: one clash, merged by hand: `v2/app/index.html`. It has the board's Give Work screen (LIVE-GIVE) and this branch's lesson player (honest finish). The board's player only dropped `nomoney` and added the jar refresh, both for the money server, which is not live. `NO_MONEY = true` (main #1533) is put back after every sync.

## Who gets what (gating)
| Status | Count | Who gets it |
|---|---|---|
| approved (LESSONS.json, = production) | 51 | every 2.0 boy, as now |
| ready (ledger DONE: rules, robot at both sizes, independent look on these files) | 703 | **only** the made-up test accounts named in the server setting `V2B_TEST_BOYS` (empty = nobody) |
| gated (look still due) | 18 | nobody |

Three approved lessons (r3-2, r3-3, r3-5) have a stale look on the board; the candidate does not change their pages. 21 = 18 + 3, which reconciles with the ledger (755/776).
- Server: `src/V2Boys.js` `v2bApproved_(b)` adds `V2_CANDIDATE` only for a named test account. His day, open, finish and Give Work all check it. A real boy is never named. Give Work lists candidate lessons as "Test only: ...", and the server refuses to give one to anyone else (nothing is written).
- Page: only when the server's day says `test` does the page load `lessons/CANDIDATE.json` (235 KB). No other boy fetches it.

## Checks run (all on made-up people)
| Check | Result |
|---|---|
| tests/lib/v2scope.js (new) | 7/7 |
| v2giveserver.js (Give Work server) | 9/9 |
| v2give.js (main's, restored) | 12/12 |
| v2signup.js | 14/14 |
| v2check.js | pass |
| tools/v2-ladder.js --check | current |
| tools/e2e-candidate.js 1366 and 390 (real page + real server code): test boy vs normal boy, Give Work refusal on screen, Started, lesson answered by taps, game opens | FAILS 0 / 0 |
| tools/e2e-finish-give-real.js NOCLICK 1366 and 390: lesson, check, Cedar Peak skied with keys, end card, Saved, Done; staff Given, Started, Done | FAILS 0 / 0 |
| art check | **1 fail**: art/pics/cc-keepsakes.webp 2304 px (sheet; board has the same fail) |

The robot answers through the page; nothing is injected. These are emulation runs, not the physical Chromebook.

## Size, cache, versions, rollback
- Site: 5,458 files, 313 MB (live 2.0: 1,373 files, 85 MB). Hosting uploads only new files.
- First load is the same as live: the front page is 50 requests, 4.3 MB; one lesson is about 0.9 MB (16-17 requests).
- Cache: publish-v2 sends html/json/js with `no-cache`, so a Chromebook gets the new version on its next load. There is no service worker.
- Version: `CANDIDATE.json` holds `src` (board commit) and `built`; `built.json` is in the site.
- Rollback: site → the previous Hosting version (ad0d95ee6 content); server → revert the server commit. `V2B_TEST_BOYS` empty takes every candidate lesson away from every account without a deploy.

## Proposed batches (each needs Meir's exact approval; nothing here goes live by itself)
1. **Test-scope batch (server + site):** deploy this candidate with `V2B_TEST_BOYS` naming only the 3 test Chromebooks' made-up accounts. Production boys: unchanged (51).
2. **Production batches after the Chromebook test:** ready lessons to LESSONS.json by subject and grade in ladder order (Math K-8 192, Word study 210, Grammar 238, Reading 63), each its own approval.
3. The 18 gated lessons go in only after their look passes.

## Authentic Chromebook test plan (3 school test Chromebooks, made-up accounts only)
1. Staff signs up 3 made-up boys (Grades 1, 3, 5); COORD names only them in `V2B_TEST_BOYS`.
2. On each Chromebook (keyboard and touchpad, then touch if it has one): sign in with the code; Start; the desk shows one lesson per subject at his level.
3. Play one lesson per subject to its end: the check, the game, Done. Leave a game early once: it must not say Done. Fail a check once: Try again.
4. Teacher Give Work: give a "Test only" lesson to a test boy (it comes first on his desk) and try to give it to a non-test boy (refused). Given list: Given → Started → Done.
5. Sign out and in again, and reload the page: state is kept; no money shown; no page errors.
6. Note load time on school Wi-Fi, fan/heat, and sound for each game.

## Blockers / open
- Art: cc-keepsakes.webp too wide (Cable Car owner: repack as 3×3, 768 px).
- The Bank room for a 2.0 boy says "The school did not answer" (on live too): waits for the 2.0 money server.
- Games: Meir rejected incremental progress (GAMES-2-REBUILD 1878812f). The candidate carries the current games; the flagship rebuilds replace them in place when they pass independent play.
- 18 looks, and B's Royal patch (Royal is separate).
