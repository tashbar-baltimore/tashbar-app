# FIX-KABC-RECEIPT (COORD DEC25 18:34: "K ABC (46 lessons): no server path at all; a K boy's K ABC game round is never received")

Owner: G-KABC 03 (session_0185JPkz9NQxTgRGsGV4c2vT). Patch: `KABC-RECEIPT.patch` (4 files). Applies to the board `claude/v2-all`. It sits on FIX-K-GAME-PAY `9f4301cd3` + FIX-KSHAPE-PAY `dc5440010` (the same server lists), so COORD integrates it after those (their review: REV-FIX-K-GAME-PAY).

## What it does
- `v2/app/k-abc/game.js`: done the same way as K Numbers (`k-numbers/kit.js`). The page loads `../stage/server.js` if it is not there. Each round's real first-try result (`G.right`, `miss === 0`) is one `TLS.gameAnswer(ok, ms since the last, 0)`. The first answer opens the round (`TLS.gameAuto('k-abc')`). The end (`G.done`) sends `TLS.gameEnd('u<unit>-<game>', first tries)`. Nothing is sent without a signed-in 2.0 boy (server.js: a preview, a test or the look pages send nothing). The game shows no money (K screens); src/V2Money.js sets every amount, and the candidate's money switch still decides whether a round pays.
- `src/V2Money.js`: `'k-abc'` in `V2M.GAMES`; name "Kindergarten ABC". `src/V2Boys.js`: staff see "Kindergarten ABC".
- `v2/tests/server-pay.js` 5e: u1 rhyme played by the K ABC robot with one slip, signed in and not.

## The server's time rule (found reviewing FIX-K-GAME-PAY, fixed here)
src/V2Money.js:211 refuses a save (`why: 'time'`) when his answers' time adds up to more than the round has been open + 5 s. A page that starts its clock at load but opens the round at the first answer claims the intro as play time, and every later save is refused too (seen on the real server code in play-k1 for K Numbers). K ABC now opens the round when he taps Play and starts the clock then. If server.js loads late, the round opens at the first answer and that answer counts at most 2 s. server-pay.js 5e plays the real rule in its stand-in server and waits 8 s on the start screen first. The first version of this fix fails it ("refused … for time"), and this one passes.

## Proof (local, my branch = board + this)
- server-pay.js (with the time rule and the 8 s wait): FAILS 0, OK 6. "K ABC: rhyme, 6 rounds sent to one k-abc round (1 slipped), end score 5". "K ABC, no sign-in: nothing sent". K Numbers, Peek and K Shapes are unchanged.
- Mutation (every round sent as right): fails by name ("one answer a round, only the slipped round not ok … got [all ok]").
- tests/lib/v2money.js: FAILS 0, OK 18. K ABC door `k-read/r25#1` (both sizes): FAILS 0.
- Not covered: play-k1's whole signed-in K path through a K ABC lesson (its K path is a K Numbers lesson). The server side is the same v2GameStart/v2GameSave as K Numbers.

Seat REV-FIX-KABC-RECEIPT free (fresh, not me). Do not self-clear. No deploy.

## Candidate version
`KABC-RECEIPT-candidate.patch` applies to `claude/v2-core-candidate` `84070ca51` as it is (3 files). The candidate's `V2B_GAMES` is older (it does not list K Numbers or K Shapes either), so staff see the name through `V2M_NAMES` ("Kindergarten ABC") and V2Boys.js needs no change. On `84070ca51` + this patch: server-pay.js FAILS 0, OK 6 (K ABC signed in: 6 rounds, 1 slipped, end 5; no sign-in: nothing sent).
