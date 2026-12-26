# REV-NOMONEY-END — fresh review of NOMONEY-END.patch (session_01T5wrco47A5hZZ6LhGnpp1T)

Reviewed: `docs/v2-all/handoffs/journey-g24-games/NOMONEY-END.patch` (JOURNEY-G24-GAMES M1 fix by session_012D4Av6HF3r7TXAumKnNgpV),
on candidate `61fc5dd38`. I wrote none of stage.js, server.js or the patch. Branch `claude/rev-nomoney-end` = candidate + the patch + my 1-line add.

## What the patch does
`stage.js` finish: the end card's "$X earned" is left out when money is off by the server (`body.st-nomoney`, set by stage/server.js
when v2LessonStart / v2GameStart answer `nopay`), not only for `?nomoney=1`. The class is set at the start of the sitting, so it is there
before any end card (an offline sitting never gets it: it stays a "(preview)" amount; NIT, not Monday).

## Finding (MUST-1, fixed here, 1 line)
With money off, every 10-in-a-row still flashes a banner with an amount: "10 in a row! +$1.00" in a lesson, "+$0.20" in a game
(stage.js `right`, the streak banner). Same false award as M1, the patch did not cover it. Fix: the same test as the end card
(`S.noMoney || body.st-nomoney`): the banner says "10 in a row!" with no amount. Money on unchanged.

## Probe `streak-probe.js` (stage only, 1366 and 390, lesson and game page; server no-pay, ?nomoney=1, money on)
- Candidate as is: FAILS 6 (banner amount in every money-off case; end card amount on server no-pay).
- Candidate + patch only: FAILS 6, banner only (end card fixed).
- Candidate + patch + banner line: **FAILS 0**; money on still shows jar, "+$1.00"/"+$0.20" banner and "$6.00"/"$0.40 earned".
## Journey rerun (JOURNEY-G24-GAMES journey.js, G2-G4, 1366 money OFF, with the patch): see below.
