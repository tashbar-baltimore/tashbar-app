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
