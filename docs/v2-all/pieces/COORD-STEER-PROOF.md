# COORD lane 2: the River "steer by strokes" proof (separate from the board change)

Proof only, plain shapes, never linked from the Royal Road: `v2/app/lab/steer/index.html` on `claude/sharp-pasteur-fsa9zw`.
Owner of the decision: G-WATER (POOL P5 in `docs/v2-all/STATUS.md`). Not part of `COORD-ADOPT.patch`.

- **Why:** the River Run's move is "Tap the right number. The boat goes there." (`v2/app/games/river/game.js` 371): a choice, then the
  boat sails by itself. The rule: the move must be the math.
- **The move:** the boat starts at the start buoy; ◀ ▶ (arrow keys, A/D, or a swipe) move it one mark per stroke; "Drop anchor"
  (Space/Enter) is the answer. No answer choices. 6 items: 2 plain, then only 0/5/10/15/20 and the start show (count marks, do not read
  them); take-away rows left. `?n=int` = −10 to 10 (River chapter 5, int7a). `?debug=1` = measures panel.
- **Feedback:** a miss shows the hops rowed (orange, numbered) beside the hops asked (blue): "You rowed 4. Row 3." A second miss: it
  rows by itself counting each hop, and one like it comes back later. The same mistake kind twice gives that mistake's rule
  ("Count the hops, not the marks. The start is 0 hops.").
- **Measured** (Playwright, 3 full runs: 1366x768 keys, 390x844 taps, 1366 below zero; 2026-12-21): 0 page errors, no sideways scroll;
  input to first moving frame median 4-7 ms at 1366, 29 ms with phone touch; 9 presses 30 ms apart = 9 marks. Fixed after the
  first play: strokes dropped by a 3-deep queue, the boat drawn at 0 after anchoring, phone numbers 10-20 running together.
- **Not measured:** real students (clarity, repeat play), a real Chromebook, sound levels.
- **Reusable after the proof:** stroke-to-position with a chase render, hop arcs, the miss diagram, mistake kinds (one / way / count / none),
  the watch-me. Sound, saves and send-back come from `stage/game-kit.js` (GKIT.sameTwice) when it moves into a real game.
- **Next:** G-WATER tries it as a rope kind for int7a with the River's own art; a fresh review scores ingredient 11 "It teaches" 4+.
