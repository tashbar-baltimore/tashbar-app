# Piece: The Sky Bridges 2.0 (math facts game; row G-E1G)

> **MATH SEAT M4 (2026-12-20, session_01Ub8m74rdbD4AdrvAk2kRrp; HoS: "We'll 100% finish math").** Every level to GREAT-GAMES 4+. Done: no clock on a first road (the storm creeps, the fuse burns and crystals need speed only on roads he has passed); a story line for each of the 11 chapters and its payoff; gear for chapters 6-9 (light only); a light per later chapter and a calm starry night in the Star Bridge; a Storm Gate half way in chapters of 9+ roads. Fresh GREAT-GAMES review SKY-M4 under way. HANDOFF: `docs/v2-all/pieces/M4-HANDOFF.md`.

> **RULES 17 (HoS 2026-12-17): every picture in this game is a real picture: our art library first, then Pixabay, then an order from the HoS's image account (the main cast and story pictures). Code draws only movement, light and effects. List every code-drawn stand-in in the HANDOFF and replace it.**
>
> **RULES 16 (HoS 2026-12-17): this game must be a great game.** It scores 4+ on every ingredient of `docs/v2-all/GREAT-GAMES.md` (story, suspense and a finale, movement, painted graphics, feel, dramatic mistakes, something new, progress, sound and music, the skill as the action). Score it before each review; lift the weakest first.


> **HoS 2026-12-16, binding, before anything else in this card.** In his words: "you see the consequence of not getting the right math equation ... the mistake somehow should be visible, not like a whole written text ... It would be great, I guess, if like the people can fall off the bridge ... they can walk till the end of the bridge and then like have to like climb back up after like it falls ... something like more dramatic."
> 1. **A wrong answer is seen, not read.** A bridge built from a wrong fact is the wrong length: too short, the walkers step out to the end, it gives way and they drop, safely and a little funny (into a net or the water below, never hurt, no scream), then climb back up the ladder; too long, it juts past the far side and tips. He sees the gap or the extra, with the right length shown as a glowing outline. At most one short line of words after it.
> 2. Dramatic but gentle: never frightening, never hurt; the walkers dust themselves off and try again with him.
> 3. This comes before any other Sky Bridges work. Then a fresh review and the HoS's look link.

- **What the HoS asked, in his words (2026-12-15):** "our best games must be rebuilt in 2.0 now. Stop patching the 1.0 Sky Bridges ... rebuild The Sky Bridges in 2.0 (v2/app/games/), starting from your newest work." And for every game: "a whole nother level of excitement, of function, of graphics, of upgrades, of purpose ... comparable to something that you would buy"; "part two of every core skill".
- **Code:** `v2/app/games/sky-bridges/` (`index.html`, `game.js` the game, `world.js` the 3D sky, `bank.js` the levels and THE JUDGE, `help.js` the lessons' words and pictures, `sky.css`, `HANDOFF.md`). Uses 2.0's three.js and GLTFLoader in `v2/app/lib/` and the shared models, textures and painted clouds in `art/`.
- **Open it:** `/games/sky-bridges/` in the 2.0 app; `?lv=<level>` or `?skill=<rung>`. **The handoff:** passing SHOW ME in g3-math times1, times2, times3, times4 and div2 opens it over the lesson on the first level of that rung he has not built (`&from=lesson`: one bridge line, the road, then "Back to the lesson").
- **Status:** DRAFT, review 1 FAILED (2026-12-15). Plays a whole road at 1366x768 (20 bridges, 2 misses, the spires, the storm surge, the Great Gap, the finale, the end card) and facts at 390x844. No fresh reviewer yet; G6 (5-minute random tapping, CPU 4x) not yet run.
- **Shared core it uses:** the lesson stage `v2/app/stage/` (preview money, streak, sparks, stars, voice, the gold button).

## The game
The sky villages are cut off. He is the bridge builder; Reb Ezra calls the fact. THE NUMBER HE ANSWERS IS THE LENGTH OF THE BEAM: it
grows out of his cart plank by plank with a rising tick, and the gap is exactly the answer wide. Right: it lands with a thump and he
walks across. Too short: it tips and falls into the cloud, and the missing planks stay in the gap as glowing hollows. Too long: it sticks
out past the far rim with every extra plank red. The planks are the card's colours (first number blue, second gold; times and divide in
groups). A road is 20 bridges from his island to the market island: rock spires to land on (bridges 7 and 14), a storm wall that creeps
in behind him while he thinks and falls back with every right beam (it surges at bridge 10, with thunder), a crystal over every third gap
that a fast answer catches, evening light from bridge 12, and THE GREAT GAP at the end: two spires, then the market, where a lamp lights
for every crystal, a rainbow stands over the gap and the villagers cross his road. Gear he keeps for each chapter finished: rope rails,
bridge lamps, a faster cart, an eagle friend, golden beams. The map: six chapters (Meadow Valley to the Summit Road), 22 islands.

## Comparable to a game you would buy (G0)
Measured against (never copied): the "your number is the bridge" feel of a bridge-building puzzle game, the plank-by-plank build and
fall of a physics game, and the road-to-a-goal run with a finale of a good kids' adventure. Today: a real 3D sky (floating meadow islands
with rock undersides, painted cumulus and a cloud sea, snowy peaks, windmills, wells, a stone gate, houses, lamps, a waterfall off the
market island), the beam as real lacquered planks. Not yet: the painted storm and the walking villagers ordered for 1.0 (orders 10-12)
have not come back; the storm is the library's painted clouds darkened, the villagers the shared models.

## Seat 2G2 (LAUNCH-PROMPT.md): the levels follow the Math facts map (session_0185JPkwjujQZgcuURgNaXNs, 2026-12-16)
30 levels, 1,471 facts, in the map's order, each named by the map's skill code (program.json rows carry `code` and `game`):
C1 Count on and back (L02.03) · A2 Doubles, A4 Near doubles (L02.04) · A3 Make 10 (L02.05) · A1, A5, A6 (L02.01) · A7 Missing piece (L02.06) ·
S1, S2 Take away (L02.02) · FX Fact flash (L03.03) · M1-M3 (L04.04) · MQ Square facts (L04.11, new) · M4 Times 4, M5 Times 3 (her order,
4 before 3), M6 (L04.05) · M7-M9 (L04.06) · MX (L04.01) · D1 Divide by 1, 2, 5 and 10 (L04.12, now with 1) · D9 Divide by 9 (L04.13, new) ·
D2 All dividing (L04.02) · MT Times tens (L04.08, new: a plank is a ten, so 3 × 40 is 12 planks in 3 groups of 4) · chapter 7 The Far Ridge,
Grade 4: M11 Times 11, M12 Times 12, MZ Every fact to 12 × 12, DZ Divide to 12 (L05.12, new).
Each new level has its own strategy line and its own example (count on/back; a square, break it apart; times 11 = times 10 plus one group;
times 12 = times 10 plus 2 groups; times tens = the small fact, then the 0; divide by 9 = 9 times what?). The answer rule is still 1.0's.
- **For the lesson seat (2L):** the times-tens level MT exists in the Sky Bridges (the map row said "Builders' Yard, level to come": no
  second one is needed). When `g3-math/times5.html` loads `../games/half.js`, add its HALF.map line:
  `'g3-math/times5': { game: 'sky-bridges', name: 'The Sky Bridges', skill: 'MATH.OPS.L04.08', does: 'times tens' }`. The same for the
  square facts, divide-by lessons and the Grade 4 facts lesson when they are built (codes L04.11, L04.12, L04.13, L05.12).
- **Checked (2026-12-16):** `G6=1 node v2/tests/sky-bridges.js` all green: bank 30 levels / 1,471 facts; A2 road at 1366x768; M4 and DZ
  at 390x844; MT at 1366x768; G6 1,004 random taps in 300 s at CPU 4x, no errors, still plays after. Looked as a boy: MT question and a
  long and a short miss (planks per ten, red extras, hollows, the WHY dots in tens), DZ miss on a phone, the 7-chapter map at both sizes
  (chapter 1 now has 8 islands: crowded, names cut, still readable).
- **Second batch (same day, HoS: "go ahead with the missing"):** 36 levels, 1,659 facts. Grade 2, before Times 0 and 1: R1 Rows of
  chairs (L03.04), E1 Equal groups of 2, 5, 10 (L03.12), H1 Fair shares (L03.13). Grade 3: D0 Share or make groups (L04.07), before D1.
  Grade 4, chapter 7 after DZ: TA Times as many (L05.04; the card says "3 times as many as 7", the beam's groups are the bar model), FP
  Factor pairs (L05.11; "24 = 6 × ?", numbers with at least three factors). Each has its own card words, steps, example and WHY line.
- **Checked (second batch):** `G6=1 node v2/tests/sky-bridges.js` all green (now also plays H1 at 390x844 and TA at 1366x768); G6 908
  random taps in 300 s at CPU 4x. G6 first found a real bug: a walk from the old road could land after a new road began and wipe its gap
  (then an answer crashed); a new road now cancels the old road's walk and beam. Looked as a boy: TA, H1, FP, R1; word cards now wrap
  smaller so "Share 8 into 2 groups" and "6 times as many as 7" fit a phone; a factor-pair WHY says "36 = 9 × 4".
- **Not a Sky Bridges level (written in the map):** L03.11 odd and even, L04.10 find the pattern rule: neither answer is a length of
  planks, so the lesson is the whole job (or another family's game). Prime and composite (part of L05.11) stay in the lesson too.

## Part two of every core skill (G00): coverage (before seat 2G2)
| Skill (rung) | Levels | Its 2.0 lesson |
|---|---|---|
| MATH.OPS.L02.04 doubles and near doubles | A2 Doubles, A4 Near doubles | not built in 2.0 yet |
| MATH.OPS.L02.05 make 10 | A3 Make 10 | not built in 2.0 yet |
| MATH.OPS.L02.01 add within 20 | A1 Add 0, 1 and 2, A5 Add 8 and 9, A6 All facts to 20 | not built in 2.0 yet |
| MATH.OPS.L02.06 missing number | A7 Missing piece | not built in 2.0 yet |
| MATH.OPS.L02.02 take away within 20 | S1 within 10, S2 within 20 | not built in 2.0 yet |
| MATH.OPS.L03.03 fluent add and take away | FX Fact flash | not built in 2.0 yet |
| MATH.OPS.L04.04 times 0, 1, 2, 5, 10 | M1, M2, M3 | `g3-math/times1` |
| MATH.OPS.L04.05 times 3, 4, 6 | M4, M5, M6 | `g3-math/times2` |
| MATH.OPS.L04.06 times 7, 8, 9 | M7, M8, M9 | `g3-math/times3` |
| MATH.OPS.L04.01 every times fact | MX | `g3-math/times4` |
| MATH.OPS.L04.02 divide | D1, D2 | `g3-math/div2` |
22 levels, 938 facts (1.0's answer keys, unchanged).
- **Complements:** "How to do it" and the "Remember:" line are the lessons' own steps (times 3: a double and one more; times 9: times 10, less one row; divide asks a times question backwards; the Grade 2 strategies: doubles, near doubles, make 10, add 9 as 10 less 1, think addition to take away). The steps never say the answer.
- **Reviews:** 4 of every 20 facts come from levels he already passed, the most missed more often.
- **Reinforces:** a miss shows his own beam (fallen with the hollow left, or long with red extras), the dot picture in the card's colours, the fact said whole and the lesson's step; the same fact comes back 2 facts later, then a new fact of the same level 7 later. No fact repeats in a run.
- **Not covered yet:** multiply by tens (g3-math/times5, MATH.OPS.L04.08) has no level; dividing by sharing (div1) is taught as division facts in D1-D2.

## Checks
- `node v2/tests/sky-bridges.js`: bank (22 levels in order, all 938 facts: key, judge, help, steps never say the answer); a whole A2 road at 1366x768 with 2 misses to the end card and the market; 4 facts of M4 at 390x844 with a miss.
- `node v2/tests/half.js`: the map check FAILS on purpose, and says why: the six Grade 2 fact rungs have no 2.0 lesson yet. That is a real gap (the lessons), not a game fault; the check is not loosened.
- Played as a boy (2026-12-15): 1366x768 A2 (title, the road, a short beam, a long beam, the WHY card, the storm surge, the spires, the Great Gap, the finale, the end card); 390x844 M4 (times beams in groups, long and short misses). Looked at every picture; fixed the boy's spot after crossing, the phone card, the WHY card hiding the gap on a phone.

## Review 1 (fresh reviewer, 2026-12-15): FAIL
Look 2, correctness 3, excitement 2, fun 2, feel 3; G1 3, G4 3, G3 2. Fixed the same day: zero answers (a wrong number for a 0 fact now
lays red planks), "How to do it" no longer gives the answer (times 0, 1 and 10 rules reworded; the worked example never shares a number
with the card), after a miss he types the right answer himself before the beam goes in, the WHY card no longer hides his beam at
1366x768, the storm now costs something (it blows a crystal away when it reaches him), the bar counts first-time rights and the streak
counts only first tries, the finale plays 7.5 s with the end card low, the take-away card colours the known part blue, the phone card fits.
Still open (the big ones): the look (block-figure people, box planks, repeated islands), no music, every turn is the same "type a number"
move (excitement, fun). The gap's width is chosen before the answer is judged (the page never holds the key), so it does not show the
answer's size; the beam's planks do. The answer key is still in the page (SKYBANK.judge), as in every 2.0 game so far (G7: a server judge).

## Open questions
- None for the HoS. Waiting on: the Grade 2 fact lessons in 2.0 (lesson builders), the 1.0 art orders 10-12.

- **Her fact order (Mrs. Khaver's Books 4-7, read 2026-12-16):** x0, 1, 2, 5, 10 and squares; x4 (double the double); x3 (double plus one more group); x9 (x10 take away a group); x6, 7, 8; then divide by 1, 2, 5, 10, 11, 9. Each family has its own strategy and ends with every family so far mixed. Levels M4-M6 (3, 4, 6) could follow her order (4 before 3) and say her strategy in the help; a squares level and x11 are hers too. `docs/v2-all/khaver-core/sources/math-her-books.md`.

## Rebuild (seat 2G2, 2026-12-16)
- Picture order GAMES-SKY-2 sent (10: paint for the people, faces, title). Stand-in: tinted library textures on every figure part, rope texture on bindings.
- Still waiting: those pictures; then review 2 and the HoS look.

## Review 2 (REV4, fresh reviewer, 2026-12-16): Needs work
Look 3, correctness 5, excitement 3, fun 3, feel 4; skill is the mechanic 5 (broccoli test passed). **No wrong answers:** all 1,659 facts worked from the spoken words, every level asks only its own facts, the help steps are true. `node v2/tests/sky-bridges.js` all green; played MX at 1366 and TA at 390 with misses, no errors. Full file: `docs/v2-gallery/reviews/sky-bridges-rev4.json`.
The 3 changes that matter most: (1) the painted people in (block figures and painted 2D friends now share a screen); (2) the phone: the builder is about 20 px and half the screen is empty sky, the card title is cut; (3) one new move per chapter: 16 of 20 turns are still "type a number". Small: "Bridge 21" while the bar says 14 of 20; A5 "10 plus 8" help line; MQ "1 rows of 1".

## Review 2 fixes (seat 2G2, session_01RmCu9rb9hRMJGVfU21fVTS, 2026-12-16)
- **Phone:** shorter gaps on a tall screen (0.72 ×) and the frame a little to the left: the builder is about 50 px (was 20-40), the landing edge shows; the card title shows the level name only on a phone; the banner sits below the crystal chip.
- **Bridge count:** the card says "Bridge 7 of 20" and counts the road's bridges; a fact asked again says "Again" (no new number).
- **Words:** 10 + 8 says "Adding to 10? Keep the 10. The 8 goes in the ones place."; MQ 1 × 1 says "1 row of 1. Times 1: the number stays the same."
- **A new move, "Check the beam"** (bridges 2 and 9, chapter 2 on): a friend says "I built 20!"; he taps It fits (his friend's length goes to THE JUDGE) or Fix it (the keypad opens, he types it). The page still never holds the key. Pressed both buttons in a browser at 390: both land, no errors.
- Test: a chapter 2+ road must have a check turn with two buttons of 64 px or more; chapter 1 must not. `node v2/tests/sky-bridges.js` all green.
- **Still open:** the painted people (waits on order GAMES-SKY-2; the 2D friends and the 3D figures still differ); one more new move for later chapters (two gaps at once) is the next game step; the island seam and the sky band at 1366 not touched yet.

## Re-review (3G, fresh reviewer, 2026-12-16): Needs work
Look 3, correctness 5, excitement 3, fun 4, feel 4. **No wrong answers.** Every small point of review 2 is fixed and seen at 390 and 1366 (builder about 50 px on a phone, title, "Bridge 9 of 20" agrees with the bar, 10 + 8 and 1 × 1 lines). "Check the beam" works both ways and the page never holds the key. Full file: `docs/v2-gallery/reviews/sky-bridges-3g.json`.
The 3 changes that matter most: (1) the painted people (GAMES-SKY-2); (2) "Check the beam" has no beam: lay the friend's planks across the gap so he sees it land, fall short or stick out; (3) clear the friend panel once he chooses (a right "It fits": the friend cheers).

## Re-review fixes (3G's `sky-bridges-3g.json`, 2026-12-16)
- "Check the beam" is now a look-and-judge moment: **Fix it** lays the friend's beam across the gap first (his planks and colours; it falls short with the glowing hollow, sticks out with red planks, or lands), the banner says "Too short!", "Too long!" or "It did fit!", then the keypad opens. **It fits** clears the buttons ("Let's see!") and lays his beam for real; on a right one the friend's face turns happy and says "It fits!".
- The light band in the sky at 1366 (review 2) is gone: it was the seam where the cloud sea's picture repeats (it drifted with the sea); the tiles now meet mirrored.
- Still open: the painted people (order GAMES-SKY-2, not back yet).

## Re-review SKY-2G2-FIX2 (2L, session_012aQwm39Dp3x5v1Hp8qA3vY, 2026-12-16): Needs work
File `docs/v2-gallery/reviews/sky-bridges-2l.json`. Check the beam now shows the friend's beam (3G's change 2 done); the panel clears and the friend cheers (change 3 done). To fix:
1. **Money (must):** Fix it on a beam that fits is paid as right first time: the beam lands, "It did fit! Type its length.", he types the friend's number and gets 10 cents and keeps his streak. Make it a miss (no pay, streak breaks; "It did fit! Next time tap It fits.").
2. After It fits on a wrong beam the WHY card says "You built 8"; name the friend ("Tzvi built 8. It was too short.").
3. Optional: the glowing hollow shows how many planks are missing, so he can count it instead of working the fact; let the beam just fall short or stick out.

## Order GAMES-SKY-2 arrived (2026-12-16): the painted people, faces and title
All 10 pictures came to the Drive art inbox (issue #1489) and are in `art/` with catalog rows. Checked against the order: boys and men only, no text, faces truly transparent. The 7 textures came with smeared edges (not seamless as ordered): the app-ready files use the clean centre, blended so they repeat with no seam (the originals are kept as they came).
- The people (`world.js` PAINT): shirts and tzitzis in white cotton (tinted), trousers and kippahs in grey twill (tinted), the guide's coat and hat in black wool, skin, hair (light hair uses the beard texture), the guide's beard, leather shoes.
- The faces: the painted face sheets replace the built eyes, brows, nose and mouth; the mood picks the face (boy: happy, thinking, "oh!"; guide: warm smile, eager when he points, proud when he cheers). The guide's beard now hangs below his smile.
- The title screen shows the title painting behind the card.
- Also: three new Grade 1 Math map rows (MATH.OPS.L02.02, .05, .06) now name their levels (S1, A3, A7), so the map check passes.

## Level 6: The Cloud Citadel (chapter 8, 2026-12-16)
2L's Level 6 Math plan asked for Sky Bridges levels ("level to come"). Six levels, 152 facts, each written out (op `ex`; the bank works out every answer from the numbers, and a worked line for the WHY card):
X7 Powers and order (OPS.L07.03), P7 Smart order (ALG.L07.05: make 10 or 100, split a number), I7 Add and take away negatives (NUM.L07.01), I8 Times and divide negatives (NUM.L08.02), V7 Letters and roots (ALG.L07.04), Q7 Find x (ALG.L07.06). The program rows now name them.
- A beam is a length, so every answer is a whole number above 0; the integer levels ask only facts with a positive answer (compare and order, and negative answers, stay in the lesson).
- The friend's wrong beam (Who's right?, Check the beam) is the likely mistake: 3² + 5 built as 11 (3 × 2 + 5), 6 × 25 × 4 as 150, −3 + 10 as 13.
- Round answers of 200 and up use planks of 100 (as times tens uses planks of 10); a long card wraps on a phone.

## 2L's review fixes (`sky-bridges-2l.json`, 2026-12-16)
1. **Wrong answer fixed:** Fix it on a friend's beam that fits is now a miss: "It did fit! Next time tap It fits.", no pay, the streak breaks, and the fact comes back later; what he then builds is not right first time. Checked on screen (M4 at 1366: friend built 16, right 16; before 1 right, 10 cents, streak 1; after 1 right, answers 1-0, 10 cents, streak 0).
2. The WHY after a wrong It fits names the friend: "Tzvi built 8. It was too short. ..."
3. The friend's short beam no longer shows the glowing count of the missing planks; he still works the fact.

## Re-review SKY-2G2-FIX3 (REV5, session_011aBuQqi8SFUjsbP7zi7SZR, 2026-12-16): Needs work
File `docs/v2-gallery/reviews/sky-bridges-rev5.json`. 2L's three points are fixed; Level 6's 152 facts all right (recomputed from the card text); the 10 GAMES-SKY-2 pictures pass. To fix:
1. **RULES 12 (must):** Check the beam pays It fits on a coin flip: the friend's length is right half the time, so tapping It fits every time earns 10 cents half the time. After It fits on a right beam, make him type the length (or pay only Fix it + typed length).
2. **Rule 15 (the HoS's note, must):** the WHY card is on screen by 700 ms and covers the gap (almost the whole screen at 390); 4-5 lines, the first repeating the second. Let the fall play first (walkers drop into the net, climb back up; a long beam tips), glowing outline of the right length, then one short line.
3. Bring the camera closer when the boy and Reb Ezra react, so the painted faces are seen.

## Rule 15 built: a miss is seen, not read (seat 2G2, session_01RmCu9pEPE7wsbfQ31woUCD, 2026-12-17)
The HoS's note at the top of this card, and REV5's two musts (`reviews/sky-bridges-rev5.json`):
- **A short beam gives way.** The beam grows plank by plank as before. When it stops short, the boy walks out to its end, it creaks and tips, and he drops into the **safety net** that now hangs under every gap. The net bounces him (a boing), he shrugs, walks over the net to the **rope ladder** on the near cliff and climbs back up to Reb Ezra. Never hurt, never scared: no scream, no thunder on a miss (the lightning flash that used to come with every miss is gone).
- **A long beam tips.** It sticks out past the far rim with its extra planks red, teeters on the rim (it creaks, the camera moves in on the rim), then slides off into the cloud.
- **The right length glows:** once the beam is gone, the whole right beam shows across the gap as a gold outline in the card's colours (gold = look here; red stays for wrong).
- **One short line, no card:** the WHY card is gone from a miss. After the fall: one line, "Too short! 6 × 7 = 42." (a friend's beam: "Tzvi’s beam was too long! ..."), and the keypad comes back for "Now you: build it right". The voice says the line and the lesson's first step. The steps are still one tap away under "How to do it". The keypad steps aside during the fall so it shows on a phone too.
- **The camera** moves close on the boy for the fall and the climb (REV5 point 3: the painted faces are seen), and on the far rim for a long beam.
- **RULES 12 (REV5 must):** a right "It fits" in Check the beam no longer pays or counts (the beam lands, the friend cheers, "It fits! Good eye."); only Fix it with the typed length pays. **Who's right?** now has three friends, not two (a two-person Who's right? that pays is a coin flip: MISTAKES 56).
- Why the boy falls alone: Reb Ezra waits at the top of the ladder and points him back up; an older man in a coat and hat dropping into a net is not the dignified, gentle picture the HoS asked for.
- **Checked:** `node v2/tests/sky-bridges.js` all green; it now fails if a miss does not fall or tip in the world, if a WHY card opens over the world, if the line after a miss is not one short line with the fact, or if a right It fits pays. Looked as a boy at 1366 (A6 short and long) and 390 (M4 short and long), frame by frame.

## GDIR's changes taken (`docs/v2-all/reviews/sky-bridges-great.md`, 2026-12-17, seat 2G2)
1. **Mistakes (6):** done above ('Rule 15 built').
2. **Suspense (2):** the fuse runs only on a road of a level he has passed once. On his first road of a skill, bridges 11-13 are the storm stretch without a timer: "The storm is close! Keep building!", wind, gusts, the boss music. The test fails if the fuse runs on a first road.
3. **Feel (5):** about 2 s from a landing to the next fact (was 4.5-5.5 s); a firmer landing (longer freeze, bigger camera kick); a streak sound that climbs one step with every right answer in a row.
4. **Story (1) and graphics (4):** wait on order GAMES-SKY-4 (sent 2026-12-17: the painted boy, Reb Ezra, villagers, cart, pines, rocks, and the 3-picture opening).
5. **Movement (3):** the windmill sails turn twice as fast; every island pine sways in the wind (harder in a gust). Birds wait: no painting made for this game yet (next kit).

## SKY-R15 review fixed (2026-12-17, seat 2G2)
1L passed rule 15 with 3 small changes; all three done:
1. **Blank frame mid-fall:** the slow-computer helper lowers the picture sharpness and resizes the canvas, which clears it; it now draws again at once, so no frame is empty sky (`world.js`, the `slowT` line).
2. **Card jumping during the fix:** could not make it happen (a watcher on the card and banner over 9 s, three misses, saw no change), so both doors are shut: `next()` does nothing while he builds it right, and a passing banner cannot replace the miss line then. The test now watches the fix screen for 1.5 s after every miss and fails if it changes.
3. **Long-miss outline too faint:** the right length is now plank by plank, 0.62 strong with a gold and a dark edge, and the glow sits behind it (the pulse no longer fades it to 0.2). Seen at 1366: "0 + 6" shows six gold planks across the gap.
4. **People stand still (1L's GREAT-GAMES note):** while they wait, the boy, Reb Ezra and the villagers now make a small life move every 7 s or so, each at his own time: shift weight, shade the eyes and look across the gap, a little bounce (`world.js`, `pose` idle). Sky test 10 OK.

## GAMES-SKY-4 placed (2026-12-17, seat 2G2; PROMPT-V6 section 2A steps 2-3)
- **Painted people:** the boy, Reb Ezra and the four finale villagers are now the painted sheets, on panels that always face the camera. The mood picks the pose: he walks (two steps), thinks while you type, cheers, says "oops" as the beam gives way, climbs the rope ladder; Reb Ezra walks, points, claps, and **kneels at the top of the ladder to help him up**. Code adds only the bob, a lean and small life moves.
- **Painted cart, pines and rocks** in place of the box cart, cone pines and grey rocks.
- **Story opening (GREAT-GAMES 1):** before his first road, three painted pictures, one spoken line each ("Last night a big storm broke the sky bridges." / "The villages are cut off. Our friends are calling us!" / "Take the cart, bridge builder. Your answer is your beam!"), the picture drifting in; on a phone each picture is framed on its people. "Watch the story" on the title brings it back.

## 2026-12-17: THE STORM GATE; gate and net fixed (seat 2G2)
- The last level of each chapter ends in THE STORM GATE: its last 4 bridges at night (game-sky-night-1), lightning (lightning.webp) every few seconds, wind and boss music. No timer (GREAT-GAMES 2).
- HoS look: "the gate looks dumb ... that little net looks dumb". The code-drawn stone gate is replaced by a grove of painted pines and rocks; the safety net and ladder stay hidden and snap open only when a short beam gives way.

## Chapter c9 "The High Peaks" (2026-12-17, 2G2)
Five Grade 7-8 levels for the map rows that said "level to come": F7 fractions × and ÷ (MATH.FRAC.L07.01), RA rationals + and − (MATH.NUM.L08.01), RB rationals × and ÷ (MATH.NUM.L08.03), S8 simplify expressions (MATH.ALG.L08.03), E8 two-step equations (MATH.ALG.L08.04). 24 facts each, every answer a whole number above 0, a worked line for each, a likely wrong answer for the friends' beams. Still to come: story8, ineq8, prop8, scale8, pct8.
