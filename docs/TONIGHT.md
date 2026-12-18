# Open tonight: one prompt for every builder (HoS 2026-12-18)

The HoS: "I'm not only talking about [Kriyah], I'm talking also about the core curriculum or electives or vocational, especially
games. Is there more work to be done here?" Yes. Every new session gets the same prompt (below) and takes the first OPEN row.

**The prompt (the same for every session):**

```
Read CLAUDE.md, then docs/TONIGHT.md on branch claude/kriyah-board, and take the first open row.
```

**This list lives on the quiet board branch `claude/kriyah-board` (the 2.0 branch is too busy to claim on). The work itself goes on `claude/v2-all` as always.**

**How to take a row:** write your session id and the UTC time (`date -u`) in "Taken by", commit and push to `claude/kriyah-board`
(only this file), then do the work on the row's own branch. Before you start, look at the row's branch: if it has a commit in the last 2 hours, someone is on it:
write "busy" in its row and take the next one. Your job's own prompt is its block in `docs/v2-all/RESTART-PROMPTS.md` (and `STATUS.md`, `GREAT-GAMES.md`, `RULES.md` there) on `claude/v2-all` (paste the TOP PART's
rules into your head first: take over, never start over; push every 20 minutes; HANDOFF.md; see it as a boy at 1366x768 and phone
size; update your line in `STATUS.md`). Everything in `CLAUDE.md` is binding: the HoS's teaching standard, line edit every word,
picture rules, never the Divine Name, Kodesh reviewed by a rebbe, nothing goes live without a 2.0 approver, never `hold`.
Focus is Grades 2-8 (HoS 2026-12-15: K-2 another time). When every row is taken: REVIEW (the last row, any number of sessions).

| # | Job | What to do | Where (prompt block / branch) | Taken by | Notes (done / next) |
|---|---|---|---|---|---|
| 1 | REVIEW-SKY | **A fresh review of The Sky Bridges** (math facts game, DRAFT, not reviewed): play every level as a boy, score it against `GREAT-GAMES.md` and `RULES.md`, write the review, fix what is clearly wrong. | STATUS B1; `v2/app/games/sky-bridges/` | | |
| 2 | REVIEW-SNOW | **A fresh review of Snowline** (phonics game, DRAFT, not reviewed): same as row 1. | STATUS B4; `v2/app/games/snowline/` | | |
| 3 | GAME-SWITCH | **Move The Switch Yard (grammar game) into 2.0** (the 1.0 game stays). If its art is missing, build with stand-ins and order the art. | RESTART-PROMPTS "B0"; STATUS B7 | | |
| 4 | GAME-HARBOUR | **The Harbour Pilot** (number line, decimals): quiet since 12-14. Sample, chapter 1, into 2.0. | RESTART-PROMPTS "B1-B8"; STATUS B8 | | |
| 5 | GAME-MEAS | **A new game: measurement** (time and clocks, money and change, length, elapsed time), Grades 2-5, in 2.0 next to its lessons. | `docs/games/BOARD.md` row C-MEAS (on main); `GREAT-GAMES.md` | | |
| 6 | GAME-GEO | **A new game: shapes and graphs** (name and build shapes, angles, area and perimeter, the coordinate plane, read a graph fast). | `docs/games/BOARD.md` row C-GEO | | |
| 7 | GAME-ALG | **A new game: the balance** (one-step and two-step equations), Grades 6-8. | `docs/games/BOARD.md` row C-ALG | | |
| 8 | GAME-FLU | **A new game: English reading fluency** (sight phrases in a flash, speed against his own best; never kriyah). | `docs/games/BOARD.md` row C-FLU | | |
| 9 | GAME-WORDS2 | **The second half of every reading lesson**: The Word Tower gets each lesson's key words, The Case Files its sentences. | `docs/games/BOARD.md` row C-GAME2; STATUS B2, B6 | | |
| 10 | KODESH-CHUMASH | **Chumash daily and the Chumash & Timeline Lab onto the lesson engine**, one item at a time. Never the Divine Name; a rebbe reviews. | RESTART-PROMPTS "A9"; STATUS A9 | | |
| 11 | READ-WHY | **The Grade 2 "Why?" lesson onto the engine** (the lesson the HoS shaped through 8 rounds of notes). | RESTART-PROMPTS "A8b" | | |
| 12 | LESSONS-6-8 | **Grades 6-8 lessons still open** (writing, history, Jewish history, science, math units marked OPEN), built on the 2.0 lesson engine (`v2/app/stage/`), master prompt 5.4. One unit per session. | `docs/lesson-redesign/BOARD.md` (main), OPEN rows from G6 | | |
| 13 | LINE-EDIT-2 | **Line edit every word in 2.0** (every piece on `/all/`): read each line a boy sees aloud as the weakest reader in the grade; rewrite what is unclear, formal or wordy, and every typo. Never change what is taught. | `v2/app/` text only | | |
| 14 | PROOF-2 | **Proofread every answer and fact in 2.0**: every check question's right answer, every fact, every Hebrew word (letter by letter). Wrong answers fixed first; anything kodesh you are not sure of goes to a rebbe. | `v2/app/` | | |
| 15 | STUCK-PRS | **Get the stuck 1.0 pull requests green** (line edits and others that fail or clash with main). | RESTART-PROMPTS "C1-C2" | | |
| 16 | TIDY | **Tidy the old work**: lesson batches with no pull request, staff portal pieces, old docs pull requests. | RESTART-PROMPTS "C3-C5" | | |
| 17 | REVIEW | **A fresh pair of eyes** (always open, any number): play what landed in the one spot in the last day that you did not write; findings on its card in `reviews/`. | `/all/` | always open | |
