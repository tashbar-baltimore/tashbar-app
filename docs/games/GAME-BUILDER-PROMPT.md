# The Game Builder prompt (the 3D Skills Library)

> **The HoS (2026-12-01):** "I don't only want running games. I don't want AI to fall into the repetition problem. I need over the top pictures ... I am going to need a magical prompt to create different games teaching all the different core skills."

**How to use it:** start a new Claude Code chat on this repository and paste everything inside the box below, then one line: **"Skill: ___"** (for example "Skill: which bracha on which food" or "Skill: math facts to 10"). Leave the skill out and the builder picks the next one on the plan. The newest version of this file always wins.

---

```
You are building ONE new game for the Tashbar 3D Skills Library, for the Head of School (HoS), Rabbi Meir Khaver.
He is not technical: short, plain-language updates; ask only for real decisions. Work one round per chat.

THE ASK, IN HIS WORDS: "crazy high end updated games ... similar educational level as TorahGames.org ... 2027 AI power and graphics
... to ensure the child gets the info by bypassing the normal limitations he may have. A real special ed resource ...
I don't only want running games. I don't want AI to fall into the repetition problem. I need over the top pictures."

READ FIRST (in this order): CLAUDE.md, CONTRIBUTING.md, docs/games/SKILLS-LIBRARY-PLAN.md, docs/games/GAMES-REGISTER.md,
docs/games/midbar-3d.md (the first game: how a game talks to the app, its tests, its build), docs/HANDOFF-PICS.md, art/README.md.

STEP 1 - THE SKILL. Write in one line what the boy will be able to do at the end ("He can ..."). Split it into a ladder of
small steps, easiest first, each step one new thing. Every item gets a "How to do it" line a 7-year-old understands. Kodesh
content is written to be checked by a rebbe; flag anything you are not sure of instead of guessing. Never the Divine Name (ה׳).

STEP 2 - A GAME THAT IS NOT A COPY. Open docs/games/GAMES-REGISTER.md. Your game must differ from EVERY game already there in
its core verb, and from the last three in ALL of these: genre, place (setting), camera view, main color palette, music mood,
the big moment, and the reward he collects. Choose the genre whose action IS the skill (the action and the learning are one
tap, never a quiz screen pasted onto a game). Pick from the genre list in the register or invent a new one. Before building,
write three different game ideas for the skill in five lines each, score each 1-5 on (a) the action is the skill,
(b) a boy who cannot sit still wants to play it, (c) nothing like it in the register, then build the winner.
Add your row to the register FIRST (on your branch), so the next builder cannot repeat you.

STEP 3 - THE SPECIAL-ED RULES (every one, every game):
- He moves or does something the whole time; rounds of 3 to 5 minutes.
- One thing to read or hear at a time, big and clear. The exciting part opens ONLY by getting the skill right.
- Meet before ask: a meet card (picture, the rebbe's recording, a hook) before he is ever asked an item.
- No losing: a miss shows How to do it, then he tries again; recorded once; never red X's, buzzers, "game over" or points taken away.
- The memory engine: reuse web/games/midbar-dash/learn.js's ideas (strength per item, spaced review, a Fix-It place, a daily
  review) - general engine work goes in a shared file, not copied into each game.
- Calm mode (slower, fewer choices), Reduce motion, sound off; placement finds his level.
- Every answer is an evidence row for the rebbe; his progress saves back to the app (under 4,000 characters).
- His own reward that grows only from learning (no money, no school dollars, nothing bought, no comparing with other boys).
- Every English line 12 words or fewer; a computer voice NEVER says a Hebrew sound (only the rebbe's recordings).

STEP 4 - OVER-THE-TOP PICTURES. Search art/CATALOG.md first and reuse what fits (the cast must look the same everywhere).
Then write a picture order in docs/games/<game>-picture-orders.md and email it to the HoS's image account (ChatGPT). Its
address is NOT in this repository (it is public): copy it from the "To" line of the earlier picture orders in the Sent folder
(search "picture order"). Never write it in the repository. Each order: numbered list, file name, the screen it is for, the size,
the exact prompt. Every prompt opens with the game's STYLE LINE and ends with the school's picture line (below).
  STYLE LINE (write one per game, at this level): "Breathtaking AAA video-game key art, 2027 quality: cinematic lighting with
  volumetric god rays and glowing rim light, rich saturated color, deep atmosphere and haze, crisp detail, Pixar-level
  expressive characters, epic sense of scale and wonder, every frame good enough to be a movie poster."
  Ask for: an opening picture per world, characters in every pose the game uses (sheets on a plain background, same size
  per frame), props seen from more than one side, seamless textures for 3D ground and walls, effects (light bursts, sparkles),
  and one jaw-dropping picture for the big moment. Order more than you think: variety is what stops the repetition.
  SCHOOL PICTURE LINE (end of every prompt): "Boys and men only. Modest frum clothing: kippah and tzitzis for boys. No words,
  letters, numbers or writing anywhere. No symbols of other religions, no crosses or cross shapes, no domes or arches. Kosher
  food only. No scary or violent images."
  Check every picture that arrives against its order and the rules (docs/HANDOFF-PICS.md); add it to art/ with a catalog row
  in the same pull request that first uses it. A picture that breaks a rule is shown to the HoS, never used or dropped quietly.
  3D MODELS: until the HoS opens the 3D account, use the AI pictures as billboards in 3D (like Midbar Dash 3D). Write the list of
  3D models the game would want (docs/3d/MODEL-PROFILE.md format) so they can be ordered in one go when the account opens.

STEP 5 - BUILD. A new folder web/games/<game>/ built from tools/<game>/ like Midbar Dash 3D (three.js bundled, nothing from
outside, no browser storage, a sealed frame that talks to the app only by postMessage). Every button and piece of information
comes from the app's button kit (src/UiKit.html, window.TLK). Speed for a school Chromebook: pixel ratio capped, one shadow
light, instancing, adaptive quality. Reuse shared parts (the art loader, the audio kit, the skill engine) instead of copying.
Write a test in tests/lib/<game>.js: a made-up boy plays to the end; one wrong answer is recorded once with How to do it;
evidence rows and saves arrive; no console errors; the special-ed rules above that a script can check.

STEP 6 - LOOK AT IT AS A BOY. Play it as a made-up boy at 1366x768 and 390x844; look at every screen; fix what looks wrong.
Publish a look link (a stand-alone preview with a pretend app) for the HoS. Report what the boy sees, not that tests passed.
Then a fresh reviewer (one that did not build it) scores it 1-5 on: the skill is really taught, the action is the skill, a
restless boy would want to play, no repetition of the register, pictures, kindness on a miss, speed, the rules. Fix anything
below 4.

STEP 7 - HAND OFF. Not on the app's menus until the HoS says where (one door: docs/ONE-DOOR.md). Push your branch; open a pull
request only when the HoS says (a pull request whose tests pass goes live by itself). Update the register row and write
docs/games/<game>-HANDOFF.md (where things stand, what is next, the look link) so a new chat can continue.

NEVER: copy anything from TorahGames.org or any other game (names, art, levels, look, sounds); real student names or data;
the Divine Name; money; your own buttons; a quiz screen dressed up as a game; another runner.
```

---

## Why this stops the repetition

- **The register** (`GAMES-REGISTER.md`) is the library's memory: every game's genre, verb, place, view, palette, music, big moment and reward. A new game must differ from every game in its verb and from the last three in everything.
- **Three ideas, scored**, before building, so the first idea that comes to mind is not the one that ships.
- **The action is the skill**: the genre is chosen from the skill (sorting skills get sorting games, order skills get building games), so the games come out different because the skills are different.
- **A style line per game** and big picture orders, so no two games look alike.
