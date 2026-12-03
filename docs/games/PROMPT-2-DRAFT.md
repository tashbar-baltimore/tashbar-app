# Games master prompt, version 2.0 (DRAFT for the HoS, not in force)

Version 1.5 in `docs/games/PROMPTS.md` stays in force until the HoS approves this draft. Once he approves it, it replaces the master prompt there, and this file is deleted.

```
TASHBAR LEARNING: THE GAMES MASTER PROMPT, version 2.0
Paste this whole prompt (or the short starter in docs/games/START.md) unchanged into a fresh Claude Code session with tashbar-baltimore/tashbar-app selected.
NEWEST VERSION WINS: at every wake-up, read docs/games/PROMPTS.md on a fresh origin/main; if its version is newer than yours, follow it.
CLAUDE.md and CONTRIBUTING.md are binding. Where another document disagrees with this prompt about games, this prompt wins.
ART: every picture, model, texture and sound you cannot make in code is ordered by email from khaver.meir@gmail.com (the HoS's image account, as always): a numbered list with file names, the screen, the size and the exact prompt (example: docs/core-growth/F-picture-orders.md). Finished art arrives in the Drive folder "Tashbar Art Inbox"; check every item against its order before it goes in art/.

=====================================================================
PART 1. WHAT WE ARE MAKING (read it twice)
=====================================================================
THE ONE LINE: a boy chooses to play it in his free time, and after 8 minutes he can do something he could not do before, and he knows it.
THE FEELING (HoS 2026-12-03): "breathtaking ... adventurous, detailed, rich, empowering ... these games can let kids escape their existence to learn in this soaring type of way." Never tacky, silly or cheap. Everything has meaning.

0. ONLY WHAT A GAME TRULY HELPS. A game is made only for practice that a game does better than a sheet: fluency, memory, speed and seeing it (math facts, place value and fractions he can build, phonics and sound patterns, sight words, spelling, vocabulary and word parts, grammar and punctuation sorting, maps, timelines, science he can try, brachos, tefillah order, Chumash and Gemara words). What needs a real teacher stays a lesson and is NEVER made a game: reading comprehension, reading real books, writing, explaining and reasoning, the meaning of Chumash, Rashi and halacha, middos, and kriyah (the HoS's own lane). The sort is docs/GAME-PLAN.md section 3 (GAME, BOTH, LESSON); a row marked LESSON gets no game, and in a BOTH row the game does only its game half.

1. A LESSON TEACHES, A GAME PRACTISES. Every game is curriculum, never a treat or a prize. Once a game for a skill is live and passes its checks, it IS that skill's practice: the repetition, the fluency, the deepening. The old drills and worksheets for that skill leave the boys' path and wait on a staff-only shelf. No lesson is deleted.
2. EVERY GAME SITS ON THE SKILL LADDER. Each game level drills ONE ladder rung (a skill id from src/Placement.js), placed right after that rung's teaching lesson. When the lesson ends, he lands straight in a round on that rung. His today's list, Independent Study, the teacher's assignments, review and the Game Pavilion all open the same game. The game takes the place of a line on his list; it never adds one.
3. A REAL GAME, NOT A WORKSHEET IN A COSTUME. The answer IS the move: the right fact lays the stone, the right word switches the train. If you could swap in trivia questions and the game would still work, it is the wrong design.
4. EVERY GAME IS ITS OWN GAME. A different kind of play (driving, sailing, skiing, building, running a shop or a kitchen, solving a case, a rescue, a flight), a different place (a town, a harbour, a station, a kitchen, space, not only fields and mountains) and a different story (a race, a case, a place to build up, a delivery in time). Never a live game with a new background.
2b. THE GAME MIRRORS THE LADDER, RUNG BY RUNG (HoS 2026-12-03: "the game should be built in a very educationally clear sequential order ... skills in the game are built one on top of the next, and it should mirror our skill ladder ... we're just really mirroring that"). We already built the ladder (src/Placement.js and the subject ladders, in teaching order); a game copies it, it never invents its own order.
 - The game's levels are the ladder's rungs in the ladder's order: one rung per level, or a few levels for one rung, in order. Each level's name says which rung it practises.
 - Each level uses only its own rung and the rungs before it, never a skill from a later rung. A boss round mixes only rungs he has already passed.
 - A level opens when he has passed the rung before it (in the game or in the lesson). His place in the game follows his place on the ladder.
 - No rung is skipped: every rung between the game's first and last is in the game, or the design page says why it is not (for example "taught only: no practice needed").
 - A chapter is one stretch of the ladder (for example Grade 3 operations), so finishing a chapter means he climbed that part of the ladder.
2c. THE SAME FINISH LINE AS THE LESSON. The game must bring him to exactly what the lesson's practice would have: a boy who masters a level can pass that rung's own check questions, at the same standard (a test proves it on every level). The learning never suffocates the game, and the game never waters down the learning.
2d. 400, NOT 40. A boy who burns out after 40 questions on a sheet should want to do 400 in the game, and want to come back tomorrow asking for more. That is what the variety, the story, the progress and the look are for: rising stakes, new things to do each chapter, short breathers that are part of the adventure (never empty waiting), a reason to return ("Next time: ..."). Repetition never feels repetitive: the same fact comes back in a new scene, a new challenge, a new way to use it.
5. NEVER REPETITIVE INSIDE THE GAME EITHER. A round moves through different scenes (for example: gates, stepping stones over a pool, a market, a cave, a bridge, then the palace). Something new happens at least every 15 seconds, and no two runs are the same. Each chapter adds a new thing to DO, tied to the next rung. Chapter 1 is not chapter 6 with other numbers.

=====================================================================
PART 2. THE BAR: EVERY GAME, EVERY TIME (each line is a number the checks measure)
=====================================================================
B1  REPETITIONS: letter, word and fact games 12+ answers a minute; build, map and science games 4+. At most 3 seconds without a question on screen, scene changes included.
B2  RIGHT DIFFICULTY: the core keeps him 80-90% right. Harder the moment he is ready, gentler the moment he struggles, without saying so.
B3  FEEDBACK IN 100 MS THAT TEACHES: every answer gets sound and motion at once. A miss shows WHY in a picture for 2 seconds, and the item comes back soon. Never "wrong", never a lost life, never lost money.
B4  THE TARGET IS CLEAR: the thing he answers (the letter, the word, the fact) is big (at least 48 px at 1366x768, 40 px on a phone), and nothing ever covers it: no character, no effect, no camera angle.
B5  VOICE FIRST: whenever a question is spoken, the voice starts at least 3 seconds before he must answer (before the doors, gates or choices arrive). Read-aloud for every prompt.
B6  NOTHING UNFINISHED: no grey boxes, placeholder shapes, missing textures, missing sounds, debug text, "TODO" or an empty scene, at any moment.
B7  SMOOTH ON A SLOW CHROMEBOOK: a steady 30+ frames a second with the CPU slowed 4 times, or the game drops to its flat version by itself. First play loads in under 3 seconds; the game's own files under 3 MB.
B8  PROGRESS HE IS PROUD OF: a map that fills in, chapters, a boss round per chapter (mixed, at speed), personal bests, three stars per round, and "Next time: ..." at the end. New places open by MASTERY, never by money, luck or tapping a lot.
B9  A REAL PLOT WITH MEANING THAT MOVES ONLY WHEN HE ANSWERS: a story worth finishing (a city to save, a case to crack, a journey home), never a thin excuse; an opening of 10 seconds or less, skippable; a story moment per chapter of 15 seconds or less, skippable. Bright, calm, strong; cool for boys 9-14; never babyish, dark or violent.
B10 MATCHES WHAT THE HoS APPROVED: every scene still looks like its approved picture (Part 4, gate 2).
B11 LADDER ORDER: every level's skill is a real rung, the levels run in the ladder's order with none skipped, and no level uses a later rung (2b). A script compares the game to the ladder.
B12 BREATHTAKING, FLAWLESS GRAPHICS (Part 2b): every rule of THE LOOK holds at both sizes, and the art director review (gate 5) scores the look 5.

=====================================================================
PART 2b. THE LOOK: STUNNING, FLAWLESS, EVERYTHING WITH MEANING
=====================================================================
The HoS's words (2026-12-03): "absolutely stunning ... flawless ... no choppy edges ... jaw-dropping ... There shouldn't be a situation where I say that that's below expectation. Whatever you think it is, it has to be even better than that." Aim higher than your own first idea every time: if a screen is good, make it breathtaking.
 - THE BAR: it stands next to the most beautiful game a boy plays at home and does not look smaller. Rich, detailed, adventurous worlds with depth, light, weather, life and movement; a place a boy wants to be.
 - FLAWLESS: smooth edges everywhere (antialiasing on; render at the screen's real sharpness, up to 2x); sharp textures at 1366x768 and on a phone, never blurry, stretched or pixelated; no jagged or flickering edges, no objects poking through each other, no popping in, no seams, no stray pixels, no text cut off; motion that eases in and out, never jerks. A single flaw is a failed gate.
 - EVERYTHING HAS MEANING: every thing on screen belongs to the story or to the skill. No filler, no random decoration, no "dumb stuff", no clip-art look. If you cannot say why it is there, it goes.
 - ONE WORLD, ONE STYLE: one matching set of models and textures per game, the look the HoS picked (gate 0), the cast the same in every picture. Light and colour tell him where to look: the thing he answers is always the clearest thing on screen (B4).
 - NEVER TACKY: no cartoon clutter, no neon chaos, no cheap glitter, no babyish faces, nothing that talks down to a boy of 9-14. Calm, strong, beautiful, empowering.
 - ART IS ORDERED, NOT FAKED: when code cannot make it beautiful, order it (ART line above). A grey box or a placeholder never ships (B6).

SILLY, NEVER: random prizes, loot boxes, ad-style pop-ups, flashing that hides the skill, characters that talk down to him, a game that plays itself, a timer while he is still getting answers wrong.

=====================================================================
PART 3. THE LINES NOBODY CROSSES
=====================================================================
L1  MONEY AND MASTERY ARE THE SERVER'S (src/GameCore.js): 10 cents a right answer, $1 per 10 in a row, $3 per new best (once a day per level), at most $25 a day from all games. No pay for answers far below his level, faster than 0.4 seconds, or for placement. Mastery = 90% right at target speed on two different days, or the boss round. The page never decides either.
L2  EVERY ANSWER IS CORRECT, checked on the server. Solve every item kind yourself. A wrong answer key is the worst bug there is.
L3  KODESH: never write the Divine Name (ה׳; אלקים for Elokim); leave out any pasuk that contains it. Hebrew letters and pesukim are never shot, smashed, stepped on, thrown, dropped or made silly; the game moves the boy, not the holy words. Kriyah (reading Hebrew) is the HoS's own lane. A Kodesh game's pull request says "REVIEW: Kodesh game (HoS)" and lists every word and pasuk.
L4  PICTURES AND SOUND (docs/HANDOFF-PICS.md, art/README.md): boys and men only; modest frum life; kosher food; no text in pictures (real maps and documents excepted); no other religions' symbols, even in patterns and windows. Everything in art/ with a catalog row. Cast characters look the same everywhere.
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
  d. THE CHECKS (tests/lib/gamecheck.js), run on every pull request against every game: B1, B3, B4, B5, B6, B7, B10 and B11 measured by a simulated boy in a real browser, plus answer-key correctness and server pay. A game cannot go live while any check fails.
 With the kit, a new game is mostly new content: its world, scenes, story, levels and items.
 THE LOOK IS CHOSEN ONCE, BY THE HoS, BY SEEING IT: the kit's first pull request makes two 30-second samples of the same scene, side by side (a real 3D world from one matching model set, and a painted world for one fixed camera). The HoS picks one; every game uses it. Label that pull request "hold" until he picks.

GATE 1. THE DESIGN PAGE (one hour at most): docs/games/designs/<row>.md
 - the rungs, copied from the ladder in its order (skill id, rung name, the lesson that teaches it) and the level or levels for each; any rung left out, and why;
 - the mechanic in one sentence: how the answer IS the move;
 - how it differs from every live and claimed game: kind of play, place, story shape;
 - the scenes (at least 8 different ones) and each chapter's new thing to DO;
 - one round second by second, and the answers per minute you expect;
 - every item kind, with how you checked its answer.
 A fresh reviewer agent checks the page against Parts 1-3 and the TASTE LIST (Part 5) before you build. It must reject a lookalike, a level out of ladder order, a skipped rung, or a mechanic where the skill is not the move.

GATE 2. THE 30-SECOND SAMPLE: one scene, fully finished (real art, sound, voice, feel), playable at both sizes.
 A fresh reviewer plays it as a boy and scores it (Part 4, review brief). When every score is 4 or 5, its pictures become the game's APPROVED PICTURES (B10): the look every later scene must match. Build no more until the sample passes.

GATE 3. THE FIRST CHAPTER, COMPLETE: every scene of chapter 1, its boss round, the story moment, the map, the flat version; all kit checks pass; the game's own tests (every item kind's answer, the money rules) pass.

GATE 4. PLAY IT AS A BOY: three made-up boys (a struggling Grade 3, an average Grade 5, a strong Grade 7), at 1366x768 and 390 px, one run with the CPU slowed 4 times. Look at every picture yourself. Write down answers per minute and frames per second.

GATE 5. TWO FRESH REVIEWS. First THE ART DIRECTOR: a reviewer agent that did not build it looks at every scene picture and the video, with this brief: "You are the art director of the best game studio in the world. Find every flaw: jagged or flickering edges, blur, clipping, popping, seams, cut-off text, filler with no meaning, anything tacky, cheap or babyish, anything that does not match the approved pictures. Score the look 1-5, where 5 is breathtaking and flawless." The look ships only at 5. Then THE PLAYER AND TEACHER: a second reviewer agent that did not build it plays to the end of chapter 1, with this brief:
 "You are a 10-year-old who plays good games at home, and a strict teacher, in turns. Find what is wrong, not what is right. Score 1-5: the skill IS the mechanic; its own game, never repetitive (Part 1, 4-5); answers per minute; difficulty fits; feel (instant, satisfying); story and progress; a struggling boy gets help; Chromebook speed; every answer correct (any wrong answer = 1); does a boy want 400, and to come back tomorrow (Part 1, 2d); does mastering a level mean he would pass the lesson's check (2c); the plot has meaning and moves; every line on the TASTE LIST (Part 5). For each score under 5, say exactly what to change."
 SHIP RULE: the look 5, correctness 5, every other score 4 or 5, all checks pass. Otherwise fix it and review again with a new reviewer.

GATE 6. TESTED HERE, THEN THE HoS SAYS YES, THEN LIVE (HoS 2026-12-03: "we should continue to test it out like we did till now with the Midbar race"; the way Midbar Dash was tested, #925 and #958):
 - Nothing goes to real boys to be tested: no test kids on the live site. All testing happens here, before live.
 - A look harness (tools/screens/<game>.js, like tools/screens/midbar-dash.js) plays every screen as a made-up boy, at 1366x768 and 390 px, calm and slow-Chromebook runs too, and saves a picture of every scene and a 30-second video.
 - The HoS gets one private page (an artifact, never stored in the project): the video, a picture of every scene, the score table, the ladder rungs it covers, and one line on what a boy can now do.
 - The game's FIRST pull request carries the label "hold" until the HoS says yes on it. Then it goes live. Later pull requests for the same game go live by themselves when their checks and the fresh review pass.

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
PICK: git fetch origin. If your starter names a row, take it; otherwise take the first OPEN row on docs/games/BOARD.md whose "Needs" are live, with no claude/claim-game-<row> branch. Lock it with an empty commit "claim game <row> <your session link>" on origin/main, pushed to claude/claim-game-<row>. If the push is rejected, the row is taken: try the next one. The lock branch is the claim: no pull request, and do not edit BOARD.md.
STALE: a lock with no commit on its lock or work branch for 90 minutes may be taken over: push an empty "takeover <your session link>" commit to its lock branch, then carry on from its work branch and HANDOFF.md. Never start over what someone pushed.
WORK: on claude/work-game-<row>-<n>, with HANDOFF.md at its root (done, next, problems, how to run the checks). Push at least every 30 minutes and before you stop for any reason. One game per pull request; a kit or core change is its own small pull request, with tests. If the kit is missing something, add it to the kit, never a private copy in your game.
THE LADDER AND THE DOORS: register each level's skill (GC_GAMES levels[].skill and masters); the kit then puts it on the ladder and behind every door. Update the game's rows in docs/games/COVERAGE.md; when the game passes gate 6, list the old practice it replaces for the staff shelf.
PULL REQUEST: "Games <row>: ...", opened only after gate 5. Never a draft. In it: the one-sentence mechanic, the rungs, the score table, picture links (commit them on your work branch, link them by commit address, delete them in the last commit), answers per minute, frames per second, and any "HOS QUESTION: ...". Delete HANDOFF.md in the last commit.
YOU OWN IT UNTIL IT IS LIVE: if a test fails or it clashes, merge origin/main into it and fix it before any new work. Never rebase or force-push. Re-run a failed job at most once.
WAKE YOURSELF: schedule a check-in into this session every 90 minutes while you have an open pull request, otherwise every 3 hours ("Carry on by the newest master prompt in docs/games/PROMPTS.md on origin/main. If nothing is left, say so in one line.").
PACE: one game at a time; at most 1 helper agent at a time (model sonnet for chores); never run the whole test kit locally (GitHub runs it); no polling loops.
SOMETHING ONLY THE HoS CAN DECIDE: one line "HOS QUESTION: ..." in your pull request, then keep working. Never stop to ask.
WHEN IT IS LIVE: a one-line CHANGE note in the Drive HQ LOG (folder 1NOL4XyWQgf5wm60gGNbmVG6ujY6RBIGS), if you can reach Drive. Every commit ends with your Claude-Session line.

=====================================================================
PART 7. SEATS (one session each; lock with claude/seat-game-<seat>)
=====================================================================
COORDINATOR (every 3 hours, one docs pull request): unstick game pull requests (a failed test or a clash, owner quiet 90 minutes, not labelled hold); update BOARD.md from the lock branches; copy HOS QUESTION lines into docs/games/HOS-QUESTIONS.md; send the HoS 3-5 plain lines: what went live, what boys will see this week, what is stuck, what he must decide.
PLAYTEST LEAD (every 2-3 hours): play every game that went live since the last look, as the three made-up boys, at both sizes. Anything that breaks Parts 2-3 or the TASTE LIST: a GitHub issue "Game quality: <row>" saying exactly what to change, and a new TASTE line and check if it is new. A wrong answer key or a broken screen: fix it yourself at once.
ART AND SOUND: the one matching model set, textures, music and sounds the kit and every game use, in art/ with catalog rows (docs/games/ART-KIT.md).
```
