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
| **Learn** | read: the book · Who's right: Touro or Lloyd Street · map: New Amsterdam, then Newport · timeline: 1492, 1654, 1763, 1845 |
| **Try it** | organizer compare: Asser Levy / Peter Stuyvesant (why) · evidence: what the Jews did (why) · edit: fix two mixed-up facts in Nosson's notes on Recife and Stuyvesant (why) · write: what the first Jews did |
| **Real making** | map, timeline, organizer, write |
| **Judging** | one Who's right |

## Every text, written out (generated from the lesson data)
### SS.JHIST.L05.01 (`story`)
- today: "Meet the first Jews who came to America"
- hook (`predict`, pic ⛵): t "September 1654. A small ship lands. Twenty-three tired Jews step off." q "The town leader wants them gone. What will they do?" o Sail away again / Ask the leaders in Holland for help / Hide in the woods. pay "They wrote *letters*, stood up for their *rights*, and *stayed*!"
- learn 1: t "Read Zeidy’s story about the *first Jews* here." act `read` {text:S.AMER4.03}. say "Open the book. Read about the first Jews here." how "Read every page.,Tap a blue word to see what it means."
- learn 2: Who's right: q "Which is the oldest *shul building* still standing in America?" Nosson: Lloyd Street, in Baltimore · Yehuda: Touro, in Newport (right: Yehuda). why "Touro opened in *1763*. Lloyd Street is the oldest in *Maryland*."
- learn 3: t "Find where they landed: *New Amsterdam*." act `map` {map:colonies, text:S.AMER4.03, show:[atlantic2], steps:[{tap:newamsterdam, o:[newamsterdam, plymouth, jamestown], line:One small group,  twenty-three Jews in all,  ended up on a ship to New Amsterdam,  a little Dutch town in North America., say:Tap New Amsterdam. Today it is New York., hint:Check the compass. Go up the coast from the star,  to the big harbor.}, {tap:newport, o:[newport, jamestown, plymouth], line:In Newport,  Rhode Island,  Jews built a beautiful shul. It opened in 1763 and is called the Touro Synagogue., say:Tap Newport,  home of the Touro shul., hint:Rhode Island is farther up the coast,  north and east of New York.}]}. say "Follow Zeidy’s finger on the map." how "Read the line from the book.,Use the compass. Tap the place it names."
- learn 4: t "Pin each event on its *year*, from Spain to today." act `timeline` {start:Jews live in Spain, end:Today: Jews all over America, cards:[1492, 1654, 1763, 1845], events:[[Spain forces the Jews to leave, 0, Remember the explorers lesson: Columbus sailed in 1492.], [the Portuguese take over Recife, 1, Reread: in 1654,  the Portuguese took over Recife.], [23 Jews reach New Amsterdam, 1, Reread: they arrived in September 1654.], [the Touro Synagogue opens, 2, Reread: it opened in 1763.], [Jews in Baltimore build the Lloyd Street shul, 3, Reread: they built it in 1845.]]}. say "Put each event on its year." how "Start at the oldest year.,Two events share 1654."
- Try 1: `organizer` q "Two men in New Amsterdam." {shape:compare, cols:[Asser Levy, Peter Stuyvesant], rows:[Who he was, What he wanted], cards:[a Jewish man in the town, the governor of the town, to stand guard like every other man, to send the Jews away], extra:[a sailor from Holland], tell:{a sailor from Holland:Neither man was a sailor. Reread who each one was.}, why:{q:Why did standing guard matter to Asser Levy?, o:[It meant being treated the same, It paid a lot of money, It made him the governor], a:It meant being treated the same}}. say "Put each card under the right man." how "Reread the part about the governor.,Then reread the part about standing guard."
- Try 2: `evidence` q "How did the Jews get to stay?" {p:[The governor asked to send the Jews away., The Jews wrote letters to the company in Holland., The town leaders said Jews could not stand guard., In 1655,  the answer came: the Jews could stay.], a:1, look:what the Jews did, why:{q:What did the letters remind the company?, o:[Jews had been loyal to the Dutch in Brazil, The governor liked the Jews, The Jews had a lot of money], a:Jews had been loyal to the Dutch in Brazil}}. say "Tap the sentence that shows the Jews stood up for themselves." how "Find what the Jews did, not what others did."
- Try 3: `edit` q "Nosson wrote notes on the story. Two facts are mixed up." t "In 1654, the Dutch took over Recife. The Jews sailed to New Amsterdam. Stuyvesant wanted the Jews to stay." {fix:[{at:Dutch, to:Portuguese, o:[English], why:The Dutch ruled Recife first. Then the Portuguese took over.}, {at:stay., to:leave., o:[rule.], why:The governor wanted to send them away.}], why:{q:Why did the Jews leave Recife?, o:[They would not be free to live as Jews, They wanted to find gold, A storm hit the town], a:They would not be free to live as Jews}}. say "Tap each mixed-up word in Nosson’s notes. Pick the fix." how "Check who took over Recife.,Check what the governor wanted."
- Try 4: `write` q "Zeidy says: "That is a big part of why we are here." What did the first Jews do?" {sentence:true, caps:true, min:5, max:18, keys:[{w:[stayed, stood, rights, letters, letter, guard, Torah, davened, congregation, fought, wrote, won], neg:false, tip:Tell one thing they did to stay,  or to keep the Torah.}], traps:[{w:[Recife], soft:true, tip:They left Recife. Tell what they did in New Amsterdam.}], model:They wrote letters and won the right to stay.}. say "Write one thing the first Jews did." how "Think about the letters, Asser Levy, or the shul."
- done: "From *twenty-three* people to Jews all over America."

## Reviews
Fresh reviewers only (none wrote the lesson). Lesson review: 2 rounds (round 2 met the ship rule: no wrong answer, nothing below 3). Bored-boy test: 1 fresh agent (this lesson, the Grade 4 fraction lessons, and the unit's other social studies lessons).

| Round | lowest score | What was fixed |
|---|---|---|
| 1 | 2 (mistakes used well; correct and clear) | the evidence screen had two fair answers (now one); the proof screen (a second book screen, asking again what the Who's right taught) became a fix-the-notes screen on Recife and Stuyvesant, which also teaches the bank's Recife questions; a help line that filled the chart; a reread hint for 1492, which this book does not have |
| 2 | 3 | "town leader" in the hook; a real book line in the evidence; a fair wrong fix; a Recife catch in the writing check |

Round 2 scores (points 1-11, then Fun): 4 4 4 3 3 3 5 4 4 4 4 · 3.

Left as it is, for the pack's owner: check question 2 ("Which shul in Newport is the oldest standing in America?") names Newport, which gives the answer away once the boy knows Touro is in Newport. It lives in `packs/SocialMore.html`, which is synced from Drive every night, so it is not changed here.
