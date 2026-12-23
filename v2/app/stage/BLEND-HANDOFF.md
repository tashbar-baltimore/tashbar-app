# Seat BLEND: HANDOFF (PROMPT-V4 section 4)

Session session_011aBuQsUyEB9yyCFTy1sAVr, 2026-12-16.

## Done
- `games/half.js`: `HALF.games` (every core game: name, picture from art/), `HALF.pick(lesson, own)` picks the game half: the lesson's own `game` > `HALF.map` (ready levels) > `stage/plan.js` (from program.json) > the family's game (words: Snowline, grammar: The Switch Yard). `ready` only when `HALF.map` names that game and skill.
- `stage/pv.js`: `PV.run` keeps `PV.L` and loads `games/half.js` and `stage/plan.js` itself (no lesson page needs to). After a passed check: ready → "On to <game>" opens the game; not ready → "On to <game>" shows `PV.soon` (picture, "Coming soon", Finish → stars); no game (`game: 'none'` or "none" in the map) → Finish.
- `mk.py` also writes `v2/app/stage/plan.js` (lesson → game, skill code, level text) from program.json.

## Done since
- Tested on one lesson of each family (1366 and 390): placeholder looks right; ready games open on the right level (yard B1, Sky Bridges, Case Files end marks).
- Pictures: Switch Yard = a boy linking toy-train cars (`core-w13-linking-today`; the freight-train photo had printed numbers); Sky Bridges = a plank rope bridge (`dash-bridge-path`).
- `v2/tests/half.js` passes (map, pv1 handoff, 3 placeholder steps). Review asked: BLEND-1 in LANES.md.

## Review
- BLEND-1: REV3 Needs work (Snowline trap); BLEND-1-FIX: **Pass** (seat 2L, `docs/v2-gallery/reviews/blend-1-fix-2l.json`). Its notes: (1) the safety exit waits 6 min after load: kept, it is only a net while the test forces every ready game to post half-done; (2) The Switch Yard's own end card: already played to "Back to the lesson" + half-done by `v2/tests/switch-yard.js` (1366 run from `?skill=GRAM.L02.01&from=lesson`).

## Session session_019CjfB3iZzUBn1XCHhUmSbs (2026-12-16, from 15:20 UTC)
- The kit's handoff test failed: grammar/g2-12 was built and The Switch Yard has its line O12, but HALF.map did not name it. Fixed, with three more built lessons whose line exists through the bank's `also` codes: g2-11 (G1 A Flock of Words), g2-14 (N4 Action Words 3), g4-8 (P1 One or Many). Each opened in the game at 1366 and 390 on the right line, no errors.
- `v2/tests/half.js` now reads a level the way the game's `rung()` does (its own code or an `also` code), so a built lesson whose line is reached through `also` fails the test until it is mapped; the "no game" list also covers g1-math and g1-words. `node v2/tests/half.js`: 0 FAIL.
- Still "Coming soon" (no level in the game yet, owners: 3G for The Switch Yard, 3G2 for The Case Files, 2G for The Builders' Yard, 1G for Snowline): grammar g2-15, g3-1, g3-2, g3-4, g3-5, g4-1..g4-7, g4-9 (Switch Yard); g2-13, g3-3 (Case Files); 21 math lessons on the Yard (g1-math count20, tens1-4; g2-math add1-4, sub1, sub2, word1, word2; g3-math col3, est1, est2, pv10k, word3; g4-math pv5a-c); g1-words ws1-5 (Snowline). 33 built math lessons have no game in program.json at all (list in the test output).
- Reviewed GRAM-G4-B (3L3's g4-6..g4-10; `docs/v2-gallery/reviews/grammar-g4-b.json`): 0 wrong answers, 10 OK; g4-7 false rule, g4-9 decoy, g4-8 ch rule sent back.
- Stage (3L3's open note): a word he taps in a text (`findall` + `inline`) is now highlighted (yellow, gold underline), not struck out, because most grammar taps are "tap the subject / the nouns / the words that need a capital". The strike stays when he marks mistakes: `it.mark: 'fix'`, or with no `mark` an ask that says "wrong" or "mistake" (Word Study's "Tap each word he spelled wrong", grammar's "Tap the 2 words written wrong"). `it.mark: 'pick'` forces the highlight. Files: `stage/pv.js` (findall), `stage/pv.css` (.fainw.on, .fainl.fix).

- Reviewed L1-MATH-B (2L0's g1-math tens3, tens4, addt, dbl, pv1; `docs/v2-gallery/reviews/g1-math-b-blend.json`): 0 wrong answers; addt pick() always the middle (3e) sent back.

## Session session_011aBuQpP3h2ByYDoCChBNqH (2026-12-16, from 22:10 UTC, PROMPT-V5)
- `node v2/tests/half.js` failed: 3L3 built grammar/g4-25 (adjectives, GRAM.L04.24) and The Switch Yard's D2 Describing Words 2 lists it in `also`, but HALF.map did not name it. Added the line; opened at 1366 and 390 on D2 (THE MARKET LINE), 0 errors. half.js 0 FAIL. Note for 3G: D2's example card starts "brave tells more" with a small letter (rule 14).

- mk.py: 14 math rows named their lesson the short way (`g4-math/add5`), so mk.py skipped them: no game half (plain Finish), no rules check and a broken link on the Core Program page. mk.py now writes them the long way when the page is built (g3-math mul3, rem3; g4-math pv5d, add5, sub5, mul5a-c, div5a-b, expr5, word5 and the mapped sq1, div3, div4, fact5, fact12, cmp5). They now show The Builders' Yard "Coming soon".
- program.json: the 14 Level 2-3 lessons no game practices (g2-math data1, frac1, geo1, len1, len2, money1, money2, time1; g3-math frac3a-e, meas3a) now say `none yet: no game practices ... (waits on a game for it)`, the way Level 1 does (2L0): they end on Finish on purpose. half.js: 2 left with no game, g1-math/unit1 and unit2 (the old Orchard Hill unit pages, not stage lessons; leave them to 2L0).

- HALF.map: 2L's new Level 6 lessons g6-math/exp7 (X7 Powers and order), prop7 (P7 Smart order), int7a (I7) and int7b (I8) open The Sky Bridges; gcf7 waits on a Yard level; both rungs open at 1366 and 390, 0 errors. half.js 0 FAIL; 2 left with no game (g1-math unit1, unit2).

- `v2/tests/half.js` now also lists g0-math (Kindergarten, 13 lessons, `game: ""`: Finish, no game half). Note left for 2L0 in `v2/app/g1-math/HANDOFF.md` (its decision: a K rung in a game, or "none yet").

## Session session_01BjtXCSEccuT3QHLhqX9By7 (2026-12-17, from 05:56 UTC, PROMPT-V6 seat H; rules hash read: 2bce9bf86 (MISTAKES 85-86, not about the map))
- half.js failed: grammar/g2-26 (GRAM.L02.25) is built and The Switch Yard D1 lists it in `also`. Mapped ('describing words: what kind'). D1 has no how-many cars: note for 3G below.
- mk.py: Level 3 and Level 6 math rows kept their built page only under `plan` (empty `lesson`), so 14 built lessons had no rules check, no Core Program link and no game half. mk.py now uses `plan` as the lesson when the page exists and status starts "built". Then expr7 (V7) and eq7 (Q7) showed as ready Sky Bridges rungs: mapped. The 5 Level 3 rows (time3, geo3, per3, unit3, dec3) got `none yet: ...` (no game practices them). frac7 stays "(game to find)": Finish.
- Looked (scale 1, 1366 and 390): eq7 → FIND X bridge with the keypad; expr7 → LETTERS AND ROOTS; g2-26 → THE MARKET LINE, Describing Words 1; dec3 → Finish. 0 page errors. half.js 0 FAIL. Review BLEND-3 asked.
- half.js listed no g7/g8 math: added. frac7, prop8, scale8, pct8 had '(game to find)': picked 'The Sky Bridges (level to come)' (most Level 7 rows name it; typed multiply/divide answers), so the boy sees the Coming soon card. 2L/2L2 may change it in program.json; then run mk.py.
- Sweep 06:05 UTC: every one of the 198 HALF.map lines opened straight from its link at 390: 0 page errors; each shows its line's title, or (the Yard) an order that matches the skill (K1 'Build 8', K3 '1 and ? make 10', pv4 '1 or 10 more or less'). Not kept as a kit test (8 minutes); script idea: load HALF.url(h) for each line, wait 3.5 s, collect pageerror.
- 102 built lessons show "Coming soon" (Yard 41, Switch Yard 37, Case Files 13, Sky Bridges 10, Snowline 1): full list `v2/app/stage/COMING-SOON.md` for the game seats; half.js now prints the counts every run.
- Stage (REV5 note in `g1-words-f-rev5.json`): at 390 the '10 in a row' banner sat on the progress bar, just above the question. `stage.css`: on phones it now sits on the top bar (top 8px, over the streak and money it announces); looked at 390 (g1-words/ws10). Goes into BLEND-4 (one batch waits at a time).
- Reviewed WS-G2-D-FIX (1L's Level 2 spelling Units 26-30) while BLEND-4 waits: `g2-words-d-fix-blend.json`; ws26, ws30 Pass; ws27 one wrong answer (tadpole in 'a and silent e' tap), ws28 and ws29 a false rule each; MISTAKES 88; audit 326/337.
- `node v2/app/stage/coming-soon.js` remakes COMING-SOON.md (run after mk.py).
- Notes for game seats: 3G: D1's example says "red tells more about ball" (small first letter, rule 14; D2 had the same), and D1 could add how-many cars (two, three) for g2-26. 2G2: the gem counter shows a 💎 emoji (MISTAKES 10).

- 07:23 UTC: three check-ins (07:03, 07:13, 07:23) with nothing new: half.js 0 fails, no unclaimed review, no PROMPT-V7. Stopped checking (credit rule). Nothing of BLEND's waits for review.

## Session session_01WBvMX3XMUyay7ycvD1dbVJ (2026-12-18, from 04:55 UTC, PROMPT-V6 3.4: the day of Learn then Play)

Done (commit 7375a8362, pushed):
- `v2/app/day/index.html`: `/day/?s=math|grammar|words|reading&l=N`. Today's lesson is the first row of that subject and level (program.json order) not fully done. Two step cards, "1 · Learn" (the lesson) and "2 · Play" (its game at the same skill, or "Coming soon"), one gold Start that always opens the next step, a trail of dots, and "Day done!" with "Tomorrow: ..." once both are done today.
- `half.js` HALF.day: stores per lesson the date Learn and Play were done (localStorage `tl2-day`, only on this device). In day mode a game round lasts 7 minutes (`HALF_ROUND_MS` in tests), then a card "Great playing! That is today's round." with a gold "Day done".
- `pv.js`: a passed check marks Learn; the game's hand-back marks Play. A missed check does not mark Learn (he gets a new set, then Finish).
- `stage.js` STAGE.finish: in day mode the Done screen has a link back to the day ("Day done" or "Back to my day").
- `v2/tests/day.js`: a made-up Level 3 boy, three days each of Math L3, Grammar L3, Word Study L2, at 1366 and 390: 20 ok, 0 fail (day 1 Math also misses the check first).

What he sees (1366 and 390, looked at):
- Math L3: day 1 Divide (div1) then The Sky Bridges; day 2 div2 then Sky Bridges; day 3 est1 then The Builders' Yard.
- Grammar L3: day 1 g3-1 then The Switch Yard; day 2 g3-2 then Switch Yard; day 3 g3-3 "Capitals and end marks" then The Case Files "Coming soon" (Start after Learn just ends the day).
- Word Study L2: day 1 ws1 then Snowline; day 2 g1-words/ws16b (program.json lists it in Level 2) then Snowline; day 3 ws2 then Snowline.

Open (HOS QUESTION style, not blocking):
- No door to /day/ yet. One Door: it belongs where the boy's Start is (My Learning, his gold Start); the boy's level and subject should come from the server, not the address. Next step for whoever owns the home screen.
- Level 3 Math starts with Divide because program.json's Level 3 row order puts div1 first; the order is the skill map's (2L / program owner), not the day page's.
- A game opened from the day still says "Back to the lesson" on its own end card in some games; the round card is what ends the day.
- Progress is per device (localStorage) until the server keeps it.

Next (exact): fix what BLEND-6's review finds; then a door to /day/ from the boy's home (One Door rules, `docs/ONE-DOOR.md`), with the server's level placement.

### BLEND-6 fixes (2026-12-18 05:47 UTC, same session)
REV (RD2/GAME6) found 3 points (`docs/v2-gallery/reviews/blend-6-rd2.json`):
1. **Way home:** the day page now has a quiet "← Home" link (top left, to `/`, his avenue; never gold, so Start stays the one gold button); on a phone it sits above the title.
2. **Coming soon is never "Done":** a game with no level keeps "Coming soon" and gets no tick, before and after; when Learn is done and the game has no level, the gold button says "Finish my day" (it marks the day and shows Day done).
3. **The door in (decided, not built yet):** the boy's home is the avenue; its middle door is "My Learning" (the one gold Start, `data-go="@today"` in `v2/app/index.html`). Behind it, each subject room (Math, English, Reading) opens `/day/?s=<subject>&l=<his level>` as its first tile, and "My Path" shows his trail. It waits on one thing: the boy's level per subject from the server (the home has no level today: `boy.today` only); until then a teacher link `/day/?s=math&l=3` works. Built by whoever owns the home (One Door), with the server's placement.
`node v2/tests/day.js`: 20 ok, 0 fail; it now also checks the Home link, one tick on a Coming soon day, and "Finish my day". Looked at 1366 and 390.

## Next (exact)
0. DONE 2026-12-16 16:00: BLEND-2 notes fixed, in queue row SW-4 (one batch): g4-8 now opens PL4 Spell the Plural (not P1); GR.tap sets `mark` (fix when the ask says wrong/mistake; a lesson may pass its own), ws-unit note mark fix. half.js static 0 fails.
1. DONE 2026-12-16: Snowline posts half-done; `back: false` removed; g2-words ws1-15 open Snowline.
2. When 2L fills `game`/`code` in program.json for the 19 math lessons: run `mk.py` (plan.js) and `node v2/tests/half.js`.
3. When a game adds a level whose lesson is built: add the line to `HALF.map` (the test fails until it is there).
4. Between those: review the oldest unreviewed queue batch (never my own).
5. NOW (2026-12-17 06:17 UTC): BLEND-3 waits for review (claimed by session_01BjtXCTDPUBxtw94zNRwtEq). BLEND-3 PASSED 06:28 UTC (`blend-3-bjtx.json`; its notes are for 3G and 2G2, listed below); CHANGES lines written. BLEND-4 (the phone banner) PASSED 06:42 UTC (`blend-4-2g2.json`, 2G2); CHANGES lines written. NEXT: (a) run `node -e "require('./v2/tests/half.js')(null).then(o=>console.log(o.fails))"` (static part, 1 s) after each fetch; map every rung that turns ready (check its items match the lesson's skill and pass the two-right test), then `node v2/app/stage/coming-soon.js`; (b) review the oldest unclaimed queue batch; (c) DONE 06:45 UTC: the jar shows the streak bonus when the banner leaves (S.held, .st-jar.up); BLEND-5 PASSED 06:53 UTC (`blend-5-fix4.json`); CHANGES lines written. Meanwhile: run half.js after each new built lesson lands (g2-27..30 have no Switch Yard rung yet; g7-math lessons have "(game to find)"), and review the oldest unclaimed queue batch.

## Decided (and why)
- Readiness comes only from `HALF.map` (the test checks each line against the game's bank), so the stage never loads a game's bank.
- The family default (words → Snowline, grammar → The Switch Yard) is only a safety net; a lesson's own `game` wins.
- Grammar follows program.json: g2-1 to g2-10 open The Switch Yard (seat 3G's port and its own HALF.map lines). The interim Case Files lines were removed once the Switch Yard arrived.
- A game must hand back to count as ready (`back: false` otherwise); the safety exit is a backstop, not the way out.

## Lesson data: how a builder names the game
In `PV.run({ ..., game: { game: 'snowline', skill: 'WS.G4.U03' } })` (makers pass `C.game`). `game: 'none'` when the lesson is the whole job. Ids: snowline, yard, sky-bridges, switch-yard, case, word-tower, harbour.


## Review BLEND-1 (REV3, 2026-12-16): Needs work (`docs/v2-gallery/reviews/blend-1-rev3.json`)
**Wrong:** Snowline cannot hand back. HALF.map makes g2-words/ws1-ws15 open Snowline as ready, but Snowline never posts 'half-done' (its end card goes to the next level or the map), and the overlay has no button of its own: the boy is stuck in the game, the lesson never reaches Done and gives no stars. The yard, the Case Files and the Sky Bridges do post it; tests/half.js plays only the yard.
The 3 changes that matter most:
1. Snowline: a 'Back to the lesson' end card with from=lesson that posts 'half-done' (as the other games do), and one g2-words lesson played through Snowline to Done in tests/half.js. Until then take g2-words/ws1-15 out of HALF.map ('Coming soon' still finishes).
2. A safety exit on the overlay itself (outside the iframe), so a game that forgets the message or fails to load never traps a boy.
3. A weak check says it gets a re-teach, but it only shows Finish (1 star): build the re-teach or change the words.
Everything else checked and right: the pick order, 'none', ready only from the map, the map-vs-bank test, 'Coming soon' with the right stars, no game after a failed set B, speech cancelled.

## Review BLEND-2 (REV4, session_011aBuQqRSLkTiZtmf5vcdfs, 2026-12-16): Needs work for one line
`docs/v2-gallery/reviews/blend-2-rev4.json`. No wrong answers; half.js OK 8, 0 fails; g2-12, g4-8 Done at 1366 and 390.
1. g4-8 (spell plurals -s, -es, -ies, -ves) opens One or Many (P1), which only asks one or many: not today's skill. Take g4-8 out of HALF.map ("Coming soon") until a plural-spelling line exists; ask 3G to drop GRAM.L04.08 (and GRAM.L05.12) from P1's `also`.
2. Set `mark: 'fix'` in the error asks of gr-unit.js and ws-unit.js, so the look never hangs on the ask's words.
3. g2-11, g2-12, g2-14 lines and the inline highlight: Pass.
