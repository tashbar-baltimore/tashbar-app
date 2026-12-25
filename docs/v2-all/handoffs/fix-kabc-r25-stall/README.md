# FIX-KABC-R25-STALL (run 8 shard 10, job 160012116155)

Exact `d5c93ce6c` on `claude/festive-wright-71rmhk-kabc-r25` (on candidate `fb7df0609`; one file, `v2/tests/k-abc-paths.js`, +12 -1). Patch: `KABC-R25-STALL.patch`.

**Cause (test, not the game).** `open()` aborts every outside request, so the voice server is never reached and each spoken line falls back to the device voice (`kit3d.js` audio.say). When the device voice never answers, as on GitHub's runners, each line waits its whole fallback timer (letters x 85 ms + 2.5 s). The walk plays the lesson's real door, without `fast=1`, so a full game is paced by those timers. k-read/r25#1 (u5 slide, a full play) then went past play()'s 240 s limit, and the test reported only the 30 s wait for `#end.on`.

**Evidence.**
- Run 8: the k-abc-paths shares ran 3.8 times slower on GitHub than here. Shard 1: 487 s there, 129 s here. Shard 11: 384 s there, 100 s here.
- At that rate, a game that takes about 60 s per size here lands right at the 240 s limit.
- With a silent device voice (`kpv.js`, MODE=slowvoice), the r25#1 door took 364 s here. With a normal local voice it took 124 s.
- The game was never stuck: in every local run it reached its end (ABC_DEBUG trace, 14 steps, 6 rounds).
- The proof 3 build was unchanged.

**Fix.**
- The walk adds a steady stand-in device voice to each page: a short pause (200 ms + 20 ms a letter), then "done", as a working voice does.
- When a game does not end, the walk now says where it stood: `[game play round 1 step 1, 42 s]`. A forced 8 s limit shows this message.
- Unchanged: the doors, the games, every move, play()'s 240 s limit, the 30 s end wait, and every check.

**Results here (patched).**

| Case | Time | Fails |
|---|---|---|
| r25#1, silent voice, before the fix | 364 s | |
| r25#1, silent voice, after the fix | 161 s | |
| Shard 10 share, silent voice | 262 s | 0 |
| Shard 10 share, normal voice | 259 s | 0 |
| Shard 8 share with `returning`, silent voice | 132 s | 0 |
| Shard 8 share with `returning`, normal voice | 132 s | 0 |

Runs now take the same time whatever the machine's voice does.

**Run it:**

```bash
KPATHONLY='k-read/r25#1' MODE=slowvoice node kpv.js <abs>/v2/tests/k-abc-paths.js
```

`kp.js` is the plain runner.

**For.** G-KABC owner 03 (session_0185JPkz) and COORD. A fresh reviewer is needed; I do not self-pass.
