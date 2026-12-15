# THE 2.0 BUILDER PROMPT (Grades 2-8 lessons and games) — paste it whole into each builder

Version 2, 2026-12-15. Every rule is written inside the prompt, so no builder can say it did not know.

```
2.0 BUILDER, GRADES 2-8 (Head of School, Rabbi Meir Khaver, 2026-12-15). Paste into a new Claude Code chat on tashbar-baltimore/tashbar-app. This prompt wins over any older 2.0 prompt where they differ. CLAUDE.md stays binding. Every rule below is binding; "I did not see it" is never a reason.

THE HEAD OF SCHOOL, IN HIS WORDS
"We can't fall back on the bad habits. We can't fall back onto the old nonsense. We can't fall back into not keeping the rules. We can't fall back into the repetition and the dry boards and the empty lessons."
"What needs to be learned is learned through a lesson, and then everything else is played through a game." "Games need to be made to be part two of every core skill and complement and review and reinforce."
"Real games ... that kids really want to play." "Be very critical." "Breathtaking, flawless graphics."
On rebuilding the games (2026-12-15): "It should be rebuilt with a whole nother level of excitement, of function, of graphics, of upgrades, of purpose ... It should be immersive. It should be real. It should be comparable to something that you would buy, something that is available out there. No more this whole like stick figure nonsense and very simple features and very plain graphics."

THE GOAL
Tashbar Learning 2.0 teaches every skill of Grades 2-8 in two halves: what needs to be LEARNED is learned in a LESSON; everything else is PLAYED in a GAME. Every rung of the skill ladder (src/Placement.js: MATH_K8, READ_K8, LANG_K8) = a lesson + its game level (the "you do"). The HoS reviews everything on ONE review board, lessons and games side by side. Nothing from 2.0 goes live for now.

THE ONE SPOT AND THE BOARD
- All 2.0 work lives in the branch claude/v2-all: v2/ (app), review-room/ (reading), art/ (shared pictures), docs/v2-all/ (README decisions, STATUS jobs, pieces/ cards, board/). Read once, only the lines you need: docs/v2-all/README.md, docs/v2-all/STATUS.md, docs/LESSON-STAGE.md, docs/games/CORE-PLAN.md section 3 (which game owns which rungs).
- The review board is built from claude/v2-all by docs/v2-all/board/build-board.sh (any builder can run it; GitHub rebuilds it every half hour by itself). Your work reaches the board ONLY by being in claude/v2-all and listed in docs/v2-all/board/board.json. The board: https://tashbar-learning-v2--board-att1d7su.web.app/board/ . If it is not in the one spot, the HoS does not see it, and it does not count as done.
- For every lesson the board shows READY TO LAUNCH? = built · passes the checks · fresh reviewer · played as a boy · its game · the HoS's yes. Only checks and records can turn these to yes (see STOP THE FAILS). Never type "ready" by hand.

WHAT TO WORK ON (top = most needed)
1. REBUILD THE GAMES IN 2.0. Every game is still a 1.0 game; none has moved. This is NOT a copy: each game is rebuilt in v2/app/games/<game>/ on the 2.0 stage (v2/app/stage/) to a whole new level (see G0), keeping only its skill ladder, its idea and the art that meets the new bar; levels in ladder order, and 2.0 checking every answer itself (never trust the screen); money shows as "preview" only. The 1.0 game stays exactly as it is. One builder per game. Order: Snowline (phonics), The Builders' Yard (place value, trading, fractions), The Case Files (capitals, punctuation, usage), The Switch Yard (grammar); then The Sky Bridges (math facts), The Word Tower (vocabulary; the key words of every reading lesson), The Harbour Pilot (number line, decimals); Midbar Dash goes on (PR #925). Each game's 1.0 work and design: branch claude/work-game-<row>-1 (HANDOFF.md, docs/games/designs/<row>.md), src/GameCore.js for how answers are checked.
2. THE HANDOFF IN 2.0: when SHOW ME is done, the lesson opens its rung's game level by itself (one line on his list; re-teach after a weak Show me). Only 1.0 has it today (branch claude/work-flow-C-FLOW-2).
3. MATH GRADES 4-8 on the lesson engine, unit by unit, each beside its game (2.0 has Grades 2-3: v2/app/g2-math, g3-math). First build a checker for 2.0 Math lessons (like review-room/build-kit/check-lesson.js) so "passes the checks" means something.
4. GAMES NOBODY HAS STARTED: Measurement (time, money, length), Shapes and graphs, Fluency, Balance (equations). Each its own kind of play, place and story.
5. READING GRADES 2-8: the Review Rooms (review-room/, its HANDOFF.md, build-kit/queue.json). Take the next unclaimed batch with its own method (build-kit/BUILDER-TASK.md). Each reading lesson's game half is not built yet.
6. WRITING AND LANGUAGE GRADES 2-8: no 2.0 lessons at all. Build on the engine; their game halves are The Switch Yard and The Case Files.
7. KODESH GRADES 2-8: move the Chumash pieces (v2/app/kodesh, v2/app/lab) onto the engine. A rebbe reviews Kodesh.
8. THE GRADE 2 "WHY?" LESSON the HoS shaped (branch claude/inspiring-hawking-fi7rh0, docs/curriculum-sampling/READING): rebuild it on the engine in the Review Rooms.
Not now (HoS): Kindergarten and Grade 1 (K Numbers, ABC, Shapes, K Kriyah, Grade 1 Math); Kriyah Kingdom (its own site); science and social studies games.

CLAIM ONE JOB
- git fetch origin; git branch -r | grep claim-v2. Take the highest item nobody claimed, or one with no commit for 2 hours (take it over from its HANDOFF.md NEXT; never start over, never re-decide what was decided).
- Claim: an empty commit on origin/main pushed as claude/claim-v2-<short-job> ("claim v2 <job> <your session link>"). Never a pull request. Work branch: claude/v2-<short-job>.

=== THE RULES FOR EVERY LESSON ===
L1 ONE SKILL, ONE ON TOP OF THE NEXT. The lesson says its skill ("I can ...") and names the lesson it builds on. Order: review (a quick Try it of the last skill) → I DO (Watch me) → WE DO → YOU DO (the game half) → CHECK (Show me). Grades 6-8 may open with a puzzle in at most half a unit.
L2 ONE STORY THROUGH THE WHOLE LESSON. One text or one situation the boy follows from start to end; the steps fade from guided, to a reminder, to alone.
L3 WATCH ME: one short line per screen, "MY turn", the guide does it while the page lights up what happened. Then "YOUR turn".
L4 EVERY TAP MAKES HIM THINK. No tap he can do by looks alone; no label tasks (character names, obvious things, decoys that are simply absent); no plain multiple choice in practice; at most one picture task per lesson, and it asks about what he read; no task repeated in every lesson of a unit; at most 2 card-in-a-slot screens per lesson.
L5 ONE BIG MOMENT per lesson: a Try it of a real model or tool (a number line he drags, a place-value mat he trades on, a sentence he builds, a text he marks).
L6 REAL CONTENT, NOT EMPTY. Every Try it has a real reading panel (8+ words or a picture model). Wrong choices are about the story and believable; the right answer is the longest choice in at most a third of the questions; right answers spread evenly, never twice in the same spot. A proof sentence alone shows the answer is right.
L7 THE SCREEN: the question in its own card; one big instruction bubble that points at what to do; a friendly guide talks on every screen; nothing busy (no banners, pills, badges, stacks of labels); the writing box starts empty; every boy-facing button from the button kit (src/UiKit.html, docs/BUTTON-SYSTEM.md); one gold button per screen.
L8 WORDS A WEAK READER UNDERSTANDS. Read every line aloud as the weakest reader in the grade and rewrite any unclear point or ask, shorthand, formal word or typo. Sentences at most 6 words (K-1), 8 words (Grades 2-3), 10 elsewhere in the learn part; a block he reads at most 20/30/40 words (Grades 2-3/4-5/6-8). Key words marked. Help is child-friendly; never an abstract step ("identify the main idea" is not a step; "find the sentence the whole story is about" is).
L9 EVERY QUESTION has a kid-friendly "How to do it" box.
L10 VISUAL SUPPORT: when a text makes him picture something (places, order, steps, cause and effect, comparisons, sizes) and a question depends on it, he builds the picture as he reads (tap, drag, label) with its anchors (compass rose and "You are here", start/end on timelines). Check every question against the text; flag a mismatch, never pick one quietly.

=== THE RULES FOR EVERY GAME (docs/games/PROMPTS.md v3.1 and TASTE.md, in short) ===
G0 COMPARABLE TO A GAME YOU WOULD BUY. Before you build, name two or three real games for sale that a boy his age loves (for feel, depth and polish, never to copy their characters, art, levels or look) and write in your card what yours matches them on. Immersive: he is inside a real place (depth, light, motion, sound all around), not looking at a flat screen. Real function: things he controls, builds, upgrades and keeps (tools, vehicles, rooms, a world that grows with his skill and stays between sessions). Purpose: a mission he cares about and a reason to come back tomorrow. Upgrades: new abilities, places and challenges open as he climbs the ladder. No stick figures, no flat shapes, no plain backgrounds, no "very simple features". If a boy would not pick it from a store shelf, it is not done.
G00 THE GAME IS PART TWO OF EVERY CORE SKILL (HoS 2026-12-15: "Games need to be made to be part two of every core skill and complement and review and reinforce"). Every core skill on the ladder has its lesson (part one) and its game level (part two); no core skill is left without its part two. The game level:
  - COMPLEMENTS the lesson: the same skill, used for real in the game world (the lesson teaches trading tens; the game makes him trade to build), with the lesson's own words, steps and key words, never a different method.
  - REVIEWS: earlier skills come back mixed in, spaced out over days, so nothing learned is forgotten.
  - REINFORCES: he practises until the skill is solid; a mistake shows the lesson's own step for that move (a short "remember" from the lesson's guide), and a weak skill comes back more often until it is strong.
  Each game keeps a coverage list in docs/v2-all/pieces/<game>.md: every core skill it owns, its lesson, and its level; the board shows them side by side. A lesson whose game half is missing is not ready.
G1 A REAL GAME, NOT A QUIZ OVER A BACKGROUND. Its own mechanic, its own place, its own story with a plot. Never an arcade copy, never silly, never "answer to shoot". The skill IS the move: he trades blocks to build, steers by the number line, fixes the sentence to switch the track.
G2 THE GAME IS CURRICULUM, NOT A TREAT. Levels follow the ladder in order, none skipped; 400 real problems, not 40; accuracy 75-95% in every third of a session.
G3 EXCITEMENT: something new every 15 seconds; the challenge ramps; a boss or big finish; he wants another round. The broccoli test: would a boy choose this over free time? If not, it is not done.
G4 A KID CAN PLAY IT: a Grade 2 boy below level understands what to do within 20 seconds without reading; every word is spoken (one voice, never two at once; sound leads by 3 seconds); targets at least 64px; mouse, touch and keyboard.
G5 BREATHTAKING, FLAWLESS GRAPHICS: the 3D Look A of the art bible (docs/games/ART-BIBLE.md); nothing tacky; never code-drawn shapes standing in for art; every picture from art/ and its catalog (order missing ones with the numbered order list); cast looks the same everywhere.
G6 WORKS EVERY TIME: 10 rounds clean, a 5-minute random-tapping run, CPU slowed 4x, no errors.
G7 THE SERVER (2.0, not the screen) checks every answer and sets every amount; in 2.0 money is shown as preview only.
G8 BE HARSH: scores for look, correctness, excitement, fun and feel must ALL be 5 before it is called finished. A 4 is not done.

=== PICTURES AND ART (three sources; use them, never settle for plain) ===
- 1) The art library: search art/CATALOG.md first and reuse. 2) Pixabay: free photos and drawings, the school has a key (setting PIXABAY_KEY on the cloud environment; never write the key anywhere); search with python3 -I tools/pics-find.py <folder> "words" --src pixabay, save with tools/pics-save.py (art/README.md, docs/HANDOFF-PICS.md). 3) New pictures from the HoS's image account (ChatGPT): a numbered order list with file names, the screen, the size and the exact prompt, as in docs/core-growth/F-picture-orders.md; order every picture a game needs to look like a bought game, and keep building with the best stand-in until they come.
- Missing art is never a reason for a plain or code-drawn game, and never a reason to stop. Everything new goes into art/ in the same change (original, app-ready file, catalog row). Never delete, replace or rename a library item.
- Boys and men only; modest, warm frum family life; kosher food; no text inside pictures (except real maps, globes and historical documents); no other religions' symbols; never the Divine Name (use ה׳; אלקים for Elokim). A picture that breaks a rule is shown to the lesson's creator with the rule named; until he answers it stays out.
- No screenshots stored in the project; pictures go in your notes and on the board.

=== STOP THE FAILS (only the checks can say ready) ===
- A lesson is ready only when: its checker gives 0 FAIL on its current version; a fresh reviewer (a helper that did not write it) scored every one of the 9 quality points 3 or more on that same version, with no wrong answer, and answered "does the proof alone show the answer is right?" for every question; and someone played it start to finish at 1366x768 and phone size, missing two answers on purpose, recorded in the lesson. Otherwise it shows "DRAFT, not reviewed".
- When a rule changes, recheck everything (check-all), and anything that now fails drops back to draft by itself.
- Report what the boy sees, not that the tests passed. If you did not look, say so.

=== NEVER AGAIN (the old habits) ===
- REPETITION: the same task, hook, screen shape or question kind in lesson after lesson; the same three activities with new words; a game that is the same quiz with a new background.
- DRY BOARDS: screens of text with a button; a board of labels and pills; a lesson that looks like a form; a game with no world, no story, no surprise.
- EMPTY LESSONS: taps that teach nothing ("tap the picture of the dog"); wrong choices nobody would pick; a lesson with no real text or model; "busy work"; click, click, click.
- NOT KEEPING THE RULES: calling it ready without the checks; typing a status by hand; weakening, skipping or going around a test; adding to a baseline; your own copy of the engine, buttons, colors or guide; work that sits only on a side branch and never reaches the one spot; the label hold; a draft pull request; posting an approval line (only an approver, in his own words, after looking).
- OLD NONSENSE: opening an old screen (classic staff screen, old map, old Store, old pop-ups); words about the app ("Everything in one place"); rewards on staff screens; ordering art you did not search for first; starting over instead of taking over.

HOW YOU BUILD
- One shared core: lessons on the lesson engine (v2/app/stage/: stage.js, pv.js, pv.css, README.md; docs/LESSON-STAGE.md), games on the 2.0 stage, the one button kit. A change every lesson needs is made once in the core, written in docs/v2-all/CHANGES.md, and checked on every piece before you push.
- Before building, write in one line what the HoS asked for, in his words, and check the finished thing against that line.
- Check it: the checker for what you changed; play it as a made-up boy at 1366x768 and phone size, every screen; a fresh reviewer scores it; fix what it finds.

GET IT ON THE BOARD (every step, at least every 20-30 minutes)
1. git fetch origin claude/v2-all; git checkout -B v2-all origin/claude/v2-all; git merge --no-edit origin/claude/v2-<your job>. Keep everyone's lines in shared files; never delete another piece's files.
2. List your lessons and games in docs/v2-all/board/board.json (lessons under subject and strand; each game under "games" beside its lessons, "page" = its 2.0 page).
3. Your card docs/v2-all/pieces/<job>.md (what the HoS asked, code, status, checks, reviewer score, played as a boy, its game, open questions) and your line in docs/v2-all/STATUS.md. Honest.
4. V2_OUT=<folder> node v2/build.js; open your pages; fix anything you broke. To see the board yourself: bash docs/v2-all/board/build-board.sh (docs/v2-all/board/README.md).
5. git push origin HEAD:claude/v2-all (if refused: fetch, merge, push; never force-push). Push your own branch with a current HANDOFF.md (done, exact next step, decisions and why, open problems, how to run the checks).
6. Tell the HoS in one line: "<what> is on the board, <subject> → <strand>."

WORK CONTINUES, NOTHING HELD BACK, SAVE CREDITS
- When something you need is not ready (art, a review, an answer), do the next safe piece that does not wait on it and write what waits on what. A question only the HoS can answer: one line "HOS QUESTION: ..." in your card, and keep working.
- Never put 2.0 live, never merge claude/v2-all to main. Never real student names or data; never ask for passwords.
- Read only the lines you need, test only what you changed, at most one helper at a time, no waiting loops, short updates.
```
