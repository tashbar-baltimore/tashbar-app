# G-BAKE: The Bakery upgrade (MONDAY section 2) — HANDOFF

| Field | Value |
|---|---|
| Seat / session | G-BAKE / session_01Cri5bSAT4nYJupCJ6zQeCx (took over 2026-12-22 18:50 UTC, two-hour rule; steps 1-4 by session_01DTZeS9JBFNr38SzyewA2MM) |
| Lock / work branch | `claude/claim-g-bake-2` / `claude/lucid-bell-bp871w` (merged into `claude/v2-all`; steps 1-4: `claude/claim-g-bake`, `claude/eloquent-fermat-vaz86h`) |
| HoS ask (his words) | "Upgrade ALL games to be genuinely exciting, immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk ... Improve existing games ... reuse art" |
| Files I own | `v2/app/games/bakery/*` (incl. `ride.js`), `v2/tests/bakery.js` |
| Not mine (do not edit) | `stage/stage.js`, `stage/game-kit.js` (CHIZUK), `stage/gfx-kit.js` (GFX-KIT), `games/half.js` |

## Done, step 1 (2026-12-22)
- **The arrived art is placed** (order GAME7-BAKERY, in art/ since 12-20, never used until now): the calm counter `bake-counter-wide` is the play scene (the old crowded painting sat behind the pie); every pie is the painted honey cake `bake-cake-top` (each piece is filled with the picture, so a lifted piece carries its own cake) on a wooden board; the wall clock's hands now sit on the new painting's clock (face at 988,75 of 1100x619).
- **Tzvi Hirsch at the counter** (`bake-tzvi-poses-1..4`): ready with the knife on each order, cheering on a right answer, hand on head on a miss (his own "oops", never at the boy), holding out the box as it goes. The ticket face is the same Tzvi (it was the blond cast picture; the arrived poses are the look now).
- **Abba** (`bake-abba-poses-1..4`) slides in at moments: thumbs up at 3 / 6 / 9 in a row, pointing at a rush order, the shul's list and the Shabbos orders, the oven tray for the kiddush, and once a morning (after order 4, half the time) **the flour joke**: a white flour puff and Abba laughing with flour on his face ("Achoo! Too much flour!"). The joke is never on a wrong answer.
- **Suspense you can see: the Shabbos roll tower** (`g4-bake-roll-top`): every order out drops a roll on the tower (gold for the rush order right the first time); the taller it gets the more it sways; a miss makes it wobble hard ("whoa") and settle. It never falls: a miss never takes away work.
- **Sprinkles**: one pooled layer (48 sparks at most, 10 in Calm) on every right answer, a big burst from the tower on 3 in a row and at the end.
- **Comic customers**: the ticket says who is at the counter when there is no other news (12 warm lines: "Reb Feivel is here. He measures with a ruler!", "Reb Nosson ran here in his slippers!" ...), never the same twice in a morning.
- **The finish**: the delivery bike (`bake-bike`) rides through with the boxes (1.4 s; none in Calm), then the payoff and the end card on the Shabbos street (`bake-shabbos-street`).
- **Faster**: a right answer to the next order 1.7 s -> 1.15 s (a quick first try 1.25 -> 0.9 s), a fixed miss 2.4 -> 2.1 s, the first order 1.5 -> 0.9 s.
- **Chizuk**: `STAGE.right(el, { what })` names what he did ("You found the fair cut!", "the bigger share", "the right fraction" ...). "Fair and square!" (a figure of speech) is now "Fair pieces!".
- Phone (under 760 px): Tzvi, Abba and the tower are hidden so nothing sits near the answer; the ticket face, sprinkles, flour and bike stay.
- Test: `BK_LV=B1,B3 node v2/tests/bakery.js` plays only those levels (a quick look). game-mistakes: bakery clean.

## Done, step 2 (2026-12-22): TICKET RUSH (focus training, `docs/games/FOCUS-TRAINING.md`)
- Opens after a morning with 2 stars or more (7 of 9 right the first time: pressure only once he has the skill), from the map ("Ticket Rush" row), the end card, or `?rush=<level>`.
- A cake on the counter with its dark part (a pie in Grades 1-2, a honey-cake bar in Grade 3); order tickets slide along a rail; he taps only the ticket that names the dark part. **The look-alikes are the real mistakes** (`BAKEBANK.rush`): the light pieces counted, the whole, a different size of piece (Grades 1-2), top and bottom swapped, the bottom counting only the rest, the cut lines counted (Grade 3). No look-alike is ever the same amount as the right one (2 quarters never appears in Grade 1, where its only look-alike would be 1 half).
- **Pressure changes, the skill does not:** every 4 taps the rail speeds up (3-4 right) or slows (0-1 right), 50-230 px/s, with wider or closer spacing. **"Stop the rail"** turns the speed off (4 tickets stand still); 2 misses on one cake stop it by themselves ("Take your time"). A right ticket that slides away costs nothing: it comes back within 4 tickets.
- Each look-alike he taps gets a coaching line for that mistake ("That is the whole cake. Count only the dark pieces."); the end card says which mistakes caught him ("Watch out for: counting the light pieces"). 12 right tickets end the round (about 1-2 minutes). His best per level is kept. Every right ticket is a question for the stage (pay preview, streak, chizuk naming "the right ticket").
- Only `BAKEBANK.judgeRush` says right or wrong. Test: `BK_LV=RUSH node v2/tests/bakery.js` (3,200 bank rounds; a full round at 1366 with a look-alike; 3 tickets at 390).
- FOCUS-TRAINING card: [x] only in the game half, on the skill taught; [x] every tap a real answer, look-alikes the real mistakes; [x] pressure adjusts every 4 answers, skill fixed, misses stop the rail; [x] ends on its own; [x] speed can be turned off; [x] no health words.

## Checks
- `node v2/tests/bakery.js` (all 8 levels, both sizes; about 6 min). `BK_SHOTS=<dir>` saves pictures.
- `node docs/v2-all/program/game-mistakes.js | grep bakery`

## Next (exact)
1. Look at every level at 1366 and 390 with the new scene (B3 babka line, B3B-D bars and pans, B4 mixed).
2. Done: Ticket Rush (step 2). Next idea if time: Ticket Rush rounds that mix the level before (review of a mastered skill).
3. Fresh review by another seat (REV-G-BAKE), then a real Chromebook FPS (DOM only, no 3D: expected light).

## Open / waiting
- Waits on: a fresh review (another seat) and a person look at both sizes. Not DONE until then.

## Fresh review rev1 (REV-G-BAKE, 2026-12-22)
`docs/v2-gallery/reviews/bakery-gbake-rev1.json`: 0 wrong, ships. Must-fix: (1) Ticket Rush: .bk-rmodel.bk-in uses the -50% bk-up keyframes, so each new cake shows half a screen left (over Tzvi) for 0.35 s, then snaps; give it its own translateY keyframes. (2) The box miss line 'That is not what the order says.' should name what he boxed and what was wanted.

## Step 3 (2026-12-22 ~15:15 UTC): REV-G-BAKE rev1 must-fixes done
- MUST 1: Ticket Rush cake no longer slides in from the left over Tzvi: `.bk-rmodel.bk-in` has its own `bk-rin` rise (no -50%). Checked: cake x stays 361 px while it rises 428 → 391 px at 1366.
- MUST 2: the box miss now names what he did and what was wanted (`boxMiss(k)` in game.js): "That is 2 pieces. One quarter is 1 piece." / "That is 1 piece. 3 fourths are 3 pieces." / "That is 1 piece. The whole pie is 3 pieces." Printed for all 13 box orders.
- Checks: `BK_LV=B1,B2,RUSH node v2/tests/bakery.js` FAILS 0.
- Still waits on: a person look, Chromebook FPS.
- Nice-to-haves from REV-G-BAKE rev1, also done: (a) a stake he sees coming: the shul's mark on the roll tower ("The shul: 3 of 8", `goal()` from `shelf()`, counts orders out = R.done), "One more order..." from Abba at 7, gold flag + burst + "The shul has its Shabbos rolls! Yasher koach!" at 8 (Abba lines only at 760 px and up; the tower is hidden on phones); (b) the waiting customers on a miss stand by the door (bk-wait at left 66-70%), never on Tzvi's apron. Checks: `BK_LV=B1,B3D` FAILS 0, looked at 1366 miss and order 7.
- (c) Ticket Rush on a phone: gap and speed scale to the rail (`rsc`, `rgap`: 2-3 tickets in view, never overlapping, about the same seconds per ticket as a Chromebook); with the rail stopped the 4 tickets sit in two rows of two (`.bk-rail.two`), and starting it again lays out a fresh line (`rfill`). Checked at 390 (B1 words, B3E numbers) and 1366.
- Not done from the nice-to-haves: hold the next question a beat after "right" (the waits are 1150/900/2100 ms already).

## Step 4 (2026-12-22, 16:35 UTC): the challah in the oven (REV-G-BAKE rev1: danger 3, "not much at stake")
- With the last Shabbos orders (and from the first order in B4, the Erev Shabbos rush) a challah goes in the oven: a ring fills by the counter (42 s; 95 s in B4). At 3/4 it glows hot, "Smells done!", a bell. If the orders are not out yet, Abba slides it out "Just in time! Golden challah!" It never burns: suspense, never a loss. The end card adds "The challah came out golden, right on time!" or "Abba pulled the challah out just in time!".
- Phones: the ring would cover the gold button, so it is hidden there (like the roll tower) and Tzvi Hirsch's bubble says it ("The challah is in the oven!", "The challah smells done! Quick!", "Abba got the challah out just in time!").
- Each oven's timers check that it is still the same morning (leaving and starting another never fires an old oven).
- Checks: `BK_LV=B1,B4 node docs/v2-all/program/run-test.js $PWD/v2/tests/bakery.js` FAILS 0 (6 OKS); looked at 1366 (B1 order 16, B4 order 17 and end card) and 390.
- The rev1 nice-to-have "hold the next question a beat" is covered by the shared kit (the praise note lasts 1 s and leaves when words appear under it).
- Waits on: a fresh rev2 (another seat), a person look, Chromebook FPS.

## Step 5 (2026-12-22, 19:40 UTC): THE DELIVERY RUN, GAME LOOP FIRST (MONDAY: "a real normal racing game, not a quiz with effects")
- **Before:** the morning ended with the delivery bike riding by on its own (1.4 s, autopilot); every move in the game was stop-and-answer.
- **Now he rides it** (`ride.js`, one canvas for the street, DOM for labels, basket and words): steer 3 lanes (Up/Down, W/S, tap a lane, swipe), pedal or brake (hold Right/Left), hop a plank or a wandering cat (Space, swipe up, a Hop button on touch). House fronts (game-e4-*) and cobbles stream by; the sky turns gold toward candle lighting as the boxes go out. Bumps cost time only.
- **The skill is the route:** 10 families wait along the street, one per lane, each holding an order label; the box in his basket shows a cake with its dark part (`BAKEBANK.rush`). The lane he rides into when he reaches them is his answer (`BAKEBANK.judgeRush`). The other labels are the real naming mistakes. Right lanes come from a shuffled bag of 3 (balanced, never a cycle); never steering earns 0-1 of 10 first tries (test).
- **Advantage from the math:** every 3 first tries in a row = a tailwind (1.5x speed for 3 s, 1 s off his time). **A miss:** "Not ours!", that mistake's coaching line, a wobble; the same box rides on to the next families in new places. 2 misses on one box: the next families wait for him ("Take your time"), the clock stops, the 3 How-to steps show. "Stop at each family" turns the speed pressure off (kept per device).
- **Pressure (FOCUS-TRAINING):** every 4 answers 3-4 right speeds the street up (x1.12, up to 1.6), 0-1 slows it (x0.82, down to 0.65); the skill never moves.
- **Replay:** his best time per level is the record (a see-through bike shows where his best run was; ahead/behind at each delivery). Stars are only for first tries (10 = 3, 8-9 = 2). End card: gold "Ride again" (Enter), "The bakery" or "Back to the lesson". A run is about 2.5 minutes.
- Opens: the map row "Delivery Run" (any morning he finished), "Ride the deliveries" on every morning's end card, `?ride=<level>`.
- Checks: `BK_LV=B1,RUSH,RIDE node v2/tests/bakery.js` FAILS 0 (RIDE: 10 boxes by keys with one coached miss and Enter rides again; never-steering cannot earn 2 stars and the bike waits; 390 by tapping the labels). game-mistakes: bakery clean. Looked at 1366 and 390 (headless, 60 fps simulated; not a Chromebook).

## Step 6 (2026-12-22, ~20:15 UTC): fresh review rev2 must-fixes done
`docs/v2-gallery/reviews/bakery-gbake-rev2.json` (independent reviewer): 0 wrong answers in 20,000 rounds per level; scores 3-4, none below 3; ships:false for MUST 1. Fixed:
- MUST 1 soft lock: `go()` no longer clears `stopFor`, so Enter / a family tap frees the waiting bike for good. Test: the never-steering ride presses Enter at each wait and fails if the bike stays stopped.
- MUST 2 phone: the bike waits where the families are on screen (`min(1.9 bike widths, 80% of the width)`); looked at 390 waiting (3 labels visible) and Enter rides on.
- MUST 3: after 2 misses the wait keeps the how ("Take your time. Bottom: count all the pieces. Top: count the dark ones. Then tap that family."); the test checks it.
- Nice-to-haves (gaming): the right lane is now random each row, never the same lane 3 rows running (the bag of 3 gave away each group's last lane); look-alikes with the top smaller than the bottom come first, so skipping top-heavy labels is no shortcut in Grade 3.
- Checks: `BK_LV=RIDE node v2/tests/bakery.js` FAILS 0 (never steering: 4 of 10). Still open from rev2: the pedal change is hard to see, the label covers the bike at the answer, lanes tight at 390.

## Next (exact, after step 6)
1. A re-check of rev2's MUSTs by a reviewer who did not build it (rev3), then the RULES KEPT line can be considered.
2. Level-matched rides for Grade 3 (now every level rides on naming the part, like Ticket Rush): B3B equal fractions (the label that is the same amount), B3C wholes, B3D compare (ride to the bigger share).
3. A person look on the board link `/games/bakery/index.html?ride=B1` at both sizes, and a real Chromebook frame rate.
