# All of 2.0 in one spot (HoS 2026-12-15, binding on every builder)

**What the HoS asked, in his words:** "consolidate everything ... about going from 1.0 to 2.0 ... games, curriculum, the Royal Road, whatever it may be ... to one place ... from now on all work that takes place to transfer 1.0 to 2.0 ... in one spot for review in its totality and in its code ... a change that happens can happen to all of them, and it can all be seen at once and understood at once."

## Decisions (HoS 2026-12-15)
1. **Reading:** the newest Review Rooms session is the plan for 2.0 reading (Grades 2-8, `review-room/`, rules `docs/review-room/`). The six-step Reading model (`docs/curriculum-sampling/READING`) is not built further; what the HoS taught there is in `docs/v2-all/reviews/reading-hos-notes.md` for the Review Rooms to use.
2. **K Kriyah Unit 8:** one version only: the shul version, the one live in 2.0 (Units 1-10). The kitchen version (PR 611) is closed.
3. **Rabbi Khaver is a 2.0 approver** (with Mrs. Khaver and Esti).
4. **The Math lesson engine is THE lesson engine for every 2.0 lesson:** the stage `v2/app/stage/stage.js` and the Math lesson player (`v2/app/g2-math/pv.js`, `pv.css`; moved 2026-12-15 to `v2/app/stage/pv.js`, `pv.css`, how to use it: `v2/app/stage/README.md`). The Math builder moves the player into `v2/app/stage/` as the shared core; every other lesson piece moves onto it.
5. **Nothing from 2.0 goes live for now (HoS 2026-12-15, later the same day).** This one spot is the board: here the HoS sees what each lesson and game will look like for a boy, what each lesson contains, and whether it is ready to launch into 2.0. Launching comes after that, piece by piece, with his yes.
6. **Focus: Grades 2-8.** Kindergarten Numbers, ABC, Shapes, Kindergarten Kriyah and Grade 1 Math are left as they are for now (K-2 comes at a different time).
7. **Every game moves into 2.0**, into this one spot, next to its lessons (a lesson teaches it; its game is the second half). The 1.0 games stay in 1.0 as they are; nothing is removed. First: the four games Snowline (phonics), The Builders' Yard (place value), The Case Files (capitals, punctuation, usage) and The Switch Yard (grammar). Then The Sky Bridges, The Word Tower, The Harbour Pilot. The 2.0 lesson player opens a rung's game level by itself when the lesson's first half is done.
8. **Midbar Dash goes on** (kriyah speed game, PR #925). **Kriyah Kingdom stays its own site for now** (`kriah-site/`); maybe brought to 2.0 later.
9. **Everything in one spot** (HoS): lessons and games side by side, so anyone can audit whether they are up to standard, and link a game to its lesson, with everything next to each other.

**The builder prompt (Grades 2-8, lessons and games):** `docs/v2-all/PROMPT.md` (newest; wins over BUILDER-PROMPT.md and RESTART-PROMPTS.md where they differ).

**The review board (the HoS's one link):** https://tashbar-learning-v2--board-att1d7su.web.app/board/ (rebuilt by GitHub every half hour from claude/v2-all; the first hand-made board, with the 1.0 game pictures, stays at https://claude.ai/artifact/DcTiLR3Q4MTYSSdrFqEwBm) — every Grades 2-8 lesson and game, pictures of every screen, what each lesson contains, Ready to launch? How to rebuild it: `docs/v2-all/board/README.md`.

## The one spot has three parts
1. **The code: branch `claude/v2-all`.** Every piece of 2.0, built or being built, merged together into one app under `v2/` (plus the 2.0 reading Review Rooms in `review-room/`, the gallery tools in `docs/v2-gallery/`, the Extras in `docs/extras/`). Every builder brings his newest work in here, always. Nothing 2.0 lives only on a side branch, a pull request, or a chat.
2. **The review page: `/all/`** in that app (`v2/app/all/index.html`). One page that opens every piece. Build it with `V2_OUT=<folder> node v2/build.js`, then open `<folder>/all/index.html` through a local web server (`python3 -m http.server`). Its look link is on pull request #1479 (`claude/v2-all-look`, a mirror of `v2/` and `art/`; a review copy, never approved).
3. **The cards: `docs/v2-all/pieces/<piece>.md`.** One card per piece (one file each, so builders never clash): what the HoS asked, where the code is, its link in `/all/`, its status, which shared core it uses, open questions. Reviews go in `docs/v2-all/reviews/<piece>.md`. The full map of what exists and its problems: `INVENTORY.md`.

## Rules
- **Bring it in, keep it in.** After every working step: merge your branch into `claude/v2-all`, run `node v2/build.js`, open `/all/` and your piece, push. If the push is refused, `git fetch origin claude/v2-all`, merge again, push. Never force-push, never rewrite it, never delete or overwrite another piece's files.
- **Shared files** (`v2/app/index.html` = the Royal Road home, `v2/app/all/index.html`, `art/CATALOG.md`, `v2/FEATURES.md`): add your lines; never remove someone else's.
- **One shared core, so one change reaches every piece.** Lessons use the Math lesson engine (`v2/app/stage/`, rules `docs/LESSON-STAGE.md`; decision 4) and the one button and look kit; no piece keeps its own copy of the engine, buttons, colors or guide. A change to how all lessons look or talk is made once, in the core, on `claude/v2-all`, written in `docs/v2-all/CHANGES.md`, and checked on every piece in `/all/`. (Pieces built before this rule list their own engine on their card until they move onto the core.)
- **Going live does not change:** a piece goes live only after an approver's line on its own pull request to main (`v2/README.md`). `claude/v2-all` is the review copy; it is never merged to main by itself.
- Every school rule still applies (CLAUDE.md, picture rules, no real student data, the checks decide "ready").
