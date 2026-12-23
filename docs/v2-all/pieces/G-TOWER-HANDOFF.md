# G-TOWER: The Word Tower upgrade (reading game half) + TOWER-CLUE

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

| Field | Value |
|---|---|
| Seat / session | G-TOWER, session_01T4M7XnxwNNWQ3U8iGRXqJ7 (claimed 2026-12-22 13:50 UTC; TOWER-CLUE taken over from B2 and RD-CORE, both quiet past two hours) |
| Lock branch | `claude/claim-g-tower`; work branch `claude/optimistic-heisenberg-c0cexu`, merged into `claude/v2-all` after every step |
| HoS ask (his words) | "Upgrade all games to be generally exciting, immersive, and replayable. Fast movement, academic decisions, humor, suspense, age-appropriate danger ... connect each skill to meaningful gameplay" (2026-12-22) |
| Files I own | `v2/app/games/word-tower/game.js`, `tower.css`; the TOWER-CLUE parts of `bank.js` (`clue`), `docs/v2-all/program/rr2tower.js` (+5 lines) |
| Not mine | lesson floors in `bank.js` (their lesson seats), `stage/*` (CHIZUK, GFX-KIT) |
| Look link (board preview, rebuilt every half hour from claude/v2-all) | https://tashbar-learning-v2--board-att1d7su.web.app/games/word-tower/index.html?skill=RDG.L03.01&from=lesson · two-boat night `?lv=R1-3` · fog night `?lv=R1-2` · Campout clue step `?skill=RDG.RR0044.L02&from=lesson` |

## Done
1. **TOWER-CLUE adopted** (COORD-ROUTE-6 patch, sha256 12b92ec29f33): when the lesson's proof is one sentence of a 3+ sentence message, he first aims the beam at the clue sentence, then lights the lantern. 87 messages on the 51 Review Room floors. `rr-bank.js` regenerated (also takes in the reviewed Review Room fixes made after 03:16).
2. **Campout twins** (T-0044): lantern and sunset rewritten to 3 sentences with a one-sentence proof (COORD's text); "chilly" kept, because it teaches the opposite-word clue with two proof sentences. `reading/t0044` regenerated: robot Done at 1366 and 390, rules met, mistakes 0.
3. **R7-3#5, R8-1#3, R8-5#4** (already red in `word-tower.js`): each message got a third sentence so "tap the sentence" is a real choice.
4. **The Run**: the Shoshana really sails the painting's sea from far out to Reb Shimon on his dock. Each message puts rocks on her way; a right answer lights the gap and she surges through it (spray off the rocks: a near miss); a miss: a harmless wave shoves her back (bump, bow spray; never laughing). The last 3 messages are the rocks: three rocks, bigger, a small shake. A gull rides along (two-frame flap); it gets splashed at the rocks, never him. Crew jokes only after a right answer. Two-boat night: the Shoshana waits at the dock, Captain Turner's boat sails in. Tricks now move the boat (wave leap) and the gull (loop). Spyglass and chart retired (the third lantern no longer hides behind the chart, COORD-ROUTE-6 note). Library art only: rock, gull, plank, workboat, Reb Shimon; code draws light and spray.

5. **Phone fit**: on a phone the painting slides up (at most 14%) so at least 92 px of sea stays free above the message card; a plank dock under Reb Shimon.
6. **Fresh review 1** (`docs/v2-gallery/reviews/word-tower-run-rev1.json`, a reviewer that did not write it): every MUST fixed (e750de7a9):
   phone clue floors re-fit the sea; a wrong clue greys that sentence and he reads again (second miss on the floor shows the clue and opens How to do it);
   the speaker works on clue messages; the rocks banner clears before the message is read and the fast clock starts; fact-page marks render
   (heading, bold, caption under a library picture: bullfrog, mallard, penguin) and are never spoken; "Mr." stays in its sentence; R8-4 #4-6 show
   both texts; T-0030 twins fit the pictures (seal page is now a penguin page); T-0044 lantern twin has no one-sentence clue step.
   SHOULDs done: rocks stay off Reb Shimon and the dock; "Tap it. Tap the sentence." gone; no double period before "It says"; the last answer says they are home.

## THE SAIL HOME (2026-12-22 18:45-19:20 UTC, session_015qUdtmnjpurHfVRvogAZGW, took the seat over: quiet since 14:55)
HoS ask (his words): "a real normal racing game, not a quiz with effects ... real continuous input and visible consequences ... fit the skill into the choices (the route, the lane, the boost)".
**Before:** the painting with a reading card; he tapped, and the boat moved by itself (DOM boat on the painting). **After (`sail.js`, one file, shared GFX kit):**
- He steers the Shoshana himself in a 3D night sea (held arrows / A D, the big arrow buttons, or a finger held on a side of the sea); a cross-wind that changes along the way keeps him steering; rocks on every stretch (a hit: a harmless bump and spray, she slows).
- Every message has a reef with three lantern gaps. A pick: the three lanterns are his answers; he steers into the gap of the one he chose and sails through (Up / the gold Go button; tapping the lantern on the card still works). A tap-the-word / sentence message: his tap lights the one safe gap; he steers through it; the dark gaps show their hidden rocks.
- Right: the lighthouse beam lights the gap, the sails fill (first try: a boost and a faster base speed for a streak), sparks. Wrong: that lantern goes out, a harmless wave pushes her back, lightning; the message stays and the judge/How to do it/second-miss flow is unchanged.
- No clock on his thinking: she slows and waits before the reef until he has answered; calm water there so the gap he chose holds. Reading fast and right means she never stops: his time home is shorter (best time per floor kept, "New best!").
- Changing sea: fog nights clear as he answers; the last 3 (the rocks): bigger rocks, stronger wind, lightning. Two-boat night: Captain Turner sails alongside and he can overtake him ("You passed Captain Turner!"). The lighthouse (the book cover painting) grows ahead; the dock, Reb Shimon and fireworks at the end; "Sail it again" on the end card, from a lesson too.
- Phone: the world is drawn in the strip above the card; the crew's line shows on the sea. Calm: no shake, bob, lightning; fewer drops. No WebGL or `?flat=1`: the painting night as before.
- Library only: models game-boat-3 / boat-2 / rock-2 / lantern-2, pictures cover, gull, plank, Reb Shimon; code draws light, rain and spray.
**Checks:** `node v2/tests/word-tower.js` 0 fails (full night at 1366 with 2 misses and one pick answered by steering; 3 messages at 390; the flat night). `game-mistakes.js word-tower`: clean. Frame rate **simulated only** (headless SwiftShader, quality 0): 34-41 fps; a real Chromebook reading is owed.
**Fresh review 1** (`docs/v2-gallery/reviews/word-tower-sail-rev1.json`): feel 3, steering 3, skill drives the choice 4, suspense 3, replay 3, clarity 3, rules 4; 0 wrong answers; its 3 MUSTs fixed (phone pad under the card; Go committing by wind drift; coach bar on the buttons) and 2 SHOULDs. Left SHOULDs: on tap messages the safe gap is random (could follow the answer's place); phone boat small.
**Next (exact):** a person look on the board link (`/games/word-tower/index.html?lv=R1-1`, `?lv=R2-5` two boats, `?lv=R1-2` fog) at both sizes; Chromebook FPS.

## Checks (local, a quick signal; GitHub's run and a person look are the gate)
- `node v2/tests/word-tower.js`: 0 fails (was 1).
- `node v2/tests/game-mistakes.js`: 1 fail, **not from this seat**: G7c R5-7 (the right choice is the only longest in 4 of 6), the floor RD5-BUILD added at 13:32 (session_01CJTs1fjDA4DPEqJgaU7aDy).
- Looked at as a boy at 1366x768 and 390x844: storm night with a miss, two-boat night, the rocks; 0 page errors.
- Frame rate, **simulated only** (headless SwiftShader, not a Chromebook): 34 fps, 95th-percentile frame 33 ms; the version before: 33 fps, 50 ms. A real Chromebook reading is still owed.
- Calm: `gk-still` stops the bob, shake, tricks and gull animation (checked); reduced motion too (CSS).

7. **Fresh review 2** (`docs/v2-gallery/reviews/word-tower-run-rev2.json`): feel 4, ingredients 4 (graphics 3), answers 2 (R2-3 "70"). All 5 MUSTs fixed at c34c93276:
   digits count; the rocks banner comes before the message (card and lanterns cleared); a cut story page keeps the person the question names;
   phone lanterns scroll into view after the clue step; whys have no ^ and never end on a comma. SHOULDs done: rocks in the water either side of
   her way; R8-2 #1 and R5-7 #6 wording.

## Next (exact)
1. Review-2 SHOULDs left: keep the third lantern above the fold (Grade 5-8 phone picks; R8-4 at 1366); after a clue miss, How to do it explains finding the clue;
   RR-0027 #7 and RR-0015 #6 name people the message does not show; check R6-6 #3 and R2-3 #7 for a second right answer. Then a short re-review of the 5 MUSTs.
2. Review-1 SHOULDs done at a084247a4: the 66 bare quiz items each got a message in the floor's story (the skill applied to it; written by a helper, read by G-TOWER);
   RR-0028 #7 cut to the paragraph with the proof (rr2tower: story pages over 70 words); "Find the clue." only with a clue step; R7-3 #5 "with his hands";
   phone boat bigger, rocks smaller. Left: the end card's "6 on the trip home" (the stage's fixed phrase "N on the <label>"); the payoff painting shows
   a different boat (needs art); more of the 1366 screen for the Run. Review 2 done (item 7).
3. A real Chromebook FPS reading (Dot).
4. T-0030 lesson (RD-CORE's player rd-room.js): its twin stories that name "the picture" show the page's picture (a bird feeder), not the frog/duck/penguin. The game shows the right library picture (rr2tower CAPPIC); the lesson could take `twin.pic` the same way.

## Waiting on
- Person look at both sizes on the look link (MONDAY rule 2).

## G-TOWER pass 3 (2026-12-23 14:08-14:24 UTC, session_011zsETGENyZkiAU3QYzCzpR, took the seat over: quiet since 12-22 19:21)
Played it as a boy first (real speed, R2-5 two boats, 1366, a picture a second): the reading is right, but the sea was a dim, far-off strip: the boat about 55 px, the reef like pebbles on the horizon, the card did all the work. Review 1 had feel / steering / suspense / replay at 3.
**Changed (sail.js, tower.css only; banks and right/wrong untouched):**
- **Closer, lower chase camera** (3.0 up, 6.6 behind, was 4.1 / 9.2): the boat is about twice as big, the reef reads as real rocks across his way, the gap he steers into is close and clear.
- **Speed you can feel:** a foam wake off the stern that grows with her speed (pooled particles, fewer on quality 0); the view widens up to 9 degrees while the sails are full or she is fast (Calm: no change).
- **Near misses:** a free rock he only just steers past sprays and cheers ("Close one!", "Just missed it!", "Nice steering!", ...) and gives a small push, so dodging is a thrill, not only a penalty.
- Phone: the timer no longer wraps ("1.5 / s").
**Checks:** `word-tower.js` FAILS 0 (OKS 4); robot played R2-5 at 1366 and R1-2 at 390 with steering, 0 page errors; pictures looked at. **Frame rate, simulated only** (headless SwiftShader, 1366, R2-5, 45 s, two runs each): before median 28 / 27 (p10 22), after 31 / 30 (p10 23): no slowdown. A real Chromebook reading is still owed (Dot).
- **Lanterns, a replay goal** (game.js end card, tower.css): bronze / silver / gold lanterns per floor, kept in localStorage `wt-medal`. Reading right comes first: a lantern needs 2+ stars, gold needs all 8 right the first time; time goals grow with the floor's words (gold = 5.5 s x 8 + words / 2.5; silver words / 1.4: Grade 2 R2-5 gold 82 s, Grade 8 R8-2 gold 101 s). The card names the next goal; a boy with 1 star is told how to light his first lantern (never a penalty). The tower map shows the lantern earned beside each floor's stars. Played to the end at 1366 (R2-5 gold, R8-2 gold) and 390 with 2 misses (R3-1 silver), 0 page errors.
**Next (exact):** (1) a fresh reviewer plays it (not this session) on the board link `/games/word-tower/index.html?lv=R2-5`, `?lv=R1-2` (fog), at both sizes; (2) ideas not done: on tap messages put the safe gap where the answer sits; Chromebook FPS. Base v2-all 95f2203c3.

## G-TOWER pass 4: review + fix of the QA findings (2026-12-23 from about 21:56 UTC, session_01JPKZXDSYPw7HZBdZUg2t7c, took the seat over: quiet since 14:24 UTC)
| Field | Value |
|---|---|
| Seat / session | G-TOWER, session_01JPKZXDSYPw7HZBdZUg2t7c (built none of Word Tower) |
| Lock / work branch | `claude/claim-g-tower-5`; work on `claude/festive-wright-71rmhk-tower` (worktree of `claude/v2-all`), merged into `claude/v2-all` after each step |
| Base commit | `011b920b4` (claude/v2-all) |
| HoS ask (Meir via COORD, 12-23) | QA saw: generic help does not teach evidence selection; navigation phase / forward control unclear; keyboard focus during feedback; mission vs mastery counter confusing. GAMES-2-REBUILD: learning-driven play, no quiz skin; Pause; both sizes, wrong / idle / pause. |
| Files I own | `v2/app/games/word-tower/game.js`, `sail.js`, `tower.css` |
| Not mine | banks (`bank.js` floors, `rr-bank.js`), `stage/*`, `game-kit.js` |

**Seen in a real play (R3-4, 1366, before the fix):**
1. How to do it shows the same 3 lines for every message ("Read the question first. Read each sentence. Tap the sentence that answers it.") under "I think they are happy. Tap the reason.": it never shows *how* to tell which sentence is the proof.
2. On a "tap the sentence" message the ▲ button is grey and holding ▲ / Up does nothing; after a right tap the boat sails through by itself. On a pick the hint offers three ways at once ("Steer ... Then ▲ ... Or tap it here."). He cannot tell what phase he is in or what moves the boat.
3. On a miss the box gets focus, but Tab leaves it and lands on the *right answer* behind it; How to do it leaves focus on the button under it; after a right answer focus stays on a disabled lantern, then drops to the page.
4. Four counters at once: "trip home 0 of 8", "Message 1 of 8", the clock, "in a row"; the end card then talks about stars and "read right the first time", which no counter showed. No Pause at all (GAMES-2-REBUILD: one obvious Pause).

**BUILT 2026-12-23, merged at d37f2c0c0 (game.js, sail.js, tower.css; banks untouched):**
1. **Finding the sentence that shows it is taught, not listed.** How to do it on a sentence or lantern message (and the second miss, and a missed clue) is now "Watch me find it": a worked example on *another* message (one he already read tonight, else the closest floor with the same kind of question: reason, cause, lesson ...; never one still to come tonight). Each sentence is lit in turn: "Does this one show it? No." ✗ ... "Yes!" ✓, then the message's own reason, then (lantern messages) "The lantern that says the same: ...", then "Your turn. Check each sentence the same way." Buttons: Show me again / My turn. Back on his message the sea says "Check each sentence. Does this one show it?" and a wrong tap says "Does that one show it? No. Check the next one." A word message and a fill-in keep their own steps.
2. **One phase line on the sea, right above the sail buttons:** "Tap the sentence that shows it." / "Tap your lantern. Or steer to it and press ▲." / "First tap the clue ..." → after a right answer "The gap is lit! Hold ▲ to sail faster." (holding ▲ now gives 1.4x, was 1.15x, and the button grows) → on a miss "Read it again. Then try again." The ▲ is gold only when it does something (steer-and-Go on a lantern message, or faster after the gap is lit). The card's second set of steering words is gone.
3. **Keyboard:** focus goes into every feedback box (miss bar, worked example, pause) and Tab stays in it; closing it gives focus back to the first choice of the same message; each new message focuses its first choice; 1-9 pick the choice in that place; P pauses, Escape resumes.
4. **Counters, named apart:** the HUD tray fills only on a first-try right answer, so it is labelled **"first try"** (was "trip home"); the mission is the line under it, **"⛵ 2 of 8 messages home"** (on phones too), "By the rocks: n to go" at the end. The end card says "⛵ All 8 messages home." under the stage's "7 on the first try", with the star key "★★★ all 8 right the first time · ★★ 6 or 7 · ★ fewer".
5. **Pause** (GAMES-2-REBUILD universal features): a Pause button on the sea (P key, and leaving the tab): the boat, the clock and his input stop, a full cover hides the message, music and speech stop; Keep going / Escape goes on from the same message; the break never counts as reading time (no medal or trick gain).

**Checks (local, quick signal; GitHub's run, a fresh reviewer and a person on a real Chromebook are the gate):**
- `node v2/tests/word-tower.js` FAILS 0 (OKS 4), with new checks: Tab stays in the miss box; How to do it works an example with exactly one ✓; P stops the clock and holds the focus, Escape returns to the same message. Each new check was forced to fail once to prove it runs.
- `node v2/tests/game-mistakes.js` FAILS 0.
- Played as a boy (scripted keyboard, real time, not the robot speed): R3-4 at 1366x768 and R5-3 at 390x844 (touch), the whole night each: right, a wrong lantern by key, Tab in the miss box, the worked example to the end, My turn, a right answer after it, Hold ▲, 8 s idle (the boat waits at the reef, the clock runs, no penalty), Pause 3 s (clock 40.8 → 40.8 at 1366, 39.0 → 39.0 at 390), Escape, the end card. 0 page errors. Pictures looked at: message, right, miss, example (4 frames), my turn, paused, end, at both sizes.
- Frame rate: not re-measured (two DOM lines added, no 3D change); a real Chromebook reading is still owed.

**Look (board link, rebuilt from claude/v2-all every half hour):** `/games/word-tower/index.html?lv=R3-4` (reason / what he thinks), `?lv=R5-3` (cause), `?lv=RR-0030` (clue steps).
**Next (exact):** a fresh reviewer (not this session) plays 5+ minutes at both sizes on that link: does the worked example teach a boy who missed how to pick the proof sentence; is the phase line enough; anything a keyboard-only boy cannot do. Then a real Chromebook FPS reading. Left SHOULDs from earlier passes still open (on tap messages the safe gap could follow the answer's place).

### Pass 4 fresh review 1 and fixes (2026-12-23, fixes merged at c96ff4c68, 22:40 UTC)
**Fresh review** (`docs/v2-gallery/reviews/word-tower-pass4-rev1.json`, a helper that did not build it; 14 min real time; R3-4, R5-3, RR-0030; 1366 mouse + keyboard only, 390 touch; d37f2c0c0): teaches_evidence 3, phase 3, forward 4, keyboard 3, counters 3, pause 4, feel 4, words 1, rules 3; 1 wrong answer; 4 MUSTs.
**Fixed (all re-played by this session, not yet re-checked by another):**
- M1 the "^" in the example's reason: cleaned (RR-0030 now "It says: A duck swims.").
- M2 an example for another skill: an example now comes only from the same floor (same skill) or another floor with the same kind of question (reason, cause, lesson ...), and only if its answer is one of its sentences; otherwise How to do it gives the plain steps, now "Read each sentence. Ask: does this one show it? Tap the one that does."
- M3 the end-of-trip screen: Next has the focus (Enter goes on), Tab stays on it, P does not open Pause there; the end card focuses its gold button.
- M4 after help on a lantern message the line now says "Find the sentence that shows it. Then tap the lantern that says the same." and a coached miss says "That lantern does not say what the message shows."
- Wrong answer R5-3 #1 (bank.js, one item; the reviewer found "A big snow fell." was also a cause): now "It was a cold night. Reb Mendel could not get out. Snow buried his steps." key "Snow buried his steps."
- SHOULDs done: S1 each No says "It does not answer the question."; S2 the phone bubble sits above the phase line; S6 focus back after a wrong clue tap; S7 "Tap the lantern with the answer."; S9 "They are home!" after the last message; S11 the example's lantern shows before "Your turn"; the phone phase line wraps inside the screen.
**Checks:** word-tower.js FAILS 0 (the worked-example check accepts the plain steps when no same-skill example exists), game-mistakes.js FAILS 0; replays RR-0030 1366, R5-3 390, R3-4 1366: 0 page errors.
**Open (not this seat's files or a decision):** S3 the phone tray has no "first try" label (stage.js, CHIZUK/GFX-KIT owners); S4/S5 "By the rocks: n to go" and the end card's stars + lanterns + seconds (kept: the rocks are the suspense section; one award system is a design call for the next owner); S7 bank wording "Follow it back", "Tap the cause of knowing every answer" (R5-3 floor, reading seat); S8 RR-0030 caption questions answerable by looks (italic line; reading seat); S10 the example's timer vs read-aloud length (needs a run with speech on).
**Next (exact):** a short re-check of M1-M4 by a session that did not build them (repros in the review JSON), then a real Chromebook FPS reading.
