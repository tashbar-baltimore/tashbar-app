# RD1-FIX handoff (Reading Grade 1)

| Field | Value |
|---|---|
| Seat / session | RD1-FIX, session_01BjE2DazPzcNBJ2wW6WWjL6 (took RD-CORE's Grade 1 rows 2026-12-22 14:30 UTC; RD-CORE quiet since 03:08) |
| Lock / work branch | `claude/claim-rd1` / `claude/sleepy-cori-85bzkf` (base fa9e787 of claude/v2-all) |
| HoS ask | "Complete ... reading. Teach clearly, ... eliminate busywork and connect each skill to meaningful gameplay." |
| Files I own | `v2/app/reading/r1-3.js`, `r1-4.js`, `t0002.js`, `t0002.html` |
| Shared files touched (one line each) | `games/half.js` (reading/t0002 -> Snowline WS.G1.U11), `v2/tests/g2-math-pv.js` (robot list + t0002), `program/choices.js` + `program/rd-read.js` (read RDU pages; before, every rd-unit page was "could not read") |

## Done
- **r1-4**: rule 12 fixed (4 cards on all 5 tap-the-part items). Rules: meets every rule (its review rd-build-2a was already passing). Robot Done 1366 + 390.
- **r1-3**: review rd16-fresh (lowest 1, a wrong answer) and fresh review 2 (`reviews/rd1-fix-fresh.json`, Fix first) musts done: a real 6-word bank shown on every bank screen and every key in it; Together follows each Watch me; bank words in every check set (3 fill-ins + 3 taps with the bank shown); no answer in the ask; "Send the mom off: that is the mitzvah. Then we may take an egg."; present tense. Unused long-shape data (big/oops/mixed: the lean maker never shows them) removed.
- **T-0002 BUILT** as `reading/t0002` on the reading maker (by hand: rr2stage.js has no sound-it-out kind; do not regenerate): The Cake Mistake, all 8 library pages (g1-cake-p1..p8), quiet e teaching (cap/cape; mix/wide; bite/fine), Try on the book, check with new words. Game half: Snowline G1 U11 (The Word Tower skips T-0002 on purpose).
- Checks at 532762a: `mistakes.js` 0 on r1-3, r1-4, t0002; `rd-read.js` only the builds line words; `choices.js` clean (exit 0; was 1); robot Done at 1366 and 390 on all three.

## Review
- `reviews/rd1-fix-fresh2.json` (fresh agent, not the builder; supersedes rd1-fix-fresh and rd16-fresh): review 3 at 94b958e: **r1-3 Ships** (lowest 3), **t0002 Ships** (lowest 3), 0 wrong answers, no musts. Audit: r1-3, r1-4, t0002 meet every rule.
- Open shoulds: r1-3 L1 "Which bank word is in it?" is letter matching; check set 2 repeats two bank taps; dove picture in a bush vs tree; t0002 hook says "read a book" but he reads it in parts; warm-ups say "long a"; tap screens show the last page picture (maker).

## Next / waiting on
- MON/LEDGER: merge this branch into claude/v2-all, regenerate the ledger (mk.py maps T-0002 to /reading/t0002.html), run audit on t0002.
- A person look at 1366 and phone (all three).
- Not mine, seen: `v2/tests/half.js` fails on g0-math/miss ("On to K Numbers", want Finish): MK-FIX.
- Should (not done): r1-3 L1 "Which bank word is in it?" items can be done by matching letters; shared maker drops an opening quote mark on tap screens (rd-unit/gr-unit owners).

## Run the checks
```
node docs/v2-all/program/mistakes.js reading/r1-3 reading/r1-4 reading/t0002 -v
node docs/v2-all/program/rd-read.js reading/r1-3 reading/r1-4 reading/t0002
node docs/v2-all/program/choices.js -v | grep -A3 'r1-\|t0002'
G2ONLY=reading/r1-3,reading/r1-4,reading/t0002 STDAUDIT=/tmp/aud.json node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
```

## Overlap with RD12-FIX (2026-12-22)
RD12-FIX (session_01CJTs1fjDA4DPEqJgaU7aDy) edited r1-3 and r1-4 on v2-all at 13:58 (5dbfb0548), while this seat had them claimed. The merge keeps this seat's versions: they answer every review (rd16, rd1-fix-fresh, rd1-fix-fresh2 review 3 ships), and r1-4 keeps its taps (4 cards) where 5dbfb0548 made them plain choices. Everything else from v2-all is kept. After the merge: mistakes 0, choices 0, robot Done 1366 + 390 on all three.
