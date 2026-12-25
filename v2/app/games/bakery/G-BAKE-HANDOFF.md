# G-BAKE: The Bakery upgrade (MONDAY section 2) — HANDOFF

| Field | Value |
|---|---|
| Seat / session | G-BAKE / **session_013cXNjfPWmyqtpC5MsJMnBS** (took over 2026-12-25 13:45 UTC, two-hour rule: Bakery quiet since 12-24 07:34; DEPTH 1; branch `claude/vigilant-galileo-rpwtiy`, steps 8-11 brought in exact from `claude/stoic-brown-fph2jh` as 5b539cc67). Before: session_01CJTs1cgrh4yCiJyQ7oyHRJ (took over 2026-12-24 ~05:30 UTC, two-hour rule: no Bakery commit since 12-23 14:55; step 8, rev3 MUSTs). Before: session_016N866v3ik5YqgWqd6mGXun (step 7), session_01TScHB4oWTqhW6LSLvPKLBL (02:45, no commit), session_01Cri5bSAT4nYJupCJ6zQeCx (steps 5-6), session_01DTZeS9JBFNr38SzyewA2MM (steps 1-4) |
| Lock / work branch | step 8: `claude/stoic-brown-fph2jh` (based on `claude/v2-all` b06152701). Earlier: `claude/claim-g-bake-2` / `claude/lucid-bell-bp871w` (merged into `claude/v2-all`; steps 1-4: `claude/claim-g-bake`, `claude/eloquent-fermat-vaz86h`) |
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

## Step 7 (2026-12-23, session_016N866v3ik5YqgWqd6mGXun): EVERY GRADE 3 LEVEL RIDES ON ITS OWN SKILL (handoff next 2)
- **Before:** the Delivery Run asked every level to name the dark part (Ticket Rush rounds), so B3B, B3C and B3D rode on frac3e's skill, not their lesson's.
- **Now** `BAKEBANK.ride(lv)` makes the round (Ticket Rush keeps `rush`):
  - **B3B The same amount (frac3b):** the basket says "Same amount as" over a tray with its dark part; the families hold fractions; the right one is the same amount cut in other pieces (halves/thirds/fourths to sixths/eighths, and back). Look-alikes: only the bottom changed, only the top changed, the same number added to top and bottom, a miscount after the cut, upside down. None is ever equal to the right one.
  - **B3C Whole trays (frac3c):** the basket holds 1-3 whole trays, every piece dark, "2 whole trays" under them; ride to the family whose order is every piece (12/6). Look-alikes: the trays counted as the top (2/6), upside down, one tray, a tray more or less.
  - **B3D Which is more? (frac3d):** "Ride to MORE than" over his box with "Your box: 3/8"; the right family ordered more with the same bottom or the same top. Look-alikes: fewer pieces, the same as his box, a bigger bottom (smaller pieces).
  - **B4 The Erev Shabbos rush:** each box is one of the four kinds at random; the basket title and the hint change when the kind changes.
- Each look-alike has its own coaching line (bank `coach`), the end card names it ("Watch out for: a bigger bottom (smaller pieces)"), and the wait after 2 misses shows that kind's how. Labels with the same "properness" as the right one come first, so "skip the top-heavy label" is no shortcut in B3C either.
- Basket: cut lines drawn light so every piece can be counted; trays stack (26 px each at 1366, 22 px on phones).
- **Checks:** bank 4,800 ride rounds (every level), each Grade 3 level rides its own kind, the right label only, every look-alike coached and never the same amount (test `Bakery Delivery Run bank`); rides at 1366 by keys with one coached miss for B3B, B3C, B3D, never-steering B3D (cannot earn 2 stars, waits and coaches), 390 by tapping B4 and B3C. `BK_LV=RIDE3,RIDE node docs/v2-all/program/run-test.js $PWD/v2/tests/bakery.js` FAILS 0. Looked at 1366 and 390 for B3B, B3C, B3D, B4 (headless Chromium; not a Chromebook).
- **Waits on:** a fresh review (not me) of step 7 and the rev2 MUST re-check (rev3), a person look, Chromebook FPS.

## Step 8 (2026-12-24, session_01CJTs1cgrh4yCiJyQ7oyHRJ): rev3 MUSTs 1-2 fixed (`ride.js`, `bakery.css`, `v2/tests/bakery.js`)
rev3 (`docs/v2-gallery/reviews/bakery-gbake-rev3.json`, session_015qUdtmpGrUMuMvnC96qe7r) said ships:false for two MUSTs. Fixed:
- **MUST 1, Pause** (GAMES-2-REBUILD universal features): a Pause button first in the bottom bar (pause icon), **P**, or leaving the tab. The street, bike, hazards, clock and music stop under an opaque cover ("Paused. Take a break. Your bike waits right here.", gold **Keep going**, focused). Keep going / P / Escape / Enter / Space ride on from the same spot; steering and taps are ignored while paused; no score change. Phone: the three buttons (Pause, Hop, Stop at each family) fit side by side at 390.
- **MUST 2, passive answers:** a lane is judged only when he chose it: `G.acted` is set by a steer (keys, swipe, tap a lane), a tap on a family, or Enter/tap on a waiting bike, and cleared at every row of families. With no choice the bike stops before the families (clock stopped, lane glows) and asks "Which family gets your box? Steer to them, then tap them (or press Enter)." (phone: no Enter); after one miss it keeps that miss's coaching line and adds "Then steer to that family and tap them." A boy already in the right lane presses Enter or taps them.
- **Test `BK_LV=RIDESTILL`** (also in the full kit): idle at 1366 (B3C) and 390 (B4): no right and no miss, the bike waits, the clock does not move for 2.5 s, then one choice delivers; pause at 1366 (B1) and 390 (B3D) by P and by the button: clock and street frozen, cover shown, steering blocked, Enter / Keep going goes on, score unchanged, phone buttons fit. The 'middle' run now waits for his choice at every family (4 of 10 first tries by Enter alone, cannot earn 2 stars).
- **Checks run (emulated Chromium in a cloud container, NOT a person, NOT a Chromebook, no sound heard):** `BK_LV=RIDESTILL,RIDE,RIDE3 node v2/tests/bakery.js` FAILS 0; `node v2/tests/game-mistakes.js` 0 left, none new. Looked at the idle wait (1366, 390) and the Pause cover (390).

## Step 9 (2026-12-24, same session): THE NUMBER LINE BLOCK for B3 (frac3a) + the YEAR-LONG LEVELS map
B3 ("The babka line", MATH.FRAC.L04.01, fractions on a number line) used to ride the same naming lanes as B1/B2/B3E. Now its Delivery Run is the skill itself (GAMES-2-REBUILD year-long example: "steer precisely to the correct position on a physically meaningful number line"):
- At each block the bike stops at corner **0** (clock stopped, no pressure while he counts). The block to corner **1** is cut by lamp posts into d equal jumps (d = 2, 3, 4, 6, 8). The basket says "Drop it at 3/4 of the block". He moves the bike one jump at a time (→ / ←, only fresh presses, so a held pedal key never runs him past), or taps a post on a phone, then drops it (Enter, Space, or the gold **Drop it here**). The fraction is never written at the bike.
- Right: the roll flies to that post and the family appears there. Miss: a red ring where he dropped it, coached by where it landed (`posts`: "Count the jumps, not the posts. 0 is the start, not 1."; `near`; `back`: counted from the 1 end); the same box rides to the next block; after two misses every post shows its jump count (1, 2, 3 ...) and the how. End card "Watch out for" names the trap.
- Data: `BAKEBANK.ride('B3')` → `RIDE.line()` (bank.js); judged only by `judgeRush`. Test: the bank test checks k/d inside the block and every look-alike on it (600 rounds); `BK_LV=RIDE3` rides B3 at 1366 by keys (one drop off on purpose, coached, then 9 first tries) and at 390 by tapping posts + Drop it here.
- Checks: `BK_LV=RIDE3`, `BK_LV=RIDE,RIDESTILL` FAILS 0; game-mistakes 0 left, none new; looked at the block at 1366 (before and after a miss) and 390 (emulated Chromium, not a person, not a Chromebook).

### YEAR-LONG LEVELS: skill → level → what changes in play (GAMES-2-REBUILD "Year-long mastery play")
| Level | Lesson / skill (half.js) | Morning at the counter | Delivery Run: the one real change | Growing adventure |
|---|---|---|---|---|
| B1 Halves and quarters | g1-math/half · MATH.GEO.L02.02 | cut pies in 2 or 4 equal parts, box parts | naming lanes (half / quarter labels) | first morning: Glen Avenue, the cat, planks |
| B2 Fair shares | g2-math/frac1 · BAKE.FRAC.L02 | fair shares: halves, thirds, fourths | naming lanes (same loop as B1: **NEXT to differentiate**, idea: a stop where 2-4 families share one tray and he splits it fair) | thirds and fourths, more families |
| B3E Name the part | g3-math/frac3e · MATH.FRAC.L04.02 | name the dark part (top / bottom) | naming lanes, look-alikes = the naming mistakes (light pieces, swapped, cut lines) | Ticket Rush unlocked |
| B3 The babka line | g3-math/frac3a · MATH.FRAC.L04.01 | cut the babka on the number line | **the number line block** (step 9) | lamp-post blocks, families at their spot |
| B3B The same amount | g3-math/frac3b · MATH.FRAC.L04.03 | box the same amount from another tray | lanes: the same amount in other pieces (step 7) | basket "Same amount as" |
| B3C Whole trays | g3-math/frac3c · MATH.FRAC.L04.04 | send whole trays: 8/4 = 2 | lanes: every piece in his trays (step 7) | trays stack in the basket |
| B3D Which is more? | g3-math/frac3d · MATH.FRAC.L04.05 | hand over the bigger share | lanes: ride to MORE, same top or bottom (step 7) | "Ride to MORE than" |
| B4 Erev Shabbos rush | boss · BAKE.FINAL.L4 | the kiddush mix | mixed boxes, the basket title changes with each kind; last box to the shul (baker) | boss music, gold sky, shul finish |
Three truly different rides now playable: B1 (new learner: name it), B3 (growing: place it on a number line), B4 (fluent: four kinds mixed). Still the same loop: B1 / B2 / B3E (naming lanes). Next differentiator: B2 fair shares; then B4 can mix in the number line block.

## Step 10 (2026-12-24, same session): FAIR SHARES ride for B2 (frac1, BAKE.FRAC.L02)
B2 no longer rides the naming lanes. The basket says "Share it fairly: 3 brothers share one pie" (2 boys / 3 brothers / 4 cousins, the lesson's own families). Each lane's sign is a pie (drawn model, turned a new way each time): the right one is cut in n equal pieces; the look-alikes are n pieces that are clearly not the same size (`uneq`: "Those pieces are not the same size. That is not fair!") or equal pieces in the wrong number (`count`: "Equal pieces, but count them: 3 brothers need 3 pieces."). The wait asks "Which pie is fair for them?". Bank `RIDE.fair` (600 rounds checked: right pie e<n>, an unequal n always among the look-alikes); `BK_LV=RIDE` rides B2 by keys at 1366 (one wrong on purpose, coached, 9 first tries) and by tapping pies at 390. Looked at 1366 and 390. Now four truly different rides: B1 name it, B2 pick the fair cut, B3 place it on a line, B3B-D compare/convert, B4 mixed.

## Step 11 (2026-12-24, same session): the number line block joins the B4 mix
B4 "The Erev Shabbos rush" now deals name / same amount / whole trays / more / **number line block** (in-grade chazara of frac3a; the Grade 2 fair pies stay in B2). The basket title and the hint change with each kind (the boss ask names "a spot on the block"). RIDESTILL's idle run handles a line box (no input = no answer at the block too; a drop then delivers). Forced-mix check (line, lane, line, lane by keys at 1366): 4 of 4, no page errors. `BK_LV=RIDE3,RIDESTILL` FAILS 0.

## DEPTH 1 (2026-12-25, session_013cXNjfPWmyqtpC5MsJMnBS): fresh orders, a second look at what he missed, the bakery window
DEC25 kickoff (GAME-FEATURE-CATALOG + GAME-DEPTH-AUDIT Bakery row: "vary customers/order goals ... unlock ... warm original art"). Built only in `bank.js`, `game.js`, `bakery.css`, `v2/tests/bakery.js`; ride.js and Ticket Rush untouched (steps 8-11 stay exact for rev4).

**Baseline audit (exact base 5b539cc67, scored 0/1/2 per catalog step 2):** skill action 2 (cut, box, line, tray, label, pans: the move is the skill); missions 2 (counter morning, Ticket Rush, Delivery Run); input 2 (keys + touch, Pause in the ride); art 2 (GAME7-BAKERY set placed); sound/chizuk 1-2; **progression/replay 1: each level has about 10 hand-written orders with the same 7 customers (Kahns, Zeidy, Levins, Moshe, Avi, Chaim, Golds), so by his third morning he has seen every order and can answer from memory; a miss is fixed only on that same order, never on a new one; nothing grows between mornings except stars and a sent count**; accessibility 1-2; Chromebook FPS pending (not measured).

**Chosen (6 IDs, 4 families; 009 and 063 change the skill play):**
| ID | What he sees | Why it fits |
|---|---|---|
| 009 Procedural variation | `BAKEBANK.fresh(lv, kind)` writes new orders of the level's own kinds, numbers only from that level's own bottoms (B1 halves/quarters, B2 to fourths, Grade 3 to eighths), 22 new customers (Shimon, Reb Ezra, the Abadis, the Mizrahis, the Sassoons ...). First morning 1 fresh order, every replay 3 of the 7 own orders are fresh. | Memorizing the 10 orders no longer works; he must do the fraction. |
| 063 Missed-skill revisit | A first-try miss: the same order comes back (as before), then **two orders later a NEW order of the same kind with other numbers** ("Another one like the tricky one. You can do it now!", tag "A second look"). A kind still missed at the end comes back as order 2 of his next morning ("Last time this kind was tricky. Here is a new one!"). | A fix counts only on a fresh example, right the first time; the old retry is helped, never counted as fixed. |
| 067 Daily rotation | "Today's special" on the bakery map: one morning he has opened (or his next) changes each day and brings a second rush order (golden box). | A reason to come back, no streak pressure, no penalty for a missed day. |
| 057 Visible hub restoration + 026 | **The bakery window** on the map: 8 places, one per level; 2 stars puts that level's bake in it (honey pie, fair-share boxes, honey cake tray, babka, kugel pans, challah trays, baker's scale, Shabbos challah; all art/ pictures already in the library) and names the next one. | Mastery builds something he can see. |
| 058 Completion ceremony | The end card shows "New in the bakery window: ..." with its picture, once, when he first gets 2 stars. | Earned, shown once, no delay. |
| 059 Achievement record | **My Baker's book** (map button): per level stars, best in a row, mornings, fixed; "You fixed: the bigger share, cutting fair pieces ...". Private, this device. End card: "You fixed: ... It is in your Baker's book." | Personal growth, no ranking. |
Rejected as noise for this layer: equipment/vehicle upgrades (the bike already rides; a tool that helps would give false mastery), competitive features (Arena gate), more effects (the scene is already busy).

**Money:** unchanged: the stage pays per first-try right as before; nothing new pays (the server sets every amount).

**Checks (emulated Chromium in a cloud container, NOT a person, NOT a Chromebook, no sound heard):**
- Bank: 6,600 fresh orders and revisits dealt before the two-right checks, so every one is judged by the same checks as the hand-written orders (`Bakery fresh orders` + `Bakery bank`); each is its level's own kind, its bottoms the level's own grade, a revisit never repeats the missed numbers, the kiddush places do not move. Mutation (a box asking for n+1 pieces, a 5-piece tray in Grade 3 whole trays): FAILS 2, both by name.
- `BK_LV=DEPTH node docs/v2-all/program/run-test.js $PWD/v2/tests/bakery.js`: (a) B3D first morning at 1366, one miss: the revisit is the same kind, new numbers, 3 orders later in the trace, right first try: "You fixed" on the end card, book fixed 1, missed list empty; 1 fresh order. (b) replay with a missed kind and 2 stars: order 2 is the carried kind, 3 fresh orders, fixed. (c) map at 1366 and 390: special row, window 2 bakes with pictures loaded, next goal named, book opens and closes, nothing wider than the screen. FAILS 0, run twice.
- Looked at: fresh order (Reb Ezra, 1/4 vs 1/2 pans) 1366, end card with "You fixed" 1366, map window 1366 + 390, Baker's book 390.

## DEPTH 2 (2026-12-25, same session): MASTER BAKER ORDERS (catalog 066, fluency path)
- Once he has 3 stars on a morning, its 3 fresh orders are **master orders**: the same kinds, drawn from the upper half of that level's own bottoms (B1 quarters, B2 thirds/fourths and the closest sizes for "bigger piece", Grade 3 sixths and eighths, 2-3 whole trays, kugel pans in sixths and eighths). Tag "Master baker order"; Tzvi Hirsch: "A master baker order! Bigger numbers, same skill." Nothing else changes (no timer, same pay per first try).
- Bank test: 120 normal and 120 master orders per kind per level; every master order is marked, judged by the same two-right checks, and its average bottom is never smaller (e.g. B3 line 4.6 -> 6.1, B3E tray 4.6 -> 6.3, B3D cmp 5.7 -> 6.9). `BK_LV=DEPTH` (d): a 3-star B3 morning has 3 master orders, tagged. FAILS 0.

## Next (exact, after DEPTH 1)
1. **rev4** (a seat that built none of the Bakery; not session_013cXNjfPWmyqtpC5MsJMnBS): steps 8-11 at 5b539cc67 and DEPTH 1-2 at the newest commit of `claude/vigilant-galileo-rpwtiy`: play 5 minutes and a full morning twice (miss one, see the second look, replay), `BK_LV=DEPTH,RIDESTILL,RIDE,RIDE3`; person look; Chromebook FPS.
2. DEPTH 2 idea (same seat): the Delivery Run takes the missed kind too (a basket from his MISS list), and B4's morning deals fresh orders of every Grade 3 kind.

## Next (exact, after step 11)
1. **rev4** (not this session): steps 8-11 on `claude/stoic-brown-fph2jh`: `BK_LV=RIDESTILL,RIDE,RIDE3`, `v2/tests/bake-rev3/ride.js` idle/stop/slow; B2 pies and B3 block by keys and touch; person look; Chromebook FPS.

## Next (exact, after step 10)
1. **rev4** (not this session): steps 8, 9, 10: `BK_LV=RIDESTILL,RIDE,RIDE3`, `v2/tests/bake-rev3/ride.js` idle/stop/slow; play B2 and B3 by keys and touch; person look; Chromebook FPS.
2. Add the number line block and the fair-share pies to the B4 mix (update the B4 tap test); B1 vs B3E still share the naming loop (B1 Grade 1 words half/quarter, B3E Grade 3 top/bottom), acceptable as their skills are naming.

## Next (exact, after step 9)
1. **rev4** (not this session): step 8 (Pause, no passive answers) and step 9 (number line block): `BK_LV=RIDESTILL,RIDE3`, `v2/tests/bake-rev3/ride.js` idle/stop/slow, play B3 by keys and by touch; person look; Chromebook FPS.
2. B2 fair-share ride (see the table), then add the number line block to the B4 mix (update the B4 tap test).

## Next (exact, after step 8)
1. **rev4** by a reviewer who did not build or fix the Bakery (not session_01CJTs1cgrh4yCiJyQ7oyHRJ): re-check rev3 MUST 1-2 with `v2/tests/bake-rev3/ride.js` (modes idle, stop, slow) and RIDESTILL; then a person look and a real Chromebook frame rate; sound in real play.
2. YEAR-LONG LEVELS (MONDAY G-BAKE row): map half.js skill IDs to levels in this handoff, each level one real change + a growing adventure.
