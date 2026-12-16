# Piece: 2.0 Math lessons, Grades 2-8 (now Grades 2 and 3)

- **What the HoS asked, in his words:** "make the Grade 2 Math lessons look rich and inviting" (real photos for real objects); "go ahead with all the ruler drags and all that types of stuff"; "just go from 2 to 8"; "keep going but ensure that all lessons keep the rules"; 2026-12-15: "The Math lesson engine is THE lesson engine for every 2.0 lesson."
- **Code (folders):** `v2/app/g2-math/` (22 lessons), `v2/app/g3-math/` (16 lessons), the stage `v2/app/stage/`, tests `v2/tests/g2-math-pv.js` and `v2/tests/math-status.js`. Plan: `docs/v2-math/PLAN-G3-8.md`. Template: `docs/v2-g2-math/LESSON-TEMPLATE.md`. Handoff: `docs/v2-g2-math/HANDOFF.md`. Working branch: `claude/intelligent-lovelace-7ril24` (merged here after every step).
- **Open it:** `/all/` → "Grade 2 Math (22 lessons)" and "Grade 3 Math (16 lessons)". A boy reaches them on the Royal Road: middle door (My Learning) → Math → grade → unit → lesson.
- **Status:** building. Every lesson is **DRAFT, not reviewed** (`docs/v2-math/STATUS.md`, written only by `node v2/tests/math-status.js`): all 38 play to Done at 1366x768 and phone size with 0 fails, but none has a fresh reviewer's scores yet (`docs/v2-math/REVIEW-HOW.md`). Pictures from the world art kit (`docs/art-orders/G2-MATH-KIT.md`, 31 pieces) are not ordered yet, so the look rules are not all met.
- **Shared core it uses:** it is the shared core: `v2/app/stage/` (`stage.js`, `stage.css`, the lesson player `pv.js`, `pv.css`; how to use it: `v2/app/stage/README.md`, changes: `docs/v2-all/CHANGES.md`). All 38 lessons load it from there.
- **Its own pull request to main:** none yet.
- **Open questions:**
  - HOS QUESTION: may a fresh Claude session score the 38 lessons (so the finished ones can show "preview ready")?
  - HOS QUESTION: the world art kit order (G2M-1 to G2M-30): to which image account address should it be emailed?

## Seat 2L (launch, 2026-12-16): Place value and Facts lessons, session_01BjE2DZ2iqoc2VZDc1hhDvv
- **Skill map written** (`docs/v2-all/program/program.json`, Math): every Grade 2-3 place-value/operations/facts lesson now has its skill code and game; Grades 4 (14 skills) and 5 (7 skills) written in order with codes (ladder codes from 1.0 `src/SkillFlowData.js`; finer skills got the next free number: MATH.PV.L05.03-04, MATH.OPS.L03.07-11, L04.10, L05.06-11, L06.06-08). Each Grade 4-5 row has `plan` (its page to come). Fractions, decimals, measurement and geometry rows are marked for family 4 or later.
- **Gap found in Grades 2-3:** only MATH.OPS.L03.03 (facts within 20 from memory). It is fluency, so it is the game's job (Sky Bridges A1-A6, S1-S2), not a lesson; Grade 1 teaches the strategies.
- **Game seats (2G Builders' Yard, 2G2 Sky Bridges):** the map rows say which game each skill goes to and "(level to come)". Grade 4 order: pv5a, pv5b, pv5c, pv5d, add5, sub5, cmp5, fact5, mul5a, mul5b, mul5c, div5a, div5b, word5. Grade 5: pv6a, mul6, div6a, div6b, ord6, expr6, word6.
- **Lessons done to skill:** Grade 3 (built before). Grade 4: none yet.
- **Next:** engine tools for big numbers (a chart to the millions, a column tool for adding and subtracting with trades), then batch 1: g4-math pv5a, pv5b, pv5c, pv5d, add5.
