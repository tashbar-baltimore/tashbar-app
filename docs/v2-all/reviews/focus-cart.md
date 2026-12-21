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

## Review 4 (fresh, 2026-12-20)

Reviewer: a fourth fresh Claude session that did not write the game or reviews 1-3. Judged the game at 6c21613dc (merged as 54a264851).
Read: GREAT-GAMES.md, ZOOM-AND-TRICKS.md, FOCUS-TRAINING.md, CLAUDE.md "Khan Academy level ... IRONCLAD" and "Plain words";
`focus-cart/game.js`, `bank.js`, `cart.css`, `stage/focus.js`, the card, order FOCUS-CART-1, the art catalog rows. Looked at all 20
screenshots (d-01..09 with d-02c, p-01..09 with p-02c) and stuck-d (stuck-d is from before the stacked-basket fix). Ran
`node v2/tests/focus-cart.js` (7 ok, 762 rows) and `game-mistakes.js focus-cart -v` (clean, 254 items). My own probe (scratch, not in the
project): the three bank files in a node vm, every fact of T1-T4, 1 and 2 look-alikes at closeness 1-3, 8 times each (12,192 rows,
1,501 different reason lines), every right basket checked against a × b, every "That is a × b" / "a + b" / "n too many" / turned-digits
line against its basket, every "n rows of m" line against the picture `way(it, k)` draws (k rows of the other number).

**Review 3's "To reach 4", item by item:**
- Zoom never shows the right basket before the catch: **done for the speed.** The row now rushes when he settles on any lane within
  2.5 s and holds it 0.6 s, right or wrong (`tick()` 497-502); only a right quick catch gets a trick. **But a new tell was missed: the
  golden basket.** On the "gold" road (road 3 of every session, `TWISTS[G.road % 4]`), about 1 row in 3 has its right basket's tag
  painted glowing gold before the catch (`spawn()` line 152: "only the right one can be golden"; `.fc-tag.gold` glow), and the road
  opens with the spoken line "Look for golden baskets!". On those rows he finds the answer by colour alone.
- "Next" lines said as rows to match the picture: **done** (853 of 870 "next" lines pass). Left: 10 T1 lines for 0 and 1 facts where
  the "way" look-alike has the same value and `F.lures` overwrites its `k` (focus.js line 63), so the picture shows another fact
  (1 × 5, caught 10: "That is 2 rows of 5. One row too many." shown with 5 rows of 1; 0 × 4, caught 4: "1 rows of 4" with no picture).
- Reason box below the fact card: **done** ("This is the answer." stays seen, d-05, p-05).
- "Learn it" teaches the mistake first: **mostly done** (`mistake()`: turned digits, added, mixed-up fact, rows). A missed step gets
  only "Do each step. Check each number."; a counting slip ("2 too many") gets nothing. The Learn-it-after-a-kind screen is not in the
  screenshots (d-07 = d-08 = the stuck "Let's learn this one."; p-07 is the same-fact bar).
- Words, the five lines: **done** (no "quick way", no vague "twice" lines, no un-taught way in T1).
- Story: **done** in part: the cart boy is in opening 3 (d-02c), the baskets stack on the ground by the cart in town (d-06, p-06).
- Suspense: **done** (last 3 rows 1.12x, "3 more to the town!", last road at dusk with boss music lighting lamps).
- Movement: a friend on every road who cheers; on the phone the boy stays on screen (p-04).
- Counters: **done** ("Your cart 1 of 10" and "Town 1 · 1/10" agree, d-04).
- **Graphics: FOCUS-CART-1 is no longer on order. It arrived and is in `art/` (commit cde41d48d, before the last C-FOCUS commit):
  `game-cart-boy-sheet-1..4`, `game-cart-baskets-1..3`, `game-cart-load-1..2`, catalog rows "not used yet". The game still draws
  the Sky Bridges boy and cart and the Midbar Dash dates basket (`BOX`, game.js 45-54).** So ingredient 4 is not capped by art on
  order; it waits on a code swap. (The order file's status line still says SENT.)

### Scores

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story with a goal | 3 | Clear stake and ending (Friday, fill each town's stall, sunset "Good Shabbos!"), the cart boy now in the opening, baskets stack by the cart in town, a strip of today's towns. But it is still a "fruit" cart with no fruit: borrowed dates baskets, an empty Sky Bridges cart, and the town pile is dates. The fruit art is in `art/` and unused, so this is a code step, not art on order. |
| 2 | Suspense | 4 | Rising stretch before each town (banner, music up, last 3 a little quicker), sky to dusk over the session, last road with boss music and lamps lighting per right basket. Thin: the last road reuses the road-4 "lamps" twist, so the finale plays only a little differently. |
| 3 | Movement | 3 | Parallax, scrolling road, 2-frame walk, cheer/oops poses, basket flies to the cart, road kick, camera push, a friend on every road. But the friend stands on the horizon line and reads as floating in the sky (d-03, d-04, p-03); no wind, water or other people move; the walk is 2 frames of a borrowed sheet. The 4-cell cart-boy sheet (walk, walk, cheer, stumble) is in `art/` and unused. |
| 4 | Painted graphics | 3 | All library art, nothing drawn in code, painted towns and roads. The pieces he acts on are borrowed (dates basket that looks empty under its tag, Sky Bridges cart and boy). **Not capped by art on order:** FOCUS-CART-1 has arrived (9 files in `art/`); swapping them in is code work. |
| 5 | Feel | 4 | Answer at once, hit-stop, road kick, coin, sparkle, climbing music, streak names, 5 tricks never twice in a row, and the zoom now rushes the row for any settled lane, so the speed no longer gives the answer. |
| 6 | A miss costs | 4 | Cart stops, oops pose, stone sound, one basket out, streak ends, the fact comes back 2 rows later; a miss is quieter than a right. |
| 7 | Something new | 4 | Each road a new place and twist (friend, golden baskets, lamps), dusk last road with boss music, tricks, the card fades at the top steps. |
| 8 | Progress he keeps | 4 | "Town n · x/10" at both sizes, counters agree, stars per town, towns strip, towns kept per day and in total, money jar (PREVIEW). |
| 9 | Sound and music | 4 | Climbing and boss music, distinct right/wrong/whoosh/golden sounds, every line spoken, mute always there. |
| 10 | Skill is the action | 4 | Every catch is a times fact at the lesson's numbers, 1 in 5 review in T2/T3, only pressure climbs. (The golden tell is scored under 11b.) |
| 11 | It teaches | 3 | Sub-scores below (b 3). |

| 11 | Point | Score | Why |
|---|---|---|---|
| a | Lesson level = that lesson's skill and numbers | 4 | T1 0, 1, 2, 5, 10; T2 3, 4, 6 times 3-9 plus T1 review; T3 7, 8, 9 times 3-9 plus T2 review; T4 all 2-10. Way lines only for tables already taught. |
| b | No passing by fast taps or guesses | 3 | The speed tell is gone. But on the gold road about 1 row in 3 marks the right basket with a glowing gold tag before the catch, and the game says "Look for golden baskets!": he can catch by colour, not by the fact. |
| c | Wrong shows why, one plain line with the picture | 4 | One spoken line plus the rows picture, right basket ringed, the fact card stays seen; "next" lines now name the rows the picture shows. Left: 10 T1 lines (0 and 1 facts) whose picture shows another fact, and "1 rows" in 56 lines. |
| d | Same mistake twice -> the lesson's teaching | 4 | Same fact twice: "Learn it" -> the lesson's way with this fact's rows (p-07, p-08). Same kind twice in the last 5: the bar names it and "Learn it" opens with a line on that mistake (digits, added, mixed-up fact, rows), then the way. Weak spots: a missed step gets only "Do each step. Check each number."; a counting slip gets "The same mistake again." with no line. |
| e | Levels climb | 4 | Pressure climbs (speed, 2 look-alikes, closer, card fades), a new place each road, T1-T4 as lessons finish. |
| f | Earlier skills mixed | 4 | T2, T3 mix 1 in 5 earlier facts; T4 every fact. |

- **Feel (Khan Academy level): 3.** Big, painted, very few words, every catch is the fact, tricks and road twists help. But the
  pieces he catches still look like empty borrowed baskets on a fruit-cart game (the real fruit baskets sit unused in `art/`), the
  friend floats on the horizon, and on the gold road the colour does the thinking for him.
- **Words: 1** (any unclear line = 1):
  - "That is 1 rows of 2. One row too few." (and 55 more "1 rows of ..." lines in T1 and T4): say "1 row of 2".
  - "That is 2 rows of 5. One row too many." for 1 × 5 shown with a picture of 5 rows of 1 (and 9 more T1 0/1 lines): words and picture disagree.
  - "Do each step. Check each number." (Learn it after two missed steps): he is not told which step; say the step, e.g. "Take away one 6, not 10."
  - "The same mistake again. Learn it now." (two counting slips): name it, e.g. "You took 2 too many again."
  - "You took the answer to another fact again." (hard for the youngest reader): name the fact, e.g. "54 is 6 × 9 again. We want 7 × 8."
  - "Look for golden baskets!" is clear, but it tells him to catch by colour (11b).

### FOCUS-TRAINING checklist

| Item | Result |
|---|---|
| Only in the game half, on a skill the lesson taught | Pass |
| Every catch and skip a real answer; look-alikes the real mistakes | Pass for the look-alikes; **Fail** on rule 1 ("if a boy could do well without knowing the math ... not allowed") while the golden tag marks the right basket before the catch |
| Pressure every few answers; skill never moves; repeated misses -> How to do it | Pass |
| About 15-20 minutes, ends on its own | Pass |
| Steering and speed can be turned off | Pass (d-09, p-09) |
| No ADHD or health words | Pass (test) |
| Money set by the server, right answers only | Pass (PREVIEW jar) |

### Wrong answers

None. 12,192 rows, exactly one right basket each, always a × b; no look-alike equals the answer; every "That is a × b", "a + b",
"n too many", "n rows of m" and turned-digits line equals its basket; every "a × b is c" inside a line is true. Not false but wrong
with the picture: the 10 T1 lines above (picture of another fact), from the `k` overwrite in `F.lures` (focus.js line 63: the way
slip sets `k` on the last look-alike even when its own `add` was a duplicate and did nothing).

### To reach 4

- **11b, FOCUS rule 1 (code, first):** a golden basket must never mark the answer before the catch: let any basket be golden
  (golden wrong ones are a trap), or turn the right one gold only after he catches it; change "Look for golden baskets!" to match.
- **4 Graphics, 1 Story, 3 Movement, Feel (code, art is in):** swap FOCUS-CART-1 into `BOX`: `game-cart-boy-sheet-1..4` for walk,
  cheer and oops, `game-cart-baskets-1..3` for the road baskets (numbers on the blank tags), `game-cart-load-1..2` for the cart filling
  and the town pile; set the order file's status to ARRIVED and the catalog rows' "used in". Then look again at both sizes.
- **3 Movement:** stand the friend on the road's edge (feet on the dirt, not on the horizon), and let him turn and cheer.
- **11c and words:** in `F.lures` set `k` only when the way slip was really added (fixes the 10 T1 pictures); write "1 row", not "1 rows".
- **11d and words:** after two missed steps, say the step he missed with this fact's numbers; after two counting slips, name it
  ("You took 2 too many again."); name the other fact in the mixed-up line.
- **Screenshots:** add the Learn-it bar and panel after a named mistake kind (not only the stuck panel), and a gold-road row.

### Verdict

**Not ready.** No wrong answers; tests clean; 2, 5, 6, 7, 8, 9, 10 at 4 (5 lifted by the zoom fix). Under 4: 1, 3, 4, 11 (b 3);
words 1; feel 3; and the FOCUS-TRAINING rule-1 item fails while a golden tag marks the right basket.
Capped only by art on order: **nothing.** FOCUS-CART-1 has arrived and is in `art/`, unused; 4 (and most of 1, 3 and feel) now waits
on a code swap, not on art.

## Review 5 (fresh, 2026-12-20)

Reviewer: a fifth fresh Claude session that did not write the game or reviews 1-4. Judged the game at 4ac1d7588 (after 5700f1f98).
Read: GREAT-GAMES.md, ZOOM-AND-TRICKS.md, FOCUS-TRAINING.md, CLAUDE.md "Khan Academy level ... IRONCLAD" and "Plain words";
`focus-cart/game.js`, `bank.js`, `cart.css`, `stage/focus.js`, the card, the FOCUS-CART-1 order and catalog rows. Looked at all 26
screenshots (d-01..12 with d-02c, p-01..12 with p-02c). Ran `node v2/tests/focus-cart.js` (7 ok, 762 rows) and
`game-mistakes.js focus-cart -v` (clean, 254 items). My own probe (scratch, not in the project): the three bank files in a node vm,
`way`, `mistake`, `KIND` and `again` lifted from game.js; every fact of T1-T4, 1 and 2 look-alikes at closeness 1-3, 8 times each
(12,192 rows, 337 different reason lines); every right basket against a × b; every "That is a × b", "a + b", "n too many",
turned-digits and "n rows of m" line against its basket; every "n rows of m" line against the picture `way(it, k)` draws (same
"of m", one row more or less, "too few"/"too many" the right way round); every way step ("Double 12 is 24", "Half of 40 is 20");
every `again()` and `mistake()` line.

**Review 4's "To reach 4", item by item:**
- Gold tag must not mark the answer: **done.** `spawn()` gilds a random basket on 40% of gold-road rows, right or wrong (d-12: the
  gold tag is on 60 for 5 × 6); the road line is now "Gold baskets! Take one only if it is right." A golden look-alike is a real trap.
- FOCUS-CART-1 swapped in: **done.** The cart boy (walk 1-2, cheer, oops) pulls the real cart on the road and in opening 3; the road
  baskets are the apple, pear and orange baskets with the number on the tag; caught baskets sit in the cart; the town shows the heaped
  cart (`game-cart-load-2`) and a 4-3-2-1 stack (d-06, p-06). Order file says ARRIVED, catalog rows say "used in". (`load-1` unused.)
- k/picture match: **done for every fact a picture can show.** The `k` overwrite is gone (`add()` sets `k` only when it adds). All
  "n rows of m" lines agree with the picture. Left: the 20 T1 lines for 0 facts ("That is 1 rows of 5. One row too many.") have
  `k = 0`, so `way()` draws 0 rows and **no picture shows**.
- "1 row": **done for b - 1 and a - 1, missed for b + 1 and a + 1.** The two "too many" lines never check for 1, so every 0 fact in T1
  still says "That is 1 rows of N." (20 lines; T2-T4 clean).
- Named repeat mistakes: **mostly done.** Learn it now opens with the mistake in this fact's numbers ("You took 40. That is 10 × 4.
  Half is 20.", p-08; "The answer is 63, not 36. Look at the first digit.", d-08). The mixed-up line names the fact. But the bar for
  two step slips still says only "The same step went wrong again." (p-07), and three bar lines can be untrue (below).
- Friend position: **done.** He is at the far edge of the road, feet on the dirt (d-03, p-03), and cheers on a right catch. He is
  always in the jump-for-joy picture, so he reads as hopping in place.
- Screenshots: **done** (bar and Learn-it after a kind: p-07, p-08, d-07, d-08; gold road: d-12).

### Scores

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story with a goal | 4 | Friday, the towns need fruit for Shabbos; the cart boy is the one in opening 3 and on the road; caught fruit baskets ride in the cart; each town shows his heaped cart and the stall stack; a strip of today's towns; dusk last road; "Good Shabbos!". Thin: the end is a panel, not a scene. |
| 2 | Suspense | 4 | Rising stretch before each town (banner "3 more to the town!", music up, last 3 quicker), sky to dusk, boss music on the last road with lamps lighting. The finale reuses the lamps twist. |
| 3 | Movement | 4 | His own 4-pose sheet (walk, walk, cheer, oops), parallax, scrolling road, hit-stop and road kick, basket flies into the cart, camera push on streaks, friend at the road's edge who cheers. Thin: the friend is one jump picture all the time; no wind or water moves (waterfall and sea are still). |
| 4 | Painted graphics | 4 | All library art, nothing drawn in code; the pieces he catches are now real fruit baskets with a number tag, the boy and cart are his own, the payoff cart is heaped with fruit. Small: the "Your cart" counter icon is a plain tan oval. |
| 5 | Feel | 4 | Answer at once, hit-stop, kick, coin, sparkle, climbing music, streak names, 5 tricks never twice in a row; the zoom rushes the row for any settled lane, so speed gives nothing away. |
| 6 | A miss costs | 4 | Cart stops, oops pose, stone sound, one basket out, streak ends, the fact returns 2 rows later; quieter than a right. |
| 7 | Something new | 4 | A new place and twist each road (friend, gold trap, lamps), dusk last road with boss music, tricks, the card fades at the top steps. |
| 8 | Progress he keeps | 4 | "Town n · x/10" and "Your cart x of 10" agree, stars per town, towns strip, towns kept per day and in total, money jar (PREVIEW). |
| 9 | Sound and music | 4 | Climbing and boss music, clear right/wrong/whoosh/golden sounds, every line spoken, mute always there. |
| 10 | Skill is the action | 4 | Every catch is a times fact at the lesson's numbers; 1 in 5 review in T2/T3; only pressure climbs. |
| 11 | It teaches | 4 | Sub-scores below; c and d are at 4 with the weak spots named. |

| 11 | Point | Score | Why |
|---|---|---|---|
| a | Lesson level = that lesson's skill and numbers | 4 | T1 0, 1, 2, 5, 10 (85 facts); T2 3, 4, 6 times 3-9 plus T1 review (40); T3 7, 8, 9 times 3-9 plus T2 review (48); T4 2-10 (81). Way lines only for tables already taught. |
| b | No passing by fast taps or guesses | 4 | Speed tell gone (Review 3), colour tell gone: gold falls on any basket, and the road says take it only if it is right. |
| c | Wrong shows why, one plain line with the picture | 4 | One spoken line plus the rows picture, right basket ringed, fact card stays seen. Every "n rows of m" line now matches its picture. Left: 20 T1 lines (0 facts) say "1 rows" and show no picture. |
| d | Same mistake twice -> the lesson's teaching | 4 | Same fact twice: bar then Learn it with this fact's way and rows (d-10, d-11). Same kind twice in the last 5: the bar names the kind and Learn it opens with that mistake in this fact's numbers, then the way (d-07/d-08, p-07/p-08). Weak: the step-slip bar is vague; three bar lines can be untrue; for 0 and 1 facts Learn it says "Count the rows: 0 rows of 5." / "1 rows of 5." (0 rows: no picture). |
| e | Levels climb | 4 | Pressure climbs (speed, 2 look-alikes, closer, card fades), a new place each road, T1-T4 as lessons finish. |
| f | Earlier skills mixed | 4 | T2, T3 mix 1 in 5 earlier facts; T4 every fact. |

- **Feel (Khan Academy level): 4.** Big painted road, his own boy and cart, real fruit baskets with the number on the tag, few
  words, every catch is the fact, the cart fills and the town stack is worth seeing. Not higher: the friend never changes picture and
  the Learn-it panel is a plain dots card.
- **Words: 1** (any unclear or untrue line = 1):
  - "That is 1 rows of 5. One row too many." (20 T1 lines, every 0 × n and n × 0): say "1 row of 5", and it shows no picture.
  - "Count the rows: 0 rows of 5." and "Count the rows: 1 rows of 5." (Learn it after two row slips on 0 and 1 facts): there are no
    rows to count in 0 rows; "1 rows". Say e.g. "0 rows of 5 is 0." / "1 row of 5 is 5."
  - "The same step went wrong again." (bar after two step slips, p-07): the youngest reader does not know which step; and the two slips
    can be different steps (a 9 slip, then a 5 slip), so "the same" is not true. Say the step: "You took 10 × 4 again. Take half."
  - "You took 56 again. That is 7 × 8." (bar after two mixed-up facts): the kind is counted, not the number, so after 54 for 7 × 8 and
    then 56 for 6 × 9 it says "You took 56 again" when he never took 56 before. Untrue.
  - "You took 2 too many again." / "You took 1 too many again." (bar after two counting slips): the first slip may have been 1 too
    many and the second 2 too many; "2 too many again" is then untrue. Same for the 0-fact slip ("0 rows make 0."), where "You took 5
    too many again" follows a different number.
  - Phone (p-08): "That is 10 × / 4." breaks the fact over two lines; keep "10 × 4" on one line.
  - (d-02c shows "You pull tne cart" in the caption; the source says "the", so it is a frame of the caption drawing in. Look once.)

### FOCUS-TRAINING checklist

| Item | Result |
|---|---|
| Only in the game half, on a skill the lesson taught | Pass |
| Every catch and skip a real answer; look-alikes the real mistakes | Pass (the gold tag no longer marks the answer) |
| Pressure every few answers; skill never moves; repeated misses -> How to do it | Pass |
| About 15-20 minutes, ends on its own | Pass |
| Steering and speed can be turned off | Pass (d-09, p-09) |
| No ADHD or health words | Pass (test) |
| Money set by the server, right answers only | Pass (PREVIEW jar) |

### Wrong answers

No wrong math. 12,192 rows, exactly one right basket each, always a × b; no look-alike equals the answer or another basket; every
"That is a × b", "a + b", "n too many", "n rows of m", turned-digits and way-step line is true; every "n rows of m" line matches its
picture. **Untrue lines (blocking):** the three "again" bar lines above ("You took 56 again", "You took 2 too many again", "The same
step went wrong again") can state a repeat that did not happen, because `again()` is called when the *kind* repeats, not the number
or the step.

### To reach 4

- **Words, 11c (focus.js `F.lures`):** the two "too many" `next` lines need the same 1 check as the "too few" ones ("1 row of");
  for 0 facts give the `next` lure a `k` that draws a picture (or no `next` lure at all on 0 facts; use the "0 rows make 0" line).
- **Words, 11d (game.js `again()`, `twice()`):** say only what is true: keep the last wrong value and step of each kind, and say
  "again" only when the number (mixup, off) or the step (way) is the same; otherwise name this one ("You took 56. That is 7 × 8.").
  Replace "The same step went wrong again." with this fact's step ("You took 40. That is 10 × 4. Take half.").
- **Words, 11d (game.js `mistake()`):** for 0 and 1 facts do not say "Count the rows: 0 rows of 5." / "1 rows of 5."; say
  "0 rows of 5 is 0." / "1 row of 5 is 5." (and draw 1 row).
- **Phone:** keep "10 × 4" together in the Learn-it line (a no-break space around ×).
- Not blocking, for 3 and feel: give the friend a second picture (stand, then jump on a right catch).

### Verdict

**Not ready.** Every ingredient 1-11 is now at 4 (1, 3, 4 and 11b lifted by the art swap and the gold fix), feel 4, the
FOCUS-TRAINING checklist passes, tests clean, no wrong math. It fails only on **words (1)**: "1 rows" and missing pictures on the
T1 0 facts, the vague step bar, and three "again" lines that can be untrue. These are small code fixes in `focus.js` and `game.js`;
after them, a quick re-check of the words is enough.

## Review 6 (fresh, 2026-12-20)

Reviewer: a sixth fresh Claude session that did not write the game or reviews 1-5. Judged the game at fb6f2de1c (the word fixes of
f6b9ffb36 in). Read: GREAT-GAMES.md, ZOOM-AND-TRICKS.md, FOCUS-TRAINING.md, CLAUDE.md "Khan Academy level ... IRONCLAD" and "Plain
words"; `focus-cart/game.js`, `bank.js`, `stage/focus.js`, the card, Review 5. Looked at all 26 screenshots (d-01..12 with d-02c,
p-01..12 with p-02c). Ran `node v2/tests/focus-cart.js` (7 ok, 762 rows) and `game-mistakes.js focus-cart -v` (clean, 254 items).
My own probe (scratch, not in the project): the sky bank, `focus.js` and the cart bank in a node vm; `way`, `mistake`, `KIND` and
`again` lifted from game.js; every fact of T1-T4, 1 and 2 look-alikes at closeness 1-3, 8 rows each; every right basket against the
judge and a × b; every "n rows of m", "a × b", "a + b", "n too many" line against its basket; every "n rows of m" line against the
picture `way(it, k)` draws; every Learn-it first line and the steps for every fact; `again()` for pairs of same-kind misses across
each level, each "again" checked against the miss before it. 805 different reason lines, 808 Learn-it lines, 43 bar shapes.

**Review 5's "To reach 4", item by item:**
- "1 rows" and 0 facts (focus.js): **done.** No "1 rows" anywhere; 0 facts get no row look-alike (their look-alike is "0 rows make
  0."); every "n rows of m" line now matches its picture, including "That is 0 rows of 5. One row too few." on 5 × 1 (1 row drawn).
- `again()` says "again" only when true: **done.** In every same-kind pair the probe built, "again" follows only the same number
  (mixup), the same off-by (off), the same step line (way), or a kind that is itself the repeat (rows, digits, added). Otherwise it
  names this one: "You took 1 too many. Count again.", "You took 32. 4 × 7 is 28. Double it.", "You took 20. Learn the steps." The
  vague "The same step went wrong again." is gone.
- `mistake()` for 0 and 1 facts: **done.** "1 row of 5 is 5. Count the rows."; no 0-row Learn-it line any more.
- Phone, "10 × 4" on one line: **done** in code (`nb()` puts no-break spaces around × in the reason, the bar, the first line and the
  steps).
- Friend's second picture (not blocking): **not done.** He is still the jump-for-joy picture all the time.

### Scores

| # | Ingredient | Score | Why |
|---|---|---|---|
| 1 | Story with a goal | 4 | Friday, the towns need fruit for Shabbos; the cart boy in opening 3 is the one on the road; caught baskets ride in the cart; each town shows the heaped cart and the stall stack; towns strip; dusk last road; "Good Shabbos!". Thin: the end is a panel, not a scene. |
| 2 | Suspense | 4 | "3 more to the town!" with the music up and the last 3 a little quicker, the sun going down over the session, boss music and lamps on the last road. |
| 3 | Movement | 4 | His own walk, cheer and oops poses, parallax, scrolling road, hit-stop and road kick, the basket flies into the cart, camera push on streaks, tricks. Thin: the friend is one picture that hops in place; the waterfall and sea are still. |
| 4 | Painted graphics | 4 | All library art: his boy and cart, real fruit baskets with a number tag, the heaped cart in town, painted towns. Small: the "Your cart" icon is a plain tan oval. |
| 5 | Feel | 4 | Answer at once, hit-stop, kick, coin, sparkle, climbing music, streak names, 5 tricks never twice in a row, zoom. |
| 6 | A miss costs | 4 | The cart stops, oops pose, stone sound, one basket out, streak ends, the fact comes back 2 rows later; quieter than a right. |
| 7 | Something new | 4 | A new place and twist each road (friend, gold trap, lamps), dusk last road with boss music, the card fades at the top steps. |
| 8 | Progress he keeps | 4 | "Town n · x/10" and "Your cart x of 10", stars per town, towns strip, towns kept per day and in total, money jar (PREVIEW). |
| 9 | Sound and music | 4 | Climbing and boss music, clear right, wrong, whoosh and golden sounds, every line spoken, mute always there. |
| 10 | Skill is the action | 4 | Every catch is a times fact at the lesson's numbers; 1 in 5 review in T2 and T3; only the pressure climbs. |
| 11 | It teaches | 4 | Sub-scores below. |

| 11 | Point | Score | Why |
|---|---|---|---|
| a | Lesson level = that lesson's skill and numbers | 4 | T1 0, 1, 2, 5, 10; T2 3, 4, 6 times 3-9 plus review; T3 7, 8, 9 times 3-9 plus review; T4 every fact. Step lines only for tables already taught. |
| b | No passing by fast taps or guesses | 4 | Each row has one right basket and real look-alikes in random lanes; gold falls on any basket; zoom only after the answer. |
| c | Wrong shows why, one plain line with the picture | 4 | One spoken line plus the rows picture, right basket ringed (d-05, p-05). Every row line matches its picture. 0 facts show no dots (nothing to draw), which is fair. |
| d | Same mistake twice -> the lesson's teaching | 4 | Same fact twice: "You missed 3 × 4 again. Learn it now." then the lesson's way with this fact's rows (d-10, d-11, p-10, p-11). Same kind twice: a true line that names it (p-07 "You turned the digits around again."), then Learn it opens with that mistake in this fact's numbers (p-08 "The answer is 63, not 36. Look at the first digit."). |
| e | Levels climb | 4 | Pressure climbs (speed, 2 look-alikes, closer, card fades), a new place each road, T1-T4 as lessons finish. |
| f | Earlier skills mixed | 4 | T2 and T3 mix 1 in 5 earlier facts; T4 every fact. |

- **Feel (Khan Academy level): 4.** Big painted road, his own boy and cart, real fruit baskets with the number on the tag, few
  words, every catch is the fact, the cart fills and the town stack is worth seeing. Not higher: the friend never changes picture,
  the Learn-it panel is a plain dots card.
- **Words: 4.** I read every line (opening 3 scenes, start, chooser, fact card, Right!/This is the answer., the 805 reason lines,
  the 43 bar shapes, the 808 Learn-it lines, the way steps for every fact, twist banners, streak names, tricks, town, end, Settings,
  "Come back tomorrow"). Every line is true in the case it is shown, and the youngest Grade 3 reader can tell what it means. No line
  counts against Words. Small things, not blocking (true and understandable, but could be plainer):
  - T1 10 × 0 and 0 × 10, Learn it: "Write 0. Put a 0 after it. That is 0." Doing it gives "00". The lesson's own rule is "Zero
    groups, or groups of zero: 0." Use the 0 way for any fact with a 0 (in `way()`, pick k = 0 first when a or b is 0); the same
    makes 5 × 0 ("10 × 0 = 0. Half of 0 is 0.") and 2 × 0 ("Double 0.") plainer.
  - "0 rows make 0." on 5 × 0 and 10 × 0 (the fact reads as 5 rows); "Times 0 is always 0." fits both ways round.
  - "You took the wrong number of rows again." He took a basket, not rows; "Again, one row too many or too few." says it plainer.
  - No line says how to move: "Catch the answer." A first-time boy finds it by tapping a basket or a lane; a short first-road line
    ("Tap a lane to move the cart.") would remove the guess.
  - (d-02c "You pull tne cart" is a frame of the caption drawing in; p-02c shows "the". Fine.)

### FOCUS-TRAINING checklist

| Item | Result |
|---|---|
| Only in the game half, on a skill the lesson taught | Pass |
| Every catch and skip a real answer; look-alikes the real mistakes | Pass |
| Pressure every few answers; skill never moves; repeated misses -> How to do it | Pass (d-07 "Let's learn this one.") |
| About 15-20 minutes, ends on its own | Pass |
| Steering and speed can be turned off | Pass (d-09, p-09) |
| No ADHD or health words | Pass (test) |
| Money set by the server, right answers only | Pass (PREVIEW jar) |

### Wrong answers

None. Every row has exactly one right basket, always a × b and the judge's answer; no look-alike equals the answer or another
basket; every "That is a × b", "a + b", "n too many", "n rows of m", turned-digits, mix-up and way-step line is true; every "n rows
of m" line matches its picture; every "again" is a real repeat.

### To reach 4

Nothing blocks. Every ingredient 1-11 and Words and Feel are at 4. Worth doing next (not blocking):
- `way()`: use the 0 way for any fact with a 0 (no "Write 0. Put a 0 after it." for 10 × 0).
- "0 rows make 0." -> "Times 0 is always 0."; "You took the wrong number of rows again." -> a plainer line.
- A first-road line that says how to move the cart.
- For 3 and feel: give the friend a second picture (stand, then jump on a right catch).

### Verdict

**Ready.** Every ingredient 1-11 is at 4, Words 4, Feel 4, the FOCUS-TRAINING checklist passes, tests clean, no wrong answers and
no untrue lines. Review 5's word failures are all fixed. The small items above are for the next pass.
