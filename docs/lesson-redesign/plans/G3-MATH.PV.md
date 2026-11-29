# G3-MATH.PV: Grade 3 rounding (MATH.PV.L04.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... not so much judging."
**One line for this unit:** a Grade 3 boy finds the two tens (or hundreds) around a number, decides which is nearer (5 rounds up), builds the rounded number and explains why.

**The unit:** one lesson, `N('MATH.PV.L04.01', ...)` right after its `B[...]` in `src/OneBiteDataMath.html`. Standard 3.NBT.1.
**Check questions:** `GEN` in `packs/MathMore.html` (`'MATH.PV.L04.01':{`), every branch read: (k 0) round a 2-digit number (11-99, not a multiple of 10) to the nearest 10; (k 3) round a 3-digit number (101-989) to the nearest 10; (k 1) round 101-949 to the nearest 100; (k 2) "X's shul has n seforim ... About how many, to the nearest 10?" (21-98). All typed numbers, each with a picture of the two benchmarks ("20 ◀─ 27 ─▶ 30"). Fair. **Fix in this pull request:** the picture wrapped onto three lines on a Chromebook ("800 ◀── / 804 ──▶ / 810": the arrows then point the wrong way); it now has `picw` (one line, never wrapped, the class from #763) and shorter arrows so the last number is never cut off (`packs/MathMore.html`, TL_PACKS line updated).

| | **MATH.PV.L04.01: Round to the nearest 10 or 100** |
|---|---|
| What an expert does | Finds the two tens around the number, looks at the ones digit (halfway is 5), goes to the nearer ten; for hundreds, looks at the tens digit |
| Method | Picture, then rule: the number line of 40-50 with 47 lit (hook), he hops to the nearer ten (we do), halfway 45 lit (I do), Who's right 25 (halfway rounds up), then you do: build, find, explain. Retrieval: jump 10 and 100 (MATH.PV.L03.04), tens and ones blocks (Gr 2) |
| Style | `story`: Yehuda's class collects cans for Tomchei Shabbos; the newsletter wants "about" numbers |
| Hook | `notice`, 🥫, number tiles 40 ... 50 with 47 lit; no buttons. "Is 47 nearer to 40 or to 50?" Pay: "*50*! 47 is 3 from 50 and 7 from 40. About 50 cans." |
| Learn 1 | `hop` (land): from 47 to the nearer ten (the number line IS the skill; the only hop) |
| Learn 2 | Picture: 40 ... 50 with 45 lit. "*Halfway* between tens is 5. 5 or more rounds up." |
| Learn 3 | Who's right: round 25. Avi 20 / Ezra 30. "25 is right at *halfway*. Halfway rounds up: 30." |
| Learn 4 | Move: ones digit 0-4 hands on head (rest), 5-9 jump up |
| Try 1 | `blocks` n:70: "Monday the class has 67 cans. About how many, to the nearest ten?" He builds 7 tens |
| Try 2 | `findall`: tap every number that rounds to 300: 262, 349, 351, 238, 250, 412 (262, 349, 250) |
| Try 3 | `write`: "Round 345 to the nearest ten." He writes the number and why (keys 350 and 5/five/halfway/up; trap 340). One good way: "345 rounds to 350 because 5 rounds up." |
| Done | "You round to the nearest *ten* and *hundred*." |
| Real making | blocks, write (2); hop once |
| Judging | 1 (Who's right) |
| Move | yes |
| New words | *rounding*, *halfway* |

**Which check question each part teaches:** 2-digit to 10: hook, learn 1-4, Try 1. 3-digit to 10: Try 3 (345 → 350). To 100: Try 2 (tens digit decides; 250 halfway). Seforim story ("about how many"): hook pay and Try 1 ("about how many").
Visual Support Plan: `docs/visual-plans/MATH.PV.L04.md`.
