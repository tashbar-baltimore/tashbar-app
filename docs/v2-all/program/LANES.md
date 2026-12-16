# Seats for the 2.0 launch (docs/v2-all/program/LAUNCH-PROMPT.md)

**This table is the ONLY claim for 2.0 work (HoS 2026-12-16: "make sure that people aren't doing the same work twice").** The older claim branches (`claude/claim-v2-*`, and `claude/claim-game-*` for the 2.0 copy of a game) no longer give a seat; their sessions are written into the rows below. One session per seat, one seat per session.

**To take a seat:** do the duplicate check (LAUNCH-PROMPT.md section 3b), write your session name and the date in the row, commit, push to `claude/v2-all`, then start. A seat whose last commit (in its folder or card) is over 2 hours old may be taken over: write "taken over from <old session>" and start at its card's "Next". A session that finds its seat taken over does not go back to it: it takes the next open seat.

| # | Family | Seat | Taken by | Folder (only this seat writes here) | Card |
|---|---|---|---|---|---|
| REV1 | Review: Word Study and Grammar | independent reviews (LAUNCH-PROMPT section 0, step 7) | session_01BjE2DZ2iqoc2VZDc1hhDvv, 2026-12-16 (moved from 2L by the version 2 prompt; VERSION 3; HANDOFF `docs/v2-gallery/reviews/REV1-HANDOFF.md`) | `docs/v2-gallery/reviews/` only | the builder's card |
| REV2 | Review: Math | independent reviews (LAUNCH-PROMPT section 0, step 7) | session_0185JPkwjujQZgcuURgNaXNs, 2026-12-16 (VERSION 3; did MATH-G2 part 1; now part 2) | `docs/v2-gallery/reviews/` only | the builder's card |
| 1L | Sounds and spelling, Grades 1-3 | lessons | session_01JPKZXHazkD9sgbrU44M8CZ (Grade 2 Units 1-15 built) | `v2/app/g2-words/ws1`-`ws30` | `docs/v2-all/pieces/khaver-core.md` |
| 1L2 | Sounds and spelling, Grades 4-5 | lessons | session_012aQwkz9B1hYghUaQ3RKNTm, 2026-12-16 | `v2/app/g4-words/`, `v2/app/g5-words/` | `docs/v2-all/pieces/core-words-45.md` |
| 1G | Sounds and spelling | game: Snowline | session_01BjE2DcKEqmJeEh7ZBP5Ytm, 2026-12-16 (supersedes claim-v2-snowline of session_01JPKZXHA4JbUQbAHYejfM1E) | `v2/app/games/snowline/` | `docs/v2-all/pieces/snowline.md` + `snowline-HANDOFF.md` |
| 2L | Place value and Facts (Math) | lessons: Grades 2-3 are BUILT (39 lessons, `v2/app/g2-math`, `g3-math`): only fill gaps the map shows; build Grades 4-5 in the order of the Math map (from her books and workbooks, 2026-12-16: `docs/v2-all/khaver-core/sources/math-her-books.md`, `math-workbooks.md`); Grade 1 math from her books 1.2-1.4 comes after | session_012aQwm39Dp3x5v1Hp8qA3vY, 2026-12-16 (VERSION 3; taken from the open seat released by session_01BjE2DZ2iqoc2VZDc1hhDvv) | `v2/app/g4-math/`, `g5-math/` (+ gap lessons in g2/g3) | `docs/v2-all/pieces/math.md` |
| 2G | Place value | game: The Builders' Yard | session_0185JPkxckPduQExa89L85RN (claim-v2-builders-yard); quiet since 2026-12-15 21:01, may be taken over | `v2/app/games/yard/` | `docs/v2-all/pieces/builders-yard.md` + `builders-yard-HANDOFF.md` |
| 2G2 | Facts | game: The Sky Bridges | open: released 2026-12-16 by session_0185JPkwjujQZgcuURgNaXNs (took REV2, VERSION 3). Waits on picture order GAMES-SKY-2 (sent 2026-12-16); next steps in `v2/app/games/sky-bridges/HANDOFF.md`. Her fact order and a strategy for each family: `docs/v2-all/khaver-core/sources/math-her-books.md` | `v2/app/games/sky-bridges/` | `docs/v2-all/pieces/sky-bridges.md` |
| 3L | Grammar and Mechanics, Grades 2-6 | lessons | session_0185JPkybiQZSNyHXFoCChjU, 2026-12-16 | `v2/app/grammar/` | `docs/v2-all/pieces/core-grammar.md` |
| 3G | Grammar | game: The Switch Yard | open. FIRST check 1.0's builder (claim-game-G-E3): port the newest 1.0 Switch Yard, never rebuild it | `v2/app/games/switch-yard/` | create `docs/v2-all/pieces/switch-yard.md` |
| 3G2 | Mechanics | game: The Case Files | session_01BjE2DbGAHSm7jag1UWLUC9 (claim-v2-case-files); quiet since 2026-12-15 19:51, may be taken over | `v2/app/games/case/` | `docs/v2-all/pieces/case-files.md` + `case-files-HANDOFF.md` |
| REV3 | Review: any family (oldest unreviewed batch first) | independent reviews (PROMPT-V4 section 3) | open | `docs/v2-gallery/reviews/` (own files only) | |
| REV4 | Review: any family (oldest unreviewed batch first) | independent reviews (PROMPT-V4 section 3) | open | `docs/v2-gallery/reviews/` (own files only) | |
| BLEND | Game half of every lesson | the shared stage: after the check, the lesson opens its game at the same skill (placeholder "Coming soon" when not ready) (PROMPT-V4 section 4) | open | `v2/app/stage/` | |
| 3L2 | Grammar and Mechanics, second builder | lessons: split the levels with 3L from 3L's HANDOFF; never write in 3L's files | open | `v2/app/grammar/` (the levels agreed with 3L only) | `docs/v2-all/pieces/core-grammar.md` |
| ART-PX | Word pictures (Pixabay) | pictures for the lessons, all subjects | session_01JPKZXFxD9HeENJjxthcf2T, 2026-12-16 (following `docs/v2-all/program/PIXABAY-PROMPT.md`; the key is saved as `PIXABAY_API_KEY` on this environment) | `art/` + the `PIC` map in `v2/app/g2-words/ws-unit.js` | `docs/v2-all/pieces/khaver-core.md` |
| 4 | Number line, fractions, decimals | lessons + The Harbour Pilot | opens after families 1-3 | | |
| 5 | Key words | The Word Tower | opens after families 1-3 | | |
| 6 | Sign-up and saved place (LAUNCH-PROMPT section 000: no placement test; the teacher or parent picks the level; use 1.0's "who is stuck" screen) | build | opens after families 1-3; the HoS sees the sign-up design (what is asked, who sees it) before it is built | | |

## Already built: not seats, never rebuilt
| Piece | Who keeps it | Card |
|---|---|---|
| Reading comprehension, Grades 2-8 (the Review Rooms, 48 lessons) | session_01XZmJ1bT8T33afRojZfnMYx | `docs/v2-all/pieces/reading-review-rooms.md` |
| Writing (2 lessons) | its writing builder | `docs/v2-all/pieces/writing.md` |
| Grade 2-3 Math (39 lessons) | seat 2L extends them, never rebuilds | `docs/v2-all/pieces/math.md` |
| Midbar Dash (Kodesh game) | outside the launch; paused (its builder took seat 1G) | `docs/v2-all/pieces/midbar-dash.md` |

## Shared files (more than one seat uses them)
`v2/app/stage/pv.js`, `pv.css` (the lesson engine), `v2/app/g2-words/ws-unit.js` (the spelling unit maker, used by 1L and 1L2), `v2/app/games/half.js`, `docs/v2-all/program/program.json`, `v2/app/all/index.html`, `docs/v2-all/board/board.json`, `v2/tests/g2-math-pv.js`: add to them, never rewrite another seat's part; after a change to the engine or a maker, re-run every lesson that uses it (`G2ONLY=` with all of them) and write the change in `docs/v2-all/CHANGES.md`.

## Review queue (builders add a line per batch; a REV seat takes the oldest, never its own work)
| Batch | Builder (seat) | Lessons | Asked | Reviewed by | Result |
|---|---|---|---|---|---|
| WS-G2-A | 1L | g2-words/ws1-ws15 (RE-REVIEW 3 asked 2026-12-16: every point of REV1's re-review fixed: blanks say the word, "Builds on" shown and filled in ws6-15, the false rules in ws12/ws13/ws11/ws14 rewritten, every `change` note done; the WS-KIT-1 pictures are in) | 2026-12-16 | REV1 (session_01BjE2DZ2iqoc2VZDc1hhDvv), 2026-12-16 | Re-review 3 (2026-12-16, REV1): ws1, ws2, ws4-7, ws11, ws13, ws14 MEET THE RULES; ws3, ws8, ws9, ws10, ws12, ws15 Needs work (rules that break on common words: ss, tch, g before e, i before nd, y at the end, "long word: c"). Notes in khaver-core.md |
| WS-G4 | 1L2 | g4-words/ws1-ws28 | 2026-12-16 | REV1 (session_01BjE2DZ2iqoc2VZDc1hhDvv): in progress, 5 units at a time | ws1-5 reviewed 2026-12-16: Needs work (builds missing in all 28; a false rule in each of ws1-5). `reviews/g4-words.json`; notes in core-words-45.md ws6-10 reviewed 2026-12-16: Done at 1366 and 390, 0 fails; no wrong answers; all Needs work: builds still missing (skill 2); ws7 false rule "/ch/ right after a short vowel: tch" (much, such, rich, which); ws6 ck/ll and ws10 "keep the whole base word" need "often" (teach 2); ws8, ws9 every rule holds. |
| WS-G5 | 1L2 | g5-words/ws1-ws5 | 2026-12-16 | | |
| WS-G5-B | 1L2 | g5-words/ws6-ws10 (a helper review found no wrong tap/sort answers; its fixes are in; card has scores) | 2026-12-16 | | |
| WS-G5-C | 1L2 | g5-words/ws11-ws15 (helper review fixes in) | 2026-12-16 | | |
| WS-G5-D | 1L2 | g5-words/ws16-ws20 (helper review fixes in) | 2026-12-16 | | |
| GRAM-G2 | 3L | grammar/g2-1 - g2-10 | 2026-12-16 | REV1 (session_01BjE2DZ2iqoc2VZDc1hhDvv): done 2026-12-16, all 10 reviewed | g2-1 to g2-5 reviewed 2026-12-16: g2-1, 2, 4 teach well and every answer is right, but the test kit fails (product 3 vs 4 on Done); g2-3 one wrong why; g2-5 a false rule. `reviews/grammar-g2.json`; notes in core-grammar.md g2-6 to g2-10 reviewed 2026-12-16: Done at 1366 and 390, 0 fails; every answer right; g2-6, g2-9, g2-10 Ready for final review and meet every rule; g2-7 Needs work (false rule: "if the or a fits, it is a noun" breaks on Eli, Abba, Zeidy and on "the happy boys"); g2-8 Needs work (false rules: "all other nouns add -s" breaks on baby, leaf, man; "hear an extra beat, write -es" breaks on horse, house, page). Notes in core-grammar.md. |
| MATH-G2 | 2L | g2-math (22 lessons; 15 have older reviews in docs/v2-gallery/reviews/g2-*.json, 7 have none) | 2026-12-16 | REV2 (session_0185JPkwjujQZgcuURgNaXNs): part 1 done 2026-12-16 (add1, add4, sub2, len1, len2: `reviews/g2-math-rev2-b1.json`); part 2 done (time1, word1: `reviews/g2-math-rev2-b2.json`); part 3 done (pv1-pv4, sub1: `reviews/g2-math-rev2-b3.json`); part 4 done (add2, add3, money1, money2, geo1: `reviews/g2-math-rev2-b4.json`); next: frac1, data1, num1, num2, word2 | part 1: sub2, len1, len2 pass (lowest 3); add1 Needs work (mixed 2); add4 Needs work (a wrong why: 1) | Part 2: time1 passes (lowest 3); word1 Needs work (big 2: the sort and the bold clue words let him answer by one word). Part 3: pv1, pv2, pv3, pv4, sub1 all pass (lowest 3; no wrong answer); pv2 and pv4 now meet every rule. Part 4: all five pass (lowest 3; no wrong answer); geo1 meets every rule.
| MATH-G2-FIX | 2L | RE-REVIEW asked: g2-math add1, add4, word1 (every REV2 point fixed by session_012aQwm39Dp3x5v1Hp8qA3vY; list in math.md), and the changed sub2, time1, len1, len2 | 2026-12-16 | REV2 (session_0185JPkwjujQZgcuURgNaXNs), 2026-12-16: `reviews/g2-math-rev2-fix1.json` | add4, sub2, time1, len1, len2 pass (lowest 3; add4, sub2, time1, len1 meet every rule); word1 passes (lowest 3); add1 Needs work: big2 still calls 45 + 45 = 90 'the most', but the new Siyum van is 95 (a 1). time1's test entry still expects 3 made things (it shows 5): set product 5. |
| MATH-G3 | 2L | g3-math (19 lessons) | 2026-12-16 | | |
| MATH-G4 | 2L | g4-math/pv5a, pv5b, pv5c | 2026-12-16 | | |
| MATH-G4b | 2L | g4-math/pv5d, add5, sub5, fact12; g3-math/mul3, rem3 (a helper review 2026-12-16 found no wrong answers, its notes fixed; no reviews/*.json written yet) | 2026-12-16 | | |
