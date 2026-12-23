# POOL-CHK-WS67 handoff (session_016N866vDcoutLXghqmEwMXf, 2026-12-23)

| Field | Value |
|---|---|
| Seat / session | POOL-CHK-WS67 / session_016N866vDcoutLXghqmEwMXf |
| Lock branch | `claude/claim-pool-chk-ws67` (work branch `claude/epic-rubin-5xpwoy`) |
| Base of claude/v2-all | 6c16eba58 |
| Ask (Meir 12:56 AM ET) | Rules check and robot play at both sizes, then the look, for g6 ws9 ws10 ws11 ws14, g7 ws8 |
| Files I changed | `v2/app/g2-words/ws-unit.js` (sortItem only), `docs/v2-all/program/play.json` (5 rows) |

## Done
- Rules check (audit.py, STDAUDIT run): all 5 meet every rule, before and after the fix (772/772).
- Robot play (v2/tests/g2-math-pv.js, G2ONLY): 10 plays, FAILS 0, at 1366 (all right) and 390 (with misses), before and after the fix. play.json rows at 3100cddf1.
- Look as a boy (every screen captured at 1366 and 390): teaching is clear (Watch me lists the steps plainly, e.g. "inter + section: intersection. Where roads cross."), warm-up uses last unit's words, check spells a word in a new sentence.
- **Found and fixed (shared cause, 4 of 5 lessons and many more):** in the on-picture sort, piles are 9.5-15% of the picture wide, so a sorted word was cut or ran into the next pile: g6 ws9 "interstat", "superviso"; g6 ws14 "excitem", "electric"; g7 ws8 "composit", "popula"; on a phone g6 ws11 "outrag". 100 Word Study lessons use on-picture piles. Fix in `ws-unit.js` sortItem: the stage reads `places` when it draws the sort; the getter measures every pile's label and words at that screen size and keeps the piles on the picture only when all fit, else the piles sit under the picture at full size. g6 ws10 (wide piles on the table) keeps its piles on the picture.

## Not done / next
- **Look records:** I changed the shared Word Study engine, so I am now a builder of what these 5 show; a second person looks at 1366 and 390 and records with `look.js add` (the old looks by session_01DTZeSAPqb1TExNZCfAHQRR at 886c02da7 predate this fix).
- **Replay of all 179 Word Study lessons on the fix (g1-g8 words, k words): 358 plays at 1366 and 390, FAILS 0** (3 shards, finished 2026-12-23 07:15 UTC).
- For the WS builders (optional, picture): lessons whose piles now drop under the picture could get wider places in the art (2 rows over a floor or wall) to stay in the scene.

## Checks
```
STDAUDIT=/tmp/aud.json STDAUDIT_FAST=1 G2ONLY=g6-words/ws9,... node <runner> v2/tests/g2-math-pv.js && python3 docs/v2-all/program/audit.py /tmp/aud.json
G2ONLY=g6-words/ws9,... node <runner> v2/tests/g2-math-pv.js     # runner: launches chromium, calls the test, prints fails
```
