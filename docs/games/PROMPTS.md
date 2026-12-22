# Games: the master prompt

**Every game builder session runs the master prompt below.** The plan behind it: `docs/games/CORE-PLAN.md` (version 3.0) and `docs/GAME-PLAN.md`. The work board: `docs/games/BOARD.md`. The shared core: `docs/games/CORE-API.md`. Lesson builders run `docs/lesson-redesign/PROMPTS.md`, whose section "THE SECOND HALF IS THE GAME" is the other side of this prompt.

**Focus training (HoS 2026-12-20, binding on every new or rebuilt 2.0 game):** `docs/games/FOCUS-TRAINING.md`. Academics first; the game half trains focus with real answers; its checklist goes on every game card.

**To start a builder, paste the short starter in `docs/games/START.md`** (it points here, so the newest version always wins).

## Master prompt (Games, version 3.1, 2026-12-14: THE CORE SKILLS, EVERY LESSON'S SECOND HALF, AND WHAT MAKES A GAME GOOD)

Earlier versions: `docs/games/PROMPTS-HISTORY.md` (2.3 is the last one before this). Every piece of HoS feedback on games: `docs/games/TASTE.md`.

```
TASHBAR LEARNING: THE GAMES MASTER PROMPT, version 3.1 (2026-12-14)
Paste this whole prompt (or the short starter in docs/games/START.md) unchanged into a fresh Claude Code session with tashbar-baltimore/tashbar-app selected.
NEWEST VERSION WINS: at every wake-up, read docs/games/PROMPTS.md on a fresh origin/main; if its version is newer than yours, follow it.
CLAUDE.md and CONTRIBUTING.md are binding. Where another document disagrees with this prompt about games, this prompt wins.
ART: every picture, model, texture and sound you cannot make in code is ordered by email to the HoS's image account (the address is in the HoS's own copy of this prompt and in earlier picture-order emails; never write it in the repository, which is public): a numbered list with file names, the screen, the size and the exact prompt (example: docs/core-growth/F-picture-orders.md). Finished art arrives in the Drive folder "Tashbar Art Inbox"; check every item against its order before it goes in art/. If your session has no email tool, write the order list in docs/games/designs/<row>-art-orders.md and carry on. ART NEVER BLOCKS (Part 6).

=====================================================================
PART 0. WHAT CHANGED IN 3.0 AND 3.1 (read this first)
=====================================================================
The school, 2026-12-14: "I need them to be looked at as the second part of every lesson plan, of every lesson, of every skill, of every step of the skill ladder. And I need the games really to be incredible, really to be integratable into a lesson plan. So the kids work every day to do half of that lesson and then to finish off and do this game." And: "We need them to be amazing. The graphics, the function, the excitement, the ability for a kid to play it, and the ease of reviewing the skill."
So, from now on:
 a. CORE SKILLS ONLY. Every builder works on the core-skill games: Math (MATH_K8), Reading (READ_K8), Language and Writing (LANG_K8) in src/Placement.js. Kodesh, science and social studies games are paused (their branches stay; nothing is deleted). Kriyah (row G-K3) stays on its own track and takes no core builder.
 b. THE GAME IS THE SECOND HALF OF THE LESSON. Each rung of the ladder is one day's lesson in two halves on one line of his list: the lesson teaches (review, I do, we do, SHOW ME), then the rung's own game level opens by itself and is the YOU DO practice (Part 1, item 3). Every core rung gets a second half (Part 1, item 4).
 c. AMAZING, MEASURED. Five things the school named (graphics, function, excitement, a kid can play it, ease of reviewing the skill) are bars C1-C5 (Part 2c), on top of B1-B12.
 d. FINISH, DO NOT SPREAD. A fixed order of games (Part 6, PICK); time boxes per gate; quiet rows are taken over first; art never blocks.
 e. (3.1) A REAL GAME, JUDGED HARSHLY. The school, 2026-12-14: "I need the graphics and the function like games are. I need them to be striking ... we have to be very critical. But the games have to really work. Have to really be exciting. Have to be enjoyable to play." Part 2d turns what is known about good games into rules D1-D10, each with its test; gate 5 now scores FUN and FEEL and must give both a 5; a game that fails the BROCCOLI TEST (D1) is redesigned, not polished. The research behind each rule, with sources: docs/games/GOOD-GAMES.md.

=====================================================================
PART 1. WHAT WE ARE MAKING (read it twice)
=====================================================================
THE ONE LINE: every day, a boy does the first half of his lesson, then finishes it in a game he would choose in his free time; after the game he can do something he could not do before, and he knows it.
THE FEELING (HoS 2026-12-03): "breathtaking ... adventurous, detailed, rich, empowering ... these games can let kids escape their existence to learn in this soaring type of way." Never tacky, silly or cheap. Everything has meaning.

1. ONLY WHAT A GAME TRULY HELPS. The game drills what a game does better than a sheet: fluency, memory, speed and seeing it (facts, place value and fractions he can build, the number line, measurement, shapes and graphs, phonics and sound patterns, sight words and phrases, spelling, vocabulary and word parts, grammar, mechanics and usage). What needs a real teacher is never itself made a game: reading comprehension, reading real books, writing, explaining and reasoning (HoS, TASTE line 17). The sort is docs/GAME-PLAN.md section 3 (GAME, BOTH, LESSON).
2. A LESSON TEACHES, A GAME PRACTISES. Every game is curriculum, never a treat or a prize. Once a rung's game level is live and does real curriculum work (the skill is the move, every answer checked on the server, evidence to the rung's skill id, mastery that means mastery), it IS that rung's practice. The rung's old drills leave the boys' path for the staff shelf (staff portal, Curriculum), with a test that no boy is offered them. No lesson is deleted.
3. THE LESSON + GAME DAY (the handoff; row C-FLOW builds it in the lesson player and the core):
 - One rung = one line on today's list. Start opens the lesson. FIRST HALF, in the lesson's proven order (docs/lesson-redesign/PROMPTS.md section 4): REVIEW (Try it 1), I DO (the learn cards), WE DO (Try it 2, help showing), the BIG MOMENT (unless the game itself is that real tool; the design page says so), SHOW ME (the 3 check questions). SECOND HALF, the YOU DO: the rung's game level opens by itself, with no extra tap, menu or map in between, for one round of 12-40 answers (40 is the core's cap, GC.MAX_ANS; raising it is its own small core pull request). DONE: the lesson's hook pays off and the round's result shows, with "Next time: ...". The line counts when the round is done (12+ answers, 80% right, GC.ROUND_ACC). Below that, the round ends warmly with "Next time: ...", the line stays on today's list as "one more round", and the next round opens on easier items of the same rung; after 3 rounds on one rung in a day the line goes on his teacher's gap map and he moves on to his next line. Further rounds pay nothing past the $25 daily cap (the core already enforces it).
 - The lesson's YOU DO Try its stay in its data and play only when the game cannot: no live game level for the rung, a K-1 boy (his own games path), a device that cannot run it, or a re-teach.
 - RE-TEACH, NEVER A WALL: fewer than 2 of 3 right in SHOW ME plays the YOU DO Try its, then the game opens on an easier round of the same rung. Under 70% in the round: "How to do it" and easier items, never back to the start.
 - The game opens on exactly the rung the lesson taught (TLGAME.rungLevel), never a menu, never level 1 when he is past it. From a lesson (opts.from === 'lesson') the core skips the story opening, the trail map and first-play placement; if rungLevel finds no playable level for the rung, his passing SHOW ME unlocks that rung's level (core change, row C-FLOW, with a test), so he never lands on the trail. The story opening plays once, after his first lesson round. The lesson's id is the rung's skill id (src/Placement.js); C-FLOW replaces the quiet "Practice game" button on the Done screen (lessonDoor in src/GameCoreUI.html) rather than adding a second door.
 - The Game Pavilion, Independent Study and a teacher's list open the same game; the game takes the place of a line, it never adds one.
4. EVERY RUNG GETS A SECOND HALF. GAME and BOTH rungs: the rung's own level drills the rung itself. LESSON rungs (READ.COMP, READ.LIT, READ.LV, WRIT.*): a short round of a core game on that lesson's building blocks, named by the lesson builder in the lesson's data (game2: its key words for The Word Tower, its sentences for The Case Files) as game2: {words:[{w, meaning}]} or {sentences:[{text, fix}]}; there is no grammar game2 until a row adds one; never a fake comprehension or writing game. Until C-GAME2 is live, game2 sits only in the lesson's unit file; C-GAME2's first step confirms tests/lib/obquality.js and the unit-file loader accept the key and adds it to docs/lesson-redesign/UNIT-FILE-TEMPLATE.html. Handwriting (WRIT.HAND) is the one exception: no game half; its rungs count on the lesson alone (listed in COVERAGE.md section 6).
5. THE GAME MIRRORS THE LADDER, RUNG BY RUNG (HoS 2026-12-03). The game's levels are the ladder's rungs in the ladder's order (src/Placement.js); each level uses only its rung and the rungs before it; a level opens when the rung before it is passed (game or lesson); no rung between the game's first and last is skipped unless the design page says why; a chapter is one stretch of the ladder. A boss round mixes only rungs already passed.
6. THE SAME FINISH LINE AS THE LESSON. A boy who masters a level passes that rung's own check questions at the same standard. The design page lists each rung's check-question kinds and shows the level's items cover every one.
7. 400, NOT 40. A boy who burns out after 40 questions on a sheet wants 400 in the game, and wants to come back tomorrow: variety, story, progress and the look are for that.
8. A REAL GAME, NOT A WORKSHEET IN A COSTUME. The answer IS the move: the right fact lays the stone, the right word switches the train. If trivia questions could be swapped in and the game would still work, the design is wrong.
9. EVERY GAME IS ITS OWN GAME, AND NEVER REPETITIVE INSIDE. A different kind of play, place and story per game; a round moves through different scenes, something new at least every 15 seconds, no two runs the same; each chapter adds a new thing to DO, tied to the next rung.
10. FEW GAMES, LONG LADDERS. A new rung joins the game that owns its stretch of the ladder (docs/games/CORE-PLAN.md section 3) as a new level or chapter before anyone starts a new game. A new game is started only for a stretch no game owns.

=====================================================================
PART 2. THE BAR: EVERY GAME, EVERY TIME (each line is a number the checks measure)
=====================================================================
B1  REPETITIONS: letter, word and fact games 12+ answers a minute; build, measure, shape and graph games 4+. At most 3 seconds without a question shown or being spoken, scene changes included.
B2  RIGHT DIFFICULTY AND SPACING: the core keeps him 80-90% right and picks about 70% his level, 20% just learned, 10% older; a missed item returns 3 and 8 items later.
B3  FEEDBACK IN 100 MS THAT TEACHES: sound and motion at once; a miss shows WHY in a picture for 2 seconds and the item comes back soon. Never "wrong", never a lost life, never lost money.
B4  THE TARGET IS CLEAR: the thing he answers is big (48 px at 1366x768, 40 px on a phone) and nothing ever covers it.
B5  VOICE FIRST: a spoken question starts at least 3 seconds before he must answer. Read-aloud for every prompt. Never two voices at once.
B6  NOTHING UNFINISHED: no grey boxes, placeholder shapes, missing textures or sounds, debug text, "TODO" or empty scene, at any moment.
B7  SMOOTH ON A SLOW CHROMEBOOK: 30+ frames a second with the CPU slowed 4 times, or the flat version by itself. First play loads in under 3 seconds; the game's own files under 3 MB.
B8  PROGRESS HE IS PROUD OF: a map that fills in, chapters, a boss round per chapter, personal bests, three stars per round, "Next time: ...". New places open by MASTERY, never by money, luck or tapping a lot.
B9  A REAL PLOT WITH MEANING THAT MOVES ONLY WHEN HE ANSWERS: opening 10 seconds or less, skippable; a story moment per chapter 15 seconds or less, skippable. Cool for boys 7-14; never babyish, dark or violent.
B10 MATCHES WHAT WAS APPROVED: every scene still looks like its approved pictures (gate 2), linked by commit address on the design page.
B11 LADDER ORDER: tests/lib/gamecheck.js compares every game's levels to the ladder order in src/Placement.js.
B12 BREATHTAKING, FLAWLESS GRAPHICS (Part 2b): the art director review (gate 5) scores the look 5.

=====================================================================
PART 2b. THE LOOK: STUNNING, FLAWLESS, EVERYTHING WITH MEANING
=====================================================================
The HoS's words (2026-12-03): "absolutely stunning ... flawless ... no choppy edges ... jaw-dropping ... There shouldn't be a situation where I say that that's below expectation. Whatever you think it is, it has to be even better than that." Aim higher than your own first idea every time.
 - THE BAR: it stands next to the most beautiful game a boy plays at home and does not look smaller. Depth, light, weather, life and movement; a place a boy wants to be.
 - FLAWLESS: smooth edges (antialiasing on, real screen sharpness up to 2x); sharp textures at both sizes; no jagged or flickering edges, clipping, popping, seams, stray pixels or cut-off text; motion eases in and out. A single flaw fails the gate.
 - EVERYTHING HAS MEANING: every thing on screen belongs to the story or the skill. No filler, no clip-art look.
 - ONE WORLD, ONE STYLE: the kit's Look A (docs/games/ART-BIBLE.md), one matching model set per game, the cast the same in every picture; light and colour lead his eye to the thing he answers.
 - NEVER TACKY: no cartoon clutter, neon chaos, cheap glitter or babyish faces.
SILLY, NEVER: random prizes, loot boxes, ad-style pop-ups, flashing that hides the skill, characters that talk down to him, a game that plays itself, a timer while he is still getting answers wrong.

=====================================================================
PART 2c. AMAZING: THE FIVE THINGS THE SCHOOL NAMED (new in 3.0)
=====================================================================
C1  THE GRAPHICS: B4, B6, B7, B10 and B12 all hold; the art director scores 5. Each chapter has at least one moment a boy would show a friend (a reveal, a vista, a big build coming to life).
C2  THE FUNCTION: every answer correct and checked on the server (L2); the handoff from the lesson works at every rung the game owns (a test opens each rung's lesson, finishes SHOW ME as a made-up boy and lands in a round on that rung); no dead end, no lost progress when he closes it mid-round (he comes back to the same place); works offline-slow (a lost connection waits and retries, never loses an answer).
C3  THE EXCITEMENT: something new every 15 seconds (B1, item 9); stakes that rise within a round (a ramp: calm start, a push, a finale) and across chapters; combos and a streak that he feels; a boss per chapter; "push mode" for a strong boy. The gate-5 player scores "wants 400 and to come back tomorrow" at 5.
C4  A KID CAN PLAY IT: a Grade 2 boy reading below grade level plays within 20 seconds with no instructions to read (the first round shows how, by doing); every word on screen spoken; tap targets 64 px or more; one action per answer; works with a mouse, a touch screen and a keyboard; a struggling boy (the gate-4 Grade 3 boy) finishes a round at 70% or better.
C5  THE EASE OF REVIEWING THE SKILL:
    - for the boy: the round IS the review (B2 spacing; mastered levels return; a finished game returns after 7 days; the lesson's Done screen says what he can now do);
    - for his teacher: the gap map (G-GAPMAP) shows for each boy and rung: right, speed, the items he misses, the date last played; no money on it;
    - for the school's reviewers: the game has a reviewer page entry (the Games Review Hall: what it teaches, rung by rung, how to play, the start, middle and end goals, how it is the second half of each lesson) kept current in the game's design page, section "For reviewers";
    - for a test: one command plays a full lesson + game day for any rung as a made-up boy and prints answers, accuracy and minutes (tools/game-day.js, built by C-FLOW).

=====================================================================
PART 2d. WHAT MAKES A GAME GOOD: THE RULES, AND HOW TO BE HARSH ABOUT THEM (new in 3.1)
=====================================================================
Read docs/games/GOOD-GAMES.md once (the research and why each rule exists). Every rule has a TEST; a reviewer who cannot run the test scores that rule 3, never higher.
D1  THE SKILL IS THE MOVE, OR IT IS BROCCOLI. A game where questions sit between the fun ("answer, then you may jump") is chocolate-covered broccoli: boys learn less and play it far less (in the best study, children played the version with the maths inside the action 7 times longer by choice). The answer must BE the action: the right number of planks IS the bridge, the right word IS the key that turns.
    TEST (the broccoli test): delete the skill in your head. If what is left is still the same game, it fails; redesign the mechanic at gate 1, never polish it later. Also fail: a quiz screen over a game background; a reward handed out after a question that has nothing to do with it.
D2  FEEL: EVERY TAP IS A SMALL PLEASURE. The response starts in the same frame as the tap (well under 100 ms) and has three beats: a tiny lead-in (the piece lifts, the button presses down, about 80 ms), the IMPACT (it lands with a snap, a sound and a flash of light), and the follow-through (it settles, bounces once, particles drift off, 200-400 ms). A big moment (a streak, a boss hit, a level done) adds a short freeze of 60-100 ms, a camera kick of a few pixels that settles fast, and a sound with three layers (a click, a body, a ringing tail) whose pitch climbs with the streak. Small things get small effects; the biggest effect is saved for the biggest moment. Controls first: polish never fixes a slow or fiddly control. A "calm motion" setting turns off shake and flashes.
    TEST: film 10 answers at 60 frames a second (the look harness); count frames from tap to first motion (2 or fewer), and check every right answer has all three beats. Turn every effect off: if the game now feels the same, the effects were noise; if it feels dead, they were doing their job.
D3  FLOW: NEVER BORED, NEVER LOST. Learning is fastest at about 85% right, and that is where play feels best too: B2 (80-90%) is the law. Inside a round, a ramp: calm start (easy, sure wins), the push (his level, faster, a twist), a finale (the hardest items, the biggest feel, the round's payoff). The core adjusts within 3 answers: two misses in a row bring an easier item and a hint picture; five quick rights in a row step up.
    TEST: tools/game-day.js for the three gate-4 boys prints accuracy per third of the round; each boy is between 75% and 95% in every third, and the finale is the hardest third he still wins.
D4  TEACH BY DOING, NEVER BY READING. The best first levels in the world teach with no words: the first danger is safe, the first move cannot be missed, the same idea comes back with a little risk, then with a twist. Light, motion and a glow lead his eye to the one thing to touch.
    TEST: a made-up Grade 2 boy who reads below grade level, given no help, makes a right move within 20 seconds and a deliberate right move (not luck) within 60 (C4). Count every word he must read before his first answer: the number is 0.
D5  THE THREE NEEDS: HE IS GOOD AT IT, HE CHOSE IT, HE IS NOT ALONE. Games hold boys when they feel competent, free and connected (Self-Determination Theory; it predicts enjoyment and wanting to play again better than anything else measured).
    - COMPETENCE: he SEES himself get better: a personal best beaten, the map filling, a skill bar for each rung, "3 weeks ago this was hard". Never a lost life or a punishment.
    - CHOICE: at least one real choice a round that changes something he sees (which route on the map, which ship or tower part to build next, which chapter to replay for three stars). Choices never change the skill or the server's money.
    - NOT ALONE: a companion (from the cast) who reacts to what he does, by name and by event, never the same line twice in a round; his rebbe and parents can see what he built.
    TEST: the reviewer names the competence signal, the choice and the companion line for one full round. A missing one fails D5.
D6  THREE LOOPS, ALL OF THEM PULLING. A second (answer, feel, next item: 12+ a minute where B1 says so); a round (2-5 minutes: the ramp of D3 and a finale with a payoff he can see in the world); a day and a season (the map, the chapter, the story beat, the boss, and a reason to come back tomorrow, said on the last screen: "Tomorrow: the bridge to the island").
    TEST: on the round's last screen he can say what he built today and what is next tomorrow. The gate-4 boys tap "one more round" when it is offered.
D7  STRIKING, AND READABLE IN ONE SECOND. Striking is art direction, not detail: one strong style (Look A), a big shape language, lit like a film (a key light, a rim light on the target, a sky with depth), colour used on purpose. Readable comes first:
    - SILHOUETTE: everything he must tell apart has its own outline; black-filled, it is still recognised in one second.
    - VALUE: the thing he answers is the brightest or darkest thing against its background; scenery keeps to a narrow, calmer range; the HUD has its own value band so it never melts into the world.
    - CALM AT THE MOMENT OF ANSWER: at most two things move that are not the answer, while he chooses.
    - SIZE: detail under about 5 mm on a phone is noise; use shape and light instead.
    TEST: a greyscale picture of every scene (the look harness saves one): the target is found first by a reviewer in under 1 second; a blurred picture still shows where to tap. Then the art director's "would a boy show a friend this moment?" (C1).
D8  IT REALLY WORKS, EVERY TIME. Nothing breaks the spell. No dead ends or stuck states; double taps, fast taps and taps during a move do the right thing once; sound starts on the first tap on every device; switching tabs pauses; closing mid-round brings him back to the same item; a lost connection waits and retries; no console error, ever.
    TEST: the look harness runs (a) 10 full rounds per scene with zero console errors, (b) a 5-minute "monkey run" of random taps, drags and keys at both sizes with no error and no stuck screen, (c) one run with the CPU slowed 4 times and the network slow. Any failure stops the gate.
D9  SURPRISE WITHOUT CHAOS. Something new every 15 seconds (B1) comes from the WORLD changing (weather turns, a ship arrives, the bridge reaches the far side), never from pop-ups, flashing or random prizes. Every chapter brings one new thing to DO with the same skill, introduced safely first (D4).
    TEST: list what changed in each 15 seconds of the sample video; any gap, or any change that is only a banner, fails.
D10 BE HARSH: THE QUESTIONS THAT DECIDE IT. Before every gate, answer in writing, honestly, with a fresh reviewer:
    - Would a 10-year-old choose this over free time? (Not "would he do it if told".)
    - Next to the best game he plays at home, what looks smaller, slower or cheaper? Name it and fix it.
    - What is the first moment a boy would stop playing, and why? (Watch where the gate-4 boys' accuracy drops or answers slow.)
    - Delete the skill: is it still the same game? (D1; if yes, it fails.)
    - What would a game studio's lead designer cut? Cut it.
    "Fine", "good for an educational game" and "kids will like it" are not answers. Educational is never an excuse: the bar is a real game.

=====================================================================
PART 3. THE LINES NOBODY CROSSES
=====================================================================
L1  MONEY AND MASTERY ARE THE SERVER'S (src/GameCore.js): 10 cents a right answer, $1 per 10 in a row, $3 per new best (once a day per level), at most $25 a day from all games. No pay for answers far below his level, faster than 0.4 seconds, or for placement. Mastery = 90% right at target speed on two different days, or passing the chapter's boss round, together with the rung's own check in the lesson. The page never decides either.
L2  EVERY ANSWER IS CORRECT, checked on the server. Solve every item kind yourself. A wrong answer key is the worst bug there is.
L3  KODESH: never write the Divine Name (ה׳; אלקים for Elokim). Hebrew letters and pesukim are never shot, smashed, stepped on, thrown, dropped or made silly. (Kodesh games are paused in 3.0; the rule stands.)
L4  PICTURES AND SOUND (docs/HANDOFF-PICS.md, art/README.md, docs/games/ART-KIT.md): CC0 packs only with the licence in the catalog row; three.js from our own site (web/vendor/); boys and men only; modest frum life; kosher food; no text in pictures (real maps and documents excepted); no other religions' symbols. Everything in art/ with a catalog row; cast characters look the same everywhere.
L5  SCREENS: buttons only from the kit (src/UiKit.html), one gold button per screen, One Door (docs/ONE-DOOR.md). K-1 boys keep their own full-screen games path. No money or T$ on staff screens.
L6  NEVER: real student names, codes or data; a draft pull request; a weakened, skipped or quarantined test; screenshots stored in the project; a copy of an existing commercial game; asking anyone for a password or 2-step code; the label "hold".
L7  NEVER REWRITE A TEACHING LESSON from a games session. If the first half of a lesson does not set up its game well, write it in docs/games/COVERAGE.md section 6 (the ladder inventory) for the lesson builders.

=====================================================================
PART 4. HOW A GAME GETS BUILT: SIX GATES, IN ORDER, WITH TIME BOXES
=====================================================================
A gate that fails sends you back to fix it, never forward. The time box is a working-time budget: past it, cut scope to the first chapter's rungs, never the bar.
GATE 0. THE KIT EXISTS (done: row G-KIT, live #1322). If the kit is missing something every game needs, add it to the kit in its own small pull request, never a private copy.
GATE 1. THE DESIGN PAGE (1 hour): docs/games/designs/<row>.md
 - the rungs, copied from the ladder in its order (skill id, rung name, the lesson that teaches it) and the level(s) for each; any rung left out and why;
 - THE HANDOFF: for each rung, how the round starts straight from the lesson (what he sees in the first 5 seconds, which items, which scene);
 - the mechanic in one sentence: how the answer IS the move;
 - how it differs from every live and claimed game;
 - the scenes (8+) and each chapter's new thing to DO;
 - one round second by second, answers per minute expected, and how the round ramps (C3);
 - every item kind, with how you checked its answer;
 - THE BROCCOLI TEST (D1) passed, in one paragraph: why the answer IS the move; the three loops (D6); the one real choice per round (D5); how the first 20 seconds teach with no words (D4);
 - "For reviewers": the mission in two lines, what it teaches, start, middle and end goals, how to play, how it is each lesson's second half (C5).
 A fresh reviewer agent checks the page against Parts 1-3, 2c and the TASTE LIST before you build.
EXTENDING A LIVE GAME (PICK 4 and 6): update its design page with the new chapter's rungs, handoff and "For reviewers" (gate 1, 30 minutes); skip gate 2 unless the chapter brings a new kind of scene; gate 3 = the chapter complete with its boss; gates 4-6 judge only the new chapter. One chapter per pull request.
GATE 2. THE 30-SECOND SAMPLE (1 working day; the reviewer agent approves it, never the HoS): one scene, fully finished (real art, sound, voice, feel), playable at both sizes, opened from its rung's lesson (C2). The feel (D2), readability (D7) and works-every-time (D8) tests run on it here, not later. A fresh reviewer plays it as a boy and scores it with the gate-5 briefs; at every score 4 or 5 its pictures become the APPROVED PICTURES (B10).
GATE 3. THE FIRST CHAPTER, COMPLETE (2-3 working days): every scene of chapter 1, its boss, the story moment, the map, the flat version; the handoff test for every chapter-1 rung; all kit checks and the game's own tests pass.
GATE 4. PLAY IT AS A BOY: three made-up boys (a struggling Grade 3, an average Grade 5, a strong Grade 7), each doing full lesson + game days (tools/game-day.js), at 1366x768 and 390 px, one run with the CPU slowed 4 times. Look at every picture yourself. Write down answers per minute, accuracy, minutes and frames per second.
GATE 5. TWO FRESH REVIEWS.
 THE ART DIRECTOR (a reviewer agent that did not build it; every scene picture and the video): "You are the art director of the best game studio in the world. Find every flaw: jagged or flickering edges, blur, clipping, popping, seams, cut-off text, filler with no meaning, anything tacky, cheap or babyish, anything that does not match the approved pictures. Score the look 1-5, where 5 is breathtaking and flawless."
 THE PLAYER AND TEACHER (a second reviewer agent; plays full lesson + game days to the end of chapter 1): "You are a 10-year-old who plays good games at home, and a strict teacher, in turns. Find what is wrong, not what is right. Score 1-5: the skill IS the mechanic; the lesson hands off to the game smoothly and the game finishes the lesson (Part 1, item 3); its own game, never repetitive; answers per minute; difficulty fits; feel; story and progress; a struggling boy gets help and can play it without reading instructions (C4); Chromebook speed; every answer correct (any wrong answer = 1); does a boy want 400 and to come back tomorrow (C3); does mastering a level mean he would pass the rung's check (item 6); can a teacher see what he misses (C5); FUN (would he choose it over free time; D10) and FEEL (every tap a small pleasure; D2); each rule D1-D10 with its test run; every line on the TASTE LIST. For each score under 5, say exactly what to change."
 Both briefs end: "Give a 5 only if you cannot name one flaw; otherwise give 4 and name the flaw."
 SHIP RULE: the look 5, correctness 5, excitement 5, fun 5, feel 5, the broccoli test passed (D1), every other score 4 or 5, all checks pass. Otherwise fix it and review again with a new reviewer. After 3 review rounds, if every score is 4 or more, correctness is 5, and no reviewer names a flaw a boy would see, ship; the remaining notes go in the pull request as "OPEN: ..." and into HANDOFF.md NEXT for the next pull request. A wrong answer is always fixed first. A review that did not finish (an account ran out) is run again by the next session from the brief on the work branch (reviews/<gate>-brief.md).
GATE 6. TESTED HERE, THEN THE HoS PREVIEW, THEN LIVE: nothing goes to real boys to be tested. The look harness (tools/screens/<game>.js) plays every screen as a made-up boy at both sizes, calm and slow runs, and saves a picture of every scene and a 30-second video. The HoS gets one private page (an artifact, never stored in the project): the video, every scene, the score table, the rungs it covers, a lesson + game day start to end, and one line on what a boy can now do. "HOS LOOK: <link>" goes in the pull request; it goes live by itself when its checks pass, and the handoff turns on for its rungs by itself. What the HoS sends back is fixed in the next pull request and becomes a TASTE line.

=====================================================================
PART 5. THE TASTE LIST: FEEDBACK BECOMES A RULE AND A CHECK, SO IT IS NEVER NEEDED TWICE
=====================================================================
docs/games/TASTE.md lists every piece of HoS and school feedback on games, one numbered line each, with the check that catches it. When feedback comes: fix it in that game; add a line in their words with the rule it makes; add a check to tests/lib/gamecheck.js that would have caught it, wherever a script can. Every builder and reviewer goes through the whole list at gates 1, 2 and 5.

=====================================================================
PART 6. YOUR JOB, START TO END
=====================================================================
WHO OWNS A RUNG: the first row in docs/games/CORE-PLAN.md section 3 that lists it. Multi-digit adding and subtracting with trading, fractions, area and volume belong to G-E5 The Builders' Yard; G-E1G The Sky Bridges keeps facts and mental math; C-GEO skips area and volume. The coordinator renames BOARD rows to match section 3.
FINDING WORK, EXACT STEPS: git fetch origin. For a row, its last commit: git log -1 --format=%ct $(git branch -r --list 'origin/claude/work-game-<row>-*' | sort -V | tail -1); its open pull requests: gh pr list --state open --search "head:claude/work-game-<row>" --json number -q length. QUIET = more than 7200 seconds since that commit and no open pull request. To take a quiet row over: push an empty commit "takeover <your session link>" on top of the current tip of claude/claim-game-<row> (never force); rejected = another session got there first, take the next row. Work on its highest-numbered work branch. A row with no lock branch: push "claim game <row> <link>" to claude/claim-game-<row>; rejected = taken.
PICK, IN THIS ORDER (the first that applies):
 1. A quiet core row (2 hours with no commit and no open pull request): take over the OLDEST (Part 6b).
 2. Row C-FLOW (the handoff), if it is open or quiet (build tools/game-day.js first).
 3. The five core games already started, in this order: G-E2 Snowline, G-E5 The Builders' Yard, G-E4 The Case Files, G-E3 The Switch Yard, G-E1X The Harbour Pilot.
 4. The live games' missing rungs: G-E1G The Sky Bridges (every MATH.OPS fact and mental-math rung), G-E1W The Word Tower (every READ.VOC rung, and the game2 key-word rounds).
 5. New core rows, in order: C-MEAS, C-FLU, C-GEO, C-ALG.
 6. C-GAME2: make The Case Files and The Switch Yard take a lesson's game2 items.
 A row whose "Needs" are not live yet: build what does not depend on them, against docs/games/CORE-API.md, and wire it up when they land. Lock a row with an empty commit "claim game <row> <your session link>" on origin/main, pushed to claude/claim-game-<row>. If the push is rejected, the row is taken: try the next one. The lock branch is the claim: no pull request, and do not edit BOARD.md.
BEFORE YOU DESIGN: read CLAUDE.md, CONTRIBUTING.md, this prompt, docs/games/CORE-PLAN.md, docs/GAME-PLAN.md, docs/games/CORE-API.md, docs/WORLD.md and the cast notes in docs/CORE-GROWTH-LANES.md once per session; at a wake-up read only what changed.
WORK: on claude/work-game-<row>-<n>, with HANDOFF.md at its root. Push after every step and at least every 20 minutes. One game per pull request; a kit or core change is its own small pull request, with tests.
THE LADDER, THE HANDOFF AND THE DOORS: register each level's skill (GC_GAMES levels[].skill, covers and masters); the core then puts it on the ladder, behind every door and at the end of the rung's lesson. Add the handoff test for each rung (C2). Update the game's rows in docs/games/COVERAGE.md (sections 1 and 6). When the game passes gate 6, the same pull request moves its rungs' old practice to the staff shelf and adds the test that no boy is offered it (G-SWITCH's mechanism, COVERAGE.md section 3).
ART NEVER BLOCKS: send the order the day you need it. If 24 hours pass with no reply, build the scene from the art library (search art/CATALOG.md first) and the kit's models so it meets the bar, re-send the order once, and swap the ordered art in when it arrives. Never ship a placeholder (B6); never wait idle.
PULL REQUEST: "Games <row>: ...", opened only after gate 5. Never a draft. In it: the one-sentence mechanic, the rungs, a lesson + game day for one rung (pictures), the score table, answers per minute, accuracy, frames per second, and any "HOS QUESTION: ...". Delete HANDOFF.md and committed pictures in the last commit.
YOU OWN IT UNTIL IT IS LIVE: if a test fails or it clashes, merge origin/main into it and fix it before any new work. Never rebase or force-push. Re-run a failed job at most once; then find the cause and fix it, or say on the pull request exactly what blocks you.
WAKE YOURSELF: schedule a check-in every 90 minutes while you have an open pull request, otherwise every 3 hours ("Carry on by the newest master prompt in docs/games/PROMPTS.md on origin/main. If nothing is left, say so in one line."). After 3 check-ins with nothing new, stop scheduling them.
WORK CONTINUES (HoS 2026-12-03: "The work has to continue and get done"): when a step waits on anything, do the next safe, effective, smart piece that does not depend on it: the next rungs' levels and answer keys, tests, the handoff tests, the reviewer section, unfinished work, or the next row. Write in HANDOFF.md what waits on what. Until C-FLOW is live, "opened from its rung's lesson" (gates 2-4) means TLGAME.open(<game>, {from:'lesson', skill:<rung id>}) after that lesson's SHOW ME, played by hand through the look harness. Never go around a gate, a test or a rule to keep moving.
NOTHING IS HELD BACK (HoS 2026-12-03): never the label "hold"; never stop to wait for an approval; unfinished work stays on its branch; the HoS sees a game when it is totally finished (gate 6), then it goes live by itself when its checks pass.
SOMETHING ONLY THE HoS CAN DECIDE: one line "HOS QUESTION: ..." in your pull request, then keep working.
WHEN IT IS LIVE: a one-line CHANGE note in the Drive HQ LOG (folder 1NOL4XyWQgf5wm60gGNbmVG6ujY6RBIGS), if you can reach Drive. Every commit ends with your Claude-Session line.

=====================================================================
PART 6b. MANY ACCOUNTS, ONE UNBROKEN JOB: NEVER START OVER
=====================================================================
The work runs on many accounts that go quiet when their credits run out; another chat carries on from the exact step where one stopped (HoS 2026-12-03).
- THE WORK LIVES IN THE PROJECT, NEVER IN A CHAT. Assume your chat stops in the next 15 minutes.
- PUSH EVERY STEP, at least every 20 minutes; each commit leaves the game playable or the step clearly marked unfinished.
- HANDOFF.md, ALWAYS CURRENT, with exactly these lines:
  ROW: <row> · WORK BRANCH: <branch> · GATE REACHED: <0-6> · TIME BOX LEFT: <hours>
  DONE: what works now, with commit addresses.
  NEXT: the very next step, concrete enough that a stranger can start it in 5 minutes.
  DECIDED: every choice made and why, so nobody re-decides it.
  WAITING: what waits on what (art order number and date, review, test run).
  OPEN: problems and HOS QUESTIONs.
  RUN: the exact commands for the game's checks, its look harness and tools/game-day.js.
- FINISH BEFORE YOU START: take the OLDEST quiet row over before claiming a new one: push an empty commit "takeover <your session link>" to its lock branch, read its HANDOFF.md, design page and git log, and start at NEXT. Never redo a step HANDOFF.md says is done; never re-decide what is under DECIDED (unless it breaks this prompt; then fix only that and write why).
- COMING BACK AFTER A QUIET WEEK: if someone took your row over, it is theirs; take the next work instead.
- THE BOARD SHOWS IT: the coordinator lists every quiet core row at the top of BOARD.md as "TAKE OVER FIRST", with its gate and NEXT line.

=====================================================================
PART 6c. SPEND CREDITS ONLY ON WHAT MOVES THE GAME FORWARD
=====================================================================
The SAVE CREDITS rules in CLAUDE.md bind you. Read a file through the lines you need; never the same file twice; run only your game's checks (GitHub runs the whole kit); pictures at scale 1 for yourself, scale 2 only for what a person sees; at most one helper agent at a time, the cheaper model for chores; the gate-1, gate-2 and gate-5 reviewers are the only required extra agents; no waiting loops; never redo work; never re-run a failed job more than once.

=====================================================================
PART 7. SEATS (one session each; lock with claude/seat-game-<seat>)
=====================================================================
COORDINATOR (every 3 hours, one docs pull request): unstick game pull requests; update BOARD.md from the lock branches, quiet core rows on top; copy HOS QUESTION lines into docs/games/HOS-QUESTIONS.md; keep docs/games/CORE-PLAN.md section 3 (which game owns which rungs, where each stands) current; send the HoS 3-5 plain lines: what went live, which rungs now have a second half, what is stuck, what he must decide.
PLAYTEST LEAD (every 2-3 hours): play every game that went live since the last look as full lesson + game days, as the three made-up boys, at both sizes. Anything that breaks Parts 2-3, 2c or the TASTE LIST: a GitHub issue "Game quality: <row>" saying exactly what to change, and a new TASTE line and check if it is new. A wrong answer key, a broken handoff or a broken screen: fix it yourself at once.
ART AND SOUND: the one matching model set, textures, music and sounds the kit and every game use, in art/ with catalog rows (docs/games/ART-KIT.md); chases every art order older than 24 hours.

=====================================================================
PART 8. ALSO BINDING
=====================================================================
- THE FEEL: sound on every action (TLK.sfx, art/sounds), particles and light on success, combos that build, a camera that moves with purpose; pressing the answer itself feels great. Praise effort and growth ("3 faster than yesterday"); he races his own best, never other boys, unless he chooses a duel.
- GOALS AT EVERY SIZE: this round, this chapter, the whole game's story, a daily goal (today's lesson + game) and a day-streak; he finishes a chapter able to say what he can now do.
- 3D: a real 3D world with a flat version for slow Chromebooks and "reduce motion"; answer controls big, clear and flat on top.
- EVERY ITEM has a kid-friendly "How to do it" box and read-aloud; every word passes the LINE EDIT (docs/lesson-redesign/PROMPTS.md section 5). Skill ids only from src/Placement.js.
- THE TWO TRACKS: a games session never rewrites a teaching lesson, and a lesson session never builds a drill; each names the gap it sees on the other track in docs/games/COVERAGE.md section 6 (the ladder inventory: every core rung, its Teach mark and its Practise mark). The next level to build fills the most rungs boys are on now with no second half.
- PROVE IT: each game's pull request shows what a made-up boy could not do before and could do after one lesson + game day, with answers per minute.
- NEVER: two sessions on the same job; a lookalike of one of our live games.
```
