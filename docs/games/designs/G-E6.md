# G-E6: The Map Tower (design, Games master prompt 2.0, gate 1)

**Board row:** G-E6 (Map and Timeline Flyer, 3D). **Island:** The Map Tower (`GK_REGIONS` id `maps`, `src/GameKingdom.js`).
**Look:** Look A, a real 3D world with painted surfaces (HoS's pick, G-KIT, `docs/games/ART-BIBLE.md`).

**The mechanic in one sentence:** he is the Map Tower's flyer, and every answer is a landing: he taps WHERE (the place on the real map or globe below him) or WHEN (the gap on the River of Years) and his glider flies there and sets a beacon, so the glider only gets where he can find it.

---

## 1. The rungs, copied from the ladder (`SS_K12`, `src/Placement.js`), in its order

The game runs from **SS.GEO.L02.01** (its first rung) to **SS.HIST.L09.02** (its last). Levels are named by their rung. "Masters": GEO is a GAME row in `docs/GAME-PLAN.md` section 3, so its levels master the skill; HIST and JHIST are BOTH rows (the game does the order, the dates, the places and who-did-what; the lesson does cause and effect), so their levels give evidence only, like the BOTH rows in The Word Tower.

| # | Rung (skill id) | Rung name, the lesson that teaches it | Level(s) | Item kinds | Masters? |
|---|---|---|---|---|---|
| 1 | SS.GEO.L02.01 | North, South, East, West | A1 Four ways, A2 Steer by the sun | heading | yes |
| 2 | SS.GEO.L02.02 | Map Keys | A3 Read the key | key, word | yes |
| 3 | SS.HIST.L02.01 | Calendars and Time | A4 The week and the year | slot, word | evidence |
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
| 13 | SS.GEO.L05.02 | Latitude and Longitude | D2 The grid lines, D3 Land on the crossing | grid, word | yes |
| 14 | SS.HIST.L05.01 | Explorers and 1492 | D4 The sea routes | slot, year, place, deliver | evidence |
| 15 | SS.HIST.L05.02 | The Thirteen Colonies | D5 The colonies | place, year | evidence |
| 16 | SS.JHIST.L05.01 | The First Jews in America | D6 Recife to New Amsterdam | slot, year, place | evidence |
| 17 | SS.HIST.L05.03 | Thanksgiving and the Pilgrims | D7 Plymouth | slot, place, deliver | evidence |
| 18 | SS.HIST.L06.01 | Road to Revolution | E1 The road to 1776 | slot, year | evidence |
| 19 | SS.HIST.L06.02 | The Declaration of Independence | E2 July 4, 1776 | year, deliver | evidence |
| 20 | SS.JHIST.L06.01 | Haym Salomon and Jews of the Revolution | E3 Patriots | deliver, place | evidence |
| 21 | SS.JHIST.L06.02 | Rebecca Gratz and Jewish Philadelphia | E4 Jewish Philadelphia | slot, year | evidence |
| 22 | SS.HIST.L06.03 | A Growing Nation and the Civil War | E5 A growing nation | slot, year, place, deliver | evidence |
| 23 | SS.GEO.L07.01 | The Middle East and Eretz Yisroel on the Map | F1 The neighbors, F2 The waters of Eretz Yisroel | place, heading | yes |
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
  - COMM is not in this game's strands: it is about community life and what makes a community.
  - SS.COMM.L03.01, Jewish Communities Around the World, is the one COMM rung that IS in the game (row 6b): its pack questions ask where kehillos are (London in England, Antwerp in Europe), so the game lands them on the globe.
  - They all keep their lessons. A level may sit after one of them, and it never uses it.
- **Before the first rung:** SS.GEO.L01.01, SS.HIST.L01.01 and the K-1 COMM and CIV rungs. These are Kindergarten rungs, and K-1 boys get only their own games path, never this game (L5). The first rung is directions because every later level steers by them.
- **After the last rung:** the L10-L13 rungs (Grades 9-12: trade routes, printing, the Ottoman haven and more) are above the school's grades. They can become chapter 9 with no change to the mechanic.
- **LK.NAV (Navi), named on the board row:** this is Kodesh. Kodesh games come after the English ones (the HoS's answers, #1299), and a Kodesh game needs its own "REVIEW: Kodesh game (HoS)" pull request. It will be its own later chapter, on the same River of Years.

**Each level uses only its own rung and the rungs before it.** A history level's map is one a boy already knows: the continents from rung 4, the US from rung 12 and Eretz Yisroel from rung 23. Directions come from rung 1. A level's distractors are places or years from its own rung or earlier ones, never a later one.

**The same finish line as the lesson (Part 1, item 5).**
- Every rung's check questions are the 12 pack questions in `packs/SocialMore.html`: 3 teach, 6 practice and 3 check. About 11 of the 12 are fact questions with 3 or 4 choices, and about half the rungs also have one "put in order" question.
- Each level's item bank holds **every one of its rung's pack questions, turned into a move**:
  - "where" becomes a place or landform landing;
  - "which way" becomes heading;
  - "when" becomes a year landing;
  - "put in order" becomes slot, once for every event in the list;
  - "who" or "what happened" becomes deliver;
  - a meaning question ("What is the equator?") becomes word.
- On top of those come the generated items in section 6.
- The answer key is the pack's own: `o[0]`, or the order of the `tiles`. Every one is re-solved by hand when the bank is built (section 6).
- A boy who masters a level has landed every one of his rung's check questions several times, on two days, at speed.
- The "why" and cause-and-effect questions in the BOTH rungs stay in the lessons. That is why those levels give evidence only.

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

**Reb Ezra, the Tower's old map-maker,** gives the boy the Tower's glider: wood, canvas and brass. "Fly out. Find every place and every year again, and set its beacon. As you go, the Globe will light up behind you."

**The goal:**
- Each round lights one map: 16 beacons.
- Each chapter brings one floor of the Tower back to life.
- At the end, the whole Globe turns and glows, and the Chronicle's lanterns run in one line from Mitzrayim to today.

**The story moments:**
- Reb Ezra opens each chapter in 2 lines, under 15 seconds. They are read aloud and he can skip them.
- The opening is 8 seconds, also skippable: the dome, the dark Globe, the glider on its rail.

Reb Ezra is this game's own guide (the HoS's answer: a guide for each game). He gets a new cast sheet, to be ordered: an older man in a cardigan and cap, with round glasses and a map tube.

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
- a crosswind that tilts the map 20 degrees (directions still hold);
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

## 6. Every item kind, and how its answer is checked

The server's `answer(lv, d)` returns one string. Every item is in its level's list (`items()`), and the server refuses anything else. **Every item is solved by hand when the bank is built.** A test re-derives each generated answer from the map data and the pack, and fails if any item has two right targets or none.

| Kind | What he sees and hears | Answer (the string) | How it is checked |
|---|---|---|---|
| **heading** | "Fly east" or "The lake is west of the park. Which way?" The compass rose shows N, E, S and W, and from level A2 also NE, SE, SW and NW. | `'E'` | A fixed table from the pack facts (north up, east right; the sun rises in the east). Map-based ones are computed from the map data: the bearing between two places, rounded to the nearest of 4 or 8 directions. Only items whose bearing is at least 15 degrees from a boundary are kept, so no item is a coin toss. |
| **key** | A key card (symbol and colour = a thing), with "Land at the park." | the spot id | The valley map's spots each carry one key symbol, and the test checks that each symbol appears exactly once. |
| **place** | "Land on Africa." "Land on the biggest ocean." "Where do Maryland's leaders work?" | the region or place id | Region polygons are real latitude and longitude outlines: the existing `MAPS` outlines in `src/CoreKitActs.html` (usa, colonies, atlantic, eretz, waters, kingdoms), plus new ones for the continents, the oceans and Maryland. A superlative or fact item ("the biggest ocean", "Maryland's capital") uses the pack's own answer, `o[0]`. A tap counts only inside the right polygon, or within 24 px of a point place (cities). |
| **landform** | "Land on the peninsula." | the feature id | The coast scene has exactly one of each landform, and the test checks this. Its meaning comes from the pack (an island has water on all sides; a peninsula has water on three sides). |
| **grid** | "Land at 40° N, 80° W." | `'40N80W'` | The crossings are the grid's own lines, so the answer is the label itself. Fact items ("0° longitude is called...") use the pack's `o[0]`. |
| **scale** | "1 inch is 10 miles. The town is 4 inches away. How many miles?" | `'40'` | Computed as inches × miles per inch, with small whole numbers from the pack's examples (1 in = 10, 50 or 1 mile; 2-9 inches). It uses the core's number pad. |
| **slot** | One event card ("1773 Boston Tea Party") and the river with the other events of that list already hung | the gap index, e.g. `'2'` | Comes from the pack's `t:'order'` tiles, which are stored in the right order. Each event of an n-event list makes one item, so a list makes n items. The answer is that event's position. A test checks every list against its years where it has them, and that the years only go up. |
| **year** | "When did the first Jews reach New Amsterdam?" Three or four year-lanterns are lit on the river. | `'1654'` | The pack's `o[0]`. The other lanterns are years from the same rung or earlier ones, and none is within 2 years of the answer. |
| **deliver** | A name tag boards ("Squanto"). Three beacons show events or places ("taught the Pilgrims to grow corn", ...). | the beacon id | The pack's own question and `o[0]`, with its other options as the other beacons. |
| **word** | "What is the equator?" Three cards, as choices. | the card | The pack's `o[0]`. It is used only for the rung's meaning questions, at most 1 item in 6 in a round. |

**Inputs:**
- Every kind except scale and word is answered on the world itself: he taps the place, the gap or the beacon.
- The core today has a number pad, choices, spot (words) and blocks, but no "tap a target in the world" input. A **small core pull request of its own** adds `input: 'world'`:
  - the world draws its own targets and calls `api.answer(value)`;
  - the core still shows the question card, How to do it and read-aloud;
  - the keys 1-9 and Tab step through the targets, so a boy can also answer from the keyboard;
  - a target is at least 48 px at 1366×768 and 40 px on a phone (B4). A small place gets a ring of that size around it.
- Shared, not private: the map outlines move once into a shared data file that both the lessons' `map` kind and the game read, never as a second copy.

**How to do it (every item):** the steps come from the rung's pack `how` and `h` text. Some examples:
- "Find the key card. Match the colour. Land there."
- "Find the years on both sides. Your year goes between them."

**After a miss, for 2 seconds (`why`):**
- the glider turns toward his tap;
- a gold line runs from his tap to the right place, which pulses with its name;
- one plain line says why ("Africa is south of Europe" or "1773 comes after 1765");
- the item comes back 3 and 8 items later.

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
- Reb Ezra's cast sheet;
- the coast-scene landform painting;
- the Tower's floors for the map screen.

Everything goes in `art/` with a catalog row.

## 11. HOS QUESTIONS (put in the pull request; the work goes on meanwhile)

- HOS QUESTION: World War I, World War II and the wars of 1967 and 1973 come into the game only as years on the river and places on the map, with no battle pictures and a plain beacon. Is that all right, or should those rungs stay out of the game like the Holocaust rungs?
