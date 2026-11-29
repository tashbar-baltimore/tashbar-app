# G3-READ.FLU: Grade 3 fluency (READ.FLU.L04.01 Smooth Passage, READ.FLU.L04.02 Chapter Reader), Round 2 unit plan

**What the HoS asked for, in his words:** "Easy and fun for kids, based on real methods that actually teach ... Boys learning and producing: building, explaining, solving. Every screen should look different."
**One line:** a Grade 3 boy READS a page smoothly (breaks a long word into its base and ending, hears a good reader and reads in scoops, finds the reason on the page, builds a line scoop by scoop, explains why scoops help), and KEEPS TRACK of a chapter book (builds a book map with one big thing per chapter, finds where the problem is solved, puts a new book's chapters in order, explains a thank-you, writes a chapter's big thing).

## Read this first
- **Where it lives (master prompt 4.2):** `src/U_G3_READ_FLU.html` only. `L(id, ...)` replaces the old lessons in `src/OneBiteDataRead2.html` (left untouched; bridge and board are kept). Check-question steps are keyed by their fixed text and kept even though packs/HowToDo load later.
- **Check questions** (fixed, read with `buildMission`): .01 the sukkah page: "What must the roof be made of?" (things that grew from the ground), "Which parts make up this word? hardest" (hard | est), "Why should the roof not be too thick?" (so they can still see stars at night). .02 the esrog book (3 chapters): put the whole book in order, which chapter solves the problem (Chapter 3), why Abba thanked Shmuel (for being gentle with Dovid). All answers right and taught. **Fix:** the old hints walked to the answers ("Find the base word you know, hard, then the ending -est"; "Find the chapter where Shmuel finds the esrog"); new steps show how (in the unit file).
- **Kit:** parts, voice (built; the microphone stays OFF until the HoS decides), evidence, dictation, write, organizer (mountain), timeline, cloze. Every activity passes the kit's `err()`; both write screens probed.

## The plan
| | READ.FLU.L04.01 Smooth Passage | READ.FLU.L04.02 Chapter Reader |
|---|---|---|
| What a fluent reader DOES | Breaks a long word into base + ending, reads words that go together as one scoop, rereads, reads for meaning | Reads the chapter titles as signs, says one big thing after each chapter, tracks the problem to where it is fixed, remembers what each person did |
| Method | Levels: one word, then a scooped line with a model reader (repeated reading), then a page read for meaning, then build and explain | Build: he builds the book map as he reads, then a new book on his own |
| Style | `levels` | `build` |
| Setting | Saba and Ari plant tomatoes in the garden | Yaakov's kite; then a new book, The Pesach Broom (Moshe, Ima, Zeidy) |
| Hook | `compare`, 2 buttons: the same line in bad and good scoops | `predict`, no buttons: the book cover with three chapter titles |
| Learn | parts (softest) · voice (scoops, model reader) · move (scoop with your hand) | organizer mountain (one big thing per chapter) · evidence (where the problem is solved) · move (close the book, say the big thing) |
| Try it | evidence (the reason on the page) · dictation in scoops · write (why scoops help) | timeline (a new book in chapter order) · cloze with its own story (why Moshe hugged Zeidy) · write (Chapter 3's big thing) |
| Real making | parts, dictation, write | organizer, timeline, write |
| New words | scoop, base word | chapter title, big thing |
| Retrieval | Grade 2 word parts and phrasing | .01 smooth reading of each chapter |

## Every text, in full (the built data)
### READ.FLU.L04.01 Smooth Passage (`levels`)
- **today:** Read a page smoothly, in scoops
- **Hook** (`compare`, pic 📖): m scene {type:'scene',e:'📖',t:'A: Ari / dug a / hole in / the dirt.   B: Ari dug a hole / in the dirt.'} · t: "Saba wrote the same line two ways." · q: "Which way is easier to read?" · o: ['Way A','Way B'] · pay: "Way B! Words that go together make a *scoop*. Scoops sound like talking."
- **Learn 1** t: "A *long word*? Find the base word, then the ending." act `parts` {parts:['soft','est'],extra:['ly','er'],mean:'the most soft',roles:['root','suffix']} · say: "Build softest from its parts." · how: "Find the word you know: soft.,Then add the ending that means the most."
- **Learn 2** t: "Read in *scoops*: words that go together." act `voice` {q:'Saba and Ari plant tomatoes in the garden.',text:'Saba and Ari / went out / to the garden. / They planted / six small tomato plants / in a row.',focus:'scoops'} · say: "Listen to the reader. Then read it in scoops." · how: "Read each scoop together.,Pause a little between scoops."
- **Learn 3** t: "Scoop with your *hand* as you read." m move: "Slide your hand under each scoop like a spoon. Lift it at the pause."
- **Try 1** `evidence` {q:'Why did Ari water the plants slowly?',p:['Ari filled the watering can.','He walked carefully down the row.','Saba said, “Water them slowly.”','“Fast water washes the dirt away.”','Ari poured a little at a time.'],a:3,look:'the reason Saba gave'} · say: "Read the page smoothly. Tap the sentence that tells why." · how: "Read it once in scoops.,Find what Saba said, and why."
- **Try 2** `dictation` {q:'Saba says one more line.',hear:'The tallest plant grew next to the fence.',w:['The tallest plant','grew','next to the fence.'],extra:['The tall','fence grew']} · say: "Build the line you hear, scoop by scoop." · how: "Listen for the words that go together.,Each tile is one scoop."
- **Try 3** `write` {q:'Ari asks: why do we read in scoops?',start:'We read in scoops because',keys:[{w:['talk','talking','talks','smooth','smoothly','sense','understand','easier','easy','together','meaning','sound','sounds','better','faster'],tip:'Say what scoops do: how do they sound, or what do they help?'}],min:2,max:16,caps:true,sentence:false,model:'We read in scoops because it sounds like talking and makes sense.'} · say: "Finish the line for Ari." · how: "Think of Way A and Way B.,Which one sounded like talking?"
- **done:** "Long word? Base word, then ending. Then read in *scoops*."

### READ.FLU.L04.02 Chapter Reader (`build`)
- **today:** Keep track of a chapter book
- **Hook** (`predict`, pic 🪁, no buttons): m scene {type:'scene',e:'🪁📕',t:'Yaakov’s Kite. Chapter 1: The New Kite. Chapter 2: Stuck! Chapter 3: A Friend Helps.'} · t: "A new book with three chapters. Look at the titles." · q: "What could happen in Chapter 2?" · pay: "Chapter *titles* are signs. They tell what each part is about."
- **Learn 1** t: "Each *chapter* has one big thing. Build the book map." act `organizer` {shape:'mountain',q:'Yaakov’s Kite, chapter by chapter.',slots:['Chapter 1','Chapter 2','Chapter 3'],cards:['Yaakov gets a new red kite.','The kite gets stuck in a tall tree.','Eli helps him get it down.'],extra:['Yaakov eats lunch.']} · say: "Put the big thing of each chapter in its box." · how: "Use the chapter titles as signs.,The problem is in the middle chapter."
- **Learn 2** t: "Find where the *problem* is *solved*." act `evidence` {q:'Yaakov’s Kite, Chapter 3.',p:['Yaakov looked up at the tree.','Eli came with a long broom.','Together they poked the kite free.','It floated down into Yaakov’s hands.','Yaakov thanked Eli with a big smile.'],a:3,look:'the moment the kite is back'} · say: "Tap the sentence where the problem ends." · how: "What was the problem?,Find when it is fixed."
- **Learn 3** t: "After each chapter, say its *big thing*." m move: "Close your hand like closing a book. Say the big thing out loud. Open it for the next chapter."
- **Try 1** `timeline` {q:'A new book: The Pesach Broom. Put the whole book in order.',start:'The book begins',end:'The book ends',cards:['Chapter 1','Chapter 2','Chapter 3'],open:3,events:[['Ima gives Moshe a broom to sweep for Pesach.',0,'Chapter 1: what job does Moshe get?'],['The broom breaks in half.',1,'Chapter 2: what goes wrong?'],['Zeidy fixes it with tape.',2,'Chapter 3: how is it fixed?']]} · say: "Put each big thing on its chapter." · how: "Chapter 1 starts the story.,The problem comes next. Then it is fixed."
- **Try 2** `cloze` {story:'Chapter 3: Moshe ran to Zeidy with the broken broom. Zeidy wrapped the handle in tape. Now it was strong again. Moshe gave Zeidy a big hug.',t:'Moshe hugged Zeidy for ___.',o:['fixing the broom','giving him a broom','breaking the broom'],a:'fixing the broom'} · say: "Fill in why Moshe hugged Zeidy." · how: "Who helped in Chapter 3?,What did he do with the tape?"
- **Try 3** `write` {q:'The Pesach Broom has three chapters. Tell the big thing of the last one.',start:'In Chapter 3,',keys:[{w:['Zeidy','grandfather','he'],tip:'Who helps in Chapter 3?'},{w:['fix','fixed','fixes','tape','taped','mended','repaired'],tip:'Say what he did to the broom.'}],min:3,max:14,caps:true,model:'In Chapter 3, Zeidy fixed the broom with tape.'} · say: "Write the big thing of Chapter 3." · how: "One big thing only.,How is the problem fixed?"
- **done:** "Titles are signs. One *big thing* for each chapter."


## Checks
- Gate: both pass every Round 2 rule; across the set: styles differ, hooks differ, guess buttons only in .01, first Try kinds differ (evidence, timeline), no chant, no "Who's right?", no mis.
- Capped list: no hop, no order strip, no tiles, no sort or match; no storymap or barmodel. Wrapper words: none.
- Voice text has no Hebrew or Yiddish words (the computer voice says them wrong).
- Visual support: order of chapters (sequence) HIGH: he builds the book map and the chapter timeline with start and end.

## Reviews
(waiting)
