# Worker brief: picture pass on Review Room lessons (Job A)

You are one of up to 6 workers. You own ONLY the lessons named in your prompt and your own lane folder `build-kit/lane-<you>/`.
Master folder: `/home/user/review-room` (served at http://localhost:8768 already; do not start or stop the server).
Repo (tools, art library, rules): `/home/user/tashbar-app`. Do not commit or push; the lead does that.

## Read first (only what you need)
- `build-kit/HANDOFF-PROMPT.md`, sections 3 and 4 (tools, what to fix, order of preference, picture rules). Binding.
- `lessons/T-0012.json`: the finished model. Compare its `pic` choices on tip, solved and done with an unfinished lesson.
- `/home/user/tashbar-app/docs/HANDOFF-PICS.md` picture rules (skim the rules list).
- In `index.html`, only the part that draws a scene type you are changing (grep `s.type==='<type>'`).

## For each of your lessons, in this order
1. Read the lesson's scenes. Audit EVERY scene's `pic` against its text (wrong fit, cast portrait for a scene not about him, the same generic picture page after page, nonfiction shown with something vague). Fill every scene with no `pic` (tip, solved, done at least).
2. Prefer: the book's own library pictures (`grep -i` art/CATALOG.md by book code, chapter, cast name), then other library art that truly fits, then new photos.
3. New photos: `export PIXABAY_KEY="$PIXABAY_API_KEY"` then `cd /home/user/tashbar-app && python3 -I tools/pics-find.py <scratch dir> "words" --src pixabay,loc,nasa,openverse --n 16`. Open `<dir>/sheet.jpg` and look at every tile. Save with `cd /home/user/review-room && python3 build-kit/psave.py build-kit/lane-<you> <dir> <tile#> t2c-<descriptive-id> --alt "..." [--crop x,y,w,h]` (crop in % of the original). Then LOOK at the saved `build-kit/lane-<you>/pics/…` or app file, re-crop if it shows printed words, logos, knives and the like. Copy the app file `<id>.webp` into `/home/user/review-room/pics/`.
   - Id rules: prefix `t2c-`; before saving, check the id is not in art/CATALOG.md, not in `/home/user/review-room/pics/`, not in any `build-kit/lane-*/`.
   - Find where psave/pics-save put the webp (`ls build-kit/lane-<you>`), keep everything in your lane.
4. Set `pic` (and `alt`: short, true, only what is visible, never the answer). Update the lesson's `pictures.note` honestly (library art vs new photos vs still on order); keep `pictures.orders`.
5. `node build-kit/check-lesson.js lessons/T-xxxx.json --art pics` must say PASS.
6. `NODE_PATH=$(npm root -g) node build-kit/shoot.js T-xxxx build-kit/lane-<you>/shots tip,solved,done,<other changed scene indexes>` (laptop) and `... <two indexes> phone`. Must print REACHED END, errors 0. LOOK at every screenshot (Read the png). Fix what looks wrong.

## Rules, no exceptions
boys and men only (no women or girls, even small in the background); modest frum setting, kippah on any Jewish boy shown; kosher food only; no words in the picture (real maps and historical documents excepted, and never printing the answer); no churches, crosses or other religions' symbols; no alcohol, Halloween or fantasy creatures; no Divine Name; no stork for shiluach haken; skip any Pixabay picture whose uploader is "Pexels" (psave refuses them).
Never a picture that hints at the answer or teaches the wrong thing. Named cast characters only from their cast art (search the catalog by cast name), never a photo of a real boy as a named character. Tip: a calm object photo that matches the skill, varied across lessons. Solved: the solver or the story's key object. Done: the book series' cast/crew, or a warm scene from the story.
A picture that breaks a rule: leave it out and list it in your report.

## Do not touch
`lessons/index.json`, `lessons/plan.json`, `lessons/ladders.json`, `art.js`, other workers' lessons and lanes, anything in the repo. `index.html` only if your prompt says you own player edits; otherwise write the needed edit in your report.

## Report (short)
Per lesson: scenes changed (index, type, old pic -> new pic, why). New pictures: id, what it shows, source page, author, licence (from your lane lib.json). Pictures rejected for a rule. check-lesson and shoot results. Anything you could not do.
