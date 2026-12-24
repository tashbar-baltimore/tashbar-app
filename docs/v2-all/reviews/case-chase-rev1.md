# The Note Chase (Case Files), fresh playtest REV1, 2026-12-23

**Version played:** THE NOTE CHASE by session_015qUdtn5ti6T49iQawKfSYS (`claude/nifty-einstein-h87w41` dc2323229), taken into `claude/magical-carson-5eqdm0` (1bd0f00cf), then my fixes (3a9cb932a and the sprint commit after it).
**Reviewer:** session_01GJ5Wb9rCr5kTm3eaSPBo7d (seat G-CASE, taken over 14:35 UTC). I built none of the chase. I fixed 4 defects I found (below), so those fixes need another session's look.
**How:** `V2_OUT=<scratch> node v2/build.js`, served locally, headless Chromium with software GL (SwiftShader), deviceScaleFactor 1, speech muted. A script played as a boy with real key presses (arrows to steer, Space at a gate, clicks on Next / Keep reading) and sent the right word for the find-the-word notes; misses on purpose every 5th-7th note. **Not a Chromebook, sound not heard.**

**Played (all to the end card unless noted):**
- 1366x768 M1 (Market Street, end marks): 4 full runs, misses at gates and on cards, the big clue, the catch, the end card (2-3 stars).
- 390x844 S1 (Post Office, run-ons, "every word" notes): 5 full runs (1 before the fixes stalled, see D1).
- 390x844 G411 (plural or owner apostrophes): 3 full runs, a missed gate, the "Again" note, the re-teach after the same mistake twice.
- `node v2/tests/case.js` (the game's own test, desk game and chase): 35 ok, 0 FAIL before my fixes; after, see the handoff.

## Defects found and fixed (each seen, fixed, replayed)
| # | What a boy saw | Fix | Replayed |
|---|---|---|---|
| D1 | **The run stalled** (390 S1, big clue, 2 left): after a right answer the next note came within 0.9 s, then an old timer slid the desk away over the NEW note. Street empty, Next unreachable; he could not go on. | `game.js` right(): the 0.9 s desk timer only hides the desk if no new note has come since (`seq` check). | 3 more full S1 runs at 390 + 2 G411: 0 stalls (the script checks "a note is live under a hidden desk" every note) |
| D2 | A page error at the catch in 2 of 3 runs (`Cannot read properties of null (reading 'scene')`, world.js:274): the catch ends the chase inside its own frame. | `world.js` loop: render the borrowed scene only if it is still there after its tick. | 0 page errors in the 6 runs after |
| D3 | At a gate, standing already in his answer's lane, the runners stop and Reb Tzvi says "Steer to your answer and run through it!", but there is nothing to steer: only Space or a tap works. Seen 6 times in 4 runs (1 in 3 gates). | Hint: "Tap your answer, or steer to it and press Space." (touch: "Tap your answer to run through it!"). Enter now also runs through the lane he stands in. | seen at 1366 |
| D4 | Slow verdict: after he chose a gate they jogged on 2.9-4.5 s before he learned if he was right (Meir: "real action that answers at once"). | `chase.js`: once he has chosen, they sprint to the gate (speed at least 15). | decision to verdict now 0.5-1.6 s at 1366 and 1.0-1.4 s at 390 (22 gates) |

Small wording: Reb Tzvi's opening "After my note!" -> "Catch my note!"; "Read fast and run!" -> "Read each note and run!" (no rush on reading; the run is the pressure, not the reading).

## Scores (GREAT-GAMES 1-10), the chase as it is now
| # | Ingredient | Score | What a boy sees |
|---|---|---|---|
| 1 | Story | 4 | Reb Tzvi's note blows away down Lanternford; the boys chase it street by street; the place and its clue head every note. |
| 2 | Suspense | 4 | The note tumbles ahead and comes closer with each right answer; gusts and a gull on a miss; the big clue counts down "2 left". No timer while he reads. |
| 3 | Movement | 4 | He steers and leaps all run; the gates are real choices on the street; now a sprint once he picks. The boys still slide (standing cut-outs bob and lean) until the CASE-RUN poses arrive. |
| 4 | Graphics | 3 | Dot's painted fronts, dusk sky, lanterns that light up, the cork board and payoff paintings are lovely; side houses are plain code boxes; the runners are standing cut-outs (CASE-RUN order sent). |
| 5 | Feel | 4 | Sparks through a right gate, a comic bonk and the right gate glowing on a miss, fireworks at streaks and the catch. |
| 6 | Mistakes | 4 | A miss shows the fix on the note at once with one short why line; the same note comes back soon in a new order; the same mistake twice brings the "how" back. Never shamed. |
| 7 | Something new | 4 | Obstacle patterns change over the run (one, a pair, a zig-zag, a leap wall); golden shortcut arch on a streak; each place has its own things in the street. |
| 8 | Progress | 4 | Lantern row, case notes 1-5, stars, the case board, chapters c1-c7. |
| 9 | Sound | not heard | (headless) |
| 10 | Skill | 5 | Every gate IS a grammar answer (pick / fix); find-the-word notes are real taps; the dealing cannot be gamed (case.js 'Case dealing'). |

Words: 4 (short, plain; one line per miss). Never blocks: 5 after D1. Answer keys: not re-solved by hand in this pass (the chase changes no note; REV4 and rev2 re-solved 66 by hand; `case.js` checks all 1414).

## For other owners (not changed here)
- **CHIZUK (shared `stage/stage.js`):** on an "One more like it" sister note the stage picks the "getting better" line, so a right **Clean** stamp can read "You fixed it!" (nothing was fixed). Suggest 'back' lines for a new note after a miss, 'better' only for the same note.
- **Chromebook speed (Dot):** software GL here gave 14-17 fps at 1366 and 41-50 fps at 390 (fill-rate bound; pixels 3.2x). This is not the Chromebook test: open `?lv=M1`, play, then `__case.state().chase.fps` and `__case.log()`.

## Still open
- A fresh look by another session at D1-D4 (both sizes), and sound heard on a real device.
- CASE-RUN art (run / leap / bump poses): swap in `chase.js` when it arrives (`docs/art-orders/CASE-RUN.md`).
