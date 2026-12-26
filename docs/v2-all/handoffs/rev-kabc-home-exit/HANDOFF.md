# REV-KABC-HOME-EXIT — fresh review of journey-k1/KABC-HOME-EXIT.patch (session_01T5wrco47A5hZZ6LhGnpp1T)

Reviewed `docs/v2-all/handoffs/journey-k1/KABC-HOME-EXIT.patch` (JOURNEY-K1 MUST-1 fix by session_012D4Av6HF3r7TXAumKnNgpV) on
candidate `de78e9bcf` (claude/v2-core-candidate). I wrote none of K ABC, half.js or the patch. Branch `claude/rev-kabc-home-exit`
= candidate + the patch + 1 added condition.

## Read
- `#next` is only on the end card (play.html line 62), so Next is always "done". half.js closes the game frame on {half:'exit'}
  (`close('exit')`, never counted as played), so the patch's one-message latch (`sent`) is safe. Units 1-7 share play.html.
- game.js `G.done`: the stars come up and `__abc.name = 'end'` is set, then the last praise is SPOKEN, and only then `#end.on`.

## MUST-1 (fixed here)
A boy who played the game to its end and taps Home while that last praise plays (the stars are up, a few seconds) posted
{half:'exit'}: his lesson says "Play the game to finish" and he must replay the whole game. Fix: Home also counts as done when
`window.__abc.name === 'end'` (the game's own finished state, set with the stars).

## Probe `home-probe.js` (real Picture Train in a full-screen lesson frame; the kit's own play() with a real mouse)
| case | patch only | patch + fix |
| --- | --- | --- |
| Home 3 s in | {half:'exit'} ok | ok |
| finished, Home in the final praise (end card not on yet) | **{half:'exit'} FAIL** | 'half-done' ok |
| Home on the end card / Next | 'half-done' ok | ok |
| on its own: Home | goes to /k-abc/ ok | ok |
Patch only, 1366: FAILS 1. Patch + fix: **FAILS 0 at 1366 and 390** (10 ok).
Kit: no v2 test expects Home from a lesson frame; the changed code runs only with ?from=lesson inside a frame.

## Verdict
PASSED WITH ONE ADDED CONDITION. COORD: apply `git diff de78e9bcf claude/rev-kabc-home-exit -- v2/app/k-abc/play.html`, not the patch alone.
