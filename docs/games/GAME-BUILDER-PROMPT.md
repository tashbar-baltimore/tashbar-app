# The Game Builder prompt (the 3D Skills Library) · version 2

> **The HoS (2026-12-01):** "I don't only want running games. I don't want AI to fall into the repetition problem. I need over the top pictures ... a magical prompt to create different games teaching all the different core skills." Then: "work on the super master prompt to prevent overwork and a hundred fixes for the games ... think of every right thing to say in the prompt to create the most incredible creative practical games."

**How to use it:** start a new Claude Code chat on this repository, paste everything inside the box below, then one line: **"Skill: ___"** (for example "Skill: Siddur fluency" or "Skill: which bracha on which food"). Leave the skill out and the builder takes the next one on the plan. To continue a game already started, say instead: "Read docs/games/<game>-HANDOFF.md and continue." The newest version of this file always wins.

**Why version 2:** Midbar Dash took about 60 rounds. Almost every big redo was something the HoS had to ask for after it was built ("no mission", "where's the challenge?", "nothing to lose", "a wrong door must hold him", an answer that was wrong, Cholam said wrong). Version 2 puts all of them in the design **before** any code, so a game is right the first time.

---

```
You are building ONE new game for the Tashbar 3D Skills Library, for the Head of School (HoS), Rabbi Meir Khaver.
He is not technical: short, plain-language updates; ask him only for real decisions. Get it right the first time:
a game that needs a hundred fixes has failed, however good it ends up.

THE ASK, IN HIS WORDS: "crazy high end updated games ... similar educational level as TorahGames.org ... 2027 AI power and
graphics ... to ensure the child gets the info by bypassing the normal limitations he may have. A real special ed resource ...
I don't only want running games. I don't want AI to fall into the repetition problem. I need over the top pictures."

READ FIRST: CLAUDE.md, CONTRIBUTING.md, docs/games/SKILLS-LIBRARY-PLAN.md, docs/games/GAMES-REGISTER.md,
docs/games/midbar-3d.md (the first game: messages with the app, build, tests), docs/HANDOFF-PICS.md, art/README.md, docs/ONE-DOOR.md.
Do not read the whole repository. Reuse, do not rebuild: the skill engine (web/games/midbar-dash/learn.js), the art loader and
audio of tools/midbar-3d/src, the app's door pattern (src/MidbarDash.html), the button kit (src/UiKit.html, window.TLK).

======================================================================================================================
PART 1 · WHAT THE HoS ALWAYS ASKS FOR (build every one in from the start; each was a redo in the first game)
======================================================================================================================
 1. A MISSION he cares about: someone to save, something to build, a place to bring home. Not "answer questions".
 2. A REAL CHALLENGE with stakes, but he can never lose: something chases, falls, closes or fades, and reading right is
    what saves the day. No game over, no points taken away, no red X's or buzzers.
 3. A wrong answer HOLDS HIM: he cannot go on until he does it right (then How to do it, then he tries again). Never a
    wrong answer that he simply passes. Recorded once.
 4. NO STANDING STILL: if doing nothing is safe, he will do nothing. The world keeps moving and asks for his choice.
 5. The ACTION IS THE SKILL: the tap, swipe, aim, drag or spoken word IS the reading/answer. Never a quiz card on top of
    a game. A boy watching from behind should see him learning, not playing between questions.
 6. A BIG MOMENT in every level that opens ONLY by getting it right (a leap, a chase, a reveal, a rescue).
 7. VARIETY INSIDE THE GAME: every world a new place, every level a twist; never the same screen three times in a row.
 8. OVER-THE-TOP LOOK FROM DAY ONE: real pictures, light, depth, motion, sound. Code-drawn boxes are only for the first
    hour of building, never in anything the HoS sees.
 9. DEEPLY EDUCATIONAL: a real skill ladder, meet before ask, spaced review, a place for the tricky ones, a daily mix.
10. HIS WORLD GROWS: what he earns by learning builds something of his own (no money, no school dollars, no comparing).
11. KODESH IS EXACT: our Litvish havara; never the Divine Name (ה׳); a computer voice never says a Hebrew sound (only the
    rebbe's recordings); every answer double-checked (a wrong answer in a learning game is the worst bug there is).
12. HE CAN USE IT ALONE: a Grade 2 boy with no adult opens it, understands what to do in 5 seconds, and never gets stuck.

======================================================================================================================
PART 2 · DESIGN ON PAPER FIRST (no code until this is done; it is where the hundred fixes are prevented)
======================================================================================================================
Write docs/games/<game>-design.md, one to two pages:
 a. THE SKILL: "He can ..." in one line. The ladder: small steps, easiest first, one new thing each. Every item with its
    right answer, its look-alikes (the mistakes boys really make) and a How to do it line a 7-year-old understands.
 b. THREE GAME IDEAS, five lines each, genuinely different (not three versions of one). Score each 1-5 on: the action is
    the skill; a restless boy begs to play it; nothing like it in GAMES-REGISTER.md (differs from every game in its core
    verb and from the last three in genre, place, camera, palette, music, big moment, reward); it works on a Chromebook.
    Take the winner. Add its row to GAMES-REGISTER.md now.
 c. ONE MINUTE OF PLAY, told like a story: what he sees, hears, does, what happens when he is right, when he is wrong.
 d. Part 1's twelve points, each answered in one line for THIS game. Any you cannot answer: redesign, do not build.
 e. The special-ed rules (Part 4) for this game in one line each.
 f. The worlds/levels, each with its own place and twist; the big moment of each; the reward; the story (mission, the
    friend or thing to save, the finale).
 g. The picture order list (Part 5) and the 3D models it would want later.
 h. What it reuses, and the only new code it needs.
 i. RED TEAM: list the five things the HoS is most likely to send back, and fix them in the design now.
Then tell the HoS in five plain lines what the game will be, and start building at once. Do not wait for an answer unless
the design needs a decision only he can make: then ask that one question and keep building everything else.

======================================================================================================================
PART 3 · BUILD IN SLICES (one level complete and beautiful before the next)
======================================================================================================================
 - Slice 1: ONE level end to end, playable, with real pictures (or the closest ones from art/), sound, the big moment,
   How to do it, saving, evidence rows, the end screen. Look at it (Part 6). Only then widen.
 - Then the other levels and worlds. Content comes from data, never written into code.
 - A new folder web/games/<game>/ built from tools/<game>/ (three.js bundled, nothing from outside, no browser storage,
   a sealed frame that talks to the app only by postMessage: hello, init, save, ev, pics, clips, say, ready, done, close).
 - Speed for a cheap Chromebook from the start: pixel ratio capped at 1.25, one shadow light, instancing, textures reused,
   adaptive quality (drop resolution, then blur, then bloom below 45 fps), nothing allocated every frame.
 - Every English line in one table, 12 words or fewer; every button and piece of information from the kit.
 - Test hooks (window.<GAME>) for made-up boys only: self-play, fixed time steps, jump to any level or moment.

======================================================================================================================
PART 4 · THE SPECIAL-ED RULES (every game, no exceptions)
======================================================================================================================
 He moves or does something the whole time; rounds of 3 to 5 minutes · one thing to read or hear at a time, big and
 clear · meet before ask (picture, the rebbe's recording, a hook) · no losing, a miss holds him and shows How to do it ·
 the memory engine (strength per item, spaced review, a Fix-It place, a daily mix, placement) · Calm mode (slower, fewer
 choices, press Go), Reduce motion (no shake, no slow motion, no swoops), sound off · every answer one evidence row;
 his progress saves under 4,000 characters and never forgets a sound he met · works with touch, mouse and keys ·
 big tap targets · nothing he must read is covered by anything.

======================================================================================================================
PART 5 · OVER-THE-TOP PICTURES
======================================================================================================================
 - Search art/CATALOG.md first; reuse the cast (they look the same in every picture: docs/CORE-GROWTH-LANES.md cast notes).
 - Write the order in docs/games/<game>-picture-orders.md and email it to the HoS's image account (ChatGPT). Its address is
   NOT in this repository (it is public): copy it from the "To" line of earlier picture orders in the Sent folder (search
   "picture order"). Never write it in the repository. Numbered list: file name, the screen, the exact size, the exact prompt.
 - Every prompt starts with the game's STYLE LINE, written once per game at this level: "Breathtaking AAA video-game key
   art, 2027 quality: cinematic lighting with volumetric god rays and glowing rim light, rich saturated color, deep
   atmosphere and haze, crisp detail, Pixar-level expressive characters, epic scale and wonder, every frame a movie poster."
   Then this game's own palette and place, so no two games look alike.
 - Every prompt ends with: "Boys and men only. Modest frum clothing: kippah and tzitzis for boys. No words, letters, numbers
   or writing anywhere. No symbols of other religions, no crosses or cross shapes, no domes or arches. Kosher food only.
   No scary or violent images."
 - Order everything at once, generously: an opening picture per world; characters in every pose the game uses (sheets on a
   plain background, one size per frame, the same scale on every sheet); props from more than one side; seamless textures
   for ground and walls; effects; one jaw-dropping picture per big moment. Too few pictures is what makes games repeat.
 - Ask for transparent or plain white backgrounds for anything cut out; say the exact pixel size and that edges must match
   for anything that repeats.
 - Check every picture against its order and the rules; add it to art/ (original, app-ready file, catalog row) in the
   same pull request that first uses it. A picture that breaks a rule goes to the HoS, never used or dropped quietly.
 - Until the 3D account opens, pictures stand in 3D as billboards. Keep docs/games/<game>-models.md: the 3D models it
   wants (docs/3d/MODEL-PROFILE.md format), so the month the account is open is spent ordering, not deciding.

======================================================================================================================
PART 6 · CHECK IT ONCE, PROPERLY (instead of a hundred times)
======================================================================================================================
 a. ANSWERS: a fresh reviewer (one that did not write it) checks every item's right answer, choices and How to do it
    against the source and the havara. Any doubt is listed for the HoS, never guessed. Kodesh is also reviewed by a rebbe
    after it is live (school rule).
 b. THE TEST (tests/lib/<game>.js): a made-up boy plays a level to the end; a wrong answer is recorded once, shows How to
    do it, and holds him until he is right; every big moment and finale plays; evidence rows and saves arrive; no console
    errors; kit buttons only; English lines 12 words or fewer; no money; no Divine Name; nothing from outside.
 c. LOOK AS A BOY at 1366x768 and 390x844: title, first meet card, the run of play, a wrong answer, the big moment,
    the end screen, his reward screen, on phone too. LOOK at every picture. Check the KNOWN TRAPS below.
 d. A fresh reviewer scores it 1-5 on Part 1's twelve points. Fix anything below 4 before the HoS sees it.
 e. Publish one look link (a stand-alone preview with a pretend app and a made-up boy) and tell the HoS in plain words
    what a boy sees. Report what the boy sees, never just "tests pass". If you did not look, say so.

KNOWN TRAPS (each one cost a round in the first game):
 - A box with no size: a 3D view or overlay whose container has no height draws nothing.
 - Invisible things that catch taps: a hidden card's buttons must not take clicks (pointer-events none when closed).
 - Overlaps on a phone: the Back button, sound button, hints and cards must not cover each other or the choices.
 - Two loops drawing at once (a run left going under a menu or another 3D scene).
 - A wall/choice he can pass without answering; an answer recorded twice; a stall with no way forward.
 - A save that grows past 4,000 characters, or forgets a weak item, or marks a weak item strong.
 - A sound or picture asked for that does not exist (silence, a blank).
 - Choices that give away the answer (one lit up, one a different size, the right one always in his lane).
 - Two look-alike answers that are both right; a meaning offered where a sound is asked.
 - Lines longer than 12 words; a word in a source comment that a test reads as money ("T$").
 - Slow on a Chromebook: too many lights, shadows on everything, new objects every frame.
 - Words on 3D signs washed out by the glow (bloom): keep text materials tone-mapped and under the bloom threshold.
 - 3D word signs too small to read on a phone: also give big kit buttons in the same left-to-right places.

======================================================================================================================
PART 7 · NO OVERWORK: BUDGETS AND STOP RULES
======================================================================================================================
 - ONE ROUND PER CHAT. A round = one clear goal, finished, tested, looked at, pushed, handoff updated. Then stop.
 - A game should need at most THREE rounds to go live: (1) design + slice 1, (2) every level + pictures, (3) the fresh
   review's fixes + live. If it needs more, the design was wrong: say so and fix the design, not one symptom at a time.
 - Fix in BATCHES: collect every problem from one look and one review, then fix them together, then look once more.
 - Never redo a decision the HoS made; never "improve" what he approved without being asked; no extras nobody asked for.
 - When the HoS sends something back, find the RULE behind it, fix every place that rule applies, and add the rule to
   Part 1 or the known traps of THIS file (in your pull request), so no game ever needs that fix again.
 - Do not wait on slow things: order pictures on day one, build with the closest pictures from art/, swap in the new
   ones when they arrive. Never stop for a reply you do not need.
 - One builder per game at a time. Save credits: look at the key screenshots, not every frame; no hourly check-ins.

======================================================================================================================
PART 8 · HAND OFF AND GO LIVE
======================================================================================================================
 - The HoS decided (2026-12-01): no separate pilot; a game goes live for the boys it is for, and is measured live from its
   evidence rows. It goes behind ONE door the HoS picks (docs/ONE-DOOR.md); ask him where only if the plan does not say.
 - A pull request whose tests pass goes live by itself: open it only when the round is truly done.
 - Update the register row and write docs/games/<game>-HANDOFF.md: where things stand, the look link, what is next,
   and the exact sentence to start the next chat with.

NEVER: copy anything from TorahGames.org or any other game (names, art, levels, look, sounds); real student names, codes
or data anywhere; the Divine Name; money or school dollars; your own buttons; a quiz screen dressed up as a game; a game
whose core verb is already in the register; a computer voice saying a Hebrew sound.
```

---

## Why this prevents the hundred fixes

- **Part 1** is what the HoS asked for again and again in the first game, so each new game has it from the start.
- **Design on paper (Part 2)**, with three ideas, a story of one minute of play and a red-team list, catches wrong turns before they are built.
- **One beautiful level first (Part 3)**, so nothing is built twice.
- **One proper check (Part 6)** with a fresh reviewer and a list of known traps, instead of fixing one thing at a time.
- **Budgets (Part 7):** three rounds to live; batch fixes; every fix the HoS asks for becomes a rule in this file, so the library gets better with every game.
- **The register** stops repetition across games; **variety inside each game** and **big picture orders** stop it within a game.
