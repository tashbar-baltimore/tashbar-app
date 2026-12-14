# Builder brief: build a new Review Room lesson (Job B)

You build the lessons named in your prompt, one at a time, finishing each before the next. Master folder: `/home/user/review-room` (served at http://localhost:8768; do not start or stop the server). Repo: `/home/user/tashbar-app` (read only for you; never commit or push).
You build; you never clear your own work. Status is always `DRAFT, not reviewed` with an empty reviewer (outside audit, 14 Dec 2026).

## Read first (only what you need, once)
1. `build-kit/HANDOFF-PROMPT.md` sections 4 and 6 (picture pass and the build pipeline). Binding.
2. The brief for your skill: `build-kit/brief-<skill>.md` (its /tmp paths were on an old machine; use your own folders).
3. `build-kit/story-case.template.json`, `build-kit/builder-prompt-v2.html` (the teaching method; ignore its Drive steps: claims go in `build-kit/claims.json`, the register is `lessons/index.json`).
4. One finished lesson of the same skill (named in your prompt) and its entry in `lessons/index.json` (grep the job id; the entries are long, read only that one).
5. Repo binding rules: `/home/user/tashbar-app/CLAUDE.md` (Teaching standard, Line edit every word), `docs/HANDOFF-PICS.md` picture rules.
6. `build-kit/WORKER-BRIEF.md`: the picture pass, tools and rules. Every screen of your lesson gets a picture from the start.

## For each lesson
1. Ladder step: `lessons/ladders.json` (grade, 1.0 source lesson, what it adds). The 1.0 source: grep its id in `/home/user/tashbar-app/src` (e.g. `src/U_G5_READ_VOC.html`); read only that lesson.
2. Text: a real library text from `/home/user/tashbar-app/texts/` (F, C23, C45, C68, S, W13) at the right grade band, used in its own words, with its own library pictures where it has them. Check `build-kit/claims.json` and add your claim (job -> title, texts) BEFORE you write, so nobody else uses it.
3. Write `lessons/T-xxxx.json` in the story-case format: "I can" skill, builds on the step before it on the ladder, proven order (review, I do, we do, you do, check), pick-and-prove asks (pick the answer, then tap the words that prove it), a check on an unseen text with no hints, nextDay. Line edit every word as the weakest reader in the grade.
4. Pictures on every screen (WORKER-BRIEF rules); new pictures saved through psave into your lane `build-kit/lane-<you>/`, app files copied into `pics/`.
5. Index entry: write it to `build-kit/lane-<you>/index-T-xxxx.json` (same shape as the existing entries in lessons/index.json; "before" from the 1.0 source only, read it, never invent; lessonStatus "DRAFT, not reviewed"; gameStatus like the others; reviewer empty). Do NOT edit lessons/index.json, plan.json or ladders.json yourself: the lead merges.
6. Checks: `node build-kit/check-lesson.js lessons/T-xxxx.json --art pics` PASS; `NODE_PATH=$(npm root -g) node build-kit/shoot.js T-xxxx build-kit/lane-<you>/shots hook,<a page with an ask index>,solved,done` reaches the end, errors 0, no 404s; same with two screens and `phone`. LOOK at every screenshot and fix what is wrong. Before that, run `python3 build-kit/merge-index.py` so the player can find your lesson (see below).

## Testing before merge
The player reads `lessons/index.json`. To play your lesson before the lead merges it, the lead has made `lessons/index.json` include every `build-kit/lane-*/index-*.json` automatically: run `python3 build-kit/merge-index.py` (it merges all lane entries into lessons/index.json idempotently, by job id; safe for several builders). You MAY run that script; never edit index.json by hand.

## Report (short)
Per lesson: title, text used, skill line, scenes outline (one line each), new pictures (id, shows, source, author), check-lesson and shoot results, anything left open (e.g. pictures on order) and any HOS QUESTION.

## Outside audit rules (HoS, 14 Dec 2026) — binding on every new lesson
The bar: "Does it teach them properly, or is it clicks and emptiness?" If a boy who did not read can still get a question right, it does not count.
Model lessons that already follow every rule: `lessons/T-0003.json` (Grade 3) and `lessons/T-0006.json` (Grade 4). Read one before you write.
1. Both wrong choices are plausible after careless reading: true in the story but not the answer, or a guess the text rules out. Never about something the story never mentions. From Grade 5, one wrong choice is real but weaker proof.
2. The right choice never repeats its proof's words (check-lesson warns `right-names-proof`): say it as a conclusion.
3. `proof` lists EVERY sentence that truly proves the answer (a tap selects the whole sentence). Two pieces needed together: `proofAll:true` with one list per piece, plus `partNote`.
4. No clicking through: EVERY practice ask (not the review page, case asks count as practice) has a `twin` (a new 2-4 sentence text, same move, same shape as the ask: text, q, choices, answer, proof, hint). Put a `{"type":"twins"}` scene before the `because` scene and before the check; twins he missed come there.
5. Before the solved screen, a `because` scene: answers (3 tiles, one ok) and proofs (3 tiles, one ok); every wrong tile has a `why` that the text rules out. Shape: T-0003 scene "because".
6. Hints: `pickHint` and the first-miss `hint` teach the move and never quote or name the proof sentence (no 4+ proof words in a row; check-lesson FAILs it). `showWhy` explains the answer after the second miss.
7. Pictures: never show the answer before he answers (`picAfter:true` on that screen), never the next page's event; one true `alt` per picture, written from what the picture shows.
8. Every lesson opens with a short review page from the grade before (a `page` titled "Quick review from Grade N", its own tiny text and one ask, picAfter).
9. Ladder limits per screen: story text G2 at most 20 words a screen and 8 a sentence (unit-taught words), G3 about 60, G4 90, G5 120, G6 160, G7 200, G8 250. App text (questions, hints, tips, hook and tip lines): at most 20 words a block in G2-3, 30 in G4-5, 40 in G6-8. One question per screen up to Grade 5. The right choice may not be the longest in more than half the questions.
10. Output grows by grade: G5 builds the because from tiles with the exact quote; G6-8 also type one sentence (an ask with `"type":"write"` is not built in the player; instead end with a `because` scene and add to "open": "Grade 6-8 typed sentence: waits on a player change").
11. Index entry `changes`/`open` lists honest; `open` names anything not done.
After building: `node build-kit/check-lesson.js` PASS with no FAIL; shoot.js on laptop and `phone` reaches the end with 0 errors (it misses on purpose); LOOK at the screens.

check-lesson.js enforces these as FAIL rules named audit-*: a lesson with any FAIL is not done.
