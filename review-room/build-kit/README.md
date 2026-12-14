# Build kit for the 2.0 comprehension Review Rooms

## The plan (HoS decision 2026-12-14): one Review Room per skill
One artifact holds at most 512 files, so the lessons live in nine rooms on account 02 (all private; the HoS shares them).
`build-kit/rooms.json` lists every room: id, name, strand, grades, slug, url, live version, and `live` (the lessons already published there).

| Room | What it holds |
|---|---|
| home | the plan and the 7 ladders, links to every room, and T-0002 (Grade 1 phonics, not in the plan) |
| prove-a / prove-b | Prove it with the text, Grades 2–4 / 5–8 |
| theme, chars, pov, struct, compare, words | one skill each, Grades 2–8 |

- Every room runs the same `index.html` and `art.js`, the full `lessons/plan.json` and `lessons/ladders.json`, its own `lessons/index.json` and `lessons/T-*.json`, only the `pics/` its lessons use, and its `shots/`. `room.json` tells the player where every other lesson lives (`links`: job -> room url).
- A lesson not yet live in its room links to the first Review Room (legacy, owned by the HoS, slug edb51871-…), which keeps working until every lesson has moved.
- The master copy of everything is this folder (`/home/user/review-room`, saved on the repo branch under `review-room/`, without `pics/`, which come from `art/pics`). Build the room folders with `python3 build-kit/rooms.py <outdir> [room ids]`; it prints each room's file count (must stay <= 512; prove-it was split for this).
- Publishing a room: `publish_files` from `<outdir>/<room>` (the folder must be inside the scratchpad or the repo), mode patch, `base_version` = that room's live version (re-read with `get_artifact`), only the changed files. Then add the lessons to that room's `live` list and the new version to `rooms.json`, rebuild, and publish the new `room.json` to every room so the links follow.
- Each room declares `db` (rules: reviews readable by viewers, each reviewer writes `reviews/<own id>`) and `user`, for the Review tab.

## Tools
- check-lesson.js: `node check-lesson.js <lesson.json> --art <folder of pics>`; it must say PASS.
- shoot.js: plays a lesson to the end with one wrong pick and one wrong proof tap; prints REACHED END, errors and 404s; screenshots listed screens. Serve the master folder with `python3 -m http.server 8768` first.
- psave.py: saves a found picture (WebP app file + original) into a lane folder. Search with the repo's `tools/pics-find.py` (export PIXABAY_KEY="$PIXABAY_API_KEY" first).
- player-edits.json: every change made to index.html since the original; re-apply if index.html is replaced.
- brief-*.md: the briefs for each comprehension strand. Their /tmp/... paths were on the first build machine; use your own folders.
- story-case.template.json and builder-prompt-v2.html: the lesson format and the builder prompt.
