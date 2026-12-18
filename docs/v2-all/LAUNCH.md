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
- [x] $ lesson money from the server: `stage/server.js` + `src/V2Lessons.js`; `v2/tests/server-pay.js` 0 FAIL (2026-12-18). The server half waits to go live (see "Waits on").
- [ ] ART every picture the four lessons use is in `art/` with a catalog row.

### The Builders' Yard (13 pv levels)
- [ ] `node v2/tests/yard.js` 0 FAIL.
- [ ] MI every MISTAKES.md line for a game (Yard lines 48, 121 and the rest).
- [ ] RV fresh review of the 13 levels (every answer right, no score under 3).
- [ ] PL every screen of the 13 levels at both sizes (title, plan, a run with misses, WHY, How to do it, end card, Gate Raising).
- [x] $ game money only from the server: each run is a GameCore round (`src/GameYard.js` re-checks every answer); `v2/tests/server-pay.js` 0 FAIL (2026-12-18).
- [x] ART (arrived): GAME-E5-2/E5-3 are in `art/pics/` with catalog rows (`game-e5-title`, `-reb-avraham`, `-family`, `-workers`, `-mule`). The 2.0 build refuses any picture not in `art/`.
- [ ] S0.3 (Yard): still drawn in code: the wagons, the crane, the gate frame (boxes with painted textures) and the right half of the far city. Order GAME-E5-4 (`docs/art-orders/GAME-E5-4.md`) replaces them: still a DRAFT, not sent; not in the Art Inbox (searched 2026-12-18) and no thread in this account. Seat 2G2 was asked to send it (its mailbox reached the image account).
- [x] Launch list: with `lessons/LESSONS.json` the Yard's plan, Next and Gate Raising offer only B1-J4 (server-pay.js checks the Gate Raising).

### Behind the Royal Road
- [x] `v2/app/lessons/LESSONS.json`: 4 rows, "HoS 2026-12-18, first launch set" (each with its Yard `rung`), approvedBy Rabbi Khaver (the HoS chose the set).
- [x] The Yard as each lesson's game half (`v2/app/games/half.js`): pv1 → B, pv2 → E, pv3 → C, pv4 → J (already in HALF.map).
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
- **The server half going live:** its 1.0 pull request (branch `claude/blissful-ride-7s2nu3`) was not opened from this session (the tool
  refused to open an extra pull request that goes live by itself). HOS QUESTION: may the builder open the 1.0 pull request for the server half
  (Yard answers and 2.0 lesson money; it changes nothing a 1.0 boy sees)? The 2.0 set must not go live before it: without it a signed-in boy's
  jar would show a payment the server refuses (the jar corrects to $0).
- **Royal Road:** `v2/app/lessons/LESSONS.json`, the Morning Door and "Start here" live on `claude/royal-road`, not yet merged into the one
  spot (Prompt C's step 1). Step 4 of this launch waits on that merge; everything else goes on.
- **Give Work for 2.0 ids** (`libApply`): a small 1.0 change (Prompt C step 4). The set shows on the Morning Door as given work only after it.
- **Yard pictures:** GAME-E5-4 (wagon side, crane, scaffold, the far city without a dome). HOS QUESTION: please send GAME-E5-4 from the image account (`docs/art-orders/GAME-E5-4.md`), or tell a builder its address. Until it comes, the Yard fails S0.3 (code-drawn wagons, crane, gate) and graphics stays at 3.
- **The Royal Road on main:** main's `v2/app/index.html` is the old front page; the Royal Road (with the lesson player that reads LESSONS.json, the Morning Door and "Start here") is only on `claude/royal-road`. "Behind the Royal Road" on the live site needs the Royal Road to go live first (its own 2.0 pull request, Prompt C), or to come in the same pull request. Until then the launch pull request can open the set only from its own pages.

## Code for the launch
- **Server half (1.0, branch `claude/blissful-ride-7s2nu3`):** `src/GameYard.js` (from `claude/work-game-G-E5-1`, unchanged), `src/V2Lessons.js`
  (`v2LessonStart`/`v2LessonSave`: 10c a first-try right in learning and practice, $1 per 10 in a row, $25 a day shared with the games, once per
  item, at most 40 a lesson, only pv1-pv4), `src/ApiRoute.js` (the 2.0 calls on API_ALLOW: without it no 2.0 game could pay), tests
  `tests/lib/gameyard.js`, `tests/lib/v2lessons.js` (local: games, gamecheck, gameyard, v2lessons 0 fails).
- **2.0 half:** `v2/app/stage/server.js` (new), `stage.js` (reports answers), the four lesson pages load server.js, the Yard (`game.js`: server
  round per run, launch rungs; `index.html` loads server.js), `v2/app/lessons/LESSONS.json`, `v2/APPROVERS.json` (main's, with Rabbi Khaver),
  test `v2/tests/server-pay.js`. Core change written in `docs/v2-all/CHANGES.md`.

## Log
- 2026-12-18: claimed; set written; first checks run (audit, play test, mistakes script: all pass for pv1-pv4).
