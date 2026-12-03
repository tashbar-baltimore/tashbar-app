# G-E6: The Map Tower (design, Games master prompt 2.0, gate 1)

**Board row:** G-E6 (Map and Timeline Flyer, 3D). **Island:** The Map Tower (`GK_REGIONS` id `maps`, `src/GameKingdom.js`).
**Look:** Look A, a real 3D world with painted surfaces (HoS's pick, G-KIT, `docs/games/ART-BIBLE.md`).

**The mechanic in one sentence:** he is the Map Tower's flyer, and every answer is a landing: he taps WHERE (the place on the real map or globe below him) or WHEN (the gap on the River of Years) and his glider flies there and sets a beacon, so the glider only gets where he can find it.

---

## 1. The rungs, copied from the ladder (`SS_K12`, `src/Placement.js`), in its order

The game runs from **SS.GEO.L02.01** (its first rung) to **SS.HIST.L09.02** (its last). Levels are named by their rung. "Masters": GEO is a GAME row in `docs/GAME-PLAN.md` section 3, so its levels master the skill; HIST and JHIST are BOTH rows (the game does the order, the dates, the places and who-did-what; the lesson does cause and effect), so their levels give evidence only, like the BOTH rows in The Word Tower.

| # | Rung (skill id) | Rung name, the lesson that teaches it | Level(s) | Item kinds | Masters? |
|---|---|---|---|---|---|
| 1 | SS.GEO.L02.01 | North, South, East, West | A1 Four ways, A2 Go around (turns and the sun) | heading, relate | yes |
| 2 | SS.GEO.L02.02 | Map Keys | A3 Read the key | key, relate, word | yes |
| 3 | SS.HIST.L02.01 | Calendars and Time | A4 The week and the year | wheel, slot | evidence |
| 4 | SS.GEO.L03.01 | Continents and Oceans | B1 The seven continents, B2 The five oceans | place | yes |
| 5 | SS.GEO.L03.02 | Land and Water | B3 Islands, rivers and mountains | landform | yes |
| 6 | SS.GEO.L03.03 | Globe and Map | B4 Globe, map and equator | place, word | yes |
| 6b | SS.COMM.L03.01 | Jewish Communities Around the World | B5 Kehillos around the world | place | evidence (its "same Torah" questions stay in the lesson) |
| 7 | SS.HIST.L03.01 | Timelines | B6 Earlier and later | slot, year | evidence |
| 8 | SS.GEO.L04.01 | Maryland on the Map | C1 Maryland from the air | place, heading | yes |
| 9 | SS.GEO.L04.02 | Map Scale and Distance | C2 How far? | scale | yes |
| 10 | SS.HIST.L04.01 | Baltimore's Story | C3 Baltimore's years | slot, year, deliver | evidence |
| 11 | SS.JHIST.L04.01 | Jews in Baltimore | C4 Baltimore's shuls and yeshivos | slot, year, deliver | evidence |
| 12 | SS.GEO.L05.01 | Regions of the United States | D1 The five regions | place | yes |
| 13 | SS.GEO.L05.02 | Latitude and Longitude | D2 The grid lines, D3 Land on the crossing | grid, compare, word | yes |
| 14 | SS.HIST.L05.01 | Explorers and 1492 | D4 The sea routes | slot, year, place, deliver | evidence |
| 15 | SS.HIST.L05.02 | The Thirteen Colonies | D5 The colonies | place, year | evidence |
| 16 | SS.JHIST.L05.01 | The First Jews in America | D6 Recife to New Amsterdam | slot, year, place | evidence |
| 17 | SS.HIST.L05.03 | Thanksgiving and the Pilgrims | D7 Plymouth | slot, place, deliver | evidence |
| 18 | SS.HIST.L06.01 | Road to Revolution | E1 The road to 1776 | slot, year | evidence |
| 19 | SS.HIST.L06.02 | The Declaration of Independence | E2 July 4, 1776 | year, deliver | evidence |
| 20 | SS.JHIST.L06.01 | Haym Salomon and Jews of the Revolution | E3 Patriots | deliver, place | evidence |
| 21 | SS.JHIST.L06.02 | Rebecca Gratz and Jewish Philadelphia | E4 Jewish Philadelphia | slot, year | evidence |
| 22 | SS.HIST.L06.03 | A Growing Nation and the Civil War | E5 A growing nation | slot, year, place, deliver | evidence |
| 23 | SS.GEO.L07.01 | The Middle East and Eretz Yisroel on the Map | F1 The neighbors, F2 The waters of Eretz Yisroel | place, heading, compare | yes |
| 24 | SS.HIST.L07.01 | Ancient Mitzrayim | F3 Along the Nile | place, deliver | evidence |
| 25 | SS.HIST.L07.02 | Bavel and Persia | F4 The empires in order | slot, place, deliver | evidence |
| 26 | SS.HIST.L07.03 | Greece and the Chashmonaim | F5 Greece | slot, deliver | evidence |
| 27 | SS.HIST.L07.04 | Rome and the Churban | F6 Rome | year, place, deliver | evidence |
| 28 | SS.JHIST.L07.01 | The Era of the Mishnah and Gemara | F7 Yavneh to Bavel | slot, place, deliver | evidence |
| 29 | SS.JHIST.L08.01 | Geonim and Rishonim | G1 Geonim and Rishonim | slot, year, place | evidence |
| 30 | SS.HIST.L08.01 | The Middle Ages and the Crusades | G2 The Middle Ages | slot, year, place | evidence |
| 31 | SS.JHIST.L08.02 | Expulsions and Wandering | G3 The wandering | slot, year, place | evidence |
| 32 | SS.JHIST.L08.03 | Jewish Life in Poland and Lithuania | G4 Poland and Lithuania | slot, place, deliver | evidence |
| 33 | SS.HIST.L08.02 | Coming to America | G5 Across the ocean | year, place | evidence |
| 34 | SS.HIST.L08.03 | World War I | G6 1914 to 1918 | year, place | evidence |
| 35 | SS.HIST.L09.01 | World War II | H1 1939 to 1945 | slot, year, place | evidence |
| 36 | SS.JHIST.L09.02 | The State of Israel: Facts and Timeline | H2 Eretz Yisroel's years | slot, year | evidence |
| 37 | SS.HIST.L09.02 | The Cold War and Soviet Jewry | H3 The Cold War | slot, year, place | evidence |

**Rungs in the stretch that are left out, and why:**
- **SS.HIST.L04.02 Primary and Secondary Sources:** judging a source is reasoning, so it stays a LESSON (master prompt Part 1, item 1).
- **SS.JHIST.L08.04 and SS.JHIST.L09.01, the Holocaust lessons:** they run in quiet mode, kept out of unit checks. They are never a game: no beacons, no stars and no streak sounds on them.
- **The other strands between these rungs** (checked against `SS_K12`): SS.COMM.L02.01, SS.ECON.L02.01, SS.CIV.L02.01, SS.ECON.L03.01, SS.CIV.L03.01, SS.CIV.L04.01, SS.CIV.L06.01, SS.CIV.L06.02, SS.CIV.L09.01, SS.CIV.L09.02 and SS.ECON.L09.01.
  - CIV and ECON are LESSON in `docs/GAME-PLAN.md` section 3.
  - The COMM rungs here (L02.01 My Neighborhood) are about community life, with no map or timeline question in their packs.
  - SS.COMM.L03.01, Jewish Communities Around the World, is the one COMM rung that IS in the game (row 6b): its pack questions ask where kehillos are (London in England, Antwerp in Europe), so the game lands them on the globe.
  - They all keep their lessons. A level may sit after one of them, and it never uses it.
- **Before the first rung:** SS.GEO.L01.01, SS.HIST.L01.01 and the K-1 COMM and CIV rungs. These are Kindergarten rungs, and K-1 boys get only their own games path, never this game (L5). The first rung is directions because every later level steers by them.
- **After the last rung:** the L10-L13 rungs (Grades 9-12: trade routes, printing, the Ottoman haven and more) are above the school's grades. They can become chapter 9 with no change to the mechanic.
- **LK.NAV (Navi), named on the board row:** this is Kodesh. Kodesh games come after the English ones (the HoS's answers, #1299), and a Kodesh game needs its own "REVIEW: Kodesh game (HoS)" pull request. It will be its own later chapter, on the same River of Years.

**Each level uses only its own rung and the rungs before it.**
- A level may bring in the places and years its own rung teaches. Rung 6b, for example, brings in England, Belgium and Australia.
- Everything else on its map comes from earlier rungs: the continents from rung 4, the US from rung 12, Eretz Yisroel from rung 23 and the directions from rung 1.
- **Distractors are made by the game, not copied from the pack.** A wrong target is a place, year or event from the level's own rung or an earlier one. The pack's own wrong options are used only when every one of them passes that rule. For example, HIST.L05.03's "1620, 1492 or 1776" fails, because 1776 belongs to rung 18; the game uses 1607 (rung 15) instead.

**The same finish line as the lesson (Part 1, item 5).** Each rung's check questions are its 15 pack questions in `packs/SocialMore.html` (teach, practice and check). They are about 570 in all for these 38 rungs, and each one is sorted into exactly one of three groups:
1. **A landing in the game.** Where, which way, which is farther north, when, in what order, how far, who went where.
2. **A word card.** A meaning question that has no place or year.
3. **Lesson only.** A question about the lesson's own picture ("the soap bar in the water is like a what?", "the mitten picture") or a "why" question. Those are reasoning, so they stay a lesson (Part 1, item 1).

**The rule that makes it a game, not a quiz:**
- **On a GEO rung,** a meaning question becomes a landing whenever the thing can be found on the map: the definition is the destination.
  - "Land with water all around it is a what?" becomes "Land on the land with water all around it". He lands on the island, and the voice says "An island!".
  - "Which lines go north to south?" becomes "Land on a line of longitude".
  - "What color is water on a map?" becomes "Land on what blue shows".
  - The other direction is drilled too: "Land on the peninsula".
- **Word cards are capped:** at most 1 item in 6 of a round, and at most 3 different cards per level.
- **A GEO level masters its rung only if no more than 2 of its 15 pack questions are lesson-only.** By the first count below, every GEO rung passes. A GEO rung that fails when the bank is built becomes evidence-only, and the page is updated.
- **HIST and JHIST rungs** (BOTH rows) are evidence-only, and they get no word cards at all: their "Word" count in the table is the part that stays with the lesson. The game does its half: the order, the years, the places, and who went where. Their other fact and "why" questions stay with the lesson, which is where the rung is mastered. The table shows how much of each rung the game does.

**The bank file** (`src/GameMapsBank.js`, built at gate 3) lists every one of these pack questions with its game form, or "lesson only: <reason>". A test fails if a pack question for a game rung is missing from the bank, or if a GEO level breaks the rule above.

**First count, by script, of each rung's 15 pack questions.** The bank file makes it exact.
- "Landing" counts where, which way, when, order, how far, and who went where.
- "Word" counts the GEO meaning questions that will be turned into landings, then the true word cards that are left.

| Rung | Landing | Word (GEO rungs: becomes a landing / left as a card. HIST and JHIST rungs: stays with the lesson, never a card in the game) | Lesson only |
|---|---|---|---|
| GEO.L02.01 directions | 14 (heading 9, relate 3, order 2) | 1 / 0 | 0 |
| GEO.L02.02 map keys | 3 | 12 / 2 ("What does a label tell you?", "Why a key?") | 1 |
| HIST.L02.01 calendar | 10 (on the year wheel) | 5 (months and days: landings on the wheel) | 0 |
| GEO.L03.01 continents and oceans | 9 | 6 / 4 (how many continents and land-or-water in B1; how many oceans and salt-or-fresh in B2: 2 per level) | 0 |
| GEO.L03.02 land and water | 1 | 13 / 0 (every one is a landform landing) | 1 |
| GEO.L03.03 globe and map | 4 | 10 / 3 (flat or round, which to carry) | 1 |
| COMM.L03.01 kehillos | 9 | 4 | 2 |
| HIST.L03.01 timelines | 15 | 0 | 0 |
| GEO.L04.01 Maryland | 10 | 4 / 1 (the rockfish) | 1 |
| GEO.L04.02 scale | 12 (scale) | 1 / 1 (the ruler) | 2 |
| HIST.L04.01 Baltimore | 7 | 5 | 3 |
| JHIST.L04.01 Jews in Baltimore | 9 | 5 | 1 |
| GEO.L05.01 regions | 10 | 4 / 2 (how many states, how many regions) | 1 |
| GEO.L05.02 latitude and longitude | 6 | 9 / 2 (hot near the equator; two lines find one place) | 0 |
| HIST.L05.01 explorers | 9 | 6 | 0 |
| HIST.L05.02 colonies | 7 | 7 | 1 |
| JHIST.L05.01 first Jews | 8 | 6 | 1 |
| HIST.L05.03 Pilgrims | 9 | 5 | 1 |
| HIST.L06.01 road to revolution | 5 | 7 | 3 |
| HIST.L06.02 Declaration | 6 | 9 | 0 |
| JHIST.L06.01 Haym Salomon | 8 | 1 | 6 |
| JHIST.L06.02 Jewish Philadelphia | 7 | 5 | 3 |
| HIST.L06.03 growing nation | 9 | 5 | 1 |
| GEO.L07.01 Middle East | 9 | 5 / 1 (three continents meet) | 1 |
| HIST.L07.01 Mitzrayim | 4 | 7 | 4 |
| HIST.L07.02 Bavel and Persia | 10 | 5 | 0 |
| HIST.L07.03 Greece | 6 | 9 | 0 |
| HIST.L07.04 Rome | 5 | 9 | 1 |
| JHIST.L07.01 Mishnah and Gemara | 8 | 5 | 2 |
| JHIST.L08.01 Geonim and Rishonim | 10 | 5 | 0 |
| HIST.L08.01 Middle Ages | 8 | 5 | 2 |
| JHIST.L08.02 expulsions | 7 | 6 | 2 |
| JHIST.L08.03 Poland and Lithuania | 11 | 4 | 0 |
| HIST.L08.02 coming to America | 4 | 9 | 2 |
| HIST.L08.03 World War I | 7 | 6 | 2 (trenches, Veterans Day) |
| HIST.L09.01 World War II | 7 | 7 | 1 |
| JHIST.L09.02 State of Israel | 11 | 4 | 0 |
| HIST.L09.02 Cold War | 5 | 9 | 1 |

GEO rungs this count may move: GEO.L02.02 and GEO.L04.02 sit near the line, at 1-2 lesson-only questions each, and are checked one question at a time when the bank is built.

**Rungs where the game's share is small** (4-5 landings of 15: HIST.L07.01, HIST.L08.02, HIST.L06.01, HIST.L07.04 and HIST.L09.02):
- They stay in the game, for their order and places.
- Their levels are short: 8-item banks that mix with the rungs before them.
- They never ask the lesson's half as word cards.

## 2. How it differs from every live and claimed game

| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges (live) | laying stones to build a path | mountain bridges | a climb |
| The Word Tower (live) | lock and key | indoors, a library tower | waking a building room by room |
| The Harbour Pilot (G-E1X) | steering a boat through a harbour | one harbour, at water level | a pilot's shift |
| The Switch Yard (G-E3) | switching train cars | a rail yard | running a yard |
| Snowline (G-E2) | skiing through gates | a winter mountain | a race down |
| The Case Files (G-E4) | fixing mistakes in documents | a town, desk work | a mystery to crack |
| Build It (G-E5) | building with blocks | a workshop | a place to build up |
| The Star Chart (G-K2) | aiming a telescope at stars | an observatory at night | charting the sky |
| **The Map Tower (G-E6)** | **flying to a destination and landing a beacon: the answer is WHERE on a real map, or WHEN on a timeline** | **the whole real Earth seen from the air, and the River of Years** | **a journey across the world and through time, putting the Great Atlas and the Chronicle back together** |

What is new here:
- He never steers through gates or around obstacles. He picks a destination on a real map, and the flight goes there by itself.
- It is the only game that uses real geography and real years.
- Its board is the true shape of the Earth, of America, of Maryland and of Eretz Yisroel. You could not swap in trivia questions: the answer is a spot on the map.

## 3. The story

**The Map Tower** stands on the Kingdom's western cliff. Its top floor holds the **Great Globe**, and a long gallery holds the **Chronicle of Years**. One night a storm blew through the open dome. Every place-light on the Globe went dark, and the year-lanterns of the Chronicle were scattered.

**Reb Gedalya, the Tower's old map-maker,** gives the boy the Tower's glider: wood, canvas and brass. "Fly out. Find every place and every year again, and set its beacon. As you go, the Globe will light up behind you."

**The goal:**
- Each round lights one map: 16 beacons.
- Each chapter brings one floor of the Tower back to life.
- At the end, the whole Globe turns and glows, and the Chronicle's lanterns run in one line from Mitzrayim to today.

**The story moments:**
- Reb Gedalya opens each chapter in 2 lines, under 15 seconds. They are read aloud and he can skip them.
- The opening is 8 seconds, also skippable: the dome, the dark Globe, the glider on its rail.

Reb Gedalya is this game's own guide (the HoS's answer: a guide for each game). He is not Reb Ezra (The Sky Bridges and My Kingdom), Reb Shimon (The Word Tower) or any other game's guide. He gets a new cast sheet, to be ordered: an older man in a cardigan and cap, with round glasses and a map tube.

## 4. The chapters: one stretch of the ladder each, and a new thing to DO each

| Chapter (floor) | Rungs | The new thing he does | Goal |
|---|---|---|---|
| 1 Flight School (the launch deck) | 1-3 | **Steer:** a big compass rose sits on the glider's nose. "Fly east" means tap the east arrow, and the glider turns that way. **Read the key:** the valley below becomes its own map, he reads a key card, and lands on the green park. **The week and the year:** he hangs the day-lanterns in order. | 16 beacons, then the deck's lamps light. |
| 2 The Globe Hall | 4-7 (with 6b) | **The globe:** he flies high around a real 3D Earth, which turns to his tap, and lands on continents and oceans. **Low flight:** skimming a painted coast, he lands on the island, the peninsula or the river. **The River of Years opens:** he drops an event into its gap. | Light all 7 continents and 5 oceans in one round. |
| 3 The Bay Room | 8-11 | **Fuel:** before a long flight he works out the distance from the map's scale and types the miles (the only number-pad kind). The tank fills to exactly that, and the glider lands only if it is right. **Home:** the Chesapeake, Annapolis, Baltimore's harbour at sunset, and Lloyd Street's year. | Fly the whole Bay: every Maryland beacon lit. |
| 4 The American Wing | 12-17 | **The grid:** latitude and longitude lines glow across America, and he lands on a crossing ("40° N, 80° W"). **Sea routes:** he follows 1492 and 1654 across the Atlantic and lands each stop. | Cross the continent coast to coast in one round. |
| 5 The Hall of Travellers | 18-22 | **Passengers:** a traveller boards with a name tag (Haym Salomon, Thomas Jefferson, Rebecca Gratz) and he flies each one to the event or city where they belong. | Every passenger home. |
| 6 The Ancient Wing | 23-28 | **The map changes with time:** as he sets the empires in order (Bavel, Persia, Greece, Rome), the old map below recolours to each empire. He follows the waters of Eretz Yisroel: the Kinneret, the Yarden, Yam HaMelach. | The four empires in order with no miss. |
| 7 The Wandering | 29-34 | **Where and when together:** a kehillah's lantern travels. Each beacon asks the next land or the next year, alternating: England 1290, France 1306, Spain 1492, Portugal 1497. The glider carries the lantern along. | Carry the lantern the whole way. |
| 8 The Chronicle Gallery | 35-37 | **The long river:** events from every earlier chapter come back mixed into the modern ones. He hangs each in its gap on the full River of Years, now centuries long, with the camera flying the river. | The Chronicle's lanterns in one line. |

**Every chapter ends with a boss round** (the core's): the chapter's rungs mixed at speed, on the chapter's hardest scene. Passing it lights that floor of the Tower.

**Twists that never take a beacon away or show a timer:**
- low cloud that hides the map until the question is spoken, so he reads before he looks (north stays up: no tilted maps);
- night flight, where the beacons glow brighter;
- a "two in one" item where the place and the year are both asked, as separate answers.

## 5. The scenes (11), each about 30 seconds; the director chains 6-8 of them, never in the same order

1. **The Launch Deck:** the Tower's top, with wind in the canvas and the Kingdom below at sunrise. It is used for heading items: the compass rose on the nose, and the sun in the east.
2. **The Valley Chart:** low over the Kingdom's valley. The real valley turns into its map seen from above, with roads, the park, the lake and a key card. Used for key items.
3. **The Great Globe:** high orbit over a 3D Earth, with drifting clouds, a soft day-and-night line and the equator glowing. Used for place, grid and word items.
4. **Coast and Islands:** low over a painted coastline with an island, a peninsula, a lake, a river mouth, a mountain and a valley. Used for landform items.
5. **The Chesapeake:** Maryland from the air, with the bay splitting it, Annapolis, Baltimore's harbour and the mountains in the west. Used for place, heading and scale items.
6. **The Continental Crossing:** America at dusk with the five regions softly tinted and the grid lines. Used for place and grid items.
7. **The Atlantic Routes:** the ocean between Europe, Africa and the Americas, with ships' wakes on the old routes and Recife and New Amsterdam lit. Used for place, slot and deliver items.
8. **The River of Years:** a long, calm valley river. Year-posts stand on its banks and lanterns hang where events are set. The camera glides along it. Used for slot and year items.
9. **The Ancient Lands:** the Nile, the Tigris and Euphrates, and Eretz Yisroel at dawn (the Kinneret, the Yarden, Yam HaMelach). Used for place, heading and deliver items.
10. **The Hall of Travellers:** inside the Tower, with name-tagged travel cases and a wall map. Used for deliver items, with names only and no faces of historical people.
11. **The Chronicle Gallery:** the Tower's long gallery, where each lantern he sets is hung. Used for slot and year items, and for boss rounds.

**Calm rules:**
- World War I, World War II and the wars in Eretz Yisroel are shown only as places on the map and years on the river: no battle, no weapons, no fire.
- Their beacon is a plain light, with no streak burst.
- Their item texts are plain facts ("1939: Germany invades Poland", "Pearl Harbor, Hawaii"). War words that are not a place or a year ("trenches") stay in the lesson, as lesson-only questions.

## 6. Every item kind, and how its answer is checked

The server's `answer(lv, d)` returns one string. Every item is in its level's list (`items()`), and the server refuses anything else. **Every item is solved by hand when the bank is built.** A test re-derives each generated answer from the map data and the bank, and fails if any item has two right targets, or none, among those lit.

| Kind | What he sees and hears | Answer (the string) | How it is checked |
|---|---|---|---|
| **heading** | "Fly east." "Which way is the lake from the park?" The compass rose shows N, E, S and W (the rung, Grade 1, teaches only these four; NE, SE, SW and NW come in only on later map levels that teach them). Level A2 also asks "You face north and turn to the right. Which way now?" (the pack's go-around order). | `'E'` | From a fixed table built on the pack facts: north up, east right, the sun rises in the east, and the turn order N, E, S, W. Valley spots are placed by hand exactly on a compass line from the start spot, so the right direction is never near a boundary. Generated map bearings are kept only within 25° of an exact direction (4-way), or 10° on any later 8-way item. The bank lists how many items each map gives, at least 12 per level. North is always up: there is no tilted map. |
| **relate** | "Fly east from the school. Land on what you find." "Land on what is between the park and the lake." | the spot id | The valley map is hand-made. A test checks that exactly one spot lies in that direction (within 10°) or between the two named spots. |
| **compare** | Two places are lit: "Land on the one farther north." "Land on the one closer to the equator." | the place id | Computed from the places' latitude and longitude. Kept only when the two differ by 3° or more. |
| **key** | A key card (symbol or colour = a thing): "Land on the park." "Land on what blue shows." | the spot id | Each symbol and colour appears exactly once on the valley map (test). |
| **place** | "Land on Africa." "Land on the biggest ocean." "Land on the land with water all around it." "Fly to where Maryland's leaders work." | the region or place id | Region polygons are real latitude and longitude outlines (data list below). A fact or definition item uses the pack's own right answer. A tap counts inside the right polygon, or inside a point place's ring. |
| **landform** | the GEO.L03.02 form of place, on the coast scene: by name ("Land on the peninsula") or by definition ("Land on the low land between mountains") | the feature id | The coast scene has exactly one of each landform (test). The meanings are the pack's own. |
| **grid** | "Land at 40° N, 80° W." "Land on a line of longitude." "Land on 0° latitude." | `'40N80W'`, `'lon'`, `'lat0'` | The crossings and lines are the grid itself, so the answer is the label. |
| **scale** | "1 inch is 10 miles. The town is 4 inches away. How many miles?" Level C2 push mode, two steps: "1 inch is 50 miles. The trip is 2 inches. At 50 miles an hour, how many hours?" | `'40'`, `'2'` | Computed (inches × miles per inch; then ÷ speed), with whole numbers only. Uses the core's number pad. The fuel tank fills to his number. |
| **wheel** | HIST.L02.01's year wheel (the 7 days, the Jewish months): "Hang Pesach on its month." "Today is Sunday. Land on tomorrow." | the day or month id | A fixed table from the pack (Shabbos is the 7th day; the year starts in Tishrei; Pesach is in Nissan). |
| **slot** | One event card ("1773 Boston Tea Party") and the River of Years, with the rest of its list already hung. | the gap index, e.g. `'2'` | From the pack's `t:'order'` tiles (stored in the right order) and its order questions. Each event in an n-event list makes one item. A test checks that each list's years only go up and that no two events share a year. |
| **year** | "When did the first Jews reach New Amsterdam?" Three or four year-lanterns are lit on the river. | `'1654'` | The pack's right answer. Wrong lanterns come from the distractor rule (section 1). Close years ("1914, 1917, 1918") are allowed: telling them apart is the skill. The river zooms in so the lanterns are at least 64 px apart. |
| **deliver** | A traveller boards with a name tag ("Squanto"), and he flies him to WHERE or WHEN his deed happened: Plymouth on the map, or 1621 on the river. "Fly Haym Salomon to the city where he helped pay for the Revolution." | the place or year id | The pairing is the pack's own. A test checks that each traveller's target is the only lit target that fits him (no two lit cities fit one traveller). The pack's reverse questions ("Who taught the Pilgrims corn?") are counted under the same pair: these rungs are evidence-only, and the lesson keeps the "who" form. |
| **word** | "Which one is flat?" Three cards, as choices. | the card | The pack's right answer. Only the true word cards left in section 1's count; at most 1 in 6 of a round. |

**Inputs:**
- Every kind except scale and word is answered on the world itself: he taps the place, the gap, the beacon or the arrow.
- The core today has a number pad, choices, spot (words) and blocks. A **small core pull request of its own** adds `input: 'world'`:
  - the world draws its own targets and calls `api.answer(value)`;
  - the core still shows the question card, How to do it and read-aloud;
  - the keys 1-9 and Tab step through the lit targets, so a boy can also answer from the keyboard.

**Target size and spacing (B4):**
- Every lit target is at least 48 px at 1366×768 and 40 px on a phone. A small place gets a ring of that size.
- The camera frames each item so that no two lit rings overlap. Annapolis and Baltimore, or Yerushalayim and Bnei Brak, are never lit together unless the camera has zoomed in far enough.
- A test runs every item's camera frame at both sizes and fails on any overlap or any ring under size.

**Map data list (shared, one copy):**
- The existing `MAPS` outlines in `src/CoreKitActs.html` move into one shared data file that both the lessons' `map` kind and the game read. Nothing is copied.
- New outlines come from Natural Earth (public domain), simplified, with a catalog row for the source and licence:
  - the 7 continents and 5 oceans;
  - the countries the rungs name: England, Belgium, Australia, Canada, Spain, Portugal, France, Germany, Poland, Lithuania, Italy, Greece, Egypt, Lebanon, Syria, Jordan, Russia and Japan;
  - the 50 states (from the US Census outlines, public domain; at least Maryland, Massachusetts, Pennsylvania, New York, Virginia, Florida, Arizona, Texas, California and Hawaii are used);
  - Maryland's bay and shore.
- City points: Baltimore, Annapolis, Philadelphia, Boston, Plymouth, Jamestown, New Amsterdam/New York, Newport, Recife, London, Antwerp, Melbourne, Toronto, Yerushalayim, Bnei Brak, Tzfas, Vilna, Krakow, Volozhin, Worms, Speyer, Sura, Pumbedisa, Yavneh, Mainz, Venice, Pearl Harbor and Washington.
- The bank lists, per level, exactly which outlines and points it lights.

**How to do it (every item):** the steps come from the rung's pack `how` and `h` text. For example:
- "Find the key card. Match the colour. Land there."
- "Find the years on both sides. Your year goes between them."

**After a miss, for 2 seconds (`why`):**
- the glider turns toward his tap;
- a gold line runs from his tap to the right place, which pulses with its name;
- one plain line says why ("Africa is south of Europe" or "1773 comes after 1765");
- the item comes back 3 and 8 items later.

**Labels:** every name, year, letter and number in the world (year-posts, name tags, compass letters, grid labels) is drawn in code on top of the scene, never inside an ordered picture. Ordered textures and paintings have no text. Real maps may carry their own printed names (CLAUDE.md).

## 7. One round, second by second

A round is 16 items (the core's round: at least 12 answers, with 80% needed for a star round).

- **0-2 s:** the glider drops off the launch rail with the canvas snapping. The first card is spoken while the scene settles: "Land on South America."
- **2-3 s:** the map or globe turns to its plain view. The targets light softly as the voice finishes, so the question is on screen within 3 seconds (B1) and the voice comes first (B5).
- **He taps (about 3-5 s):**
  - within 100 ms, a whoosh plays and the glider banks toward the tap;
  - a 1.2 s flight follows, with the camera behind and above;
  - it lands, a beacon of light rises from the place, a warm chime plays, and one more light comes on on the Great Globe (top-right counter);
  - the next card is spoken during the landing, so there is never a gap of more than 3 seconds.
- **About every 30 s:** the director changes scene with a 2-second flight (over the coast into the bay, or down from orbit onto the River of Years) while the next question is already spoken.
- **After 10 in a row:** the glider's trail turns gold, the music swells a little, and the core pays its $1.
- **At 16:** the camera pulls back to show every beacon he lit on this map. The end card shows the stars, the server's money, the goal and "Next time: the five oceans."

**Answers per minute expected:**
- About 10 a minute for an average Grade 5 boy: each item is roughly 2.5 s to read and find, plus 1.2 s of flight and 1 s of landing.
- 7-8 a minute for a struggling Grade 3 boy.
- 12+ a minute for a strong Grade 7 boy on year and slot items.
- The floor for a map game is 4 a minute (B1). The flight never takes longer than the answer: it is under 1.5 s, and the next question is spoken during it.

**Difficulty, all from the core:**
- placement, the 70/20/10 picker, and missed items back at 3 and 8;
- gentler after two misses close together, with fewer targets lit;
- push mode: 24 items with closer distractors, such as a neighbouring country or a year 5 apart.

Within a level, harder items use smaller places, closer years and 4 targets instead of 3. A timer is never shown.

## 8. Progress he can see

- **The Great Globe** on his map screen (`mapTop`) lights a place-light for every level he masters (the server's two-day rule). The Tower's floors light as chapters' boss rounds are passed.
- **The Chronicle** shows a strip of every year-lantern he has set, in order.
- **My Kingdom:** the Map Tower island, with one lantern per level (one line in `GK_REGIONS`).
- **Next time:** every round ends naming the next level.

## 9. Flat version and Chromebooks

**The flat version** (reduce motion, or the frames drop) draws the same maps flat and face-on, with the same targets and beacons. There is no glider flight: a beacon simply rises where he tapped.

**The 3D version** is the kit's world:
- three.js from our own site;
- the globe is a single textured sphere, with land outlines drawn into its texture from the same latitude and longitude data;
- the terrain scenes are painted height-meshes;
- it stays within the Art Bible's budget (at most 250 draw calls).

**Size:** the game's own files stay under 3 MB. The world outline is about 40 KB when simplified.

## 10. Art and data to make or order

**Made in code:**
- the globe's land shapes, the outlines, the grid, the River of Years' year-posts and the beacons;
- the glider, as a shaped model with painted wood and canvas textures.

**Data:**
- World land outlines come from Natural Earth (public domain), simplified.
- A catalog row records the source and licence, the same as any library item.

**To order** by email from the HoS's image account (numbered list, with file names, screen, size and exact prompt):
- seamless painted textures: ocean, land, clouds, river water, and canvas and wood for the glider;
- the Map Tower and its dome;
- Reb Gedalya's cast sheet;
- the coast-scene landform painting;
- the Tower's floors for the map screen.

Everything goes in `art/` with a catalog row.

## 11. HOS QUESTIONS (put in the pull request; the work goes on meanwhile)

- HOS QUESTION: World War I, World War II and the wars of 1967 and 1973 come into the game only as years on the river and places on the map, with no battle pictures and a plain beacon. Is that all right, or should those rungs stay out of the game like the Holocaust rungs?
