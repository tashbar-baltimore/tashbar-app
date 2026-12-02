# Grade 3 books (HoS 2026-12-01)

**What the HoS asked, in his words:** "start grade 3 books the same way. And keep it up to date. Don't fall into patterns ... Keep it in touch with the rules that we created ... make them really very skill and age appropriate."

**One-line check for every pull request in this series:** does a Grade 3 boy now get a real book at his level, one he wants to keep reading, that practices the exact Grade 3 skill of the lesson that uses it?

## What Grade 3 needs (and how it differs from Grades 1 and 2)
Grade 1 got little books (one line a page). Grade 2 got first chapter books (three short chapters, a picture on every page, each built on one phonics pattern). **Grade 3 reading is no longer about decoding a pattern; it is about understanding** (the Grade 3 skills in `docs/core-growth/C23-map.md`: prove it from the text, characters and their reasons, chapters that build on each other, main idea and text features, lessons and morals, literal and not literal, point of view). So the Grade 3 shelf is built the way the best transitional readers are, and is deliberately **not** one repeated formula:
- **A real chapter book** for the literature units: *The Shabbos Street Club and the Clock Tower Mystery* (Book C2 in the C23 map), 12 chapters of 500-700 words, one picture per chapter. A fair-play mystery: every clue the boys find is on the page, so the reader can solve it before they do. That is inference and "prove it from the text", practiced because he wants to know.
- **Real information books** for the topic sets (Animals that build, Trains, Inventions in our home, Rivers and bridges of Baltimore): short books with true facts, headings, captions under the pictures and a glossary, the text features Grade 3 teaches. Accurate facts only.
- **A book of short tales** for the lesson-and-moral unit: different voices and shapes from the chapter book.
- **Different shapes inside the chapter book, too:** most chapters in the third person, one chapter from Shimon's notebook (first person), one as a letter. That is what the "whose view?" unit needs, and it keeps the book from feeling the same chapter after chapter.

## Rules it keeps (CLAUDE.md, master prompt 5, the picture rules)
- Grade 3 texts: 150-900 words each (`tools/core/textfmt.js`); kid-friendly `--- words` for 4-6 rich words per chapter; sentences mostly under 15 words.
- Warm, modest, normal frum life; davening, learning, Shabbos and Yom Tov are simply part of the day, never the lesson pasted on. Never the Divine Name. Pictures show boys and men only; no words or letters inside pictures.
- Every picture is ordered by email with its file name, screen and exact prompt, and checked by eye when it arrives.
- Each book is reviewed line by line by a fresh reviewer before its pictures are ordered, and its lessons follow master prompt 5 (I can ..., builds on ..., review, I do, we do, you do, check).

## The cast (C23 map section 5, a year older)
**The Shabbos Street Club:** Naftali Rosen (builder, notebook of inventions), Avi Benhamou (joker, maps, his Saba's stories from Morocco), Chaim Weiss (reads everything, the club's librarian), Dovid Katz (youngest, brave, always hungry), and Shimon Abergel (from Montreal, quiet, notices everything). In Grade 3 they are 8-9.
**Grown-ups:** Rabbi Feld (their rebbe), Naftali's Zeidy (Yaakov Rosen, a retired watchmaker with a workshop full of gears), Mr. Benhamou (the corner grocery), Mr. Klein (the mail carrier), Reb Shloime the gabbai of the shul.

## Book C2: The Shabbos Street Club and the Clock Tower Mystery
**The mystery:** before Chanukah, the old clock on the shul tower stops at a quarter past four, three afternoons in a row. Zeidy, who fixed that clock forty years ago, finds nothing wrong inside. The answer (revealed in chapter 9): a big black crow has taken to perching on the long minute hand. At a quarter past four the long hand lies flat, like a branch, and the crow lands on it to sit in the late sun on the west side of the tower; its weight stops the old, worn gear. It never happens on cloudy days. **The clues, all on the page:** the black feather on the window sill beside the long hand (ch. 2), the tiny scratch marks on the hand (ch. 2), the glare off the face that hides the hand from the street (ch. 2), the rainy day it did not stop (ch. 3), the minute hand lying flat "like a shelf" at a quarter past four (ch. 2), Chaim's bird book: crows keep the same habits every day and love a high, sunny perch (ch. 5).
**The solution is kind:** Naftali designs a sunny perch on the tower ledge for the crow, Zeidy fixes the worn gear, and the clock chimes as the shul lights the first Chanukah candle.

| Ch | Title | What happens | Shape | Unit |
|---|---|---|---|---|
| 1 | Stopped at a Quarter Past Four | The boys notice the stopped clock; Reb Shloime says it stopped yesterday too; they bring Zeidy | third person | 3.1 |
| 2 | Up the Tower Stairs | Zeidy takes them up into the clock room; nothing wrong inside; Shimon finds a black feather and scratches on the hand | third person | 3.1 |
| 3 | The Case Notebook | What we know and what we guess; Thursday's rain (no stop); suspects, some silly; a plan to watch from the park | third person | 3.1 |
| 4 | The Stakeout | Watching from the park bench with Saba's binoculars; it stops, but a truck blocks the view | third person | 3.3 |
| 5 | Chaim's Bird Book | The shul library on a rainy day; crow or grackle? one feather can't tell; Dovid's pigeon theory; Rabbi Feld: know, or only think? | third person | 3.3 |
| 6 | The Argument | Naftali wants spikes, Avi says that is cruel; they quarrel; Naftali tears up the spikes and apologizes (the perch idea waits for ch. 10) | third person | 3.3 |
| 7 | Shimon's Notebook | Shimon writes what he has noticed and does not say out loud | first person (notebook) | 3.7 |
| 8 | A Letter from Montreal | Shimon's Zeidy writes back about the crows on his own shul | letter | 3.7 |
| 9 | A Quarter Past Four | The second stakeout: the crow lands; the reveal | third person | 3.7 |
| 10 | A Perch for a Crow | Naftali's design; Zeidy's worn gear | third person | 3.8 |
| 11 | Up the Ladder | Building and placing the perch with Reb Shloime | third person | 3.8 |
| 12 | The First Light | Chanukah; the clock chimes; the crow sits on its new perch | third person | 3.8 |

## The information books
| Book | Topic set (unit) | Sections | Status |
|---|---|---|---|
| Animals That Build | 3.2 | beavers, weaver birds, termites, honeybees; contents, headings, captions, glossary | planned (batch 1) |
| How a Train Works | 3.4 | | planned |
| Inventions in Our Home | 3.6 | | planned |
| Bridges of Baltimore | 3.7 | | planned |

## Status
- Batch 1: this plan; Book C2 chapters 1-3 (`texts/C23/C23.B2.01-03`), reviewed, pictures ordered (G3-BOOKS-1..4).
- Batch 2: chapters 4-12 written and reviewed (three fresh reviews), pictures ordered (G3-BOOKS-5..13). The whole book is written: about 7,700 words.
- Batch 3: four lessons read it, in `src/U_G3_READ_BOOKS.html`: READ.COMP.L04.02 (ch. 1-3, prove it), READ.LIT.L04.04 (ch. 4-6, why a character acts), READ.LIT.L04.09 (ch. 7-9, who is telling), READ.LIT.L04.13 (ch. 10-12, the big lesson). All four use ids the C23 map planned. Chapter 10's picture is still being redrawn, so no lesson uses it.
- Next: the information books.
- The information books wait for headings and captions in the Reader (issue #1130).
