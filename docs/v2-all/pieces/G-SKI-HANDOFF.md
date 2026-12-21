# G-SKI HANDOFF: The Cedar Peak Cup, the math ski race (seat G-SKI, `docs/v2-all/MATH-FINISH-PROMPT.md`)

Session: session_01Ub8m75wP8Bo44KhBCJA47o · lock `claude/claim-math-finish-G-SKI` · updated 2026-12-20

## What it is
`v2/app/games/cedar-peak/`: a downhill race on Snowline's 3D slope (`../snowline/world.js`, now with an optional `pics` option; Snowline's
own pictures stay the default). Story: Cedar Peak needs a new Hatzalah ambulance; the Cup race raises the money; Coach Shimon trains you; the
Pine Ridge racer is the rival (the twist chase and the final stretch). The problem shows on a calm card; he skis the ONE right gate; the two
other gates are the real mistakes, each named by the judge (`mistake` key). A miss: one line naming the mistake, his gate crossed out by the
right one, and a place chart (hundreds, tens, ones; the place that matters lit). The same mistake on the same kind of problem twice in a run:
"Let us learn it again" (the lesson's steps and the picture) and a `half-teach` message to the lesson (for F-LOOP's F4); "Back to the lesson" there when opened from a lesson.

## Done
- Chapter 1, Lodge Run: 4 levels, one per lesson it took from The Builders' Yard: P1 g2-math/pv1, P2 pv2, P3 pv3, P4 pv4 (177 items, fixed seed).
- `half.js`: pv1-pv4 now open the Cup (`lv` P1-P4), and `cedar-peak` is in HALF.games. v2/tests/half.js follows pv1 into the Cup (passes). program.json / plan.js still say yard for pv1-pv4 (MAP wins); update them with the next program sync.
- `docs/v2-all/program/game-mistakes.js` reads the bank: clean (0 flags).
- `v2/tests/cedar-peak.js`: bank (every wrong gate a named mistake, its line at most 10 words, a chart), half.js lines, a 24-gate run at
  1366x768 with two same-kind misses to the end card, 4 gates at 390x844: all pass, 0 page errors.
- Looked at as a student (1366 and 390): title, story, gates, miss card, learn-it-again card, payoff, end card.
- Picture order SKI1 (14 pictures: racer, rival, coach, cup, ambulance, opening, map, payoffs) emailed 2026-12-20 (`docs/art-orders/SKI1.md`).

## Next step (exact)
1. Fresh review rev1 DONE (`docs/v2-gallery/reviews/ski-g1-rev1.json`): every ingredient 4 except graphics 3 (stand-ins) and 11 "It teaches" 3; pairs P1 4, P2 4, P3 3, P4 3; no wrong answers. FIXED after it: P4 across a hundred now has the no-trade gate (693 + 10 = 603, key `trade`); the 100-vs-10 lines are true; P3 misses say which number is bigger and why; the P1 worth line gives the reason; plain story words; P2 stack gate is 600103; the run climbs (plain kinds first). NEXT: a fresh re-score of 11 and the P3/P4 pairs (rev2). Still open from it: P3 is a 3-way sign pick where = is rarely right (think about a second P3 item kind: pick the bigger number of three).
2. Chapter 2 (Grade 2 add and subtract to 1,000: add1 sub1 add4 sub2 add2 add3, word1 word2), then Grade 3 (pv10k est1 est2 col3 mul3 rem3 word3), Grade 4 (mul5a-c div5a-b word5 pv5a-d add5 sub5 expr5), Grade 5 (mul6 div6a-b pv6a ord6 expr6 eq6). For each: generator with the lesson's numbers and its real mistakes, a miss line per mistake, a picture (the column / the chart), its half.js line, a MOODS key from Snowline's 12.
3. When SKI1 arrives: catalog rows, swap the stand-ins (`COACH`, `SKIER`, `CUP` in game.js, `pics` to createWorld), drop `.cp-rival` and `sledTint`, use `ski-map-course` in map().

## Decisions and why
- Fork of Snowline's game.js, not a shared engine refactor: Snowline is done (all 4s) and must not move; the slope (world.js) is shared, with defaults unchanged.
- Coach named Shimon, not Ezra: Reb Ezra is The Sky Bridges' guide.
- Levels: one per lesson, as the prompt says; items made from a fixed seed so the judge and the tests see the same item i.
- Compare gates are always `< = >` in that order (= right in 10 of 45).

## Open problems
- Graphics: stand-ins (Snowline's skier, Reb Nosson as Coach Shimon, a tinted skier as the rival, `sky-crest` as the Cup) until SKI1: graphics and story will score under 4 until then.
- Gear: only Racing wax (run 1); later runs bring the rest.

## How to run the checks
```
node docs/v2-all/program/game-mistakes.js cedar-peak -v
node v2/tests/cedar-peak.js          # SHOTS=<dir> saves a picture of each screen
node v2/tests/half.js
```
