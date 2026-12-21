# 2.0 coverage ledger

Written by `node docs/v2-all/program/ledger.js` from the code itself (CONTINUE-PROMPT section 5). **Do not edit by hand:** fix the source and run it again. Work comes from its gaps.

Where each column comes from: **Built** = the lesson page is in `v2/app` (or its Review Room file); **Rules** = LESSON-STAGE section 0 as counted by `program/audit.py` (— = never counted), and not excused in `program/mistakes-baseline.json` (an excused MISTAKES finding such as S1 is a fail); **Review** = a fresh review on record with no score below 3 (from the same count); **Game half** = a line in `v2/app/games/half.js` ("named, not wired" = the ladder names a game but the lesson does not open it); **Pictures** = a picture on every screen, all from the art library; **Played** = the robot play test (`v2/tests/g2-math-pv.js`) reached Done at 1366x768 (all right) and 390x844 (with misses). A robot play is **not** a person looking: every row still needs a person to look at both sizes, and no column here records that yet.

Seats are from STATUS.md (sections F, H). Grammar, Writing, Science, History and Financial literacy have no seat yet: Grammar is next after Word Study (STATUS, top).

## Totals

| Subject | Grade | Rungs | Built | Rules met | Review ok | Game half | Pictures | Played both sizes | Seat |
|---|---|---|---|---|---|---|---|---|---|
| Math | K | 23 | 23 | 21 | 23 | 21 | 23 | 23 | L-K1 |
| Math | 1 | 26 | 26 | 26 | 26 | 26 | 26 | 26 | L-K1 |
| Math | 2 | 28 | 28 | 23 | 28 | 28 | 28 | 0 | L-23 |
| Math | 3 | 29 | 29 | 14 | 28 | 27 | 29 | 29 | L-23 |
| Math | 4 | 29 | 29 | 0 | 29 | 29 | 29 | 29 | L-45 |
| Math | 5 | 14 | 14 | 0 | 14 | 11 | 14 | 14 | L-45 |
| Math | 6 | 17 | 17 | 2 | 16 | 17 | 17 | 17 | L-68 |
| Math | 7 | 13 | 13 | 1 | 13 | 13 | 13 | 13 | L-68 |
| Math | 8 | 17 | 17 | 7 | 16 | 17 | 17 | 17 | L-68 |
| Word Study and Spelling | K | 46 | 46 | 0 | 0 | 20 | 0 | 15 | WS1 |
| Word Study and Spelling | 1 | 23 | 23 | 21 | 21 | 21 | 21 | 21 | WS1 |
| Word Study and Spelling | 2 | 30 | 30 | 30 | 30 | 30 | 30 | 30 | WS2 |
| Word Study and Spelling | 3 | 28 | 0 | 0 | 0 | 0 | 0 | 0 | WS3 |
| Word Study and Spelling | 4 | 28 | 28 | 28 | 28 | 28 | 28 | 28 | WS4 |
| Word Study and Spelling | 5 | 28 | 28 | 14 | 28 | 28 | 28 | 28 | WS5 |
| Word Study and Spelling | 6 | 16 | 16 | 16 | 16 | 16 | 16 | 16 | WS6 |
| Word Study and Spelling | 7 | 14 | 14 | 0 | 9 | 14 | 9 | 14 | WS6 |
| Word Study and Spelling | 8 | 12 | 12 | 0 | 0 | 12 | 0 | 12 | WS6 |
| Grammar, capitals and punctuation | 2 | 33 | 33 | 0 | 33 | 33 | 33 | 33 | no seat yet |
| Grammar, capitals and punctuation | 3 | 72 | 72 | 0 | 59 | 72 | 72 | 72 | no seat yet |
| Grammar, capitals and punctuation | 4 | 40 | 40 | 0 | 40 | 40 | 40 | 40 | no seat yet |
| Grammar, capitals and punctuation | 5 | 68 | 30 | 0 | 26 | 30 | 30 | 30 | no seat yet |
| Grammar, capitals and punctuation | 6 | 40 | 40 | 0 | 35 | 40 | 40 | 40 | no seat yet |
| Reading comprehension | 1 | 6 | 4 | 0 | 0 | 3 | 0 | 3 | A8/J3 (Review Rooms) |
| Reading comprehension | 2 | 12 | 7 | 0 | 0 | 0 | 0 | 0 | A8/J3 (Review Rooms) |
| Reading comprehension | 3 | 16 | 12 | 0 | 5 | 5 | 5 | 5 | A8/J3 (Review Rooms) |
| Reading comprehension | 4 | 17 | 17 | 0 | 8 | 8 | 8 | 8 | A8/J3 (Review Rooms) |
| Reading comprehension | 5 | 14 | 7 | 0 | 0 | 0 | 0 | 0 | A8/J3 (Review Rooms) |
| Reading comprehension | 6 | 13 | 13 | 0 | 5 | 6 | 6 | 6 | A8/J3 (Review Rooms) |
| Reading comprehension | 7 | 12 | 7 | 0 | 0 | 0 | 0 | 0 | A8/J3 (Review Rooms) |
| Reading comprehension | 8 | 12 | 7 | 0 | 0 | 0 | 0 | 0 | A8/J3 (Review Rooms) |
| Writing | 4 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | no seat yet |
| Writing | 6 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | no seat yet |
| Science (Niflaos HaBorei) | 1-8 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | no seat yet |
| History and geography | 2-8 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | no seat yet |
| Financial literacy | 6-8 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | no seat yet |
| **All** | | **781** | **684** | **203** | **536** | **595** | **562** | **569** | |

## The gaps, by next step

| Next step | Rungs |
|---|---|
| fix the rules it fails | 359 |
| a person looks at 1366 and phone size | 179 |
| run the rules check (audit.py) | 70 |
| write and build the lesson | 69 |
| move onto the shared stage (a reading/ page), then the rules check | 52 |
| build the lesson | 28 |
| play it at both sizes | 23 |
| wire its game half (half.js) | 1 |

## Math, Kindergarten

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.NUM.L01.01 | See how many, 1 to 5, at a glance | `/g0-math/look5.html` | yes | meets | yes, none below 3 | yes: K Numbers: Peek | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.06 | Count to 10 from any number, and back from 10 | `/g0-math/say10.html` | yes | meets | yes, none below 3 | yes: K Numbers: Count and jump | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.02 | Count things to 10: one touch each, the last number is how many | `/g0-math/count10.html` | yes | meets | yes, none below 3 | yes: K Numbers: Give me | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.03 | Read and write 0 to 5 (zero is an empty plate) | `/g0-math/num05.html` | yes | meets | yes, none below 3 | yes: K Numbers: Match the number | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.03 | Read and write 6 to 10: a full row is 5, then count on | `/g0-math/num610.html` | yes | meets | yes, none below 3 | yes: K Numbers: Bead push | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.06 | Numbers in order to 10: just before, smallest to biggest | `/g0-math/order10.html` | yes | meets | yes, none below 3 | yes: K Numbers: Path race | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.04 | More, fewer, the same to 10; one more and one less | `/g0-math/more10.html` | yes | meets | yes, none below 3 | yes: K Numbers: More or less | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L01.03 | Two parts make 3, 4 and 5 | `/g0-math/parts5.html` | yes | meets | yes, none below 3 | yes: K Numbers: Shake and Spill | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.STAT.L01.01 | Sort by one rule, then count each group | `/g0-math/sort.html` | yes | meets | yes, none below 3 | yes: K Shapes: Clean-up boxes | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.03 | Level K review: count, order, more, parts of 5, teen numbers | `/g0-math/kreview.html` | yes | meets | yes, none below 3 | yes: K Numbers: Graduation | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.03 | Numbers 11 to 20: 10 and some more | `/g0-math/teen.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.06 | What comes after and before, to 20 | `/g0-math/next.html` | yes | meets | yes, none below 3 | yes: K Numbers: Path race to 20 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.06 | Missing numbers to 20 | `/g0-math/miss.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | named, not wired: none yet: no game practices missing numbers to 20 (waits on a game for it) | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-K1 |
| MATH.NUM.L01.04 | More and less to 20: biggest and smallest | `/g0-math/more.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | named, not wired: none yet: no game practices more and less to 20 (waits on a game for it) | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-K1 |
| MATH.OPS.L01.02 | The same, one more, put together | `/g0-math/join.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard K6 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L01.02 | Take away within 10 | `/g0-math/take.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard K7 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L01.03 | Two parts make the whole (break apart within 10) | `/g0-math/parts.html` | yes | meets | yes, none below 3 | yes: K Numbers: Shake and Spill to Ten | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L01.04 | Ten friends: what makes 10 | `/g0-math/ten.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.05 | Count to 100 by tens | `/g0-math/tens.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L01.01 | Add or take away? Stories within 10 | `/g0-math/which.html` | yes | meets | yes, none below 3 | yes: K Numbers: Story builder | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.MEAS.L01.01 | Longer and shorter: line up the ends, count cubes | `/g0-math/long.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.GEO.L01.02 | Where is it? above, below, beside, between | `/g0-math/where.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L01.02 | Count each one once: in a line, a circle, all over | `/g0-math/count.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard K1,K8,K2 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |

## Math, Grade 1

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.OPS.L02.01 | Add one-digit numbers with counters | `/g1-math/add1.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.02 | Add and take away within 10, mixed | `/g1-math/addsub.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L02.01 | Count and color to 20 | `/g1-math/count20.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard K2 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.NUM.L02.01 | Count by tens to 100 | `/g1-math/tens1.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard K5 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.PV.L02.01 | Tens and ones: make ten bars | `/g1-math/tens2.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard A2 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.PV.L02.01 | Fill in the tens and ones | `/g1-math/tens3.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard A3 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.PV.L02.01 | Two-digit numbers in expanded form (40 + 7) | `/g1-math/tens4.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard A4 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.10 | Add whole tens and ones (30 + 6) | `/g1-math/addt.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.04 | Doubles and doubles + 1 | `/g1-math/dbl.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.PV.L02.01 | Place value of a digit | `/g1-math/pv1.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard AW | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.03 | Count back 1, 2 or 3 | `/g1-math/cback.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.MEAS.L02.02 | Tell time to the hour and half hour (book 1.4 "Clocks"; details when the book comes smaller) | `/g1-math/clock.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.05 | Make a ten to add (8 + 5 = 10 + 3) | `/g1-math/ten.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.06 | Find the missing number (8 + ? = 13; take away by thinking addition) | `/g1-math/miss.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.07 | Add three numbers (find a ten or a double first) | `/g1-math/add3n.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard D7 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.PV.L02.02 | Compare two-digit numbers with >, < and = | `/g1-math/cmp.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.PV.L02.03 | Find 10 more and 10 less | `/g1-math/tenml.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.11 | Take away tens (70 - 30, 56 - 20) | `/g1-math/takt.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.08 | The equal sign: are both sides the same? (true or false, make it true) | `/g1-math/eqs.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges EQ | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.09 | Story problems within 20 (in all, left, how many more, how many put in) | `/g1-math/story.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard W3 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.MEAS.L02.03 | Count pennies, nickels and dimes; make an amount | `/g1-math/coins.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.MEAS.L02.01 | Measure length with cubes (end to end, no gaps); compare lengths | `/g1-math/meas.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.GEO.L02.01 | Shape rules: name a shape by its sides and corners (triangle, square, rectangle, pentagon, hexagon) | `/g1-math/shp.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.GEO.L02.02 | Halves and quarters: cut a whole into equal parts | `/g1-math/half.html` | yes | meets | yes, none below 3 | yes: The Bakery | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.STAT.L02.01 | Picture graphs: read and make one, most, fewest, how many more | `/g1-math/graph.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |
| MATH.OPS.L02.06 | Add and take away review (book 1.4) | `/g1-math/frev.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges C1,A2,A3,A5,A7,S2 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-K1 |

## Math, Grade 2

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.OPS.L03.01 | Add within 100 · One Van | `/g2-math/add1.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.08 | Count up · More for the Kiddush | `/g2-math/add2.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.05 | Add three numbers · Three trays | `/g2-math/add3.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard D6 | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.02 | Add within 1,000 · Chanukah trucks | `/g2-math/add4.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | — | play it at both sizes | L-23 |
|  | Graphs · picture and bar graphs | `/g2-math/data1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Market Street | yes | — | fix the rules it fails | L-23 |
|  | Fair shares · halves, thirds, fourths | `/g2-math/frac1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Bakery | yes | — | fix the rules it fails | L-23 |
|  | Shapes · sides and corners | `/g2-math/geo1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Market Street | yes | — | fix the rules it fails | L-23 |
|  | Length · Gift ribbons | `/g2-math/len1.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | — | play it at both sizes | L-23 |
|  | Centimeters · bookmarks | `/g2-math/len2.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | — | play it at both sizes | L-23 |
|  | Money · The pushka | `/g2-math/money1.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | — | play it at both sizes | L-23 |
|  | Money · The class store | `/g2-math/money2.html` | yes | meets | yes, none below 3 | yes: Market Street | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.11 | Odd and even · pairs | `/g2-math/num1.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges OE | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.04 | Arrays · add the rows | `/g2-math/num2.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | — | play it at both sizes | L-23 |
| MATH.PV.L03.02 | Place Value 1 · Zeidy&#x27;s Kiddush | `/g2-math/pv1.html` | yes | meets | yes, none below 3 | yes: The Cedar Peak Cup P1 | yes | — | play it at both sizes | L-23 |
| MATH.PV.L03.03 | Place Value 2 · Zeidy&#x27;s Slips | `/g2-math/pv2.html` | yes | meets | yes, none below 3 | yes: The Cedar Peak Cup P2 | yes | — | play it at both sizes | L-23 |
| MATH.PV.L03.01 | Place Value 3 · Load the Van | `/g2-math/pv3.html` | yes | meets | yes, none below 3 | yes: The Cedar Peak Cup P3 | yes | — | play it at both sizes | L-23 |
| MATH.PV.L03.04 | Place Value 4 · The Phone Rings | `/g2-math/pv4.html` | yes | meets | yes, none below 3 | yes: The Cedar Peak Cup P4 | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.07 | Subtract within 100 · Tomchei Shabbos | `/g2-math/sub1.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.09 | Subtract within 1,000 · The big store | `/g2-math/sub2.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | — | play it at both sizes | L-23 |
|  | Time · Zeidy&#x27;s clocks | `/g2-math/time1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Market Street | yes | — | fix the rules it fails | L-23 |
| MATH.OPS.L03.06 | Word problems · Kiddush in shul | `/g2-math/word1.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard W1 | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.10 | Word problems within 1,000 · A busy week | `/g2-math/word2.html` | yes | meets | yes, none below 3 | yes: The Builders’ Yard | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.03 | Facts: count on, doubles, make a ten | `/g2-math/fact1.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges C1,A2,A4,A3,A1,A5,A6 | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.03 | Facts: count back, think addition, fact families | `/g2-math/fact2.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges A7,S1,S2,FX | yes | — | play it at both sizes | L-23 |
| MATH.PV.L03.01 | Compare and order numbers to 1,000 (>, <, =) | `/g2-math/pv3.html` | yes | meets | yes, none below 3 | yes: The Cedar Peak Cup P3 | yes | — | play it at both sizes | L-23 |
| MATH.MEAS.L03.05 | Measure: cups, pints, quarts, pounds, kilograms | `/g2-math/cap1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Market Street | yes | — | fix the rules it fails | L-23 |
| MATH.OPS.L03.12 | Times: equal groups, x2, x5, x10 (her Book 4 starts here) | `/g2-math/times0.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | — | play it at both sizes | L-23 |
| MATH.OPS.L03.13 | Equal shares: division as sharing | `/g2-math/share0.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | — | play it at both sizes | L-23 |

## Math, Grade 3

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.OPS.L04.07 | Divide: share or make groups | `/g3-math/div1.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.02 | Divide: times backwards | `/g3-math/div2.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.PV.L04.01 | Round to the nearest 10 or 100 | `/g3-math/est1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
| MATH.OPS.L04.03 | Estimate first | `/g3-math/est2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard R3,R4 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Fractions on a number line | `/g3-math/frac3a.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Bakery | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Equal fractions | `/g3-math/frac3b.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Bakery | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Whole numbers as fractions | `/g3-math/frac3c.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Bakery | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Compare fractions | `/g3-math/frac3d.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Bakery | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | What a fraction means | `/g3-math/frac3e.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Bakery | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
| MATH.OPS.L04.10 | Find the rule in a pattern | `/g3-math/pat1.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges PT | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.04 | Times 0, 1, 2, 5 and 10 | `/g3-math/times1.html` | yes | meets | yes, none below 3 | yes: The Downhill Run | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.05 | Times 3, 4 and 6 | `/g3-math/times2.html` | yes | meets | yes, none below 3 | yes: The Downhill Run | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.06 | Times 7, 8 and 9 | `/g3-math/times3.html` | yes | meets | yes, none below 3 | yes: The Downhill Run | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.01 | Every fact to 10 × 10 | `/g3-math/times4.html` | yes | meets | yes, none below 3 | yes: The Downhill Run | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.08 | Times tens: small fact, then the tens | `/g3-math/times5.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.09 | Two-step stories | `/g3-math/word3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Area: count the squares | `/g3-math/meas3a.html` | yes | meets | yes, none below 3 | named, not wired: The Sky Bridges, level AR | yes | yes (robot, 2026-12-21) | wire its game half (half.js) | L-23 |
| MATH.OPS.L04.11 | Square facts (3 x 3, 4 x 4 ...) | `/g3-math/sq1.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.12 | Divide by 1, 2, 5, 10 with fact families (her Book 7) | `/g3-math/div3.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.13 | Divide by 9 (her Book 7) | `/g3-math/div4.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.PV.L04.02 | Place value to 10,000 | `/g3-math/pv10k.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
| MATH.OPS.L04.14 | Add and subtract 3- and 4-digit numbers | `/g3-math/col3.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Time to the minute, elapsed time | `/g3-math/time3.html` | yes | meets | yes, none below 3 | yes: The Last Cable Car T1,T2,T3 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
| MATH.OPS.L04.15 | Multiply 2- and 3-digit by 1-digit | `/g3-math/mul3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
| MATH.OPS.L04.16 | Divide with remainders | `/g3-math/rem3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Lines, angles, polygons, triangles, quadrilaterals | `/g3-math/geo3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | named, not wired: none yet: no game practices shapes (waits on a game for it) | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Perimeter | `/g3-math/per3.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/l23-g3-area-fresh.json: lowest score 1 | missing or below 3 | yes: The Sky Bridges AR | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |
|  | Length, capacity, weight: change units | `/g3-math/unit3.html` | yes | meets | yes, none below 3 | yes: The Last Cable Car U1,U2 | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-23 |
|  | Tenths and hundredths; money as decimals | `/g3-math/dec3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Harbour Pilot T1,T2,T3 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-23 |

## Math, Grade 4

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.PV.L05.01 | Read and write numbers to 1,000,000 | `/g4-math/pv5a.html` | yes | FAILS MISTAKES M7, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.PV.L05.03 | Each place is worth 10 times the place to its right | `/g4-math/pv5b.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.PV.L05.04 | Compare and order numbers to 1,000,000 | `/g4-math/pv5c.html` | yes | FAILS MISTAKES M7, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.PV.L05.02 | Round big numbers to any place | `/g4-math/pv5d.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.03 | Add big numbers in columns | `/g4-math/add5.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.06 | Subtract big numbers in columns, across zeros | `/g4-math/sub5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.12 | Times and division facts through 12 (x11 from her Book 7) | `/g4-math/fact12.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.13 | Expressions, parentheses and letters (bar model with ?) | `/g4-math/expr5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.04 | Times as many: compare with the bar model | `/g4-math/cmp5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.01 | Multiply 2-, 3- and 4-digit numbers by 1 digit | `/g4-math/mul5b.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.08 | Multiply by multiples of 10 | `/g4-math/mul5a.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.09 | Multiply 2 digits by 2 digits | `/g4-math/mul5c.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.10 | Divide with a remainder; zeros in the quotient | `/g4-math/div5a.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.02 | Long division by 1 digit (after the fluency gate) | `/g4-math/div5b.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.05 | Stories: what the remainder means | `/g4-math/word5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L05.11 | Factors, multiples, prime and composite | `/g4-math/fact5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L06.02 | Divide by 2 digits | `/g5-math/div6b.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.GEO.L05.01 | Lines, rays, angles; measure angles | `/g4-math/ang5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.GEO.L05.02 | Classify triangles and quadrilaterals; symmetry | `/g4-math/shp5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Valley Flight F1,F2,F3 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L05.01 | Equivalent fractions; compare and order | `/g4-math/efr5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The River Run W1 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L05.03 | Mixed numbers | `/g4-math/mix5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The River Run W2 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L05.02 | Add and subtract fractions and mixed numbers | `/g4-math/afr5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The River Run W4 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L05.04 | Decimals: tenths, hundredths, thousandths | `/g4-math/dec5.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The River Run W3 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
|  | Add and subtract decimals | `/g4-math/adec5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Harbour Pilot Q1,Q2 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.MEAS.L05.01 | Change units (customary and metric) | `/g4-math/unit5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Last Cable Car U3,U4,U5 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.MEAS.L05.02 | Area and perimeter | `/g4-math/area5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.STAT.L05.01 | Median, mode, line plots and graphs | `/g4-math/plot5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
|  | Negative numbers on a thermometer | `/g4-math/neg5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges NG | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.GEO.L05.03 | The coordinate grid | `/g4-math/grid5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Valley Flight G1,G2,G3 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |

## Math, Grade 5

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.PV.L06.01 | Place value to billions; powers of ten | `/g5-math/pv6a.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L06.01 | Multiply multi-digit numbers | `/g5-math/mul6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L06.06 | Divide by tens; estimate each quotient digit | `/g5-math/div6a.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L06.02 | Long division by 2 digits | `/g5-math/div6b.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L06.05 | Order of operations | `/g5-math/ord6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L06.07 | Write and read expressions | `/g5-math/expr6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.OPS.L06.08 | Letters for unknowns (bar model to equation) | `/g5-math/eq6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L06.01 | Add and subtract unlike fractions | `/g5-math/ufr6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | named, not wired: The Bakery (level to come; handed over by 2G, 2026-12-18) | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L06.02 | Multiply fractions | `/g5-math/mfr6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | named, not wired: The Bakery (level to come; handed over by 2G, 2026-12-18) | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L06.03 | Divide a fraction by a whole number and a whole by a fraction | `/g5-math/dfr6.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | named, not wired: The Bakery (level to come; handed over by 2G, 2026-12-18) | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.FRAC.L06.04 | Decimals: multiply and divide | `/g5-math/mdec6.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Harbour Pilot C1,C2 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.MEAS.L06.01 | Volume of prisms | `/g5-math/vol6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.GEO.L06.01 | Patterns from rules on the coordinate grid | `/g5-math/cgrid6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |
| MATH.MEAS.L06.02 | Convert units; line plots with fractions | `/g5-math/conv6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard U3,U4 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-45 |

## Math, Grade 6

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.OPS.L07.03 | Exponents and order of operations | `/g6-math/exp7.html` | yes | FAILS MISTAKES M3e, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L07.05 | Properties of numbers | `/g6-math/prop7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.OPS.L07.02 | Multiply and divide decimals | `/g6-math/dec7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Harbour Pilot M1,M2 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L07.02 | Prime factorization, GCF and LCM | `/g6-math/gcf7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Builders’ Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L07.07 | Fractions, decimals and percents | `/g6-math/fdp7.html` | yes | FAILS MISTAKES M3f, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Harbour Pilot P1,P2 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.FRAC.L07.01 | Multiply and divide fractions and mixed numbers | `/g6-math/frac7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L07.01 | Integers: compare, order, add, subtract | `/g6-math/int7a.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L08.02 | Integers: multiply and divide | `/g6-math/int7b.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L07.04 | Write and evaluate expressions; square roots | `/g6-math/expr7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L07.06 | Solve one-step equations | `/g6-math/eq7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L07.02 | Ratios and rates; scale drawings and maps | `/g6-math/ratio7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges RO | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L07.03 | Percent of a number; discount and tax | `/g6-math/pct7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges PU | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.STAT.L07.01 | Mean, median, mode, outliers; box-and-whisker | `/g6-math/stat7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges SD | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.GEO.L07.01 | Area of parallelograms, trapezoids, circles | `/g6-math/area7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges AZ | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.GEO.L07.02 | Surface area and volume | `/g6-math/vol7.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges BX | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.STAT.L08.02 | Probability: simple and compound events | `/g6-math/prob7.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.NUM.L07.05 | Inequalities; graph on the coordinate plane | `/g6-math/quad7.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/m2-scene-rev2.json: lowest score 2 | missing or below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |

## Math, Grade 7

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.NUM.L08.01 | Rational numbers: add and subtract (fractions and decimals below zero) | `/g7-math/rat8a.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L08.03 | Rational numbers: multiply and divide | `/g7-math/rat8b.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L08.04 | Fractions as decimals that end or repeat | `/g7-math/dec8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Harbour Pilot N1,N2 | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L08.03 | Distributive property; combine like terms to simplify | `/g7-math/simp8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L08.04 | Two-step equations; write equations | `/g7-math/eq8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L08.05 | Rational number stories (four quadrants, below sea level) | `/g7-math/story8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L08.05 | Variables on each side; inequalities | `/g7-math/ineq8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L08.01 | Ratios, unit rates, proportions; proportional relationships | `/g7-math/prop8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.GEO.L08.01 | Scale drawings, similar figures | `/g7-math/scale8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L08.02 | Percent: proportion, equation, percent of change | `/g7-math/pct8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L08.06 | Simple interest (rebbe checks: ribbis) | `/g7-math/int8.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.GEO.L08.02 | Circles: circumference and area | `/g7-math/circ8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.GEO.L08.03 | Volume of prisms and cylinders | `/g7-math/geo8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |

## Math, Grade 8

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| MATH.FUNC.L09.01 | Functions and sequences | `/g8-math/fn9.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L09.01 | Slope, rate of change, direct variation | `/g8-math/slope9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L09.03 | Solve multi-step linear equations | `/g8-math/solve9.html` | yes | FAILS MISTAKES M3d, M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.FUNC.L09.02 | Slope-intercept form; write linear equations | `/g8-math/line9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L09.04 | Systems of equations | `/g8-math/sys9.html` | yes | FAILS MISTAKES M3d, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.ALG.L09.02 | Exponents, negative exponents, scientific notation | `/g8-math/exp9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
|  | Linear and nonlinear functions | `/g8-math/nonlin9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges NL | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L09.02 | Square roots and the real numbers | `/g8-math/root9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L09.01 | Rational or irrational: real or not? | `/g8-math/real9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.NUM.L09.03 | Estimate a square root between two whole numbers | `/g8-math/est9.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges ES | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.NUM.L09.04 | Repeating decimals to fractions | `/g8-math/rep9.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.GEO.L09.03 | The Pythagorean theorem and the distance formula | `/g8-math/pyth9.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges PY | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.GEO.L09.01 | Angles, congruent triangles, transformations | `/g8-math/tran9.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/m2-scene-rev2.json: lowest score 2 | missing or below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | fix the rules it fails | L-68 |
| MATH.GEO.L09.02 | Short proofs: angles, congruent triangles | `/g8-math/ang9.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.GEO.L09.04 | Volume and surface area: cylinders, cones, spheres | `/g8-math/vol9.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.STAT.L09.01 | Data: variation, box plots; probability and counting | `/g8-math/data9.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |
| MATH.STAT.L09.02 | Two-way tables | `/g8-math/table9.html` | yes | meets | yes, none below 3 | yes: The Sky Bridges | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | L-68 |

## Word Study and Spelling, Kindergarten

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.GK.R01 | Read pictures from left to right | `/k-read/r1.html` | yes | — | — | yes: K ABC: The Picture Train | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R02 | Hear rhymes | `/k-read/r2.html` | yes | — | — | yes: K ABC: Rhyme Pond | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R03 | Clap word parts | `/k-read/r3.html` | yes | — | — | yes: K ABC: Drum Hill | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R04 | Hear the first sound | `/k-read/r4.html` | yes | — | — | yes: K ABC: Sound Garden | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R05 | The letter for sun (s) | `/k-read/r5.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R06 | The letter for apple (a) | `/k-read/r6.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R07 | The letter for top (t) | `/k-read/r7.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R08 | The letter for pot (p) | `/k-read/r8.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R09 | Blend sounds into a word | `/k-read/r9.html` | yes | — | — | yes: K ABC: The Word Slide | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R10 | The letter for igloo (i) | `/k-read/r10.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R11 | The letter for nest (n) | `/k-read/r11.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R12 | The letter for moon (m) | `/k-read/r12.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R13 | The letter for dog (d) | `/k-read/r13.html` | yes | — | — | yes: K ABC: Meet the letter | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R14 | Every sound in a word (sound boxes) | `/k-read/r14.html` | yes | — | — | yes: K ABC: Sound Boxes | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R15 | Review A: 8 letters | `/k-read/r15.html` | yes | — | — | yes: K ABC: Review Day | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS1 |
| WS.GK.R16 | The sound g | `/k-read/r16.html` | yes | — | — | yes: K ABC: Sound Hunt | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R17 | The sound o | `/k-read/r17.html` | yes | — | — | yes: K ABC: Sound Hunt | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R18 | The sound c | `/k-read/r18.html` | yes | — | — | yes: K ABC: Sound Hunt | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R19 | The sound k | `/k-read/r19.html` | yes | — | — | yes: K ABC: Sound Hunt | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R20 | The sound e | `/k-read/r20.html` | yes | — | — | yes: K ABC: Sound Hunt | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R21 | The sound u | `/k-read/r21.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R22 | The sound r | `/k-read/r22.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R23 | The sound h | `/k-read/r23.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R24 | The sound b | `/k-read/r24.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R25 | The sound f | `/k-read/r25.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R26 | The sound l | `/k-read/r26.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R27 | The sound j | `/k-read/r27.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R28 | The sound v | `/k-read/r28.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R29 | The sound w | `/k-read/r29.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R30 | The sound y | `/k-read/r30.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R31 | The sound z | `/k-read/r31.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R32 | Review B: x and qu | `/k-read/r32.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R33 | Letter names, the ABC | `/k-read/r33.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R34 | Big and small letters | `/k-read/r34.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R35 | Short vowel sounds | `/k-read/r35.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R36 | Read a short word | `/k-read/r36.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R37 | Every sound in a longer word | `/k-read/r37.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R38 | Heart words 1 | `/k-read/r38.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R39 | Heart words 2 | `/k-read/r39.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R40 | Review C | `/k-read/r40.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R41 | My first sentence | `/k-read/r41.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R42 | Things and doing words | `/k-read/r42.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R43 | sh, ch, th; s for more than one | `/k-read/r43.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R44 | A little story | `/k-read/r44.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R45 | Another little story | `/k-read/r45.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |
| WS.GK.R46 | Graduation: I can read! | `/k-read/r46.html` | yes | — | — | named, not wired: K ABC | — | — | run the rules check (audit.py) | WS1 |

## Word Study and Spelling, Grade 1

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G1.U01 | Short a | `/g1-words/ws1.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U02 | Short i | `/g1-words/ws2.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U03 | Short o | `/g1-words/ws3.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U04 | Short e | `/g1-words/ws4.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U05 | Short u | `/g1-words/ws5.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U05B | Double endings ck, ff, ll, ss | `/g1-words/ws5b.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U06 | Blends | `/g1-words/ws6.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U07 | Digraphs th, sh | `/g1-words/ws7.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U08 | Digraphs ch, tch, wh, ph | `/g1-words/ws8.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U08B | Endings ng, nk | `/g1-words/ws8b.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U08C | x, qu, zz | `/g1-words/ws8c.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U09 | Long a (a_e) | `/g1-words/ws9.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U09B | Long a (ai, ay) | `/g1-words/ws9b.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U10 | Long i (i_e) | `/g1-words/ws10.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U11 | Long o and u (o_e, u_e) | `/g1-words/ws11.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U12 | Long e (e, ee, ea) | `/g1-words/ws12.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U13 | Long o (o, oa, ow) | `/g1-words/ws13.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U14 | Long i (i, y, igh) | `/g1-words/ws14.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U15 | r-controlled vowels | `/g1-words/ws15.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U16 | Diphthongs ou, ow, oi, oy | `/g1-words/ws16.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.U16B | oo (moon, book) | `/g1-words/ws16b.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS1 |
| WS.G1.R22 | two-part words (sunset, napkin) | `/g1-words/parts.html` | yes | — | — | named, not wired: Snowline | — | — | run the rules check (audit.py) | WS1 |
| WS.G1.R23 | endings -s, -ing, -ed | `/g1-words/ends.html` | yes | — | — | named, not wired: Snowline | — | — | run the rules check (audit.py) | WS1 |

## Word Study and Spelling, Grade 2

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G2.U01 | short a and i | `/g2-words/ws1.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U02 | short e, o, u | `/g2-words/ws2.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U03 | two-letter blends | `/g2-words/ws3.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U04 | short and long a | `/g2-words/ws4.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U05 | short i and i_e | `/g2-words/ws5.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U06 | short o and o_e | `/g2-words/ws6.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U07 | short u and u_e | `/g2-words/ws7.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U08 | soft c and g | `/g2-words/ws8.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U09 | digraphs ch, tch, sh, ph, th, ng, wh | `/g2-words/ws9.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U10 | three-letter blends | `/g2-words/ws10.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U11 | long a (ai, ay, ea, eigh, ey) | `/g2-words/ws11.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U12 | long i (i, y, igh, ie) | `/g2-words/ws12.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U13 | long o (o, oa, ow, oe) | `/g2-words/ws13.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U14 | long e (e, ee, ea, ie, y, ey) | `/g2-words/ws14.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U15 | long u (u_e, ew, ue, u) | `/g2-words/ws15.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U16 | silent letters (wr, kn, gn, mb, sc) | `/g2-words/ws16.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U17 | r-controlled er, ir, ur, or | `/g2-words/ws17.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U18 | or, ore, oar, ar | `/g2-words/ws18.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U19 | eer, ere, ear | `/g2-words/ws19.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U20 | are, air, ear, ere | `/g2-words/ws20.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U21 | ou, ow | `/g2-words/ws21.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U22 | oy, oi | `/g2-words/ws22.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U23 | variant vowels (oo, ew, ue, ui) | `/g2-words/ws23.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U24 | a, aw, au, augh, al, ough | `/g2-words/ws24.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U25 | ea, ou, y as short vowels | `/g2-words/ws25.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U26 | closed and open syllables | `/g2-words/ws26.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U27 | VCe syllables | `/g2-words/ws27.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U28 | consonant + le | `/g2-words/ws28.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U29 | vowel team syllables | `/g2-words/ws29.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |
| WS.G2.U30 | r-controlled syllables | `/g2-words/ws30.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS2 |

## Word Study and Spelling, Grade 3

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G3.U01 | Short vowels in words with blends | `/g3-words/ws1.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U02 | Long a: a_e, ai, ay | `/g3-words/ws2.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U03 | Long e: ee, ea, y, ey | `/g3-words/ws3.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U04 | Long i: i_e, igh, y, ie | `/g3-words/ws4.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U05 | Long o: o_e, oa, ow, oe | `/g3-words/ws5.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U06 | The oo in moon: u_e, ew, ue, oo | `/g3-words/ws6.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U07 | Soft c and g; tch and dge | `/g3-words/ws7.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U08 | Three-letter blends: shr, thr, scr, spl, squ, str | `/g3-words/ws8.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U09 | Silent letters: kn, wr, gn, mb | `/g3-words/ws9.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U10 | r-controlled ar, or, ore | `/g3-words/ws10.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U11 | r-controlled er, ir, ur | `/g3-words/ws11.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U12 | ou, ow, oi, oy | `/g3-words/ws12.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U13 | aw, au, al | `/g3-words/ws13.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U14 | Plurals: -s and -es | `/g3-words/ws14.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U15 | Plurals: y to ies, or just s | `/g3-words/ws15.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U16 | Endings -ed and -ing (no change) | `/g3-words/ws16.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U17 | Double the last letter: -ing, -ed | `/g3-words/ws17.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U18 | Drop the e: -ing, -ed | `/g3-words/ws18.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U19 | y to i before -ed, -es, -er, -est | `/g3-words/ws19.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U20 | Compound words | `/g3-words/ws20.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U21 | Contractions | `/g3-words/ws21.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U22 | Prefixes un-, re-, pre-, dis- | `/g3-words/ws22.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U23 | Suffixes -ful, -less, -ly | `/g3-words/ws23.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U24 | Homophones | `/g3-words/ws24.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U25 | Closed syllables: split between two consonants | `/g3-words/ws25.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U26 | Open syllables: a long vowel at the end of the first part | `/g3-words/ws26.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U27 | Vowel team and r-controlled syllables | `/g3-words/ws27.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |
| WS.G3.U28 | Consonant + le syllables | `/g3-words/ws28.html` | planned | — | — | named, not wired: Snowline | — | — | build the lesson | WS3 |

## Word Study and Spelling, Grade 4

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G4.U01 | Short Vowels | `/g4-words/ws1.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U02 | Long a | `/g4-words/ws2.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U03 | Long e | `/g4-words/ws3.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U04 | Long i | `/g4-words/ws4.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U05 | Long o | `/g4-words/ws5.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U06 | Prefixes | `/g4-words/ws6.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U07 | Digraphs | `/g4-words/ws7.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U08 | Three-Letter Blends | `/g4-words/ws8.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U09 | r-Controlled Vowels /är/ and /ôr/ | `/g4-words/ws9.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U10 | Suffixes | `/g4-words/ws10.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U11 | r-Controlled Vowels er, ir, ur | `/g4-words/ws11.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U12 | Silent Letters | `/g4-words/ws12.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U13 | Soft c and g | `/g4-words/ws13.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U14 | Plurals | `/g4-words/ws14.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U15 | Compound Words | `/g4-words/ws15.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U16 | Inflectional Endings | `/g4-words/ws16.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U17 | Inflectional Endings: y to i | `/g4-words/ws17.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U18 | /ü/, /ů/ and /ū/ | `/g4-words/ws18.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U19 | Diphthongs /oi/ and /ou/ | `/g4-words/ws19.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U20 | Variant Vowel /ô/ | `/g4-words/ws20.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U21 | Closed Syllables | `/g4-words/ws21.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U22 | Open Syllables | `/g4-words/ws22.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U23 | Vowel Teams | `/g4-words/ws23.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U24 | r-Controlled Vowel Syllables | `/g4-words/ws24.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U25 | Consonant + le Syllables | `/g4-words/ws25.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U26 | /ən/ | `/g4-words/ws26.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U27 | Homophones | `/g4-words/ws27.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |
| WS.G4.U28 | Prefixes and Suffixes | `/g4-words/ws28.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS4 |

## Word Study and Spelling, Grade 5

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G5.U01 | Short Vowels | `/g5-words/ws1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U02 | Long Vowels | `/g5-words/ws2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U03 | Words with /uˉ /, /u̇/, and /ü/ | `/g5-words/ws3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U04 | r-Controlled Vowels | `/g5-words/ws4.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U05 | r-Controlled Vowel /ûr/ | `/g5-words/ws5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U06 | Variant Vowel /ô/; Diphthongs /oi/, /ou/ | `/g5-words/ws6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U07 | Plurals | `/g5-words/ws7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U08 | Inflectional Endings | `/g5-words/ws8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U09 | Contractions | `/g5-words/ws9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U10 | Closed Syllables | `/g5-words/ws10.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U11 | Open Syllables | `/g5-words/ws11.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U12 | Open Syllables (V/V) | `/g5-words/ws12.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U13 | Vowel Team Syllables | `/g5-words/ws13.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U14 | Consonant + le Syllables | `/g5-words/ws14.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS5 |
| WS.G5.U15 | r-Controlled Vowel Syllables | `/g5-words/ws15.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U16 | Words with Final /әl/ and /әn/ | `/g5-words/ws16.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U17 | Prefixes | `/g5-words/ws17.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U18 | Homographs | `/g5-words/ws18.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U19 | Words with /chәr/ and /zhәr/ | `/g5-words/ws19.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U20 | Suffixes -ance and -ence | `/g5-words/ws20.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U21 | Suffixes | `/g5-words/ws21.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U22 | Homophones | `/g5-words/ws22.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U23 | Prefixes | `/g5-words/ws23.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U24 | Suffixes -less and -ness | `/g5-words/ws24.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U25 | Suffix -ion | `/g5-words/ws25.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U26 | Words with Latin Roots | `/g5-words/ws26.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U27 | Number Prefixes uni-, bi-, tri-, cent- | `/g5-words/ws27.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |
| WS.G5.U28 | Suffixes -ible and -able | `/g5-words/ws28.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS5 |

## Word Study and Spelling, Grade 6

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G6.U01 | Greek roots tele, phon, graph, scope | `/g6-words/ws1.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U02 | Greek roots bio, geo, logy, meter | `/g6-words/ws2.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U03 | Latin roots dict, scrib and script | `/g6-words/ws3.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U04 | Latin roots rupt, struct and mot | `/g6-words/ws4.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U05 | Latin roots vis, vid and aud | `/g6-words/ws5.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U06 | Latin roots ject, duct and duce | `/g6-words/ws6.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U07 | Latin roots vert, vers and pend | `/g6-words/ws7.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U08 | Prefixes in, im, il, ir: not | `/g6-words/ws8.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U09 | Prefixes anti, inter, super, semi | `/g6-words/ws9.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U10 | Prefixes con, com, col, cor: with | `/g6-words/ws10.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U11 | Suffixes ous, ious, eous | `/g6-words/ws11.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U12 | Suffixes ant, ent and ient | `/g6-words/ws12.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U13 | Suffixes ive, ative and itive | `/g6-words/ws13.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U14 | Suffixes ment, ity and ship | `/g6-words/ws14.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U15 | Adding a suffix: drop the e or keep it | `/g6-words/ws15.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |
| WS.G6.U16 | Adding a suffix: double the last letter or not | `/g6-words/ws16.html` | yes | meets | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | a person looks at 1366 and phone size | WS6 |

## Word Study and Spelling, Grade 7

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G7.U01 | Latin roots spir, flect and fract | `/g7-words/ws1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U02 | Latin roots ced, cede, ceed and cess | `/g7-words/ws2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U03 | Latin roots voc, voke, cap and cept | `/g7-words/ws3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U04 | Greek roots chron, auto, micro, photo | `/g7-words/ws4.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U05 | Greek roots therm, hydr, path | `/g7-words/ws5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U06 | Word families: a silent letter you can hear (sign, signal) | `/g7-words/ws6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U07 | Word families: the vowel changes (compete, competition) | `/g7-words/ws7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U08 | The quiet vowel: find it in a word from the same family | `/g7-words/ws8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U09 | Often mixed up: affect, effect, accept, except | `/g7-words/ws9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: Snowline | yes | yes (robot, 2026-12-21) | fix the rules it fails | WS6 |
| WS.G7.U10 | Often mixed up: than, then, lose, loose, quiet, quite | `/g7-words/ws10.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G7.U11 | Often mixed up: advice, advise, breath, breathe | `/g7-words/ws11.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G7.U12 | Endings tion, sion and cian | `/g7-words/ws12.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G7.U13 | Prefix ad becomes ac, af, al, an, ap, at | `/g7-words/ws13.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G7.U14 | Number roots mono, poly, multi, kilo, milli | `/g7-words/ws14.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |

## Word Study and Spelling, Grade 8

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| WS.G8.U01 | Latin roots ten, tain and ver | `/g8-words/ws1.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U02 | Latin roots grad, gress, sequ and secu | `/g8-words/ws2.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U03 | Greek roots phys, astr, cycl | `/g8-words/ws3.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U04 | Words in directions: analyze, evaluate, evidence, summarize | `/g8-words/ws4.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U05 | Words in directions: compare, contrast, cause, consequence | `/g8-words/ws5.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U06 | Words from French: que, ette, ch says sh | `/g8-words/ws6.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U07 | Words from Greek: ph, ch says k, y says i | `/g8-words/ws7.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U08 | Silent letters in word families (column, columnist) | `/g8-words/ws8.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U09 | Endings ary, ery, ory | `/g8-words/ws9.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U10 | Families with ant, ance, ent, ence | `/g8-words/ws10.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U11 | Words people often misspell | `/g8-words/ws11.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |
| WS.G8.U12 | Review: the spelling rules for suffixes | `/g8-words/ws12.html` | yes | — | — | yes: Snowline | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | WS6 |

## Grammar, capitals and punctuation, Grade 2

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| GRAM.L02.01 | Sentences and fragments | `/grammar/g2-1.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.02 | Statements and questions | `/grammar/g2-2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.03 | Commands and exclamations | `/grammar/g2-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.04 | Subjects: the naming part | `/grammar/g2-4.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.05 | Predicates: the telling part | `/grammar/g2-5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.06 | Joining two subjects or two predicates with and | `/grammar/g2-6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.07 | Nouns: people, places, things | `/grammar/g2-7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.08 | Plural nouns with -s and -es | `/grammar/g2-8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.09 | Proper nouns: names, days, months, holidays | `/grammar/g2-9.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.10 | Irregular plural nouns (men, feet, children) | `/grammar/g2-10.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.11 | Collective nouns (a flock, a class) | `/grammar/g2-11.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.12 | Possessive nouns ('s) | `/grammar/g2-12.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L02.01 | Commas in a series and in dates | `/grammar/g2-13.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.13 | Action verbs | `/grammar/g2-14.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.14 | Present-tense verbs (-s with one) | `/grammar/g2-15.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.15 | Past-tense verbs (-ed) | `/grammar/g2-16.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.16 | Future-tense verbs (will) | `/grammar/g2-17.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.17 | is, are, was, were | `/grammar/g2-18.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.18 | has, have, had (helping verbs) | `/grammar/g2-19.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.19 | Irregular past verbs (went, saw, came) | `/grammar/g2-20.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.20 | Contractions with not | `/grammar/g2-21.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.21 | Pronouns (I, you, he, it, we, they) | `/grammar/g2-22.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.22 | I and me | `/grammar/g2-23.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.23 | Possessive pronouns (my, his, our, their) | `/grammar/g2-24.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.24 | Contractions with pronouns (I'm, he's, we're) | `/grammar/g2-25.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.25 | Adjectives: what kind, how many | `/grammar/g2-26.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.26 | Articles a, an, the | `/grammar/g2-27.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.27 | Adjectives that compare (-er, -est) | `/grammar/g2-28.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.28 | Adverbs: how, when, where | `/grammar/g2-29.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.29 | Prepositions (in, on, under) | `/grammar/g2-30.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L02.30 | Compound sentences with and, but | `/grammar/g2-31.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L02.02 | Quotation marks for what someone says | `/grammar/g2-32.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L02.03 | Titles of books | `/grammar/g2-33.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |

## Grammar, capitals and punctuation, Grade 3

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| GRAM.L03.01 | Sentences and fragments (review from Grade 2, deeper) | `/grammar/g3-1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.02 | Statements and questions | `/grammar/g3-2.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.01 | Capitals and end marks | `/grammar/g3-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.03 | Commands | `/grammar/g3-4.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.04 | Exclamations | `/grammar/g3-5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.02 | Punctuating commands and exclamations | `/grammar/g3-6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.05 | Subjects | `/grammar/g3-7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.06 | Multiword subjects | `/grammar/g3-8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.07 | Complete sentences and fragments | `/grammar/g3-9.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.08 | Predicates | `/grammar/g3-10.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.09 | Compound predicates | `/grammar/g3-11.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.10 | Simple sentences | `/grammar/g3-12.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.11 | Compound sentences | `/grammar/g3-13.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.03 | Punctuating simple and compound sentences | `/grammar/g3-14.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.12 | Nouns | `/grammar/g3-15.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.13 | Concrete and abstract nouns | `/grammar/g3-16.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.04 | Capitalizing proper nouns | `/grammar/g3-17.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.14 | Singular and plural nouns | `/grammar/g3-18.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.15 | Plurals: y to -ies | `/grammar/g3-19.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.05 | Punctuating the four kinds of sentences | `/grammar/g3-20.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.16 | Irregular plurals and collective nouns | `/grammar/g3-21.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.17 | Spelling plural nouns | `/grammar/g3-22.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.18 | Special nouns | `/grammar/g3-23.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.06 | Commas | `/grammar/g3-24.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.19 | Combining sentences | `/grammar/g3-25.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.20 | Singular possessive nouns | `/grammar/g3-26.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.21 | Plural possessive nouns | `/grammar/g3-27.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.07 | Apostrophes in possessive nouns | `/grammar/g3-28.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.22 | Verbs | `/grammar/g3-29.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.23 | Action verbs | `/grammar/g3-30.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.08 | Quotation marks, and colons in time | `/grammar/g3-31.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.24 | Present-tense verbs | `/grammar/g3-32.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.25 | Subject-verb agreement | `/grammar/g3-33.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.26 | Past-tense verbs | `/grammar/g3-34.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.09 | Abbreviations and name titles | `/grammar/g3-35.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.27 | Future-tense verbs | `/grammar/g3-36.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.28 | Agreement with future-tense verbs | `/grammar/g3-37.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.10 | Book titles | `/grammar/g3-38.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.29 | Combining sentences with verbs | `/grammar/g3-39.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.30 | Linking verbs | `/grammar/g3-40.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.11 | End marks and complete sentences | `/grammar/g3-41.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.31 | Contractions with not | `/grammar/g3-42.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.12 | Using apostrophes | `/grammar/g3-43.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.32 | Main and helping verbs | `/grammar/g3-44.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.13 | Commas and quotation marks in dialogue | `/grammar/g3-45.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.33 | Complex sentences | `/grammar/g3-46.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.34 | Subordinating conjunctions (because, when, if) | `/grammar/g3-47.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.14 | Commas in complex sentences | `/grammar/g3-48.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.35 | Irregular verbs | `/grammar/g3-49.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.36 | Forms of have and do | `/grammar/g3-50.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.37 | Pronouns | `/grammar/g3-51.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.38 | Pronoun agreement | `/grammar/g3-52.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.39 | Singular and plural pronouns | `/grammar/g3-53.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.40 | Subject pronouns | `/grammar/g3-54.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.41 | Object pronouns | `/grammar/g3-55.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.42 | Pronoun-verb agreement | `/grammar/g3-56.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.43 | Possessive pronouns | `/grammar/g3-57.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.44 | Stand-alone possessive and reflexive pronouns | `/grammar/g3-58.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.45 | Pronoun-verb contractions | `/grammar/g3-59.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g3-q-fix2-rev3.json: lowest score 1 | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.46 | Contractions vs possessive pronouns (it's, its) | `/grammar/g3-60.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.47 | Adjectives | `/grammar/g3-61.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.48 | Articles | `/grammar/g3-62.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.15 | Commas in a series and in dates | `/grammar/g3-63.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.49 | Adjectives that compare | `/grammar/g3-64.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.50 | Comparing with spelling changes | `/grammar/g3-65.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.51 | Adverbs that tell how | `/grammar/g3-66.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.52 | Adverbs that tell where and when | `/grammar/g3-67.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.53 | Adverbs that compare | `/grammar/g3-68.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.54 | Using more and most | `/grammar/g3-69.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.55 | Prepositions | `/grammar/g3-70.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L03.56 | Prepositional phrases | `/grammar/g3-71.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L03.16 | Commas after introductory words | `/grammar/g3-72.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |

## Grammar, capitals and punctuation, Grade 4

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| GRAM.L04.01 | Four kinds of sentences | `/grammar/g4-1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.02 | Subjects and predicates | `/grammar/g4-2.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.03 | Compound subjects and predicates | `/grammar/g4-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.04 | Compound sentences and conjunctions | `/grammar/g4-4.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.05 | Complex sentences | `/grammar/g4-5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.06 | Run-on sentences and how to fix them | `/grammar/g4-6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.07 | Common and proper nouns | `/grammar/g4-7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.08 | Singular and plural nouns | `/grammar/g4-8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.09 | Irregular and collective nouns | `/grammar/g4-9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.10 | Possessive nouns | `/grammar/g4-10.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L04.01 | Plurals and possessives (when to use the apostrophe) | `/grammar/g4-11.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.11 | Action verbs | `/grammar/g4-12.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.12 | Verb tenses: past, present, future | `/grammar/g4-13.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.13 | Subject-verb agreement | `/grammar/g4-14.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.14 | Main and helping verbs | `/grammar/g4-15.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.15 | Progressive verbs (is running, was running) | `/grammar/g4-16.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.16 | Linking verbs | `/grammar/g4-17.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.17 | Irregular verbs | `/grammar/g4-18.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.18 | Modal helpers (can, may, must) | `/grammar/g4-19.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.19 | Pronouns and antecedents | `/grammar/g4-20.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.20 | Subject and object pronouns | `/grammar/g4-21.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.21 | Pronoun-verb agreement | `/grammar/g4-22.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.22 | Possessive pronouns | `/grammar/g4-23.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.23 | Pronouns and homophones (their, there, they're) | `/grammar/g4-24.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.24 | Adjectives | `/grammar/g4-25.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.25 | Order of adjectives | `/grammar/g4-26.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.26 | Adjectives that compare | `/grammar/g4-27.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.27 | Comparing with more and most | `/grammar/g4-28.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.28 | Comparing with good and bad | `/grammar/g4-29.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.29 | Adverbs | `/grammar/g4-30.html` | yes | FAILS MISTAKES M3c, M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.30 | Adverbs that compare | `/grammar/g4-31.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.31 | Negatives (no double negatives) | `/grammar/g4-32.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.32 | Prepositions and prepositional phrases | `/grammar/g4-33.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.33 | Sentence combining | `/grammar/g4-34.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L04.02 | Commas: introductory words, direct address, series | `/grammar/g4-36.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L04.03 | Quotation marks and dialogue | `/grammar/g4-37.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L04.04 | Titles | `/grammar/g4-38.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L04.05 | Abbreviations | `/grammar/g4-39.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L04.06 | Letters: greeting, closing, commas | `/grammar/g4-40.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L04.34 | Commonly confused words (to, too, two) | `/grammar/g4-35.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |

## Grammar, capitals and punctuation, Grade 5

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| GRAM.L05.01 | Sentences | `/grammar/g5-1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.02 | Commands and exclamations | `/grammar/g5-2.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.03 | Subjects and predicates | `/grammar/g5-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.04 | Compound subjects and predicates | `/grammar/g5-4.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L05.01 | Commas | `/grammar/g5-5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.05 | Compound sentences and conjunctions | `/grammar/g5-6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.06 | Run-on sentences | `/grammar/g5-7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L05.02 | Punctuation in compound sentences | `/grammar/g5-8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.07 | Sentence combining | `/grammar/g5-9.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.08 | Complex sentences | `/grammar/g5-10.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.09 | Run-ons and fragments: correcting them | `/grammar/g5-11.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.10 | Common and proper nouns | `/grammar/g5-12.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.11 | Concrete and abstract nouns | `/grammar/g5-13.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L05.03 | Capitalizing proper nouns | `/grammar/g5-14.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.12 | Singular and plural nouns | `/grammar/g5-15.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.13 | More plurals and collective nouns |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.14 | Irregular plural nouns |  | no | — | — | named, not wired: The Switch Yard, line P2 Irregular Plurals (from 1.0) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.15 | Appositives |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.16 | Possessive nouns |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.17 | Plural possessive nouns |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.18 | Prepositional phrases |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.19 | Nouns in prepositional phrases |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| MECH.L05.04 | Punctuating titles and letters |  | no | — | — | named, not wired: The Case Files (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.20 | Action verbs |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.21 | Subject-verb agreement |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.22 | Verb tenses |  | no | — | — | named, not wired: The Switch Yard, line T3 Walked, Walk, Will Walk (from 1.0) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.23 | Avoid shifting tenses |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.24 | Main and helping verbs |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.25 | Participles and perfect tenses |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.26 | Linking verbs |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| MECH.L05.05 | Punctuating titles and product names |  | no | — | — | named, not wired: The Case Files (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.27 | Irregular verbs |  | no | — | — | named, not wired: The Switch Yard, line F2 Sang, Brought, Thought 2 (from 1.0) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.28 | Pronouns and antecedents |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.29 | Kinds of pronouns |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.30 | Subject and object pronouns | `/grammar/g5-35.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L05.06 | Quotation marks in dialogue | `/grammar/g5-36.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.31 | Indefinite and other pronouns | `/grammar/g5-37.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.32 | Pronoun-verb agreement | `/grammar/g5-38.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.33 | Subject pronoun-verb contractions | `/grammar/g5-39.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g5-l4-a-rd2.json: lowest score 2 | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L05.07 | Abbreviations | `/grammar/g5-40.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.34 | Possessive pronouns | `/grammar/g5-41.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L05.08 | Apostrophes, possessives and reflexive pronouns | `/grammar/g5-42.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.35 | Homophones | `/grammar/g5-43.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.36 | Possessive pronouns and contractions that sound alike | `/grammar/g5-44.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L05.09 | Punctuating poetry | `/grammar/g5-45.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.37 | Pronouns and homophones | `/grammar/g5-46.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g5-l4-c-rev3.json: lowest score 1 | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.38 | Independent and dependent clauses | `/grammar/g5-47.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.39 | Appositives in sentences | `/grammar/g5-48.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: docs/v2-gallery/reviews/grammar-g5-l4-c-rev3.json: lowest score 1 | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.40 | Clauses | `/grammar/g5-49.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L05.41 | More about complex sentences |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| MECH.L05.10 | Commas with clauses |  | no | — | — | named, not wired: The Case Files (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.42 | Adjectives |  | no | — | — | named, not wired: The Switch Yard, line D2 Describing Words 2 (from 1.0) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.43 | Order of adjectives |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| MECH.L05.11 | Capitalization and punctuation |  | no | — | — | named, not wired: The Case Files (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.44 | Adjectives that compare |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.45 | Using more and most |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.46 | Comparing with good and bad |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.47 | Adverbs |  | no | — | — | named, not wired: The Switch Yard, line A2 How Did He Do It? 2 (from 1.0) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.48 | Adverbs before adjectives and other adverbs |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| MECH.L05.12 | Capitals and abbreviations in letters |  | no | — | — | named, not wired: The Case Files (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.49 | Adverbs that compare |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.50 | Negatives and negative contractions |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.51 | Correcting double negatives |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.52 | Combining sentences |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| MECH.L05.13 | Commas and colons |  | no | — | — | named, not wired: The Case Files (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.53 | Prepositional phrases as adjectives |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.54 | Prepositional phrases as adverbs |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |
| GRAM.L05.55 | Pronouns in prepositional phrases |  | no | — | — | named, not wired: The Switch Yard (level to come) | — | — | write and build the lesson | no seat yet |

## Grammar, capitals and punctuation, Grade 6

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| GRAM.L06.01 | The four kinds of sentences; subject and predicate | `/grammar/g6-1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.02 | Fragments and run-ons | `/grammar/g6-2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.03 | Compound subjects, predicates and sentences | `/grammar/g6-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.04 | Common, proper, collective and compound nouns | `/grammar/g6-4.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.05 | Possessive nouns and appositives | `/grammar/g6-5.html` | yes | FAILS MISTAKES M3c, M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.06 | Action verbs: direct and indirect objects | `/grammar/g6-6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.07 | Transitive and intransitive verbs | `/grammar/g6-7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.08 | Linking verbs, predicate nouns and adjectives | `/grammar/g6-8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.09 | Principal parts of verbs | `/grammar/g6-9.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.10 | Present, past and future perfect tenses | `/grammar/g6-10.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.11 | Progressive forms | `/grammar/g6-11.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.12 | Irregular verbs (lie, lay; sit, set; rise, raise) | `/grammar/g6-12.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.13 | Personal pronouns: subject and object case | `/grammar/g6-13.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.14 | Pronouns and antecedents: agreement | `/grammar/g6-14.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.15 | Possessive pronouns and contractions | `/grammar/g6-15.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.16 | Indefinite pronouns and agreement | `/grammar/g6-16.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.17 | Reflexive and intensive pronouns | `/grammar/g6-17.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.18 | Interrogative and demonstrative pronouns | `/grammar/g6-18.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.19 | Adjectives and articles; proper adjectives | `/grammar/g6-19.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.20 | Comparing adjectives | `/grammar/g6-20.html` | yes | FAILS MISTAKES M3c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.21 | Adverbs; comparing adverbs | `/grammar/g6-21.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.22 | Adjective or adverb (good, well; bad, badly) | `/grammar/g6-22.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.23 | Avoiding double negatives | `/grammar/g6-23.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.24 | Prepositions and prepositional phrases | `/grammar/g6-24.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.25 | Pronouns as objects of prepositions | `/grammar/g6-25.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.26 | Conjunctions: coordinating and correlative | `/grammar/g6-26.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.27 | Interjections | `/grammar/g6-27.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.28 | Independent and dependent clauses | `/grammar/g6-28.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.29 | Adjective clauses (who, which, that) | `/grammar/g6-29.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.30 | Adverb clauses | `/grammar/g6-30.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.31 | Noun clauses | `/grammar/g6-31.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.32 | Simple, compound, complex sentences | `/grammar/g6-32.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.33 | Subject-verb agreement: compound subjects | `/grammar/g6-33.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.34 | Agreement with indefinite pronouns and inverted sentences | `/grammar/g6-34.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L06.01 | Capitalization: names, places, titles, first words | `/grammar/g6-35.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L06.02 | Commas: series, introductory words, clauses, direct address | `/grammar/g6-36.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L06.03 | Semicolons and colons | `/grammar/g6-37.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L06.04 | Quotation marks and italics | `/grammar/g6-38.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| MECH.L06.05 | Apostrophes, hyphens, dashes and parentheses | `/grammar/g6-39.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Case Files | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |
| GRAM.L06.35 | Usage: commonly confused words (accept, except; affect, effect; than, then) | `/grammar/g6-40.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Switch Yard | yes | yes (robot, 2026-12-21) | fix the rules it fails | no seat yet |

## Reading comprehension, Grade 1

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L01.01 | Read a short decodable story: who and what | `/reading/r1-1.html` | yes | — | — | yes: The Word Tower | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | A8/J3 (Review Rooms) |
| RDG.L01.02 | Where and when: find it in the story | `/reading/r1-2.html` | yes | — | — | yes: The Word Tower | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | A8/J3 (Review Rooms) |
| RDG.L01.03 | Words from the word bank in a story | `/reading/r1-3.html` | yes | — | — | yes: The Word Tower | — | yes (robot, 2026-12-21) | run the rules check (audit.py) | A8/J3 (Review Rooms) |
| RDG.L01.04 | Retell: first, next, last |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L01.05 | The middah in the story (chesed, bikur cholim) |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
|  | Add the E: make words with the quiet e | `T-0002` | yes (Review Room T-0002) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Reading comprehension, Grade 2

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L02.01 | Who, what, where, when, and show where it says so |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L02.02 | Why did he do it? The reason in the story |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L02.03 | Retell a Chazal story in order (Choni, Gam Zu) |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L02.04 | A new word from the words around it |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L02.05 | The lesson of a middos story (lashon hara, shiluach haken) |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
|  | Who took the pink cupcake? Who, what, where, when | `T-0001` | yes (Review Room T-0001) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Retell It: the whole story and its lesson | `T-0009` | yes (Review Room T-0009) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | When Trouble Comes: how each boy responds | `T-0016` | yes (Review Room T-0016) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | How They See It: one event, different eyes | `T-0023` | yes (Review Room T-0023) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Text tools: Birds at the Feeder | `T-0030` | yes (Review Room T-0030) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Two Rain Stories: a story and a poem, side by side | `T-0037` | yes (Review Room T-0037) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Clue Spotter: find what a word means from the clues around it | `T-0044` | yes (Review Room T-0044) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Reading comprehension, Grade 3

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L03.01 | Find the detail: who, what, where, when, and show where it says so | `/reading/r3-1.html` | yes | FAILS MISTAKES M7c, S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L03.02 | Think about it: why did it happen? | `/reading/r3-2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L03.03 | Infer: what the clues tell you | `/reading/r3-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L03.04 | What do you think, and why? A reason from the story | `/reading/r3-4.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L03.05 | The message of the story | `/reading/r3-5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L03.06 | A word's meaning from the words around it |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L03.07 | First, next, finally: the order of events |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L03.08 | A mashal: who is the lion like? (mashal and nimshal) |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L03.09 | Find the clue: a frum mystery |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
|  | The Case of the Tower Clock: prove it from the book | `T-0003` | yes (Review Room T-0003) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Moral of the Story: the hard choice and what it teaches | `T-0010` | yes (Review Room T-0010) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Why They Act: traits, reasons and what happens next | `T-0017` | yes (Review Room T-0017) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Whose View? Mine, the narrator's, or theirs | `T-0024` | yes (Review Room T-0024) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | How the parts link: Why Do Leaves Change Color? | `T-0031` | yes (Review Room T-0031) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Two Texts, One Owl: compare two texts on one topic | `T-0038` | yes (Review Room T-0038) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Literal or Not: words that mean what they say, and words that paint a picture | `T-0045` | yes (Review Room T-0045) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Reading comprehension, Grade 4

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L04.01 | Prove it: the sentence that shows the answer | `/reading/r4-1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L04.02 | Why did he do it? A character's reason | `/reading/r4-2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L04.03 | Explain a phrase that does not mean its plain words | `/reading/r4-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L04.04 | Infer: what the story does not say | `/reading/r4-4.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L04.05 | The message, with a reason from the story | `/reading/r4-5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L04.06 | Nonfiction: the steps in order (Niflaos: the bees) | `/reading/r4-6.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L04.07 | Read a biography card (born, died, his sefer) | `/reading/r4-7.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L04.08 | Sum it up: tap the key phrases, then pick the best summary | `/reading/r4-8.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
|  | Prove it: Lost on the Ridge Trail | `T-0006` | yes (Review Room T-0006) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | What Did Binyamin Learn? Theme from the lesson a character learns | `T-0011` | yes (Review Room T-0011) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Trait Detective: describe a character from what he does, says and thinks | `T-0018` | yes (Review Room T-0018) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Who's Telling? One rescue, two tellers | `T-0025` | yes (Review Room T-0025) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Pick the plan: Desert blueprints | `T-0032` | yes (Review Room T-0032) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Two Accounts, One Flight: firsthand and secondhand | `T-0039` | yes (Review Room T-0039) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Similes and Metaphors: what picture words mean in a poem | `T-0046` | yes (Review Room T-0046) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Signal Words: how the moon article is built | `T-0051` | yes (Review Room T-0051) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Clarify It: get unstuck in a letter from camp | `T-0052` | yes (Review Room T-0052) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Reading comprehension, Grade 5

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L05.01 | A mashal and its nimshal: match each part |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L05.02 | Find the clue: the halacha that solves the mystery |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L05.03 | Cause and effect across a story |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L05.04 | Compare two stories: the same and different |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L05.05 | Nonfiction: compare and sequence (building forms) |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L05.06 | Summarize in 5 steps: which point is missing? |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L05.07 | The message, and how the story shows it |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
|  | Shabbos at the Lighthouse: prove it with the story's words | `T-0004` | yes (Review Room T-0004) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Sum It Up: a summary that ends with the theme | `T-0012` | yes (Review Room T-0012) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Changed by Each Other: compare two characters and how they change each other | `T-0019` | yes (Review Room T-0019) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | The Narrator's View: the captain tells the storm | `T-0026` | yes (Review Room T-0026) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Stanzas and Scenes: The Great Fire, built two ways | `T-0033` | yes (Review Room T-0033) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | One Event, Many Accounts: three accounts of the Great Fire | `T-0040` | yes (Review Room T-0040) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Figurative Language: what storm words mean and what they add | `T-0047` | yes (Review Room T-0047) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Reading comprehension, Grade 6

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L06.01 | Before you read: words and a word part | `/reading/r6-1.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L06.02 | Character: what he wants and what stands in his way | `/reading/r6-2.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L06.03 | Three kinds of beginnings | `/reading/r6-3.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L06.04 | Show, don't tell: what the words show about him | `/reading/r6-4.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L06.05 | A nonfiction connection to the story | `/reading/r6-5.html` | yes | FAILS MISTAKES S1 (mistakes-baseline.json) | yes, none below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
| RDG.L06.06 | Unknown words: guess from the words around them | `/reading/r6-6.html` | yes | FAILS 1: NEVER BEND independent review, no score below 3: none yet | missing or below 3 | yes: The Word Tower | yes | yes (robot, 2026-12-21) | fix the rules it fails | A8/J3 (Review Rooms) |
|  | The Locked Archive: prove what the text says, and what it shows | `T-0007` | yes (Review Room T-0007) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | The Lesson of the Story: what Mr. Weiss's empty chair teaches | `T-0013` | yes (Review Room T-0013) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Plot File: The Letter in the Archive | `T-0020` | yes (Review Room T-0020) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Witness File: how the author builds Chaim's point of view | `T-0027` | yes (Review Room T-0027) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Author's Build: The Ground Is Moving | `T-0034` | yes (Review Room T-0034) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Claim Spotter: Keep The Beacon on Paper | `T-0041` | yes (Review Room T-0041) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Word Feelings and Tone: how strong words set the mood | `T-0048` | yes (Review Room T-0048) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Reading comprehension, Grade 7

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L07.01 | A word part that unlocks new words |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L07.02 | How a character changes |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L07.03 | Read a play: who speaks and what it shows |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L07.04 | Summarize a chapter: the main points in order |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L07.05 | Ask your own questions: what, why, how, since when |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
|  | Enough evidence? Prove it from the text | `T-0005` | yes (Review Room T-0005) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Theme Tracker: follow the theme through The Clock on Lombard Street | `T-0014` | yes (Review Room T-0014) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Setting File: Shabbos in the Snow | `T-0021` | yes (Review Room T-0021) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Whose View? Two brothers and Zeidy's house | `T-0028` | yes (Review Room T-0028) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | How the Parts Fit: The Polio Pioneers | `T-0035` | yes (Review Room T-0035) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Side by Side: two authors, one blue crab | `T-0042` | yes (Review Room T-0042) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Word Choice and Sound: how words and sounds shape meaning and tone | `T-0049` | yes (Review Room T-0049) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Reading comprehension, Grade 8

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
| RDG.L08.01 | Theme across a long story |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L08.02 | Explain a quote and why it matters |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L08.03 | History through a real Jewish novel (books to read shelf) |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L08.04 | Nonfiction and story side by side |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
| RDG.L08.05 | Check round skills: read, read again, cross out, choose |  | no | — | — | named, not wired: The Word Tower (key words) | — | — | write and build the lesson | A8/J3 (Review Rooms) |
|  | The Fact-Checker: evidence that does not belong | `T-0008` | yes (Review Room T-0008) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | What It Means to Me: prove what Benny's trip teaches | `T-0015` | yes (Review Room T-0015) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Line File: The Missing Proofs | `T-0022` | yes (Review Room T-0022) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Dramatic Irony: the play called Thursday | `T-0029` | yes (Review Room T-0029) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Long Book Builder: Two Disasters, Two Builds | `T-0036` | yes (Review Room T-0036) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Check a Claim: Test First | `T-0043` | yes (Review Room T-0043) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |
|  | Irony, Word Play and Allusion: words that do two jobs | `T-0050` | yes (Review Room T-0050) | — | — | none | — | — | move onto the shared stage (a reading/ page), then the rules check | A8/J3 (Review Rooms) |

## Writing, Grade 4

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
|  | Umbrella sentence | `/writing/` | yes | — | — | none | — | — | run the rules check (audit.py) | no seat yet |

## Writing, Grade 6

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
|  | RACE answer | `/writing/` | yes | — | — | none | — | — | run the rules check (audit.py) | no seat yet |

## Science (Niflaos HaBorei), Grades 1-8

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
|  | Map her 288 lessons / 12 levels onto grades |  | no | — | — | none | — | — | write and build the lesson | no seat yet |

## History and geography, Grades 2-8

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
|  | Skill map to write |  | no | — | — | none | — | — | write and build the lesson | no seat yet |

## Financial literacy, Grades 6-8

| Code | Skill | Lesson | Built | Rules | Review | Game half | Pictures | Played | Next step | Seat |
|---|---|---|---|---|---|---|---|---|---|---|
|  | Map her 114 pages into a grade ladder |  | no | — | — | none | — | — | write and build the lesson | no seat yet |
