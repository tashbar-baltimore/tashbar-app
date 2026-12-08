ROW: G-E1X · WORK BRANCH: claude/work-game-G-E1X-1 · GATE REACHED: 1 PASSED (fresh review 3, 2026-12-03; reviews 1-2 rejected and fixed)

DONE:
- Design page docs/games/designs/G-E1X.md in the master prompt 2.0 shape: rungs in ladder order, rungs left out and why, check-question coverage, 9 scenes, each chapter's new thing to DO, one round second by second, every item kind.
- Server src/GameHarbour.js (469cb9953): 10 levels on 3 rungs (D1-D3 MATH.FRAC.L06.02; K1-K5 MATH.PV.L06.01; I1-I2 MATH.NUM.L07.01), 3,613 items; masters only PV and NUM.
- Tests tests/lib/games.js: every answer re-worked in BigInt millionths, typeable on the pad, page and server agree on all items, no How to do it box says his answer, page test harbourPage (Grade 6 boy, minus and point keys, integer round, decimals, lesson door, no Grade 1).
- Working sketch (flat canvas, NOT the final look) src/GameHarbourUI.html, loaded in src/Photos.js and src/Speed.js; Kingdom region 'harbour' in src/GameKingdom.js; lesson door via register({covers}).
- Playtest of the earlier sketch: 15-36 answers a minute, 60 fps (also CPU 4x slow); pictures at commit 3110a2741 (docs/games/shots-G-E1X).

NEXT:
1. Wait for gate 0 (row G-KIT: the kit and the HoS's look). Gate 2 = one finished 30-second scene (suggest the lock steps, chapter 1) in the chosen look, on the kit.
2. Then the new core inputs (slide the load, fill the gauge, step the boat, count the cents) as their own core pull request; then the chapter mechanics of the design page (water level, crane arm, depth channel), the director's scenes, voice, gate 3-6.

DECIDED:
- Its own game: piloting a boat (water level, load, depth), a harbour town, an Erev Shabbos delivery.
- Moves (gate-1 design): fill to the mark (D1, D2), place buoys on a 0-1 ruler (scene 3), cents in dimes and pennies (D3), slide the load of digits along the place-value arm (K1-K5), step the boat on the depth line (I1, I2); the Storm Crossing boss is typed, like the lesson's check.
- Rungs: FRAC.L06.02, PV.L06.01, NUM.L07.01 in that order. Dropped 2026-12-03 (prompt 2.0): the 2-digit mental math chapter (OPS.L05.03's check is 6-digit column work; facts are The Sky Bridges') and percents (MATH.ALG is a LESSON unit).
- FRAC is evidence only (BOTH unit); PV and NUM master.
- No pull request until gate 5; its first pull request carries "hold" until the HoS says yes (gate 6).

OPEN:
- 2026-12-08 11:40: The Harbour's levels use the moves now (src/GameHarbourUI.html inputFor + fill/cents/slide/step; the Storm Crossing and the placement check stay typed). tests/lib/games.js harbourPage plays every round with its own move, and checks every item of every level can be answered with its move. This branch has the core inputs merged in from claude/work-game-core-harbour-inputs (#1361): when #1361 is live, merge main. Next (no kit needed): see the moves in the harbour at both sizes; then gate 2 when the kit #1322 is live.
- 2026-12-08 10:10: the four Harbour inputs (fill, step, slide, cents) are built in the core as their own pull request #1361 (branch claude/work-game-core-harbour-inputs), with tests (tests/lib/games.js 3b5). When it is live, wire GameHarbour's levels to them: inputFor(item) D1/D2 fill, D3 cents, K1-K5 slide, I1-I2 step; the Storm Crossing stays typed. Still waiting for the kit #1322 for gate 2 (the look).
- 2026-12-08 06:30: TAKEN OVER by https://claude.ai/code/session_01F5TiU3fH14MFwm4YvHdszC (lock claude/claim-game-G-E1X). The kit #1322 has no hold since 2026-12-03 13:53 and its tests run now (owner active 06:13). Next: when it is live, gate 2.
- 2026-12-03 12:58: the kit (#1322) is open and waits for the HoS's yes; Look A (painted) is picked. After 3 quiet check-ins this session stopped scheduling them (master prompt 2.0, Part 6c). Whoever comes next (this session or a takeover): when #1322 is live, start NEXT step 1 (gate 2, the lock-steps scene in Look A on the kit).

RUN:
- node -e "const g=require('./tests/lib/games.js').server(); console.log(g.fails)"
- the page test: tests/lib/games.js page(pg) via the kid page (tests/lib/build.js kid() + tools/audit/fake.js), as in tests/run.js
