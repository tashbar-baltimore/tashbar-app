# 2.0 Grade 2 Math: plan (from 1.0, on the shared lesson stage)

**What the HoS asked for, in his words (2026-12-14):** "every 2.0 lesson teaches a real skill well, and is a place a boy wants to be" ... "a lot less words and much clearer instructions ... we do want the kids to learn how to read as well." Rules: `docs/LESSON-STAGE.md`, `docs/v2-gallery/STANDARD.md` (both on branch `claude/lesson-stage-rules` until it merges).

**Why Grade 2 Math:** `v2/FEATURES.md` lists "Grade 2 math lessons" as the second piece to move (HoS 2026-11-22), and no 2.0 builder held it on 2026-12-14. The comprehension rooms (Grades 2-4) and the Extras are held by account 03.

## Where it lives
- `v2/app/stage/` : THE STAGE, shared by every 2.0 lesson (port of the FX test in `docs/extras/review-room/index.html`): grower, money jar (preview until wired to the server), streak, sounds, sparks, coin, stars, New best, a voice that reads every instruction, a colour per part.
- `v2/app/g2-math/pv.js` + `pv.css` : the place-value tools (work mat with boxes of 100, trays of 10 and single rugelach; place chart and keypad; the "why" for a miss) and the lesson runner (screens, practice ladder with a fresh item after a miss, a check of 6 with set B).
- `v2/app/g2-math/pv1.html` + `pv1.js` : Lesson 1. Test: `v2/tests/g2-math-pv1.js`.

## The world: Zaidy's bakery (Shabbos Street Club)
Zaidy packs rugelach for Kiddushes, smachos and Tomchei Shabbos. A **box holds 100, a tray holds 10**. That is place value a boy can see and act on. Cast: Zaidy, Dovid, Avi, Naftali, Chaim (B23 cast, `art/CATALOG.md`). The art kit order: `docs/art-orders/G2-MATH-KIT.md`.

## Unit 1, Place Value (1.0 MATH.PV.L03, in the boy's order .02, .03, .01, .04)
| # | I can ... | Builds on | Hands-on big moment | What went wrong? |
|---|---|---|---|---|
| 1 (built) | build and read numbers to 999 with hundreds, tens and ones | Gr 1 tens and ones | Pack 3 Kiddush orders (214, 403, 16 trays into 160); a wrong pack shows what the van would bring | Naftali wrote 46 for 4 boxes 6 ones |
| 2 (built) | stretch a number (463 = 400 + 60 + 3) and squeeze it back; find a missing part | Lesson 1 | Fill packing slips: each slip shows boxes, trays, ones as hundreds + tens + ones; the van takes only matched slips | 400 + 6 written as 46 |
| 3 (built) | compare two 3-digit numbers place by place with <, >, = | Lessons 1-2 | Tomchei Shabbos can drive: rank the classes; line up the digits, decide at the first place that differs | "More digits that are big wins" (298 vs 312) |
| 4 (built) | find 10 more, 10 less, 100 more, 100 less in my head, also across a hundred (195 + 10) | Lessons 1-3, Gr 1 ten more | The pushka count: add a tray or a box and predict before you see | 195 + 10 = 1105 / 105 |

Each lesson: hook (scene picture), review 2-3, teach 3 screens (2 worked examples with why), together 4 with fading hints and one "Who's right?", practice ladder 12 in 3 levels (fresh item after a miss), big moment 5+ steps, What went wrong?, mixed review 4, check 6 (pass 5, set B after a fail), Done with what he made and one thing to do at home.

## Next units (from 1.0, same stage and tools)
2. Add and subtract within 100 (OPS) with the tray-and-ones mat. **Built:** Lesson 1 `add1.js` (add with a trade, on the mat and on paper), Lesson 2 `sub1.js` (take away with a break), Lesson 3 `add2.js` (count up on a number line), Lesson 4 `word1.js` (word problems: add or take away?), Lesson 5 `add3.js` (three numbers: find a ten first). Unit 2 done.
3. Add and subtract within 1,000 (OPS) with the same mat: trade a box. **Built:** Lesson 1 `add4.js` (add 3-digit numbers, trading ones and trays; Chanukah trucks). Lesson 2 `sub2.js` (take away 3-digit with breaks, across a zero, check by adding back). Lesson 3 `word2.js` (word problems within 1,000; big moment: he makes his own story and solves it). Unit 3 done.
4. Measurement (MEAS: money, time to 5 minutes, length). **Built:** Lesson 1 `money1.js` (count coins), Lesson 2 `money2.js` (make change from $1 by counting up), Lesson 3 `time1.js` (tell time to 5 minutes; Zeidy's clock workshop art). Lesson 4 `len1.js` (measure in inches with a ruler; a ribbon not at 0; cut ribbons). Lesson 5 `len2.js` (centimeters and how much longer; Chumash-party bookmarks). Unit 4 done (cm and feet can follow). 5. Geometry and fractions (GEO). **Built:** Lesson 1 `frac1.js` (fair shares: halves, thirds, fourths), Lesson 2 `geo1.js` (name shapes by sides and corners; build shapes on a dot grid). 6. Data (STAT). **Built:** Lesson 1 `data1.js` (read and make picture graphs and bar graphs; class trip vote). 7. Odd/even and arrays (NUM). **Built:** Lesson 1 `num1.js` (odd and even: pair counters; learning partners), Lesson 2 `num2.js` (arrays: add equal rows; set up shtenders). All 7 units have lessons.

## Open (what waits on what)
- **Money:** the jar shows the server's published rates as a preview. Paying a boy for lesson answers needs a server piece (1.0 `src/GameCore.js` style, one pay per item, re-checked on the server). That is a 1.0 server change and its own pull request; it waits on the HoS saying lessons pay like games.
- **Art:** the lesson runs today on library pictures (the Zaidy packing scene and cast cards). The kit order (cut-outs, poses, van, backgrounds) makes every screen a scene; the code takes the cut-outs as soon as they are in `art/`.
- **Into 2.0:** a 2.0 approver (Mrs. Khaver or Esti) looks at the look link and approves; nothing goes live before the HoS has seen the full thing.
