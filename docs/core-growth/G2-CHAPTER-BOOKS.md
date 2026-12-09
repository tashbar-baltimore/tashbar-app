# Grade 2 chapter books: "Shmuli in Grade 2" (HoS 2026-12-01)

**What the HoS asked, in his words:** "Start grade 2 books the same way. Upgraded, obviously. ... the whole line of curriculum ... based on the best practices that are available, very in the same line as before. Very enjoyable, very age appropriate, skill appropriate, helpful."

**One-line check for every pull request in this series:** does a Grade 2 boy now get a real chapter book he can read himself, built on exactly the sound pattern he just learned, that he enjoys and understands?

## What changes from Grade 1 (the upgrade)
The Grade 1 little books ("Read with Shmuli", `G1-LITTLE-BOOKS.md`) are 8 pages, one line a page. Grade 2 readers are ready for what the best early-reader series do next: **the first chapter book**.
- **Three short chapters a book**, each with its own title. Each chapter is one text, `texts/F/F.G2.<book>.<chapter>.txt` (`kind: chapter`, `book:`, `chapter:`), so he finishes a chapter in one sitting and comes back to the next: the feeling of reading a real book.
- **Four pages a chapter, a picture on every page, two to four short sentences a page** (sentences of 8 words or fewer where possible, never over 10; 80-90 words a chapter, about 250 a book). This is the shape of the best Level 2 early readers: enough text to build stamina, enough pictures to carry meaning and check his reading.
- **Built on one pattern.** Each book is full of the pattern he has just learned on the Grade 2 path (aw/au/al, ew/ue/ui, air/are/ear ...), in real words that matter to the story (the *hawk*, the *clues*, the *bear on the stairs*). Every other word is a sound taught before, or a heart word. Names and 2-3 story words are tap words, with a kid meaning in the text's `--- words` list.
- **A real story with a problem, a turn and a funny end**, one that a boy wants to tell his father about. Humor comes from the characters (Pita eats the clue; Shaul's ball lands in his own yard; Hop rides the teddy bear like a hat).
- **Characters he already loves, a year older.** The boy who read "Hop!" in Grade 1 now meets Shmuli in Grade 2. Series loyalty is one of the strongest reasons children choose to read.
- **He reads it himself**, in the book Reader with real page turns. He taps a word to hear it; 🔊 reads a page only when he asks.

## The look and the feel (HoS 2026-12-01, same as Grade 1)
"The pictures should be orthodox. They should be wearing yarmulkes. They should be happy, so warm ... such delicious people to look at. And the content of the books shouldn't be dumb. They shouldn't be tacky, and they shouldn't be trying to be so orthodox either. To be just regular, comparable to the world, but just understand the religious sensitivities that are involved. Silly is fine."
- Every boy and man wears a kippah in every picture; warm, happy, lovable faces; everyone fully dressed.
- Frum life is simply the world they live in (Zeidy's farm, the sukkah, Shabbos food), never a lesson pasted on.
- The same premium watercolor-and-gouache picture-book look as Grade 1, with a slightly fuller scene and more detail to explore. Hop still hides in pictures.

## The cast
The Peretz family on Maple Street, as in Grade 1, one year older:
- **Shmuli** (7, Grade 2, round glasses, green kippah) and **Eli** (6, now in Grade 1, curly hair, blue kippah);
- **Abba** (the bakery), **Zeidy Avraham** (the farm); **Hop** the white bunny with one brown ear; **Pita** the gray donkey with a red halter;
- **Dov** (7, freckles, red kippah) and the other friends;
- new in Grade 2: **Shaul** (7), the new boy next door, short straight black hair, olive skin, a navy knitted kippah, always with a box of chalk. He can draw anything.

## How the boy meets the books
Each book is the **book lesson** right after the phonics lesson whose pattern it uses, on the Grade 2 Reading path. It follows master prompt 5: review (the pattern), I do (a short model: how to read a word with the pattern, and how good readers stop to picture the page), we do (chapter 1, his turn with help one tap away), you do (chapters 2 and 3 himself), check (comprehension and the pattern words). The lesson design and its unit live in their own unit file when they are built (next step); the texts and pictures come first.

## The series, in path order
The Grade 2 path runs: syllables (READ.PHON.L03.04-.06), then vowel teams (READ.LV.L03.03-.06), then -le, tch/dge and the later patterns. Each book goes right after its pattern's lesson, so the boy meets them in this order. Text ids are fixed when a book is written; the path order is this table.

| Path | Book | Texts | Right after | Pattern | Status |
|---|---|---|---|---|---|
| 1 | The Robot Rabbit | F.G2.05.1-3 | READ.PHON.L03.04 Open Door, Closed Door | ro-bot, rab-bit, bas-ket, si-lent | written, reviewed, 13 pictures in; lesson READ.LIT.L03.09 goes live with them (2026-12-08) |
| 2 | The Lemon Wagon | F.G2.06.1-3 | READ.PHON.L03.05 Slide the Line | lem-on, wag-on, sev-en, mel-on, vis-it | written, reviewed, pictures ordered |
| 3 | The Backyard Campout | F.G2.07.1-3 | READ.PHON.L03.06 Silent E in Long Words | campout, sunrise, inside, homemade, cupcake | written, reviewed, pictures ordered |
| 4 | Shaul Can Draw | F.G2.01.1-3 | READ.LV.L03.03 Saw, Haul, Ball | aw, au, al | written, reviewed, 13 pictures in; lesson READ.LIT.L03.02 goes live with them (2026-12-02) |
| 5 | The Blue Clues | F.G2.02.1-3 | READ.LV.L03.04 Blue Moon Team | ew, ue, ui | written, reviewed, 13 pictures in; lesson READ.LIT.L03.03 goes live with them (2026-12-03) |
| 6 | The Rainbow Sailboat | F.G2.04.1-3 | READ.LV.L03.05 Teams in Long Words | rainbow, sailboat, seashell, weekend | written, reviewed, pictures ordered |
| 7 | The Bear on the Stairs | F.G2.03.1-3 | READ.LV.L03.06 Chair, Share, Bear | air, are, ear | written, reviewed, 13 pictures in; lesson READ.LIT.L03.04 goes live with them (2026-12-03) |
| 8 | The Turtle in the Puddle | F.G2.08.1-3 | READ.PHON.L03.07 Table or Puddle? | turtle, puddle, little, wiggle, pebbles, pickle, giggle, paddled | written, reviewed, pictures ordered |
| 9 | The Badge on the Ledge | F.G2.09.1-3 | READ.PHON.L03.08 Catch the Bridge | badge, bridge, edge, ledge, catch, stretched, sketch, kitchen | written, reviewed, pictures ordered |
| 10 | Shmuli's Story | F.G2.10.1-3 | READ.PHON.L03.18 Spell It Back | every Grade 2 pattern; calls back to every book of the year | written, reviewed, pictures ordered |

Shaul first appears in "Shaul Can Draw" (path 4), so the books before it use Dov; the red wagon of "The Lemon Wagon" becomes Zeidy's new blue wagon in "The Blue Clues".

READ.PHON.L03.09-.17 already have a story each: the Shabbos Street Club little readers (`texts/F/F.WR.15`-`.25`, in the Grade 2 fluency lessons). They stay; this series fills the patterns that had no book and closes the year.

## Word lists (batch 1)
- **Shaul Can Draw** (aw, au, al): August, lawn, ball, tall, wall, small, all, chalk, drawing, drew, draw, hawk, walked, Shaul. Other words: decodable through Grade 1 and Grade 2 Unit 1, or heart words (said, who, there, their, was, what, your, yours, don't, worry, warm, face, eyes). Tap words: Shaul, August, hawk.
- **The Blue Clues** (ew, ue, ui): Tuesday, blue, clue, clues, fruit, juice, chewing, chewed, few, new, Ew. Tap words: Tuesday, clues, wagon, bale.
- **The Bear on the Stairs** (air, are, ear): stairs, stared, bear, bears, pear, chair, there. Tap words: tomorrow, birthday, giant, surprise, slippers.
