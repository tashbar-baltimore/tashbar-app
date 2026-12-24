# CORE58-LOOK-W handoff (session_01DTZeS6fHAK3NWaT6FKnWgp, 2026-12-24)

| Field | Value |
|---|---|
| Seat | CORE58-LOOK-W (built and fixed none of the five) |
| Base | `claude/v2-all` b9d7aa37d |
| Ask | Fresh look (1366 and 390), teaching gate and `look.js add` for g2-words ws15 ws16, g6-words ws9 ws15, g7-words ws10 after POOL-BITE's text swaps |

**Play:** `G2ONLY=... G2SHOTS=<dir> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`: 10 plays FAILS 0 (1366 all right, 3 stars; 390 with misses, 2 stars). Local build in emulated Chromium, not a Chromebook and not the board channel. Lane checkouts need `git sparse-checkout add /art/sounds/sfx-launch.mp3 /art/sounds/sfx-land.mp3 /art/sounds/sfx-combo-1.mp3` first, or the build stops. `mistakes.js` 0 on all 5.

**Swaps (9ed8fa0f3), read for the skill:** g2 ws15 proofread passage "mue at you for a snack"; g2 ws16 gnat "a tiny bug that flies" (silent g); g6 ws15 riding / hiding, sliding (drop the e); g6 ws9 antidote "for the snake poison"; g7 ws10 white / quite, kite vs quiet, wit. All right.

**PASS, recorded:** g2-words ws15, g2-words ws16, g7-words ws10 (4/4/4/4, teaching pass).

**NOT recorded (needs-fix.json):** g6-words ws9 and ws15: at 390 the answer drawn on the picture is unreadable ('supervisor' in a spot 16% wide, 'noticeable' in 36%; about 10px boxes). 1366 is fine.

**Next:** MONDAY row FIX-ONSC-PHONE (shared fix in the stage's ON THE SCENE boxes, or widen each lesson's `scene.at`), then a fresh look at g6 ws9 ws15 by a session that did not fix them.

**Not regenerated:** LEDGER, passes and monday-batches: this partial lane checkout gives wrong staleness, so they wait for COORD's run on the full source.
