# Card: Writing (2.0 writing lessons on the game-feel stage)

- **Piece:** 2.0 writing lessons. W-0001 Grade 4 "Friday at the Bakery" (umbrella sentence: big idea, not too small, not too big); W-0002 Grade 6 "Ask the Rebbe" (RACE answer: restate, cite, explain).
- **What the HoS asked, in his words:** "the umbrella was very weak, very typewriterish. Khan Academy ... Yeah, do all that" (2026-12-14), and "every 2.0 lesson gets the game feel" (2026-12-14), with the rules "Anything that's slated for 2.0 has to have these rules with it ... stop breaking rules."
- **Code (folders):** `v2/app/writing/` (player `index.html`, `lessons/W-0001.json`, `lessons/W-0002.json`, `pics.json` = the library pictures it uses, so the build copies them). Reviews and bot tests: `docs/v2-gallery/reading-stage/stage/reviews/W-000*.json`, `play-test-writing.js`, `play-test-race.js`. `docs/v2-gallery/reading-stage/stage/` is the older test copy (it also holds reading lessons); `v2/app/writing/` is the one to change.
- **Open it:** /all/ → "Writing" → `/writing/` (W-0001: `/writing/#W-0001`, W-0002: `/writing/#W-0002`).
- **Status:** ready for review. Each lesson: an independent reviewer scored it and every fix is in; the bot plays it start to finish at 1366x768 and phone size with 0 errors (checked again in v2-all, 2026-12-15); I looked at the screens.
- **Shared core it uses:** its own engine for now: the game-feel stage player of the reading-stage test (one HTML file). Moving it onto the Math lesson engine (`v2/app/stage/`, decision 4) is part of its work, once the Math builder has put the player there with its README.
- **Its own pull request to main:** none yet (nothing goes live until an approver says so).
- **Open questions:** none.
- **Reviews:** `docs/v2-gallery/reading-stage/stage/reviews/W-0001.json`, `W-0002.json` (fresh reviewers; W-0002 scored 4).
- **Next:** G3 WRIT.PARA.L04.03 (paragraph) the same way; then move all writing lessons onto the shared core.
