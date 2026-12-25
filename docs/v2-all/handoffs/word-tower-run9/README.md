# Word Tower page 390, run 9 kit part 3 (job 160080220247), candidate f850da76a

**Verdict: a timing problem in the test, the same one 49bc1ab02 fixes. Saving and placement work correctly.**

**What the test does wrong.**
- The candidate still has the old `tests/lib/gametower.js` (blob 58be85db). It is the same as the parent of 49bc1ab02, so the fix was never taken in.
- The old test sleeps a fixed 480 ms and then taps 4 times. It never checks the game's own clock.
- The game starts its clock two animation frames after a question is shown (`src/GameCoreUI.html` line 314).

**How that becomes the run-9 failure.**
- When one of the first two easy-level answers is clocked under 400 ms, it does not count as at speed (`after()`, line 582).
- So the game rightly asks a third easy question.
- The old test's 4 fixed taps then end before the hard level (T1) gets its second wrong answer.
- Placement never ends, nothing is saved, no map appears, and the test crashes on reading the missing map.

**Reproduced here** with real Chromium on the real 1.0 kid page. `gtr.js` opens it the way `tests/run.js` does: same pretend server, same made-up boy.

| Run | Result |
|---|---|
| Old test, normal | passes at 1366 and 390 |
| Old test, first answer early at 390 only (sleep 120 for that tap) | **exactly the run-9 three:** map must show; got undefined; crashed on null innerText. 1366 passes. |
| Old test, slow paint (each frame 120, 160, 200, 250 or 600 ms late) | fails "got 2" or "got 3" at both sizes (run 6's form) |
| 49bc1ab02 test, slow paint 120, 200, 250, 600 ms, and normal | 0 fails, 2 ok |

49bc1ab02 applies cleanly to f850da76a. Its test waits for the game to be live and for its own clock to pass 520 ms, then checks that every answer was taken, that each was at speed, and the 4 saved answers and the map.

**Run it:**

```bash
RAF=250 node gtr.js <repo abs> gametower.js
```

Name a copy of the test in the last argument to run that copy instead.
