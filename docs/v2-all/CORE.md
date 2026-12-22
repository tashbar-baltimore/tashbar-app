# The Monday core: what is left (finish 2026-12-28)

Written by `node docs/v2-all/program/core.js` from the shared build `claude/v2-all` at **dac1f3fd5** (2026-12-22 02:35 UTC). **Do not edit by hand:** fix the lesson, run the checks, run it again. Owners and reviewers: `program/core-batches.json` (change a seat there; the next builder resumes the row, not the old chat).

**What each word means.** build = not built yet · fix = fails a rule or the robot play · connect game = no game half · verify = its pass is not on this build (never played, or it, its game level or the shared engine changed since) · **PASS (kept)** = rules met, fresh review none below 3, game half, robot play at 1366 and 390 on a build unchanged since: waits only for the final look. A robot pass is evidence, not the final yes: nothing is called done before the end-to-end run on the three Chromebooks with fictional accounts, and nothing goes live without Meir's approval.

**Dates.** Build, fix and connect game by 2026-12-25 · every batch ready for final review by 2026-12-26 · Dec 27 fixes and replays · Dec 28 end to end on the three Chromebooks.

## Totals (required subjects)

| Subject | Grade | Rungs | build | fix | connect game | verify | PASS (kept) | Owner | Reviewer | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| Math | K | 23 |  | 2 |  | 21 |  | L-K1 | L-23 | 2026-12-25 (review 2026-12-26) |
| Math | 1 | 26 |  |  |  | 26 |  | L-K1 | L-23 | 2026-12-26 |
| Math | 2 | 28 |  |  |  | 28 |  | L-23 | L-K1 | 2026-12-26 |
| Math | 3 | 29 |  | 15 | 1 | 13 |  | L-23 | L-K1 | 2026-12-25 (review 2026-12-26) |
| Math | 4 | 29 |  | 17 |  | 12 |  | L-45 (and its split seats L-45-*) | L-68 | 2026-12-25 (review 2026-12-26) |
| Math | 5 | 14 |  | 11 |  | 3 |  | L-45 (and its split seats L-45-*) | L-68 | 2026-12-25 (review 2026-12-26) |
| Math | 6 | 17 |  | 5 |  | 12 |  | L-68 | L-45 | 2026-12-25 (review 2026-12-26) |
| Math | 7 | 13 |  | 3 |  | 10 |  | L-68 | L-45 | 2026-12-25 (review 2026-12-26) |
| Math | 8 | 17 |  | 10 |  | 7 |  | L-68 | L-45 | 2026-12-25 (review 2026-12-26) |
| Word Study and Spelling | K | 46 |  |  |  | 46 |  | WS1 | WS7 | 2026-12-26 |
| Word Study and Spelling | 1 | 23 |  |  |  | 23 |  | WS1 | WS7 | 2026-12-26 |
| Word Study and Spelling | 2 | 30 |  |  |  | 30 |  | WS2 | WS4 | 2026-12-26 |
| Word Study and Spelling | 3 | 28 |  |  |  | 28 |  | WS3 | WS5 | 2026-12-26 |
| Word Study and Spelling | 4 | 28 |  |  |  | 28 |  | WS4 | WS3 | 2026-12-26 |
| Word Study and Spelling | 5 | 28 |  | 14 |  | 14 |  | WS5 | WS6 | 2026-12-25 (review 2026-12-26) |
| Word Study and Spelling | 6 | 16 |  |  |  | 16 |  | WS6 | WS5 | 2026-12-26 |
| Word Study and Spelling | 7 | 14 |  | 9 |  | 5 |  | WS6 | WS5 | 2026-12-25 (review 2026-12-26) |
| Word Study and Spelling | 8 | 12 |  |  |  | 12 |  | WS6 | WS5 | 2026-12-26 |
| Grammar, capitals and punctuation | 2 | 33 |  | 33 |  |  |  | GR-A | GR-B | 2026-12-25 (review 2026-12-26) |
| Grammar, capitals and punctuation | 3 | 72 |  | 72 |  |  |  | GR-A | GR-B | 2026-12-25 (review 2026-12-26) |
| Grammar, capitals and punctuation | 4 | 40 |  | 40 |  |  |  | GR-A | GR-B | 2026-12-25 (review 2026-12-26) |
| Grammar, capitals and punctuation | 5 | 68 | 38 | 30 |  |  |  | GR-B | GR-A | 2026-12-25 (review 2026-12-26) |
| Grammar, capitals and punctuation | 6 | 40 |  | 40 |  |  |  | GR-A | GR-B | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 1 | 6 | 3 |  |  | 3 |  | RD-CORE | WS1 | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 2 | 12 | 12 |  |  |  |  | RD-CORE | WS2 | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 3 | 16 | 11 | 5 |  |  |  | RD-CORE | WS3 | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 4 | 17 | 9 | 8 |  |  |  | RD-CORE | WS4 | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 5 | 14 | 14 |  |  |  |  | RD-CORE | WS5 | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 6 | 13 | 7 | 6 |  |  |  | RD-CORE | WS6 | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 7 | 12 | 12 |  |  |  |  | RD-CORE | WS6 | 2026-12-25 (review 2026-12-26) |
| Reading comprehension | 8 | 12 | 12 |  |  |  |  | RD-CORE | WS6 | 2026-12-25 (review 2026-12-26) |
| **All** | | **776** | **118** | **320** | **1** | **337** | **0** | | | |

## Not in the Monday core (listed, not dropped)

| Subject | Rungs | Why |
|---|---|---|
| Writing | 2 | no seat; after reading in the HoS order (decision 4). HOS QUESTION: confirm it is not needed for Monday. |
| Science (Niflaos HaBorei) | 1 | no lessons yet; not in the HoS order for lessons. HOS QUESTION: confirm it is not needed for Monday. |
| History and geography | 1 | no lessons yet; not in the HoS order for lessons. HOS QUESTION: confirm it is not needed for Monday. |
| Financial literacy | 1 | no lessons yet; the new money system comes first. HOS QUESTION: confirm it is not needed for Monday. |

## Math, Kindergarten (23 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g0-math/miss` | MATH.NUM.L01.06 | **fix** | MISTAKES S1 |  |
| `g0-math/more` | MATH.NUM.L01.04 | **fix** | MISTAKES S1 |  |
| `g0-math/look5` | MATH.NUM.L01.01 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Peek |
| `g0-math/say10` | MATH.NUM.L01.06 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Count and jump |
| `g0-math/count10` | MATH.NUM.L01.02 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Give me |
| `g0-math/num05` | MATH.NUM.L01.03 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Match the number |
| `g0-math/num610` | MATH.NUM.L01.03 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Bead push |
| `g0-math/order10` | MATH.NUM.L01.06 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Path race |
| `g0-math/more10` | MATH.NUM.L01.04 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: More or less |
| `g0-math/parts5` | MATH.OPS.L01.03 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Shake and Spill |
| `g0-math/sort` | MATH.STAT.L01.01 | **verify** | passed at dca802540 but changed since: the shared engine | K Shapes: Clean-up boxes |
| `g0-math/kreview` | MATH.NUM.L01.03 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Graduation |
| `g0-math/teen` | MATH.NUM.L01.03 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard |
| `g0-math/next` | MATH.NUM.L01.06 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Path race to 20 |
| `g0-math/join` | MATH.OPS.L01.02 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard K6 |
| `g0-math/take` | MATH.OPS.L01.02 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard K7 |
| `g0-math/parts` | MATH.OPS.L01.03 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Shake and Spill to Ten |
| `g0-math/ten` | MATH.OPS.L01.04 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard |
| `g0-math/tens` | MATH.NUM.L01.05 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard |
| `g0-math/which` | MATH.OPS.L01.01 | **verify** | passed at dca802540 but changed since: the shared engine | K Numbers: Story builder |
| `g0-math/long` | MATH.MEAS.L01.01 | **verify** | passed at dca802540 but changed since: the shared engine | Market Street |
| `g0-math/where` | MATH.GEO.L01.02 | **verify** | passed at dca802540 but changed since: the shared engine | Market Street |
| `g0-math/count` | MATH.NUM.L01.02 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard K1,K8,K2 |

## Math, Grade 1 (26 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g1-math/add1` | MATH.OPS.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g1-math/addsub` | MATH.OPS.L02.02 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g1-math/count20` | MATH.NUM.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard K2 |
| `g1-math/tens1` | MATH.NUM.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard K5 |
| `g1-math/tens2` | MATH.PV.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard A2 |
| `g1-math/tens3` | MATH.PV.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard A3 |
| `g1-math/tens4` | MATH.PV.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard A4 |
| `g1-math/addt` | MATH.OPS.L02.10 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard |
| `g1-math/dbl` | MATH.OPS.L02.04 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g1-math/pv1` | MATH.PV.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard AW |
| `g1-math/cback` | MATH.OPS.L02.03 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g1-math/clock` | MATH.MEAS.L02.02 | **verify** | passed at dca802540 but changed since: the shared engine | Market Street |
| `g1-math/ten` | MATH.OPS.L02.05 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g1-math/miss` | MATH.OPS.L02.06 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g1-math/add3n` | MATH.OPS.L02.07 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard D7 |
| `g1-math/cmp` | MATH.PV.L02.02 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard |
| `g1-math/tenml` | MATH.PV.L02.03 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard |
| `g1-math/takt` | MATH.OPS.L02.11 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard |
| `g1-math/eqs` | MATH.OPS.L02.08 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges EQ |
| `g1-math/story` | MATH.OPS.L02.09 | **verify** | passed at dca802540 but changed since: the shared engine | The Builders’ Yard W3 |
| `g1-math/coins` | MATH.MEAS.L02.03 | **verify** | passed at dca802540 but changed since: the shared engine | Market Street |
| `g1-math/meas` | MATH.MEAS.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | Market Street |
| `g1-math/shp` | MATH.GEO.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | Market Street |
| `g1-math/half` | MATH.GEO.L02.02 | **verify** | passed at dca802540 but changed since: the shared engine | The Bakery |
| `g1-math/graph` | MATH.STAT.L02.01 | **verify** | passed at dca802540 but changed since: the shared engine | Market Street |
| `g1-math/frev` | MATH.OPS.L02.06 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges C1,A2,A3,A5,A7,S2 |

## Math, Grade 2 (28 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g2-math/add1` | MATH.OPS.L03.01 | **verify** | never played by the robot at both sizes | The Builders’ Yard |
| `g2-math/add2` | MATH.OPS.L03.08 | **verify** | never played by the robot at both sizes | The Builders’ Yard |
| `g2-math/add3` | MATH.OPS.L03.05 | **verify** | never played by the robot at both sizes | The Builders’ Yard D6 |
| `g2-math/add4` | MATH.OPS.L03.02 | **verify** | never played by the robot at both sizes | The Builders’ Yard |
| `g2-math/data1` |  | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/frac1` |  | **verify** | never played by the robot at both sizes | The Bakery |
| `g2-math/geo1` |  | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/len1` |  | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/len2` |  | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/money1` |  | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/money2` |  | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/num1` | MATH.OPS.L03.11 | **verify** | never played by the robot at both sizes | The Sky Bridges OE |
| `g2-math/num2` | MATH.OPS.L03.04 | **verify** | never played by the robot at both sizes | The Sky Bridges |
| `g2-math/pv1` | MATH.PV.L03.02 | **verify** | never played by the robot at both sizes | The Cedar Peak Cup P1 |
| `g2-math/pv2` | MATH.PV.L03.03 | **verify** | never played by the robot at both sizes | The Cedar Peak Cup P2 |
| `g2-math/pv3` | MATH.PV.L03.01 | **verify** | never played by the robot at both sizes | The Cedar Peak Cup P3 |
| `g2-math/pv4` | MATH.PV.L03.04 | **verify** | never played by the robot at both sizes | The Cedar Peak Cup P4 |
| `g2-math/sub1` | MATH.OPS.L03.07 | **verify** | never played by the robot at both sizes | The Builders’ Yard |
| `g2-math/sub2` | MATH.OPS.L03.09 | **verify** | never played by the robot at both sizes | The Builders’ Yard |
| `g2-math/time1` |  | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/word1` | MATH.OPS.L03.06 | **verify** | never played by the robot at both sizes | The Builders’ Yard W1 |
| `g2-math/word2` | MATH.OPS.L03.10 | **verify** | never played by the robot at both sizes | The Builders’ Yard |
| `g2-math/fact1` | MATH.OPS.L03.03 | **verify** | never played by the robot at both sizes | The Sky Bridges A1,A2,A4,A3,A5,A6 |
| `g2-math/fact2` | MATH.OPS.L03.03 | **verify** | never played by the robot at both sizes | The Sky Bridges C1,A7,S1,S2,FX |
| `g2-math/pv3` | MATH.PV.L03.01 | **verify** | never played by the robot at both sizes | The Cedar Peak Cup P3 |
| `g2-math/cap1` | MATH.MEAS.L03.05 | **verify** | never played by the robot at both sizes | Market Street |
| `g2-math/times0` | MATH.OPS.L03.12 | **verify** | never played by the robot at both sizes | The Sky Bridges |
| `g2-math/share0` | MATH.OPS.L03.13 | **verify** | never played by the robot at both sizes | The Sky Bridges |

## Math, Grade 3 (29 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g3-math/est1` | MATH.PV.L04.01 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g3-math/est2` | MATH.OPS.L04.03 | **fix** | MISTAKES S1 | The Builders’ Yard R3,R4 |
| `g3-math/frac3a` |  | **fix** | MISTAKES S1 | The Bakery |
| `g3-math/frac3b` |  | **fix** | MISTAKES S1 | The Bakery |
| `g3-math/frac3c` |  | **fix** | MISTAKES S1 | The Bakery |
| `g3-math/frac3d` |  | **fix** | MISTAKES S1 | The Bakery |
| `g3-math/frac3e` |  | **fix** | MISTAKES S1 | The Bakery |
| `g3-math/word3` | MATH.OPS.L04.09 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g3-math/pv10k` | MATH.PV.L04.02 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g3-math/col3` | MATH.OPS.L04.14 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g3-math/mul3` | MATH.OPS.L04.15 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g3-math/rem3` | MATH.OPS.L04.16 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g3-math/geo3` |  | **fix** | MISTAKES S1 |  |
| `g3-math/per3` |  | **fix** | NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/l23-g3-area-fresh.json: lowest score 1 | The Sky Bridges AR |
| `g3-math/dec3` |  | **fix** | MISTAKES S1 | The Harbour Pilot T1,T2,T3 |
| `g3-math/meas3a` |  | **connect game** | named, not wired: The Sky Bridges, level AR |  |
| `g3-math/div1` | MATH.OPS.L04.07 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g3-math/div2` | MATH.OPS.L04.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g3-math/pat1` | MATH.OPS.L04.10 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges PT |
| `g3-math/times1` | MATH.OPS.L04.04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Downhill Run |
| `g3-math/times2` | MATH.OPS.L04.05 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Downhill Run |
| `g3-math/times3` | MATH.OPS.L04.06 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Downhill Run |
| `g3-math/times4` | MATH.OPS.L04.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Downhill Run |
| `g3-math/times5` | MATH.OPS.L04.08 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g3-math/sq1` | MATH.OPS.L04.11 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g3-math/div3` | MATH.OPS.L04.12 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g3-math/div4` | MATH.OPS.L04.13 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g3-math/time3` |  | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Last Cable Car T1,T2,T3 |
| `g3-math/unit3` |  | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Last Cable Car U1,U2 |

## Math, Grade 4 (29 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g4-math/pv5a` | MATH.PV.L05.01 | **fix** | MISTAKES S1 | The Builders’ Yard M1 |
| `g4-math/pv5b` | MATH.PV.L05.03 | **fix** | MISTAKES S1 | The Builders’ Yard M2 |
| `g4-math/pv5c` | MATH.PV.L05.04 | **fix** | MISTAKES S1 | The Builders’ Yard M3 |
| `g4-math/pv5d` | MATH.PV.L05.02 | **fix** | MISTAKES S1 | The Builders’ Yard M4 |
| `g4-math/add5` | MATH.OPS.L05.03 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/sub5` | MATH.OPS.L05.06 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/expr5` | MATH.OPS.L05.13 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/mul5b` | MATH.OPS.L05.01 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/mul5a` | MATH.OPS.L05.08 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/mul5c` | MATH.OPS.L05.09 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/div5a` | MATH.OPS.L05.10 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/div5b` | MATH.OPS.L05.02 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g4-math/word5` | MATH.OPS.L05.05 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/div6b` | MATH.OPS.L06.02 | **fix** | MISTAKES M7c, S1 | The Builders’ Yard |
| `g4-math/shp5` | MATH.GEO.L05.02 | **fix** | MISTAKES S1 | The Valley Flight F1,F2,F3 |
| `g4-math/adec5` |  | **fix** | MISTAKES S1 | The Harbour Pilot Q1,Q2 |
| `g4-math/grid5` | MATH.GEO.L05.03 | **fix** | MISTAKES S1 | The Valley Flight G1,G2,G3 |
| `g4-math/fact12` | MATH.OPS.L05.12 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g4-math/cmp5` | MATH.OPS.L05.04 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g4-math/fact5` | MATH.OPS.L05.11 | **verify** | passed at dca802540 but changed since: the shared engine | The Sky Bridges |
| `g4-math/ang5` | MATH.GEO.L05.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g4-math/efr5` | MATH.FRAC.L05.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The River Run W1 |
| `g4-math/mix5` | MATH.FRAC.L05.03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The River Run W2 |
| `g4-math/afr5` | MATH.FRAC.L05.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The River Run W4 |
| `g4-math/dec5` | MATH.FRAC.L05.04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The River Run W3 |
| `g4-math/unit5` | MATH.MEAS.L05.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Last Cable Car U3,U4,U5 |
| `g4-math/area5` | MATH.MEAS.L05.02 | **verify** | passed at dca802540 but changed since: its own files, its game level, the shared engine | The Sky Bridges AR |
| `g4-math/plot5` | MATH.STAT.L05.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g4-math/neg5` |  | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges NG |

## Math, Grade 5 (14 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g5-math/pv6a` | MATH.PV.L06.01 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/mul6` | MATH.OPS.L06.01 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/div6a` | MATH.OPS.L06.06 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/div6b` | MATH.OPS.L06.02 | **fix** | MISTAKES M7c, S1 | The Builders’ Yard |
| `g5-math/ord6` | MATH.OPS.L06.05 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/expr6` | MATH.OPS.L06.07 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/eq6` | MATH.OPS.L06.08 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/mdec6` | MATH.FRAC.L06.04 | **fix** | MISTAKES M3e, S1 | The Harbour Pilot C1,C2 |
| `g5-math/vol6` | MATH.MEAS.L06.01 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/cgrid6` | MATH.GEO.L06.01 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g5-math/conv6` | MATH.MEAS.L06.02 | **fix** | MISTAKES S1 | The Builders’ Yard U3,U4 |
| `g5-math/ufr6` | MATH.FRAC.L06.01 | **verify** | passed at dca802540 but changed since: its own files, its game level, the shared engine | The River Run W5 |
| `g5-math/mfr6` | MATH.FRAC.L06.02 | **verify** | passed at dca802540 but changed since: its own files, its game level, the shared engine | The River Run W6 |
| `g5-math/dfr6` | MATH.FRAC.L06.03 | **verify** | passed at dca802540 but changed since: its own files, its game level, the shared engine | The River Run W7 |

## Math, Grade 6 (17 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g6-math/exp7` | MATH.OPS.L07.03 | **fix** | MISTAKES M3e, S1 | The Sky Bridges |
| `g6-math/dec7` | MATH.OPS.L07.02 | **fix** | MISTAKES S1 | The Harbour Pilot M1,M2 |
| `g6-math/gcf7` | MATH.NUM.L07.02 | **fix** | MISTAKES S1 | The Builders’ Yard |
| `g6-math/fdp7` | MATH.ALG.L07.07 | **fix** | MISTAKES M3f, S1 | The Harbour Pilot P1,P2 |
| `g6-math/quad7` | MATH.NUM.L07.05 | **fix** | NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/m2-scene-rev2.json: lowest score 2 | The Sky Bridges |
| `g6-math/prop7` | MATH.ALG.L07.05 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g6-math/frac7` | MATH.FRAC.L07.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g6-math/int7a` | MATH.NUM.L07.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g6-math/int7b` | MATH.NUM.L08.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g6-math/expr7` | MATH.ALG.L07.04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g6-math/eq7` | MATH.ALG.L07.06 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g6-math/ratio7` | MATH.ALG.L07.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges RO |
| `g6-math/pct7` | MATH.ALG.L07.03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges PU |
| `g6-math/stat7` | MATH.STAT.L07.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges SD |
| `g6-math/area7` | MATH.GEO.L07.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges AZ |
| `g6-math/vol7` | MATH.GEO.L07.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges BX |
| `g6-math/prob7` | MATH.STAT.L08.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |

## Math, Grade 7 (13 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g7-math/dec8` | MATH.NUM.L08.04 | **fix** | MISTAKES S1 | The Harbour Pilot N1,N2 |
| `g7-math/circ8` | MATH.GEO.L08.02 | **fix** | MISTAKES S1 | The Sky Bridges |
| `g7-math/geo8` | MATH.GEO.L08.03 | **fix** | MISTAKES S1 | The Sky Bridges |
| `g7-math/rat8a` | MATH.NUM.L08.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/rat8b` | MATH.NUM.L08.03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/simp8` | MATH.ALG.L08.03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/eq8` | MATH.ALG.L08.04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/story8` | MATH.NUM.L08.05 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/ineq8` | MATH.ALG.L08.05 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/prop8` | MATH.ALG.L08.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/scale8` | MATH.GEO.L08.01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/pct8` | MATH.ALG.L08.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g7-math/int8` | MATH.ALG.L08.06 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |

## Math, Grade 8 (17 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g8-math/fn9` | MATH.FUNC.L09.01 | **fix** | MISTAKES M7c, S1 | The Sky Bridges |
| `g8-math/slope9` | MATH.ALG.L09.01 | **fix** | MISTAKES S1 | The Sky Bridges |
| `g8-math/solve9` | MATH.ALG.L09.03 | **fix** | MISTAKES M3d, M7c, S1 | The Sky Bridges |
| `g8-math/line9` | MATH.FUNC.L09.02 | **fix** | MISTAKES S1 | The Sky Bridges |
| `g8-math/sys9` | MATH.ALG.L09.04 | **fix** | MISTAKES M3d, S1 | The Sky Bridges |
| `g8-math/exp9` | MATH.ALG.L09.02 | **fix** | MISTAKES S1 | The Sky Bridges |
| `g8-math/nonlin9` |  | **fix** | MISTAKES S1 | The Sky Bridges NL |
| `g8-math/root9` | MATH.NUM.L09.02 | **fix** | MISTAKES S1 | The Sky Bridges |
| `g8-math/real9` | MATH.NUM.L09.01 | **fix** | MISTAKES S1 | The Sky Bridges |
| `g8-math/tran9` | MATH.GEO.L09.01 | **fix** | NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/m2-scene-rev2.json: lowest score 2 | The Sky Bridges |
| `g8-math/est9` | MATH.NUM.L09.03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges ES |
| `g8-math/rep9` | MATH.NUM.L09.04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g8-math/pyth9` | MATH.GEO.L09.03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges PY |
| `g8-math/ang9` | MATH.GEO.L09.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g8-math/vol9` | MATH.GEO.L09.04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |
| `g8-math/data9` | MATH.STAT.L09.01 | **verify** | passed at 22e3687a3 but changed since: the shared engine | The Sky Bridges |
| `g8-math/table9` | MATH.STAT.L09.02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | The Sky Bridges |

## Word Study and Spelling, Kindergarten (46 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `k-read/r1` | WS.GK.R01 | **verify** | rules never counted (audit.py) | K ABC: The Picture Train |
| `k-read/r2` | WS.GK.R02 | **verify** | rules never counted (audit.py) | K ABC: Rhyme Pond |
| `k-read/r3` | WS.GK.R03 | **verify** | rules never counted (audit.py) | K ABC: Drum Hill |
| `k-read/r4` | WS.GK.R04 | **verify** | rules never counted (audit.py) | K ABC: Sound Garden |
| `k-read/r5` | WS.GK.R05 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r6` | WS.GK.R06 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r7` | WS.GK.R07 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r8` | WS.GK.R08 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r9` | WS.GK.R09 | **verify** | rules never counted (audit.py) | K ABC: The Word Slide |
| `k-read/r10` | WS.GK.R10 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r11` | WS.GK.R11 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r12` | WS.GK.R12 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r13` | WS.GK.R13 | **verify** | rules never counted (audit.py) | K ABC: Meet the letter |
| `k-read/r14` | WS.GK.R14 | **verify** | rules never counted (audit.py) | K ABC: Sound Boxes |
| `k-read/r15` | WS.GK.R15 | **verify** | rules never counted (audit.py) | K ABC: Review Day |
| `k-read/r16` | WS.GK.R16 | **verify** | rules never counted (audit.py) | K ABC: Sound Hunt |
| `k-read/r17` | WS.GK.R17 | **verify** | rules never counted (audit.py) | K ABC: Sound Hunt |
| `k-read/r18` | WS.GK.R18 | **verify** | rules never counted (audit.py) | K ABC: Sound Hunt |
| `k-read/r19` | WS.GK.R19 | **verify** | rules never counted (audit.py) | K ABC: Sound Hunt |
| `k-read/r20` | WS.GK.R20 | **verify** | rules never counted (audit.py) | K ABC: Sound Hunt |
| `k-read/r21` | WS.GK.R21 | **verify** | rules never counted (audit.py) |  |
| `k-read/r22` | WS.GK.R22 | **verify** | rules never counted (audit.py) |  |
| `k-read/r23` | WS.GK.R23 | **verify** | rules never counted (audit.py) |  |
| `k-read/r24` | WS.GK.R24 | **verify** | rules never counted (audit.py) |  |
| `k-read/r25` | WS.GK.R25 | **verify** | rules never counted (audit.py) |  |
| `k-read/r26` | WS.GK.R26 | **verify** | rules never counted (audit.py) |  |
| `k-read/r27` | WS.GK.R27 | **verify** | rules never counted (audit.py) |  |
| `k-read/r28` | WS.GK.R28 | **verify** | rules never counted (audit.py) |  |
| `k-read/r29` | WS.GK.R29 | **verify** | rules never counted (audit.py) |  |
| `k-read/r30` | WS.GK.R30 | **verify** | rules never counted (audit.py) |  |
| `k-read/r31` | WS.GK.R31 | **verify** | rules never counted (audit.py) |  |
| `k-read/r32` | WS.GK.R32 | **verify** | rules never counted (audit.py) |  |
| `k-read/r33` | WS.GK.R33 | **verify** | rules never counted (audit.py) |  |
| `k-read/r34` | WS.GK.R34 | **verify** | rules never counted (audit.py) |  |
| `k-read/r35` | WS.GK.R35 | **verify** | rules never counted (audit.py) |  |
| `k-read/r36` | WS.GK.R36 | **verify** | rules never counted (audit.py) |  |
| `k-read/r37` | WS.GK.R37 | **verify** | rules never counted (audit.py) |  |
| `k-read/r38` | WS.GK.R38 | **verify** | rules never counted (audit.py) |  |
| `k-read/r39` | WS.GK.R39 | **verify** | rules never counted (audit.py) |  |
| `k-read/r40` | WS.GK.R40 | **verify** | rules never counted (audit.py) |  |
| `k-read/r41` | WS.GK.R41 | **verify** | rules never counted (audit.py) |  |
| `k-read/r42` | WS.GK.R42 | **verify** | rules never counted (audit.py) |  |
| `k-read/r43` | WS.GK.R43 | **verify** | rules never counted (audit.py) |  |
| `k-read/r44` | WS.GK.R44 | **verify** | rules never counted (audit.py) |  |
| `k-read/r45` | WS.GK.R45 | **verify** | rules never counted (audit.py) |  |
| `k-read/r46` | WS.GK.R46 | **verify** | rules never counted (audit.py) |  |

## Word Study and Spelling, Grade 1 (23 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g1-words/ws1` | WS.G1.U01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/ws2` | WS.G1.U02 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws3` | WS.G1.U03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/ws4` | WS.G1.U04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/ws5` | WS.G1.U05 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws5b` | WS.G1.U05B | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws6` | WS.G1.U06 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws7` | WS.G1.U07 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws8` | WS.G1.U08 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws8b` | WS.G1.U08B | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws8c` | WS.G1.U08C | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws9` | WS.G1.U09 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws9b` | WS.G1.U09B | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws10` | WS.G1.U10 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws11` | WS.G1.U11 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/ws12` | WS.G1.U12 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/ws13` | WS.G1.U13 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws14` | WS.G1.U14 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g1-words/ws15` | WS.G1.U15 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/ws16` | WS.G1.U16 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/ws16b` | WS.G1.U16B | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g1-words/parts` | WS.G1.R22 | **verify** | rules never counted (audit.py) |  |
| `g1-words/ends` | WS.G1.R23 | **verify** | rules never counted (audit.py) |  |

## Word Study and Spelling, Grade 2 (30 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g2-words/ws1` | WS.G2.U01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws2` | WS.G2.U02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws3` | WS.G2.U03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws4` | WS.G2.U04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws5` | WS.G2.U05 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws6` | WS.G2.U06 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws7` | WS.G2.U07 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws8` | WS.G2.U08 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws9` | WS.G2.U09 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws10` | WS.G2.U10 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws11` | WS.G2.U11 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws12` | WS.G2.U12 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws13` | WS.G2.U13 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws14` | WS.G2.U14 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws15` | WS.G2.U15 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws16` | WS.G2.U16 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws17` | WS.G2.U17 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws18` | WS.G2.U18 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws19` | WS.G2.U19 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws20` | WS.G2.U20 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws21` | WS.G2.U21 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws22` | WS.G2.U22 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws23` | WS.G2.U23 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws24` | WS.G2.U24 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws25` | WS.G2.U25 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws26` | WS.G2.U26 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws27` | WS.G2.U27 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws28` | WS.G2.U28 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws29` | WS.G2.U29 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g2-words/ws30` | WS.G2.U30 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |

## Word Study and Spelling, Grade 3 (28 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g3-words/ws1` | WS.G3.U01 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws2` | WS.G3.U02 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws3` | WS.G3.U03 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws4` | WS.G3.U04 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws5` | WS.G3.U05 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws6` | WS.G3.U06 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws7` | WS.G3.U07 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws8` | WS.G3.U08 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws9` | WS.G3.U09 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws10` | WS.G3.U10 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws11` | WS.G3.U11 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws12` | WS.G3.U12 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws13` | WS.G3.U13 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws14` | WS.G3.U14 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws15` | WS.G3.U15 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws16` | WS.G3.U16 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws17` | WS.G3.U17 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws18` | WS.G3.U18 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws19` | WS.G3.U19 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws20` | WS.G3.U20 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws21` | WS.G3.U21 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws22` | WS.G3.U22 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws23` | WS.G3.U23 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws24` | WS.G3.U24 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws25` | WS.G3.U25 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws26` | WS.G3.U26 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws27` | WS.G3.U27 | **verify** | rules never counted (audit.py) | Snowline |
| `g3-words/ws28` | WS.G3.U28 | **verify** | rules never counted (audit.py) | Snowline |

## Word Study and Spelling, Grade 4 (28 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g4-words/ws1` | WS.G4.U01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws2` | WS.G4.U02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws3` | WS.G4.U03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws4` | WS.G4.U04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws5` | WS.G4.U05 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws6` | WS.G4.U06 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws7` | WS.G4.U07 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws8` | WS.G4.U08 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws9` | WS.G4.U09 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws10` | WS.G4.U10 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws11` | WS.G4.U11 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws12` | WS.G4.U12 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws13` | WS.G4.U13 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws14` | WS.G4.U14 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws15` | WS.G4.U15 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws16` | WS.G4.U16 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws17` | WS.G4.U17 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws18` | WS.G4.U18 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws19` | WS.G4.U19 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws20` | WS.G4.U20 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws21` | WS.G4.U21 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws22` | WS.G4.U22 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws23` | WS.G4.U23 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws24` | WS.G4.U24 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws25` | WS.G4.U25 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws26` | WS.G4.U26 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g4-words/ws27` | WS.G4.U27 | **verify** | passed at dca802540 but changed since: the shared engine | Snowline |
| `g4-words/ws28` | WS.G4.U28 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |

## Word Study and Spelling, Grade 5 (28 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g5-words/ws1` | WS.G5.U01 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws2` | WS.G5.U02 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws3` | WS.G5.U03 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws4` | WS.G5.U04 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws5` | WS.G5.U05 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws6` | WS.G5.U06 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws7` | WS.G5.U07 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws8` | WS.G5.U08 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws9` | WS.G5.U09 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws10` | WS.G5.U10 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws11` | WS.G5.U11 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws12` | WS.G5.U12 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws13` | WS.G5.U13 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws14` | WS.G5.U14 | **fix** | MISTAKES S1 | Snowline |
| `g5-words/ws15` | WS.G5.U15 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws16` | WS.G5.U16 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws17` | WS.G5.U17 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws18` | WS.G5.U18 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws19` | WS.G5.U19 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws20` | WS.G5.U20 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws21` | WS.G5.U21 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws22` | WS.G5.U22 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws23` | WS.G5.U23 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws24` | WS.G5.U24 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws25` | WS.G5.U25 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws26` | WS.G5.U26 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws27` | WS.G5.U27 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g5-words/ws28` | WS.G5.U28 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |

## Word Study and Spelling, Grade 6 (16 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g6-words/ws1` | WS.G6.U01 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws2` | WS.G6.U02 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws3` | WS.G6.U03 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws4` | WS.G6.U04 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws5` | WS.G6.U05 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws6` | WS.G6.U06 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws7` | WS.G6.U07 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws8` | WS.G6.U08 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws9` | WS.G6.U09 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws10` | WS.G6.U10 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws11` | WS.G6.U11 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws12` | WS.G6.U12 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws13` | WS.G6.U13 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws14` | WS.G6.U14 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws15` | WS.G6.U15 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |
| `g6-words/ws16` | WS.G6.U16 | **verify** | passed at dca802540 but changed since: its own files, the shared engine | Snowline |

## Word Study and Spelling, Grade 7 (14 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g7-words/ws1` | WS.G7.U01 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws2` | WS.G7.U02 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws3` | WS.G7.U03 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws4` | WS.G7.U04 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws5` | WS.G7.U05 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws6` | WS.G7.U06 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws7` | WS.G7.U07 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws8` | WS.G7.U08 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws9` | WS.G7.U09 | **fix** | MISTAKES S1 | Snowline |
| `g7-words/ws10` | WS.G7.U10 | **verify** | rules never counted (audit.py) | Snowline |
| `g7-words/ws11` | WS.G7.U11 | **verify** | rules never counted (audit.py) | Snowline |
| `g7-words/ws12` | WS.G7.U12 | **verify** | rules never counted (audit.py) | Snowline |
| `g7-words/ws13` | WS.G7.U13 | **verify** | rules never counted (audit.py) | Snowline |
| `g7-words/ws14` | WS.G7.U14 | **verify** | rules never counted (audit.py) | Snowline |

## Word Study and Spelling, Grade 8 (12 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `g8-words/ws1` | WS.G8.U01 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws2` | WS.G8.U02 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws3` | WS.G8.U03 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws4` | WS.G8.U04 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws5` | WS.G8.U05 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws6` | WS.G8.U06 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws7` | WS.G8.U07 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws8` | WS.G8.U08 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws9` | WS.G8.U09 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws10` | WS.G8.U10 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws11` | WS.G8.U11 | **verify** | rules never counted (audit.py) | Snowline |
| `g8-words/ws12` | WS.G8.U12 | **verify** | rules never counted (audit.py) | Snowline |

## Grammar, capitals and punctuation, Grade 2 (33 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `grammar/g2-1` | GRAM.L02.01 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g2-2` | GRAM.L02.02 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-3` | GRAM.L02.03 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-4` | GRAM.L02.04 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-5` | GRAM.L02.05 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-6` | GRAM.L02.06 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-7` | GRAM.L02.07 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-8` | GRAM.L02.08 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-9` | GRAM.L02.09 | **fix** | MISTAKES M7c, S1 | The Switch Yard |
| `grammar/g2-10` | GRAM.L02.10 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-11` | GRAM.L02.11 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-12` | GRAM.L02.12 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-13` | MECH.L02.01 | **fix** | MISTAKES M3c, S1 | The Case Files |
| `grammar/g2-14` | GRAM.L02.13 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-15` | GRAM.L02.14 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-16` | GRAM.L02.15 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-17` | GRAM.L02.16 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-18` | GRAM.L02.17 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-19` | GRAM.L02.18 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-20` | GRAM.L02.19 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-21` | GRAM.L02.20 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-22` | GRAM.L02.21 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g2-23` | GRAM.L02.22 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g2-24` | GRAM.L02.23 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-25` | GRAM.L02.24 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g2-26` | GRAM.L02.25 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-27` | GRAM.L02.26 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g2-28` | GRAM.L02.27 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-29` | GRAM.L02.28 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g2-30` | GRAM.L02.29 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g2-31` | GRAM.L02.30 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g2-32` | MECH.L02.02 | **fix** | MISTAKES M3c, S1 | The Case Files |
| `grammar/g2-33` | MECH.L02.03 | **fix** | MISTAKES M3c, S1 | The Case Files |

## Grammar, capitals and punctuation, Grade 3 (72 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `grammar/g3-1` | GRAM.L03.01 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-2` | GRAM.L03.02 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-3` | MECH.L03.01 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-4` | GRAM.L03.03 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-5` | GRAM.L03.04 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-6` | MECH.L03.02 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-7` | GRAM.L03.05 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-8` | GRAM.L03.06 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-9` | GRAM.L03.07 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-10` | GRAM.L03.08 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-11` | GRAM.L03.09 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-12` | GRAM.L03.10 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-13` | GRAM.L03.11 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-14` | MECH.L03.03 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-15` | GRAM.L03.12 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-16` | GRAM.L03.13 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-17` | MECH.L03.04 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-18` | GRAM.L03.14 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-19` | GRAM.L03.15 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-20` | MECH.L03.05 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-21` | GRAM.L03.16 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-22` | GRAM.L03.17 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-23` | GRAM.L03.18 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-24` | MECH.L03.06 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-25` | GRAM.L03.19 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-26` | GRAM.L03.20 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-27` | GRAM.L03.21 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-28` | MECH.L03.07 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-29` | GRAM.L03.22 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-30` | GRAM.L03.23 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-31` | MECH.L03.08 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-32` | GRAM.L03.24 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-33` | GRAM.L03.25 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-34` | GRAM.L03.26 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-35` | MECH.L03.09 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-36` | GRAM.L03.27 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-37` | GRAM.L03.28 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-38` | MECH.L03.10 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-39` | GRAM.L03.29 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-40` | GRAM.L03.30 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-41` | MECH.L03.11 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-42` | GRAM.L03.31 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-43` | MECH.L03.12 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-44` | GRAM.L03.32 | **fix** | MISTAKES M7c, S1 | The Switch Yard |
| `grammar/g3-45` | MECH.L03.13 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-46` | GRAM.L03.33 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-47` | GRAM.L03.34 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-48` | MECH.L03.14 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Case Files |
| `grammar/g3-49` | GRAM.L03.35 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-50` | GRAM.L03.36 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-51` | GRAM.L03.37 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-52` | GRAM.L03.38 | **fix** | MISTAKES M7c, S1 | The Switch Yard |
| `grammar/g3-53` | GRAM.L03.39 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-54` | GRAM.L03.40 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-55` | GRAM.L03.41 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-56` | GRAM.L03.42 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-57` | GRAM.L03.43 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g3-58` | GRAM.L03.44 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-59` | GRAM.L03.45 | **fix** | NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g3-q-fix2-rev3.json: lowest score 1 | The Switch Yard |
| `grammar/g3-60` | GRAM.L03.46 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-61` | GRAM.L03.47 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-62` | GRAM.L03.48 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-63` | MECH.L03.15 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g3-64` | GRAM.L03.49 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-65` | GRAM.L03.50 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g3-66` | GRAM.L03.51 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-67` | GRAM.L03.52 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-68` | GRAM.L03.53 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-69` | GRAM.L03.54 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-70` | GRAM.L03.55 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-71` | GRAM.L03.56 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g3-72` | MECH.L03.16 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Case Files |

## Grammar, capitals and punctuation, Grade 4 (40 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `grammar/g4-1` | GRAM.L04.01 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-2` | GRAM.L04.02 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-3` | GRAM.L04.03 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-4` | GRAM.L04.04 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-5` | GRAM.L04.05 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-6` | GRAM.L04.06 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-7` | GRAM.L04.07 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-8` | GRAM.L04.08 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-9` | GRAM.L04.09 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-10` | GRAM.L04.10 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-11` | MECH.L04.01 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g4-12` | GRAM.L04.11 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-13` | GRAM.L04.12 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-14` | GRAM.L04.13 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-15` | GRAM.L04.14 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-16` | GRAM.L04.15 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-17` | GRAM.L04.16 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-18` | GRAM.L04.17 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-19` | GRAM.L04.18 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-20` | GRAM.L04.19 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-21` | GRAM.L04.20 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-22` | GRAM.L04.21 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-23` | GRAM.L04.22 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-24` | GRAM.L04.23 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-25` | GRAM.L04.24 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-26` | GRAM.L04.25 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-27` | GRAM.L04.26 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-28` | GRAM.L04.27 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-29` | GRAM.L04.28 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-30` | GRAM.L04.29 | **fix** | MISTAKES M3c, M7c, S1 | The Switch Yard |
| `grammar/g4-31` | GRAM.L04.30 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-32` | GRAM.L04.31 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g4-33` | GRAM.L04.32 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-34` | GRAM.L04.33 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g4-36` | MECH.L04.02 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g4-37` | MECH.L04.03 | **fix** | MISTAKES M3c, S1 | The Case Files |
| `grammar/g4-38` | MECH.L04.04 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g4-39` | MECH.L04.05 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g4-40` | MECH.L04.06 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g4-35` | GRAM.L04.34 | **fix** | MISTAKES S1 | The Switch Yard |

## Grammar, capitals and punctuation, Grade 5 (68 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `GRAM.L05.13` | GRAM.L05.13 | **build** | not written yet |  |
| `GRAM.L05.14` | GRAM.L05.14 | **build** | not written yet |  |
| `GRAM.L05.15` | GRAM.L05.15 | **build** | not written yet |  |
| `GRAM.L05.16` | GRAM.L05.16 | **build** | not written yet |  |
| `GRAM.L05.17` | GRAM.L05.17 | **build** | not written yet |  |
| `GRAM.L05.18` | GRAM.L05.18 | **build** | not written yet |  |
| `GRAM.L05.19` | GRAM.L05.19 | **build** | not written yet |  |
| `MECH.L05.04` | MECH.L05.04 | **build** | not written yet |  |
| `GRAM.L05.20` | GRAM.L05.20 | **build** | not written yet |  |
| `GRAM.L05.21` | GRAM.L05.21 | **build** | not written yet |  |
| `GRAM.L05.22` | GRAM.L05.22 | **build** | not written yet |  |
| `GRAM.L05.23` | GRAM.L05.23 | **build** | not written yet |  |
| `GRAM.L05.24` | GRAM.L05.24 | **build** | not written yet |  |
| `GRAM.L05.25` | GRAM.L05.25 | **build** | not written yet |  |
| `GRAM.L05.26` | GRAM.L05.26 | **build** | not written yet |  |
| `MECH.L05.05` | MECH.L05.05 | **build** | not written yet |  |
| `GRAM.L05.27` | GRAM.L05.27 | **build** | not written yet |  |
| `GRAM.L05.28` | GRAM.L05.28 | **build** | not written yet |  |
| `GRAM.L05.29` | GRAM.L05.29 | **build** | not written yet |  |
| `GRAM.L05.41` | GRAM.L05.41 | **build** | not written yet |  |
| `MECH.L05.10` | MECH.L05.10 | **build** | not written yet |  |
| `GRAM.L05.42` | GRAM.L05.42 | **build** | not written yet |  |
| `GRAM.L05.43` | GRAM.L05.43 | **build** | not written yet |  |
| `MECH.L05.11` | MECH.L05.11 | **build** | not written yet |  |
| `GRAM.L05.44` | GRAM.L05.44 | **build** | not written yet |  |
| `GRAM.L05.45` | GRAM.L05.45 | **build** | not written yet |  |
| `GRAM.L05.46` | GRAM.L05.46 | **build** | not written yet |  |
| `GRAM.L05.47` | GRAM.L05.47 | **build** | not written yet |  |
| `GRAM.L05.48` | GRAM.L05.48 | **build** | not written yet |  |
| `MECH.L05.12` | MECH.L05.12 | **build** | not written yet |  |
| `GRAM.L05.49` | GRAM.L05.49 | **build** | not written yet |  |
| `GRAM.L05.50` | GRAM.L05.50 | **build** | not written yet |  |
| `GRAM.L05.51` | GRAM.L05.51 | **build** | not written yet |  |
| `GRAM.L05.52` | GRAM.L05.52 | **build** | not written yet |  |
| `MECH.L05.13` | MECH.L05.13 | **build** | not written yet |  |
| `GRAM.L05.53` | GRAM.L05.53 | **build** | not written yet |  |
| `GRAM.L05.54` | GRAM.L05.54 | **build** | not written yet |  |
| `GRAM.L05.55` | GRAM.L05.55 | **build** | not written yet |  |
| `grammar/g5-1` | GRAM.L05.01 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-2` | GRAM.L05.02 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g5-3` | GRAM.L05.03 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-4` | GRAM.L05.04 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g5-5` | MECH.L05.01 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g5-6` | GRAM.L05.05 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-7` | GRAM.L05.06 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-8` | MECH.L05.02 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g5-9` | GRAM.L05.07 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-10` | GRAM.L05.08 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-11` | GRAM.L05.09 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-12` | GRAM.L05.10 | **fix** | MISTAKES M7c, S1 | The Switch Yard |
| `grammar/g5-13` | GRAM.L05.11 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-14` | MECH.L05.03 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g5-15` | GRAM.L05.12 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-35` | GRAM.L05.30 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-36` | MECH.L05.06 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g5-37` | GRAM.L05.31 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |
| `grammar/g5-38` | GRAM.L05.32 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-39` | GRAM.L05.33 | **fix** | NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g5-l4-a-rd2.json: lowest score 2 | The Switch Yard |
| `grammar/g5-40` | MECH.L05.07 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g5-41` | GRAM.L05.34 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-42` | MECH.L05.08 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g5-43` | GRAM.L05.35 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-44` | GRAM.L05.36 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-45` | MECH.L05.09 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g5-46` | GRAM.L05.37 | **fix** | NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g5-l4-c-rev3.json: lowest score 1 | The Switch Yard |
| `grammar/g5-47` | GRAM.L05.38 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g5-48` | GRAM.L05.39 | **fix** | NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g5-l4-c-rev3.json: lowest score 1 | The Switch Yard |
| `grammar/g5-49` | GRAM.L05.40 | **fix** | MISTAKES S1 | The Switch Yard |

## Grammar, capitals and punctuation, Grade 6 (40 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `grammar/g6-1` | GRAM.L06.01 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-2` | GRAM.L06.02 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-3` | GRAM.L06.03 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-4` | GRAM.L06.04 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g6-5` | GRAM.L06.05 | **fix** | MISTAKES M3c, M7c, S1 | The Switch Yard |
| `grammar/g6-6` | GRAM.L06.06 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-7` | GRAM.L06.07 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-8` | GRAM.L06.08 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-9` | GRAM.L06.09 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g6-10` | GRAM.L06.10 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g6-11` | GRAM.L06.11 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-12` | GRAM.L06.12 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-13` | GRAM.L06.13 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g6-14` | GRAM.L06.14 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-15` | GRAM.L06.15 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-16` | GRAM.L06.16 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-17` | GRAM.L06.17 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-18` | GRAM.L06.18 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-19` | GRAM.L06.19 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-20` | GRAM.L06.20 | **fix** | MISTAKES M3c, S1 | The Switch Yard |
| `grammar/g6-21` | GRAM.L06.21 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-22` | GRAM.L06.22 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-23` | GRAM.L06.23 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-24` | GRAM.L06.24 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-25` | GRAM.L06.25 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-26` | GRAM.L06.26 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-27` | GRAM.L06.27 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-28` | GRAM.L06.28 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-29` | GRAM.L06.29 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-30` | GRAM.L06.30 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-31` | GRAM.L06.31 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-32` | GRAM.L06.32 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-33` | GRAM.L06.33 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-34` | GRAM.L06.34 | **fix** | MISTAKES S1 | The Switch Yard |
| `grammar/g6-35` | MECH.L06.01 | **fix** | MISTAKES S1 | The Case Files |
| `grammar/g6-36` | MECH.L06.02 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Case Files |
| `grammar/g6-37` | MECH.L06.03 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Case Files |
| `grammar/g6-38` | MECH.L06.04 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Case Files |
| `grammar/g6-39` | MECH.L06.05 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Case Files |
| `grammar/g6-40` | GRAM.L06.35 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Switch Yard |

## Reading comprehension, Grade 1 (6 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `RDG.L01.04` | RDG.L01.04 | **build** | not written yet |  |
| `RDG.L01.05` | RDG.L01.05 | **build** | not written yet |  |
| `T-0002 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `reading/r1-1` | RDG.L01.01 | **verify** | rules never counted (audit.py) | The Word Tower |
| `reading/r1-2` | RDG.L01.02 | **verify** | rules never counted (audit.py) | The Word Tower |
| `reading/r1-3` | RDG.L01.03 | **verify** | rules never counted (audit.py) | The Word Tower |

## Reading comprehension, Grade 2 (12 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `RDG.L02.01` | RDG.L02.01 | **build** | not written yet |  |
| `RDG.L02.02` | RDG.L02.02 | **build** | not written yet |  |
| `RDG.L02.03` | RDG.L02.03 | **build** | not written yet |  |
| `RDG.L02.04` | RDG.L02.04 | **build** | not written yet |  |
| `RDG.L02.05` | RDG.L02.05 | **build** | not written yet |  |
| `T-0001 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0009 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0016 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0023 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0030 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0037 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0044 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |

## Reading comprehension, Grade 3 (16 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `RDG.L03.06` | RDG.L03.06 | **build** | not written yet |  |
| `RDG.L03.07` | RDG.L03.07 | **build** | not written yet |  |
| `RDG.L03.08` | RDG.L03.08 | **build** | not written yet |  |
| `RDG.L03.09` | RDG.L03.09 | **build** | not written yet |  |
| `T-0003 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0010 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0017 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0024 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0031 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0038 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0045 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `reading/r3-1` | RDG.L03.01 | **fix** | MISTAKES M7c, S1 | The Word Tower |
| `reading/r3-2` | RDG.L03.02 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r3-3` | RDG.L03.03 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r3-4` | RDG.L03.04 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r3-5` | RDG.L03.05 | **fix** | MISTAKES S1 | The Word Tower |

## Reading comprehension, Grade 4 (17 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `T-0006 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0011 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0018 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0025 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0032 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0039 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0046 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0051 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0052 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `reading/r4-1` | RDG.L04.01 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r4-2` | RDG.L04.02 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r4-3` | RDG.L04.03 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r4-4` | RDG.L04.04 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r4-5` | RDG.L04.05 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r4-6` | RDG.L04.06 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r4-7` | RDG.L04.07 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r4-8` | RDG.L04.08 | **fix** | MISTAKES S1 | The Word Tower |

## Reading comprehension, Grade 5 (14 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `RDG.L05.01` | RDG.L05.01 | **build** | not written yet |  |
| `RDG.L05.02` | RDG.L05.02 | **build** | not written yet |  |
| `RDG.L05.03` | RDG.L05.03 | **build** | not written yet |  |
| `RDG.L05.04` | RDG.L05.04 | **build** | not written yet |  |
| `RDG.L05.05` | RDG.L05.05 | **build** | not written yet |  |
| `RDG.L05.06` | RDG.L05.06 | **build** | not written yet |  |
| `RDG.L05.07` | RDG.L05.07 | **build** | not written yet |  |
| `T-0004 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0012 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0019 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0026 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0033 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0040 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0047 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |

## Reading comprehension, Grade 6 (13 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `T-0007 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0013 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0020 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0027 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0034 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0041 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0048 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `reading/r6-1` | RDG.L06.01 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r6-2` | RDG.L06.02 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r6-3` | RDG.L06.03 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r6-4` | RDG.L06.04 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r6-5` | RDG.L06.05 | **fix** | MISTAKES S1 | The Word Tower |
| `reading/r6-6` | RDG.L06.06 | **fix** | NEVER BEND independent review, no score below 3: none yet | The Word Tower |

## Reading comprehension, Grade 7 (12 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `RDG.L07.01` | RDG.L07.01 | **build** | not written yet |  |
| `RDG.L07.02` | RDG.L07.02 | **build** | not written yet |  |
| `RDG.L07.03` | RDG.L07.03 | **build** | not written yet |  |
| `RDG.L07.04` | RDG.L07.04 | **build** | not written yet |  |
| `RDG.L07.05` | RDG.L07.05 | **build** | not written yet |  |
| `T-0005 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0014 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0021 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0028 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0035 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0042 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0049 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |

## Reading comprehension, Grade 8 (12 left, 0 passes kept)

| Lesson | Code | Left | Why | Game half |
|---|---|---|---|---|
| `RDG.L08.01` | RDG.L08.01 | **build** | not written yet |  |
| `RDG.L08.02` | RDG.L08.02 | **build** | not written yet |  |
| `RDG.L08.03` | RDG.L08.03 | **build** | not written yet |  |
| `RDG.L08.04` | RDG.L08.04 | **build** | not written yet |  |
| `RDG.L08.05` | RDG.L08.05 | **build** | not written yet |  |
| `T-0008 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0015 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0022 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0029 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0036 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0043 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
| `T-0050 (Review Room)` |  | **build** | Review Room only: move it onto the shared stage (a reading/ page) |  |
