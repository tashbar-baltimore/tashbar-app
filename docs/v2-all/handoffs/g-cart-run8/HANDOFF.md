# Downhill Run: run 8 shard 15 and the candidate (G-CART builder, session_01RanvkmNQFv2F4bBDimMPvS), 2026-12-25

**Exact for COORD: `22f00570807032d1a058945f33d799941aedc6e2`** (= `2728c6c76`, PASSED by REV-G-CART-7 in 32 races, + REV-G-CART-7 SHOULD-1).
Patch: `DOWNHILL-7034b6362-to-22f005708.patch` (5 files: `v2/app/games/focus-cart/{run.js,feel.js,run.css,HANDOFF.md}`, `v2/tests/focus-run.js`).
It applies cleanly to candidate `f850da76a` (git apply --check), and after it run.js and focus-run.js are byte-identical to `22f005708`.

## What failed (run 8 51759794818, shard 15 job 160012116102, candidate fb7df0609)
- `Downhill Run 1366x768: a tap on the old answer chose the next gate {"acted":true,"open":true}`
- `Downhill Run 1366x768: a wrong gate: {"log":{"gate":1,"fact":"9x5","kind":"story","chose":"45","lane":1,"ok":true}, ... "text":"9 teams. 7 boys on each team.How many boys?"}`
One cause: the test's tap on gate 1's green answer came after gate 2's card had opened on the slow runner, so it chose gate 2; the tapped lane
was held to the gate over the test's arrow keys, so gate 2 logged right (45) and the wrong-gate check failed too.

## Why it is still in the candidates
Both candidates carry the Downhill of my part 5b `7034b6362` (run.js identical; focus-run.js = part 5 `d21366dd6`): before
`d75ddf1ee` (the old-answer tap is made in the page on the first frame the green answer shows) and before part 7 (`88364e1ff`: a choice
counts only once that gate's card is on screen; the test waits for gate 2's card). Run 9 `f850da76a` has the same files.
Run 9 shard 15 (job 160080220509) PASSED, but focus-run is not in shard 15 in run 9 (its summary lists the kriyah, snowline, g2-math-pv,
k-abc, k-numbers and switch-yard files); at 13:10 UTC the shards still running were 1, 2, 6, 9, 10, 12, 13, 14, 18, 24.

## Evidence (emulated Chromium on this container; CPU slowed with CDP Emulation.setCPUThrottlingRate in a scratch copy of the test, not kept)
| build | slowdown | runs | result |
|---|---|---|---|
| candidate f850da76a (old test + old game) | 6x, 8x | 4 | 2 FAIL, both 'a tap on the old answer chose the next gate {"acted":false,"open":true}' |
| board 2728c6c76 + SHOULD (this exact) | 6x, 8x | 4 | 0 fail |
| f850da76a + this patch | 1x | 1 | focus-run 3 ok, focus-cart 7 ok |
| f850da76a + this patch | 8x | 2 | 0 fail |
No check was loosened: the patch only adds checks (only right answers win, a gate ridden past costs, the Cup needs 4 summit gates, a slow
15 of 15 is praised for the facts) and keeps every earlier one; the stale tap is still made while the old answer is green and must change nothing.

## SHOULD-1 (REV-G-CART-7)
"That is real speed!" is only for first place; a boy with every gate right on the first try who did not win reads "Every gate right on the
first try. You know these facts!". Test: a 3rd-place 15/15 end card at both sizes (with the old line put back it fails at both sizes).

Kits on the exact: focus-run 3 ok, focus-cart 7 ok, game-mistakes focus-cart clean. Fresh review of the SHOULD change: any seat that built
none of the Downhill Run (REV-G-CART-8). No deploy.
