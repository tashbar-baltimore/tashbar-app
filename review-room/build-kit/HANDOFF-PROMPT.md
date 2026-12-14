# Tashbar 2.0 comprehension: pictures on every screen, then finish every lesson

You are continuing the Tashbar Baltimore 2.0 English comprehension build (Grades 2–8). There are two jobs:
(A) put a relevant, beautiful picture on every screen of every lesson, and add every new picture to the school art library;
(B) build every lesson that is not built yet.
Work steadily without waiting for me. Stop only for a real decision, a missing key or a blocked host. Report honestly.

## 0. Where everything is
- **Review Room artifact** (private, owned by me; I share it myself): slug `edb51871-724f-46cc-96a3-f053cfee1b85`, https://claude.ai/artifact/WMUufehf3JMVCNDK7kqHye
  - Holds `index.html` (the player), `art.js`, `lessons/T-*.json` (one file per lesson), `lessons/index.json` (one review entry per lesson), `lessons/ladders.json` (7 skill ladders, jobs T-0001…T-0050), `lessons/plan.json` (all 176 comprehension lessons; a row with `"job"` is linked from the home page), `pics/`, `shots/` and `build-kit/`.
- **build-kit/** contains:
  - `README.md`, `check-lesson.js` (the checker), `bot.js`, `brief-*.md` (one brief per skill: chars, compare, pov, struct, theme, words), `story-case.template.json` and `builder-prompt-v2.html`;
  - from the last session: `psave.py`, `shoot.js`, `player-edits.json`, `lane-t2c/` (4 new pictures waiting for the library) and this file.
  - The briefs give `/tmp/...` paths from an old machine. Change them to your own folders.
- **Repo:** `tashbar-baltimore/tashbar-app`. Always work from the latest `origin/main`. Read `CLAUDE.md`, `art/README.md` and `docs/HANDOFF-PICS.md` first: they are binding. Library texts are in `texts/` (F, C23, C45, C68, S, W13). Art is in `art/pics`, `art/originals` and `art/CATALOG.md`.
- **Another Claude session** (`session_01BjE2DbGAHSm7jag1UWLUC9`) built T-0001–T-0032, T-0037–T-0039 and T-0044–T-0046. It has finished publishing and handed the Review Room over. If you need to ask it something, message it with the remote `send_message` tool; it may not reply.

## 1. State when you start (2026-12-14)
- **Live version: `1797210601-6ab8`, 452 files** (306 in `pics/`, 82 in `shots/`, 41 in `lessons/`, 21 in `build-kit/`, plus `index.html` and `art.js`). Re-check with `list_files`: it may have moved on.
- **Published lessons (38):** T-0001–T-0032, T-0037–T-0039 and T-0044–T-0046.
- **Sample done: T-0012.** Its picture pass is finished and published. It is the model for the look: open it and play it.
- **Screenshots were trimmed to save files:**
  - the practice and miss shots for T-0002–T-0046 are gone; only the teach and check shots stay (T-0001 keeps all four);
  - their `img` fields were taken out of `lessons/index.json`;
  - the compare tab shows a note and a "Play this moment" link when there is no image.
- **The player now also has test hooks** (`window.__T`, `__st`), headings (`# `), captions (`^ `), *bold*, poem line breaks and a stable shuffled choice order. You may switch `shoot.js` to `__T` if that is simpler; read how it works in `index.html` first.

## 1b. HARD LIMIT: one Review Room version holds at most 512 files. Decide this with me first.
- Only about 60 file slots are left. The picture flood (about 10 new pictures a lesson) and about 140 new lessons will not fit in one artifact.
- **Before you add any pictures or lessons, ask me (AskUserQuestion) which plan to use. Show these options, with your recommendation first:**
  1. **One Review Room per skill (recommended).**
     - Seven artifacts: prove it, theme, characters, point of view, structure, compare, words.
     - Each has its own `index.html`, `art.js`, `lessons/` and only the `pics/` its own lessons use. Each skill is about 25 lessons, so about 25 JSON files + 250–350 pictures + 2 shots a lesson, which stays under 512.
     - The current Review Room becomes the **home**: the plan page and ladders, with each lesson linking to its skill's room (`https://claude.ai/artifact/<new id>#T-xxxx-play`). Keep the existing lessons working there until their skill room is live, then link out.
     - New artifacts start private to me. Tell me each new link; I share them myself.
  2. **Pack pictures into fewer files.** Change the player so each lesson's pictures load from one file per lesson (for example `pics/T-0012.json` holding WebP data URIs, about 20 per file, well under the review limit of several hundred data URIs per file). That is 2 files a lesson, about 360 for 176 lessons, but only if screenshots move out too (keep shots in the repo branch or a separate artifact).
  3. **Reuse and prune.** Reuse library pictures across lessons, delete unused `pics/`, and keep shots only for new lessons. This buys the least room and will not hold 176 lessons with full pictures.
- After I choose, write the plan into `build-kit/README.md` so the next session follows it.
- Never delete a file another session needs. Removing files from the artifact is fine only where nothing references them; check with grep over `lessons/*.json`, `lessons/index.json` and `index.html`.
- **Player change, published:** `index.html` now shows a scene's `pic` on **tip, solved and done** screens (picture on the left, words on the right; tall pictures capped at 430 px). The exact edits are in `build-kit/player-edits.json`. If `index.html` is ever replaced, re-apply them.
- **Not done yet:**
  - The 4 new T-0012 pictures (`t2c-worn-old-book`, `t2c-bus-seat-by-window`, `t2c-notebook-magnifier`, `t2c-bikes-parked-by-lake`) are **not in the art library yet**. Their app files are in the Review Room `pics/`; their originals, `lib.json` and `sources.md` are in `build-kit/lane-t2c/`. Put them in your first library pull request.
  - No other lesson has had its picture pass.
- **Still unbuilt:** T-0033–T-0036, T-0040–T-0043, T-0047–T-0050, then every plan.json lesson (and every "(new)" gap) that has no 2.0 lesson yet.

## 2. Set-up (do this first)
1. **Pixabay key.** This account's environment ("Default") stores it as `PIXABAY_API_KEY`, but the repo tools read `PIXABAY_KEY`.
   - Run `export PIXABAY_KEY="$PIXABAY_API_KEY"` in every shell that searches.
   - Check it in one line, never printing it: `[ -n "$PIXABAY_KEY" ] && echo set`.
   - Never write the key in a file, the repo, a pull request or chat.
2. **Network.** These hosts must be allowed: `pixabay.com`, `cdn.pixabay.com`, `www.loc.gov`, `tile.loc.gov`, `images-api.nasa.gov`, `images-assets.nasa.gov`, `api.openverse.org`. They were added to the Default environment. If a search fails with a proxy 403, check with `get_environment` and ask once with `update_environment`. Some Openverse thumbnails come from other hosts and are refused; that only blanks a few tiles, so ignore it.
3. **Repo.** Attach it with `add_repo` (access `push`), then clone it with `--depth 1` to `/home/user/tashbar-app` and register it.
4. **Review Room, rebuilt locally** in `/home/user/review-room`:
   - Use `read_file` with `paths` (up to 32 per call). Files are saved under the scratchpad's `artifact-files/<slug>/…` path; copy that tree into the folder.
   - You don't need to download `pics/`: every file there is already in `/home/user/tashbar-app/art/pics/` under the same name, so copy them from the repo. The only exceptions are the `t2c-*` pictures and anything newer: download only what is missing.
   - Serve it with `python3 -m http.server 8768` (run from that folder).
5. **Before building anything,** read `build-kit/README.md`, `lessons/T-0004.json` and `lessons/T-0012.json`.

## 3. Tools
- **Search:** `python3 -I tools/pics-find.py <dir> "words" --src pixabay,loc,nasa,openverse --n 16`. Then **open `<dir>/sheet.jpg` and look at every tile.** The tags miss things.
- **Save:** `python3 build-kit/psave.py <lane> <dir> <tile#> <pic-id> --alt "..." [--crop x,y,w,h]`. This wrapper:
  - runs the repo's `tools/pics-save.py` (WebP, ≤1100 px wide, about 150 KB, recorded in `<lane>/lib.json` and `sources.md`);
  - also writes the original as `<lane>/originals/<pic-id>.jpg` (≤1.5 MB, same crop);
  - refuses a Pixabay picture whose uploader is "Pexels".
  - The crop is in % of the original.
  - After saving, **look at the saved file.** Re-crop to remove printed words, logos, knives and the like.
  - Use the prefix `t2c-` for new picture ids. Never reuse or overwrite an id that already exists in `art/CATALOG.md`.
- **Check:** `node build-kit/check-lesson.js lessons/T-xxxx.json --art pics` must say PASS.
- **Play-through:** `NODE_PATH=$(npm root -g) node build-kit/shoot.js T-xxxx <outdir> <types-or-scene-indexes> [phone]`.
  - Set `RR` if the Review Room folder is not `/home/user/review-room`.
  - It plays to the end with one wrong pick and one wrong proof tap. It prints `REACHED END`, the error count and any 404s, and screenshots the listed screens (for example `hook,tip,solved,done,5`).
  - The player keeps its state inside a block, so the script reads the scene index from the progress bar and the answers from the lesson file. `bot.js` is the older version.
- **Montage:** to look at several saved pictures at once, paste them into one JPEG with Pillow and open it.

## 4. Job A: pictures on every screen (T-0001–T-0032, T-0037–T-0039, T-0044–T-0046; then every lesson you build)
**What is missing now:**
- Every lesson has no picture on its **tip**, **solved** and **done** screens.
- T-0001 also lacks one on its **suspects** screen; T-0005 lacks one on 2 **page** screens.
- **T-0002** (kind `sound-it-out`) lacks pictures on rule, makewatch, make, hearspell, unlock and readpick.
  - Check how `index.html` draws each of those types.
  - Readpick and suspects already use pictures *inside the choices* (`c.pic`). Fill those with one clear picture per word: that is where pictures in choices help most.
  - Where a type ignores `s.pic`, add a small player edit in the same style as `player-edits.json`, and record it in that file.

**Loose fits to replace** (audit every scene, not just the empty ones):
- a picture that contradicts the text (in T-0012 the hook showed a *wallet* for a story about a *siddur*);
- a cast portrait standing in for a scene that is not about that character;
- the same generic picture repeated on page after page;
- a nonfiction page or check text shown with something only vaguely related.
For each scene: read the text, then pick the picture that shows what this page is about.

**Order of preference:**
1. **The book's own pictures where the library has them.** Story pages keep these. Search `art/CATALOG.md` by book code, chapter, character or thing.
2. **Other library art that truly fits** (cast cards, unit openers, `core-*`, `g*`, `read-*` and `lang-*` scenes). The C45 crew opener `core-c45-u41-opener` made a good done screen.
3. **New real photos or drawings from Pixabay** (first choice), LOC, NASA or Openverse. Use these for hooks, tips, nonfiction, vocabulary words (one picture per meaning in word-meaning choices), check texts, "order" placeholders, solved and done.

**Lessons from the T-0012 sample:**
- **Never show something that hints at the answer, or that teaches the wrong thing.** For example, a soup pot was dropped from a lesson that teaches "cut small details", because soup was a small detail.
- **Look for printed words.** Pictures were dropped for a bus route number, a licence plate, and a sign on a pole.
- **Tip screens:** use a calm object photo that matches the skill (notebook with a magnifier, magnifier on a map, and so on). Vary them across lessons.
- **Solved screens:** the solver, or the key object of the story.
- **Done screens:** the cast or crew of that book series, or a warm scene from the story.
- **Cast characters:** use only their existing cast art (search the catalog by cast name, for example "Glen Avenue Crew", `core-c45-cast-*`, `core-f-cast-*`). Never use a photo of a real boy as a named character.
- **Pending orders:** if the lesson lists picture orders under `pictures.orders`, keep them. Update `pictures.note` honestly: which pictures are library art, which are new photos, and what is still on order.
- **Alt text:** every `pic` gets a short, true `alt` that describes only what is visible and never names the answer.

**Picture rules, no exceptions:**
- boys and men only; no women or girls, even small in the background;
- a modest, frum setting; a kippah on any Jewish boy shown; kosher food only;
- no words inside the picture (real maps and historical documents are the only exception, and they still may not print the answer);
- no churches, crosses or other religions' symbols; no alcohol, Halloween or fantasy creatures;
- no Divine Name;
- no stork for shiluach haken;
- skip any Pixabay picture whose uploader is "Pexels".

If a picture breaks a rule, leave it out and tell me in the report; never use it quietly. Pixabay has many such pictures; skip them.

**For each lesson, in this order:**
1. Fill the scenes.
2. Run check-lesson (PASS).
3. Run shoot.js on laptop size (all changed screens) and phone size (2 screens). Look at the screenshots.
4. Copy the new pictures into the Review Room `pics/`.

**Speed:** 37 lessons need this (all 38 published except T-0012), so use background workers.
- At most about 6 at a time, each owning a list of lessons and its own lane folder (`lane-<worker>/`).
- Give each worker this section, the rules and the tools, and tell it to save after every picture.
- If a usage limit stops a worker, restart it: the lane folders keep its work.
- When the workers finish, **look at a montage of every new picture yourself** and remove anything doubtful before publishing.

## 5. Add every picture to the shared art library (art-only pull requests)
- Batches of about 40 pictures. Start with the 4 in `build-kit/lane-t2c/`.
- **Search `art/CATALOG.md` first.** A reused library picture needs no new row.

**For each batch:**
1. Branch from the latest `origin/main`, for example `claude/t2c-pics-batch-1`.
2. Copy each `<id>.webp` into `art/pics/` and its `<id>.jpg` into `art/originals/` (same name).
3. Run `node tools/art-catalog.js`.
4. Fill in each new row by hand:
   - what it shows;
   - band (B23 / E45 / M68, by the lesson's grade);
   - source (the picture's Pixabay page, from `lib.json`);
   - licence: "Pixabay Content License";
   - author: the uploader;
   - who ordered it: "2.0 comprehension Review Room picture pass";
   - alt text.
   Look at existing Pixabay rows (for example `city-bus-seats-inside`) and match their format.
5. Run `node tests/run.js`, or at least the art-library checks. GitHub's `test` check runs the whole kit; an art-only pull request gets the quick lane.
6. Push with `git -c push.negotiate=true push -u origin <branch>`.
7. Open the pull request: title like "Art library: 2.0 comprehension pictures, batch 1 (40)". In the body, list every file with what it shows, the lesson and screen it is for, its source and its author.

**After it opens:**
- Art-only pull requests go live by themselves after the tests. I approved that for this work.
- Never add the label `hold`.
- Never touch `v2/`, `src/` or anything outside `art/` in these pull requests.
- The repo's `CLAUDE.md` asks for a short CHANGE note in the Drive HQ LOG for anything that goes live. Do that if you have Drive access; otherwise list it in your report as not done.

## 6. Job B: build the missing lessons
1. **Ladders first:** build T-0033–T-0036, T-0040–T-0043 and T-0047–T-0050 (see `lessons/ladders.json` for each one's skill, grade, 1.0 source lesson and what it adds). T-0030–32 and T-0037–39 are already built: give them the picture pass, but don't rebuild them.
2. **Then plan.json:** skill by skill, grade by grade, until every 1.0 comprehension lesson and every "(new)" gap has a 2.0 lesson. Give each a new job id after the highest one in use (check `index.json`, `plan.json` and `ladders.json`, and the other session's latest publish), and add `"job"` to its plan row.

**Pipeline for every lesson (same as the finished ones):**
- Read the brief for its skill, `story-case.template.json`, `builder-prompt-v2.html` and a finished lesson of the same skill.
- **Format:** `story-case`.
- **Text:** a real library text from `texts/`, in its own words, with **its own pictures** where it has them. Keep one claims file (for example `claims.json` in your work folder) recording which book each lesson uses, so workers don't collide and a restart keeps the choices.
- **Asks:** pick-and-prove (pick the answer, then tap the words that prove it).
- **Pictures:** do the whole Job A treatment from the start, so every screen has a picture. Add each new picture to a library batch.
- **Checks:**
  - `check-lesson.js` must PASS;
  - a play-through (shoot.js) with one wrong pick and one wrong proof tap must end with 0 console errors and 0 404s;
  - take four screenshots (hook, a page with an ask, solved, done) and look at them.
- **Index entry** in `lessons/index.json`, in the same shape as the existing entries. "before" comes **from the 1.0 source only**: read it in the repo, don't invent it.
- **Status:** `PREVIEW READY`, empty `reviewer`. **Never mark anything approved.** I approve each lesson myself after playing it.
- **Workers:** at most about 6 at a time, one lesson or one skill each. Restart any that a usage limit stops.

## 7. Publishing to the Review Room (every batch)
1. **Re-read the live Review Room** with `list_files`. Compare each file's sha256 with the version you built on, and download any file that changed, especially `index.html`, `lessons/index.json`, `lessons/plan.json` and any lesson you touched.
2. **Merge, never overwrite:**
   - Merge your new or changed entries into the *live* `index.json`.
   - Add `"job"` ids to the *live* `plan.json`.
   - For `index.html`, prefer `edit_version` with `path` unset (exact text replacements on the live page).
3. Publish with `publish_files`, **mode `patch`**, `base_version` = the live version you just read. Include only the files you changed and the new `pics/`. If you get a conflict, re-read, redo the merge, and publish again.
   - **Count files first:** live files + new files − removed files must stay at or under 512, or the publish fails. Follow the plan chosen in 1b.
4. Don't publish anything with student records or names, keys, or internal URLs (for example the voice server).
5. Don't touch the live 2.0 app or production.
6. Don't change who can see the Review Room.

## 8. Report after each batch
Give me:
- the Review Room link again: https://claude.ai/artifact/WMUufehf3JMVCNDK7kqHye
- which lessons are new or changed;
- how many pictures are new;
- the library pull request links (as markdown links with the full URL);
- what passed, what didn't, and what you skipped, and why.

Keep it short and plain.
