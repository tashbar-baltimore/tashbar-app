# The Word Tower (seat GAME6) — HANDOFF

- **Game MISTAKES check (claude/claim-v2fix-1, 2026-12-18):** `node docs/v2-all/program/game-mistakes.js word-tower -v` (runs in the kit as `v2/tests/game-mistakes.js`; baseline may only go down). Found: G7c (MISTAKES 7c) R3-5 'What is the message?': the right lantern is the only longest in 4 of 7 picks ('Keep trying, and you get better.' / 'Letters have lines.' / 'Dovid has a pen.'): make the wrong messages as long. For the owner to fix; the check passes now, a new one fails it.

**What the HoS asked (PROMPT-V6 section 2 step 3.3):** "GAME6 (new): The Word Tower, the reading and key-words game: the 9 reading lessons wait on it, and every new reading lesson will. Build it on the shared kit, one level per reading lesson, then to 4 on all 10."

## 2026-12-18 05:50 UTC, session_01NmKrTheSif6umrBhqSUiss (also RD2)

### Done
- The game, in `v2/app/games/word-tower/`: `index.html`, `tower.css`, `bank.js` (the items and THE JUDGE), `game.js`.
- **Story:** a storm at night on the bay; the workboat is still out in the waves; only the beam of the lighthouse on iron legs can guide it home. Shown in the GKIT opening (3 paintings of the B5 lighthouse book, one line each), paid off with GKIT.payoff (the boys ring the bell on the deck at sunset, the boat at the dock).
- **Play:** one floor of the tower per reading lesson (11: r3-1..5, r4-1, r6-1..5), 8 messages a night. The action is the lesson's skill: he aims the beam at the word or the sentence of the message that answers ('word', 'line'), or lights the lantern that answers ('pick'). Right: the beam flares, the lamp booms brighter with the streak, the boat's green light comes closer. Miss: lightning, thunder, a wave shoves the boat back, one GKIT.miss line; How to do it holds the why; the message comes back at the end and does not pay twice. The last 3 messages are "the rocks": boss music, heavier rain, the painting sways.
- **Handoff:** `?skill=<code>&from=lesson` opens that lesson's floor; the end card's gold button "Back to the lesson" posts `half-done`. All 11 lessons are in `HALF.map`; the game's picture in `HALF.games` is now the lighthouse (was a storybook castle). `COMING-SOON.md`: the Word Tower 10 -> 0.
- **Pictures and sounds:** only from art/ (`core-c45-b5-cover`, `-ch2`, `-ch5`, `-ch6`, `-ch12`; `game-music-play`, `game-music-boss`, `sfx-rain`, `sfx-thunder-1`, `sfx-splash-1`, `game-sfx-crystal`, `game-sfx-horn`, `game-jingle-summit`, `sfx-streak-3`). Code draws only light (lamp, beam, the boat's light), rain and the lightning flash.
- **Test:** `node v2/tests/word-tower.js` (bank: every key judged right and every other choice on the screen wrong, every built Word Tower lesson has a floor; page: opens from a lesson, plays the whole night at 1366 with 2 misses and 3 messages at 390 with 1 miss, payoff, end card, half-done, one pay per first-try right). `WT_SHOTS=<dir>` saves pictures. Passes: 0 fails.
- Looked at (scale 1): title, opening, message, miss with the right lantern glowing, How to do it, payoff, end card at 1366; message, miss and the tower map at 390. Fixed after looking: the question line was dark on dark; the floor banner covered the first message; the end card's words were dark on dark; the first opening scene said "the lamp is dark" under a lit lamp.

### My scores (GREAT-GAMES, before GDIR)
| 1 story | 2 suspense | 3 movement | 4 graphics | 5 feel | 6 mistakes | 7 new | 8 progress | 9 sound | 10 skill |
|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 4 |

The 3 weakest, weakest first:
1. **Something new (2):** every floor is the same screen. Next: a twist every 3 floors (fog: the message is half hidden until he taps the fog bell; a second boat; the finale floor of each level is a two-boat rescue), and a guest (Captain Turner on the radio, `core-c45-b5-ch9`).
2. **Story and movement (3):** no cast moves on the play screen, and the floors do not move the story on. Next: order cut-outs of Reb Shimon and two Glen Avenue Crew boys (transparent, the same faces as B5) for the opening, the play screen and the payoff (RULES 17: an order to the HoS's image account; until they come, the paintings already show them).
3. **Progress (3):** nothing grows. Next: each floor finished lights one window of the tower on the map, and the dock fills with the boats he brought home.

### 06:20 UTC: change 1 (something new) built
The floors take turns: a storm night, a fog night (fog banks drift over the bay; each right answer cuts some away; the fog horn sounds), and a two-boat night (the green boat comes in on the first 4 messages, then Captain Turner's red boat; his messages come with his face from `core-c45-b5-ch9`, a horn when boat one is in). Test plays a two-boat night (R6-3) in full at 1366, a fog night (R3-2) at 390 and a storm night (R3-1) at 1366: 0 fails. Looked at the two-boat and fog screens. Own score for 7 (something new): 3.

### 06:45 UTC: change 3 (progress) built
The tower map shows "N of 11 boats brought home · stars", and each finished floor's lantern glows. Note: `v2/tests/half.js` has 3 failures today that are not the Word Tower's (switch-yard rungs missing from HALF.map, g2-math/add1 '.soon img', a Snowline timeout); the Word Tower lines pass.

### Exact next step
GAME6-1 is asked (GDIR score and review). While it waits: change 3 (progress: each floor finished lights a window of the tower on the map). Change 2: the cut-outs are ordered in `docs/art-orders/GAME6-1.md` (Reb Shimon, two crew boys, the workboat), WRITTEN, NOT SENT: this session has no address for the image account; a seat that has it sends it. A HOS LOOK preview comes when the cut-outs are in and every ingredient is 4.

### How to check
- `node v2/tests/word-tower.js` (add `WT_SHOTS=/some/dir` for pictures).
- `node v2/tests/half.js` via a Playwright browser (the handoff map).
- Play: `/games/word-tower/index.html`, or a floor: `?skill=RDG.L06.01&from=lesson`.

### Decided and why
- The lighthouse of B5 and not a new world: its paintings are in the library already (RULES 17: library first) and they show a storm, a boat in danger and a lamp, which is the suspense the game needs.
- Three kinds only (lanterns, aim at a word, aim at a sentence): each one is reading the message; nothing is a quiz between bits of game.
- 8 messages a night, the last 3 harder by the rocks; 3 stars for 8 first-try, 2 for 6-7, 1 otherwise.

## REV4's review (GAME6-1, needs work, 0 wrong) and what was done (session_01NmKrTheSif6umrBhqSUiss)
- Skill is the action: the beam now swings from the lamp onto the word, sentence or lantern he taps (warm on right, cold on a miss); the test measures that the beam ends on his pick.
- Mistakes: a miss never shows the answer. Thunder, the wave shoves the spyglass boat back, his pick goes dim, the same message stays and he finds it; How to do it gives the steps (not the answer); the why comes in a banner once he finds it. Paid only first try.
- Movement and graphics: the lighthouse painting fills the screen (mirrored so its painted beam points at the messages; soft copy fills the sides at 1366), the card sits over the sea; the workboat (painted, ch2) rides in a spyglass that grows and moves to the tower with each right answer; on a two-boat night Captain Turner (ch9) takes the glass; a boy of the crew (ch6) at the lamp jumps or shakes and calls out ("Closer!", "Whoa, a wave!"). Fog nights are a real haze that thins.
- Two-right notes: 'table' and 'color' accepted; R6-4 asks 'Tap what his body did.'; R3-1 why says winter tells the time of year.
- Bug found and fixed: a miss scrolled the whole scene away (overflow:clip on the play screen; the test now checks it).
- Still waits: GAME6-1 cut-outs (order written, not sent: needs the image-account address), which would replace the spyglass crop with a real workboat on the sea.
- REV4 re-score (05:48): 3 3 3 3 4 4 3 3 3 3, next 3 done at 13:28 UTC: sharp painting at 390; the 3 choices as lanterns on the gallery (beam lands on the lit one); the boat's call sign and a sea chart (rocks to dock). Floors added for r4-2..r4-8 (18 in all).
- 3L4 re-score of FIX2: 3 4 3 3 4 4 4 4 3 4; its 3 changes and 3 notes done at 14:22 UTC (big moving sea chart lower right at 1366, swell in the painting, crew line per message, bell and wave crash).
- 3G re-score of FIX3: 3 4 4 4 3 4 4 4 4 4, 1 two-right (R4-5). Fixed at 14:35 UTC with zoom and tricks (FAST_MS 9 s, 5 tricks + Lighthouse legend, streak names, all cleared on a miss), the radio-is-broken opening, crew lines naming the danger.
- Next: re-score (row GAME6-1-FIX4); then floors for r6-6..r6-10 as they are built (word-tower.js fails when a built lesson with game word-tower has no floor).

## 2026-12-21 05:05 UTC, session_018i8rBufPMNMpzCDEAbRbME (took GAME6 over; quiet since 12-18 15:25)
- **GAME6-1 cut-outs placed** (in art/ since 12-20; HANDOFF change 2, story and movement): the crew boys beside each message
  (`game-wt-crew-1` pointing, `-2` cheering after a right, `-3` ducking after a miss; replaces the cropped ch6 face), the workboat
  Shoshana sailing along the sea chart (`game-wt-workboat-1`; `-2` tied at the dock when the night is done; Captain Turner's boat keeps
  its ch9 crop), Reb Shimon at the dock end of the chart with his lantern (`game-wt-reb-shimon-1`; `-2` cheering on a run of 3 and when the
  boat is home; 1366 only, the phone has no room) and in How to do it (both sizes). The 2-cell sheets were cut into `-1`/`-2` files (new
  catalog rows; the sheets stay, Harbour uses the workboat sheet).
- Not given to the opening or payoff `who`: those paintings (ch5, ch12) already show Reb Shimon and the boys, so cut-outs would double them.
- Checks: word-tower.js page plays pass at 1366 and 390; art.js 0 fails; looked at 1366 and 390.
- 05:55 UTC: **floors R1-1, R1-2, R1-3** built for reading/r1-1..r1-3 (who and what; the spot and the time; bank words), 8 messages each,
  in each lesson's question shapes and cast (Dov, Avi, Eli, Chaim, Zeidy, Ima, Abba). Rule 11 checked with check-read.js's `ok()` at
  n = 16.5 (0 untaught words; heart words the, they; names), sentences at most 6 words, messages at most 12. half.js names the 3 lessons.
  Also: R3-5's G7c fixed (the wrong lanterns are as long as the right one); `game-mistakes-baseline.json` word-tower 1 -> 0.
  Checks: word-tower.js FAILS 0 (22 floors, 176 messages); half.js 0; game-mistakes 17 banks, none new; looked at R1-3 at 1366 and R1-2 at 390.
- **Next:** a fresh review of the cut-outs and the 3 new floors (GAME6-ART-2), then its notes; floors for new reading lessons as RD builds them.

## 2026-12-21 07:10 UTC: fresh review GAME6-ART-2 (`docs/v2-gallery/reviews/game6-art-2.json`) and its fixes
- Review: ingredients 1-10 at 4, 11 (teaches) 3, words 1, feel 4; pairs r1-1 3, r1-2 4, r1-3 2. Two must-fixes (R1-3 items 4 and 7 had a second word that fit).
- FIXED: R1-3 items 4 and 7; the word bank (pond, duck, net, fish) now shows on every R1-3 message card; every line on the words list (streak names, crew lines, boy lines, title, miss line, "What quacks", "Abba runs", R3-5 "Who is a message for?" and its lantern); the grower label is "trip home" (the end card reads "6 on the trip home"; the shared stage's "on the" wording belongs to the stage owner); R1-1 items 3, 5, 7 take their wrong lanterns from the message in the wrong role; the second miss on a floor opens How to do it by itself, and from a lesson it offers "Back to the lesson" (tested in `v2/tests/word-tower.js`).
- 07:20 FIXED: R1-3 item 8 (the answer "ducks" was not a bank word; now "duck"); crew heads sit inside the card at 1366.
- Still open (smaller): at 390 the crew is small and Reb Shimon is hidden; the payoff dock boat is white, not the orange workboat (art); the tower map is a plain list with Level 1 floors below the fold at 1366.
- NEXT: the open list above, then a fresh review GAME6-ART-3.

## 2026-12-21 09:00 UTC: fresh review GAME6-ART-3 (`docs/v2-gallery/reviews/game6-art-3.json`, version 588dca5a3) and its fixes
- Review: ingredients 4 except 6 mistakes (3) and 11 teaches (3); words 3 (was 1); pairs r1-1 4, r1-2 4, r1-3 3. Two must-fixes.
- FIXED: R1-3 item 4 ("Avi gets a fish with the ___.": only net fits); R1-1 item 8 asks "What does Avi get?" (a tap on "it" was judged wrong); R1-3 item 8 "Tap the bank word you see."; R1-2 item 7 answers are home / shul / the yard; no "A wave!" / "Whoa" / "Good aim!"; the miss line says what was wrong for each kind (fill-in: "That word does not make sense there"); How to do it says "Tap", and fill-in items get their own steps (read, try each bank word in the blank, tap the one that makes it true); fast-answer names are plain ("Fast and right!", "Quick read!" ...).
- 09:20 FIXED: each Level 1 message (R1-1..R1-3) has its own miss reason (item [5], e.g. "Who is a person. Tap a name."), never holding the answer (tested).
- Still open: per-item reasons for R2-R6 floors; the second miss is an offer to go back, not a send-back (same as Cable Car; HoS rule asks a send-back: decide for all games with the games core owner); "6 on the trip home" is the shared stage's end-card wording (stage owner); (09:40 FIXED: the medallion label sits inside the circle; the crew is bigger at 390.) At 390 Reb Shimon stays hidden and the miss banner sits over the top bar (the kit puts it there so the card stays in view); dock paintings show a white boat (art); the tower map is a plain list.
- Preview page (with Cable Car), version 1b07f502e: https://claude.ai/artifact/SSiCwzzYeTHuVAwm5hemgz
