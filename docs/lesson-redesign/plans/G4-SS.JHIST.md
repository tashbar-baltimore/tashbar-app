# G4-SS.JHIST: Grade 4 Jewish history (SS.JHIST.L05.01), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving."
**The one-line check:** a Grade 4 boy READS Zeidy's story of the twenty-three Jews of 1654, FINDS New Amsterdam and Newport on a map, BUILDS the timeline from 1492 to 1845, SORTS what Asser Levy and Peter Stuyvesant each wanted, PROVES from the book which shul is oldest, and WRITES what the first Jews did.

## Read this first
- **Row:** one lesson, SS.JHIST.L05.01, in the Grade 4 social studies unit "Regions and Early America" (the other lessons, SS.GEO.L05.01-02 and SS.HIST.L05.01-03, belong to other rows).
- **File (4.2):** `src/U_G4_SS_JHIST.html`; the Round 1 version in `src/CoreDataS6.html` stays and is replaced at load.
- **Book:** `texts/S/S.AMER4.03` "Twenty-Three Who Stayed" (original). Every fact in the lesson comes from it; dates checked in `docs/visual-plans/S.U06.md` (New Amsterdam 1654; Touro 1763; Lloyd Street 1845).
- **Check questions:** the skill's own bank (3 per boy: the year 1654, Touro as the oldest standing shul building, Stuyvesant as the governor). All fair; each now has a "How to do it" box (`HOW`).
- **Visual support:** `docs/visual-plans/S.U06.md` V8 (the colonies map: New Amsterdam, Newport) and V9 (the timeline 1492-1845), both built here.
- **Kodesh:** Jewish history, not kodesh text; a rebbe looks at it after it is live, like every Jewish-history lesson.

## The plan
| | SS.JHIST.L05.01 |
|---|---|
| **Style / setting** | `story` · Zeidy Benaim's old map, Yehuda and Nosson |
| **Hook** | `predict`, 3 buttons (what will the 23 do?; the right answer is not first) |
| **Learn** | read: the book · map: New Amsterdam, then Newport · timeline: 1492, 1654, 1763, 1845 · Who's right: Touro or Lloyd Street |
| **Try it** | organizer compare: Asser Levy / Peter Stuyvesant (why) · evidence: what the Jews did (why) · proof: Touro in the book · write: what the first Jews did |
| **Real making** | map, timeline, organizer, write |
| **Judging** | one Who's right |

## Every text, written out (generated from the lesson data)

### SS.JHIST.L05.01 (`story`)
- today: "Meet the first Jews who came to America"
- hook (`predict`, pic ⛵): t "September 1654. A small ship lands. Twenty-three tired Jews step off." q "The governor wants them gone. What will they do?" o Sail away again / Write letters and ask to stay / Hide in the woods. pay "They wrote *letters*, stood up for their *rights*, and *stayed*!"
- learn 1: t "Read Zeidy’s story about the *first Jews* here." act `read` {text:S.AMER4.03}. say "Open the book. Read about the first Jews here." how "Read every page.,Tap a blue word to see what it means."
- learn 2: t "Find where they landed: *New Amsterdam*." act `map` {map:colonies, text:S.AMER4.03, show:[atlantic2], steps:[{tap:newamsterdam, o:[newamsterdam, plymouth, jamestown], line:One small group,  twenty-three Jews in all,  ended up on a ship to New Amsterdam,  a little Dutch town in North America., say:Tap New Amsterdam. Today it is New York., hint:Check the compass. Go up the coast from the star,  to the big harbor.}, {tap:newport, o:[newport, jamestown], line:In Newport,  Rhode Island,  Jews built a beautiful shul. It opened in 1763 and is called the Touro Synagogue., say:Tap Newport,  home of the Touro shul., hint:Rhode Island is farther up the coast,  north and east of New York.}]}. say "Follow Zeidy’s finger on the map." how "Read the line from the book.,Use the compass. Tap the place it names."
- learn 3: t "Pin each event on its *year*, from Spain to today." act `timeline` {start:Jews live in Spain, end:Today: Jews all over America, cards:[1492, 1654, 1763, 1845], events:[[Spain forces the Jews to leave, 0, Reread: this happened the year Columbus sailed.], [the Portuguese take over Recife, 1, Reread: in 1654,  the Portuguese took over Recife.], [23 Jews reach New Amsterdam, 1, Reread: they arrived in September 1654.], [the Touro Synagogue opens, 2, Reread: it opened in 1763.], [Jews in Baltimore build the Lloyd Street shul, 3, Reread: they built it in 1845.]]}. say "Put each event on its year." how "Tap an event, then its year.,The years go in order."
- learn 4: Who's right: q "Which is the oldest *shul building* still standing in America?" Nosson: Lloyd Street, in Baltimore · Yehuda: Touro, in Newport (right: Yehuda). why "Touro opened in *1763*. Lloyd Street is the oldest in *Maryland*."
- Try 1: `organizer` q "Two men in New Amsterdam." {shape:compare, cols:[Asser Levy, Peter Stuyvesant], rows:[Who he was, What he wanted], cards:[a Jewish man in the town, the governor of the town, to stand guard like every other man, to send the Jews away], extra:[a sailor from Holland], tell:{a sailor from Holland:Neither man was a sailor. Reread who each one was.}, why:{q:Why did standing guard matter to Asser Levy?, o:[It meant being treated the same, It paid a lot of money, It made him the governor], a:It meant being treated the same}}. say "Put each card under the right man." how "One man was Jewish. One was in charge.,Who wanted to stay? Who wanted them gone?"
- Try 2: `evidence` q "Zeidy’s story, part two." {p:[The governor asked to send the Jews away., The Jews wrote letters to the company in Holland., They reminded it that Jews had been loyal in Brazil., In 1655,  the answer came: the Jews could stay.], a:1, look:what the Jews did, why:{q:Why did the letters work?, o:[The Jews had been loyal to the Dutch, The governor changed his mind on his own, The Jews paid a big fine], a:The Jews had been loyal to the Dutch}}. say "Tap the sentence that shows the Jews stood up for themselves." how "Find what the Jews did, not what others did."
- Try 3: `proof` q "Is Touro really older than our Lloyd Street shul?" {text:S.AMER4.03, proof:oldest shul building still standing in America, look:the shul in Newport}. say "Open the book. Find the sentence that proves it." how "Look for the part about Newport."
- Try 4: `write` q "Zeidy says: "That is a big part of why we are here." What did the first Jews do?" {sentence:true, caps:true, min:5, max:18, keys:[{w:[stayed, stay, stood, rights, letters, letter, guard, Torah, davened, shul, congregation, asked, fought, kept], neg:false, tip:Tell one thing they did to stay,  or to keep the Torah.}], model:They wrote letters and won the right to stay.}. say "Write one thing the first Jews did." how "Think about the letters, Asser Levy, or the shul."
- done: "They stood up for their *rights*, kept the *Torah*, and stayed."

## Reviews
(filled in after the review rounds)
