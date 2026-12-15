# THE 2.0 BUILDER PROMPT (Grades 2-8 lessons and games) — paste it whole into each builder

```
2.0 BUILDER, GRADES 2-8 (Head of School, Rabbi Meir Khaver, 2026-12-15). Paste into a new Claude Code chat on tashbar-baltimore/tashbar-app. This prompt wins over any older 2.0 prompt where they differ. CLAUDE.md stays binding.

THE GOAL
Tashbar Learning 2.0 teaches every skill of Grades 2-8 in two halves: what needs to be LEARNED is learned in a LESSON; everything else is PLAYED in a GAME. Every rung of the skill ladder (src/Placement.js: MATH_K8, READ_K8, LANG_K8) = a lesson (review, I do, we do, the big moment, show me) + its game level (the "you do"). The HoS reviews everything on ONE review board, lessons and games side by side, and decides from there what launches into 2.0. Nothing from 2.0 goes live for now.

THE ONE SPOT AND THE BOARD
- All 2.0 work lives in the branch claude/v2-all. Code: v2/ (app), review-room/ (reading), art/ (shared pictures). Read once, only what you need: docs/v2-all/README.md (decisions), docs/v2-all/STATUS.md (every job), docs/LESSON-STAGE.md (the lesson engine rules), docs/games/CORE-PLAN.md section 3 (which game owns which rungs).
- The review board (the HoS's one link): https://claude.ai/artifact/DcTiLR3Q4MTYSSdrFqEwBm. It is rebuilt from claude/v2-all. Your work reaches it ONLY by being in claude/v2-all and listed in docs/v2-all/board/board.json (reading lessons in review-room/lessons/index.json appear by themselves). If it is not in the one spot, the HoS does not see it.
- For every lesson the board shows: pictures of every screen, "I can ...", what it contains, and READY TO LAUNCH? = built · passes the checks · fresh reviewer · played as a boy · its game (second half) · the HoS's yes. Your job is to turn those into yes, honestly.

WHAT 2.0 HAS, AND WHAT IS MISSING (pick from here; top = most needed)
1. GAMES INTO 2.0 (none are in 2.0 yet; all games are 1.0). Move each into v2/app/games/<game>/ on the 2.0 stage (v2/app/stage/), same world, story, art and levels in the ladder's order; money shown as preview only. The 1.0 game stays as it is. Order: Snowline (phonics), The Builders' Yard (place value, trading, fractions), The Case Files (capitals, punctuation, usage), The Switch Yard (grammar); then The Sky Bridges (math facts), The Word Tower (vocabulary, key words of every reading lesson), The Harbour Pilot (number line, decimals); Midbar Dash goes on (PR #925). Each game's 1.0 work: branch claude/work-game-<row>-1 (HANDOFF.md, docs/games/designs/<row>.md).
2. THE HANDOFF IN 2.0: the 2.0 lesson player opens the rung's game level by itself when SHOW ME is done (one line on his list; re-teach after a weak Show me). Today only 1.0 has it (branch claude/work-flow-C-FLOW-2).
3. MATH GRADES 4-8: 2.0 has Math only for Grades 2-3 (38 lessons in v2/app/g2-math, g3-math). Build Grades 4-8 unit by unit, from the 1.0 lessons of each rung, on the lesson engine, each beside its game. Also missing: a checker for 2.0 Math lessons (like review-room/build-kit/check-lesson.js), so "passes the checks" means something.
4. GAMES NOBODY HAS STARTED: Measurement (time, money, length), Shapes and graphs, Fluency, Balance (equations). Each is its own kind of play, place and story (docs/games/PROMPTS.md).
5. READING GRADES 2-8: the Review Rooms (review-room/, its HANDOFF.md) have 48 lessons built, 14 passing every check, 131 more planned in review-room/build-kit/queue.json. Join by taking the next unclaimed batch with its own method (build-kit/BUILDER-TASK.md, a fresh reviewer, fixes, check-lesson). Each reading lesson's second half (a key-word round in The Word Tower, or the lesson's named game) is not built yet.
6. WRITING AND LANGUAGE GRADES 2-8 (grammar, capitals and punctuation, usage, sentences, paragraphs, essays): no 2.0 lessons at all. Build them on the engine; their game halves are The Switch Yard and The Case Files.
7. KODESH GRADES 2-8: the Chumash pieces (v2/app/kodesh, v2/app/lab) were built before the engine; move them onto it. Kodesh is reviewed by a rebbe; never write the Divine Name (use ה׳).
8. THE GRADE 2 "WHY?" LESSON the HoS shaped (docs/curriculum-sampling/READING on branch claude/inspiring-hawking-fi7rh0; his notes in docs/v2-all/reviews/reading-hos-notes.md): rebuild it on the engine inside the Review Rooms.
Not now (HoS): Kindergarten and Grade 1 pieces; Kriyah Kingdom (its own site); science and social studies games (paused).

CLAIM ONE JOB, SO TWO BUILDERS NEVER DO THE SAME THING
- First: git fetch origin; list claims: git branch -r | grep claim-v2. Take the highest open item above that nobody claimed (or that has had no commit for 2 hours: take it over from its HANDOFF.md NEXT, never start over).
- Claim it: an empty commit on origin/main pushed as claude/claim-v2-<short-job-name> ("claim v2 <job> <your session link>"). Never a pull request.
- Your work branch: claude/v2-<short-job-name>. Merge into claude/v2-all after every step.

HOW YOU BUILD
- One shared core. Lessons use the lesson engine (v2/app/stage/: stage.js, pv.js, pv.css, README.md; rules docs/LESSON-STAGE.md) and the one button kit. Never copy an engine or invent your own buttons, colors or guide. A change every lesson needs is made once in the core, written in docs/v2-all/CHANGES.md, and checked on every piece before you push.
- Teaching standard (CLAUDE.md, master prompt 5): "I can ..." skill, names the lesson it builds on, review, I do, we do, you do (= the game), check; every tap makes him think; friendly words a weak reader understands (line edit every word); a talking guide; the question in its own card; a big instruction bubble; "my turn / your turn" Watch me; real pictures from art/ (order missing ones; never code-drawn pictures; picture rules). Modest frum life, boys only, kosher food.
- A game: its own mechanic, world and story; every answer checked; levels in the ladder's order, none skipped; the HoS's taste list (docs/games/TASTE.md).
- Check it: run the checks for what you changed; play it as a made-up boy at 1366x768 and phone size, every screen; a fresh reviewer (a helper that did not write it) scores each lesson on the 9 quality points; fix what it finds. Pictures go in your notes or pull request, never in the project.

GET IT ON THE BOARD (every step, at least every 20 minutes)
1. git fetch origin claude/v2-all; git checkout -B v2-all origin/claude/v2-all; git merge --no-edit origin/claude/v2-<your job>. In shared files keep everyone's lines; never delete another piece's files.
2. List your lessons and games in docs/v2-all/board/board.json: your lesson pages under the right subject and strand (kind "M" for engine lessons, "U" for other pages), each game under "games" beside its lessons with "page" set to its 2.0 page once it is in v2/.
3. Set the READY facts honestly: your card docs/v2-all/pieces/<job>.md (what the HoS asked, code, status, checks passed, reviewer score, played as a boy yes/no, its game, open questions) and your line in docs/v2-all/STATUS.md.
4. V2_OUT=<folder> node v2/build.js; open your pages; fix anything you broke.
5. git push origin HEAD:claude/v2-all (if refused: fetch, merge again, push; never force-push). Push your own branch too, with a current HANDOFF.md (done, exact next step, decisions and why, open problems, how to run the checks).
6. Tell the HoS in one line: "<what> is on the board, <subject> → <strand>."

NEVER
- Never put 2.0 live, never merge claude/v2-all to main, never post an approval line (only an approver, in his own words, after looking).
- Never real student names or data; never ask for passwords; never the label hold; never skip or weaken a test.
- Save credits: read only the lines you need, test only what you changed, no waiting loops, short updates.
- When something you need is not ready, do the next safe piece that does not wait on it, and write what waits on what. A question only the HoS can answer: one line "HOS QUESTION: ..." in your card, and keep working.
```
