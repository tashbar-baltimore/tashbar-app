# The review board (HoS 2026-12-15)

The HoS's one link to review 2.0, Grades 2-8: every lesson (pictures of every screen, "I can", what it contains, READY TO LAUNCH?, and "Open it as a boy") beside the game that is its second half. Nothing goes live from it; it is the board.

**It rebuilds itself.** Every 30 minutes the GitHub workflow `v2-board` (on main) looks at this branch, claude/v2-all. If anything changed, it builds the whole 2.0 app and the board from it and puts them on one fixed 2.0 look link (the 2.0 site's channel "board"; the 2.0 website itself is not changed). The link is in the summary of each `v2-board` run (Actions tab) and in docs/v2-all/README.md. Anyone can start it at once: Actions -> v2-board -> Run workflow.

**So a builder only has to:** push the work into claude/v2-all and list it in `board.json` (reading lessons in review-room/lessons/index.json appear by themselves). See docs/v2-all/PROMPT.md, "GET IT ON THE BOARD".

`board.json`: subjects -> strands -> `lessons` (page paths in the 2.0 app; kind "M" = lessons on the lesson engine, photographed screen by screen; "U" = other pages, toured by a made-up boy; "R" = the reading Review Rooms, automatic) and `games` beside them (row, name, skills, status, and `page` = its 2.0 page once the game is in v2/).

Build it yourself (same as the workflow): `npm install --no-save playwright@1.56.1; pip install pillow; bash docs/v2-all/board/build-board.sh <out dir> <work dir>`, then open `<out dir>/board/index.html` through a local web server. Pictures stay in those folders, never in the project.

Scripts: build-board.sh (runs it all), prep-board.py (reading player + tour lists), mathtour.js (every screen of each engine lesson), rrtour.js (reading lessons), tour.js + tourlist.js (other pages), mkreview.py (the page data, from board.json), sprite.py (one picture file per lesson), review-page.html (the page).

The live board (rebuilt every half hour): https://tashbar-learning-v2--board-att1d7su.web.app/board/

The first board (made by hand, private page on the HoS's account, with pictures of the 1.0 games): https://claude.ai/artifact/DcTiLR3Q4MTYSSdrFqEwBm.
