# The Core Program review page (HoS 2026-12-15)

HoS: "make me a place that I can look ... the 4 parts ... skill map, placement, lessons, games ... a clear checklist ... I want to launch 2.0 ... when things are really full ... preview it in a way that is easy and effective, so that I can authorize and I can critique."

- Page: `/program/` in the 2.0 app (`v2/app/program/index.html`), on the board link: `.../program/`. Linked from the top of `/board/` and `/all/`.
- Data: `program.json` here (subjects, grades, skills in order, lesson page, source; the launch checklist with honest status `done` / `building` / `todo`). Reading skills come from `review-room/lessons/index.json`, games from `../board/board.json`.
- After any change: `python3 docs/v2-all/program/mk.py` (writes `v2/app/program/data.js`) and commit both.
- Builders: when a lesson is built, put its page in its skill's `lesson`; when a checklist line changes, change its `status`. Never mark `done` what is not done.
- The HoS's notes: Approve / Needs changes per lesson or game, saved in his browser; "My notes" copies them (to paste into Claude) or emails them with the subject "2.0 REVIEW NOTES". A builder who gets them fixes each one and writes it in the piece's card.

- More builders: the prompt is `BUILDER-PROMPT.md`; who builds what is `LANES.md`.
- To finish 2.0: `LAUNCH-PROMPT.md` (lessons and games in pairs, one game per family of skills); seats in `LANES.md`. Each skill row may carry `code` (the skill code shared with its game level) and `game` ("Snowline, level A3"); the page shows both.
