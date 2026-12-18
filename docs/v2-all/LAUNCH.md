# The first 2.0 launch (HoS 2026-12-18, first launch set)

The HoS, 2026-12-18: "First 2.0 launch set: yes" (Grade 2 Math place value + The Builders' Yard, its game half).
**This set and nothing more.** Claim: branch `claude/claim-v2-launch1`. Work lands in `claude/v2-all`; the set goes live from ONE 2.0
pull request to main (only `v2/` and `art/` for this set), after an approver's own Claude posts the line.

## The set

| Item | What | Code |
|---|---|---|
| pv1 | I can build and read numbers to 999 (hundreds, tens, ones) | `v2/app/g2-math/pv1.*` |
| pv2 | I can stretch a number (expanded form) and squeeze it back | `v2/app/g2-math/pv2.*` |
| pv3 | I can compare two 3-digit numbers (<, =, >) | `v2/app/g2-math/pv3.*` |
| pv4 | I can find 10 / 100 more and less, even across a hundred | `v2/app/g2-math/pv4.*` |
| Yard c1, pv levels (13) | B1 B2 B3 B4 (pv1) · E1 E2 E3 (pv2) · C1 C2 (pv3) · J1 J2 J3 J4 (pv4) | `v2/app/games/yard/` |

- **"The lessons they need":** pv1 builds on Grade 1 tens and ones (1.0 MATH.PV.L02.01, taught in Grade 1); pv2-pv4 build on pv1-pv3, all in
  the set. No other Grade 2 lesson is needed. Grade 1 moves to 2.0 under Prompt F, not here.
- **Not in the set (stays out of the launch even though it is in the same files):** every other Yard level (K, A, D, W, Q, R, V, M, N, X, Z,
  G, U: 56 levels), every other lesson. In the live app the Yard offers only the 13 levels above (launch list, see "Code for the launch").
- Shared code the set needs: the stage `v2/app/stage/` (stage.js, stage.css, pv.js, pv.css), `v2/app/games/half.js`, `v2/app/lib/` (three.js,
  GLTFLoader), the pictures the lessons and the Yard use (`art/`, catalog rows), `v2/app/lessons/LESSONS.json` (4 rows).

## Checklist (one line per item; [x] = checked, with the proof)

Legend for each item: S0 = LESSON-STAGE section 0 · MI = every MISTAKES.md line · RV = fresh review (every answer right, no score under 3) ·
PL = played as a made-up boy at 1366x768 and 390x844, every screen looked at · $ = money only from the server · ART = pictures in art/ with rows.

### Lessons pv1-pv4
- [x] S0.1 STANDARD.md item by item: `docs/v2-all/program/audit.json` (audit.py from the real play) MEETS THE RULES for pv1-pv4, 0 fails (2026-12-18).
- [x] Plays to Done: `G2ONLY=pv1,pv2,pv3,pv4` `v2/tests/g2-math-pv.js`: 8 OK, 0 FAIL (1366 all right 3 stars; 390 with misses, set B) (2026-12-18).
- [x] MI scripted lines: `node docs/v2-all/program/mistakes.js g2-math/pv1..pv4 -v`: 0 found (3, 3b, 3c, 3d, 3e, 3f, 7, 7c, 7d, 28, 32, 94, 97).
- [ ] MI hand lines (every other line of MISTAKES.md, by reading the four lessons).
- [ ] S0.2 section 2 (the stage) and "The look", line by line, on the four lessons.
- [ ] S0.3 no picture drawn in code (only helpers).
- [ ] S0.4 the check gives no hints and no right/wrong while he answers.
- [ ] RV fresh review of pv1-pv4 (a reviewer that did not write them), table in `docs/v2-all/reviews/launch1.md`.
- [ ] PL every screen at 1366x768 and 390x844, looked at.
- [ ] $ lesson money from the server (see "Money" below).
- [ ] ART every picture the four lessons use is in `art/` with a catalog row.

### The Builders' Yard (13 pv levels)
- [ ] `node v2/tests/yard.js` 0 FAIL.
- [ ] MI every MISTAKES.md line for a game (Yard lines 48, 121 and the rest).
- [ ] RV fresh review of the 13 levels (every answer right, no score under 3).
- [ ] PL every screen of the 13 levels at both sizes (title, plan, a run with misses, WHY, How to do it, end card, Gate Raising).
- [ ] $ game money only from the server (src/GameCore.js): see "Money".
- [ ] ART: order GAME-E5-2 (and E5-3, E5-4) checked in the Art Inbox and issue #1489; every picture the Yard shows is in `art/` with a row.
- [ ] Launch list: the live Yard offers only B1-J4.

### Behind the Royal Road
- [ ] `v2/app/lessons/LESSONS.json`: 4 rows, "HoS 2026-12-18, first launch set".
- [ ] The Yard as each lesson's game half (`v2/app/games/half.js`): pv1 → B, pv2 → E, pv3 → C, pv4 → J.
- [ ] Morning Door / "Start here" shows the set when it is given as work.

### The pull request
- [ ] ONE 2.0 pull request to main, only `v2/` and `art/` for this set, with the look link, pictures at both sizes, the review table.
- [ ] One line to the HoS: "The first 2.0 set is ready to look at: <link>".

## Money (what is true today, 2026-12-18)
- The 2.0 stage (`v2/app/stage/stage.js`) and the Yard show the server's published rates as a **PREVIEW**; nothing is paid. Never live.
- **The Yard's server half is not on main.** `src/GameYard.js` (GC_GAMES.yard, 1.0's 13 levels, the same answer rule the 2.0 bank copies) and
  `tests/lib/gameyard.js` live only on `claude/work-game-G-E5-1` (2026-12-09, never merged). Without it the server cannot pay the Yard.
  Plan: a small 1.0 pull request that adds them (the HoS: "You can open any pull request you want"; a 1.0 pull request goes live by itself
  when its tests pass), then the 2.0 Yard sends each run to `gcStart` / `gcSave` (signed-in boy) and shows what the server paid.
- **Lessons:** the server has no path that pays a 2.0 lesson answer today. Until one exists, a live lesson must not show money it did not pay.

## Waits on (what waits on what)
- **Royal Road:** `v2/app/lessons/LESSONS.json`, the Morning Door and "Start here" live on `claude/royal-road`, not yet merged into the one
  spot (Prompt C's step 1). Step 4 of this launch waits on that merge; everything else goes on.
- **Give Work for 2.0 ids** (`libApply`): a small 1.0 change (Prompt C step 4). The set shows on the Morning Door as given work only after it.
- **Yard pictures:** GAME-E5-2/3/4 (the people, the mule, the title painting, the kit). Graphics scored 3 in the last re-review.

## Code for the launch
(filled in as it is built)

## Log
- 2026-12-18: claimed; set written; first checks run (audit, play test, mistakes script: all pass for pv1-pv4).
