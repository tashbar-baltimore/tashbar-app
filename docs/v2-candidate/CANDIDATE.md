# 2.0 Chromebook release candidate (private; COORD, 2026-12-24)

Meir 00:14 ET (MONDAY.md a6448bb91): build the whole core into the real 2.0 app now; fixes update it in place. **Private branch, no pull request, no deploy.** Production stays as it is (site main 9e440a783, server af15fc1ec, 51 approved).

## What is in it
- Branch `claude/v2-core-candidate` = main + Give Work + honest finish + Cedar Peak (`claude/v2-finish-give-cedar` 1430fb8d1) + the board's v2/ and art/ at `fdb09c945` (all 776 built and connected lessons, every current game; re-synced 07:40 UTC 12-24 from `a0f81ba7e`: the sync now merges 3-way from the last synced board commit, and `v2/app/games/cedar-peak/peak.css` keeps both sides: this branch's end-card Cup and G-SKI's CEDAR-PEAK-2 controls).
- Since the first build: the desk shows Word Study and Grammar tiles with their own pictures (DESK-PATH 69b4613a9); the Bank says "Money is not on yet. Your lessons are saved." (12-25: "and games" taken out: the candidate has no game-save server, so a game round is not kept) and the page asks the money server nothing while `NO_MONEY` is on; the Review Room question is a heading, not a card like the answers, and is read aloud after the instruction (Meir 01:07 ET, board fdb09c945).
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

## Full test kit (`node tests/run.js` + `tests/v2shard.js`): NOT PASSED yet (2026-12-25 11:53 UTC; run 9 next)
- **How it runs on GitHub:** the 169 2.0 test files run in **24 shards** on fresh machines (`tests/v2shard.js`): every file once, shards balanced by measured GitHub seconds (`tests/v2shard-times.json`), each test alone in its own browser, its name logged at start and end, a limit of 70 minutes per test (45 for a split one) with the browser killed and temp folders removed at the limit. g2-math-pv is split by lesson. `math-status.js` is a status writer, not a test: named in the log, not run. `V2SHARD=list V2N=24` prints the plan. The final `test` job fails unless every shard passes (`tests/lib/kesercheck.js` checks that line is there).
- **Run 51759794818 (fb7df0609):** kit parts 1-3 FAILED on one real rule break I brought in: ws16 said 'a bug that flies and bites' (from e5bb0891f; 'bite' may never show). Fixed in the candidate: 'a bug that flies' (decodable, 0 words not taught); Snowline's word bank remade. Also in the kit: sign-in doors and a K-1 FIRST navigation crash (timing; watched). 17 of 24 shards pass. k-numbers-games did not end in 70 min (56 in run 7): now shared out over the shards by its own KNUM_ONLY (a 5-game share 93 s here). k-abc-paths shares ran 487-620 s (split works); one door, r25 at 1366, timed out once (passes here). Owners: Valley Flight page wait, Downhill old-answer and wrong-gate checks, Snowline steering once; play-k1 (no game save/pay: open).
- **Run 51731991523 (ab90c26ec):** kit parts 1, 2, 3 PASS (the word tower page passed again); 18 of 24 shards pass. Failed: k-abc-paths did not end in 70 min (now shared out per door, FIX-KABC-PATHS-SPLIT c15808f95, reviewed by COORD; shares 132 s / 97 s here); Sky Bridges boost (FIX-SKY-BOOST ecc2b90e1, passed review; 18 ok here); Yard opening words (FIX-YARD-OPENING 85a57d4a9, passed review; 53 ok here); Snowline 1366 steering once and Downhill old-answer tap (owners; both pass here); play-k1 (no game save and no pay in this candidate, by design: open). Also taken, each passed review: G1 Math unit 2 opener 97e22e59c, MISTAKES 0a check e5bb0891f (with the spelling source it reads), LOOK-21-A words fixes 4f611a1e8; mistakes.js 2 ok, 8 words lessons 16 ok, g1-math-unit2 1 ok.
- **Run 51705303962 (4f5e3771e = board a03eb2eeb):** kit parts 1 and 2 pass; part 3 failed only on the 1.0 word tower page at 390 (nothing under src/, tests/, web/ changed since run 5, where it passed: watched in run 7); 13 of 24 shards pass. Fixed since, each reviewed and played here alone: frac3b check opened with the question just asked (FIX-FRAC3B-PHONE, 0 of 6 runs fail, before 3 of 6); K ABC: 57 games had no way in and the lesson button opened Not found (G-KABC, REV-G-KABC passed; unit1, unit2, paths 1378 s pass); Switch Yard 390 timeouts (FIX-SWITCH-YARD-TEST r3: its 50 parts are shared over the shards, one at a time); Jungle page (Skip ends the demo; passes at 4x slower CPU); Snowline steering (FIX-SNOWLINE-STEER, reviewed; 40 ok); Downhill 7x choice (G-CART 5b 7034b6362; not part 6, which did not pass its review). Passed here, test flake for owners: Valley Flight radio check (flight.js 114 reads a note that may be gone), Downhill old-answer tap. Still open with owners: Sky Bridges boost, Yard opening words. play-k1 fails here by design: the candidate has no game save.
- **Run 51682227404 (11a66644c):** kit 3 of 3 pass; 14 of 24 shards pass. **Run 51662898584 (a1db34cb7):** kit 3 of 3 pass; 10 of 24 shards pass.
- **Run 51639424307 (a167afa39):** 7 of 24 shards passed. What failed and what was done: Kodesh door missing on the desk (fixed, board 2b95afd05); server-pay read the board's own launch list (fixed, d11d822f2); jungle and flight held-key waits too short for a slow machine (fixed, 450ac3da5); focus-run read the skid too late (fixed, 2c8ee7279); Snowline bank older than its words (fixed, aa4a4620d); MISTAKES frac3e (owner fix, 2db6a9970, in this candidate from f748ab89c); "bite" in RR-FIT words (owner fix RR-BITE, 6f3b705b4); yard and k-numbers needed more than 40 minutes on GitHub (limit 70). Passed when run alone, failed only on the shared GitHub machine: river-monkey, game-kit, sendback. Still with their owners: K ABC units (Enterprise), WS1 spelling-rules (owner), switch-yard (FIX-SWITCH-YARD-TEST: over 50 minutes, and no WHY card after a phone miss), play-k1 (FIX-PLAY-K1: old page), focus-run random deal bound (FIX-RUN-DEAL), Rally (65140d0a1 waits for its fresh review).
- **Run 51614575862 (c9494ef22): kit parts 1, 2, 3 PASS** (art 0). Run 51639424307's kit parts failed on "bite" (fixed) and part 2's sign-in doors (timing; watched in run 4).
- Earlier runs 51564429903, 51570004467, 51574669431, 51584487696 died of a full disk; 51606488421 (0aaa8dee7) was the first sharded run.
- Candidate e2e on the run 7 build (built against the local stand-in server): 1366 and 390 FAILS 0.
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

## Dec 25 18:34 UTC (COORD): runs 10-12, receipt, money switch, Grade 5-7 slice
- Run 10 `51800387841` (b0c637975, queue 1-6): all 3 kits PASS, 18/24 shards. Run 11 `51821331426` (8fd4c389f): kits failed only on the slice gap t0047 (expected; fixed by the status re-read); replaced by run 12 `51829771316` on `84070ca51`.
- `87442d312`: signed-in receipt and saved progress (board V2Money exact + API calls, board v2bPassedPage_, desk without nomoney=1, a test boy's candidate lessons accepted). REV-COORD-RECEIPT PASSED (0 MUST) on 8fd4c389f.
- `8fd4c389f`: server setting `V2B_TEST_GRADES` (the slice switch). REV-SLICE-57 PASSED (0 MUST).
- `7ee2b8eae`: FIX-TIMES-ROUTE 92e6d07d6 alone (REV PASSED): times1-4 open The Downhill Run.
- `c893c2021`: lesson status re-read from the board ledger at d7d45dfc1 (9 opened on the same files, 9 closed: back to VERIFY; frac3e look-fix version has no look).
- `84070ca51`: server setting `V2B_TEST_MONEY`: default no money (received and saved, no jar); `on` = test-only money. Receipt review SHOULD-1 and SHOULD-3.
- Local at 84070ca51: v2money 18/0, v2signup 14/0, v2giveserver 9/0, slice money off 0 FAIL and on 0 FAIL (33 boys each: 33 receipts, 33 moved up, 33 next lesson after a new sign-in), play-k1 on 32/0 and PK1MONEY=off 0 fail.
- Open: K Numbers/K Shapes game receipt (board fix 9f4301cd3 + dc5440010 waits for REV-FIX-K-GAME-PAY); K ABC has no server path (FIX-KABC-RECEIPT); slice look gaps (LOOK-SLICE57) and div6b#2 (FIX-SLICE-GAPS). Scope: docs/v2-all/SLICE-G5-7.md on the board.
