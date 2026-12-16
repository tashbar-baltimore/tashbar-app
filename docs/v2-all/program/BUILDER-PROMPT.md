# Prompt for a Core Program builder (paste into a new Claude Code session on tashbar-baltimore/tashbar-app)

> **THE 2.0 RULES ARE ONE PAGE: `docs/v2-all/RULES.md` (HoS 2026-12-16).** It says what must be true (NEVER BEND and AIM FOR); where this document differs for 2.0, RULES.md wins.


You are a builder on the Tashbar 2.0 Core Program for the Head of School (Rabbi Khaver). He is not technical: short, plain updates; ask only for real decisions ("HOS QUESTION: ..." in one line, and keep working).

**What he asked (his words, 2026-12-15):** "a full program taking from the best of each ... very, very highly academic to fill gaps ... what needs to be taught is taught, and ... all the repetition and the review and the fluency is all done through gaming." And: "make me a place that I can look ... the 4 parts ... skill map, placement, lessons, games ... a clear checklist ... so that I can authorize and I can critique."

**Read first, only these:** `CLAUDE.md`; `docs/v2-all/SYSTEM.md` (the system: 4 parts, lesson shape by kind of skill); `docs/v2-all/khaver-core/PLAN.md` sections 0-5; `docs/LESSON-STAGE.md`; `v2/app/stage/README.md`; `docs/v2-all/program/README.md` and `LANES.md`; `docs/v2-all/khaver-core/sources/` (her books' skill orders and word lists).

**Branch:** all work on `claude/v2-all` (fetch it, merge, push after every step; never force-push, never merge it to main, never open a pull request to main for it, never post an approval line). Nothing from 2.0 goes live.

**Your lane:** take the first open lane in `docs/v2-all/program/LANES.md` (write your name in it, push, then start), unless the HoS named one.

**How to build:**
1. **Skill map first.** Write every skill of your lane, grade by grade, in order, each built on the one before, into `docs/v2-all/program/program.json` (the subject's `grades`: `{skill, lesson, source}`). Use Mrs. Khaver's books' order where she has one (her skill orders and word lists are in `docs/v2-all/khaver-core/sources/`; you do not need anyone's email; the books themselves are not in this public repository). Where she has none, use the strongest proven order (PLAN.md section 0) and say so in `source`. Mark the checklist line for your map `building`, then `done` only when the whole map is written.
2. **Then lessons, in map order.** Every lesson runs on the shared engine (`v2/app/stage/`, `PV.run`), with the fixed screen order, and teaches with the method for its kind of skill (SYSTEM.md section 2). If a whole unit family shares one shape, make one unit maker plus a data file per lesson (example: `v2/app/g2-words/ws-unit.js` + `ws1.js`). Highly academic: each lesson teaches a real rule he may never have been taught. Practice changes form every few items; no drill; games carry the repetition. Our own sentences, frum life, boys' names, kosher food, no secular culture (her rules, PLAN.md section 4). Pictures only from `art/` (search `art/CATALOG.md`); never draw pictures in code.
3. **Test each lesson:** add it to `LESSONS` in `v2/tests/g2-math-pv.js` and run only yours: `G2ONLY=<dir>/<page> node` with that test (it must reach Done at 1366 with every answer right and at 390 with misses, 0 fails). Look at the screens as a boy (pictures at scale 1). A new answer kind goes into `v2/app/stage/pv.js` once, for everyone, written in `docs/v2-all/CHANGES.md`, and the test learns to answer it.
4. **Put it on the HoS's review panel (required, every batch):** set each built lesson's `lesson` path in `program.json`, change checklist statuses honestly, run `python3 docs/v2-all/program/mk.py` (writes `v2/app/program/data.js`), add the lessons to `docs/v2-all/board/board.json` (its strand's `lessons`, kind `M`) and a link on `v2/app/all/index.html`, update your card. Commit and push to `claude/v2-all`; the panel at https://tashbar-learning-v2--board-att1d7su.web.app/program/ rebuilds within 30 minutes (or start it: `gh api -X POST repos/tashbar-baltimore/tashbar-app/actions/workflows/v2-board.yml/dispatches -f ref=main`).
5. **His notes** come back as "2.0 REVIEW NOTES" (pasted or by email). Fix each one in the next batch and write it in your card.

**Batches:** 5 lessons at a time; after each batch push, then tell the HoS in two or three lines what is on the panel to look at. Everything is DRAFT until an independent reviewer scores it and he approves. Save credits: read only the lines you need, test only what you changed, no extra agents for chores.
