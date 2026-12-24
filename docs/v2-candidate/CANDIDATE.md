# 2.0 Chromebook release candidate (private; COORD, 2026-12-24)

Meir 00:14 ET (MONDAY.md a6448bb91): build the whole core into the real 2.0 app now; fixes update it in place. **Private branch, no pull request, no deploy.** Production stays as it is (site main 9e440a783, server af15fc1ec, 51 approved).

## What is in it
- Branch `claude/v2-core-candidate` = main + Give Work + honest finish + Cedar Peak (`claude/v2-finish-give-cedar` 1430fb8d1) + the board's v2/ and art/ at `fdb09c945` (all 776 built and connected lessons, every current game; re-synced 07:40 UTC 12-24 from `a0f81ba7e`: the sync now merges 3-way from the last synced board commit, and `v2/app/games/cedar-peak/peak.css` keeps both sides: this branch's end-card Cup and G-SKI's CEDAR-PEAK-2 controls).
- Since the first build: the desk shows Word Study and Grammar tiles with their own pictures (DESK-PATH 69b4613a9); the Bank says "Money is not on yet. Your lessons and games are saved." and the page asks the money server nothing while `NO_MONEY` is on; the Review Room question is a heading, not a card like the answers, and is read aloud after the instruction (Meir 01:07 ET, board fdb09c945).
- Rebuild in place: `LEDGER_JSON=rows.json node docs/v2-all/program/ledger.js` on the board commit, then here `node tools/v2-candidate.js --src <board commit> --rows rows.json && node tools/v2-ladder.js`. The sync only adds and updates (main's own files stay: Kriyah and Royal art, screenshots, main's documents). A file this branch changed is merged against the last synced board commit, and a clash stops the build.
- First sync: one clash, merged by hand: `v2/app/index.html`. It has the board's Give Work screen (LIVE-GIVE) and this branch's lesson player (honest finish). The board's player only dropped `nomoney` and added the jar refresh, both for the money server, which is not live. `NO_MONEY = true` (main #1533) is put back after every sync.

## Who gets what (gating)
| Status | Count | Who gets it |
|---|---|---|
| approved (LESSONS.json, = production) | 51 | every 2.0 boy, as now |
| ready (ledger DONE: rules, robot at both sizes, independent look on these files) | 703 | **only** the made-up test accounts named in the server setting `V2B_TEST_BOYS` (empty = nobody) |
| gated (look still due) | 18 | nobody |

**Reconciliation (all 776 rungs, `docs/v2-candidate/ROWS.md`, written by the sync):** 772 lessons = 51 + 703 + 18. Four lessons sit on two rungs each (g2-math-pv3 approved; g5-math-div6b, g1-words-ws9, reading-t0044 ready), so by rung: 52 + 706 + 18 = 776. Ledger: 755 DONE + 21 not DONE; the 21 = the 18 gated + 3 approved lessons whose look is stale on the board (r3-2, r3-3, r3-5; the candidate does not change their pages). ROWS.md lists all 21 with what each is missing.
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
| tools/e2e-candidate.js 1366 and 390 (07:40 UTC on fdb09c945; it now types the code only when the sign-in screen is up after a reload) (real page + real server code): test boy vs normal boy, Give Work refusal on screen, Started, lesson answered by taps, game opens | FAILS 0 / 0 |
| tools/e2e-finish-give-real.js NOCLICK 1366 and 390: lesson, check, Cedar Peak (with the CEDAR-PEAK-2 controls) skied with keys, end card, Saved, Done; staff Given, Started, Done | FAILS 0 / 0 (28 ok each) |
| The 51 Review Room lessons after the question change: robot 1366 and 390; rules audit (board fdb09c945) | 102 plays FAILS 0; 772/772 meet |
| art check | **1 fail**: art/pics/cc-keepsakes.webp 2304 px (sheet; board has the same fail) |

The robot answers through the page; nothing is injected. These are emulation runs, not the physical Chromebook.

## Full test kit (`node tests/run.js` + `tests/v2shard.js`): NOT PASSED yet (2026-12-24 16:59 UTC, run 51614575862 on c9494ef22)
- **Now on GitHub:** the 169 2.0 test files run in 12 shards on fresh machines (`tests/v2shard.js`: every file once, each test alone in its own browser, name logged at start and end, 25-min limit (45 for a split test), temp folders removed); g2-math-pv's 772 lessons are shared out by lesson (64-65 per shard, 772/772). The 3 kit parts skip the 2.0 tests (`V2SHARD=skip`); the final `test` check needs every shard on the full lane (kesercheck proves it). Disk: 88-92 GB free all through; logs kept.
- **Run 51614575862 (c9494ef22): kit parts 1, 2, 3 PASS** (art 0). Shards so far: 11 and 2 FAIL only on board lessons that fail the board's own gates (claimed by session_01JPKZXDSYPw7HZBdZUg2t7c, routed MONDAY 15:27 UTC): `mistakes.js` (k-read r2-r31 M3d, the sort questions carry no answer; g3-math/frac3e S1 7 of 12 acts) and `spelling-rules.js` (g3-words/ws1 'ff' said as always). Every other test in them passes, including g2-math-pv's slices (128 and 130 ok). Other shards still running. Not weakened, nothing added to a baseline; when those fixes land on the board, the candidate is re-synced and the run repeated.
- Fixed for this: day.js (the 12-20 missed-check rule, bounded waits; board c1f46edd2), half.js (Supply Run rows; c6c5d3c44), 5 Look-A 3D models the 09:51 sync wrote but never committed (c9494ef22). Still routed: g1-math-unit2 phone pull (G1 Math owner); K ABC tests (Enterprise, FIX-KABC-TESTS).
- Earlier runs 51564429903, 51570004467, 51574669431, 51584487696 (each part ran all 169 tests one after another) died of a full disk; 51606488421 (0aaa8dee7) was the first sharded run.
- Candidate e2e on c9494ef22 (made-up people, real server code on a stand-in database): scope at 1366 and 390 19 ok, FAILS 0; real Finish + Give play (no clicks injected) at 1366 and 390 28 ok, FAILS 0.
- Until the full kit and every shard pass on GitHub, this candidate is not ready for Meir.

## Size, cache, versions, rollback
- Site: 5,516 files (fdb09c945), about 315 MB (live 2.0: 1,373 files, 85 MB). Hosting uploads only new files.
- First load is the same as live: the front page is 50 requests, 4.3 MB; one lesson is about 0.9 MB (16-17 requests).
- Cache: on main, publish-v2 sets `no-cache` only for html, json and js; css, pictures and sounds get Hosting's default caching (no rule of ours). The candidate adds css to the `no-cache` rule (`.github/scripts/publish-v2.py` line 35), because shared css changed with the pages (stage/pv.css, peak.css); otherwise a Chromebook could pair a new page with old css after a deploy. Pictures and sounds never change in place (a new picture is a new file name, art rule c), so their default caching is safe. There is no service worker.
- Version: `CANDIDATE.json` holds `src` (board commit) and `built`; `built.json` is in the site.
- Rollback: site → the previous Hosting version (ad0d95ee6 content); server → revert the server commit. `V2B_TEST_BOYS` empty takes every candidate lesson away from every account without a deploy.

## Proposed batches (each needs Meir's exact approval; nothing here goes live by itself)
**The proposed first test batch, with what changes for whom and the options A / B / C / C-preview: `docs/v2-candidate/TEST-BATCH.md`.**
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
- The Bank room: fixed in the candidate (a plain "Money is not on yet." line, no money shown, no call to the money server). Live still says "The school did not answer"; it changes only with option C in TEST-BATCH.md.
- Games: Meir rejected incremental progress (GAMES-2-REBUILD 1878812f). The candidate carries the current games; the flagship rebuilds replace them in place when they pass independent play.
- 18 looks, and B's Royal patch (Royal is separate).
