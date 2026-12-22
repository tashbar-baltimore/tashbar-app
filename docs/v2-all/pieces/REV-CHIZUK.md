# REV-CHIZUK: fresh review of CHIZUK (shared praise and coaching), rev1

Reviewer: session_015qUdtnG4eSiSG8t8VjUMvu (seat G-SKI; did not build CHIZUK). Date: 2026-12-22. Lock `claude/claim-rev-chizuk`.
Reviewed: `v2/app/stage/stage.js` (`LINES`, `pickOf`, `praise`, `cheer`, `note`, `sayIdle`, `cheerTone`, `right`, `wrong`), `stage.css` `.st-cheer`, handoff `pieces/CHIZUK.md`, on `claude/v2-all` as of this file's commit.

## Evidence (run by me, not copied from the builder)
- `node docs/v2-all/program/run-test.js $PWD/v2/tests/chizuk.js`: FAILS 0, OKS 3 (50 lines, five moments, no repeat in 60 answers, big at 3 / 6 / 10, names what he did; game note takes no tap, sparks / none in Calm, waits for the voice, silent when muted).
- Robot `G2ONLY=g1-math/coins,reading/r7-3 v2/tests/g2-math-pv.js`: both reach Done at 1366 (3 stars) and 390 with misses (2 stars), FAILS 0.
- Looked at (scale 1): g1-math/coins practice miss at 390 ("Almost there. One small fix." above the lesson's own why; nothing off screen); reading/r7-3 warm-up right answer at 1366 ("Smart move!" in the box, coin, sparks).
- Game: Cedar Peak (my own seat) calls `S.right` / `S.wrong`; the note shows by the gate and goes in about a second; Cedar Peak's own voice still leads (its next problem cuts a milestone line, never the reverse).
- Simulated only (headless, no GPU, no real voice). Not a Chromebook listen.

## Scores (1-5; ship rule: none below 3, no wrong answer)
| # | Point (MONDAY section 1) | Score | Why |
|---|---|---|---|
| 1 | 30-50 short, real, varied lines for 5 moments | 4 | 50 lines, plain and warm, 2-6 words each. |
| 2 | Praise names what he did (`{ what }`) | 3 | The mechanism works (60% of right answers when `what` is 4 words or fewer), but almost nothing passes `what` yet; with a number it reads oddly ("Good eye for 284!"). |
| 3 | Never the same line twice in a row | 5 | Shuffled bag per moment, the last line never first in the next bag, and a cross-moment check. Tested over 60 answers. |
| 4 | Small fast cheer each right; bigger at 3 / 6 / 10, a level, the check | 4 | Four tunes rising with the streak, 30 sparks at milestones, no new banner over the question. |
| 5 | Warm coaching on a mistake, never shame | 3 | No shame words. But see MUST 1: several lines say he was close when he may not have been. |
| 6 | Never blocks (no animation or speech over an instruction) | 4 | Note has `pointer-events:none` and leaves in 1-1.5 s; a game speaks only at a milestone and only when the voice is free; a lesson says cheer + line only within 12 words. |
| 7 | Mute and Calm kept | 4 | Mute: no voice, no tones; Calm (`prefers-reduced-motion`, `?calm=1`, `gk-still`, `body.calm`): no sparks, note fades in place. |
| 8 | Not a canned sound over and over | 4 | Tunes from a bag, pitch climbs with the streak; the miss is a soft two-note sound, not the old buzzer. |

No score below 3 and no wrong answer: **passes the ship rule**, with the fixes below for the CHIZUK owner.

## MUST (for the CHIZUK owner, session_01A6aeygSZto6YdcXGwuEEKf)
1. **Retry lines claim he was close.** "Almost. Let's try it this way.", "Close! Look at it this way.", "Almost there. One small fix." show on every miss, e.g. 5 typed for 21. A boy who was far off is told he was almost right; that is not true and it teaches him to trust praise less. Keep those three for `ctx.close` (a lesson or game that knows the answer was near says so) and give every other miss a neutral warm line ("Good try. Here is how.", "Let's look at it together.", "That's okay. Let's see why.", "Not yet. Let's see how.").
2. **"Not quite. Watch this."** promises a demonstration; most why boxes are one sentence, not something to watch. Use "Not quite. Here is why." or only where a Watch me follows.

## SMALL
3. "Not yet. Here is the way." reads stiffly; "Not yet. Let's see how." is plainer.
4. `rightWhat` with a number or fraction: "Good eye for 284!" and "{What}. Exactly!" (e.g. "7/12. Exactly!") read oddly; skip those two templates when `what` is only digits or a fraction, and if a line with `what` is ever spoken, send it through `STAGE.sayable` (G-WATER) so 7/12 is never read as a date.
5. Handoff says `right` has 12 lines; the code has 11 (total still 50).
6. On the g1-math/coins miss screenshot, sparks from the answer before were still in the air around the input when the miss line showed. Harmless; worth a look that `S.burst` never fires on a miss.

## For the game seats
- Pass `{ what }` to `S.right` where the answer names a thing ("the clue", "the hundreds"); G-SKI does this in Cedar Peak next.
- Re-review after MUST 1-2: only lines 5 and 2 need a new look.
