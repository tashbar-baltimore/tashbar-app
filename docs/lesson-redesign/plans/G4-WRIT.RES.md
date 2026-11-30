# G4-WRIT.RES: Grade 4 research basics (WRIT.RES.L05.01-.03), Round 2 unit plan

**What the HoS asked for, in his words:** "Boys learning and producing: building, explaining, solving. No repetition, no routine, not so much judging."
**The one-line check for this unit:** a Grade 4 boy WRITES a research question he could really answer, TAKES notes in his own key words, and WRITES the source line for each book; he makes something on every Try it.

## Read this first
- **Lessons:** WRIT.RES.L05.01 Good Question (W.4.7), .02 Notes, Not Copies (W.4.8), .03 Where I Found It (W.4.8). Old-shape One Bite data in `src/CoreDataW4820.html` (ready/watch/do/your). Round 2 versions go only in `src/U_G4_WRIT_RES.html` (master prompt 4.2), which replaces them at runtime.
- **The boy's order is the id order** (`src/CoreDataW48.js`: .01 after WRIT.PARA.L05.20, .02 after .01, .03 after .02).
- **Band E45:** two "tap the reason" (`why`) activities per lesson; no song or move (A8: Grades 4-8 only when it truly helps).
- **Cast and texts:** the Glen Avenue Crew (Avrumi, Dovid, Binyamin, Tzvi Hirsch, Yehuda) and Mr. Halpern, as in the existing Grade 4 research lessons. The books are practice books made up for these lessons (as the data file says).

## The check questions (fixed lists, first option right; every boy gets these 3)
| Lesson | Check questions |
|---|---|
| .01 | "What is everything about the ocean?" → Too big / Yes or no / Good · "Is the moon far away?" → Yes or no / Too big / Good · order tiles: Why does / Baltimore's harbor / have a / lighthouse? |
| .02 | a copied note → Copied / Lost the fact / Key words · "moon – 27 days around earth" → Key words · order: He reads the sentence. / He covers it. / He writes: steam trains – burned coal / He checks: is it still true? |
| .03 | "Trains of Long Ago, by Peter Lang": Peter Lang is → Author / Title / Tells nothing · "a book from the library" → Tells nothing · order tiles: Facts About the Moon, / by / Martin Brand |
All 9 read: one right answer each, nothing printed. No fix needed.

## The plan
| | **L05.01** | **L05.02** | **L05.03** |
|---|---|---|---|
| **Skill** | Ask How or Why about one thing, a question a book can answer (not too big, not yes or no) | Take a note in 2-5 key words that still holds the fact (not copied, not lost) | Write a source line: title, by, author |
| **What a person with the skill does** | Starts from what he wonders, narrows it to one thing, turns yes/no into How or Why | Reads, covers, writes key words, checks it is still true | Finds the title and the name after "by", writes them for each fact |
| **Method** | Workshop: he builds a question, fixes two kinds of bad ones, then writes and improves his own | Teach-back: he learns the four steps, says why each one matters, then takes real notes | Case: Mr. Halpern asks "Where did you find that?"; he tracks each fact back to its book |
| **Style** | `workshop` | `teachback` | `case` |
| **Setting** | Chol HaMoed trip: a flock flying south (Avrumi) | Sunday at the city library with Zeidy (Moshe, trains) | The class research fair at school (Refael) |
| **Hook** | `notice`, no buttons · library photo: a resting flock | `whatswrong`, 3 buttons · library photo: two boys with a library book | `mystery`, no buttons · library photo: a shelf of handmade books |
| **Try it** | write · findall · storymap | evidence · write · storymap | tiles · organizer · write |
| **Real making** | write, storymap | write, storymap | organizer, write |
| **Tap the reason** | write, findall | evidence, write | tiles, organizer |
| **Judging** | none | none | Who's right (a line that tells nothing) |
| **New words** | *research question* | *note*, *key words* | *source line* (title and author are known words) |
| **Retrieval** | POW "Pick my idea" (WRIT.ESSAY), in learn 1 | .01: notes answer the research question | .02: each note gets its source |

Full texts: `src/U_G4_WRIT_RES.html` (the data is the final text).

## Variety
Styles workshop, teachback, case. Hooks notice (no buttons), whatswrong (buttons), mystery (no buttons). First Try it: write, evidence, tiles. Try orders all different. Who's right in 1 of 3. No order strip. Tiles once per lesson. Sort in 2 of 3 (learn only). No hop, no chant, no move. Settings all different. Theme words: "case" once, "clue" none.

## Plan and lesson review
The plan was short (3 lessons), so the lessons were built from it and reviewed with it (A9: at most 3 lesson review rounds).
- **Round 1 (fresh strict reviewer):** correct and clear 1 in .01 (the write check refused good questions like "Why do geese fly south?", because a sentence needs small joining words), 3 and 2 in .02/.03. Fixed: `sentence:false` on the question and the source line; wrong cards that share a topic; .02's "key words" order note was the whole sentence (a copy), so the step uses a longer line; no answer in the hook caption; .02 and .03 no longer reuse the check questions' exact texts (new books and notes); .03 write and tiles no longer print the line; a trap for author-first lines. .03 check item 3 printed the line to build: its own pull request #849 (master prompt 4.2: a shared check is a separate small pull request).
- **Round 2 (a new fresh reviewer):** correct and clear 1 in .03 ("By Leo Marks, Night Sky Wonders" passed: the kit's traps stop at a comma, so an author-first line cannot be caught) and 2 in .02 (a 6-word copy passed). Fixed: .03 builds source lines with tiles and in a chart with author-first lines as wrong cards, and its writing screen now explains WHY a report needs source lines; .02 notes are 2 to 5 key words and the copied phrase is a trap; the .02 order strip (the check question again) became "tap the sentence that answers Avrumi's question" (notes serve the research question); .01 has one judging screen (findall) and a topic-to-sharp-question map he builds (storymap; the chain organizer printed Cause and Effect); the Who's right is the real mistake (author first); clearer "why" questions; no untaught words (nectar, cranes the birds).
- **Round 3 (a new fresh reviewer, the last round under A9):** no wrong answer key; two 2s in .03 (the "why do reports need source lines" check refused good reasons and passed "to check the spelling"; the reason was never taught). Fixed: wider keys and traps (spelling, mistakes, copy), a learn line "Then a reader can find the book"; .01's map boxes are Topic / Research question / Narrower question.
- **Bored-boy test:** fixed in the data: one boy per hook (Avrumi, Moshe, Refael), one topic per lesson (birds, trains, the fair), no moon or bees repeats, .03 opens with a question. Not lesson data (reported in the pull request): the hook, help-box and Done frames, the check questions' names, the reward pop-ups over the hook.
- **Master prompt 4.3 (new checks, 2026-11-30):** real library photos in all three hooks; the organizer in one lesson (.02 ends with a copied / lost / key-word map instead); sentences of 10 words or fewer in every reading block.
