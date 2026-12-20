# Math seat M1 HANDOFF (Math K-2 lessons)
Seat taken 2026-12-20 by session_01WBvMWzA3VnZy6ERdhw9c1x, lock `claude/claim-math-M1`, work on `claude/v2-all`.
Takes over the Level K Math part of K1M (`docs/v2-all/K1-MOVE.md`, quiet since 2026-12-18 18:18).

## The 10 Kindergarten lessons that failed (2026-12-20)
- 8 had no independent review: count10, num05, num610, order10, more10, parts5, sort, kreview (audit.py "none yet").
- 2 failed mistakes.js: miss (M3e, gap answer always the middle number), where (M7c, 'between' always the longest).

## Done
- miss: gap slips now one each side, or two on one side (never always the middle). where: even-length arrow labels.
- say10, count10: warm-up line "One row of 4" (K1M-B note: the ten frame shows one row of four).
- mistakes.js g0-math: 0 found. g2-math-pv.js on miss, where, say10, count10: 0 FAILS (1366 and 390).

- Fresh review K1M-C (`docs/v2-gallery/reviews/k1m-c-m1.json`): 8 Pass, 2 Fail (count10 hop past 10; kreview oops had two right choices). Both fixed, plus notes: run line no '0 and 8 more' (pv.js, CHANGES), 'the biggest' not 'the most', 'How many more make 5?', order10 'Smallest first.'. Needs a re-look of count10 + kreview (K1M-D).
- Grade 1 missing lesson built: `g1-math/frev` (add and take away review, her book 1.4; pick a fast way; sukkah paper chain; game half Sky Bridges C1,A2,A3,A5,A7,S2). 0 FAILS at 1366, mistakes.js 0, half.js ok. Review with K1M-D.
- Score-3 notes left (not blocking): more10 tray gaps (long still often = most), oneMore start; where grid uses dots not the Hop/jam pictures; parts5 run line.

- Grade 2 missing lesson built: `g2-math/cap1` (cups, pints, quarts; pounds and kilograms; Zeidy's shul kitchen, the Kiddush urn; library pictures only). 0 FAILS at 1366 and 390 with misses; mistakes.js 0; screens looked at (jar pictures enlarged, oops choices one-right). Game half: none yet, asked M5 (LANES M1-ASK-M5). On /all/ and program.json (MATH.MEAS.L03.05).

- Fresh review K1M-D (`docs/v2-gallery/reviews/k1m-d-m1.json`): cap1 Pass, count10 and kreview re-looks Pass; frev Fail (2 wrong: 3 + 3 / 3 + 4 doubles where count on also fits; oops 12 − 6 = 6 where Eli is right). Both fixed (doubles from 4; answer never equals the number taken), plus: adding items offer only adding ways. cap1 notes done: glass / bottle / pitcher pictures, '1 quart is', big2 no longer gives 24, warm-up shows the two strips. Replayed 1366 and 390, 0 FAILS; screens looked at.
- K Numbers as game halves: g0-math/parts -> Unit 9 Shake and Spill to Ten (shake9), which -> Unit 12 Story builder (story12), next -> Unit 13 Path race to 20 (race13) (half.js, ladder.js, program.json). Units 10, 11, 14 stops stay the play behind the Yard rungs (ten, join, take, tens keep their Yard K3-K5 halves; M3's game). miss (K-M17) and more (K-M18): no K Numbers stop fits (chart14 is 21-100): left for M6.

## MATH SEAT M1: K-2 lessons (session_01WBvMWzA3VnZy6ERdhw9c1x, 2026-12-20)
**All 76 K-2 math lessons meet every rule. One piece still waits: cap1 has no game half yet (asked of seat M5). So the seat is not marked DONE.**
- **Rules check** (`audit.py` on a fresh run of all 76 pages, g0-math 25, g1-math 27, g2-math 24): **76 of 76 meet every rule**, including the independent review. `mistakes.js g0-math g1-math g2-math`: **0 found** (78 lessons). The baseline drops 12 lessons: miss, where, coins, eqs, takt, ten, fact1, fact2, len2, num2, pv3, share0.
- **Played** (`g2-math-pv.js`): every changed or new lesson reaches Done at 1366 (3 stars) and at 390 with misses, **0 FAILS**. A whole-K-2 run turned up one robot fault (sub2, trading across a zero: the robot took away before trading). The robot is fixed and sub2 now passes.
- **Screens looked at:** frev (hook, teach, we1, big, oops, done), cap1 at 1366 and 390 (hook, teach 1-3, who's right, practice, big, oops, done). Fixed after looking: cap1's jar pictures were too small, and an oops choice was true but beside the point.
- **Fresh reviews (agents that built none of it):**

| Review | Lessons | Result |
|---|---|---|
| `k1m-c-m1.json` | count10, num05, num610, order10, more10, parts5, sort, kreview, miss, where | 8 Pass; count10 and kreview had 1 wrong answer each, both fixed |
| `k1m-d-m1.json` | frev (new), cap1 (new), count10 + kreview re-looks | cap1 Pass (lowest 3), re-looks Pass; frev had 2 wrong answers, both fixed |
| `k1m-e-m1.json` | frev re-look | Pass, lowest 3, no wrong answers; its 2 notes done |
| `m1-relook-g12.json` | coins, eqs, takt, ten, fact1, fact2, len2, num2, share0 (changed so answers vary) | all Pass (changed items), no wrong answers; notes done |

- **New lessons:** `g1-math/frev` (Grade 1 add and take away review, her book 1.4: pick a fast way; game half The Sky Bridges C1, A2, A3, A5, A7, S2). `g2-math/cap1` (Grade 2 cups, pints and quarts, and pounds and kilograms; MATH.MEAS.L03.05; game half: **none yet**, asked of M5 in LANES M1-ASK-M5).
- **K Numbers as game halves:** parts → Unit 9 Shake and Spill to Ten; which → Unit 12 Story builder; next → Unit 13 Path race to 20; kreview → Unit 15 Graduation; K-M1..K-M8 → Units 1-8 (already in place). Units 10, 11 and 14 play behind the Yard rungs (ten, join, take, tens keep Yard K3-K5). K lessons miss and more to 20 have no K Numbers stop that fits; they are left for M6.
- **Score-3 notes left (not blocking):** more10 tray gaps, where (dots, not the Hop and jam pictures), parts5 run line, cap1 (pictures, big moment), count10 frame stops at n.

## Next step
1. When M5 adds a Market Street level for cups, pints and quarts: add its HALF.map line for cap1, set `game` in program.json, check `node v2/tests/half.js`. Then write MATH SEAT M1 DONE.
2. Meanwhile: take over another math seat that is not done (STATUS F).

## How to run the checks
- `node docs/v2-all/program/mistakes.js g0-math`
- `STDAUDIT=/tmp/a.json STDAUDIT_FAST=1 G2ONLY=g0-math/<id>,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` then `python3 docs/v2-all/program/audit.py /tmp/a.json`

## 2026-12-20 (later): HoS rules and the next steps
- New rules, in CLAUDE.md, LESSON-STAGE.md, both builder prompts, STANDARD.md: **Plain words, every word** (check W1) and **Khan Academy level, meaningful, never boring, IRONCLAD, with judgment** (check S1: a scene that grows and 2 acts in 3, or `look: { why }`; reviewer "feel" score under 4 fails). All 572 engine lessons are on the S1 list in mistakes-baseline.json (may only shrink).
- g1-math/frev rebuilt in plain words (ten frame, hops, take away; no "fast way"). Private play page for the HoS: https://claude.ai/artifact/X144h7hT3Ztwt7brLyVJRo. HoS verdict: still plain and boring.
- pv.js: nline items now carry it.n (Done summaries no longer show "undefined").
- NEXT, in order:
  1. Art order for frev's scene (docs/art-orders/QUEUE.md): an empty sukkah wide scene; paper chain links (red, green) as cut-outs on transparent backgrounds; the chain hanging, short and long. Reuse g1-sukkah-p2 meanwhile.
  2. Scene mode in the stage (pv.js): `PV.run({ scene: { pic, grows } })` keeps the scene as the middle of every screen; a `scene` item kind where he drags pieces onto it; the grower is drawn inside the scene. Build frev on it as the sample; HoS plays it before any other lesson changes.
  3. W1 plain-words fixes still open: g0 teen; g1 dbl, half, miss; g2 fact1, fact2; g3 div3, div4; g6 prop7 (bring each up to the new bar in the same pass).
  4. Fresh review of frev after 2.
- 2026-12-20 later: F3 (teach it again, set C) is in the engine. Seat M2 built scene mode (PV.run({ scene })) and the frev sample with the short try and the real M1-FREV-SCENE pictures (arrived); M1's duplicate scene code was dropped in the merge, M1 kept the `it.draw` hook. Play page updated (same link). NEXT for M1: the 9 plain-words (W1) lessons, each brought up to the new bar in the same pass (scene mode, short try where a game follows): g0 teen; g1 dbl, half, miss; g2 fact1, fact2; g3 div3, div4; g6 prop7. Check with M2 in STATUS.md first so two seats never take the same lesson again.
