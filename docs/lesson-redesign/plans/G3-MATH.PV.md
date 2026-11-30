# G3-MATH.PV: Grade 3 rounding (MATH.PV.L04.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving ... not so much judging."
**One line for this unit:** a Grade 3 boy finds the two tens (or hundreds) around a number, decides which is nearer (5 rounds up), builds the rounded number and explains why.

**The unit:** one lesson, `L('MATH.PV.L04.01', ...)` in its own unit file `src/U_G3_MATH_PV.html` (master prompt 4.2: one file per unit). Standard 3.NBT.1.
**Check questions:** `GEN` in `packs/MathMore.html` (`'MATH.PV.L04.01':{`), every branch read: (k 0) round a 2-digit number (11-99, not a multiple of 10) to the nearest 10; (k 3) round a 3-digit number (101-989) to the nearest 10; (k 1) round 101-949 to the nearest 100; (k 2) "X's shul has n seforim ... About how many, to the nearest 10?" (21-98). All typed numbers. The three "Round n" kinds show a picture of the two benchmarks ("20 ◀─ 27 ─▶ 30"); the seforim story shows only 📚 (the boy finds the two tens himself, as the hook and Try 1 teach). Fair. **Fix (its own small pull request, master prompt 4.2):** the picture wrapped onto three lines on a Chromebook ("800 ◀── / 804 ──▶ / 810": the arrows then point the wrong way); it now has `picw` (one line, never wrapped, the class from #763) and shorter arrows so the last number is never cut off (`packs/MathMore.html`, TL_PACKS line updated). That is a shared check, so it goes in a separate pull request, not in this unit's.

| | **MATH.PV.L04.01: Round to the nearest 10 or 100** |
|---|---|
| What an expert does | Finds the two tens around the number, looks at the ones digit (halfway is 5), goes to the nearer ten; for hundreds, looks at the tens digit |
| Method | Picture, then rule: the number line of 40-50 with 47 lit (hook), he hops to the nearer ten (we do), halfway 45 lit (I do), Who's right 25 (halfway rounds up), then you do: build, find, explain. Retrieval: jump 10 and 100 (MATH.PV.L03.04), tens and ones blocks (Gr 2) |
| Style | `story`: Yehuda's class collects cans for Tomchei Shabbos; the newsletter wants "about" numbers |
| Hook | `notice`, 🥫, number tiles 40 ... 50 with 47 lit; no buttons. "Is 47 nearer to 40 or to 50?" Pay: "*50*! 47 is 3 from 50 and 7 from 40. About 50 cans." |
| Learn 1 | `hop` (land): from 72 to the nearer ten (70) (the number line IS the skill; the only hop) |
| Learn 2 | Picture: 40 ... 50 with 45 lit. "*Halfway* between tens is 5. 5 or more rounds up." |
| Learn 3 | Who's right: round 25. Avi 20 / Ezra 30. "25 is right at *halfway*. Halfway rounds up: 30." |
| Learn 4 | Move: ones digit 0-4 hands on head (rest), 5-9 jump up |
| Try 1 | `blocks` n:70: "Monday the class has 67 cans. About how many, to the nearest ten?" He builds 7 tens |
| Learn 3 (new) | `sort`: rounds to 200 / to 300: 238, 262, 250, 211 ("look at the *tens* digit") |
| Try 2 | `findall`: tap every number that rounds to 350: 347, 352, 345, 356, 341, 354 (347, 352, 345, 354) |
| Try 3 | `write`: "Round 345 to the nearest ten." He writes the number and why (keys 350 and 5/five/halfway/up; trap 340). One good way: "345 rounds to 350 because 5 rounds up." |
| Done | "You round to the nearest *ten* and *hundred*." |
| Real making | blocks, write (2); hop once |
| Judging | 1 (Who's right) |
| Move | yes |
| New words | *rounding*, *halfway* |

**Which check question each part teaches:** 2-digit to 10: hook, learn 1-4, Try 1. 3-digit to 10: Try 3 (345 → 350). To 100: Try 2 (tens digit decides; 250 halfway). Seforim story ("about how many"): hook pay and Try 1 ("about how many").
Visual Support Plan: `docs/visual-plans/MATH.PV.L04.md`.

## Review round 1 (fresh strict reviewer: plan and lesson) and fixes
No wrong answer key. Scores: goal 4, method 3, progression 2, thinking 4, mistakes 3, age fit 3, taught then asked 2, correct and clear 3, warm 4, variety and making 4, visuals 3, fun 3.
REQUIRED and fixed: (1) rounding to 100 was never taught → new learn card 3, a `sort` "Rounds to 200 / Rounds to 300" (238, 262, 250, 211) with "For hundreds, look at the *tens* digit." (2) 3-digit to the nearest 10 was under-taught → Try 2 is now "Tap every number that rounds to 350" (347, 352, 345, 354; not 356 or 341: round-down cases too). (3) The write trap refused "345 is between 340 and 350 ..." → the trap catches only "rounds to 340", "round to 340", "is 340". (4) The hop repeated the hook's case and its answer sat under the Check bar → it hops from 72 (answer 70, the first button). (5) "Halfway between tens is 5" was wrong → "A 5 in the ones is *halfway*. Halfway rounds up." (6) The plan's claim about the check pictures is corrected above.
Optional taken: the move gives numbers to act out (43, 48, 41, 46, 45); "Tomchei Shabbos" became "cans of food for Shabbos" (no unexplained name).
Now: learn hop, halfway picture, hundreds sort, Who's right, move (3 of 5 hands-on); Try blocks, findall (350), write.

## Review round 2 (a new fresh reviewer) and fixes
No wrong answer key; nothing below 3 (goal 4, method 4, progression 3, thinking 4, mistakes 3, age fit 3, taught then asked 3, correct and clear 3, warm 4, variety and making 4, visuals 3, fun 3). By the ship rule this ships after round 2's required fixes; no round 3.
REQUIRED and fixed: (1) the hop's 10 land buttons wrapped under the Check bar (both sizes) → learn 1 is the 70 ... 80 tiles with 72 lit and a two-choice step "72 is nearer to ___" (70 / 80); the lesson now has no hop. (2) Try 3 repeated 345 from Try 2 → "Round 396 to the nearest ten." (400: it crosses a hundred; trap "rounds to 390"; reasons 6 / six / more than 4 / up). (3) The rule was used before it was taught → learn order: nearer ten, halfway (5 from 40, 5 from 50), the rule card "Ones digit 0 to 4? Round *down*. 5 to 9? Round up!" with its move, Who's right, then the hundreds sort. (4) The move said what to do but not what it means → "Round down? Hands on head. Round up? Jump! Try 43, 48, 41, 46, 45."
Also: the story days are in order (Monday 72, Tuesday 67).
The 3s: progression, mistakes used well, age fit, taught then asked, correct and clear (all for the fixed items above), visuals (number tiles and blocks, no new pictures), fun.
Real making: blocks, write. Judging: 1.

## Bored-boy test (A6) and fixes
Shared with 2+ other lessons: the right-hand boy always wins Who's right; reused names (Yehuda, Avi, Ezra); a stand/jump-style move; the 40-50 strip twice in this lesson; app-wide layout (hook, done screen, screen order). Fixed: the right answer is on the left (Gavriel 30 / Meir 20); Rabbi Toledano's class; the move is thumbs down / thumbs up; the halfway card uses 30-40 (35). Kept: blocks, findall and write are the right tools (build the rounded number, find the ones that round, explain why).
