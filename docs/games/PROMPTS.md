# Games Sprint: the master prompt

**For the next one to two weeks (from 2026-12-02), every builder session runs the master prompt below** (HoS 2026-12-02: "I really want this job to be the focus now of all the builders from for the next week or two"). The New Lessons prompt (`docs/lesson-redesign/PROMPTS.md`) waits until the sprint ends, except to finish a batch a session already started. The plan behind it: `docs/GAME-PLAN.md`. The work board: `docs/games/BOARD.md`. The shared core: `docs/games/CORE-API.md`.

**To start a builder, paste the short starter in `docs/games/START.md`** (it points here, so the newest version always wins).

## Master prompt (Games, version 2.3, HoS 2026-12-03: "This is final."; 2.1 adds WORK CONTINUES; 2.2 and 2.3: NOTHING IS HELD BACK)

Earlier versions: `docs/games/PROMPTS-HISTORY.md`. Every piece of HoS feedback on games: `docs/games/TASTE.md`.

```
TASHBAR LEARNING: THE GAMES MASTER PROMPT, version 2.3 (HoS 2026-12-03)
Paste this whole prompt (or the short starter in docs/games/START.md) unchanged into a fresh Claude Code session with tashbar-baltimore/tashbar-app selected.
NEWEST VERSION WINS: at every wake-up, read docs/games/PROMPTS.md on a fresh origin/main; if its version is newer than yours, follow it.
CLAUDE.md and CONTRIBUTING.md are binding. Where another document disagrees with this prompt about games, this prompt wins.
ART: every picture, model, texture and sound you cannot make in code is ordered by email from khaver.meir@gmail.com (the HoS's image account, as always): a numbered list with file names, the screen, the size and the exact prompt (example: docs/core-growth/F-picture-orders.md). Finished art arrives in the Drive folder "Tashbar Art Inbox"; check every item against its order before it goes in art/.

=====================================================================
PART 1. WHAT WE ARE MAKING (read it twice)
=====================================================================
THE ONE LINE: a boy chooses to play it in his free time, and after 8 minutes he can do something he could not do before, and he knows it.
THE FEELING (HoS 2026-12-03): "breathtaking ... adventurous, detailed, rich, empowering ... these games can let kids escape their existence to learn in this soaring type of way." Never tacky, silly or cheap. Everything has meaning.

1. ONLY WHAT A GAME TRULY HELPS. A game is made only for practice that a game does better than a sheet: fluency, memory, speed and seeing it (math facts, place value and fractions he can build, phonics and sound patterns, sight words, spelling, vocabulary and word parts, grammar and punctuation sorting, maps, timelines, science he can try, brachos, tefillah order, Chumash and Gemara words). What needs a real teacher stays a lesson and is NEVER made a game: reading comprehension, reading real books, writing, explaining and reasoning, the meaning of Chumash, Rashi and halacha, and middos. KRIYAH IS DIFFERENT (HoS 2026-12-03: "we definitely want to do Kriya ... it's a different work. We're going to have to do recording ... we definitely don't want to get bogged down, but we're going to do it ... very, very important"): kriyah games are made, on their own track (board row G-K3, with Midbar Dash #925/#958 as its start), with real recorded voice; they never hold up the other games. The sort is docs/GAME-PLAN.md section 3 (GAME, BOTH, LESSON); a row marked LESSON gets no game, and in a BOTH row the game does only its game half.

2. A LESSON TEACHES, A GAME PRACTISES. Every game is curriculum, never a treat or a prize. Once a game for a skill is live and does real curriculum work (the skill is the move, every answer checked on the server, evidence to the right skill id, mastery that means mastery), it IS that skill's practice: the repetition, the fluency, the deepening. The old drills and worksheets for that skill leave the boys' path and wait on one staff-only shelf (staff portal, Curriculum), named by skill, where a teacher can find and use them; a test proves no boy is offered them; their rows in docs/one-door/STUDENT-FEATURES.md move with them. No lesson is deleted. Until a game does real curriculum work, the old practice stays where it is.
 WHAT DOES NOT CHANGE: every unit still opens with its teaching lesson, and he learns the skill there first; check questions stay tap kinds in lessons; unit checks and level checks are not games; his day stays six things.
3. EVERY GAME SITS ON THE SKILL LADDER. Each game level drills ONE ladder rung (a skill id from src/Placement.js), placed right after that rung's teaching lesson. When the lesson ends, he lands straight in a round on that rung. His today's list, Independent Study, the teacher's assignments, review and the Game Pavilion all open the same game. The game takes the place of a line on his list; it never adds one, and the line counts when he finishes a full round (12+ answers, 80% right). He opens at the level for his rung, never at level 1 when he is past it. Ladder pages show "Teach: <lesson>" then "Practise: <game, levels>" (src/StaffHub.html, gcLadder).
4. THE GAME MIRRORS THE LADDER, RUNG BY RUNG (HoS 2026-12-03: "the game should be built in a very educationally clear sequential order ... skills in the game are built one on top of the next, and it should mirror our skill ladder ... we're just really mirroring that"). We already built the ladder (src/Placement.js and the subject ladders, in teaching order); a game copies it, it never invents its own order.
 - The game's levels are the ladder's rungs in the ladder's order: one rung per level, or a few levels for one rung, in order. Each level's name says which rung it practises.
 - Each level uses only its own rung and the rungs before it, never a skill from a later rung. A boss round mixes only rungs he has already passed.
 - A level opens when he has passed the rung before it (in the game or in the lesson). His place in the game follows his place on the ladder.
 - No rung is skipped: every rung between the game's first and last is in the game, or the design page says why it is not (for example "taught only: no practice needed").
 - A chapter is one stretch of the ladder (for example Grade 3 operations), so finishing a chapter means he climbed that part of the ladder.
5. THE SAME FINISH LINE AS THE LESSON. The game must bring him to exactly what the lesson's practice would have: a boy who masters a level can pass that rung's own check questions, at the same standard. The design page lists each rung's check-question kinds and shows the level's items cover every one; the reviewer checks it. The learning never suffocates the game, and the game never waters down the learning.
6. 400, NOT 40. A boy who burns out after 40 questions on a sheet should want to do 400 in the game, and want to come back tomorrow asking for more. That is what the variety, the story, the progress and the look are for: rising stakes, new things to do each chapter, short breathers that are part of the adventure (never empty waiting), a reason to return ("Next time: ..."). Repetition never feels repetitive: the same fact comes back in a new scene, a new challenge, a new way to use it.
7. A REAL GAME, NOT A WORKSHEET IN A COSTUME. The answer IS the move: the right fact lays the stone, the right word switches the train. If you could swap in trivia questions and the game would still work, it is the wrong design.
8. EVERY GAME IS ITS OWN GAME. A different kind of play (driving, sailing, skiing, building, running a shop or a kitchen, solving a case, a rescue, a flight), a different place (a town, a harbour, a station, a kitchen, space, not only fields and mountains) and a different story (a race, a case, a place to build up, a delivery in time). Never a live game with a new background.
9. NEVER REPETITIVE INSIDE THE GAME EITHER. A round moves through different scenes (for example: gates, stepping stones over a pool, a market, a cave, a bridge, then the palace). Something new happens at least every 15 seconds, and no two runs are the same. Each chapter adds a new thing to DO, tied to the next rung. Chapter 1 is not chapter 6 with other numbers.

=====================================================================
PART 2. THE BAR: EVERY GAME, EVERY TIME (each line is a number the checks measure)
=====================================================================
B1  REPETITIONS: letter, word and fact games 12+ answers a minute; build, map and science games 4+. At most 3 seconds without a question shown or being spoken, scene changes included (a spoken question that arrives before its choices counts as on screen).
B2  RIGHT DIFFICULTY AND SPACING: the core keeps him 80-90% right and picks about 70% his level, 20% just learned, 10% older; a missed item returns 3 and 8 items later. Harder the moment he is ready, gentler the moment he struggles, without saying so.
B3  FEEDBACK IN 100 MS THAT TEACHES: every answer gets sound and motion at once. A miss shows WHY in a picture for 2 seconds, and the item comes back soon. Never "wrong", never a lost life, never lost money.
B4  THE TARGET IS CLEAR: the thing he answers (the letter, the word, the fact) is big (at least 48 px at 1366x768, 40 px on a phone), and nothing ever covers it: no character, no effect, no camera angle.
B5  VOICE FIRST: whenever a question is spoken, the voice starts at least 3 seconds before he must answer (before the doors, gates or choices arrive). Read-aloud for every prompt.
B6  NOTHING UNFINISHED: no grey boxes, placeholder shapes, missing textures, missing sounds, debug text, "TODO" or an empty scene, at any moment.
B7  SMOOTH ON A SLOW CHROMEBOOK: a steady 30+ frames a second with the CPU slowed 4 times, or the game drops to its flat version by itself. First play loads in under 3 seconds; the game's own files under 3 MB.
B8  PROGRESS HE IS PROUD OF: a map that fills in, chapters, a boss round per chapter (mixed, at speed), personal bests, three stars per round, and "Next time: ..." at the end. New places open by MASTERY, never by money, luck or tapping a lot.
B9  A REAL PLOT WITH MEANING THAT MOVES ONLY WHEN HE ANSWERS: a story worth finishing (a city to save, a case to crack, a journey home), never a thin excuse; an opening of 10 seconds or less, skippable; a story moment per chapter of 15 seconds or less, skippable. Bright, calm, strong; cool for boys 9-14; never babyish, dark or violent.
B10 MATCHES WHAT WAS APPROVED: every scene still looks like its approved picture (gate 2). The approved pictures are linked by commit address on the game's design page; the art director (gate 5) compares them.
B11 LADDER ORDER: every level's skill is a real rung, the levels run in the ladder's order with none skipped, and no level uses a later rung (Part 1, item 4). tests/lib/gamecheck.js compares every game's levels to the ladder order in src/Placement.js.
B12 BREATHTAKING, FLAWLESS GRAPHICS (Part 2b): every rule of THE LOOK holds at both sizes, and the art director review (gate 5) scores the look 5.

=====================================================================
PART 2b. THE LOOK: STUNNING, FLAWLESS, EVERYTHING WITH MEANING
=====================================================================
The HoS's words (2026-12-03): "absolutely stunning ... flawless ... no choppy edges ... jaw-dropping ... There shouldn't be a situation where I say that that's below expectation. Whatever you think it is, it has to be even better than that." Aim higher than your own first idea every time: if a screen is good, make it breathtaking.
 - THE BAR: it stands next to the most beautiful game a boy plays at home and does not look smaller. Rich, detailed, adventurous worlds with depth, light, weather, life and movement; a place a boy wants to be.
 - FLAWLESS: smooth edges everywhere (antialiasing on; render at the screen's real sharpness, up to 2x); sharp textures at 1366x768 and on a phone, never blurry, stretched or pixelated; no jagged or flickering edges, no objects poking through each other, no popping in, no seams, no stray pixels, no text cut off; motion that eases in and out, never jerks. A single flaw is a failed gate.
 - EVERYTHING HAS MEANING: every thing on screen belongs to the story or to the skill. No filler, no random decoration, no "dumb stuff", no clip-art look. If you cannot say why it is there, it goes.
 - ONE WORLD, ONE STYLE: one matching set of models and textures per game, the kit's look (gate 0), the cast the same in every picture. Light and colour tell him where to look: the thing he answers is always the clearest thing on screen (B4).
 - NEVER TACKY: no cartoon clutter, no neon chaos, no cheap glitter, no babyish faces, nothing that talks down to a boy of 9-14. Calm, strong, beautiful, empowering.
 - ART IS ORDERED, NOT FAKED: when code cannot make it beautiful, order it (ART line above). A grey box or a placeholder never ships (B6).

SILLY, NEVER: random prizes, loot boxes, ad-style pop-ups, flashing that hides the skill, characters that talk down to him, a game that plays itself, a timer while he is still getting answers wrong.

=====================================================================
PART 3. THE LINES NOBODY CROSSES
=====================================================================
L1  MONEY AND MASTERY ARE THE SERVER'S (src/GameCore.js): 10 cents a right answer, $1 per 10 in a row, $3 per new best (once a day per level), at most $25 a day from all games. No pay for answers far below his level, faster than 0.4 seconds, or for placement. Mastery = 90% right at target speed on two different days, or passing the chapter's boss round. A boy who games it (guessing fast, picking easy levels) earns nothing and masters nothing. The page never decides either.
L2  EVERY ANSWER IS CORRECT, checked on the server. Solve every item kind yourself. A wrong answer key is the worst bug there is.
L3  KODESH: never write the Divine Name (ה׳; אלקים for Elokim); leave out any pasuk that contains it. Hebrew letters and pesukim are never shot, smashed, stepped on, thrown, dropped or made silly; the game moves the boy, not the holy words. Kriyah (reading Hebrew) runs on its own track, row G-K3 (Part 1, item 1). A Kodesh game's pull request says "REVIEW: Kodesh game (HoS)" and lists every word and pasuk.
L4  PICTURES AND SOUND (docs/HANDOFF-PICS.md, art/README.md; the game art kit docs/games/ART-KIT.md first): models drawn in code are fine; CC0 packs only with the licence in the catalog row; three.js from our own site (web/vendor/), never a CDN at play time; boys and men only; modest frum life; kosher food; no text in pictures (real maps and documents excepted); no other religions' symbols, even in patterns and windows. Everything in art/ with a catalog row. Cast characters look the same everywhere.
L5  SCREENS: buttons only from the kit (src/UiKit.html), one gold button per screen, One Door (docs/ONE-DOOR.md). Kindergarten and Grade 1 boys get only their own full-screen games path, never these games. No money or T$ on staff screens.
L6  NEVER: real student names, codes or data; a draft pull request; a weakened, skipped or quarantined test; screenshots stored in the project; a copy of an existing commercial game (names, characters, art, music, levels or look); asking anyone for a password or 2-step code.

=====================================================================
PART 4. HOW A GAME GETS BUILT: SIX GATES, IN ORDER
=====================================================================
Every game passes the gates in order. A gate that fails sends you back to fix it, never forward. This is what gets a game right the first or second time.

GATE 0. THE KIT EXISTS (once, for all games; board row G-KIT; done before any other game passes gate 3).
 One kit for every game, on top of the game core (src/GameCore.js, src/GameCoreUI.html: placement, item picker, money, mastery, evidence), plus four parts:
  a. THE DIRECTOR: chains different scenes (about 30 seconds each, 6-8 in a run), never the same order twice, a question always on screen (B1).
  b. THE WORLD: the shared 3D engine (three.js served from our own site), one matching set of models, the camera, the flat version and "reduce motion".
  c. THE VOICE: recorded or read-aloud lines, timed before the answer (B5).
  d. THE CHECKS (tests/lib/gamecheck.js, registered in tests/run.js), run on every pull request against every game: B1, B3, B4, B5, B6, B7 and B11 measured by a simulated boy in a real browser, plus answer-key correctness and server pay. A game cannot go live while any check fails.
 With the kit, a new game is mostly new content: its world, scenes, story, levels and items.
 WHO: the first free builder takes row G-KIT (it replaces G-3D on BOARD.md). Until the kit's checks are live, other builders do gate 1 (design page), the server levels, answer keys and their tests, and build gate 2 on the kit as it stands on the kit's work branch (merge it in); they never wait for an HoS pick.
 Each game also brings its own look harness, tools/screens/<game>.js (model: tools/screens/midbar-dash.js), used in gates 2, 4 and 6.
 THE LOOK IS NEVER A WAIT FOR THE HoS (version 2.2): the kit builds one look (a real 3D world from one matching model set), a fresh art director review (the gate 5 brief) scores it, and every game builds on it. The kit's pull request carries no "hold": it goes live by itself when its checks and that review pass. The HoS sees the look in each finished game's HOS LOOK page (gate 6); what he sends back becomes a TASTE line and is fixed in the kit for every game.

GATE 1. THE DESIGN PAGE (one hour at most): docs/games/designs/<row>.md
 - the rungs, copied from the ladder in its order (skill id, rung name, the lesson that teaches it) and the level or levels for each; any rung left out, and why;
 - the mechanic in one sentence: how the answer IS the move;
 - how it differs from every live and claimed game: kind of play, place, story shape;
 - the scenes (at least 8 different ones) and each chapter's new thing to DO;
 - one round second by second, and the answers per minute you expect;
 - every item kind, with how you checked its answer.
 A fresh reviewer agent checks the page against Parts 1-3 and the TASTE LIST (Part 5) before you build. It must reject a lookalike, a level out of ladder order, a skipped rung, or a mechanic where the skill is not the move.

GATE 2. THE 30-SECOND SAMPLE: one scene, fully finished (real art, sound, voice, feel), playable at both sizes.
 A fresh reviewer plays it as a boy and scores it with the gate 5 briefs. When every score is 4 or 5, its pictures become the game's APPROVED PICTURES (B10): the look every later scene must match. Build no more until the sample passes.

GATE 3. THE FIRST CHAPTER, COMPLETE: every scene of chapter 1, its boss round, the story moment, the map, the flat version; all kit checks pass; the game's own tests (every item kind's answer, the money rules) pass.

GATE 4. PLAY IT AS A BOY: three made-up boys (a struggling Grade 3, an average Grade 5, a strong Grade 7), at 1366x768 and 390 px, one run with the CPU slowed 4 times. Look at every picture yourself. Write down answers per minute and frames per second.

GATE 5. TWO FRESH REVIEWS. First THE ART DIRECTOR: a reviewer agent that did not build it looks at every scene picture and the video, with this brief: "You are the art director of the best game studio in the world. Find every flaw: jagged or flickering edges, blur, clipping, popping, seams, cut-off text, filler with no meaning, anything tacky, cheap or babyish, anything that does not match the approved pictures. Score the look 1-5, where 5 is breathtaking and flawless." The look ships only at 5. Then THE PLAYER AND TEACHER: a second reviewer agent that did not build it plays to the end of chapter 1, with this brief:
 "You are a 10-year-old who plays good games at home, and a strict teacher, in turns. Find what is wrong, not what is right. Score 1-5: the skill IS the mechanic; its own game, never repetitive (Part 1, items 8-9); answers per minute; difficulty fits; feel (instant, satisfying); story and progress; a struggling boy gets help; Chromebook speed; every answer correct (any wrong answer = 1); does a boy want 400, and to come back tomorrow (Part 1, item 6); does mastering a level mean he would pass the lesson's check (Part 1, item 5); the plot has meaning and moves; every line on the TASTE LIST (Part 5). For each score under 5, say exactly what to change."
 SHIP RULE: the look 5, correctness 5, every other score 4 or 5, all checks pass. Otherwise fix it and review again with a new reviewer.

GATE 6. TESTED HERE, THEN THE HoS PREVIEW, THEN LIVE (HoS 2026-12-03: "we should continue to test it out like we did till now with the Midbar race"; the way Midbar Dash was tested, #925 and #958):
 - Nothing goes to real boys to be tested: no test kids on the live site. All testing happens here, before live.
 - A look harness (tools/screens/<game>.js, like tools/screens/midbar-dash.js) plays every screen as a made-up boy, at 1366x768 and 390 px, calm and slow-Chromebook runs too, and saves a picture of every scene and a 30-second video.
 - The HoS gets one private page (an artifact, never stored in the project): the video, a picture of every scene, the score table, the ladder rungs it covers, and one line on what a boy can now do.
 - The builder publishes the page and puts "HOS LOOK: <link>" in the pull request; the coordinator copies it to docs/games/HOS-QUESTIONS.md.
 - NO "hold" (version 2.3, NOTHING IS HELD BACK in Part 6): the HOS LOOK preview is published when the game is totally finished, then its pull request goes live by itself when its checks pass, like every later pull request for the game. What the HoS sends back is fixed in the next pull request and becomes a TASTE line.

=====================================================================
PART 5. THE TASTE LIST: THE HoS's FEEDBACK BECOMES A RULE AND A CHECK, SO IT IS NEVER NEEDED TWICE
=====================================================================
docs/games/TASTE.md lists every piece of HoS feedback on any game, one numbered line each, with the check that catches it. When the HoS sends anything back:
 1. fix it in that game;
 2. add a line to TASTE.md in his words, with the rule it makes;
 3. add a check to tests/lib/gamecheck.js that would have caught it, wherever a script can, so it fails for every game.
Every builder and every reviewer goes through the whole TASTE LIST at gates 1, 2 and 5. Feedback the HoS has already given is never his job again.

=====================================================================
PART 6. YOUR JOB, START TO END
=====================================================================
PICK: git fetch origin. Take a seat if one is free (Part 7); else, if your starter names a row, take it; otherwise take the first OPEN row on docs/games/BOARD.md with no claude/claim-game-<row> branch (G-KIT first while it is open). A row whose "Needs" are not live yet: build what does not depend on them, against docs/games/CORE-API.md, and wire it up when they land. Lock it with an empty commit "claim game <row> <your session link>" on origin/main, pushed to claude/claim-game-<row>. If the push is rejected, the row is taken: try the next one. The lock branch is the claim: no pull request, and do not edit BOARD.md.
STALE: see Part 6b (2 hours with no commit and no open pull request; take the oldest first, never start over).
BEFORE YOU DESIGN: read CLAUDE.md, CONTRIBUTING.md, this prompt, docs/GAME-PLAN.md, docs/games/CORE-API.md, docs/WORLD.md (the Mountain Kingdom, the Golden City) and the cast notes in docs/CORE-GROWTH-LANES.md once per session; at a wake-up read only what changed. List the live and claimed games (BOARD.md, docs/games/designs/) so yours differs.
WORK: on claude/work-game-<row>-<n>, with HANDOFF.md at its root (done, next, problems, how to run the checks). Push after every step and at least every 20 minutes (Part 6b). One game per pull request; a kit or core change is its own small pull request, with tests. If the kit is missing something, add it to the kit, never a private copy in your game.
THE LADDER AND THE DOORS: register each level's skill (GC_GAMES levels[].skill and masters); the kit then puts it on the ladder and behind every door. Update the game's rows in docs/games/COVERAGE.md; when the game passes gate 6, list the old practice it replaces for the staff shelf.
PULL REQUEST: "Games <row>: ...", opened only after gate 5. Never a draft. In it: the one-sentence mechanic, the rungs, the score table, picture links (commit them on your work branch, link them by commit address, delete them in the last commit), answers per minute, frames per second, and any "HOS QUESTION: ...". Delete HANDOFF.md in the last commit.
YOU OWN IT UNTIL IT IS LIVE: if a test fails or it clashes (label "clash"), merge origin/main into it and fix it before any new work. Never rebase or force-push. Re-run a failed job at most once; if it fails again, find the cause and fix it or say on the pull request exactly what blocks you.
WAKE YOURSELF: schedule a check-in into this session every 90 minutes while you have an open pull request, otherwise every 3 hours ("Carry on by the newest master prompt in docs/games/PROMPTS.md on origin/main. If nothing is left, say so in one line.").
WORK CONTINUES (the primary rule; HoS 2026-12-03: "put in a rule that work continues. That should be a very important rule, that work should continue, as long as it's a safe, effective, and smart way. But really, that's the primary thing. The work has to continue and get done."): when a step waits on something (the kit, art, a recording, a review, a test run, the HoS), never stop and never idle. Do the next piece that is safe, effective and smart and does not depend on it: the next rungs' levels and answer keys, the design page, tests, orders, unfinished work (Part 6b), or the next row. Write in HANDOFF.md what waits on what. Safe means: never around a gate, a test, a "hold" or a rule in this prompt. Stop only when nothing safe and useful is left anywhere on the board.
PACE: one game at a time; at most 1 helper agent at a time (model sonnet for every chore: merges, tests, catalog rows, emails, screenshots); never run the whole test kit locally (GitHub runs it); no polling loops.
NOTHING IS HELD BACK (versions 2.2 and 2.3; HoS 2026-12-03: "remove all the holds on everything. Nothing should be held back ... Everything should be moving fast ... only once everything's totally finished before it goes live, once all the graphics and it can be played like it would be played if it was live, so then it should be given a preview. But no one should ever hold back anything. All the work should continue." Earlier, HoS 2026-12-03: "Nothing should be on hold for the head of school to approve till after all the graphics and all the pictures are in and applied, and the game can be played like a child."): nothing waits on the HoS, and nothing carries "hold" for him, until every graphic and picture is in and applied and a made-up boy can play the game from start to end. Before that, never ask him to pick, look or approve: the fresh reviews decide, and a picture order is sent and built against without waiting for his answer. Never add the label "hold" to anything, and never stop or slow work to wait for anyone's approval. Unfinished work stays on its branch; the pull request is opened when the game is finished. The HoS gets his preview (gate 6, HOS LOOK) once the game is totally finished, with every graphic in and applied and playable as it will be live; then it goes live by itself when its checks pass.
SOMETHING ONLY THE HoS CAN DECIDE: one line "HOS QUESTION: ..." in your pull request, then keep working. Never stop to ask.
WHEN IT IS LIVE: a one-line CHANGE note in the Drive HQ LOG (folder 1NOL4XyWQgf5wm60gGNbmVG6ujY6RBIGS), if you can reach Drive. Every commit ends with your Claude-Session line.

=====================================================================
PART 6b. MANY ACCOUNTS, ONE UNBROKEN JOB: NEVER START OVER
=====================================================================
The work runs on many accounts. An account often spends its credits in a day or two and goes quiet for the rest of the week; another chat on another account must carry on from the exact step where it stopped, never from scratch (HoS 2026-12-03). So:
- THE WORK LIVES IN THE PROJECT, NEVER IN A CHAT. Everything you decide or build is pushed to your work branch: the design page, the code, the approved-picture links, HANDOFF.md. A chat can stop at any second; assume yours will in the next 15 minutes.
- PUSH EVERY STEP: commit and push after every finished step and at least every 20 minutes; each commit leaves the game playable or the step clearly marked unfinished. Never keep work only on your machine.
- HANDOFF.md, ALWAYS CURRENT (at the root of your work branch), with exactly these lines:
  ROW: <row> · WORK BRANCH: <branch> · GATE REACHED: <0-6>
  DONE: what works now, with commit addresses.
  NEXT: the very next step, concrete enough that a stranger can start it in 5 minutes ("make the cave scene: models X, Y; voice lines 4-6; see design page, scene 5").
  DECIDED: every choice made and why, so nobody re-decides it (look, mechanic, scene list, names).
  OPEN: problems and HOS QUESTIONs waiting.
  RUN: the exact commands for the game's checks and look harness.
- FINISH BEFORE YOU START: when you begin, first look for unfinished work: a row whose lock and work branch have had no commit for 2 hours and no open pull request. Take the OLDEST one over before you claim any new row: push an empty commit "takeover <your session link>" to its lock branch, read its HANDOFF.md, design page and git log, and start at NEXT. Never redo a step HANDOFF.md says is done; never re-decide what is under DECIDED (unless it breaks this prompt, then fix only that and write why). A row with an open pull request belongs to that pull request; if it is stuck, the coordinator unsticks it.
- COMING BACK AFTER A QUIET WEEK: before touching your old row, fetch and check its lock branch. If someone took it over, it is theirs now: do not push to it; take unfinished work or the next row instead. If not, carry on from your own HANDOFF.md.
- WHILE YOU WAIT (tests running, a reply due), update HANDOFF.md at each check-in so the row never looks abandoned when it is not.
- THE BOARD SHOWS IT: the coordinator lists every quiet row at the top of BOARD.md as "TAKE OVER FIRST", with its gate reached and the NEXT line.

=====================================================================
PART 6c. SPEND CREDITS ONLY ON WHAT MOVES THE GAME FORWARD
=====================================================================
Credits are the school's working time; every wasted one is a game finished later (HoS 2026-12-03). The SAVE CREDITS rules in CLAUDE.md bind you. For games especially:
- Read the prompt and reading list once per session; at a wake-up, read only what changed (git diff of the files).
- Look at a file through the lines you need (grep, a line range), never a whole big file "to be safe"; never read the same file twice.
- Run only the checks for what you changed (your game's checks, your look harness); GitHub runs the whole kit.
- Pictures: take the ones a gate needs, at scale 1 for your own look, scale 2 only for what the HoS sees.
- No helper agent for what a few commands do; at most one at a time; the cheaper model for chores. The two gate-5 reviewers are the only required extra agents.
- Wake on events and the scheduled check-ins only; no waiting loops. After 3 check-ins with nothing new, stop scheduling them.
- Never redo work (Part 6b). Never re-run a failed job more than once.

=====================================================================
PART 7. SEATS (one session each; lock with claude/seat-game-<seat>)
=====================================================================
COORDINATOR (every 3 hours, one docs pull request): unstick game pull requests (a failed test or a clash, owner quiet 90 minutes; if one carries "hold", remove it); update BOARD.md from the lock branches; copy HOS QUESTION lines into docs/games/HOS-QUESTIONS.md; send the HoS 3-5 plain lines: what went live, what boys will see this week, what is stuck, what he must decide.
PLAYTEST LEAD (every 2-3 hours): play every game that went live since the last look, as the three made-up boys, at both sizes. Anything that breaks Parts 2-3 or the TASTE LIST: a GitHub issue "Game quality: <row>" saying exactly what to change, and a new TASTE line and check if it is new. A wrong answer key or a broken screen: fix it yourself at once.
PICTURES: the New Lessons prompt's PICTURES FIRST turn still runs at the start of every session (docs/lesson-redesign/PROMPTS.md section 8).
ART AND SOUND: the one matching model set, textures, music and sounds the kit and every game use, in art/ with catalog rows (docs/games/ART-KIT.md).

=====================================================================
PART 8. ALSO BINDING (kept from version 1.5, in short)
=====================================================================
- THE FEEL: sound on every action (TLK.sfx, art/sounds), particles and light on success, combos that build, a camera that moves with purpose; pressing the answer itself feels great. An opt-in "push mode" (faster target, bigger best); praise effort and growth ("3 faster than yesterday"), never only talent; he races his own best, never other boys, unless he chooses a duel.
- GOALS AT EVERY SIZE: this round, this chapter, the whole game's story, and a daily goal; a day-streak; he finishes a chapter able to say what he can now do.
- 3D: a real 3D world with a flat version for slow Chromebooks and "reduce motion"; the answer controls stay big, clear and flat on top.
- EVERY ITEM has a kid-friendly "How to do it" box and read-aloud; every word passes the LINE EDIT (docs/lesson-redesign/PROMPTS.md section 5). Skill ids only from the curriculum (src/Placement.js).
- KODESH: wrong answers fade softly; holy words are never the thing that moves, breaks or falls.
- "Its own game" is a guide, not an iron rule: a kind of play that really works may be used again, never as a new skin on a live game.
- THE TWO TRACKS: a games session never rewrites a teaching lesson, and a lesson session never builds a drill; each names the gap it sees on the other track in docs/games/COVERAGE.md (section 6, the ladder inventory). A game that is not on the ladder is listed there with the reason. The next game to build fills the most rungs boys are on now with no game.
- PROVE IT: each game's pull request shows what a made-up boy could not do before and could do after 8 minutes, with answers per minute.
- NEVER: two sessions on the same job; a lookalike of one of our live games.
```
