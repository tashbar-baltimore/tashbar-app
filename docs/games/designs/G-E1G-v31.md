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

**The gap shows the fact, never the count.** The gap has no tick marks while he answers, so he recalls the fact and does not count marks.
- The fact is on a big stone plate hanging from Reb Ezra's crane at the near cliff ("7 + 5"), spoken as it rises (B5).
- After the beam lands, it lights up in two colours: 7 gold planks, then 5 sky-blue planks. Every right answer quietly re-teaches what the fact is made of.
- For take-away: a 12-long beam has 5 sawn off with a zip of the saw, and 7 spans.
- For a missing number (7 + ? = 12): a 7-long beam already sticks out from the near cliff, and his piece completes it.

## The rungs (ladder order, `src/Placement.js` MATH_K8) and their levels, chapter 1
| Rung | Name on the ladder | Lesson that teaches it | Level(s) | Change |
|---|---|---|---|---|
| MATH.OPS.L02.04 | Doubles | "Doubles" (Grade 2) | A2 Doubles, A4 Near doubles | skill tag moves from L03.03 to L02.04 |
| MATH.OPS.L02.05 | Make Ten | "Make Ten" | A3 Make 10 | tag moves to L02.05 |
| MATH.OPS.L02.01 | Twenty Trail | "Add within 20" | A1 Add 0, 1 and 2; A5 Add 8 and 9; A6 All facts to 20 | tag moves to L02.01 |
| MATH.OPS.L02.06 | Missing Piece | "Fact families and missing numbers" | **new A7 Missing piece** (a + ? = c, c ≤ 20) | new level |
| MATH.OPS.L02.02 | Block Quest | "Subtract within 20" | S1 Take away within 10, S2 Take away within 20 | tag moves to L02.02 |
| MATH.OPS.L03.03 | Fact Flash | "Add and subtract within 20 from memory" | **new FX Fact flash** (adding and taking away mixed, at speed) | new level; masters L03.03 alone |

- **Left out of chapter 1, and why:**
  - L01.01-L01.04 are Kindergarten and Grade 1 rungs. They belong to the K-1 math games (K-1 boys see only their own path, `tests/lib/k1home.js`).
  - L02.03 (count on and back) is a strategy the lesson teaches; its practice is A1.
  - L02.07-L02.11 and L03.01+ are not single facts. They go to later chapters, or to The Builders' Yard where trading is needed (CORE-PLAN section 3).
- **Server change:**
  - `masters` gets one entry per rung above.
  - L03.03 keeps the evidence from old rounds (level ids are unchanged; `skillOf` maps old rows by level).
  - A boy who had L03.03 mastered keeps it.

## THE HANDOFF (Part 1, item 3; C-FLOW)
He finishes the lesson's SHOW ME, and the Done screen does not offer a button: the round opens by itself. What he sees:
- **0-1 s:** the screen slides from the lesson's last card straight into the Meadow Valley, the camera already at the near cliff of the first gap. No story opening, no trail, no placement. (The level is the rung's, from `TLGAME.rungLevel`; items come from that level only, the rung's own facts.)
- **1-3 s:** Reb Ezra, from the crane, spoken: "Doubles, like you just did. Six and six." The plate "6 + 6" swings down, glowing.
- **3-5 s:** the keypad rises under the plate, one key softly pulsing. He types; the beam swings. He is playing within 5 seconds of the lesson, with nothing to read.
- **End of the round:** the line on his list is done (12+ answers and 80%). The end card says, in one line, what he can now do ("You can do doubles to 20 from memory"). Below 80%: "One more bridge?" on easier items, as CORE-PLAN says.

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
  - while he chooses, only the waterfall and one cloud move (D7: at most two things).

## One round, second by second (chapter 1, an average Grade 2-3 boy), and the ramp (D3, C3)
A round is **20 gaps**, a chain of islands from the near cliff to a goal island. The camera dollies along after each landing (0.6 s), so the next gap is always in view before the plate swings down (B1: never 3 seconds without a question).

**The ramp:**
- **Gaps 1-6, calm.** Items 70/20/10 as the core picks, easiest first. Wide shots. Reb Ezra names the fact on the first two only.
- **Gaps 7-14, the push.**
  - At gap 7, the world changes: a hay cart waits on the next island and rolls across each new span as he builds (D9).
  - At gap 10, the mill's sails start turning when its island is linked.
  - The camera moves closer and quicker; his streak shows as a glow running along the rope.
- **Gaps 15-20, the finale: THE GREAT GAP.**
  - The last island is the market, across a wide gorge with a waterfall. It needs **three spans in a row** on two stone piers that rise out of the cloud as he reaches gap 15.
  - Gaps 18-20 are the round's three hardest items (the core's "finale" pick).
  - When the third span lands: the freeze, the camera kick, the three-layer chord, and the market's lanterns light. The people of the village (painted cut-outs) walk across his bridge in a line, with the hay cart. That is the payoff he sees.

**Answers a minute:** about 1.6 s of motion per right answer (cut, swing, land, light), plus his thinking time. Expected 14-22 a minute for an average Grade 3 boy. The floor is 12 (B1).
- The swing is never in his way. He may type the next answer while the beam is still settling; it is kept and runs the moment the next plate is up (the input buffer, D2 and D8).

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
0 words to read.
1. The first gap is tiny, "1 + 1", and the keypad's 2 key pulses. Whatever he presses, the beam shows its size.
2. The second gap is "2 + 1", and nothing pulses. He has seen how it works.
3. The third is a real item of his level.

## The three needs (D5)
- **Competence:**
  - the round's end shows his spans a minute against his own best;
  - a small bar for each fact family on the map ("Doubles: sure");
  - after 7+ days: "Two weeks ago, 8 + 9 was hard. Today: 1.2 seconds."
- **Choice:**
  - on the map before each round, he picks which island chain to link next (two routes, both on his level);
  - every 3 stars earn a new beam style for his bridges (rope-and-plank, timber, stone arch, gold-leaf). It looks different only: no money, no change to the skill.
- **Not alone:** Reb Ezra reacts to events, spoken, never the same line twice in a round:
  - his first span of the day;
  - a streak of 5;
  - a fact he missed earlier now right ("You remembered 8 + 7!");
  - the Great Gap.
  - His rebbe and his parents can see his village on My Kingdom.

## Three loops (D6)
- **A second:** type, saw, swing, thunk, the colours light, he runs, the next plate.
- **A round** (about 2-3 minutes at 20 gaps): the ramp, the Great Gap, the village crossing his bridge.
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
- typing during the swing is kept (buffer);
- sound starts on the first tap;
- switching tabs pauses;
- closing mid-round brings him back to the same gap and item (the core's resume);
- a lost connection waits and retries;
- the flat version (the kit's flat stage) runs the same round on a slow Chromebook.
- **Look harness** (`tools/screens/sky-bridges.js`): 10 rounds with zero console errors, a 5-minute monkey run at both sizes, a run with the CPU slowed 4 times and a slow network.

## The scenes (8 or more), chapter 1
1. Near cliff and crane (the handoff lands here).
2. The meadow chain (gaps 1-6).
3. The cart island (gap 7).
4. The mill island (gap 10).
5. The flock island.
6. The piers rising.
7. The Great Gap with the falls.
8. The market lit, with the villagers crossing.
9. The map of the valley (choose a route).
10. The end card.

## Be harsh (D10), written before building
- **Would a 10-year-old choose it over free time?** The swing-and-thunk must feel as good as a good physics toy, or no. The gate-2 sample decides: if the landing does not feel great, the feel is redone before anything else.
- **What looks smaller than the best game he plays at home?** The risk is the cut-out characters on a 3D island. Mitigation: a rim light, a soft shadow and an idle sway on each cut-out. If the reviewer still says "cheap", order painted 3D-angle cut-outs.
- **The first moment he would stop:** a long run of easy facts in a strong boy's push mode. The core's push mode starts him at 30 gaps with the finale earlier.
- **What would a lead designer cut?** The beam styles (choice) if they slow the map, and any story line longer than 6 words.

## For reviewers (C5)
- **The mission:** add and take-away facts to 20 become instant. The game makes the size of every answer visible, and the lesson's skill is finished by building a village's bridges.
- **What it teaches** (rung by rung, chapter 1): doubles and near doubles, make ten, add within 20, missing numbers, take away within 20, then all of them mixed from memory.
- **How to play:** a fact swings down on a plate. Type the answer. Your number becomes a beam that long. If it is right, it spans the gap and you run across; if not, you see exactly how far off it was, and the right beam is shown.
- **The goals:**
  - start: link the first island;
  - middle: bring the cart and the mill to life;
  - end: build the three spans of the Great Gap so the village crosses to the market.
- **As each lesson's second half:** after the lesson's SHOW ME, the round on that rung's level opens by itself (the handoff above) and is the YOU DO practice. The line on his list is done at 12+ answers and 80%.

## Gates, time boxes, next steps
1. **Gate 1** (this page): a fresh reviewer checks it against Parts 1-3, 2c, 2d and the TASTE LIST.
2. **Gate 2** (one working day): one scene, near cliff to the Great Gap, fully finished, opened from the "Doubles" lesson; the feel, readability and works-every-time tests run on it.
3. **Gate 3:** chapter 1 complete with its boss, the map, the flat version, and the handoff test for all six rungs.
