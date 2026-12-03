# G-E3: The Switch Yard (design, Games Sprint 1.5)

**Board row:** G-E3 (plan #1 of the next five, `docs/games/STATUS.md`). Its island in My Kingdom was "The Sorting Market"; it is renamed **The Switch Yard** (`GK_REGIONS` in `src/GameKingdom.js`).
**One line (the mechanic):** a word car rolls into the yard and he throws the switch: the lever he pulls IS the job of the word (noun, verb, describing word; later past, present, future), and the car runs down that track to join the train; so sorting the word is the only way the train moves.

**Asked for (the HoS's words, 2026-12-02):** "real games that really matter, that kids really want to play, that really reinforce what we want to reinforce". This one drills grammar (docs/GAME-PLAN.md section 3: LANG.GRAM is BOTH, "Sort It: noun, verb or describing word, sentence parts").

## Skills (ids) on the ladder, and what the game may master
| Chapter (platform) | Lines (levels) | Skill id (ladder rung) | Masters? |
|---|---|---|---|
| 1 The Morning Line | N1 Naming or doing; N2 More naming and doing | LANG.GRAM.L01.01 (nouns), LANG.GRAM.L01.02 (verbs) | no |
| 2 The Market Line | D1 Describing words; D2 Three tracks | LANG.GRAM.L02.02 (describing words) | no |
| 3 The Junction | J1 One word, two jobs; J2 What job does it do? | LANG.GRAM.L04.04 (the job in the sentence) | no |
| 4 The Clock Line | T1 Then, now, later; T2 Tricky past | LANG.GRAM.L04.06 (past, present, future), LANG.GRAM.L04.07 (irregular past) | no |

**Evidence by the car's real rung** (the core's `skillOf` hook): a noun car is evidence for LANG.GRAM.L01.01, a verb car for L01.02, a describing car for L02.02 (whatever line it is on); a Junction car for L04.04; a past car that is not -ed for L04.07, every other time car for L04.06. **Review stays on its own tracks** (the core's `reviewOk` hook): the Clock Line mixes in only time cars and the word lines never get time cars; a two-track review car in a three-track round keeps all three levers, so the levers never move.

**Evidence only, never mastery:** LANG.GRAM is a BOTH unit, and the HoS decided (GAME-PLAN section 8.2) that for BOTH skills "the lesson check decides". So `masters` is empty: every answer is an evidence row under its line's skill (the teacher's gap map shows it), but the game never marks a lesson mastered, and it does not replace the lesson line on today's list (that door is keyed on `masters`). The other doors work: the Done screen of each covered lesson ("Practice game: The Switch Yard", via `covers`), the Game Pavilion tile, Independent Study and a teacher's list. HOS QUESTION in the pull request: may a BOTH skill's practice line on today's list be its game once the teaching lesson is mastered (a small core change: a `practises` list beside `masters`)?

**Kodesh stays out of this pull request.** A later Bracha Yard (which bracha on which food, LK.HAL) would be its own chapter with "REVIEW: Kodesh game (HoS)" and the full word list; The Kiddush Kitchen (G-K1) already plans that skill, so this game leaves it to G-K1 unless the board says otherwise.

## The item rule for words with two jobs (correctness)
Many English words have two jobs out of a sentence (play, run, light, fish, cold, clean, watch). **Every word car carries a short sentence, and the job is the word's job in THAT sentence** ("The dog *barked*." / "We *play* ball." / "Our class put on a *play*."). That is also the real skill (L04.04, "the job in the sentence"). Rules the test enforces:
- one lit word (or two for "will walk"); no -ed describing word outside the Junction per sentence, sentences of 8 words or fewer;
- chapters 1 and 2 never light a word from the two-jobs list (about 100 common words that are both noun and verb, or describing word and verb); those words live only in chapter 3, where every car has a "why" line that names its job in the sentence; in chapter 4 every lit word is a verb form, and only a Future car has "will";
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
| 1 The Morning Line | **Two tracks:** Noun and Verb. Learn the yard: the car rolls in, pull a lever, the car runs to the train. | Fill the train: 20 cars and it leaves on time. |
| 2 The Market Line | **A third track opens:** Describing. The yard rebuilds with three levers; old cars still come through. | Green signal: 5 right in a row turns the signal green. |
| 3 The Junction | **Same word, two jobs, and twin cars:** cars carry words like *play*, *light*, *cold*; only the sentence says the track. After a right car, about half the time its **twin** comes next: the same word in a new sentence that needs another track (the core's `follow` hook). A miss names the clue ("Here play is what we do"). | Twin cars: switch 4 twins right. |
| 4 The Clock Line | **New tracks:** Past, Present, Future (the yard's signs change); then the tricky past (sang, brought, thought). | Empty the siding: win back every car you missed. |

A missed car always goes to **the siding** (a short side track at the top of the yard) and waits there; the core brings it back 3 and 8 cars later, and when he gets it right it leaves the siding and joins the train. The chapter test (the core's boss round) mixes every line of the platform, at speed.

**Later pull requests (next rungs, in ladder order):** an adverb track (L03.05 "what kind, or how"); abstract nouns (L04.05); sentence parts (subject and predicate cars); then sound-pattern yards (READ.PHON: soft and hard c and g L03.09-L03.10, open and closed syllables L03.04).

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
