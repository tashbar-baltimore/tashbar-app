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

- **Her math books absorbed (2026-12-16):** the Math skill map now has Grades 1-8 rows from her own Tashbar books and the Harcourt workbooks she sent (`docs/v2-all/khaver-core/sources/math-her-books.md`, `math-workbooks.md`). Grades 2-3 gaps are marked in the map; Grade 4 is next (seat 2L).
