# G4-SS.HIST: Grade 4 early American history (SS.HIST.L05.01-.03), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. Constant variety. No repetition, no routine, not so much judging."
**The one-line check for this unit:** a Grade 4 boy BUILDS the map and the timeline of early America as he reads (Columbus west from Spain in 1492, the Jews forced out that same year, Magellan around the world; the 13 colonies on the Atlantic coast, Maryland in 1634, the first 13 states in 1776; the Pilgrims in 1620, Squanto, Lincoln's national day in 1863), and then EXPLAINS it in his own words.

## Read this first
- **Three lessons, all UPGRADES.** The Round 1 versions live in `src/CoreDataS6.html` (lines 78-176 and the upgrade blocks at 257-320). The Round 2 versions go ONLY in `src/U_G4_SS_HIST.html` (template `docs/lesson-redesign/UNIT-FILE-TEMPLATE.html`; `L(id, ...)` replaces the old lesson). CoreDataS6.html is not touched. None of the three is on `tests/quality-baseline.json`.
- **Skill lines** (`src/CgIntent.html` 363-365), kept to exactly:
  - .01 "1492: Columbus sails west, and the same year Spain forces all Jews to leave; then Magellan sails around the world."
  - .02 "The 13 colonies on the Atlantic coast, from Jamestown on; matched by region and founding."
  - .03 "The Pilgrims and the Mayflower (1620) and why they came: freedom to worship in their own way."
- **Book:** `texts/S/S.AMER4.02` ("Sailing into the Unknown"). Every fact below matches it (see "Accuracy").
- **Kit (all DONE):** map (`colonies` base), timeline, label (`photo:` mode), organizer (compare, page), combine, write, storymap, edit, evidence, findall. **One WAITING-KIT:** a new base map `atlantic` for the `map` kind (see "Kit needs"); until it is in, .01 learn 2 uses the DONE `label` kind on the library's painted Atlantic map.
- **Gate set:** `SS.HIST.L05` (these three, in id order). The boy's order is GEO.L05.01, GEO.L05.02, HIST.L05.01, HIST.L05.02, JHIST.L05.01, HIST.L05.03 (unit S.U06). The G4-SS.GEO plan (branch `claude/work-G4-SS.GEO-1`) uses hooks `story` and `mystery`, styles `immersive` and `discover`; this plan avoids both next to it.

## The check questions (Show me), read before planning
Source: `packs/SocialMore.html` (`check`, 3 fixed tap questions per lesson, no generator; the page shuffles the options). Help boxes: `packs/HowToDo.html` 5252-5326, some replaced by `pc()` in `packs/HowToDo2.html` 6914-6919. Pictures: `src/RealPics.html` (an old ship model, a photo of Lincoln with no caption).

| Lesson | Question (right answer first) | Fair? |
|---|---|---|
| .01 | Who sailed west from Spain in 1492? **Christopher Columbus** / Ferdinand Magellan / Francis Scott Key | Fair. Magellan also sailed west from Spain, but in 1519: the year decides it, so the lesson must tie Columbus to *1492* and Magellan to *1519*. |
| .01 | Spain forced the Jews to leave in what year? **1492** / 1654 / 1814 | Fair. Help box walks him to it ("It was the same year Columbus sailed. Tap that year."). Fix below. |
| .01 | What were explorers trying to do? **Find new routes and map the world** / build railroads / write songs | Fair. The lesson must use both phrases: *new routes* and *map the world*. |
| .02 | The 13 colonies were along which ocean? **The Atlantic** / the Pacific / the Indian | Fair. |
| .02 | Maryland was started by whose family? **Lord Baltimore's** / George Washington's | Fair, if the lesson shows Washington came much later (1776, not 1634). The help box (pc) speaks of "the king"; replaced below with what the lesson teaches. |
| .02 | What did the 13 colonies later become? **The first 13 states** / 13 oceans / 13 countries in Europe | Fair. Help box says "Read the first explanation": a Round 1 screen that no longer exists. Fix below. |
| .03 | Who sailed on the Mayflower? **The Pilgrims** / Columbus / the 23 Jews from Recife | Fair (the Recife Jews are JHIST.L05.01, the lesson before it in the boy's order). |
| .03 | Who taught the Pilgrims to grow corn? **Squanto** / Asser Levy | Fair. Help box says "Find the teacher in the explanation": no such screen now. Fix below. |
| .03 | In what year did Lincoln make Thanksgiving a national holiday? **1863** / 1621 | Fair. Help box (pc) leans on the Civil War, which Grade 4 has not learned (Grade 5, SS.HIST.L06.03). Fix below. The word *national* must be taught. |

**No wrong answer key, no answer printed on the page, nothing typed.** Five "How to do it" boxes need new steps (they point at screens that are gone, walk to the answer, or lean on an untaught fact). **Fix: in the unit file, not a separate pull request.** Because `packs/HowToDo*.html` load AFTER the unit file and assign whole `TL_DO` entries (found by the G4-SS.GEO builder), the unit file uses a `KEEP(id, {q:{...}})` setter (copy it from `src/U_G4_SS_GEO.html` once that is on main) instead of plain `HOW()`. A kept entry also stops `pc()` in HowToDo2 from overwriting it. The new steps (method only, never the answer; 10 words or fewer per line):
- .01 "Who sailed west from Spain in 1492? ...": "Picture your timeline. Find the 1492 card." / "Which explorer is on it?" / "Tap his name."
- .01 "Spain forced the Jews to leave in what year? ...": "Picture your timeline." / "Find the sad event for the Jews." / "Tap the year on its card."
- .02 "Maryland was started by whose family? ...": "Picture your timeline: 1634, then 1776." / "Who lived long before America was free?" / "Tap that family."
- .02 "What did the 13 colonies later become? ...": "Picture the end of your timeline." / "What did the colonies become in 1776?" / "Tap it."
- .03 "Who taught the Pilgrims to grow corn? ...": "Think of the spring after the hard winter." / "Who came to help?" / "Tap his name."
- .03 "In what year did Lincoln make Thanksgiving a national holiday? ...": "One date is the Pilgrims' own feast." / "The other is Lincoln's day for everyone." / "Tap Lincoln's year."
The other three boxes stay (they show the way: ocean on the east coast; Mayflower 1620; "Why would a king pay for ships ...").

## The plan

| | **SS.HIST.L05.01 Saba's Key** | **SS.HIST.L05.02 The Drive to Boston** | **SS.HIST.L05.03 Why Tatty Is Home on Thursday** |
|---|---|---|---|
| **Skill** | 1492: Columbus sails west from Spain, and Spain forces the Jews out that same summer; Magellan's ships sail around the world (1519-1522); explorers sought new routes and mapped the world | The 13 colonies along the Atlantic coast (New England, middle, southern), Jamestown 1607, Maryland 1634 by Lord Baltimore's family, 1776: the first 13 states | The Pilgrims and the Mayflower (1620), why they came (to pray their own way), the hard winter, Squanto and the corn, the 1621 harvest feast, Lincoln's national day (1863) |
| **What an expert does (A1)** | Puts events on a timeline and routes on a map; says who went where, when and why; links two events of one year | Places the colonies on a map of the coast; sorts the founding events in time; reads the flag as history | Tells the story in order with the reason; tells apart the Pilgrims' own feast and the national holiday; explains it to someone younger |
| **Method (A2)** | I do: Saba's story with the silk-road picture. We do: he follows Columbus on the map, then builds the timeline (help showing). You do: joins the reason (combine), writes the sign for the key, fills the compare chart alone | We do: he builds the colonies map as Tatty drives north (help showing). I do: the Lord Baltimore picture card. You do: timeline of founding alone, labels the flag, finds the colony states | I do: Avraham tells Moishy the story; we do: story map, then the page for Moishy (help showing). You do: fixes Moishy's poster, writes the answer to Moishy, finds the proof that Squanto's help worked |
| **Style** | `story` (Saba's story runs through every screen) | `mission` (a real job: Shmuel reads the map on the family drive; the word "mission" never appears) | `teachback` (he explains it to his little brother, in order, with the reason) |
| **Setting (A7)** | Motzei Shabbos at Saba Toledano's house (Sefardi): an old iron key from Spain in a glass box. Eliyahu, Saba | The family drive from Baltimore to Cousin Dovi's chasuna in Boston. Shmuel Adler, Tatty | A Thursday in November: Tatty's office is closed, little Moishy asks why. Avraham Peretz, Moishy, Tatty |
| **Hook kind and look** | `riddle`, no buttons. Look: a drawn old iron key in a glass box (SVG drawn in code, new art row) | `puzzle`, no buttons. Look: a real photo, the flag on a pole (`flag-on-pole`) | `predict`, no buttons. Look: an emoji scene card, a small ship and snow (⛵ ❄️ 🌨️), "December 1620" |
| **Learn** | 1 picture card (silk road) · 2 map (WAITING-KIT `atlantic`; label stand-in) · 3 timeline | 1 map `colonies` · 2 picture card (Baltimore and Lord Baltimore) | 1 storymap · 2 picture card (corn and fish, drawn) · 3 organizer `page` |
| **Try it** | 1 combine (why) · 2 write (caption) · 3 organizer `compare` (why) | 1 timeline (why) · 2 label (the flag) · 3 findall (why) | 1 edit, mis:true (why) · 2 write (teach-back) · 3 evidence (why) |
| **Real making (A4)** | map (or label), timeline, combine, write, organizer: **5** (4 if the stand-in) | map, timeline, label: **3** | storymap, organizer page, write: **3** |
| **Recently DONE kit kinds** | label (stand-in), organizer, write | label, map (0 lessons so far in PATTERNS) | edit, organizer, write |
| **Visuals, built as he reads** | Atlantic map he fills (Spain, the ocean, the islands, the Americas), compass rose and "You are here"; timeline with Start and End | Colonies map he fills on the drive, compass rose, "You are here" (Baltimore star); founding timeline with Start (1492) and End (today); the flag he labels | Story map; corn-and-fish cutaway drawing; the page he makes; the poster he fixes |
| **Retrieval** | Compass directions (west is left) from GEO.L05; Grade 3 timelines | 1492 from .01 (timeline Start); the regions from GEO.L05.01 (New England is in today's Northeast); the Atlantic from .01 | Columbus (.01) and Asser Levy (JHIST.L05.01) as story-map traps; Plymouth in New England (.02) |
| **Judging screen** | None | One: findall (tap every colony state) | One: edit, mis:true (fix the poster) |
| **Move or chant (A8)** | None (Grade 4) | None | None |
| **Tap the reason (E45)** | Try 1, Try 3 | Try 1, Try 3 | Try 1, Try 3 |
| **New words (at most 3)** | *explorer* (the ships on the map), *route* (the dotted line on the map), *spices* (the silk-road picture) | *colony* (the colonies map), *coast* (the map, where land meets the ocean) | *Pilgrims* (the ship scene), *harvest* (the corn drawing), *national* (the page with the map of the whole country) |

## Every text, in full

### SS.HIST.L05.01 Saba's Key (`style:'story'`, `band:'E45'`, `pic:'🗝️'`)
- **today:** "Columbus, Magellan, and the big year 1492"
- **why:** "Their trips changed the map. 1492 changed Jewish history too."
- **hook** `{kind:'riddle', pic:'🗝️', m:{drawn: an old iron key in a glass box}}`
  - t: "I open a door in Spain. No one has used me for over 500 years."
  - q: "What am I, and why does Saba keep me?"
  - pay: "Saba's old house *key*! His family had to leave Spain in *1492*."
- **learn 1** (picture) t: "Europe wanted *spices* from Asia. The road over land was long and dangerous." · m: picture `core-map-silk-road` (camel caravans on a long dotted road).
- **learn 2** (map) t: "So *explorers* sailed to find a new *route* by sea." · act `{type:'map', map:'atlantic'}` (WAITING-KIT):
  - say: "Follow Columbus. Read Saba's line, then tap the place." · how: ["Read the line. Find the place it names.", "Use the compass. West is to the left."]
  - step 1 `tap:'spain', o:['spain','africa']` · line: Saba: "In 1492, Columbus set out from Spain." · say: "Tap Spain, where Columbus set out." · hint: "Spain is in Europe, on the right side."
  - step 2 `tap:'atlantic', o:['atlantic','islands']` · line: "He sailed west, across a huge ocean." · say: "Tap the ocean he sailed across." · hint: "Find the big water between the lands."
  - step 3 `tap:'islands', o:['islands','africa']` · line: "After ten weeks, he saw small islands." · say: "Tap the islands he reached." · hint: "He went west. Look left, across the ocean."
  - step 4 `tap:'americas'` · line: "He thought it was Asia. It was the Americas. Millions of people already lived there." · say: "Tap the two big lands by the islands." · hint: "They are on the west side of the ocean."
  - **Stand-in until `atlantic` is in** (DONE kind): `{type:'label', photo:'core-map-explorer-sea-routes', say:'Label Saba's map as he tells it.', how:[same two lines]}`, spots (x, y in % of the 1100×620 picture, checked against it at build): Spain (64, 22) tell "Columbus set out from here in 1492."; the Atlantic Ocean (40, 60) tell "He sailed west across this ocean."; the islands he reached (23, 38) tell "He reached them after ten weeks."; the Americas (14, 22) tell "Millions of people already lived here."; west (4, 50) tell "Columbus sailed this way."; east (97, 50) tell "Asia is far away, this way." Extra: "Asia" (not on this map: the trap Columbus fell into). The west and east labels stand in for the compass rose, which the photo mode cannot draw.
- **learn 3** (timeline) t: "In *1492*, two big things happened. Build Saba's *timeline*." · act:
  - `{type:'timeline', start:'Start: spices come by a long land road', end:'End: explorers map the whole world', cards:['1492','1519','1522']}`
  - story: Saba: "That same summer, the last Jews left Spain. Our family went to Morocco. In 1519, Magellan sailed with five ships. Only one came home, in 1522. It sailed all the way around the world!"
  - events: ["Spain forces every Jew to leave", 0, "Saba said: the same summer Columbus sailed."], ["Columbus sails west from Spain", 0, "Columbus set out in 1492."], ["Magellan sets out with five ships", 1, "Read again: Magellan left in 1519."], ["One ship comes home, all the way around", 2, "Read again: the trip ended in 1522."]
  - say: "Put each event on its year." · how: ["Read Saba's words. Find the year of each event.", "Two events can share one year."]
- **Try 1 combine** `{type:'combine', a:'Columbus sailed west from Spain.', b:'He hoped to reach Asia.', o:['because','but','so'], j:'because'}` (r: "Columbus sailed west from Spain because he hoped to reach Asia.")
  - say: "Join the two sentences with the word that fits." · how: ["Read both. Which one tells the reason?", "Read your new sentence. Does it make sense?"]
  - why: {q: "Why did he sail *west* to reach Asia?", o: ["The earth is round, so west reaches Asia too", "Asia is just west of Spain", "The wind only blows west"], a: first}
- **Try 2 write** `{type:'write', what:'caption', p:['Saba's old house key opened a door in Spain.'], keys:[{w:['1492'], tip:'Add the year from your timeline.'}, {w:['leave','left','forced','out','go','went'], tip:'Tell what Spain made the Jews do.'}, {w:['Spain','Spanish'], tip:'Tell where the key is from.'}], traps:[{w:['1620','1776','1519'], tip:'Check the year on your timeline.'}], min:5, max:20, model:'This key is from Spain. Our family had to leave in 1492.'}`
  - q (READ panel): "Saba wants a small sign for the glass box."
  - say: "Write the sign: where the key is from, and when." · how: ["Name the country the key is from.", "Add the year, and what happened then."]
- **Try 3 organizer compare** `{type:'organizer', shape:'compare', cols:['Columbus','Magellan's ships'], rows:['Set out','How far'], cards:['1492, with three ships','1519, with five ships','Across one ocean, then home','All the way around the world']}`
  - story: Saba: "Magellan himself died on the way. His crew sailed on."
  - say: "Fill in the chart. Put each card under its explorer." · how: ["Read the top. Whose column is it?", "Then the row: when they left, or how far."]
  - why: {q: "Why do we say Magellan's *ships*, not Magellan?", o: ["Magellan died on the way. His crew came home.", "Magellan stayed home in Spain.", "The ships sailed with nobody on them."], a: first}
- **done:** "In *1492*, Columbus sailed west. Spain forced the Jews out." (The key's riddle pays off: now he knows its year.)

### SS.HIST.L05.02 The Drive to Boston (`style:'mission'`, `band:'E45'`, `pic:'🇺🇸'`)
- **today:** "The 13 colonies: where they were, and what they became"
- **why:** "Our flag, our state and our city's name all come from them."
- **hook** `{kind:'puzzle', pic: photo 'flag-on-pole'}`
  - t: "At a rest stop, a flag waves. It has 50 stars and 13 stripes."
  - q: "Why would one flag need two different numbers?"
  - pay: "Stars for the *states* today. Stripes for the first *13 colonies*."
- **learn 1** (map) t: "A *colony* is land ruled by a faraway country." · act `{type:'map', map:'colonies'}`:
  - say: "Follow the drive north. Read Tatty's line, then tap." · how: ["Read the line. Find the place he names.", "The star is Baltimore. North is up."]
  - step 1 `tap:'southern', o:['southern','middle']` · line: Tatty: "We start at home. Maryland was a southern colony." · say: "Tap the group our home is in." · hint: "The star is Baltimore. Tap the color around it."
  - step 2 `tap:'middle', o:['middle','newengland']` · line: "Next: Delaware, Pennsylvania, New Jersey, New York. Those were the middle colonies." · say: "Tap the middle colonies, north of home." · hint: "North is up. Go up from the star."
  - step 3 `tap:'newengland'` · line: "Boston is near the top. That was New England." · say: "Tap New England, where the chasuna is." · hint: "Find the group at the very top."
  - step 4 `tap:'atlantic2', o:['atlantic2','erie']` · line: "The ocean stayed on our right all day. All 13 colonies lined the Atlantic *coast*." · say: "Tap the ocean the 13 colonies lined." · hint: "A lake is not an ocean. Look east."
- **learn 2** (picture) t: "*Lord Baltimore's* family started Maryland in *1634*. Our city has his name." · m: picture `baltimore-skyline`.
- **Try 1 timeline** `{type:'timeline', start:'Start: Columbus crosses the Atlantic in 1492', end:'Today: 50 states, still 13 stripes', cards:['1607','1634','1776']}`
  - story: Tatty: "Jamestown, in Virginia, was the first English town that lasted. That was 1607. Maryland came in 1634. In 1776, the colonies said: we are free! George Washington led their army. The 13 colonies became the first 13 states."
  - events: ["The English build Jamestown, in Virginia", 0, "Read again: Jamestown came first."], ["Lord Baltimore's family starts Maryland", 1, "Read again: when did Maryland begin?"], ["The 13 colonies say: we are free!", 2, "Read again: the year they said it."], ["George Washington leads the army", 2, "He led the fight to be free."], ["The colonies become the first 13 states", 2, "They became states when they were free."]
  - say: "Put Tatty's events on the timeline." · how: ["Read Tatty's story. Find the year of each event.", "Three events can share one year."]
  - why: {q: "Why could George Washington not start Maryland?", o: ["He lived much later, around 1776", "He lived in Spain", "He sailed on the Mayflower"], a: first}
- **Try 2 label** `{type:'label', photo:<a flag drawn in code, 13 stripes and 50 stars, no text: new art row>, spots:[{name:'the first 13 colonies', at the stripes, tell:'One stripe for each first colony.'}, {name:'the 50 states today', at the stars, tell:'One star for each state now.'}], extra:['the 50 colonies']}`
  - say: "Label the flag: what the stripes and stars stand for." · how: ["Count the stripes. Count the stars.", "Which number matches each group?"]
  - (Fallback if the drawing is not ready: the same spots on the photo `flag-on-pole`.)
- **Try 3 findall** `{type:'findall', grid:['Virginia','Texas','Maryland','Ohio','New York','California','Massachusetts','Arizona'], find:['Virginia','Maryland','New York','Massachusetts'], findSay:'the states that were colonies'}`
  - say: "Tap every state that was one of the 13 colonies." · how: ["Picture the colonies map, along the east coast.", "A state far from the Atlantic was not one."]
  - why: {q: "Why are all four on the east side?", o: ["The colonies lined the Atlantic coast", "England is west of America", "The east has no lakes"], a: first}
- **done:** "The 13 colonies lined the *Atlantic*. They became the first *13 states*."

### SS.HIST.L05.03 Why Tatty Is Home on Thursday (`style:'teachback'`, `band:'E45'`, `pic:'🌽'`)
- **today:** "The Pilgrims, Squanto, and Thanksgiving for the whole country"
- **why:** "You can explain a real piece of history, in order."
- **hook** `{kind:'predict', pic:'⛵', m:{type:'scene', e:'⛵❄️🌨️', t:'December 1620: a small ship, a cold shore'}}`
  - t: "About 100 people land in December. No houses. No food stored."
  - q: "What do you think the first winter was like?"
  - pay: "Terrible. About *half* of them died. In spring, help came."
- **learn 1** (storymap) t: "In 1620, the *Pilgrims* sailed from England. They wanted to pray their own way." · act:
  - `{type:'storymap', slots:['Who','Ship','Where','Problem','Help'], cards:['the Pilgrims','the Mayflower','Plymouth, in New England','a terrible first winter','Squanto taught them to grow corn'], extra:['Columbus','Asser Levy']}`
  - story: Avraham tells Moishy: "In 1620, the Pilgrims sailed on the Mayflower. They landed at Plymouth, in New England. The first winter was terrible. In spring, Squanto came. He taught them to grow corn."
  - say: "Fill in the story map for Moishy." · how: ["Read the story. Find who, the ship and the place.", "The problem went wrong. The help fixed it."]
- **learn 2** (picture) t: "Squanto buried a *fish* with the corn seeds. In fall 1621, the *harvest* was good." · m: a cutaway drawing (SVG in code, new art row, no text): a small hill of soil, a fish under it, corn growing on top, ripe ears beside it.
- **learn 3** (organizer page) t: "The 1621 feast was just the Pilgrims'. In *1863*, Lincoln made it *national*: for the whole country." · act:
  - `{type:'organizer', shape:'page', img:<the library map of the whole country, core-map-us-five-regions>, cards:['A thank-you day for the whole country','Lincoln made it for every state, in 1863','The 1621 feast was just the Pilgrims''], extra:['Lincoln made it in 1621']}`
  - say: "Make Moishy's book page. Fill each box." · how: ["The heading names the whole page.", "The caption tells about the picture."]
- **Try 1 edit** `mis:true` `{type:'edit', t:'The Pilgrims came on the Mayflower in 1620. Columbus taught them to grow corn. In 1621, Lincoln made a holiday for the whole country.', fix:[{at:'Columbus', to:'Squanto', o:['Magellan','Lincoln'], why:'Squanto helped them, in the spring.', hint:'Who came to help in spring?'}, {at:'1621,', to:'1863,', o:['1620,','1492,'], why:'1621 was the Pilgrims' own feast.', hint:'When did Lincoln make it for everyone?'}]}`
  - story: "Moishy made a poster. Two facts are wrong."
  - say: "Fix the two mistakes on Moishy's poster." · how: ["Read each sentence. Does it match your story map?", "Tap a wrong word. Then pick the fix."]
  - why: {q: "Why is 1621 wrong for Lincoln's day?", o: ["1621 was only the Pilgrims' feast", "There was no corn in 1621", "Lincoln was at the 1621 feast"], a: first}
- **Try 2 write** (teach-back) `{type:'write', keys:[{w:['Lincoln','1863'], tip:'Tell who made the day, and when.'}, {w:['thanks','thank','Thanksgiving'], tip:'Tell what the day is for.'}, {w:['country','everyone','national','whole','all'], tip:'Tell who keeps the day.'}], traps:[{w:['Lincoln in 1621','1621 Lincoln'], tip:'Check the year Lincoln made it.'}, {w:['Columbus'], tip:'Columbus is not in this story.'}], min:6, max:25, caps:true, model:'In 1863, President Lincoln made Thanksgiving a day for the whole country.'}`
  - q (READ panel): Moishy asks: "Why is Tatty home today?"
  - say: "Write Moishy an answer: who made the day, and when." · how: ["Start with the year and the President.", "Then tell what the day is for."]
- **Try 3 evidence** `{type:'evidence', p:['Squanto had learned English across the ocean.','He showed the Pilgrims how to plant corn.','He buried a small fish with the seeds.','That fall, they had food for the winter.'], a:3, look:'what happened because of his help'}`
  - q (READ panel): "Which sentence shows that Squanto's help *worked*?"
  - say: "Tap the sentence that shows his help worked." · how: ["Help that works changes what happens next.", "Look for what happened later."]
  - why: {q: "Why did the corn matter so much?", o: ["Without food, they could not live through winter", "Corn was worth gold in England", "They needed corn to fix the ship"], a: first}
- **done:** "Now you can tell Moishy why. We thank ה׳ every day, in our brachos." (The hook pays off: the hard winter, then help, then the harvest.)

## Which check question each part teaches
- **.01 Who sailed west from Spain in 1492 (Columbus, not Magellan):** learn 2 (he follows Columbus west from Spain), learn 3 (Columbus on the 1492 card, Magellan on 1519), Try 1 (the combined sentence), Try 3 (the compare chart: 1492 with three ships vs 1519 with five).
- **.01 Spain forced the Jews to leave in 1492:** the hook (Saba's key), learn 3 (two events on the 1492 card), Try 2 (he writes the year on the sign).
- **.01 Explorers wanted new routes and to map the world:** learn 1 (the long land road), learn 2 card ("find a new *route* by sea"), learn 3 End ("explorers map the whole world"), Try 1 why (west reaches Asia too).
- **.02 Along which ocean:** learn 1 step 4 (he taps the Atlantic; the coast line), Try 3 why (the colonies lined the Atlantic coast).
- **.02 Maryland by Lord Baltimore's family:** learn 1 step 1 (Maryland, home), learn 2 (Lord Baltimore's family, 1634, our city's name), Try 1 (Maryland on 1634, Washington on 1776; why: he lived much later).
- **.02 Became the first 13 states:** hook (stripes vs stars), Try 1 (three events on 1776, End "50 states, still 13 stripes"), Try 2 (he labels the stripes and the stars).
- **.03 Who sailed on the Mayflower:** learn 1 (story map: the Pilgrims, the Mayflower; Columbus is the trap card), Try 1 (the poster's first line stays right), Try 2's trap (Columbus is not in this story).
- **.03 Who taught them to grow corn:** learn 1 (Help: Squanto; Asser Levy is the trap card), learn 2 (the fish and the corn), Try 1 (he fixes Columbus to Squanto), Try 3 (proof that his help worked).
- **.03 Lincoln's national holiday, 1863 (not 1621):** learn 3 (the page: *national*, 1863, "the 1621 feast was just the Pilgrims'"), Try 1 (he fixes 1621 to 1863; why), Try 2 (he writes it for Moishy).
- **Unit check (S.U06, `src/CoreDataS11.html`):** "sail west, come home from the east" (Magellan's crew): .01 learn 3 and Try 3. Columbus, Jamestown, Pilgrims in order: .02 Try 1 (Start 1492, then 1607) and .03 (1620). Why Squanto's corn mattered: .03 Try 3 why. Maryland and our city (S.U07 review): .02 learn 2.

## Read-aloud check (A3: a Grade 4 boy reading alone)
Words he may stumble on, and the fix for each:
- **Taught on purpose, with a picture (at most 3 a lesson):** explorer, route, spices (.01); colony, coast (.02); Pilgrims, harvest, national (.03).
- **Names, always next to their place or picture and read aloud:** Columbus, Magellan, Asia, Spain, Morocco, the Americas (on the map), Jamestown, Virginia, Delaware, Pennsylvania, New Jersey, Massachusetts (map lines and timeline cards), Lord Baltimore, George Washington, Mayflower, Plymouth, Squanto, Lincoln, Thanksgiving. "Ferdinand" and "Christopher" are left out of the lesson text except where the check uses them (the boy meets "Christopher Columbus" in the check; the lesson's learn 2 line can say "Christopher Columbus" once at build if the reviewer wants it).
- **Replaced:** worship → "pray their own way"; independence → "said: we are free"; expelled → "forced every Jew to leave"; Calvert, Baron, nobleman → "Lord Baltimore's family"; mound → "a small hill of soil" (picture) and "buried a fish with the corn seeds"; Patuxet, Wampanoag, Massasoit → left out (no check needs them); continent → "big lands".
- **Kept, Grade 4 everyday words:** dangerous, forced, millions, ocean, island, chasuna, poster, harvest (taught), brachos.
- Every sentence above is 10 words or fewer; every say is 12 or fewer and starts with an action word (Follow, Tap, Put, Join, Write, Fill, Label, Make, Fix); no say is a question.

## Capped-list check (A5), both orders
- **Inside each lesson:** no kind twice (learn and Try together). No hop, no order strip, no tiles, no sort, no match. No chant, no move. No Who's right. Judging: .01 none, .02 one (findall), .03 one (the edit, mis:true). Every lesson has a whole-screen model he works with (.01 the map and the timeline, .02 the colonies map, .03 the story map and the page). Card-left/tiles-right screens: at most the combine, the findall and the evidence (one per lesson).
- **Across the unit, id order (.01, .02, .03):** styles story, mission, teachback (all different). Hooks riddle, puzzle, predict (all different; none with buttons). Hook looks: a drawn object, a real photo, an emoji scene. First Try: combine, timeline, edit (all different). Try orders: combine-write-organizer, timeline-label-findall, edit-write-evidence (none alike). Who's right: 0 of 3. Mistake activities (mis:true): 1 of 3. Order strips: 0. Wrapper words (code, secret, mission, detective, expert): 0 in every lesson.
- **Boy's order (GEO.01, GEO.02, HIST.01, HIST.02, JHIST.01, HIST.03):** GEO.02 is `discover` with a `mystery` hook; HIST.01 is `story` with a `riddle`. GEO.01 and .02 both start learn with a map; HIST.01 starts with a picture card and keeps its map for learn 2 (and the map there is a different, world map). JHIST.L05.01 (row OPEN) sits between .02 and .03: .03's `teachback` style and `predict` hook leave room for it; I will note to the JHIST builder that .02 is `mission`/`puzzle` and .03 is `teachback`/`predict`.

## Pattern check (PATTERNS.md, 2026-11-30 02:50)
- **Organizer in every lesson (AVOID NOW):** 2 of 3, and each is the shape of its idea: a compare chart for two explorers (.01), a book page for a teach-back (.03). No chain anywhere.
- **"write" as the last Try (AVOID NOW):** write is Try 2 in .01 and .03, never last; .02 has no write. Last Try kinds: organizer, findall, evidence.
- **Move card in every lesson:** none (Grade 4, A8).
- **Tiles, sort:** none.
- **Guess buttons on the hook:** none in the unit.
- **Reach for:** map (0 lessons so far) in two lessons; timeline (9 lessons) in two; label; edit; combine; storymap in learn, never first Try.
- **The 5 most recent Round 2 lessons by others** (READ.COMP.L04.01, LANG.GRAM.L04.04-.05, READ.VOC.L04.06-.07) and the newest G4 units (MATH.PV.L05, LANG.GRAM.L05): most open with a scene card and end with write; this unit opens with a riddle, a photo puzzle and a predict scene, and ends with an organizer, a findall and an evidence screen. No shared setting (rest stop, Motzei Shabbos at Saba's, a Thursday at home).
- **Not used, and why:** scene3d (the kit has no globe; a plain sphere shows nothing about Magellan: a globe is a wishlist line, not planned), sequence (the Pilgrim story would need 3 new photos and counts with order on the capped list; the story map and the page do the job), voice, balance, clock, coins, area, lines (not this skill).

## Kit needs
- **WAITING-KIT 1: map base `atlantic`** for the existing `map` kind (`src/CoreKitActs.html` `MAPS` and the place outlines), a small kit pull request of its own: Europe with Spain, Africa, the Atlantic Ocean, the Caribbean islands, North and South America; compass rose and "You are here" (Baltimore) like the other bases. Used by .01 learn 2; also wanted by S.U06 V10 (the Recife-to-New-Amsterdam trip in JHIST.L05.01). Until it is DONE, .01 learn 2 uses the DONE `label` kind on `core-map-explorer-sea-routes` (written out above). Wishlist line added at the end of KIT-WISHLIST.md.
- **Wishlist only (not planned):** a scene3d globe he turns, to show sailing west and coming home from the east (Magellan; the unit check item).

## Pictures
All from the library or drawn in code; nothing to order.
- Library: `core-map-silk-road`, `core-map-explorer-sea-routes` (stand-in), `flag-on-pole`, `baltimore-skyline`, `core-map-us-five-regions`.
- Drawn in code (SVG, no text, each added to `art/` with a catalog row in the batch that first uses it): the old iron key in a glass box (.01 hook); the American flag, 13 stripes and 50 stars, with exact pin spots (.02 Try 2); the corn-and-fish cutaway (.03 learn 2).

## Visual support (docs/VISUAL-SUPPORT.md)
Order of events and places: HIGH. He BUILDS: the Atlantic map (.01; compass rose and "You are here"; stand-in: west and east labels), the 1492-1522 timeline (Start, End), the colonies map (.02; compass rose, Baltimore "You are here"), the 1607-1776 timeline (Start 1492, End today), the story map (.03). In the build batch, rows V4, V5 and V7 of `docs/visual-plans/S.U06.md` are updated to what is built (V7 becomes the story map and the page instead of an order card); the other rows belong to the GEO and JHIST builders and are left as they are.

## Accuracy (checked against the book and outside sources)
- Columbus left Spain on 3 August 1492 with three ships and reached the Bahamas on 12 October (about ten weeks); he believed he had reached Asia (the Indies). Millions of people already lived in the Americas.
- The order expelling the Jews from Spain was signed on 31 March 1492; the last Jews left by early August 1492, the same summer Columbus sailed. Many went to Portugal, North Africa (Morocco) and the Ottoman lands (the book: Yehuda Benaim's family to Morocco).
- Magellan left Spain in September 1519 with five ships; he died in the Philippines in 1521; one ship, the Victoria, came home in September 1522: the first trip around the world. So "Magellan's ships" or "his crew", as the check says.
- Jamestown, Virginia, 1607: the first English town in America that lasted. Maryland: settlers sent by the Calvert family (Cecil Calvert, Lord Baltimore) landed in 1634; Baltimore city is named for the Lords Baltimore. George Washington was born in 1732 and led the army from 1775.
- The 13 colonies declared independence in 1776 and called themselves states. The flag keeps 13 stripes for them (fixed by law in 1818); the stars are the 50 states today.
- Maryland is a southern colony on the kit's `colonies` map and in most school books (some books put it in the middle colonies); no question asks for Maryland's group, and the .02 map step says what the map shows.
- The Mayflower carried about 100 people (102) in 1620; they came ashore at Plymouth in December; about half died the first winter; Squanto (of the Patuxet people) had learned English in Europe and in spring 1621 showed them how to plant corn with a fish in each hill; the harvest feast was in fall 1621; President Lincoln proclaimed a national Thanksgiving in October 1863.
- No mismatch between the book, the questions and the facts.

## Master prompt 4.3 adaptations (session_01BjtXCTnczHguxY6C2dGRdj, taking over 2026-11-30 14:58)
The plan above was written before the 4.3 gate rules. Where it differs, this section wins:
- **orgmix** (the organizer in more than half of a set): .01 Try 3 and .03 learn 3 are both organizers (2 of 3). .01 Try 3 becomes a **sort** (bins "Columbus" and "Magellan's ships"; cards "1492", "three ships", "across one ocean", "1519", "five ships", "all the way around the world"; same why). .03 keeps its page (the shape of a teach-back).
- **writemake** (outside WRIT./LANG., write is not real making): .01 has the label stand-in, the timeline and combine; .02 the map, timeline and label; .03 the storymap and the page. Each still has 2+ without write.
- **realpic** (a real opening picture): .01 the drawn key (SVG, `art/`); .02 `flag-on-pole`; .03 the library's `mayflower-ii` photo instead of the emoji scene (caption "December 1620", no answer).
- **short / wordy (E45):** sentences of 10 words or fewer, 30 words or fewer per block (hook t + q, learn t, Try q + t). Checked by the gate at build.
- **.01 learn 2:** the `atlantic` base is still WAITING-KIT, so the DONE label stand-in on `core-map-explorer-sea-routes` ships.
- **.02 Try 2:** the label spots go on the `flag-on-pole` photo if it shows stripes and stars clearly (checked at build); otherwise a flag drawn in code.

## Fresh plan reviewer's verdict
GO WITH FIXES (fresh agent, 2026-11-30, against master prompt 4.4). All MUST fixes done at build: the 1621 feast is "the first harvest feast, in Plymouth" (Massasoit's men came too); .01 learn 2 teaches that the earth is round, and learn 3 says explorers began to map the world; no "Start:" in the timeline text (the kit adds it); the page's img is an emoji; every Try it panel has 8+ words; .03's evidence became a label of the corn-and-fish drawing (slotcap); .02 Try 2 labels a flag drawn in code; the .03 write needs 1863; help boxes have a worked example.

## As built (2026-11-30, session_01BjtXCTnczHguxY6C2dGRdj; master prompt 4.4)
The unit file wins where this plan differs.
- **Pictures:** drawn in code and added to `art/`: `g4-ss-hist-saba-key` (.01 hook), `g4-ss-hist-corn-fish` (.03 learn 2) and wide crops for the three label screens (`g4-ss-hist-sea-routes-wide` from the library map, `g4-ss-hist-flag-wide`, `g4-ss-hist-corn-fish-wide`, 1100x400 so the pictures fit a Chromebook). .03 opens with the library's `mayflower-ii` ("A copy of the Mayflower").
- **Bored-boy test** (against GEO.L05, JHIST.L05.01): .03's hook was a predict with a ship right after JHIST's predict with a ship, so it is now a mystery ("It is a Thursday in November ... Why is Tatty home today?"); write is last in .03 (it is Try 2 in .01, so write-last stays 1 of 3); timeline say and how lines differ between .01 and .02; fewer Columbus decoys in .03; varied help-box openings; .02 ends on Lord Baltimore's name.
- **Lesson review** (fresh agent): every fact and key right. Fixed its MUST items: three help boxes ruled out the other choice (Maryland, Lincoln's year, the flag); "three ships" is now in the .01 sort story; the flag fits; the corn label's "grows strong" points at the stalk. SHOULD items done: page heading "Thanksgiving for Everyone", the .03 write needs Lincoln (not just "President"), the .01 write takes "expelled", plain map lines, "Asia is this way, around Africa".


**Kit map atlantic (KIT-WISHLIST 28, kit-4, 2026-11-30):** .01 learn card 2 now uses the real `map` base `atlantic`. He follows Saba's story on a map he builds: Spain, west across the Atlantic, the Caribbean islands, the Americas, with a compass and "You are here" at Baltimore. Until now a label on the painted map (g4-ss-hist-sea-routes-wide) stood in.
