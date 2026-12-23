# SKY RESCUE ACADEMY, proof 1 (private; not on the Royal Road, not published)

| Field | Value |
|---|---|
| Seat / session | Sky Rescue (no MONDAY seat existed; HOVER-ART-3 rows 8-13 said "a free builder takes it under the 2-hour rule") / session_01AAtYymA1PAu7mozDtKdmwc |
| Branch | `claude/peaceful-bell-dlzici` (this session may push only here, so no separate lock branch; this file and the HOVER-ART-3 rows are the claim) |
| Base commit of `claude/v2-all` | 27832a2b0, brought up to 1b3936d6f (merge d70f064f2, 2026-12-23) |
| Meir's ask, his words | "young pilots prove the skill in air races, earn wings and craft, then use the same skill in civilian helicopter rescues (a stranded traveler in mountain weather; no combat, no injury); a short opening and earned chapter places" (2026-12-22 9:56 PM ET) |
| Files I own | `v2/app/lab/rescue1/index.html`, `v2/tests/rescue1.js`, `docs/art-orders/RESCUE-ART-1.md`, this file |
| Shared files NOT edited | `stage/*.js` (stage, game-kit, focus, gfx-kit, race-loop), `games/focus-cart/bank.js`, `games/sky-bridges/bank.js`, race5 |

## What it is
- **The move is the skill.** The radio says "The traveler is on ledge 7 × 5". Three ledges come out of the storm, each with a number. He flies the helicopter over the ledge he thinks is right, and the hoist goes down there. Controls: tap the number (the helicopter flies there and, once over it, flies in faster); hold ← / → or A / D; hold ↑, W or Space to fly faster; on a phone also slide a finger on the picture or hold ◀ ▶. Only the right ledge has the traveler, who rides the basket up.
- **A wrong ledge is empty:** no one is hurt; the right answer, the look-alike's reason ("That is 7 + 5. This is times.") and "7 groups of 5" show and are spoken; that fact comes back 3 travelers later.
- **Facts and judge:** the Hover Run's (CARTBANK, `games/focus-cart/bank.js`; Grade 3 times lessons times1-4). `?lv=T1..T4` or `?skill=MATH.OPS.L04.04`. CARTBANK.judge is the only rule.
- **Focus training** (`docs/games/FOCUS-TRAINING.md`): two jobs (the fact and holding steady in the gusts), look-alikes from real mistakes, `FOCUS.pressure` turns approach speed (9 s to 5.5 s), gusts and look-alike closeness every 4 answers after a 4-answer warm-up; 10 travelers; `?calm=1`. Nothing is timed against him: the ledges wait under the helicopter.
- **Earned, never bought:** the academy wings (Dot's `game-rescue-wings`) on a run that saves all 10 with 8 on the first try; saved on this device under `rescue-wings`, like race5's hangar, until the player profile has a place on the server (a server change, with Meir).
- **Money:** `STAGE.mount` like race5 (a game: the server's small game rate; the server sets every amount).
- **Art placed (HOVER-ART-3 rows 8-13, all Dot's):** `game-rescue-base` (opening and end screens), `game-rescue-pano-storm` (sky), `game-rescue-heli-back` (the helicopter), `game-rescue-hoist` (line and basket), `game-rescue-hiker` (the traveler, only on the right ledge), `game-rescue-wings` (end screen). Library pieces: `game-sky-peaks` (far mountains, dimmed), `game-rock-2-flat` (ledge stand-in, ordered: RESCUE-ART-1 #1). Only the snow flakes are drawn in code.

## Checks run
- Built with `node v2/build.js`; a robot played a whole run at 1366x768 and 390x844 (pointer taps on the moving numbers, ArrowLeft held 0.25 s moved the helicopter 0.31-0.34 lanes, one planned wrong ledge). Both sizes: 10 of 10 saved, 9 on the first try, 11 asked; the missed fact (6x8, 7x6) came back 3 travelers later and was saved; wings earned and saved; the pressure dial turned up to step 1 after a clean block of 4. No page errors. Looked at every screen (open, fly, hoist, why, right, end) at both sizes, scale 1.
- Fixed on the way: the phone count and speaker sat on the ledges (now bottom corners); a fact that came back was counted as a pressure miss (now skipped).
- Not run: the GitHub kit, a real Chromebook frame rate, a fresh review.

## Session 2 (2026-12-23): flight controls and rescue path finished and tested
- **Added:** fly faster (↑ / W / Space held, or a tapped ledge once he is over it: 2.6 times); finger-drag steering on the picture; numbers kept apart and at least 30 px while far away (phone spread 0.7 lane at the horizon); five right-answer lines and four "safe" lines in turn instead of one; a pace record per traveler (`__rescue.log[].secs`).
- **Test `v2/tests/rescue1.js`** (new; run alone: `node v2/tests/rescue1.js`, about 3 minutes): builds the site; at 1366x768 and 390x844 (touch taps on the phone): opening picture and one Start; numbers on screen, 30 px+, never touching at the start, middle and end of the approach; ArrowLeft moves left; ArrowUp flies faster; the tapped ledge is where the basket goes; right = traveler up and counted; wrong = empty, the why card, the fact back within 3; a whole run ends 10 of 10 with the wings saved; pace under 9 s a traveler with taps. **Result on d70f064f2 + this commit: both sizes ok** (10 saved, 9 first try, 11 asked; pace 3.9-5.1 s at 1366, 4.5-5.1 s at 390; missed fact back after 2).
- **Extra checks (scratch robot, not in the kit):** strongest gusts (pressure step 3): 5 of 5 right taps rescued at both sizes; phone finger-drag moved the helicopter 0 → 1.16 lanes, ◀ held 0.5 s moved it back to 0.41; no page errors. Looked at the far approach at both sizes and the step-3 approach at 1366 (scale 1): labels clear.
- **How to play it:** `V2_OUT=/tmp/v2 node v2/build.js`, serve `/tmp/v2` (any static server), open `/lab/rescue1/?voice=0&lv=T2` (T1-T4; `?calm=1` Calm). Tap Start; tap the number that answers the card, or hold ← / →; hold ↑ to come in faster.
- **Art:** RESCUE-ART-1 not delivered as of 2026-12-23 (no files in `art/` on v2-all, none found in the Art Inbox); the order sits only on this branch, so Dot sees it once this branch is brought into `claude/v2-all`. The ledge stand-in and the code tilt stay until then. No email sent, no substitute.

## Next (exact)
1. A fresh reviewer (not me) plays it at 1366 and 390 and scores it; Meir's look on a board link.
2. When RESCUE-ART-1 arrives: swap in the ledge and the heli bank poses, look, mark PLACED.
3. Chapters (Meir: "earned chapter places"): chapter 2 a night storm, chapter 3 a ridge with four ledges.
5. The owner of `claude/v2-all` brings this branch in (rescue1, its test, RESCUE-ART-1, the HOVER-ART-3 rows) so the order reaches Dot.
4. Later, with the race owner (COORD): the academy entry from the Hover Run hangar (wings earned in races open the rescue chapters).

## Rule still failing (labelled, never called done)
- The ledges are a library boulder until RESCUE-ART-1 #1 comes.
- No independent review yet; no real Chromebook frame rate.
