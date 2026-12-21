# Piece: Money in 2.0 (seat MONEY)

- **What the HoS asked, in his words (2026-12-20):** "We will be using money big time in 2.0 ... all lessons and games will have money attached to it ... It will be a very central part of the experience." "It should be a very small amount for games, much less amount than for hard work."
- **One line to check against:** every 2.0 lesson and game pays a 2.0 student, the server sets every amount, a day of games earns far less than one passed lesson, 1.0's money is untouched.
- **Code:** server `src/V2Money.js` (+ `API_ALLOW` in `src/ApiRoute.js`), test `tests/lib/v2money.js`; browser `v2/app/stage/server.js`, `stage.js` (`STAGE.PAY`, `STAGE.passed`), `pv.js` (`PV.check`), `games/yard/game.js`, the Bank in `v2/app/index.html`, preview data in `v2/app/demo.js`; tests `v2/tests/server-pay.js`, `outage.js`.
- **Open it:** /all/ → Royal Road (`/?demo`), code 8888 (the preview 2.0 student) → My Money → The Bank.
- **Status:** building. Plan and pay table: `docs/v2-all/MONEY.md`.
- **Shared core it uses:** the lesson engine (`v2/app/stage/`), the Royal Road.
- **Its own pull requests to main:** not yet (step 2 in MONEY.md).
- **Open questions:** HOS QUESTION: are the amounts right (a passed lesson about $15-$25, a whole day of games at most $3)?

## HANDOFF (newest first)
### 2026-12-21 later, same session
**Done:** a fresh reviewer read the money code; fixed what it found (pass timed over the whole lesson so a reload loses nothing; no "10 in a row" farming; the jar takes back cents the server refused; caps on stored levels and round counts; a refused save closes the sitting instead of retrying forever). The parent's view of his son's money looked at (1366, 390). Every game on the stage already sends its rounds (item 1 done).
**Next step:** waits on the HoS (MONEY.md HOS QUESTIONs: the amounts, the attendance and accomplishments list, whether a builder may open the server pull request). Until then nothing more to build here.
### 2026-12-21, session_01T4M7XnvSJFG5MkRFjCG3Ec (lock `claude/claim-v2-money`, branch `claude/festive-hypatia-5uwfl5`)
**Done:** the 2.0 pay table and ledger on the server; lessons pay (rights, rows, the pass); games pay a little with a $3 day cap; the Bank for a 2.0 student; the Royal Road shows his jar; the stage shows a lesson's or a game's rates. Took over the server half from the first launch branch `claude/blissful-ride-7s2nu3` (quiet since 12-18; its `V2Lessons.js` paid 2.0 lessons at 1.0 game rates in 1.0's ledger, before the HoS's 12-20 money rules): replaced by `V2Money.js`.
**Decided, and why:** a separate 2.0 ledger (tab `V2_Money`), because "everything we leave 1.0 alone", 2.0 starts fresh, and 1.0 will be deleted. Only approved lessons pay (the same list that gives a student his work). Games share one $3 day cap so a day of games stays far below one passed lesson.
**Next step:** MONEY.md "Still to do" 1 (every game reports its rounds through the game kit), then 2 (the server pull request).
**Checks:** `node -e "const r=require('./tests/lib/v2money.js')();console.log(r.fails)"`; browser: `v2/tests/server-pay.js`, `outage.js`, `focus-cart.js`, `cable-car.js`, `g2-math-pv.js` (each exports `async (browser) => {fails, oks}`).
