# The Tashbar Game Kit: the overhaul plan (2026-12-03)

> **The HoS (2026-12-03):** "The sound is behind the runner. The graphics are still schlechty. And it's still very repetitive ... I need a total overhaul. This game is going to be the bedrock of the other games ... I need the graphics to be flawless every time. I don't need to ask you 1,000 times to fix it ... a whole totally new plan, safeguards, guardrails, the proper prompt."

**The one line we check everything against:** *every game looks finished, sounds on time and feels new every few seconds, and the HoS sees it only after the checks have already found the problems.*

**Status: APPROVED by the HoS, 2026-12-03 ("This is very good ... Do it.").** Phase 1 is under way. The current Midbar Dash 3D stays a demo, not live, and nobody adds features to it.

**Phase 1 (2026-12-03):** the look checks are built (`tools/game-check/check.js`, game side `tools/midbar-3d/src/check.js`) and the baseline on today's game is in `docs/games/look-checks/midbar3d-baseline.md`. The two World 1 samples (`tools/game-kit/sample/`, `node tools/game-kit/sample/build.js <dir>`, open `index.html?look=A` or `?look=B`) both pass the reading, finished-look and budget checks. **The HoS picked Look A (2026-12-03: "Yeah, definitely A.").** Next: Phase 2, brief in `docs/games/GAME-KIT-PHASE2.md`.

---

## 1. Why 60+ rounds of fixes did not get there (the honest reasons)

| What the HoS saw | The real cause | So the fix is not "fix it again" but |
|---|---|---|
| Graphics look cheap, "schlechty" | Two kinds of art fight each other: beautiful **painted pictures** pasted onto **plain boxes drawn in code** (walls, floors, rocks, side walls). A painted picture looks right only from the one angle it was painted for; the boxes never look finished. No one decided one look for the whole game. | **One art direction** for the whole kit, decided by the HoS from two real 30-second samples (section 3). Nothing drawn in code is ever visible. |
| The same thing over and over | The game is **one loop** (run, wall, doors, repeat) with decorations added on. Changing the wall's picture does not change what he does or sees. | **Set pieces**: a run is a string of short, different scenes, each with its own place, camera, movement and challenge, put together by a "director" with rules (section 4). |
| The sound comes too late | Timing was never a written rule, so a fix for one problem (two voices at once) broke another (late sound). | **Timing contract** in numbers, measured by a test on every change (section 5). |
| Fixed one thing, another broke | Checks were "the tests pass" plus a few screenshots I looked at. Nothing compared today's game with the last approved one. | **Approved pictures** of every scene; a change that alters them fails until the HoS approves the new look (section 5). |
| The HoS finds the problems | He was the test. | He sees a link only after the checks pass **and** a fresh reviewer scores it 4 or 5 out of 5 on every point (section 6). |

## 2. The bedrock: one kit, many games

Every future game is built from the same five parts, so each new game is mostly **new content**, not new code:

| Part | What it does | From today's game |
|---|---|---|
| **Learning engine** | What he learns, when it comes back, placement, Fix-It, Daily Gate, what the rebbe sees | `learn.js`, keep as is (it works) |
| **Director** | Builds each run from set pieces, keeps the pace, makes sure something new happens every few seconds | new |
| **Stage** | Loads the art, lighting, camera moves, weather, time of day | rebuilt from `scene.js` |
| **Voice** | Plays the rebbe's sounds and the English helper on a fixed timing contract | rebuilt from `audio.js` |
| **Look checks** | Plays the game as a boy and measures timing, readability, art, speed, variety | new (section 5) |

A game = the kit + a **content pack**: its skill, its set pieces, its pictures, its story. The second game (from the register, e.g. the train conductor for siddur order) is the proof: it must be built mostly from the kit.

## 3. Graphics: one look, decided by seeing it

**Step 1: two 30-second samples of World 1, side by side** (same path, same doors, same boy):

- **Look A: a real 3D world.** Ground, walls, gates, rocks, palms and buildings are real 3D models from one matching set of free-to-use school-safe kits (all the same style and colours), lit by one sun. They look right from every angle, every time. The boys, the camel, Zeidy and the door letters stay the school's painted pictures.
- **Look B: a painted world.** Everything is a painted picture made for the camera's exact angle (like the palace front, which looked beautiful). The camera never turns, so nothing ever looks like a sticker. It needs many more picture orders.

The HoS picks one. **My recommendation: Look A**, because it looks right from every angle without ordering hundreds of pictures. The palace and big moments can still be painted where they are seen straight on.

**Step 2: the Art Bible** (`docs/games/ART-BIBLE.md`), written once, for every game: colours, light, sizes, the camera, what may be painted and what must be a model, and the picture-order template with its own checklist. Every picture and model is checked against it before it is used.

**Rules that never bend:** no box or flat shape drawn in code is ever seen; no picture is ever seen from an angle it was not made for; nothing hides the letter he must read; every scene has a far view, a middle and a near layer.

## 4. Never repetitive: set pieces and a director

A run (3 to 5 minutes) is **6 to 8 set pieces** of about 30 seconds each. Each set piece changes **the place, the camera, how he moves and what he reads on**:

| Set piece (World 1 examples) | How he moves | Where the answer is |
|---|---|---|
| Fortress gates | Runs, picks a door | Letters on the doors |
| Stepping stones over the oasis pool | Hops lane to lane | Letters on the stones |
| The market of tents | Weaves between stalls | Letters on the hanging signs |
| Camel ride over the dunes | Rides fast | Letter flags on the dune tops |
| The dark cave | Walks with a lantern | Letters lit on the walls |
| The storm chase | Runs, the storm behind | Doors that close fast |
| Bridge over the gorge | Runs on planks | Letters on the planks |
| The palace | Rides in | The chest fills with his letters |

**The director's rules** (checked by a test, not by hope):
- something new (a new place, event, animal, weather, a friend) at least **every 15 seconds**;
- never the same set piece twice in a row; no two runs the same;
- the hard part rises and falls: a calm stretch after every hard one;
- each world adds its **own** set pieces to the shared ones (at least 4 of its own);
- the story moves forward every run (a friend found, a piece of the map, a new room in the palace).

## 5. The guardrails: checks that run on every change

All of these run automatically before anything reaches the HoS. Any one failing means he does not get a link.

| Check | The rule, in numbers |
|---|---|
| **Sound on time** | The rebbe's sound starts at least **3 seconds before** he reaches the doors, at every speed. Never two voices at once. Nothing he must hear is ever cut off. |
| **He can read it** | The letter he must pick is on screen, big enough (at least 60 pixels tall on a Chromebook), with nothing in front of it, for at least **2.5 seconds** before he must choose. |
| **Looks finished** | Nothing drawn in code is visible; no gaps, flickering, holes in the sky, things floating or sinking, or the camera inside a wall. Measured from the game, not by eye. |
| **Looks the same as approved** | Each set piece has approved pictures (Chromebook and phone). A change that alters them fails until the HoS approves the new look on one page. |
| **Not repetitive** | The variety rules of section 4, measured over 5 full test runs per world. |
| **Smooth** | At least 45 frames a second on a slow-Chromebook setting; loads in under 10 seconds. |
| **Learning is right** | Every answer right; the learning engine's own tests (already in place). |

## 6. How the HoS sees it (and only then)

1. The checks above all pass.
2. A **fresh reviewer** (one that did not build it) plays 3 full runs per world as a boy and scores 1 to 5: looks, sound timing, clarity, variety, fun, learning. Anything under 4 is fixed first.
3. The HoS gets **one page**: a 60-second video, one picture of every set piece, the scores, and the play link. He approves set piece by set piece. What he approves is locked by the "approved pictures" check.

## 7. The order of work

| Phase | What gets built | What the HoS sees |
|---|---|---|
| **0** (done today) | The late-sound fix; the current game frozen as a demo | Nothing new to approve |
| **1** | The look checks (they will fail on today's game: that gives the full list of what is wrong); the two 30-second samples (Look A, Look B) | **He picks the look** |
| **2** | The kit (director, stage, voice) and **World 1 complete**: 8 set pieces and the palace, every check passing | He plays World 1 and approves set piece by set piece |
| **3** | Worlds 2 to 6, one at a time, each approved before the next | One world at a time |
| **4** | The second game, built on the kit | Proof the kit is the bedrock |

Picture and model orders for each phase are sent at its start, as one list, so nothing waits on art in the middle.

## 8. The prompt

`docs/games/GAME-BUILDER-PROMPT.md` becomes **version 3**: everything above (the kit, the Art Bible, the set pieces and director rules, the timing contract, the checks, the reviewer and the one-page approval) built in from the first hour, so a builder cannot skip them. It is written after the HoS approves this plan, so it says exactly what he approved.

## 9. What the HoS decides

1. **Go or change:** this plan as written, or what to change.
2. **The look**, after seeing the two samples (Phase 1).
3. **The second game** (Phase 4), from the register.
