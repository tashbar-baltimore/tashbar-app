# SKY RESCUE ACADEMY, proof 1 (private; not on the Royal Road, not published)

| Field | Value |
|---|---|
| Seat / session | Sky Rescue (no MONDAY seat existed; HOVER-ART-3 rows 8-13 said "a free builder takes it under the 2-hour rule") / session_01AAtYymA1PAu7mozDtKdmwc |
| Branch | `claude/peaceful-bell-dlzici` (this session may push only here, so no separate lock branch; this file and the HOVER-ART-3 rows are the claim) |
| Base commit of `claude/v2-all` | 27832a2b0 |
| Meir's ask, his words | "young pilots prove the skill in air races, earn wings and craft, then use the same skill in civilian helicopter rescues (a stranded traveler in mountain weather; no combat, no injury); a short opening and earned chapter places" (2026-12-22 9:56 PM ET) |
| Files I own | `v2/app/lab/rescue1/index.html`, `docs/art-orders/RESCUE-ART-1.md`, this file |
| Shared files NOT edited | `stage/*.js` (stage, game-kit, focus, gfx-kit, race-loop), `games/focus-cart/bank.js`, `games/sky-bridges/bank.js`, race5 |

## What it is
- **The move is the skill.** The radio says "The traveler is on ledge 7 × 5". Three ledges come out of the storm, each with a number. He flies the helicopter over the ledge he thinks is right (hold ← / →, A / D, the ◀ ▶ buttons on a phone, or tap the number), and the hoist goes down there. Only the right ledge has the traveler, who rides the basket up.
- **A wrong ledge is empty:** no one is hurt; the right answer, the look-alike's reason ("That is 7 + 5. This is times.") and "7 groups of 5" show and are spoken; that fact comes back 3 travelers later.
- **Facts and judge:** the Hover Run's (CARTBANK, `games/focus-cart/bank.js`; Grade 3 times lessons times1-4). `?lv=T1..T4` or `?skill=MATH.OPS.L04.04`. CARTBANK.judge is the only rule.
- **Focus training** (`docs/games/FOCUS-TRAINING.md`): two jobs (the fact and holding steady in the gusts), look-alikes from real mistakes, `FOCUS.pressure` turns approach speed (9 s to 5.5 s), gusts and look-alike closeness every 4 answers after a 4-answer warm-up; 10 travelers; `?calm=1`. Nothing is timed against him: the ledges wait under the helicopter.
- **Earned, never bought:** the academy wings (Dot's `game-rescue-wings`) on a run that saves all 10 with 8 on the first try; saved on this device under `rescue-wings`, like race5's hangar, until the player profile has a place on the server (a server change, with Meir).
- **Money:** `STAGE.mount` like race5 (a game: the server's small game rate; the server sets every amount).
- **Art placed (HOVER-ART-3 rows 8-13, all Dot's):** `game-rescue-base` (opening and end screens), `game-rescue-pano-storm` (sky), `game-rescue-heli-back` (the helicopter), `game-rescue-hoist` (line and basket), `game-rescue-hiker` (the traveler, only on the right ledge), `game-rescue-wings` (end screen). Library pieces: `game-sky-peaks` (far mountains, dimmed), `game-rock-2-flat` (ledge stand-in, ordered: RESCUE-ART-1 #1). Only the snow flakes are drawn in code.

## Checks run
- Built with `node v2/build.js`; a robot played a whole run at 1366x768 and 390x844 (pointer taps on the moving numbers, ArrowLeft held 0.25 s moved the helicopter 0.31-0.34 lanes, one planned wrong ledge). Both sizes: 10 of 10 saved, 9 on the first try, 11 asked; the missed fact (6x8, 7x6) came back 3 travelers later and was saved; wings earned and saved; the pressure dial turned up to step 1 after a clean block of 4. No page errors. Looked at every screen (open, fly, hoist, why, right, end) at both sizes, scale 1.
- Fixed on the way: the phone count and speaker sat on the ledges (now bottom corners); a fact that came back was counted as a pressure miss (now skipped).
- Not run: the GitHub kit (this is a lab page; no test covers `lab/rescue1` yet), a real Chromebook frame rate, a fresh review.

## Next (exact)
1. A fresh reviewer (not me) plays it at 1366 and 390 and scores it; Meir's look on a board link.
2. When RESCUE-ART-1 arrives: swap in the ledge and the heli bank poses, look, mark PLACED.
3. Chapters (Meir: "earned chapter places"): chapter 2 a night storm, chapter 3 a ridge with four ledges; a `v2/tests/rescue1.js` robot test like `gfx-kit.js`.
4. Later, with the race owner (COORD): the academy entry from the Hover Run hangar (wings earned in races open the rescue chapters).

## Rule still failing (labelled, never called done)
- The ledges are a library boulder until RESCUE-ART-1 #1 comes.
- No independent review yet; no real Chromebook frame rate.
