# G-E1G: The Sky Bridges, rebuilt for master prompt 3.1 (design, gate 1, 2026-12-14)

**The ask, the school's words (2026-12-14):** "I need the graphics and the function like games are. I need them to be striking ... we have to be very critical. But the games have to really work. Have to really be exciting. Have to be enjoyable to play." And: "Don't feel bad to delete parts of the game and redo it in order to be true to the 1 to 10 rules and all the other rules we said."

**Why rebuild, honestly:** the live game (design `G-E1G.md`) fails 3.1 in three places.
- **D1, the broccoli test.** A right answer "lays a stone". Take the maths away and the game is still "type something, a stone appears". The number's *size* means nothing in the world.
- **D7 / B12 / TASTE 22 and 24.** It is a flat 2D canvas drawn in code: plain shapes, not Look A.
- **D2.** A stone drops with sparks, but there is no weight, no lead-in, no settle, and no big moment that feels bigger than a small one.

What stays:
- the name, the six chapters and their places, Reb Ezra, the level ids (so no boy loses progress);
- the server checks (`src/GameSky.js answer()`), the core (placement, 70/20/10, misses back at 3 and 8, money, mastery);
- the Game Duel and My Kingdom hooks.

What goes:
- the whole 2D canvas world in `src/GameSkyUI.html`;
- "a right answer lays a stone";
- the chapter twists as written (river, fog, wind, eagle), which were decorations on top of a broccoli mechanic. Each chapter's new thing to DO is redesigned below so it uses the number.

This first batch is **chapter 1 only** (gates 1-3). Chapters 2-6 follow, one chapter per pull request.

## The mechanic in one sentence (D1)
**The number he answers is the length of the beam he swings across the gap, and the gap is exactly the answer wide**: 12 spans it, 11 falls one short, 21 sticks out far past the far cliff, so the size of every answer is seen and felt.

**The broccoli test, in one paragraph:**
- Delete the maths, and nothing tells you how long the beam must be; there is no game left. The answer is not a key that unlocks the move; it IS the move's size.
- A miss is not a red X. The world shows the error itself, as a picture: the beam lands short by exactly the difference, and the missing piece glows in its colour. That is B3's "show WHY in a picture" for free.
- Magnitude sense is trained too: 11 for 12 nearly fits; 21 for 12 is absurd and looks absurd.
- **How sure I am:** this is the "intrinsic integration" the strongest study in the field tested (`docs/games/GOOD-GAMES.md` section 1). There, the maths was the move; here, the number is the length.

**He sees the gap, but nothing in it can be counted (review 1, then review 2's point 4).**
- **The far cliff is in full view.** He looks at a real gap and cuts a beam to fit it. That is the move.
- **Every gap has a different width,** from 4.6 to 7.8 units, chosen at random and never from the answer.
- **The plank size is that gap's width divided by the answer,** so it differs from gap to gap and from earlier landings.
- **So nothing measures the gap for him:** there are no tick marks, no stub, no saw, no preview that grows as he types, and no ruler from the last bridge. Only the fact tells him the length.
- **Once he answers** (Enter, or the last digit when his answer is as long as the level's longest answer), the beam is cut to his number of planks and swings down.
  - The right number spans the gap.
  - A smaller number lands short by exactly the difference, and that piece glows.
  - A bigger number sticks out past the far cliff.
- **What each kind shows:**
  - **Adding** (a + b): a right beam lights a gold planks and b sky-blue planks, showing what the fact is made of.
  - **A missing number** (a + ? = c, Make 10, Missing Piece): his beam IS his piece, the answer, in sky blue. Nothing is shown before he answers, because a stub of a planks would reveal the plank size.
  - **Take-away** (chapter 2): his beam is the answer, in one colour. There is no saw, so the beam he types is always the beam he sees.
  - **An answer of 0:** the two cliffs already touch (a hairline gap). The crane lowers an empty hook and he types 0. These items stay, because zero facts are on the rungs' checks.
- **Honest about D1.** The skill is not a key that unlocks a reward. His number IS the size of what he builds, and the world shows that size against a real gap: right, short by so much, or long by so much. Delete the maths, and there is no way to know how long to cut.
  - What a gate-2 reviewer must still confirm by watching boys play: does the landing pull their eyes every time? If boys stop watching it, the mechanic has become a verdict animation, and it fails.

## The rungs (ladder order, `src/Placement.js` MATH_K8), their levels, and the rung's own checks
Chapter 1, The Meadow Valley, is adding. Chapter 2, The River Gorge, is taking away and the mixed fact flash; it is the next batch and is listed here so the rung table is whole.

| Ch | Rung | Ladder name | Its lesson's check kinds (OneBiteDataMath) | Level(s), new order | Change |
|---|---|---|---|---|---|
| 1 | MATH.OPS.L02.04 | Doubles | tenframe, match | A2 Doubles, A4 Near doubles | tag L03.03 → L02.04 |
| 1 | MATH.OPS.L02.05 | Make Ten | tenframe, sort (mistake), match | A3 Make 10 | tag → L02.05 |
| 1 | MATH.OPS.L02.01 | Twenty Trail | tenframe, hop, match | A1 Add 0, 1 and 2; A5 Add 8 and 9; A6 All facts to 20 | tag → L02.01 |
| 1 | MATH.OPS.L02.06 | Missing Piece | tenframe, hop, match (fact families) | **new A7 Missing piece** (a + ? = c, c ≤ 20, op `+?`) | new level |
| 2 | MATH.OPS.L02.02 | Block Quest | hop, tenframe | S1, S2 (stay in chapter c2) | tag → L02.02 |
| 2 | MATH.OPS.L03.03 | Fact Flash | tenframe, hop, match, sort (mistake) | **new FX Fact flash**, mixed + and − | new level |

**Left out, and why:**
- L01.01-L01.04 are K-1 rungs. They belong to the K-1 math games (`tests/lib/k1home.js`).
- L02.03 (count on and count back) is a strategy rung with no fact to make fluent.
  - It goes in `docs/games/COVERAGE.md` section 6 as "lesson only: the YOU DO Try its play" (CORE-PLAN: every rung has a second half; for this one it is the lesson's own Try its).
- L02.07-L02.11 and L03.01+ are later chapters, or The Builders' Yard (trading).

**Server and data changes (fixes review 7 and 8):**
- **Level order.** It follows the ladder: A2, A4, A3, A1, A5, A6, A7 | S1, S2, FX, then the times tables.
  - The core's current level is the first one not done (`gcCur_`). A live boy with A1 done but not A2 will now be sent to A2.
  - That is right: it is the earlier rung, and placement can skip it.
  - A migration test runs the old and new order on made-up boys at every progress point, and prints where each lands. No level's state is lost: states are kept per level id.
- **Mixed fact flash.** FX items carry their own sign, `[a, b, '-']` or `[a, b, '+']`.
  - `answer()`, `duel()` and the page's `show()` read the item's sign before the level's.
  - A test lists every item of every level with its answer, and checks: 0 ≤ answer ≤ 20; c ≤ 20; no negative; the page's answer equals the server's.
- **Evidence.** Old rows stay under L03.03 (`skillOf` acts only when a row is written). New rows go under the new rungs. The gap map reads both.
- **Mastery (L1: the game's mastery counts only "together with the rung's own check in the lesson").**
  - `masters` gets the new rung keys only in the same pull request that makes the core grant a rung after its lesson's SHOW ME was passed (C-FLOW). Until then `masters` stays as it is today, so no boy is given L02.04, L02.05 or L02.01 by retagging alone.
  - A boy who already has L03.03 keeps it (lesson mastery is never taken away).
- **Targets (review 2's point 3).** A level is built only at 90% within its target, and building it opens the next level.
  - The chapter-1 levels keep 4000 ms (Grade 3 and under) and 3000 ms, so no boy is walled off.
  - FX (chapter 2, Fact Flash from memory) gets 2500 ms, because "from memory" is its rung.
- **Registration (review 2's point 11):**
  - `covers` and the page's `skills` list the new rungs.
  - Until C-FLOW, the L02.* rungs go into the server's `practices` list. (A game's practice line means the Daily Mix leaves them to the game and the lesson door finds it; it does not mark them mastered.)
  - L02.03 (count on and count back) gets A1 (add 0, 1 and 2, which is counting on) as its practice too.
  - A7's items (as built): every a + ? = c with 2 ≤ a ≤ 9, a missing piece of 2-9, c ≤ 18, and c > 10 or a piece of 3 or more. That is 57 items. Each is checked by the item test with its answer, and its help steps end on the answer (TIPS.A7: jump to 10, then on).
  - FX's items (as built): every a + b with a, b from 2 to 9 (64) and every c − b with c from 11 to 18 and an answer of 2-9 (36): 100 items, each carrying its sign.

## THE HANDOFF (Part 1, item 3; built by C-FLOW)
**How it works:**
- He passes the lesson's SHOW ME.
- C-FLOW sets the rung's level to working (today `rungLevel` opens only a level that is working or done).
- The round opens by itself: no Done-screen button, no story opening, no map, no placement.
- The screen slides from the lesson's last card straight to the near cliff of that rung's chapter.
- Items are the core's own random draw:
  - about 70% the opened level, 20% the level before, 10% older;
  - misses come back 3 and 8 later;
  - inside the opened level, `ramp` gives its easiest third for the first 6 stones (easiest = the `hardness` score: the sum, plus extra for crossing 10, and the smaller addend).
- No fixed first items: the core has no such rule, and none is claimed.

**When each rung's lesson hands off:**

| Rung | Level opened | First thing he hears | Scene |
|---|---|---|---|
| L02.04 Doubles | A2 (A4 once A2 is built) | the core reads the first fact aloud (one voice, B5; Reb Ezra is silent at the handoff) | Meadow chain, morning |
| L02.05 Make Ten | A3 | the first fact | the well island |
| L02.01 Twenty Trail | the first of A1, A5, A6 not yet built (A1 if none) | the first fact | the bakery island |
| L02.06 Missing Piece | A7 | the first fact | the mill island |
| L02.02 Block Quest (ch 2) | S1 (S2 once S1 is built) | the first fact | River Gorge |
| L03.03 Fact Flash (ch 2) | FX | the first fact | River Gorge |

**End of the round:** the line on his list is done at 12+ answers and 80%.
- The end card says what he can now do ("You can do doubles to 20 from memory").
- Below 80%: "One more bridge?" on easier items (CORE-PLAN).

## How it differs from every live and claimed game
- **The Word Tower:** keys and locks with words.
- **The Builders' Yard:** place-value blocks and trading.
- **The Harbour Pilot:** a number line for decimals and negatives.
- **Snowline:** sounds.
- **The Case Files:** sentences.
- **Midbar Dash:** a runner choosing doors.
- **The K-1 math games:** counting objects.

None makes the size of a number into a physical length that must fit. The Harbour Pilot uses position on a line; Sky Bridges uses length: a beam cut to the answer, with a real fit or misfit.

## The world: the Meadow Valley (Look A, `docs/games/ART-BIBLE.md`)
- **The place.** High green sky islands, floating in a gold-morning sky above a valley of cloud. Waterfalls spill off their edges into the mist.
- **The task.** Each island holds a small piece of a village: a mill, a well, a bakery, a shul with a little dome-less roof, a market. The storm broke every link. He rebuilds the chain of bridges so the village is one again.
- **Three depths (Art Bible 1.4):**
  - far: a sky dome, distant islands and mountains in haze;
  - middle: the next two or three islands with their buildings;
  - near: the cliff he stands on, the crane, Reb Ezra, the gap.
- **Painted surfaces:**
  - meadow, trail, granite cliffs, wood planks and rope (kit textures);
  - **new orders:** "beam planks in gold and sky-blue lacquer", "island underside (rock and roots)", and "cloud sea" (`docs/games/designs/G-E1G-art-orders.md`). Until they come, the kit's stand-ins (ART NEVER BLOCKS).
- **Models:** the kit's Kingdom models (houses, mill, well, trees); a crane built in code from wood and rope textures; the beam built in code from plank textures.
- **Cast:** the boy and Reb Ezra are the school's painted cut-outs (`game-boy`, `game-guide`), always facing the camera.
- **Motion that is not him (1.8):** waterfalls, drifting clouds, the mill's sails, birds crossing far away, banners on the islands.
- **The answer is the star (1.6 and D7):**
  - the plate's numbers are the brightest thing in view, at least 60 px tall at 1366x768;
  - a rim light picks out the plate; nothing passes in front of it;
  - while he chooses, only two things move: the cloud sea drifting far below, and the cloud puffs. The cart and sails are not in this batch. Cut-outs do not sway. The rope glow runs only during the landing.

## One round, second by second (chapter 1, an average Grade 2-3 boy), and the ramp (D3, C3)
A round is the core's: **20 stones** (one stone = one gap = one right answer; 30 in push mode). A miss does not advance the chain. The 40-answer cap stays.

**The ramp, with the core's own `ramp(level, stones, pool)` hook:**
- **Stones 1-6, calm.**
  - `ramp` gives the easiest third of the level.
  - Wide shots. Reb Ezra names the fact on the first two only.
- **Stones 7-14, the push.** `ramp` gives the whole level. The world changes:
  - stone 7: a hay cart waits on the next island, and from then on it rolls across each new span;
  - stone 10: the mill's sails start turning when its island is linked;
  - his streak shows as a glow running along the rope.
  - The camera moves closer only while he is at 90% or more, so a struggling boy never feels pushed.
- **Stones 18-20, the finale: THE GREAT GAP.**
  - At stone 15 two stone piers rise out of the cloud ahead.
  - Stones 18, 19 and 20 are the three spans across the waterfall gorge to the market, on two stone piers.
  - `ramp` gives the hardest third of his level. For any other level it gives that level's whole set.
  - **Keeping the review draws off the last three (review 2's point 1).**
    - For stones 17 and up, the game's `reviewOk` hook (which the core calls on every draw) refuses every earlier level. That leaves the core nothing to mix, so the draw is his own level, and `R.ease` has nothing to give either.
    - What can still come is a fact he missed 3 or 8 answers ago. That is right: it is his own missed fact.
  - When the third lands (the core's `finale` hold, at most 2 s): a 100 ms freeze, the camera kick, the summit chord, four lanterns lighting one by one along the market island, and a rainbow standing in the falls.
  - The villagers and the cart crossing are cut from this batch: there are no painted villager cut-outs yet. They are ordered in the art list.
  - **Push mode:** the Great Gap is stones 28-30, because the finale hook fires only at the round's goal.
  - **The chapter test** (the core's boss round) uses its own draw with no `ramp`. A Great Gap boss needs a core change, listed for gate 3.
- **If the 40-answer cap ends the round before stone 20:**
  - the round ends where his bridge ends, with no finale and nothing built for him;
  - the end card says "Tomorrow: the Great Gap", and the next round starts at its calm part as usual.

**Speed (fixes review 3 and 4).**
- **A right answer has a hard budget of 1.2 s.** The world returns at most 1200 to the core's hold.
  - 0-0.25 s: the cut and swing.
  - 0.25 s: the thunk.
  - 0.25-0.6 s: the planks light in two batches (gold, then blue).
  - 0.6-1.0 s: the bounce and settle, while the camera's dolly runs and the next plate is already swinging down.
  - 1.15 s: the world's hold ends and the core draws the next item (its card and pad are ready at once). The boy's run across and the crane's roll play under the next item.
- **A miss:** the beam lands short or long and the missing or extra part glows. The core's 2.2 s miss screen (the why picture) is that moment. No extra crane swap time: the right beam replaces his during the same 2.2 s.
- **Expected answers a minute,** with Enter counted (most chapter-1 answers are shorter than the level's two-digit longest answer, so Enter is a tap, about 0.4 s):
  - average Grade 3 boy (2.0-2.5 s to answer, plus Enter, plus 1.15 s hold, misses at 2.2 s): 14-17 a minute;
  - a struggling boy near the 4000 ms target: about 10-11 a minute.
  - This is under the floor of 12 (B1). It is stated, not hidden. Gate 4 measures it, and if it holds, the hold for the calm third drops to 0.8 s and the plank light shortens.
- **Round length:** 20 right answers is about 1.3-2 minutes for an average boy, under D6's 2-5. The day's second half is one round plus "one more bridge" when offered. A 30-stone default needs a core change and is not claimed.
- **No input buffer.** He never types before he has seen the plate.
- **The voice lead (B5):** the spoken fact starts as the plate starts to swing. With no timer, he may answer whenever he is ready; the voice never runs under a 3 s countdown.
- **Enter:** answers shorter than the level's longest answer need Enter (the core submits by itself at full length). The pad's Enter key is big and always in the same place.

## Feel, beat by beat (D2)
- **The tap:** the key presses down 3 px in the same frame, with a soft wooden click.
- **Enter** (or the last digit, by the core's rule): the saw zips once along the beam (80 ms lead-in), then the beam swings out from the crane on its rope.
- **The landing, right:**
  - the IMPACT: a heavy wooden thunk, a puff of dust at both ends, and planks lighting in their two colours one by one, left to right, with a rising tick;
  - then the follow-through: the beam bounces once (about 300 ms) and settles, and the boy runs across.
- **The landing, wrong:**
  - the beam lands short (or long) and tilts gently, held by its rope;
  - the missing (or extra) part glows red-gold for 2 s, with the right number and the two-colour picture of the fact;
  - the crane swaps in the right beam. No fall, no lost life, no "wrong" (B3). The item returns 3 and 8 later.
- **Big moments:**
  - streak 5: a 70 ms freeze, a 4 px camera kick that settles in 150 ms, and the chord's pitch one step up per 5;
  - the Great Gap: 100 ms, 6 px and a full chord;
  - the "calm motion" setting removes shake and flashes.
- **Sound in three layers** (click, body, ringing tail), from the kit's `TLK.sfx` plus three new clips (saw zip, wood thunk, chord).
- **The test:** frames from tap to first motion, at most 2, filmed at 60 frames a second by the look harness.

## Teach by doing, the first 20 seconds of his very first round (D4)
0 words to read. This runs only on his very first Sky Bridges round ever, never in a handoff. The handoff starts on his rung's own facts, because the lesson just taught them.
1. The first gap is tiny, "1 + 1", and the keypad's 2 key pulses. Whatever he presses, the beam shows its size.
2. The second gap is "2 + 2", and nothing pulses. He has seen how it works.
3. The third is a real item of his level.

## The three needs (D5) (fixes review 10)
- **Competence:**
  - the end card shows his stones a minute against his own best on this level (the core keeps `best`);
  - each fact family on the map has a bar (built, mastered);
  - Reb Ezra names a fact he missed earlier in the round when he now gets it right ("You remembered 8 + 7!").
  - (The "two weeks ago" line is cut: the core keeps no time history per fact.)
- **Choice** (real, and each changes what he plays):
  - **push mode:** 30 stones and the Great Gap twice, offered when he is at 90%;
  - **"Harden a bridge":** on the map (not in a handoff), he picks one of his built levels for a round of its facts only;
  - **his beam style:** rope-and-plank, timber, stone arch, gold-leaf, earned every 3 stars. It looks different only and is a small extra, never the reason to play.
- **Not alone:**
  - Reb Ezra reacts to events in a short line in a speech bubble, and spoken only inside the 1.15 s hold, never over a fact (one voice at a time, B5 and TASTE 21). His lines are never the same twice in a round. He reacts to: his first span of the day, a streak of 5, a missed fact now right, the Great Gap;
  - his rebbe and his parents see his village on My Kingdom.

## Three loops (D6)
- **A second:** type, saw, swing, thunk, the colours light, he runs, the next plate.
- **A round** (about 2-3 minutes at 20 stones): the ramp, the Great Gap, the village crossing his bridge.
- **A day and a season:**
  - the map of the Kingdom's valleys fills with his bridges; the chapter's village grows as each level is mastered (the bakery's chimney smokes; the market's awnings go up);
  - the boss is the chapter test, in which the Great Gap is the whole round;
  - the last screen says tomorrow's bridge ("Tomorrow: the bridge to the Mill Island").

## Surprise every 15 seconds, from the world (D9)
In order:
1. the cart waits;
2. the cart crosses;
3. the mill turns;
4. a flock lifts off an island as the beam lands;
5. the piers rise from the cloud;
6. the waterfall's rainbow appears at the Great Gap;
7. the lanterns;
8. the villagers cross.

Every change is the world responding to what he built. No banners, no pop-ups.

## Every item kind, and how its answer was checked
- **a + b** (A1, A2, A4, A5, A6, FX): answer a + b, from the server's `answer()` (unchanged). A unit test lists every item of every level with its answer and checks a + b ≤ 20.
- **a + ? = c** (A3 Make 10, already `+?`; new A7): answer c − a, never negative. The test checks 0 ≤ answer ≤ 20 and c ≤ 20.
- **a − b** (S1, S2, FX): answer a − b, never negative (the test checks).
- **The beam:** its length is the number he types, drawn from the same value that is sent to the server. The fit is decided by the server's verdict, never by the drawing (L2).

## Readable and striking (D7)
- **Silhouettes:** the crane, the plate, the beam, the boy and Reb Ezra each have their own outline.
- **Value:** the plate's numbers are the brightest thing in view. Islands and sky keep to a calmer middle range. The keypad sits in its own dark band below.
- **The test:** a greyscale and a blurred picture of every scene, saved by the look harness.
- **The moment a boy would show a friend (C1):** the villagers crossing the Great Gap with the rainbow in the falls.

## It really works (D8)
- double taps and fast taps are one answer;
- keys pressed while the beam is moving are ignored (the keypad is live only once the next plate is up), and nothing is lost;
- sound starts on the first tap;
- switching tabs pauses;
- closing mid-round: today the core saves a round only at its end, so a closed round is lost. **Resume** (back to the same stone and item) is a core change in its own pull request (C-FLOW). It is listed as a dependency for C2; it is not claimed until it exists;
- a lost connection waits and retries;
- the flat version (the kit's flat stage) runs the same round on a slow Chromebook.
- **Look harness** (`tools/screens/sky-bridges.js`): 10 rounds with zero console errors, a 5-minute monkey run at both sizes, a run with the CPU slowed 4 times and a slow network.

## The scenes (8 or more), chapter 1
1. Near cliff and crane (the handoff lands here).
2. The meadow chain (stones 1-6).
3. The cart island (stone 7).
4. The mill island (stone 10).
5. The flock island.
6. The piers rising.
7. The Great Gap with the falls.
8. The market lit, with the villagers crossing.
9. The bakery island, its chimney smoking once linked.
10. The rainbow in the falls, close up, as the third span lands.

## Be harsh (D10), written before building
- **Would a 10-year-old choose it over free time?** The swing-and-thunk must feel as good as a good physics toy, or no. The gate-2 sample decides: if the landing does not feel great, the feel is redone before anything else.
- **Can he solve it by looking instead of remembering?** No. The far cliff is hidden until he answers, and plank size changes each gap (review 1).
- **What looks smaller than the best game he plays at home?** The risk is the cut-out characters on a 3D island. Mitigation: a rim light, a soft shadow and an idle sway on each cut-out. If the reviewer still says "cheap", order painted 3D-angle cut-outs.
- **The first moment he would stop:** the calm third for a strong boy. `ramp` shortens it to 3 stones when he is placed above the level.
- **What would a lead designer cut?** The beam styles (choice) if they slow the map, and any story line longer than 6 words.

## For reviewers (C5)
- **The mission:** add and take-away facts to 20 become instant. The game makes the size of every answer visible, and the lesson's skill is finished by building a village's bridges.
- **What it teaches** (rung by rung, chapter 1): doubles and near doubles, make ten, add within 20, missing numbers, take away within 20, then all of them mixed from memory.
- **How to play:** a fact swings down on a plate. Type the answer. Your number becomes a beam that long. If it is right, it spans the gap and you run across; if not, you see exactly how far off it was, and the right beam is shown.
- **The goals:**
  - start: link the first island;
  - middle: bring the cart and the mill to life;
  - end: build the three spans of the Great Gap so the village crosses to the market.
- **Gate 1 reviews:** the second fresh reviewer scored the revised page 3/5 and named 13 more points. All are fixed here; the beam over a visible gap with a new plank size each time replaces the cloud bank. The first fresh reviewer scored the first draft 2/5 and named 13 problems. All 13 are fixed above (the order of what he sees, zero answers, speed, no buffer, `ramp` for the finale, resume as a dependency, mixed signs, mastery and level order, a handoff per rung, real choices, check kinds, targets, and the smaller points).
- **As each lesson's second half:** after the lesson's SHOW ME, the round on that rung's level opens by itself (the handoff above) and is the YOU DO practice. The line on his list is done at 12+ answers and 80%.

## Gates, time boxes, next steps
1. **Gate 1** (this page): a fresh reviewer checks it against Parts 1-3, 2c, 2d and the TASTE LIST.
2. **Gate 2** (one working day): one scene, near cliff to the Great Gap, fully finished, opened from the "Doubles" lesson; the feel, readability and works-every-time tests run on it.
3. **Gate 3:** chapter 1 complete with its boss, the map, the flat version, and the handoff test for all six rungs.
