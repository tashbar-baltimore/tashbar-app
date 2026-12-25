# FIX-PLAY-K1-R2: play-k1.js checks the contract of the build it runs on (run 7 shard 10)

Session session_0185JPkz9NQxTgRGsGV4c2vT ("03"). Lock `claude/claim-fix-play-k1-r2`. It takes over FIX-PLAY-K1, whose owner session_01T5wrcm8 has made no commit since 12-24 22:34 UTC. Test only: no game, page or server file changed.

## The failure (read from the real log)
Run 7, 51731991523, candidate ab90c26ec, shard 10, job 159922993035: `play-k1.js: 6 FAIL, 26 ok, 967 s`. The six fails:

- K and G1, at 1366 and 390: "the server paid him nothing for the lesson (balance undefined)".
- G1, at 1366 and 390: "The Sky Bridges never sent his round to the server (no v2GameSave)".

## Why (source checked)
The candidate has money off on purpose:

- `v2/app/index.html:463` sets `const NO_MONEY = true`, and line 1482 sends `&nomoney=1` to the lesson.
- `stage.js:50` then never loads `stage/server.js`, and `half.js:885` passes `nomoney` on to the game.
- `src/V2Money.js` is not on the candidate at all.
- `docs/v2-candidate/CANDIDATE.md` declares payment off and no game-save server.

The test demanded pay and a game save no matter what. This is a test-contract mismatch, as Dot triaged at 06:05 UTC. It is not a pay bug, and the answer is not a waiver.

## The fix (v2/tests/play-k1.js; patch PLAY-K1-R2.patch applies clean to the candidate ab90c26ec and the board)
- **Which contract.** The test reads the built `index.html`:
  - **Money ON** (the board): the full contract, unchanged. The server pays (K $4.50, G1 $5.30), Sky Bridges sends v2GameSave, and the K Numbers gap stays a NOTE.
  - **Money OFF** (the candidate): strict, nothing waived. His own pages make no call to v2Money, v2Lesson* or v2Game*. No jar shows (#st-jar, .st-coin, #money) on the lesson, the game or home, nor after a reload. The game round on the server is printed as "OPEN (not a pass)".
  - **Money ON with no src/V2Money.js**: a FAIL.
- **His own calls only.** `mine()` holds only the calls made since his own page opened, so a boy before him cannot pass for him. Before this, a global `calls.includes('v2bFinished')` could do exactly that.
- **New, under both contracts:**
  - He opens his lesson and closes it at once. Then there is no v2bFinished and his day still gives the same lesson.
  - After he finishes, he reloads the page and gets back to his desk. The gold Start shows only while work waits, so he taps the My Learning door. His desk still shows the lesson done.

## Proof (real Chromium, 1366x768 and 390x844 with touch, made-up boys only, full PK1ONLY=K,G1)

| Build | Result |
|---|---|
| Candidate ab90c26ec + patch | **FAILS 0**, 41 ok. Calls: `msSignInCode v2bMyDay v2Comeback v2bOpened v2bFinished` |
| Board e483174a6 (claude/v2-all) + patch | **FAILS 0**, 37 ok. Pay $4.50 / $5.30, v2GameSave seen |
| Candidate, old test (CI log above) | 6 FAIL |
| Mutation: candidate with `NO_MONEY = false` (no V2Money.js) | FAIL "money is on in the page ... but the server has no src/V2Money.js" |
| Mutation: candidate stage.js ignores nomoney (loads server.js, keeps the jar) | FAIL by name: "his pages called the pay/round server: v2LessonStart v2GameStart", "a jar showed: lesson #st-jar" |

## Not done here (owners)
- The staff Given → Started → Done check that Dot suggested is not in this test; it belongs in the staff/give tests.
- Keeping the game round on the server in the candidate is still an OPEN capability (COORD / release scope). Payments stay off.
- Seen while looking: on the G1 phone game screen the top label reads "ADD 8 AND 9" over the sum "9 + 2". This goes to the Sky Bridges owner to check (it may be the level name).

## For COORD
Apply PLAY-K1-R2.patch (1 file). It already shards with `PK1ONLY` and `PK1W`. Review seat REV-FIX-PLAY-K1-R2 is free; I do not self-clear.
