# The review board (HoS 2026-12-15)

The HoS's one link to review 2.0, Grades 2-8: every lesson (pictures of every screen, what it contains, a "Ready to launch?" list) beside the game that is its second half. Nothing goes live from it; it is the board.

Link: https://claude.ai/artifact/DcTiLR3Q4MTYSSdrFqEwBm (private page on the HoS's account, slug 6621287b-9f21-49a4-8ec8-511f69859910).

How it is made (pictures never go into the project):
1. `V2_OUT=<dir>/tourbuild node v2/build.js`; copy `review-room/` into `<dir>/tourbuild/review-room` with its pictures in `review-room/pics/`.
2. `node mathtour.js` (every screen of each Grade 2-3 Math lesson), `node rrtour.js` (reading lessons), `node tour.js` + `node tourlist.js` (other pages); game pictures in `<dir>/gameshots/games.json`.
3. `python3 mkreview.py`, `python3 sprite.py`, `SP=1 python3 mkreview.py`; publish `review-out/index.html` and `review-out/p/*`.
The scripts use the session's scratch folder path at the top; change `S` to yours.
Which lesson goes beside which game: the SUBJECTS list in `mkreview.py` (from docs/games/CORE-PLAN.md section 3).
