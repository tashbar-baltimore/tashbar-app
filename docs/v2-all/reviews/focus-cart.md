# Fresh review: The Fruit Cart (row C-FOCUS), 2026-12-20

Reviewer: a fresh Claude session that did not write the game. Looked at: `v2/app/games/focus-cart/` (game.js, bank.js, cart.css),
`v2/app/stage/focus.js`, `SKYHELP.steps`, the card `docs/v2-all/pieces/focus-cart.md`, the lesson `v2/app/g3-math/times3.js`
(and the number ranges in times1, 2, 4), and all 18 screenshots (1366x768 and 390x844: start, opening, row coming, right,
look-alike, town, after 3 misses, How to do it, Settings). Ran `node v2/tests/focus-cart.js` (all 7 ok) and
`node docs/v2-all/program/game-mistakes.js focus-cart -v` (clean, 298 items). Ran every fact of all 4 levels through the judge and
20 rows each: every right value equals a × b, every row has exactly one right basket.

## 1. GREAT-GAMES scores

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story with a goal | 3 | Clear, warm 3-scene opening (towns need fruit for Shabbos), sun sets as the session goes. But nothing is at stake: every town says "The stall is full" and the end says "All the towns have fruit" even if he caught nothing. The boy pulling the cart (green shirt, sky-bridges sheet) is not any of the boys in the opening. |
| 2 | Suspense | 2 | The sky turns gold then dusk and the Shabbos bar fills, but there is no rising stretch per road and no final "boss" road that feels different; the session simply stops on the clock. |
| 3 | Movement | 3 | Parallax hills, houses and lamps, road scroll, 2-frame walk, cheer and oops poses, baskets fly into the cart. No people on the road, no wind, water or camera moves. |
| 4 | Painted graphics | 3 | All library art (no code-drawn things), good painted road and towns. The "fruit baskets" look empty (camp-prop basket), the cart boy is a different cast from the opening/payoff boys, and the game's own picture order (FOCUS-CART-1) is not in yet. |
| 5 | Feel | 3 | Answer shows at once, coin, sparkle sound, basket flies to cart, cheer pose, music level climbs with the streak. No hit-stop or camera kick, and no zoom/trick (`ZOOM-AND-TRICKS.md`): capped at 3. |
| 6 | A miss costs | 3 | Miss: stone sound, cart stalls, oops pose, one-line reason, streak lost, fact comes back 2 rows later; quieter than a right. But a wrong basket still counts toward the 10 that reach the town, the town payoff is the same, and the Shabbos finale comes on time either way: the wrong-on-purpose test does not pass ("further from the goal" fails). |
| 7 | Something new | 2 | Each road is a new place (4 backdrops) and the top steps fade the fact card. No new move, twist or surprise in 15 minutes of the same row-after-row action; no zoom/trick (cap 3). |
| 8 | Progress he can keep | 3 | Cart fills, "0 of 10", Shabbos bar, stars per town, money jar (PREVIEW). Nothing unlocks or builds across days, no road map ahead, no saved place. On the phone "Your cart" and "Shabbos" labels are hidden, so the bar has no meaning. |
| 9 | Sound and music | 4 | Music that climbs with the streak, distinct right/wrong/whoosh/jingle sounds, the fact and every reason spoken, mute button always there. |
| 10 | Skill is the action | 4 | Every catch is a times fact; it opens on the lesson's level from `half.js`; mixed review; only pressure climbs. |
| 11 | It teaches | 3 | See sub-scores: the round and the finale can be "passed" with no right answers, the wrong-answer line has no picture, and the twice-missed teaching can be skipped with "Got it". |

### 11. It teaches: sub-scores

| | Point | Score | Why |
|---|---|---|---|
| a | Lesson level practices exactly that lesson's skill and numbers | 4 | T3 = 7, 8, 9 tables with the other factor 3 and up, as times3. But it also asks ×10 facts (7 × 10, 10 × 9) the lesson never uses (its range is 3-9); T2 asks 2 × 4, 2 × 6 (times2 uses 3/4-9). The card says "times 2 to 10", the bank says "3 to 10": both wrong against the lesson. |
| b | No round passed by fast taps or guesses | 2 | Each single answer needs the fact (guess = 1 in 2 at warm-up, 1 in 3 after; doing nothing is wrong). But a road ends after 10 rows right or wrong, the town says "The stall is full" with 1 star at 0 right, and the session ends with "All the towns have fruit. Good Shabbos!" whatever he did. |
| c | Wrong answer shows why in one plain line with the picture | 3 | One short line, spoken, at the basket ("That is 10 × 7. Take half."), the fact card shows the right product and the right basket gets a green ring. No picture of the fact (rows) on a miss; and at both sizes the reason bubble covers the green-ringed right basket (d-05, p-05). |
| d | Same mistake twice sends back to the lesson's teaching for it | 3 | Same fact missed twice opens a bar "7 × 8 slipped twice. See how." with the lesson's steps and an array, but its gold button is "Got it", which skips the teaching. It tracks the fact, not the mistake: falling for "adding instead of times" on 3 different facts never sends him back. |
| e | Levels climb | 3 | By the focus rule the skill stays put; only the pressure climbs (speed, 2 look-alikes, closer ones, the card fades). No harder numbers, stories or new kind of road inside a level. |
| f | Earlier skills come back mixed | 4 | T2 and T3 mix in 1 in 5 from the earlier tables; T4 is every fact. T1 has none (first lesson, fine). |

## 2. Feel and words

- **Feel: 3.** At 1366 and 390 it is big, painted, almost no words, one fact card: close to Khan Academy level and every tap means something. But 15 minutes of the same row-after-row action with only the backdrop changing gets repetitive, and the payoff is the same panel every town.
- **Words: 1** (rule: any unclear or grown-up line scores 1). Lines:
  - "7 × 8 slipped twice. See how." ("slipped" is a figure of speech; say "You missed 7 × 8 two times. Let's see how.")
  - "Look again." on the fact card after a miss, when the row is already gone and he cannot look again.
  - "Times 9: times 10, less one row." ("less" as minus is grown-up shorthand; "take away one row").
  - "Slow down. Here is how." shown when he is stuck at the slowest pace (it blames speed, not the skill).
  - "Off: tap the basket with the answer." (unclear what "Off" refers to); the "Speed" switch name.
  - "Count the groups again." as the reason for 10 on 0 × 5, or 19 on 3 × 3 (it does not say what is wrong).

## 3. FOCUS-TRAINING checklist

| Item | Result | Evidence |
|---|---|---|
| Focus training only in the game half, on a taught skill | Pass | `half.js` lines 361-365 open it after SHOW ME of times1-4 on that lesson's skill code. |
| Every catch and skip is a real answer; look-alikes are the real mistakes | Pass, with weak spots | `FOCUS.lures`: next fact, 54 for 7 × 8, the lesson's own quick-way slips (match times3 `way`: take away 10, plus 4, plus 2), add instead of times, turned digits. Weak: filler "count again" values not real mistakes (19 for 3 × 3; 1, 2, 10 for 0 × 5) and 33 = "11 × 3" for 10 × 3 (beyond the grade). |
| Pressure adjusts every few answers; skill never moves; repeated misses lead to How to do it | Pass | `FOCUS.pressure` every 4; 7 steps change only speed/lures/closeness/fade; 3 of 5 wrong at step 0 opens "How to do it" (d-07/d-08). |
| Session about 15-20 minutes, ends on its own | Pass | `F.session` 15 min, paused in menus, per day; "Come back tomorrow" after. |
| Steering and speed can be turned off | Pass | Settings switches (d-09) and `?steer=0&speed=0`; tested "calm way". |
| No ADHD or health words | Pass | Test "no health or ADHD words on any screen"; none in code or card. |
| (rule 3) No pressure on a shaky skill | Pass | Warm-up stays at step 0 until 8 of the first 10. |
| (rule 3) Money only from the server, for right answers only | Pass (preview) | Stage jar with server rates, marked PREVIEW; pays on right only. |

## 4. Wrong answers or wrong facts

- No wrong answer: all 298 facts and 894+ rows judged right, one right basket per row.
- No false reason line found (checked 7 × 8, 9 × 6, 6 × 7, 4 × 8, 0 × 5, 1 × 7, 10 × 3, 3 × 3, 2 × 9, 5 × 5, 8 × 8, 9 × 9).
- Fact error on the card only: "times3: 7, 8 and 9 times 2 to 10"; the lesson uses 3 to 9 and the bank uses 3 to 10.

## 5. One change that lifts each score under 4

- **1 Story:** make the towns depend on him: a town's stall gets only the baskets he caught right, and the finale shows how many towns he filled.
- **2 Suspense:** a last road before Shabbos that looks and plays differently (dusk, lamps lighting, a run of fast rows to reach the last town before candle-lighting).
- **3 Movement:** people at the roadside and in the towns who look and cheer as the cart passes, plus a small camera push on a streak.
- **4 Graphics:** get FOCUS-CART-1 in: the same boy as the opening pulling a cart, baskets that visibly hold fruit.
- **5 Feel:** add the zoom-and-trick (`ZOOM-AND-TRICKS.md`): when he knows a fact fast, the cart zooms and a new small trick each time; plus hit-stop on a catch.
- **6 Miss:** a wrong basket does not count toward the 10; the cart goes back (one basket falls out), so 10 wrong is further from the town.
- **7 New:** a new twist every road (a bridge where only 2 lanes are open, a guest boy who calls the fact, a hidden golden basket).
- **8 Progress:** a road map of the towns that fills across days and keeps his place; show the labels on the phone.
- **11 It teaches:** tie progress to right answers (fixes b), add the small rows picture to the miss line and keep the right basket in view (c), make "How to do it" the gold button on a twice-missed fact and track the mistake kind (d).
- **11a:** limit T3 to the other factor 3-9 and T2 to 3/4-9, as the lessons do; fix the card.
- **Feel:** a twist per road (see 7) so 15 minutes is not one screen repeated.
- **Words:** rewrite the six lines above in plain words.

## 6. Verdict

**Not ready.** No wrong answers, the focus-training checklist passes, and the tests are clean, but ingredients 1, 2, 3, 4, 5, 6, 7, 8 and 11 are under 4, and words score 1.

## Review 2 (fresh, 2026-12-20)

Reviewer: a second fresh Claude session that did not write the game or review 1. Judged the game as it is now. Read: FOCUS-TRAINING.md,
GREAT-GAMES.md, ZOOM-AND-TRICKS.md 1-3, BUILDER-PROMPT "Khan Academy level" and "Plain words"; `focus-cart/game.js`, `bank.js`,
`cart.css`, `stage/focus.js`, the `GKIT.miss` bar, the card, `half.js` rows 400-404, times2/times3 number ranges, order FOCUS-CART-1.
Looked at all 18 screenshots (d-01..09 at 1366x768, p-01..09 at 390x844). Ran `node v2/tests/focus-cart.js` (7 ok, 807 rows) and
`game-mistakes.js focus-cart -v` (clean, 269 items). Ran my own probe (scratch, not in the project): 8 instant right steers per run.

**Probe result (the main finding):** in the normal mode (steering and speed on) the zoom and the tricks never happen. A catch is
judged only when the row reaches the cart, so "quick" (`performance.now() - r.t0 < BASE_T * 0.55` = 3.41 s) depends on the pressure
step, not on how fast he knew it. Measured land times: step 0, 6.40 s; top step, 3.46-3.55 s at 1366 and 3.76-3.83 s at 390. Tricks
counted: **0 of 24** instant right answers, even at the top step. Only the calm way (a tap) can zoom.

### Scores

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story with a goal | 3 | Clear 3-scene opening, and now there is a stake: only right baskets fill a stall, the end counts the towns he filled. But every town payoff is the same market-square panel with no sign of his fruit on the stall, the finale is a text panel, and the cart boy (green shirt) is not one of the opening boys. |
| 2 | Suspense | 3 | The sky goes gold then dusk, the Shabbos bar fills, the last road gets the boss music and a banner. The last road plays exactly like the others (same rows, same pace), and no road has a rising stretch toward its town. |
| 3 | Movement | 3 | Parallax hills, houses, lamps, scrolling road, 2-frame walk, cheer/oops poses, basket flies to the cart, road kick. No people at the roadside or in towns, no wind or water, no camera move; the friend is a still picture swaying. |
| 4 | Painted graphics | 3 | All library art, no code-drawn things. The baskets are empty (camp-prop basket), the cart stays empty, the friend (kabc cast, larger scale, jumping pose) hangs over the horizon (d-07, p-07). **Capped by art on order: FOCUS-CART-1** (fruit baskets, cart load, cart boy sheet). |
| 5 | Feel | 3 | Answer shows at once, hit-stop 0.12 s, road kick, coin, sparkle, cheer, music climbs with the streak, streak names rotate. But zoom and tricks never fire in the normal mode (probe above): capped at 3 by ZOOM-AND-TRICKS. |
| 6 | A miss costs | 4 | Cart stops, oops pose, stone sound, one basket falls out, streak ends, fact back 2 rows later, about 2 s pause. Wrong-on-purpose passes: 10 wrong leaves the cart empty and no town is reached. |
| 7 | Something new | 3 | A new place and twist each road (friend, golden baskets, lamps, last road at sunset), fade card at the top steps. Capped at 3: the tricks that should change every time never play. |
| 8 | Progress he keeps | 3 | Cart count, Town n bar, stars per town, towns kept per day and in total, money jar (PREVIEW). On the phone the "0 of 10" count is hidden (p-03..p-07: only a basket icon); no map of today's towns ahead. |
| 9 | Sound and music | 4 | Music that climbs, boss music on the last road, distinct right/wrong/whoosh/golden/jingle sounds, fact and reasons spoken, mute always there. |
| 10 | Skill is the action | 4 | Every catch is a times fact; opens at the lesson's skill from `half.js`; 1 in 5 review; only pressure climbs. |
| 11 | It teaches | 3 | Sub-scores below (c and d at 3). |

| 11 | Point | Score | Why |
|---|---|---|---|
| a | Lesson level = that lesson's skill and numbers | 4 | T3: 7, 8, 9 with the other factor 3-9 (times3 uses R(3, 9)), plus times2 review. (T2 still allows 2 × 3, 2 × 4, 2 × 6; times2 uses 3/4-9. Not the pair under review.) |
| b | No passing by fast taps or guesses | 4 | Stalls fill only with right catches; a random lane is right 1 time in 3; warm-up needs 8 of 10; 3 of 5 wrong stops for "How to do it". |
| c | Wrong shows why, one plain line with the picture | 3 | One spoken line plus a rows picture, the right basket ringed and in view. But the picture can contradict the line: 6 × 7, caught 28, says "3 × 7 is 21. Double it." (6 rows of 7, split 3 + 3) while the picture is 7 rows of 6 split 5 + 2 (p-05). On the phone the line wraps one word per line ("3 × 7 is / 21. / Double / it.") and the box covers the fact card's "This is the answer." at both sizes. |
| d | Same mistake twice -> the lesson's teaching | 3 | Same fact twice: "Learn it" is the only button, opens the lesson's way with this fact's numbers and rows (d-07, d-08). But the same-kind trigger works only on two misses in a row, and then says "You missed 7 × 4 again" for a fact he missed once (untrue); and it shows the fact's way, not the mistake (twice "digits turned around" gets the 9 × 3 way). |
| e | Levels climb | 4 | By FOCUS rule 2.3 the skill stays; the climb is pressure (speed, 2 look-alikes, closer ones, the card fades so he must hold the fact in mind), a new place each road, and up the ladder T1-T4 as he finishes lessons. |
| f | Earlier skills mixed | 4 | T2 and T3 mix 1 in 5 from earlier tables; T4 every fact. |

- **Feel (Khan Academy level): 3.** Big, painted, almost no words, every tap is the fact. But for 15 minutes it is the same row after row with empty baskets and no zoom or trick, so it gets repetitive.
- **Words: 1** (any unclear line = 1):
  - "Light the lamps on this road." (he is not told how; the lamps glow by themselves as right baskets come in). Say "Each right basket lights a lamp."
  - "You missed 7 × 4 again. Learn it now." when the trigger was the same kind of mistake on a different fact (he did not miss 7 × 4 before).
  - "3 × 7 is 21. Double it." for 6 × 7 with a picture of 7 rows (the words and the picture disagree).
- **Pair (times3 -> T3): 4.** Exactly 7, 8, 9 times 3-9, the lesson's quick ways as the look-alikes (take away 10 not one row; plus 4; plus 2), and its own way in "How to do it".

### FOCUS-TRAINING checklist

| Item | Result |
|---|---|
| Only in the game half, on a skill the lesson taught | Pass (`half.js` 401-404) |
| Every catch and skip a real answer; look-alikes the real mistakes | Pass (filler "2 too many" only where a fact has few real slips) |
| Pressure every few answers; skill never moves; repeated misses -> How to do it | Pass |
| About 15-20 minutes, ends on its own | Pass (15 min, per day, "Come back tomorrow") |
| Steering and speed can be turned off | Pass (Settings, `?steer=0&speed=0`) |
| No ADHD or health words | Pass |
| Money set by the server, right answers only | Pass (PREVIEW jar at server rates; FOCUS-TRAINING "Money, like every game" line in) |

### Wrong answers

None. 807 rows, one right basket each; every reason line I checked is true (7 × 8, 6 × 7, 9 × 6, 4 × 9, 0 × 5, 1 × 7, 3 × 3, 9 × 3).
The only false line is the "again" line in 11d above.

### One change per score under 4

- **5 Feel and 7 New (one fix lifts both):** make zoom real in the normal mode: time from the row appearing to when he steers into the right lane; if quick, the row rushes to the cart (zoom) and the trick plays. Today it is 0 tricks in 24 instant answers.
- **1 Story:** the town payoff shows his baskets going onto the stall, and the finale shows every town he filled (needs FOCUS-CART-1 load art); the opening shows the boy who pulls the cart.
- **2 Suspense:** a rising stretch at the end of each road (the town gate grows on the horizon, the last 3 rows come quicker), and a last road that plays differently (each right basket lights a lamp against the dark).
- **3 Movement:** people at the roadside and in town who turn and cheer as the cart passes; a small camera push on a streak; the 4-frame walk from FOCUS-CART-1.
- **4 Graphics (art on order):** FOCUS-CART-1 in (fruit in the baskets, fruit piling in the cart, the cart boy); the friend in the same scale, standing by the road.
- **8 Progress:** show "n of 10" on the phone; a strip of today's towns with the filled stalls.
- **11c:** draw the rows picture for the factor the reason line talks about; give the phone reason box a full-width line; keep it off the fact card.
- **11d:** for the same kind of mistake, say what the mistake is ("Again the digits got turned around.") and teach that; count it within the last 5 answers, not only back to back.
- **Words:** rewrite the three lines above.
- **Feel (Khan):** the zoom fix plus the stall/load art.

### Verdict

**Not ready.** No wrong answers, the FOCUS-TRAINING checklist passes, tests clean, the miss now costs (6 at 4). Under 4: 1, 2, 3, 4, 5, 7, 8, 11 (c, d); feel 3; words 1.
Capped only by art on order (FOCUS-CART-1): 4 graphics; partly 1 story (the stall and cart filling) and 3 movement (walk frames).
Not capped by art: 5 and 7 (zoom never fires: a code fix), 2, 8, 11c, 11d, words.

## Review 3 (fresh, 2026-12-20)

Reviewer: a third fresh Claude session that did not write the game or reviews 1-2. Judged the game as it is now (last commit
71da17062). Read: GREAT-GAMES.md, FOCUS-TRAINING.md, ZOOM-AND-TRICKS.md lines 9-30, CLAUDE.md "Khan Academy level ... IRONCLAD" and
"Plain words"; `focus-cart/game.js`, `bank.js`, `cart.css`, `stage/focus.js`, the card, order FOCUS-CART-1. Looked at all 18
screenshots (d-01..09, p-01..09) and stuck-d. Ran `node v2/tests/focus-cart.js` (7 ok, 762 rows) and `game-mistakes.js focus-cart -v`
(clean, 254 items). Ran my own probe (scratch, not in the project): every fact of T1-T4, 5 rows each (1270 rows), and all 628
different reason lines checked by script ("That is a × b" and "a + b" equal the look-alike), plus the picture each line is shown with.

**Main new finding: the zoom gives the answer away.** `tick()` sets `G.row.quick` whenever his lane holds the right basket in the first
2.5 s, and clears it when he leaves that lane; while `quick`, the row moves 3.2 times faster. So the row visibly rushes the moment he
is in the right lane, and slows when he leaves it. A boy who steers up and down in the first 2.5 s sees which lane is right without
knowing the fact; a boy who happens to stand in the right lane (1 time in 3) gets the rush and a trick for doing nothing. This breaks
ZOOM-AND-TRICKS line 10 ("Zoom only shortens the waiting after he answers") and FOCUS-TRAINING rule 1 ("If a boy could do well
without knowing the math ... it is not allowed"). Fix: the zoom may start only after the catch (judge at `arrive()`, then speed up the
next row / the walk), never change the row's speed before he is committed.

**Second finding: the picture still disagrees with the line for "one row too few/many".** The way-slip lines now match their picture
(review 2's 6 × 7 case is fixed). But the "next" look-alikes (the most common kind, 854 of 2540 lures) use the fact's lesson picture,
and in 404 of 870 lines the changed number is not the rows in the picture. Example (T3): 7 × 3, picture 7 rows of 3, caught 14:
"That is 7 × 2. One row too few." (in the picture one row too few is 18). True in the other direction, but the words and picture
disagree, as review 2 flagged.

### Scores

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story with a goal | 3 | Stake is real (only right baskets fill a stall; the end counts towns filled; towns strip). The cart now rolls into town and the baskets go up. But they float in mid-air over the wall, with no stall under them (d-06, stuck-d); on the phone the cart sits on top of a boy (p-06). The cart boy is still not one of the opening boys (FOCUS-CART-1 keeps the Sky Bridges boy, so art alone does not fix this). |
| 2 | Suspense | 3 | "3 more to the town!" banner with the music turned up, sky to dusk, boss music on the last road. The rows do not come quicker near a town, and the last road plays exactly like the others. |
| 3 | Movement | 3 | Parallax, scrolling road, 2-frame walk, cheer/oops, basket flies to the cart, road kick, camera push on 5 in a row, cart rolls into town. Still no people at the roadside except the friend on 1 road in 4; no wind or water. On p-04 the boy is missing from the screen during "Flip!" (check the trick at 390). |
| 4 | Painted graphics | 3 | All library art, nothing drawn in code. Baskets are the borrowed dates basket, cart and boy borrowed from Sky Bridges. **Capped by art on order FOCUS-CART-1** (fruit baskets, cart load, cart boy). Not only art: the floating stall baskets and the phone payoff overlap are layout. |
| 5 | Feel | 3 | Answer at once, hit-stop, road kick, coin, sparkle, climbing music, streak names, tricks now fire (tests: "Hop!", "Flip!"), never the same twice. But the zoom is built so it shows the answer before he commits (finding above), which breaks ZOOM-AND-TRICKS; until fixed it cannot score 4. |
| 6 | A miss costs | 4 | Cart stops, oops pose, stone sound, one basket out of the cart, streak ends, fact back 2 rows later. Wrong-on-purpose passes. |
| 7 | Something new | 4 | A new place and a twist each road (friend, golden baskets, lamps), last road at sunset with boss music, tricks that change, the card fades at the top steps. |
| 8 | Progress he keeps | 4 | "Town n · x/10" now on the phone (p-03), stars per town, towns kept per day and in total, a strip of today's towns, money jar (PREVIEW). Small: the "Your cart 0 of 10" pill reads 0 while "Town 1 · 1/10" reads 1 (d-04, d-05); two counters should agree. |
| 9 | Sound and music | 4 | Climbing music, boss music, distinct right/wrong/whoosh/golden/jingle, every line spoken, mute always there. |
| 10 | Skill is the action | 4 | Every catch is a times fact, opens at the lesson's skill, 1 in 5 review, only pressure climbs. (The zoom tell is scored under 11b.) |
| 11 | It teaches | 3 | Sub-scores below (b 2; c, d 3). |

| 11 | Point | Score | Why |
|---|---|---|---|
| a | Lesson level = that lesson's skill and numbers | 4 | T3: 7, 8, 9 times 3-9 plus times2 review; T2 now 3-9 (no 2 × facts). Small: T1 look-alike lines use ways T1 never taught ("3 × 1 is 3. Double it." for 6 × 1). |
| b | No passing by fast taps or guesses | 2 | Stalls fill only with right catches and a random lane is right 1 in 3, but the row speeds up when he is in the right lane (finding above): he can find the answer by steering and watching the speed. |
| c | Wrong shows why, one plain line with the picture | 3 | One spoken line plus a rows picture, the right basket ringed and in view, way-slip pictures now match. But "one row too few/many" lines disagree with the picture in 404 of 870 cases; the reason box still covers "This is the answer." on the fact card at both sizes (d-05, p-05). |
| d | Same mistake twice -> the lesson's teaching | 3 | Same fact twice: "Learn it" opens the lesson's way with this fact's numbers and rows (p-07). Same kind twice in the last 5: the bar now names it ("The digits got turned around twice.", no untrue "again"). But "Learn it" then teaches the fact's way, not the mistake (twice turned digits gets "10 × 8 is 80. Take away one 8"). The Learn it bar itself is not in the screenshots (d-07 = d-08). |
| e | Levels climb | 4 | Pressure climbs (speed, 2 look-alikes, closer, card fades), a new place each road, T1-T4 as lessons finish. |
| f | Earlier skills mixed | 4 | T2, T3 mix 1 in 5 earlier facts; T4 every fact. |

- **Feel (Khan Academy level): 3.** Big, painted, almost no words, every catch is the fact, and the tricks and twists help. But the
  zoom gives answers away (a tapping-game shortcut), the stall payoff floats, and the borrowed empty-looking baskets keep it below the bar.
- **Words: 1** (any unclear line = 1):
  - "The quick way went wrong twice." ("quick way" is a grown-up name for a method; say what went wrong: "10 × 8 take away 8, not 10.")
  - "Two facts got mixed up twice." (he cannot tell which facts or what to do).
  - "One row too many or too few, twice." (which one? say "You took one row too many two times.")
  - "That is 7 × 2. One row too few." shown with a picture of 7 rows of 3 (words and picture disagree; about half the "next" lines).
  - "3 × 1 is 3. Double it." for 6 × 1 in T1 (a way the T1 boy was not taught).

### FOCUS-TRAINING checklist

| Item | Result |
|---|---|
| Only in the game half, on a skill the lesson taught | Pass |
| Every catch and skip a real answer; look-alikes the real mistakes | Pass for the look-alikes; **Fail** on rule 1 while the row's speed tells the right lane |
| Pressure every few answers; skill never moves; repeated misses -> How to do it | Pass |
| About 15-20 minutes, ends on its own | Pass |
| Steering and speed can be turned off | Pass (d-09, p-09) |
| No ADHD or health words | Pass (test) |
| Money set by the server, right answers only | Pass (PREVIEW jar) |

### Wrong answers

None. 1270 rows, one right basket each, always a × b; 628 reason lines, every "That is a × b" / "a + b" equals the look-alike, every
way-slip line true (sampled 7 × 8, 9 × 6, 6 × 7, 8 × 4, 9 × 5, 7 × 4, 4 × 5, 3 × 8, 8 × 9, 7 × 3, 9 × 8, 10 × 10, 0 × 5, 6 × 1).
No false fact; the faults are the picture/line mismatch (11c) and the speed tell (11b).

### To reach 4

- **11b, 5, FOCUS rule 1 (code, first):** never change the row's speed before the catch. Judge at `arrive()`; if he was in the right lane early and stayed, zoom the walk and the next row and play the trick after the catch.
- **11c:** for "next" look-alikes draw the picture in the direction the line talks about (rows = the number that changed), or say it that way ("7 rows of 2. One in each row too few."); move the reason box below the fact card so "This is the answer." stays seen.
- **11d:** after a named mistake kind, "Learn it" teaches that mistake (turned digits: read the tens first; one row too many: count the rows on the picture; added: rows of, not plus), then the fact.
- **Words:** rewrite the five lines above.
- **1 Story:** the opening shows the boy who pulls the cart; the baskets land on a stall (or in the stall's crates on the town picture), not in the air; fix the phone payoff overlap.
- **2 Suspense:** the last 3 rows before a town come a little quicker (pressure only, not the skill), and the last road plays differently (lamps light against the dark per right basket).
- **3 Movement:** people by the road on every road who turn and cheer; check the "Flip!" trick keeps the boy on screen at 390.
- **4 Graphics (art on order, FOCUS-CART-1):** fruit baskets, cart load, cart boy sheet; plus the layout fixes in 1.
- **8 (small):** make "Your cart n of 10" and "Town n · x/10" show the same number.
- **Feel:** the zoom fix, the stall landing and the fruit art.

### Verdict

**Not ready.** No wrong answers; tests clean; 6, 7, 8, 9, 10 at 4. Under 4: 1, 2, 3, 4, 5, 11 (b 2, c 3, d 3); words 1; feel 3; and the
FOCUS-TRAINING rule-1 item fails while the row's speed shows the right lane. Capped only by art on order (FOCUS-CART-1): 4 graphics
(apart from the stall/overlap layout). Not capped by art: 5 and 11b (zoom tell, a code fix), 11c, 11d, 2, 3, words, and most of 1.
From review 2's list, done: zoom fires, named repeat mistakes in the last 5, way pictures match, phone count, lamps line, town scene.
Not done: reason box off the fact card, the "next"-line pictures, teaching the mistake itself, rising stretch, people by the road.
