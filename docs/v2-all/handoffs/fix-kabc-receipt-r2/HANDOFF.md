# FIX-KABC-RECEIPT r2 (assigned by COORD to 3CC; answers REV-FIX-KABC-RECEIPT MUST-1 and MUST-2)

Done by 3CC session_01F5TiTzfjSzVZdqsPzEGgCU. Exact fix: `3cc3defb73fe562bba39ef44f83a109132f0faf2` (lock `claude/claim-fix-kabc-receipt-r2`), two commits on top of 03's `814aaed6f`, which stays as it is (the round opens at Play). 03 keeps K ABC and works on K1 UX; this touches only the receipt lines.

## Patches
- `KABC-RECEIPT-R2.patch`: `814aaed6f` → fix (board version; 4 files: k-abc/game.js, units/u1.js, units/u3.js, v2/tests/server-pay.js).
- `KABC-RECEIPT-R2-candidate.patch`: the release candidate `5219fab3d` + 03's `KABC-RECEIPT-candidate.patch` + this fix, as one patch (5 files, adds src/V2Money.js 'k-abc').

## What changed
- MUST-1: `G.srvRound(ok)` in game.js; the two places that count a round themselves send it: the Picture Train car (u1.js) and a drum round missed twice or a drum tap on a not-d picture (u3.js).
- MUST-2: a drum round where the right move is to wait sets `G.noSrv`; `G.right` sends nothing for it (waiting is no move, so no pay and no right answer for no touch). The flag is cleared at each new round and on use, and after the drum loop, so the reading step after the drum ("dad") is always sent. (My first patch leaked the flag into that step when the last drum picture was a not-d one: found by the new test, 2 of 3 runs one answer short; fixed in the second commit; 3 of 3 runs then pass.)
- The end score is the right answers sent (`srvOk`), not the game's first tries: the server keeps a best only up to the answers it saw (V2Money.js `score <= seenN`), so a perfect drum game's best would otherwise be refused.

## Proof
- server-pay.js new 5f (stand-in server playing the time rule): train 1366 with one slip, 8 rounds -> 8 answers, 7 right, end 7; drum 390 by touch with a d picture let go by twice and a drum tap on a not-d picture: 7 rounds, 2 let go by -> 5 answers, 3 right, end 3; boy who never touches (390): 0 right, one not-ok per d picture. Whole file FAILS 0 OKS 9, three runs in a row.
- Mutations, each fails by name: sends removed (u1/u3) -> train 2 answers, drum 2, idle 0; wait flag ignored -> idle "2 right of 4"; end score back to first tries -> "end score is the right answers sent (3), got [5]".
- REAL server code (`realkabc.cjs`: server/runtime.js through FsServer on fakefs, a made-up K boy signed up by a made-up teacher, the candidate tree with both patches), all runs in `real-server-runs.txt`:
  - money OFF (default, no V2B_TEST_MONEY): train 1366, drum 390 and 1366, idle 390: start returns nopay, every save ok, 0 cents, balance 0, no jar, page marked st-nomoney.
  - money ON: train 1366 and 390: 8 answers, 7 right, balance 14 cents; drum 390 and 1366 (both misses on purpose): 5 answers, 3 right, end 3, balance 6; idle 390 and 1366: 3 answers, 0 right, balance 0.
  - no 'time' refusals; no page errors.
- Candidate with both patches: server-pay.js FAILS 0 OKS 9; tests/lib/v2money.js FAILS 0 OKS 18. Branch: K ABC doors `k-read/r25#1,k-read/r16#3` FAILS 0.
- Not done: no real child, no real server, no deploy. Sign in / out / in again was checked on 3befdc018 (unchanged code path).

Seat REV-FIX-KABC-RECEIPT-2 free: a fresh session, not 3CC (I wrote this), not 03.
