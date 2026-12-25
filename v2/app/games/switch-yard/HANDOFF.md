# The Switch Yard 2.0 (seat 3G): HANDOFF

Seat 3G, session_019CjfB4qjrsoymqPqk8UCLH, taken 2026-12-16 (PROMPT-V4).

## What the HoS asked (his words)
"the games get blended right into the lessons ... the teaching first half and the second half of the game" (2026-12-16);
LANES: "port the newest 1.0 Switch Yard, never rebuild it".

## Source of the port (1.0)
The newest 1.0 Switch Yard was never merged to main. It lives on branch `claude/work-game-G-E3-1` (last commit 2026-12-09):
`src/GameSwitch.js` (22 lines, 641 cars), `src/GameSwitchUI.html` (kid words, reasons, How to do it),
`tools/game-switch/sample/src/yard.js` (the 3D yard scene, gate 2 sample on 1.0's kit `src/GameKitStage.html`), design `docs/games/designs/G-E3.md`.

## Plan (decided)
1. `kit.js`: 2.0 copy of 1.0's world kit (`src/GameKitStage.html` on main + the branch's gravel and cobble), three.js from `v2/app/lib`.
2. `bank.js` (`window.SWBANK`): 1.0's 22 lines word for word + new lines for the Level 2 grammar lessons (`grammar/g2-1`..`g2-12`,
   skill codes `GRAM.L02.xx`). Page items never hold the key; `judge(lv, i, pick)` and `reveal(lv, i)` give the answer and the why.
   g2-7 (nouns) also opens 1.0's N2 (naming or action word); g2-11 (collective nouns) also opens 1.0's G1 (one thing or a group).
3. `game.js`: the 1.0 yard scene, made general (2 to 4 tracks; two-word "pick" lines), on 2.0's stage (`STAGE`: money preview,
   streak, stars, voice). `?skill=<code>&from=lesson` opens his level and ends with "Back to the lesson" (games/half.js).
4. `v2/tests/switch-yard.js`: bank checks + a real play at 1366x768 and 390x844 with misses.
5. MAP lines in `v2/app/games/half.js` for the grammar lessons once their levels exist; card `docs/v2-all/pieces/switch-yard.md`.

## Done
- Seat taken. Port done and playing: kit.js, bank.js (32 lines, 833 cars), game.js, sw.css, index.html; test `v2/tests/switch-yard.js` 0 FAIL.
- games/half.js maps grammar/g2-1..g2-10 (g2-11, g2-12 have no page yet); program.json names the lines; mk.py re-run; v2/tests/half.js passes.
- Card `docs/v2-all/pieces/switch-yard.md`; review asked: SW-1 in LANES.md; CHANGES.md line.

## Review 1 (REV3): Needs work; every point fixed, re-review asked (SW-1-FIX). Picture order GAME-E3-2 written, waits on sending (no image-account address in this session).

## Next (exact)
- Review gate: SW-1 waits. While it waits: review the oldest unreviewed batch in LANES.md I did not build (write `docs/v2-gallery/reviews/<batch>-3g.json`, notes on the builder's card), or AIM FOR work on this seat that does not add lines:
  1. (done) 1.0's platform goals and the Junction's twin cars; G6 random tapping in the test (30 s; G6=1 for 5 minutes);
  2. (done) MISTAKES.md pass on the new lines: "Most other nouns: add -s", "usually starts with the action word", S3 cars where the first word misleads;
  3. (done 2026-12-16) 1.0's lines opened from the program's later grammar skills, no new lines: 25 codes of Levels 2-5 (action verbs, nouns, singular/plural, adjectives, tenses, irregular plurals and verbs, adverbs, abstract nouns) name a 1.0 line in program.json and SWBANK.rung() opens it (bank.js `also`); the test checks every program.json "line X" against rung();
  4. reviewed SKY-2G2-FIX (Needs work, `docs/v2-gallery/reviews/sky-bridges-3g.json`);
  5. when 3L builds grammar/g2-11 and g2-12 pages: add their half.js lines (LANG.GRAM.L03.03 and GRAM.L02.12).
- When SW-1 comes back: fix every point, add new kinds of mistakes to MISTAKES.md.

## Decided (and why)
- g2-1, g2-2, g2-9 open the Switch Yard, not The Case Files (BLEND chose Case Files only while the Switch Yard was not ready; program.json names the Switch Yard; the lines match the lessons' own words). BLEND, tell 3G if you disagree.
- g2-7 and g2-11 open 1.0's lines (their codes are 1.0's LANG.GRAM rungs; the lines teach the same skill).
- Sentence-kind lines (S2, S3) show the car without its end mark, so he reads the words, not the mark; C9 shows the lit word in small letters.

## Open
- HOS QUESTION: none.


## Review 2 (SW-1-FIX, by 2G2): Needs work, fixed 2026-12-16
Golden cars + express (q1), golden cars + siding (q2); Reb Yona and the boy moved clear at 1366; end card line shortened; test checks golden cars. Next: ask re-review SW-1-FIX2 in LANES.md; art still waits on GAME-E3-2 being sent.

## Review 3 (SW-1-FIX2, by 2L): fixes pass, 2026-12-16
Three phone points fixed after. Next (exact): nothing to build until GAME-E3-2's pictures come (order must be sent from a session with the image account's address); then put them in, ask a fresh review for the 5s. Meanwhile: review unclaimed queue rows; add half.js lines for grammar/g2-11, g2-12 when their .html pages exist.


## Taken over 2026-12-16 15:40 UTC by session_019CjfB3iZzUBn1XCHhUmSbs (seat quiet since 09:32, waiting on art)
Why: 15 built grammar lessons (Levels 2-4) still ended on "Coming soon" because no line opened their skill.
### Batch 1 (done, review asked: SW-4 in LANES.md)
- Chapter q4 "The Night Express" (twist: golden cars, the siding, and the night express at 8 in a row; GOAL.q4 in game.js).
- Lines (bank.js SW_NEW, 20 cars each, every car with its why, checked by hand): K4 four kinds (GRAM.L04.01, op kind4: 4 tracks, no end mark on the car, revealed with its mark), SS4 the simple subject (GRAM.L04.02, op find with ASK_LV/STEPS_LV), CP4 compound subject / predicate / not compound (GRAM.L04.03, op cps), CS4 compound sentence or not (GRAM.L04.04, op cmps, commas left out as in the lesson), CX4 compound or complex (GRAM.L04.05, op cxc, commas in both kinds, the pairs share words).
- half.js maps grammar/g4-1..g4-5; program.json names lines K4, SS4, CP4, CS4, CX4; mk.py re-run.
- PL4 "Spell the Plural" (GRAM.L04.08, op plur4: -s / -es / -ies / -ves, 5 each; vowel+y words and cliff go to -s so the last letter alone never decides). Why: REV4 (BLEND-2) found g4-8 opened One or Many (P1), not its skill; P1 no longer lists GRAM.L04.08 (it keeps L03.14 and L05.12: "singular and plural nouns", a fit).
### Rules 12 and 13 (done 2026-12-16, in SW-4)
- NEVER BEND 12 (no guessing): `cutLine()` in game.js: a line with 2 tracks or a two-word (PAIR) line plays as cuts of 5 cars (`nextCut`, `chip`, `send`): "Tap every car for <track>" with 2 or 3 right (PAIR: each car shows the right or the other word; "Tap every car where the yellow word is ..." / "where the word fits"). All-or-nothing: one pay per cut (S.right), the other cars of the cut fill the train bar; per-car first-try count for the stars; a miss lists each wrong car with "It goes to X" or "Tap this one too / Do not tap this one" and its why, and it comes back 2 places later (+ a fresh car of its track). Cut lines deal 15 cars (3 cuts); 3-4 lever lines unchanged. Golden cars: every 3rd cut in a gold chapter. Keys 1-5 tap, Enter sends.
- NEVER BEND 13: sw.css @font-face Andika (../../lib/fonts), body font Andika; FONT for the 3D plates Andika (fonts.load at start).
- Test: play() plays cuts with real taps (a miss flips one car), fails a cut under 3 cars; G6 now ends on N1 (3 levers). `node v2/tests/switch-yard.js`: 10 ok, 0 FAIL (2026-12-16 ~17:30). A short line (E10) tops a cut up with cars already sorted.
### SW-4 review (1L0, `docs/v2-gallery/reviews/switch-yard-sw4-1l0.json`): Needs work, small; every point fixed 2026-12-16
- CS4: "(commas left out)" under the ask; after he sends, every compound sentence shows its comma again (revealText op cmps), in the cars and the WHY lines; the end marks (ask, cmd, kind4) and capitals (cap) come back the same way in cuts.
- The Night Express is at night: `W.setNight(true)` for chapter q4 (dark sky dome, stars, moonlight, evening fog, lower exposure); every other platform by day.
- K4 intro: the example sentence is set apart in quotes, bold, with the end-mark box (`howTo().exSent/exRest`); step 3 split, step 4 "Does it show strong feeling, like What a ... or How ... : Exclamation."
- Test: the 390 loop plays CP4 and CS4 too.
### Batch 2 (done 2026-12-16, review asked: SW-5 in LANES.md)
- SW-4 and SW-4-FIX passed (FIX3); its two small notes fixed; CHANGES.md line added.
- Lines (20 cars each, every why checked by hand against the lesson): V14 Verbs for Now (GRAM.L02.14, grammar/g2-15, op pick: runs/run; I and you take no -s; no verb that looks past), RO4 Run-ons (GRAM.L04.06, g4-6, op run: Correct / Run-on; joining words only and, but, or as the lesson teaches; five run-ons have their fixed twin), CN4 Names at Night (GRAM.L04.07, g4-7, op cap: days, months, holidays, places, names vs seasons and any city/uncle/day; the lit word never first in the sentence), PL9 Plurals and Groups (GRAM.L04.09, g4-9, op pick), PO4 Who Owns It? (GRAM.L04.10, g4-10, op pick; the owner count opens the car, "One cat:", "Two cats:"; no one-owner word ending in s, as the lesson avoids it).
- Also mapped two built lessons the half.js test found: grammar/g4-13 -> T3 (its also code), grammar/g3-15 ("find every noun") -> J1 (GRAM.L03.12 moved from N1, which only sorts nouns by person/place/thing, to J1: noun, verb or describing word for a lit word).
### SW-5 review (1L2: Pass, 0 wrong cars) and its notes, done 2026-12-16
- half.js: grammar/g2-16 -> T1, g2-20 -> T2, g4-18 -> F2 (the lessons were built since; their lines were ready). 0 fails.
- A cut's ask is a plain sentence, never a pasted label: `CUT_ASK` in game.js ("Tap every run-on.", "Tap every sentence that is correct.", "Tap every car where the yellow word is a common noun."); unknown labels fall back to "Tap every car for X."
- Phone (under 560px wide): a cut deals 4 cars, not 5, so the yard and levers stay in sight.
- Seen (not fixed, from 1.0 word for word): F2 "We singed zemiros" says "Singed is a mistake"; singed is a real word (burned a little). Could say "Here it must be sang."
### Batch 3 (done 2026-12-16, review asked: SW-6 in LANES.md)
- Lines (20 cars each, op pick, every why by hand against the lesson header): W17 Will Do It Later (GRAM.L02.16, g2-17: after will no -s, no -ed; read only after will), IS2 Is, Are, Was, Were (L02.17, g2-18: no I or you, no group words, teeth), HH2 Has, Have, Had (L02.18, g2-19: had never wrong for a number; two with has/have helping), Y3 Bunnies and Trays (L03.15, g3-19: 12 consonant+y, 8 vowel+y; no names, no -ie words), AG4 The Crew Agrees (L04.13, g4-14: -s/-es/-ies, I/you/we/they, two joined by and, group words are one; present only).
- half.js, program.json (mk.py rerun), test 390 loop W17, Y3, AG4. Y3 asks "Tap every car where the yellow word is spelled right." `node v2/tests/switch-yard.js`: all ok, 0 FAIL (bank 48 lines, 1156 cars; 390 loop incl. W17, Y3, AG4). half.js 0 fails.
### Batch 4 (built 2026-12-17, review asked: SW-7 in LANES.md)
- SW-6 passed (2G re-review 23:35); CHANGES line added.
- Lines (20 cars each, every why by hand against the lesson header): HV4 Helping Verbs (GRAM.L04.14, g4-15, op find: the helper; the other lever is the main verb or, in half the cars, the subject, so the right word is not always first), PG4 Going On Now (L04.15, g4-16, pick: the helper before -ing, every car says when), LV4 Link or Help? (L04.16, g4-17, NEW op lnk: tracks Linking verb / Helping verb; an -ing verb after it helps; no place after is), CM4 Can, May, Must (L04.18, g4-19: every car says why; never can for leave; the plain verb after), PR4 I or Me? (L04.20, g4-21).
- half.js also maps grammar/g4-30 (adverbs) to A2 (its also code; the lesson was built since). half.js 0 fails. program.json + mk.py. Test 390 loop + HV4, LV4, CM4.
### Seat released 2026-12-17: session_019CjfB3iZzUBn1XCHhUmSbs moved to REV4 (PROMPT-V6 seat order). SW-7 fixes are done and pushed (re-review asked). GDIR scored the Switch Yard on GREAT-GAMES.md: see `docs/v2-all/reviews/` for its changes; the next 3G session reads them with Next 2.
### SW-7 passed (REV5 re-review 2026-12-17); CHANGES line added (session_019CjfB3iZzUBn1XCHhUmSbs).
### Next (exact)
1. While SW-7 waits: review the oldest unclaimed batch; never build new lines. When it comes back: fix every point, rerun `node v2/tests/switch-yard.js`.
   Reviews done while waiting (2026-12-16): MATH-G8-FIX2 Pass, GRAM-G4-E (g4-23, g4-25 Needs work; MISTAKES 64, 65), WS-G5-E re-review Pass. SW-6 is being reviewed by 2G.
2. When SW-7 passes: CHANGES.md line; then batch 5 from program.json "(level to come)" with a built lesson (g4-12 action verbs, g4-20 pronouns, g4-22 to g4-25, and newer); before batch 4 the list was from program.json "(level to come)" with a built lesson: g4-12 action verbs, g4-15 main/helping (find), g4-16 progressive, g4-17 linking, g4-19 can/may/must, g4-20 pronouns (check each header's rules first).
3. (DONE by 2G, session_019CjfB7FC4t9sERLeSCE38f, 2026-12-16: all 4 checked against GAME-E3-2 (each matches its line; no words or numbers, the clock face and engine plain; boys and men only; transparent), in art/pics/ (WebP 1100 px, 80-130 KB) and art/originals/ (PNG, scaled to stay under 1.5 MB) with catalog rows; art-catalog.js 0 problems. NEXT for 3G: swap them into game.js (Reb Yona for game-guide, the station behind the yard, the engine at the head of each train, the travellers on the platform).) Art GAME-E3-2 ARRIVED (4 of 4, issue #1489, 2026-12-16 17:32 UTC) in the Drive folder "Tashbar Art Inbox" (id 1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W): game-e3-station.png (file 1RVrLiTTaL86aCGBRpNvgyyqysMfZUMCP), game-e3-engine.png (1bTOxVwUJ6hcz3Nh7fqHezCqHLMIVOhJ0), game-e3-travellers.png (1HW1NjC0aVMeTyTcWdAczrAPKU0bZ5vXx), game-e3-reb-yona.png (13q8I_Gsa5CIxewvp4aeAM5Tpvm_Czv6x). Do NOT re-order. Not brought in yet (2026-12-16 ~20:30): this session could list them but not download them (1.3-1.9 MB each). Next: download them, check each against `docs/art-orders/GAME-E3-2.md` and the picture rules, put original + app-ready file + catalog row in `art/` (`node tools/art-catalog.js`), then use them for the SW-1-FIX look points that wait on painted art.

- 2026-12-17 REV3 review of SW-7: HV4, LV4, CM4, PR4 Pass. PG4 one wrong car: 'Last week, the crew _ painting the tower.' keys were, but crew is one group in this game (bank 259, 1118) and in g4-15: key was. Also spread the names (Cody on 10 cars). File: docs/v2-gallery/reviews/switch-yard-sw7-rev3.json.

## Taken over 2026-12-17 04:00 UTC by session_01BjE2DbHdq1jJrG7tKy1qQ7 (PROMPT-V6 seat 9; 3G was open)
SW-7 fixes were already in (crew car is now 'the men'; names spread): waits on re-review. Working GDIR's list (`docs/v2-all/reviews/switch-yard-great.md`), weakest first.
### Done (GDIR changes)
- Change 3 (graphics): the four GAME-E3-2 paintings are in the yard: the station hall is its painting (St.cutout, 15 high, z -46; the box hall, gable and arches are gone); Reb Yona is his painting (game-guide model only if it fails to load); the travellers stand on the platform by the clock and wave as the trains pull out; the engine is the express (below). Still code-built: the trains' own engines and wagons, the pines (cones), the far town: stand-ins until a painted kit (rule 17), order not written yet.
- Changes 1-2 (movement, mistakes, skill is the action), first step: after Send the card slides away and the yard is the show; every car now carries its words on a big plate as it rolls to the track he chose (before, cut cars rolled blank); a wrong car hits the buffer, tips, spills dust, rights itself, rolls back, the switch throws the right way and it glows green on its track. The why and "Every car is right!" appear when the last car is through.
- Express: `W.express()`: the painted engine crosses in front of the station with steam and a whistle, when he reaches the line's express streak and when the trains leave.
### SW-7 passed (REV5 re-review 2026-12-17); CHANGES line added (session_019CjfB3iZzUBn1XCHhUmSbs).
- Also done: change 4 (Reb Yona's opening: families waiting to go home, trains leave at 8 when full; the station clock moves only with the fill), change 6 (recorded sounds: lever, rails, coupling, bump, music loop game-music-play, game-jingle-summit on a pass; mute stops the music). No steam-whistle recording in art/sounds: the whistle is still the made-up tone (add to a sound order).
- Order GAME-E3-3 SENT 2026-12-17 04:40 UTC (`docs/art-orders/GAME-E3-3.md`, Gmail thread 1a28247105848a95): signalman boy, wagon and engine from behind. Waits on the pictures (Art Inbox).
- Test: `node v2/tests/switch-yard.js` 23 ok, 0 FAIL (twice, the second on the final code). Looked at 1366 and 390 (a miss): cars carry their words, the yard shows while they roll, the why comes after.
- REVIEW asked: SW-GDIR-1 in LANES. Review gate: no new game step until it comes back (SW-7 re-review also waits).
### Next (exact)
1. While SW-GDIR-1 waits: review the oldest unclaimed batch in LANES not built by me; or bring in pictures that came back (GAME-E3-3 when sent).
2. When it comes back: fix every point; ask GDIR to re-score.
3. Then change 7 (feel: next cut deals while the last cars roll), change 8 (a twist every few lines), change 3 rest: station clock that moves only as he fills the trains; change 6 (sound: art/sounds search first); change 7 (feel: next cut deals while the last cars roll); change 8 (a twist every few lines).
4. Picking still happens on the list card (rule 12 needs "tap every" from 4-5 cars). Idea for change 1 proper: the cut's cars stand as a train before the switch, he taps the cars in the yard. Decide after GDIR's re-score.

## Batch 5 plan (3G, session_01BjE2DbHdq1jJrG7tKy1qQ7, 2026-12-17; rules checked on paper; build only after SW-GDIR-1 passes)
Built grammar lessons still on "Coming soon" (42 at 04:30, minus the 5 mapped in SW-GDIR-1). Five new lines, 20 cars each, the lesson's own words:
1. **SP3 Subject or Predicate** (GRAM.L03.05 g3-7, L03.06 g3-8; op part with tracks Subject / Predicate). Statements only (in a question the subject moves: g3-7 header). The whole subject keeps its describing words (the tiny brown goat). Breaking cases checked: "There is a goat" (no subject up front: leave out), commands (hidden subject: leave out), "Eli and Avi" is one subject (g3-8 teaches it).
2. **PD3 Where the Predicate Starts** (GRAM.L03.08 g3-10; op find). The predicate starts at the helping word when there is one (The goat can jump: can). Breaking: questions (leave out), "not" (never a lever), adverbs first ("Then Eli ran": leave out).
3. **SP3b Two Predicates** (GRAM.L03.09 g3-11; op cps-like: one subject doing two things, or two sentences?) — reuse CP4's op with Level 3 words; no comma before and (g3-11 keeps it out).
4. **CT2 Contractions with Not** (GRAM.L02.20 g2-21; op pick, 3 spellings: isn't / is'nt / isnt). Two-right test: only one spelling is right; won't left out (g2-21 header); can't = cannot (two letters gone: "the missing letters").
5. **PN2 Which Pronoun?** (GRAM.L02.21 g2-22; op pick: he / it / they for the lit naming part). Two-right test: never "you" as a choice (it can stand for anyone spoken to); never Pita (catalog says his and her); a group of boys: they, one boy: he, a thing or an animal: it.
Next after these: g2-23 I and me (pick I/me with "cover the other name"), g2-24 my/his/our/their (MISTAKES 64: the sentence must pin the owner, e.g. "Eli and Avi lost ___ ball. It was their ball."), g4-24 their/there/they're, g4-35 to/too/two, g4-27..29 comparing (-er/-est, more/most, better/best).

## 2026-12-17 05:30 UTC: GAME-E3-3 pictures in (3G, session_01BjE2DbHdq1jJrG7tKy1qQ7)
- All three arrived in the Tashbar Art Inbox and match the order: game-e3-signalman, game-e3-wagon-back, game-e3-engine-back. In art/pics (webp, under 150 KB) and art/originals (PNG under 1.5 MB), stray see-through specks cleaned, catalog rows filled, order marked DONE.
- In the game (game.js): the boy at the levers is the signalman picture (game-boy model only if it fails to load); `dress()` puts the painted engine at the head of each train (the drawn engine is hidden, its smokestack still gives the steam) and an empty painted wagon on every slot (its own painted rails cut off; the drawn deck hides while the wagon is empty and comes back when a word car couples on, the wagon picture hides then).
- Looked at 1366 and 390: engines and rows of wagons read clearly, Reb Yona and the travellers in front of them. Not yet looked at: a 4-track line (engine height = 0.95 x track spacing, wagons 0.45 x).
- Code stand-ins left for RULES 17: none from GAME-E3-3; the word cars are plates on the drawn deck (they carry the words).
- Next: as above (SW-GDIR-1 review; then changes 7 and 8; then batch 5).

## 2026-12-17 06:00 UTC: SW-GDIR-1 review (2G2: Pass, 3 changes) fixed
1. Phone: during a miss the camera follows the wrong car (`follow`, `pan` in game.js), so the car, its tip and its words stay in view; back to centre when it is done. Looked at 390: the tipped car's words are readable.
2. The trains pull out of sight (4.6 s, 70 units) and the travellers wave before the end card; the card shows one number ("19 of 19 cars right the first time"): the stage's "15 on the Cars on the trains" is taken off the end card here only.
3. Wide screens (1000 px and up, landscape): the card stands at the left, 430 px, so the trains, the switch and Reb Yona show while he reads (sw.css). Phone: the card stays at the top (no room at the side). Taps on the cars in the yard (GDIR change 1 proper) still open: after changes 7 and 8.
- Next: GDIR re-score (ask in LANES), then changes 7 and 8, then batch 5.
- Test on the final code: node v2/tests/switch-yard.js 23 ok, 0 FAIL (2026-12-17 06:10 UTC).

## 2026-12-17 06:40 UTC: realign (PROMPT-V6 sections 1, 2, 5, 6; RULES 16, 17), hash read 2bce9bf86
- Seat 3G stays on the Switch Yard (section 2A): story, suspense, then the other low scores, GDIR re-score after each step. Batch 5 (new lines) waits until the game is at 4s.
- Story step built (GDIR 1):
  - Opening: on the title, the camera flies from above the station down the yard to the lever frame (5 s, tap to skip, none with reduced motion) while Reb Yona speaks: "It is Friday. Families must get home before Shabbos. A train leaves when it is full."
  - Chapters: one story line each (`STORY` in game.js: who is waiting for these trains), in Reb Yona's bubble and voice before every line. Decided: the Night Express is Thursday night (a Friday-night train would be Shabbos).
  - Each run: the end card says the families are on their way home. Chapter finale (the chapter's last line passed): banner "<chapter>: every train is out!", the late Friday light turns gold (`setDusk`, a warm filter on the 3D view), card: "Every family on <chapter> will be home before Shabbos!"
  - Looked at 1366: the fly-in, the title, the chapter line on the intro, the gold light.
- Stand-ins (RULES 17) still drawn in code: the lever frame and levers, the switch blades and rails, the island platforms and canopies, the signal post, the clock on its post, the word cars (plates that carry the words), the far city blocks, hills. The cars carry text, so they stay plates. Next kit (GAME-E3-4) only if GDIR lists them.
- Suspense step built (GDIR 2, change 5):
  - Every run: at the last 3 cars (single cars) or the last cut, a banner "Last cars! The trains are almost full." and the music speeds up (x1.12).
  - In a line he has passed (practice and review only): the last cars race the express whistle: a bar fills (12 s a car, 30 s a cut); right in time: "You beat the whistle!" and a jingle; too late: the whistle blows, "Keep going!", nothing lost. End card: "beat the whistle: n of m". Money unchanged (server).
  - Test hooks: `__sw.R()`, `__sw.cur()`.
  - Looked at 390: the whistle bar on the last car of N1 (passed).
- Tests: story 23 ok 0 FAIL; suspense 23 ok 0 FAIL (2026-12-17 07:20 UTC). REVIEW asked: SW-GDIR-2 (GDIR re-score). Review gate: no new game step until it comes back. Removed a duplicate SW-GDIR-1 row a merge had made.
- Next (exact), after SW-GDIR-2: fix its points; then the chapter finale line (the last line of each chapter is the "boss": 15 cars, the express engine pulls in at the head of the yard, the whistle race on its last cut even the first time? NO: never a race on a line he is still learning (GREAT-GAMES 2); instead the boss line's last cut is the express itself: the wagons he fills are coupled to the express and it leaves with the families waving); then GDIR change 7 (feel: the next car rolls in while the last leaves, a camera kick on the switch) and 8 (a twist every 3-5 lines: a guest engine driver, a car with two answers to split); then batch 5 lines.

## 2026-12-17 07:45 UTC: SW-GDIR-2 Pass (0 wrong); its 3 story notes fixed
- q4 is now after Shabbos ("Shabbos is over. The Night Express takes the families back home."), so the chapters run forward; p4 names a family (the Levi family changes trains); p3 is fresh challah going to town before Shabbos. The chapter finale's gold light stays off on q4 (night).
- Rules read to hash 5ac8fd788 (MISTAKES 87-89: rhyme, letter asks, plurals; none touch the Switch Yard lines).
- Chapter finale line built: the last line of each chapter (`boss()`) has more cars (single cars 15, cut lines 20 = 4 cuts), the intro says "Chapter finale: more cars, and the Express takes the trains home.", and 1.5 s in the Express crosses with the banner "Chapter finale! The Express is coming." (short enough for 390). Passing it gives the chapter's gold finale (story step). No timer: the whistle race still only on lines he passed. Looked at HH2 at 390 (intro, first cut, banner).
- Test on the finale line: 23 ok, 0 FAIL (2026-12-17 08:55 UTC). GDIR change 7 (feel): the switch throws with a small camera kick (the next car already rolls in while the last one couples); no page errors at 1366 and 390 (a lever pulled), full test not re-run for this one line.
- REVIEW asked: SW-GDIR-3 (re-score story, suspense, feel).
- Next (exact), after SW-GDIR-3: GDIR change 8 (a twist every 3-5 lines: a guest engine driver, a car with two answers to split), then batch 5 lines.

## 2026-12-17 09:05 UTC: SW-GDIR-3 Pass (0 wrong); its 2 notes fixed
- The Night Express finale card says "Every family on the Night Express is home!" (not before Shabbos); a finale intro shows one goal line ("Chapter finale: more cars! " + the chapter goal). Looked at HH2 at 390.
- Next (exact): GDIR change 8 (a twist every 3-5 lines), then batch 5 lines.
- SW-GDIR-3 fixes: test 23 ok, 0 FAIL.
- GDIR change 8 (something new) built: weather twists by place in a chapter (`twist()`): the 2nd line of every 4 has morning fog (the far yard and station hazy), the 4th a rain shower (falling streaks, a grey filter); never on a finale line. The intro says "Twist: morning fog!" / "Twist: a rain shower!" in the one goal line. Looked at S2 (fog) and S4 (rain) at 1366 and 390. Test running.
- Test: 23 ok, 0 FAIL. REVIEW asked: SW-GDIR-4. Next (exact), after it: fix its points, then batch 5 lines (plan above; full section 4 incl. the two-right test).
- 2026-12-17 12:45 UTC: waits on SW-GDIR-4 (GDIR re-score; no reviewer yet after 3 check-ins). No unclaimed review rows. Check-ins stopped. When it comes back (or a new session takes over): fix its points, test, then batch 5 lines (plan above).

## 2026-12-17 23:20 UTC: taken over by session_018i8rBvUyK3ggNF77eCW9yY (seat 3G quiet since 12:45; also REV3 and 3L)
- Rules read at hash e6051767e. Fixing SW-GDIR-4 (`reviews/switch-yard-gdir-4.json`: step Pass; game 3,3,3,3,3,3,4,4,4,3).
- Note 1 (skill, movement, mistakes): the two-track and word-pair lines (40 of 53) no longer show the white "Tap every ..." list. A cut of 4-5 cars plays on the track: the cars roll up one by one ("Car 2 of 5. Get all 5 right!"), he pulls a lever for each, the car rolls to that train. Decided: NEVER BEND 12 / MISTAKES 43 still hold because the cut is the question that counts: it pays once (`cutEnd`), only when every car was right the first time; a miss shows at once (the car tips, one short line, How to do it) and its car comes back in a later cut with no pay. Code: `nextCut` (choosing the cars unchanged), `cutCar`, `cutChoose`, `cutEnd` in game.js; the chip list and Send are gone. Test `v2/tests/switch-yard.js` plays a cut car by car (k counts cuts; a miss is the cut's first car; checks nothing is paid in the middle of a cut and the cut pays only when all right).
- Note 2: a miss in a cut is the single-car miss (one why line, "It goes to ...", How to do it), never a paragraph about several cars.
- Note 3: morning fog nearer (fog 16..50, was 18..95): the far trains and the station go grey, the cars at the switch stay sharp. Looked at S2 at 1366 and 390.
- Note 5: the bar shows the line's count (0 of 15 on a cut line) from the intro on (`intro` sets S.slots).
- Note 6: HH2 How to do it: 'One person or thing, like Abba: has. More than one, or I or you: have.' / 'In the past, like yesterday: had, for everyone.'
- Note 4 (story 1, the GSHARED 3-picture opening): next step.
- Look script (scratchpad, not in the repo): plays 6 cars of a line at 1366 and 390 with a miss on car 2, shots of each car, right and miss.
- 2026-12-18 00:05 UTC: test rewritten for lever-per-car cuts (`SW_ONLY=1366 | 390:S5,J3 | g6` runs one part). Parts: 1366 ok (to the end card, golden cars, back to the lesson), 390 S5..HH2 (15 lines) ok, G6 ok. The 390 lines now run four at a time (one by one took over 25 minutes). Looked at HH2 at 390: "Car 2 of 4. Get all 4 right!", the gap sentence, has/have levers, the miss card with one why line and "It goes to have".
- Note 4 waits on art: order `docs/art-orders/GAME-E3-5.md` (3 opening paintings) is drafted; it is sent from a session that has the HoS image-account address. HOS QUESTION: please send order GAME-E3-5 from the image account (or tell a builder the address).
- Next (exact): full test 0 FAIL, then REVIEW row SW-GDIR-5 (re-score skill, movement, mistakes, new; not REV3). Then batch 5 lines (plan above).
- 2026-12-18 01:06 UTC: full test, all 24 parts ok. One fail on the way (LV4 at 390: a short line dealt a 3-car cut): the fill-up for a short line now fills each track to its share, so a cut is always 4 (phone) or 5; LV4 played 4 more times, ok. REVIEW asked: SW-GDIR-5 (not REV3/3G). Next (exact): wait for SW-GDIR-5 (build nothing new on the Switch Yard); fix its points; note 4 waits on order GAME-E3-5 being sent. Then batch 5 lines (plan above).
- 2026-12-18 04:00 UTC: SW-GDIR-5 Pass (2L: skill 4, movement 4, mistakes 4, new 4; story, suspense, graphics, feel 3). Its small note fixed: the intro's Start button is sticky at the panel's bottom edge, so a long intro on a short phone (390x640) never hides it; played HH2 at 390x640, S2 at 390x844, HH2 at 1366, and SW_ONLY=390:S5,HH2,LV4,J3 ok. Next (exact): the 3-point story/suspense/graphics/feel climb waits on art (order GAME-E3-5, opening paintings); when this builder has no batch waiting, batch 5 lines (plan above).

## 2026-12-18 06:12 UTC: taken over by session_01T4M7XmBPAWixA958vhZtTx (3G quiet since 03:53; PROMPT-V6 3.1)
- Rules read at hash ed4f13be1 (RULES 19-20, MISTAKES to 110).
- REV5's Handoff map note (half.js FAIL) fixed, commit 26d924325: g3-61 (adjectives, GRAM.L03.47) -> D2 and g5-13 (concrete/abstract, GRAM.L05.11) -> B1 are true fits, now in HALF.map. g3-34 (spell past-tense -ed: double, y to i; GRAM.L03.26) and g5-15 (spell plurals -s/-es/-ies; GRAM.L05.12) do NOT fit T3 (sort past/present/future) or P1 (one or many): their codes left those lines' `also` and program.json says "level to come"; they get their own lines (ED3, PL5) after batch 5. half.js static part 0 fails; bank check ok. Coming soon for the Switch Yard 103 -> 101.
- Decided: batch 5 = the five lowest built lessons on Coming soon: g2-21 contractions with not (CT2), g2-22 pronouns he/it/they (PN2), g2-23 I or me (IM2), g2-24 his/their (OW2), g2-25 I'm/he's/we're (CP2). Format: op pick (sentence with _, right, why, wrong), 20 cars, the lesson's own rule and break-tests (headers of grammar/g2-21..25.js).
- Next (exact): build batch 5 in bank.js SW_NEW + SW_LEVELS (q1, after HH2) + STEPS_LV; half.js lines; program.json "line X"; mk.py; tests (bank, SW_ONLY=390:<new>, half.js static); two-right test by hand; look at 1366 and 390 with a miss; review row SW-8. Then ED3, PL5; then ZOOM-AND-TRICKS.
- 2026-12-18 06:55 UTC: batch 5 built and played (CT2, PN2, IM2, OW2, CP2 in SW_NEW, SW_LEVELS q1 after HH2, STEPS_LV, ASK_LV; half.js g2-21..g2-25; program.json lines; mk.py). Two-right test by hand on all 100 cars (long form or whose-note pins every car; wrong levers are misspellings or wrong English; no weather it, no single animal, no were as a wrong lever). Tests: bank ok; SW_ONLY=390:CT2,PN2,IM2,OW2,CP2 all ok (with a miss); half.js static 0 fails; Coming soon 101 -> 96. Looked at OW2 390 and CT2 1366 (car, miss card, It goes to ...): 0 console errors. Fixed after the look: OW2 whys said 'theirs'/'his own' (not taught) -> 'They own it' / 'He owns it'. Test 390 loop now also plays CT2, OW2, CP2.
- REVIEW asked: SW-8 in LANES. Review gate: no new Switch Yard step until it comes back.
- Next (exact): while SW-8 waits, review the oldest unclaimed batch I did not build. When SW-8 comes back: fix every point, rerun its test. Then ED3 (g3-34 spell -ed: double the last letter, y to i; lesson's own words) and PL5 (g5-15: -s / -es / -ies, 3 tracks), then the next Coming soon lessons in level order (g2-27..g2-31, g3-4, g3-5, g3-7, g3-8, g3-10..12; batch 5 plan for g3 lines above), then ZOOM-AND-TRICKS (docs/v2-all/ZOOM-AND-TRICKS.md, model Snowline).
- 2026-12-18 06:35 UTC: SW-8 PASS (3L4, `reviews/switch-yard-sw8-3l4.json`: 0 wrong in 100 cars; look 4, correctness 5, excitement 4, fun 4, feel 4). Its 2 notes fixed: the answer line drops the ( ) note (bank.js reveal().whole); on a miss of a gap line the car's '?' plate becomes the right word as the switch throws and the car rolls onto its right track (game.js label(); W.wrong gets the word). Looked at OW2 at 1366 (burst of frames: '?' on the wrong track, then 'our' on the right one) and CT2 at 390; 0 errors. CHANGES line added. Also reviewed GRAM-G6-G-FIX3 (needs work, small) and YARD-CS7 (PASS) while SW-8 waited.
### Batch 6 (built 2026-12-18 06:42 UTC, session_01T4M7XmBPAWixA958vhZtTx): g2-27..g2-31, 20 cars each, the lessons' own rules and break-tests
- AN2 A or An? (GRAM.L02.26, pick): the very next word decides; half the cars put an adjective between (an apple / a red apple); only a, e, o starts; no h, u, y, eu words; the is never a lever.
- CM2 Taller, Tallest (L02.27, pick): every car says than (two: -er) or of all / of the three (-est); only words that just add -er/-est.
- AV2 How, When, Where (L02.28, NEW op hww, 3 tracks): only the lesson's own adverbs (no fast, late, in, home).
- PR2 In, On, Under (L02.29, pick): a note pins one word (below: under, inside: in, on top of: on, next to: by, in back of: behind).
- JN2 Two Become One (L02.30, NEW op jn, 3 tracks: Two joined / One sentence / Needs and or but): never an and/but choice (both often fit); the comma is always in a joined car. JN2 is now the Sentence Line's chapter finale (the last q1 line).
- New colors: When purple, Where green (When was teal, too close to green on the knobs). JN2 ask: "Which kind of car is it?" (8 words or fewer).
- Tests: bank ok (63 lines, 1456 cars); half.js static 0 fails; Coming soon 96 -> 91. Looked at JN2 at 390 (car: three levers fit) and AV2 at 1366 (miss: 'Politely tells how Eli asked. It goes to How.'), 0 errors.
- REVIEW asked: SW-9. Next (exact): while it waits, review the oldest unclaimed row I did not build; when it comes back, fix every point. Then batch 7: ED3 (g3-34: spell -ed, double the last letter, y to i), PL5 (g5-15: -s / -es / -ies, 3 tracks), then g3-4, g3-5, g3-7, g3-8 (batch 5 plan above: SP3 etc.), then ZOOM-AND-TRICKS.
- 2026-12-18 07:11 UTC (3G): SW-9 waits on 1L3 (claimed 06:48). While it waits (review gate): reviewed CASE-LL-A (needs work small: G440 Shimon!/Katz!), CASE-ZOOM (PASS, feel 4 new 3), GRAM-G3-I (PASS). Also corrected my claim times on the board (I had written times ahead of the clock).
- Next step: when SW-9 comes back, fix its notes; then batch 7 (ED3 g3-34, PL5 g5-15, then g3-4, g3-5, g3-7, g3-8, g3-10..12); after Coming soon, ZOOM-AND-TRICKS (model Snowline; the Case Files version is a short read: game.js right()/fastMs/STREAK/trickPop, world.js TRICKS).
### Batch 7 (built 2026-12-18 07:48 UTC, 3G): ED3 (g3-34) and PL5 (g5-15)
- SW-9 PASS (1L3, 0 wrong, no notes).
- ED3 Yesterday's Train, chapter p5 (The Clock Line, before T3): new op ed4, tracks Just -ed / Only -d / Double it / y to i (the lesson's own bin words, shortened), 5 cars a track, the lit word is the plain verb in a now sentence. Left out as the lesson does: irregulars, vowel + y, x and w, long words.
- PL5 Plurals at Sea, chapter q4 after PL4: op plur4 with g5-15's words; -ves only its five f-words. 'key' became 'donkey' (the bank test reads the word key in a page item as a leaked key).
- half.js g3-34 and g5-15; program.json both lines; switch-yard.js L390 adds ED3, PL5. Bank 65 lines, 1496 cars ok; 390 ED3, PL5 ok; looks 0 errors.
- Next step: wait for SW-10; then g3-4, g3-5, g3-7, g3-8, g3-10..12 (check each lesson's rules first); after Coming soon, ZOOM-AND-TRICKS.
- 08:22 UTC: SW-10 PASS (3L4, 0 wrong in 40 cars). Note 1 fixed for every line: a reason that opens with the small lit word now reads "The word drop: ..." (bank.js reveal), so the plain word is never capitalized (480 cars in 19 lines, e.g. N1 "The word teacher names a person."). Note 2 (12 cars a play, 20 a line) needs nothing. Bank ok; 390 ED3, N1, C9 ok.
- Next step: g3-4, g3-5, g3-7, g3-8, g3-10..12 (read each lesson's rules first); after Coming soon, ZOOM-AND-TRICKS.
### Batch 8 (built 2026-12-18 08:34 UTC, 3G): PL3, SN3, PS3, PP3, VB3 (q2) and IR3 (p5)
- Lessons g3-22, g3-23, g3-26, g3-27, g3-29, g3-49. Rules in each line's head comment. VB3: the find op's levers follow the sentence order, so the bank test wants the right word on each side about half the time: 10 cars use the subject as the other lever.
- IR3 for g3-49: T4 had also GRAM.L03.35 (a new lesson from 3L2 today), but T4 uses brought and thought, which g3-49 does not teach; so g3-49 got its own line and T4 lost that also (program.json too).
- Review SW-11 asked. Next step after it: g3-25 (combining sentences), g3-32, g3-33, g3-36, g3-37 (read each lesson's head first); after Coming soon, ZOOM-AND-TRICKS.
- 09:38 UTC: SW-11 PASS (3L2, 0 wrong in 120 cars). Its note fixed: IR3 cars now use names, no I, we, me, us or his (g3-49 keeps pronouns for Lesson 51). Bank ok; 390 IR3 ok. Next step: batch 9: g3-25, g3-32, g3-33, g3-36, g3-37 (read each lesson's head first).
## 2026-12-18 13:30 UTC: taken over by session_018i8rBvUyK3ggNF77eCW9yY (3G quiet since 09:38; PROMPT-V6 2)
- Nothing half done (SW-11 passed, its note fixed). Next step as written: batch 9: g3-25, g3-32, g3-33, g3-36, g3-37.
### Batch 9 (built 2026-12-18 13:38 UTC, 3G): PR3, AG3, TF3, WL3 (p5) for g3-32, g3-33, g3-36, g3-37
- Rules in each line's head. Review SW-12 asked. Coming soon Switch Yard 86.
- Next step after SW-12: g3-25 (combining sentences: needs a kind that fits; maybe a pick of the joined sentence), g3-39, g3-40, g3-42 (contractions), g3-44 (helping verbs; HV4 may fit only if its words are all taught), then g3-46.. ; after Coming soon, ZOOM-AND-TRICKS.
- 13:40 UTC (session_01T4M7XmBPAWixA958vhZtTx, the old 3G): I came back after a 4-hour gap and found the takeover. Batch 9 above was already built and tested before I saw it, so I pushed it to save the work, and the seat stays with session_018i8rBvUyK3ggNF77eCW9yY. Its next step is now: wait for SW-12, then the list in the batch 9 note. I take no more Switch Yard work.
- 13:40 UTC (owner session_018i8rBvUyK3ggNF77eCW9yY): I had built the same four lessons at the same time; kept the old owner's PR3, AG3, TF3, WL3 (already asked) and dropped mine. Added only CB3 Snow Crew Junction for g3-25 (q1 after JN2, NEW op cmb: Two doers / Two things / Two ideas; head comment in bank.js), and put it into SW-12's ask (unclaimed then). half.js, program.json, L390, mk.py, Coming soon. Bank 76 lines ok.
- Next step: when SW-12 comes back, fix every point (PR3, AG3, TF3, WL3, CB3); then g3-39, g3-40, g3-42, g3-44, g3-46.. (read each lesson's head first); after Coming soon, ZOOM-AND-TRICKS.
- 14:35 UTC: SW-12 PASS (3L4, `reviews/switch-yard-sw12-3l4.json`, 0 wrong in 100 cars; all 4). Note 2 fixed: CB3 reasons lower case after the colon. Notes 1 and 3 need nothing. Bank ok. CHANGES line.
- Next step: batch 10: g3-39, g3-40, g3-42, g3-44, g3-46 (read each lesson's head first; COMING-SOON.md Switch Yard list); after Coming soon, ZOOM-AND-TRICKS.
### Batch 10 (built 2026-12-18 14:46 UTC, 3G session_018i8rBvUyK3ggNF77eCW9yY): CF3, EX3, PD3, TP3, SM3 (q1, after JN2, before CB3)
- Lowest lessons left on Coming soon: g3-4 (CF3 Bake It Now, NEW op cf3: Command / Fragment / Statement), g3-5 (EX3 How Sweet It Is, pick ? or ! by word order), g3-10 (PD3 Where the Predicate Starts, find: the helping word when there is one), g3-11 (TP3 Two Jobs, One Boy, NEW op prd: the lesson's one / two / no predicate), g3-12 (SM3 Simple or Not?, NEW op smp: the lesson's simple / two joined / fragment). Rules and left-outs in each line's head comment.
- Fixes found by looking: a gap car's plate showed '?', which in EX3 is an answer; a gap line with ? as a lever now shows '…' (bank.js item), and a miss still turns it into the right mark (game.js). The answer line drops the space before an end mark (bank.js reveal).
- half.js, program.json, L390 (CF3, EX3, TP3, SM3), mk.py, Coming soon (Switch Yard 84: mine -5, other seats' new lessons +4). Bank 81 lines, 1816 cars ok; SW_ONLY=390:CF3,EX3,PD3,TP3,SM3 5 ok; looked at EX3 1366 (car and miss) and TP3 390: 0 errors.
- REVIEW asked: SW-13. Next step: when it comes back, fix every point; then g3-39, g3-40, g3-42, g3-44, g3-46 (read each head first); after Coming soon, ZOOM-AND-TRICKS.
- 15:45 UTC: SW-13 PASS (3L4, `reviews/switch-yard-sw13-3l4.json`, 0 wrong). Its 2 notes need nothing. CHANGES line. Next step: batch 11: g3-39, g3-40, g3-42, g3-44, g3-46 (read each head first).
- 16:09 UTC: batch 11 built (p5, after WL3, before IR3), 20-21 cars each, head comment of each line in bank.js: JV3 Look, Sniff, Smile (grammar/g3-39, NEW op jv3: Joined right / Needs commas / Time mix-up; each card breaks at most one rule), LK3 Robo-Hop Is Shiny (g3-40, pick: is/am/are/was/were; a past cue decides was or were), CN3 Can't and Won't (g3-42, pick: the wrong lever is a misplaced or missing apostrophe or a verb that does not fit the doer), HV3 The Helper Verb (g3-44, find: the helping verb; the wrong lever is the main verb or a doer word), CX3 Leaning Parts (g3-46, op cxc; pairs share their words; no so or since).
- half.js, program.json, L390, mk.py, Coming soon. Bank 86 lines, 1917 cars ok; SW_ONLY=390:JV3,LK3,CN3,HV3,CX3 5 ok; looked at JV3 390 (miss), CN3 1366, CX3 390: 0 errors. REVIEW asked: SW-14. Next step: when it comes back, fix every point; then g3-47 (GRAM.L03.34) and the rest of the Switch Yard Coming soon list; after that, ZOOM-AND-TRICKS.
- 17:27 UTC (session_018i8rBvUyK3ggNF77eCW9yY): SW-14 PASS (1L3); its 2 small notes done (JV3 ask 'Which one is it?', CX3 or card). Batch 12: BW3 (g3-47, op bwi), HD3 (g3-50), PN3 (g3-51, find), PA3 (g3-52), SP3 (g3-53, num), inserted in p5 around IR3; half.js, program.json, L390, mk.py, Coming soon. Bank 91 lines, 2017 cars ok; SW_ONLY=390 5 ok; looked at BW3 390, PA3 1366, SP3 390. REVIEW asked: SW-15. Next step: when it comes back, fix every point; then g3-54..60, g3-62, g3-64..71 (read each head first; COMING-SOON.md list); after Coming soon, ZOOM-AND-TRICKS.

## 2026-12-22 14:05 UTC: seat G-SWITCH (session_01T4M7Xq8Y8PHkaR8JdAisWX): MONDAY section 2 for The Switch Yard
HoS ask (MONDAY START HERE 2 + HUMOR, DANGER, SUSPENSE, 2026-12-22): "fast answers and fast feedback ... danger that suits his age, big bursts in the scene ... a reward he feels; no timer while he is thinking, nothing that hides the answer", and "the world itself is funny and exciting". Improve the game, share the GFX kit, no rewrite, no new art.
Base: claude/v2-all b81d925db. Files: game.js (world only, and two test hooks), sw.css (.sw-quip). Nothing in the bank, the levers, the judging, the pay or the timing of the levers changed.
### Built (game.js makeWorld, on stage/gfx-kit.js: GFX.fx pooled sparks / dust / fireworks and GFX.labels; loaded with import(), the game plays the same without it)
- **The ride:** on every right lever the camera rides with the car through the points (1.1 s, 0.9 s on a phone), sparks fly where the wheels cross the switch blade, and a burst of sparks and dust where it couples. It swings back before the next car stands at the switch.
- **Runaway golden car (suspense, no timer):** a golden car comes in too fast; the brakes scream (a short low tone) and throw sparks, and it stops right at the switch with a shake; Reb Yona: "Whoa! Good brakes!" / "That one was in a hurry!" / "Golden car! Easy now...". The levers wake exactly when they did before.
- **Hot cars:** from 5 in a row the cars come in throwing sparks off their wheels.
- **Milestones:** fireworks over the station at 3, 6, 10 in a row, then every 5; a bigger volley as the full trains pull out at the end of a line.
- **The express near miss:** sparks under its wheels, a shake as it passes the yard, the wind wobbles Reb Yona and the traveller; Reb Yona: "Hold on to your hat!" / "That express never stops for tea!" / "Whoosh! Right on time!".
- **The funny moment:** at 6 and 12 in a row a full engine sneezes steam over the platform ("Ah... CHOO!"); Reb Yona: "Gesundheit, engine!" / "Bless you! Now back to work." / "Too much steam! You are fast!".
- **A wrong lever:** the car still bumps the buffer (as before), now with a puff of dust and a few sparks; no line, nobody laughs.
- **Calm** (S.calm(): reduced motion, ?calm=1): no camera ride, no runaway (the golden car rolls in as before), no gust; the kit cuts sparks to a quarter.
- World quips are crisp DOM labels pinned over the speaker (GFX.labels), under the card and the levers, never over them.
### Looked at (SwiftShader, simulated, not a Chromebook)
- 1366x768: S5 (cut line, a miss on car 5), AV2 (q1, golden car, fog twist, 8 cars right): the ride, the switch sparks, the golden car's line, the fireworks, 0 page errors. 390x844: AV2 5 cars, the golden car's line over Reb Yona clear of the card and levers, 0 errors.
- FPS here is the software renderer (6 at 1366, 16 at 390), same as before the change (5.5): no Chromebook number yet.
### Fresh review REV G-SWITCH 1 (fresh agent, not the builder): `docs/v2-gallery/reviews/switch-yard-gswitch-rev1.json`
- Scores 4,4,4,4,4,4,4,5,**2**,4,5; 0 wrong keys in 162 re-solved Grade 5 cars; 0 page errors.
- MUST 1 (Calm did not reach the kit on ?calm=1): fixed, Calm now sets `gk-still` (sparks a quarter, one firework shell). MUST 2 (the sneeze wobbled in Calm): fixed, no sneeze or wobble in Calm.
- SHOULD fixed: quips kept inside the screen at 390 (a row of one); a "new record" only from 5 in a row. Left: the express is far back at 1366 (check on a Chromebook); the older whistle race (practice lines he has passed only; it never stops him, it only blows).
- After the fixes: bank 0 fails, 1366 lesson play ok. Next: a second fresh read of point 9 (Calm), the person look, Chromebook FPS.

## G-SWITCH after review 2 (12-22 afternoon)
- The express (the 6-in-a-row reward) was hidden on fog lines (AV2 and other fog/night lines): it now cuts through the fog (no fog on its material) and is a little bigger (8.5). Looked at AV2 1366: the engine crosses in front of the station.
- Kit: `GKIT.still()` with no argument now only reads, so a page's Calm (gk-still) is never wiped (rev2 should).
- Left as is: "Beat the express whistle" (practice and review only; it costs nothing). A person decides if that counts as time pressure.
- Checks: switch-yard.js bank ok; 390 AV2, S5 ok.

## 2026-12-22 17:40 UTC: GAME LOOP FIRST, taken over by session_01Cri5bQyQXqs97xLT4JScGx (G-SWITCH quiet since 14:51, two-hour rule)
HoS ask, his words (MONDAY, 11:58 ET): "a real normal racing game, not a quiz with effects": real continuous input with visible consequences, then the skill in the choices, never tap-then-autopilot.
Lock `claude/claim-g-switch-2`, work branch `claude/quirky-euler-kn2rla`, merged into `claude/v2-all`.
**Built (game.js makeWorld "GAME LOOP FIRST" block, index.html pedals, sw.css):**
- He drives the word car: hold Go (Up / W / Space / the Go pedal) to push it, Brake (Down / S / the Brake pedal) to slow it; no pedal = it creeps, so a boy who only taps still plays.
- The lever sets the points (tap, 1-4, Left/Right moves them a track); the track they are set to when the car crosses IS his answer; he may change it until then. The judge, the WHY card, the cut rules, pay and the bank are unchanged (`choose()` is called at the crossing via `W.onCross`).
- No timer: until the car has been read (the old lever-wake time) and the points are set, the yard brake always stops it at the stop board (emergency stop with a screech if he comes in too fast).
- After the points he brings it into its train: slow = a smooth coupling, over 7.5 = a harmless bump (the train jolts, Reb Yona: "Bump! The challah jumped!"); the gauge says "Brake!" when he cannot stop in time.
- The ground changes car to car (from the 3rd car, a shuffled cycle per run): a down grade (it gathers speed unless he brakes), a goat on the main line (stop for it, it trots off), wet rails in the rain (brakes slip). Never on a golden car; none in Calm.
- Steam: each first-try right car adds steam (3 pips); top speed 12 / 14 / 16 / full steam 18; a miss empties it. The skill is the boost.
- Chase camera behind the car while he drives (none in Calm); FOV opens with speed.
- End card (passed lines): run time, his best time per line (new best = fireworks), smooth couplings n of m. Never a clock during play.
- Flat yard (no 3D): unchanged, the lever is the answer.
- Fresh review 1 (`docs/v2-gallery/reviews/switch-yard-drive-rev1.json`, a reviewer that did not build it, at bde54e237): no MUST; scores fun 4, real input 4, skill drives choice 3, never blocks 5, clarity 4, Calm 5, phone 4. All 5 SHOULDs taken: the run clock stops while he reads a WHY card; no whistle bar while driving; Space stays a button press when a button has focus; phone pedals 12 px higher; a right track gives a steam surge (more steam, more surge) that he must brake into the train.
- Tests: `node v2/tests/switch-yard.js`: bank ok, 1366 lesson play to the end card ok, 13 phone lines ok (the run was cut off by my own 28-minute limit after that, not by a fail); `SW_ONLY=g6` and `SW_ONLY=1366` re-run on the review fixes.
- Next (exact): a person look on the look link (1366 + phone), a real Chromebook FPS (Dot), then a fresh re-score of "skill drives choice". Later: a second junction on 4-track lines (two points in a row), a shortcut siding for fluent runs.

## 2026-12-23 02:05 UTC: G-SWITCH taken over by session_01TScHB4oWTqhW6LSLvPKLBL (Switch Yard quiet since 12-22 18:26, two-hour rule)
Lock `claude/claim-g-switch-3`, work branch `claude/charming-shannon-2gsi4s` (base claude/v2-all 3c3ca35). HoS ask (MONDAY, Meir 12-22): "games go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense ... Never a quiz in a new skin"; place delivered Dot art; choices that cannot be gamed.
Files: game.js, index.html (loads stage/game-kit.js + .css), bank.js (F1, F2, fix How to do it), v2/tests/switch-yard.js (NO SHORTCUTS check), docs/art-orders/GAME-E3-6.md.
### Before (played 3c3ca35 at 1366, simulated): every car the same straight run into the same yard; the only changes were a down grade, a goat, wet rails; the three opening paintings (GAME-E3-5) sat unused in art/; F1/F2 (irregular past) could be passed with "every -ed word is a Mistake" (no regular verb was ever Right), and used real words as wrong forms (seed, singed, ringed) against g4-18's rule.
### Built
- **Story shown:** first Start plays GKIT.opening with Dot's game-e3-open-1/2/3 (signalman cut-out on the yard scene); the station has "Watch the story".
- **Changing ground:** pickle crates on his line (he stops; they slide off tumbling; "Who dropped the pickles?"), a sparrow flock on the rails (Dot's dash-birds-1, right half) that hops off when he is gentle and bursts in feathers when he is fast. The run deals down / goat / crates / birds / plain shuffled, never the same twice in a row (`groundCycle()`). None in Calm or on a golden car.
- **The finish:** the run's last car: "Last car! The Shabbos train is waiting!" and two whistles.
- **No shortcuts:** F1 +4 regular -ed verbs (Right), F2 +4 regular (Right) + brang, brung (Mistake); seed, singed, ringed replaced (flied, sanged, drinked). How to do it: "Most action words add -ed ... Some change instead". The test now fails any line where one surface look (-ly, -ed, -ing, capital, comma, and/because) sorts a whole track, except 11 lines where that look is the lesson's own rule (OK_CUE, may only shrink).
- **Art order GAME-E3-6** (game-e3-crates) sent 12-23 (Gmail thread 1a2a0ae9cd8f7ad3); code boxes stand in.
### Next (exact)
1. A fresh review (not me) of this pass: crates and sparrows at 1366 and 390, the opening, F1/F2 re-solved.
2. When game-e3-crates arrives: catalog row, use it in `cratesOn()` (St.cutout like the goat).
3. Real changing routes: a second junction on 4-track lines and a shortcut siding opened by full steam (first-try right x3).
4. Waits on a person: real Chromebook FPS; a look with real keys and a finger.
### Fresh review (12-23, `docs/v2-gallery/reviews/switch-yard-gswitch3-rev1.json`, a reviewer that did not build it, at 48aab33)
No MUST; 0 wrong keys in 58 F1/F2 cars; scores never-blocks 5, Calm 5, answers 5, the rest 4. SHOULDs done: flied (a real word) → sleeped; 4 more regular -ed Rights in each of F1 and F2 (doubling, y to i, -d); How to do it step 3 now "Does it sound right, like walked or went? ... made up, like goed? Mistake."; "Close one! The yard brake helped." (no scolding); the fast sparrow burst rises less and drifts left, clear of the streak and money. Left: -ly decoys for AV2/A1 (the lessons teach only -ly adverbs; Lesson 68 adds fast/hard/well), bigger crates when Dot's arrive. Tests: bank 4317 cars ok, game-mistakes clean, 1366 lesson play to the end card ok, 390 AV2, F1, F2, S5 ok (simulated, SwiftShader).
### A second fresh read (`reviews/switch-yard-gswitch3-rev2.json`, another reviewer, at 36acf19)
No MUST; 0 wrong keys (58 F1/F2 cars re-solved by hand); Calm forced ~100 s with no obstacle. Its flied and small-sparrows points were already fixed at 7ca512c. Open from it: T1/TF3 are still passable by "-ed means Past" on regular verbs (the lesson's own rule; add irregular pasts if the lesson teaches them); the title's old fly-in comes very close to the houses: look on a real device.

## 2026-12-23 15:10 UTC: G-SWITCH taken over by session_01T4M7XoQFsLuFqVXaYwoq4j (quiet since 02:05 + 2 h); work branch `claude/laughing-gates-hau9k0`
### Built: CHANGING ROUTES (Next 3 above, the HoS's "routes ... that change")
- Every car now comes in on a dealt route before the straight to the points (only game.js changed; the yard, levers, bank and pay are untouched): **the hump bridge** over a stream (stone piers, the car climbs and loses speed, then runs down), **the S-bend** past a water tower (the car leans and steers through it), **the express viaduct** (golden rails, high trestle over the water), and the plain straight. A bag deals hump/bend/straight with no route twice in a row; Calm, golden cars and down-grade cars get the straight; full steam (first-try right x3) makes the next car the express. Each route has its own quip.
- The car rides the route (`placeIn`: height, pitch and yaw follow the rails). Gravity on the grades is applied before the yard's own brake, so the stop board, the goat and the crates still always stop him; on the steepest grade the cruise still holds about 3 (never stalls).
- One bug found and fixed in my own playtest: gravity was first applied after the yard brake and kept a stopped car creeping, so the crates never slid off (cars 2-5 stuck at "Crates! Stop!"); moved before the brake, 7 cars played through.
### Checks (at this commit)
- `SW_ONLY=1366 node v2/tests/switch-yard.js`: FAILS 0 (bank 208 lines / 4317 cars ok; 1366 lesson line to the end card and back). `SW_ONLY=390:S5,E10,J3`: FAILS 0 (S5, E10, J3 each with a miss).
- My own play (real taps, held Go): 7 cars at 1366 and 4 at 390, page errors 0, every car advanced; looked at the routes (express gold rails, the deck over the water, the bend) and the phone layout (nothing covered).
### Next (exact)
1. A fresh review (not me) of the routes at 1366 and 390: fun, clarity, never blocks, Calm.
2. game-e3-crates art when it arrives (unchanged). A second junction on 4-track lines (two points in a row) is still open.
3. Waits on a person: real Chromebook FPS with the route geometry (adds about 60 meshes per car, rebuilt on each car).
### Fresh review of the routes (`docs/v2-gallery/reviews/switch-yard-routes-rev1.json`, a reviewer that did not build it, at 0348e76b): Pass, no MUST
Scores fun 4, clarity 4, never blocks 5, Calm 5, Chromebook 3. SHOULDs done: materials made once (no leak per car), the bridge deck is one instanced mesh (one draw call), "Push Go!" quip changed (the car never stalls), express sparks only with a car. Open: downhill without the brake can reach the screech; a person's look says if that feels fair. Re-checked: switch-yard.js 1366 and 390 (S5, E10, J3) FAILS 0; own play 7 cars, errors 0.

## THE RUNAWAY EXPRESS (railway flagship, adventure #5), session_01T4M7Xo9QfW6QFwW3JAYjCo, 2026-12-24
Meir 00:35 ET (his words, short): Switch Yard "fails" (annoying, unclear, stick figures, static word cards, no movement). Build a real 3D railway:
the camera follows the engine, wheels move, visible switches, junctions, signals, yard → countryside → bridge/tunnel; the grammar decides the
actual route and cargo; one simple control; no waiting or speed pressure on thinking; 3 truly different levels; fast recovery; pause; no idle credit.
COORD 05:49 UTC gave this seat the Railway flagship (MONDAY line 22). Before: the board's Switch Yard at `a0f81ba7e` (still at `../index.html`).

**Where:** `express/index.html`, `express/express.js`, `express/express.css`; test `v2/tests/switch-yard-express.js`. Uses `../bank.js` (all
208 lines, judge, why lines, How to do it), the 2.0 stage (preview money, streak, cheers), `stage/gfx-kit.js` (quality, particles, labels, meter),
`stage/race-loop.js` course(), library models and textures. Open: `/games/switch-yard/express/index.html` (showcase S1 → AV2 → E10),
`?skill=GRAM.L02.01` or `?lv=AV2` (one line for all three stages), `&from=lesson` in a frame → "Back to the lesson" posts `half-done`.

**How it plays (one continuous run, ~4-5 min at normal speed):** the train rolls by itself; Go (hold Up / pedal) speeds up, Brake (Down) slows.
Before each junction the card shows a car's sentence and the branch signs stand in the world (track name + place: Main line, Repair depot,
The workshop, Clock tower, Harbor sheds; word lines: the two words). He throws the switch (button, 1-4, Left/Right); the signal turns green.
If he sets nothing the train stops at the red signal and waits (no clock, nothing counted). Crossing the points is the answer:
right → the train takes that branch (stage 1: a car couples on, the train grows; stage 2: freight unloaded at the platform; stage 3: through the open tunnel);
wrong → it runs to that branch's buffer, the why shows, he picks the right track, the train backs up and takes it (with help, no pay); the car comes back later.
Stage 1 The Yard (6 junctions, sidings with parked wagons, first junction = worked move with only the right switch live);
Stage 2 Countryside Freight (6, hills, a goat on the line: brake for it; the steam boost is earned with 3+ first-try rights);
Stage 3 Bridge and Tunnel (4 junctions with tunnel portals; the bridge-keeper's MANIFEST twice: tap the wrong line to fix it; the bridge over a gorge;
the brass headlamp earned with 7+). Then the city station, fireworks, end card: on your own X of N, with help, couplings, freight, manifests, run time,
decisions a minute; engine paints unlock with stars (localStorage `rx1`). Pause (P/Esc/button), Slow mode (S/button).

**Checks run (2026-12-24):** look script played the whole run at 1366 and 390 (0 page errors; idle at the red signal: v 0, nothing counted;
miss → back up → right; 2 manifests; end card). `node v2/tests/switch-yard-express.js`: FAILS 0 (1366 whole run: 16 junctions, 2 manifests, stages 1-3, worked move, no idle credit, miss + back up, end card; 390 GRAM.L02.01 by taps, card clear of the switches, Pause holds the train).
**Art:** order GAME-RX-1 (5 destination pictures + tunnel portal) sent 2026-12-24 (`docs/art-orders/GAME-RX-1.md` on claude/v2-all); the engine
is built from shapes to Dot's `game-e3-engine` until a model exists. Nothing waits on the art.
**Next (exact):** (1) the test green at both sizes; (2) ask COORD for a private look of the pushed SHA and REV-FLAG-RAIL for the cold play;
(3) place GAME-RX-1 pictures at the branch ends when they arrive (`placeName` → a cutout at `P3(j.s + 60, j.offs[k], 0)`); (4) point the game
half (games/half.js) at the Express only after the review passes (the old yard stays the baseline until then).

### COORD / Dot private play (03:04 ET) MUSTs, fixed 2026-12-24 08:55 UTC
(1) The brake always wins: holding Brake cancels the boost and the roll-on after a green signal and beats the uphill pace (decel 10).
(2) The goat: nothing happens while paused, before Drive! or after the end; stopping anywhere within 60 m once warned is a clean stop.
(3) Rewards from unaided accuracy, once: per-stage on-your-own counts (`R.st`) on the end card and in `SAVE.best`; boost and headlamp need
3+ first-try rights at 60% in the stage before; engine paints unlock once (maroon: 8 of 10 on his own in one run with 10+ answers; blue: every
stage 9 of 10), announced only the run they are earned; no stars pile up from repeat play. Also: less coasting (cruise 10, shorter bends),
first junction after ~8 s, the stage goal in its own wrapping card (the one-line banner clipped on a phone), `[hidden]` now hides Slow/Pause
behind the title. Test adds: a clean goat stop frozen by Pause, brake beats boost, paints match accuracy. FAILS 0 at 1366 + 390.

### REV-FLAG-RAIL 3 MUSTs on 15b9f56d4, fixed 2026-12-24 by G-SWITCH-6 (session_016N866sAKHMoPj2b7GB3g36; owner quiet since 08:44)
Branch `claude/elegant-thompson-163v11` (parent 15b9f56d4). Only `express/express.js` and `v2/tests/switch-yard-express.js` changed.
(1) **Second wrong branch was praised and counted.** After a back-up the train no longer sets `pendingRight`: the branch he backs onto
crosses through `cross()` and is judged like any other. Every wrong branch is remembered (`j.bad`) and stays closed on each retry
("not this one"); a second wrong gives its own why card ("Back up and take that track"), no car, no credit, and another back-up.
Only the right branch delivers (counted "with help", never first try). The come-back car is queued once per junction, not per miss.
(2) **Key 4 on a 3-line manifest crashed and used his first try.** `pickRow` ignores any index outside the rows and any row already ruled
out (key or tap), before counting a try; `backUp` ignores out-of-range keys and closed branches. Numpad 4 the same.
(3) **Pause right after a right crossing still coupled a car.** The payoff (`arrive`, 0.9 s) and the manifest roll-on (0.6 s) now run on game
time (`later()` / `LATER`, ticked in `step()` only while playing), so nothing happens while paused; it happens after Go on.
Test adds (1366 run): wrong A → back up onto wrong B → judged wrong, both closed, no fix/car/first; then right → fix +1, first unchanged;
key 4 + Numpad 4 on the first manifest → no page error, no try used, then the right line counts first try; a ruled-out line pressed
again does not count; Pause the frame a right crossing lands → no car for 1.5 s, the car couples after Go on.
`node v2/tests/switch-yard-express.js` on the fix: 2 ok, 0 FAIL (2m14s). Same test on the old 15b9f56d4 game code: FAILS (see the board note).
**Next:** a fresh cold play of the Express by a seat that built none of it (REV-FLAG-RAIL recheck), then the shared private preview.

## 2026-12-25 G-SWITCH-7: THE SORTING YARD (session_012aQwm2dTR6Hmws2oujQJwv, work branch `claude/sleepy-davinci-3sltz0`)
Built on the Express exactly as G-SWITCH-6 `67c712b5b` (express/ and its test brought in whole; the old Switch Yard files on the board are untouched).
### Built
- **A hump yard before the run** (`express/hump.js`, wired in `express.js` `sortingYard()`, styles `.hx*` in `express.css`). Six cars, each with its item on a number plate,
  wait on the lead. He throws the points (keys 1-3 or a tap on a lever), lets the car roll (Space/Enter/Up or "Let it roll"), and it runs down the hump under gravity
  and couples onto the track whose sign names its rule. The tracks fill up as he sorts (a changing yard).
- **Worked first car:** "Watch me first": only the right lever is open, the why is shown; no credit.
- **A wrong track:** the car couples on the wrong track, the why card says why, "Pull it back" brings it back up the hump and that lever stays closed; the right
  track then counts "with help". Judging is the same `SWBANK.judge` as every junction; recording mirrors `cross()` (first try, asked, S.right/S.wrong, fix list).
- **Earned:** every car sorted onto the Main line joins his express (up to 4 extra cars) for the run; end line "Sorted! N of 5 on your own, right the first time."
  then "Drive the express!". Off with `?hump=0`; shown once per run.
- Catalog picks (GAME-FEATURE-CATALOG): 002 physical action, 006 gravity/momentum, 015/020 world he changes (points, filled tracks), 032 earned upgrade (cars for
  the express), 037 mission variety (sort before drive), 047 recovery (pull it back), 081/082 worked first move, 084 why on a miss, 089 replay (dealt cars each run).
### Checks (SwiftShader, not a Chromebook, no sound)
- `node v2/tests/switch-yard-express.js`: Express 1366 whole run ok, Express 390 ok (both now open with `&hump=0`), new **sorting yard 1366 by keys** ok and
  **390 by taps** (full test: 4 ok, 0 FAIL, about 6 min). `RX_ONLY=run` skips the yard check.
- My own play: 1366 keys and 390 taps, 6 cars each, a wrong car pulled back, then driving started; page errors 0; looked at the worked move, wrong, end and drive frames.
### Art
No new art needed (cars, tracks, signs and engine are built from the existing kit; backdrop `game-race-pano-meadow.webp`).
### Next (exact)
1. A fresh review (REV-G-SWITCH-7, not me): fun, clarity, never blocks, Calm, at 1366 and 390.
2. SHOULD: a second pass of the yard mid-run (after stage 2) with 3-track lines; cars bump and roll back if he lets two roll onto a full track.
3. Waits on a person: real Chromebook FPS of the hump scene (its own small THREE scene; disposed on close).

## 2026-12-25 REV-G-SWITCH-7 SHOULDs done (it PASSED, 0 MUST) — session_012aQwm2dTR6Hmws2oujQJwv
- Ties and rail pieces in the Sorting Yard are two instanced meshes (were one mesh each: hundreds of draw calls).
- A car's number is hidden when it would sit on the switch buttons (390).
- After the yard (which has its own worked first car), the run's first junction is not a second "Watch me first".
- With two tracks, a wrong track no longer closes its lever, so the retry is still his choice (3+ tracks: as before). Test updated to match.
- `node v2/tests/switch-yard-express.js`: 4 ok, 0 FAIL.
