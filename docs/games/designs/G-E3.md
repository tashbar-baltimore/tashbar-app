# G-E3: The Switch Yard (design, Games Sprint 1.5)

**Board row:** G-E3 (plan #1 of the next five, `docs/games/STATUS.md`). Its island in My Kingdom was "The Sorting Market"; it is renamed **The Switch Yard** (`GK_REGIONS` in `src/GameKingdom.js`).
**One line (the mechanic):** a word car rolls into the yard and he throws the switch: the lever he pulls IS the job of the word (noun, verb, describing word; later past, present, future), and the car runs down that track to join the train; so sorting the word is the only way the train moves.

**Asked for (the HoS's words, 2026-12-02):** "real games that really matter, that kids really want to play, that really reinforce what we want to reinforce". This one drills grammar (docs/GAME-PLAN.md section 3: LANG.GRAM is BOTH, "Sort It: noun, verb or describing word, sentence parts").

## The rungs (master prompt 2.0, Part 1 items 3-5): the LANG.GRAM ladder, rung by rung

The levels are the GRAM lane of the ladder (`src/SkillFlowData.js`, the English ladder in teaching order; `src/Placement.js` LANG_K8 lists only some of these rungs) from its first rung to L04.07, one rung per level or two or three levels for one rung, each named for its rung. A level uses only its own rung and the rungs before it; every answer is evidence under its level's rung (no `skillOf`); review mixes in only lines on the same tracks (`reviewOk`). The game opens at his rung (the core's placement), and the Done screen of each rung's lesson offers this game (`covers` lists every rung).

| Platform (chapter, a stretch of the ladder) | Level | Rung (skill id, name, the lesson that teaches it) | Tracks (the levers) | The rung's check-question kinds, and how the level covers them |
|---|---|---|---|---|
| 1 The Morning Line (Grades K-1) | N1 Naming Words | LANG.GRAM.L01.01 Naming Words | Person, Place, Thing | which word is a noun; person, place or thing: sorted in a sentence |
| | N2, N3 Action Words 1, 2 | LANG.GRAM.L01.02 Action Words | Noun, Verb | which word is the action: sorted against nouns |
| | N4 Action Words 3 (find it) | LANG.GRAM.L01.02 Action Words | the car's own two words, in sentence order | "which word is the action?": the car brings a whole sentence with nothing lit; the levers are two of its words (the action word and a naming word); he pulls the action word, exactly the lesson check's question (added 2026-12-08 after gate 2 review 1) |
| | P1 One or Many | LANG.GRAM.L02.01 One or Many | One, Many | one or more than one (-s, -es): sorted |
| 2 The Market Line (Grade 1) | D1, D2 Describing Words 1, 2 | LANG.GRAM.L02.02 Describing Words | Noun, Verb, Describing | which word describes: sorted against nouns and verbs |
| | T1 Then and Now | LANG.GRAM.L02.03 Then and Now | Past, Present, Future | past, present or future verb: sorted |
| 3 The Freight Line (Grade 2) | P2 Irregular Plurals | LANG.GRAM.L03.01 Irregular Plurals | One, Many | mouse or mice, foot or feet: sorted |
| | G1, G2 A Flock of Words 1, 2 | LANG.GRAM.L03.03 A Flock of Words | One thing, Group; then the car's own two words (is / are, was / were, has / have) | which word is the group word (G1); "the choir is / are": a group word takes is, was, has, a plural takes are, were, have (G2) |
| | A1, A2 How Did He Do It? 1, 2 | LANG.GRAM.L03.05 How Did He Do It? | What kind, How; then the car's own two words (soft / softly) | adjective or adverb (A1); "stacked the chairs neat / neatly": choose the form (A2) |
| | T2, F1 Irregular Past 1, 2 | LANG.GRAM.L03.02 Irregular Past | Past, Present, Future; then Right, Mistake | tense of went, saw, told; and the real past form (went, not goed): sorted |
| 4 The Junction (Grade 3) | J1, J2, J3 What Job Does It Do? 1, 2, 3 | LANG.GRAM.L04.04 What Job Does It Do? | Noun, Verb, Describing; then a fourth track, Adverb (J3) | the job of a word in its sentence, with twin cars; the adverb job ("works hard", "came early", "turn left") on J3 |
| | B1 Kindness and Courage | LANG.GRAM.L04.05 Kindness and Courage | Thing, Idea | which noun is abstract: sorted |
| 5 The Clock Line (Grade 3) | T3 Walked, Walk, Will Walk | LANG.GRAM.L04.06 Walked, Walk, Will Walk | Past, Present, Future | which tense (no time-word clues; -ied, doubled letters) |
| | T4, F2 Sang, Brought, Thought 1, 2 | LANG.GRAM.L04.07 Sang, Brought, Thought | Past, Present, Future; then Right, Mistake | tense of sang, brought; "which one is a mistake: swimmed" (F2) |

**Every check-question kind of every rung is now covered** (2026-12-03). The two word-lever lines (G2, A2) keep the levers in place: the first lever is always the one-group verb or the describing word, the second the many verb or the -ly word. In J3 a review car from J1 or J2 keeps all four levers.

**Rungs left out (taught only, not a sort):** LANG.GRAM.L03.04 Myself, Himself (filling the right pronoun into a gap is a word choice, not a sort; a word game's job) and LANG.GRAM.L03.06 Best Describer (picking the strongest word is judgement, not a sort). The test (`tests/lib/gameswitch.js`) fails on any other skipped rung, a level out of ladder order, or a level not named for its rung.

**Evidence only, never mastery:** LANG.GRAM is a BOTH unit, and the HoS decided (GAME-PLAN section 8.2) that for BOTH skills "the lesson check decides". So `masters` is empty: every answer is an evidence row under its level's rung (the teacher's gap map shows it), the game never marks a lesson mastered, and it does not take the lesson line on today's list. HOS QUESTION in the pull request.

**Kodesh stays out:** brachos (LK.HAL) belong to The Kiddush Kitchen (G-K1), on hold.

## The item rule for words with two jobs (correctness)
Many English words have two jobs out of a sentence (play, run, light, fish, cold, clean, watch). **Every word car carries a short sentence, and the job is the word's job in THAT sentence** ("The dog *barked*." / "We *play* ball." / "Our class put on a *play*."). That is also the real skill (L04.04, "the job in the sentence"). Rules the test enforces:
- one lit word (or two for "will walk"); no -ed describing word outside the Junction per sentence, sentences of 8 words or fewer;
- outside the Junction (and the time and right-or-mistake lines, whose lit words are verb forms) no level lights a word from the two-jobs list (about 100 common words that are both noun and verb, or describing word and verb); those words live only in the Junction (chapter 4), where every car has a "why" line that names its job in the sentence; on a time line only a Future car has "will";
- outside chapter 3, the same lit word always goes to the same track; no lit word is a linking verb (is, was) or an -ed form used to describe;
- every line has at least 4 cars for each of its tracks, so the right lever is never always the same one.

## How it differs from every live game
- **Kind of play:** running a train yard: a sort, where his hand throws a switch. Not building a path (The Sky Bridges), not a lock and key (The Word Tower), not steering (The Harbour Pilot). The levers stay in the same place all round, so his hand learns the yard, like a real signalman.
- **Setting:** a railway station in the Golden City: platforms, a canopy roof, rails and sleepers, signals, a departure train. Not a mountain, a tower or a harbour.
- **Story shape:** keep the timetable and grow the station: every round sends one train out on time; every chapter opens a new platform and a new line. Not a climb, not waking a building.
- **Goal:** 20 cars make a train; a platform opens per chapter; the whole game puts four lines on the station's departure board.

## The story
The Golden City station is opening its new lines, and the trains must run on time. **Reb Yona, the stationmaster** (drawn in code as the shared `game-guide` stand-in: modest dark coat, stationmaster's cap, white beard) has word cars arriving all day. Every car must go down the right track: a naming word to the Noun track, a doing word to the Verb track, a describing word to the Describing track. The boy is his new signalman. Each platform he opens lights up and fills with waiting cars; at the end the departure board shows all four lines. Reb Yona's chapter moment: 2 lines, under 15 seconds, read aloud, on the map screen, once per platform.

## Chapters: each adds something new to DO
| Platform | What is new | Round goal (hud pill) |
|---|---|---|
| 1 The Morning Line | The yard itself: person, place, thing; then the Noun and Verb tracks; then One and Many. | Fill the train: 20 cars and it leaves on time. |
| 2 The Market Line | **A third track opens:** Describing; then the yard's signs change to Past, Present, Future. | Green signal: 5 right in a row. |
| 3 The Freight Line | **New tracks on every line:** special plurals, group words, then **word levers** (the levers are the car's own two words: is or are, soft or softly, always the one-group or describing word first), what kind or how, and the right past (went, not goed). | Heavy freight: 8 right in a row. |
| 4 The Junction | **Same word, two jobs, and twin cars:** after a right car, about half the time its twin comes next, the same word in a new sentence on another track (the core's `follow`); then ideas you cannot touch. | Twin cars: switch 4 twins right. |
| 5 The Clock Line | Tense with no clue words, then the hard past forms, then right or mistake (swam, not swimmed). | Empty the siding: win back every car you missed. |

## One round, second by second
0 s: the yard, the train at the platform with 20 empty slots, the levers (the core's choice tiles, always in the same order, at the ends of their tracks). A car rolls in (0.3 s) with its word on its side; the card on top shows the sentence with the word lit. He taps a lever (or presses 1, 2, 3). **Right:** within 100 ms the switch blade throws, the track lights, the car runs down it (0.3 s), sparks at the end, then hops up onto the train into its own slot (0.4 s; the slot fills in the track's colour with a puff); the next car is already rolling in. **Miss:** the car runs down the track he picked and stops at a buffer with a soft bump, rolls back, the switch throws to the right track and the car goes there slowly, while the card shows the right lever and WHY ("barked tells what the dog does. It is a verb."), about 2 seconds; that car comes back soon. 20 right: the train's whistle, the doors close, it pulls out; the end card says it left on time and names the next train.

## Difficulty
All from the core: placement ("find my line"), the 70/20/10 picker, missed cars back at 3 and 8, easier cars after two misses close together, push mode (30 cars, faster goal), targets 6 s (Grades 2-3), 5 s (4-5), 4 s (6-8). Within the game: two tracks, then three, then words that change track with the sentence, then a new set of tracks. The wrong levers are always the real confusions (a describing word that sounds like a doing word, the other job of the same word).

## The boss round
The core's chapter test for each platform: every line of the platform mixed, 9 of 10 right at the goal speed. Passing it lights the platform's lamp on the station at the top of his map.

## Feel
The lever throw is instant (the blade swings in the same frame), the car has weight (ease in, a little bounce at the buffer), rails click under the wheels, sparks where the car couples onto the train, a streak speeds the clock hands on the station clock and puffs the engine's steam; the train pulling out at 20 is the payoff. Sounds from the kit (`TLK.sfx`: right, combo, wrong, done, best, mastered).

## Flat version and Chromebooks
One 2D canvas drawn in code (nothing downloaded; the shared 3D kit G-3D is not live yet). The yard is drawn with depth (perspective platform roof, rails with sleepers, light from the upper right); the flat version (reduce motion, or by itself when frames get slow) draws plain tracks and cars with no motion: the switch and the car jump to their place. It redraws only while something moves.

## Answers per minute
Short sentences, 2-3 levers in the same place every time: 15-20 a minute for an average Grade 5 boy, 12+ for a struggling Grade 3 reader. Floor 12.
