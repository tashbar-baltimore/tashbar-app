# MONDAY-COLD-OLDER-1: three older boys start cold, real input, money off. All 3 FAILS 0. 2 SHOULD (Word Tower), 1 SHOULD (Switch Yard), NITs

Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c. Candidate `d3aa60cd8`. Evidence only.
- **Server:** real server code (runtime + fakefs), a made-up teacher signs up made-up boys (V2B_TEST_BOYS), money OFF.
- **Script:** `cold.js` = JOURNEY-B2B-GAMES journey-b2b.js with real input. The header and play() say how.
- **Input:**
  - Sign-in code typed on the keyboard; desk tile clicked, or tapped for the phone boy.
  - **Lesson:** the kit's lesson robot, with misses on (1 practice miss, 2 check misses), 900 ms "slow reader" before every press, real `frame.click` or `frame.tap`.
  - **Game:** real mouse clicks, real finger taps (`touchscreen.tap`) or real keys on the real controls. The game's hook is only READ, to know which control is right. One wrong answer on purpose; then 12 s idle, the card's sound button, then the right answer. Every press first checks the control is on top (`elementFromPoint`).
- Screenshots: 8 per boy, kept with the reviewer (no screenshots are stored in the project).

| boy | lesson → game | input | lesson | game | server | desk / fresh sign-in |
|---|---|---|---|---|---|---|
| G5 Elchanan (made-up) | g5-math/pv6a → Builders' Yard (M7) | 1366 mouse + keys (typed slip, + / − pegs) | 181 clicks, 216 s, done | to its end in 143 s, 21 answers, 0 blocked | v2LessonStart, v2LessonSave, v2bFinished; 1 game save, 0 refused | Math → mul6, both |
| G6 Binyamin (made-up) | grammar/g6-1 → Switch Yard | 390 finger taps | 144 taps, 163 s, done | to its end in 121 s, 13 answers, 0 blocked | the same; 14 game saves, 0 refused | Grammar → g6-2, both |
| G7 Zalman (made-up) | reading/r7-1 → Word Tower | 1366 mouse | 109 clicks, 122 s, done | to its end in 73 s, 17 answers, 0 blocked | the same; 8 game saves, 0 refused | Reading → r7-2, both |

0 page errors in all three runs (run-pv6a.txt, run-g6-1b.txt, run-r7-1b.txt; detail in */detail.json).

## The miss and the slow reader, as he sees it
- **Yard (G5):** he typed 3000003 for 3 × 10⁶.
  - The bar says (and the voice reads) "Times 1,000,000: six zeros on. 3,000,000." + Got it. Clear, and it teaches.
  - After 12 s idle: nothing is said. The card's 🔊 reads "What is fifty-two times ten to the fourth?" (the next item). Right answer accepted.
- **Switch Yard (G6, 390):** he tapped Statement for "Is the paper ready".
  - The card shows and the voice reads "Is comes first. It asks. Question. It goes to Question." The levers go dim, then **Next car**. Clear.
  - No replay button on the card (see S3).
- **Word Tower (G7):** he tapped "to send out" for import (1st run: the word "The" for "port means carry").
  - The bar says only "That lantern / That word does not answer it. Try again." + How to do it.
  - The card's 🔊 (Hear it again) reads the passage and the question. Right answer accepted.

## Findings (owners per the games board)
- **S1 (SHOULD, Word Tower owner): a miss does not say why.** The line is the same for every wrong choice (game.js 440). TEACH-PRACTICE-DEEPEN asks that "a wrong answer shows why". Compare Yard and Switch Yard, which name the rule and the right answer.
- **S2 (SHOULD, Word Tower owner): four messages at once at a miss (1366):**
  - "Look again!" (the helpers)
  - "Read it again. Then try again." (lower left)
  - "Bump! Steer around the rocks." (the boat keeps hitting rocks while he reads, since he cannot steer and read at the same time)
  - the miss bar

  The rule is one short line per screen.
- **S3 (SHOULD, Switch Yard owner): no "hear it again" on the card.** The sentence is read once at the start. At 390 the only 🔊 is the sound on/off switch. Yard (#hear) and Word Tower (.wt-say) have one.
- **N1 (NIT, Switch Yard):** Brake / Go / "Hold Go" / "Set the points" sit next to the 4 answer buttons. He finished without Go, so they are optional, but "Hold Go" reads like a step he must do.
- **N2 (known, G57 F3, F-LOOP):** the desk calls `v2Comeback`; the candidate server lacks it (caught; the 2- and 4-week comeback is not on the candidate).
- **N3 (note):** in all three games, 12 s idle says nothing. That is fine for Grades 5-7.
- **Not checked:** a real Chromebook. The phone boy's code was typed by keyboard. Lesson-screen clarity at each miss was not read screen by screen (the robot played those).

## My own driver errors (fixed; not game defects)
1. Yard op 'sum' (left-over story) is built with + / − pegs, not typed. My first run typed and stuck 25 min (run1-driver-bug.txt). yd.js shows 11 of 11 typed items accepted.
2. Word Tower: my first run tapped the sound on/off switch instead of the card's 🔊.
3. Switch Yard: my driver did not know Next car.
