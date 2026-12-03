ROW: G-E1X · WORK BRANCH: claude/work-game-G-E1X-1 · GATE REACHED: 1 (design page; gate-1 reviews 1 and 2 REJECTED and fixed; review 3 next)

DONE:
- Design page docs/games/designs/G-E1X.md in the master prompt 2.0 shape: rungs in ladder order, rungs left out and why, check-question coverage, 9 scenes, each chapter's new thing to DO, one round second by second, every item kind.
- Server src/GameHarbour.js (469cb9953): 10 levels on 3 rungs (D1-D3 MATH.FRAC.L06.02; K1-K5 MATH.PV.L06.01; I1-I2 MATH.NUM.L07.01), 3,613 items; masters only PV and NUM.
- Tests tests/lib/games.js: every answer re-worked in BigInt millionths, typeable on the pad, page and server agree on all items, no How to do it box says his answer, page test harbourPage (Grade 6 boy, minus and point keys, integer round, decimals, lesson door, no Grade 1).
- Working sketch (flat canvas, NOT the final look) src/GameHarbourUI.html, loaded in src/Photos.js and src/Speed.js; Kingdom region 'harbour' in src/GameKingdom.js; lesson door via register({covers}).
- Playtest of the earlier sketch: 15-36 answers a minute, 60 fps (also CPU 4x slow); pictures at commit 3110a2741 (docs/games/shots-G-E1X).

NEXT:
1. Gate 1: a fresh reviewer checks the design page against Parts 1-3 and docs/games/TASTE.md; fix what it finds.
2. Then wait for gate 0 (row G-KIT: the kit and the HoS's look). Gate 2 = one finished 30-second scene (suggest the lock steps, chapter 1) in the chosen look, on the kit.
3. Then the chapter mechanics of the design page (water level, crane arm, depth channel), the director's scenes, voice, gate 3-6.

DECIDED:
- Its own game: piloting a boat (water level, load, depth), a harbour town, an Erev Shabbos delivery.
- Rungs: FRAC.L06.02, PV.L06.01, NUM.L07.01 in that order. Dropped 2026-12-03 (prompt 2.0): the 2-digit mental math chapter (OPS.L05.03's check is 6-digit column work; facts are The Sky Bridges') and percents (MATH.ALG is a LESSON unit).
- FRAC is evidence only (BOTH unit); PV and NUM master.
- No pull request until gate 5; its first pull request carries "hold" until the HoS says yes (gate 6).

OPEN:
- Waiting for G-KIT (claimed) and the HoS's pick of the look.

RUN:
- node -e "const g=require('./tests/lib/games.js').server(); console.log(g.fails)"
- the page test: tests/lib/games.js page(pg) via the kid page (tests/lib/build.js kid() + tools/audit/fake.js), as in tests/run.js
