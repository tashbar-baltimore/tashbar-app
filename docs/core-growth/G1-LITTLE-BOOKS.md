# Grade 1 little books: "Read with Shmuli" (HoS 2026-12-01)

**What the HoS asked, in his words:** "start with grade 1 and do it in the most incredible way. Something that can compare to the best books on the market." Small books "with 1, 2, 3, 4 words on each page", for the youngest readers.

## What the boy gets
- **A real book he reads himself.** Each little book is the first piece of a Grade 1 game on his Reading path (`src/CoreDataFH5.html`, `{type:'story', self:true}`). It opens in the book Reader:
  - a cover, then one picture and one line per page, with real page turns;
  - the Reader does **not** read it aloud by itself (`opts.self`, `src/CoreReader.html`);
  - he taps a word to hear it, 🔊 reads the page only when he asks, and ‹ Back works on every page.
  - After the book, 3-5 short pieces ask about it. Stars count only those pieces.
- **Decodable.** Every word is a sound taught on the path before the book, or a heart word he already has. Character names are taught by the cover picture.
- **A real story.** A problem, a turn and a funny twist on the last page.
- **Pictures that work.** Every picture shows exactly what its line says, so he can check his reading, and never shows the words. Hop the bunny hides in every picture, a running joke a six-year-old loves to find. Pictures are ordered in `docs/art-orders/QUEUE.md` (G1-BOOKS-n), with the series look and cast written into every prompt.

## The look and the feel (HoS 2026-12-01)
"The pictures should be orthodox. They should be wearing yarmulkes. They should be happy, so warm ... such delicious people to look at. And the content of the books shouldn't be dumb. They shouldn't be tacky, and they shouldn't be trying to be so orthodox either. To be just regular, comparable to the world, but just understand the religious sensitivities ... Silly is fine."
- Every boy and man wears a yarmulke in every picture; warm, happy, lovable faces.
- Stories as good as any good children's book: a real problem, real humor, a satisfying end. Frum life is simply the world they live in, never a lesson pasted on.
- No bath or undressing scenes; everyone is dressed.

## The cast
The Peretz family on Maple Street (`docs/core-growth/F-map.md` section 8):
- **Shmuli** (6, Grade 1, round glasses, green kippah) and his little brother **Eli** (5);
- **Abba** (the bakery) and **Zeidy Avraham** (the farm);
- **Hop**, Shmuli's white bunny with one brown ear, and **Pita**, Zeidy's gray donkey with a red halter;
- friends **Dov**, **Gad**, **Tal**, **Zev** and **Ben**.

## The series, in path order
| # | Book | Text | Game (skill) | Right after | New sounds it uses | Status |
|---|---|---|---|---|---|---|
| 1 | Hop! | F.G1.01 | READ.LIT.L02.02 | READ.PHON.L02.22 CVC Speedway | short a, i, o, u (CVC) | batch 1 |
| 2 | Pita in the Mud | F.G1.02 | READ.LIT.L02.03 | READ.PHON.L02.01 Digraph Duo | short vowels (CVC) | batch 1 |
| 3 | The Ship in the Tub | F.G1.03 | READ.LIT.L02.04 | READ.PHON.L02.09 Spell It: sh, ch, th | sh, th, ck | batch 1 |
| 4 | Where Is Pita? | F.G1.04 | READ.LIT.L02.05 | READ.PHON.L02.11 Drum and Frog | l- and r-blends; where | batch 2 |
| 5 | The Snack Stand | F.G1.05 | READ.LIT.L02.06 | READ.PHON.L02.13 Hand and Tent | s-blends, end blends (st, sn, nd) | batch 2 |
| 6 | Ding, Ding! | F.G1.06 | READ.LIT.L02.07 | READ.PHON.L02.15 Ring and Bank | ll, ng, nk | batch 2 |
| 7 | The Cake Mistake | F.G1.07 | READ.LIT.L02.08 | READ.LV.L02.05 Spell It: Silent E | magic e | batch 3 |
| 8 | Rain on the Sukkah | F.G1.08 | READ.LIT.L02.09 | READ.LV.L02.23 Which Team? | ai, ee, ea, ow | batch 3 |
| 9 | The Party in the Barn | F.G1.09 | READ.LIT.L02.10 | READ.PHON.L02.44 Spell Bossy R | ar, or, er, y | batch 3 |
| 10 | Snow Day | F.G1.10 | READ.LIT.L02.11 | READ.PHON.L02.18 Cats and Boxes | -s and -ed endings | batch 4 |
| 11 | Where Is the Tooth? | F.G1.11 | READ.LIT.L02.12 | READ.LV.L02.28 Moon and Book | oo, ou, ow | batch 4 |
| 12 | Shmuli Reads to Eli | F.G1.12 | READ.LIT.L02.13 | READ.MIX.L02.01 (last) | all of Grade 1 | batch 4 |

Book 12 closes the year: Shmuli, who started with "Hop can hop", now reads a whole book to his little brother.

## Word lists (batch 1)
Pages: at most 8 words in books 1-2 and at most 10 in book 3 (the HoS: "1, 2, 3, 4 words on each page" for the youngest; the pages grow with the path).
- **Hop!** Shmuli, got, a, pet, it, is, Hop, can, hop, hid, not, on, the, mat, in, bag, no, box, pan, did, hat, up. Heart words: the, a, is, no.
- **Pita in the Mud:** Pita, sat, in, the, mud, had, fun, get, up, did, not, tug, Eli, got, a, fig, ran, to, bam, is, Shmuli. Heart words: the, a, is, to.
- **The Ship in the Tub:** it, is, hot, Abba, got, a, big, tub, Shmuli, red, ship, Hop, hid, can, go, in, the, said, Eli, yes, zip, set, fish, on, duck, then, no, wet, had, bath, nap. Heart words: the, a, is, said, go, no, yes.
Names (Shmuli, Eli, Abba, Pita, Zeidy, Hop) are taught by the cover and the first picture.

## Word lists (batch 2)
- **Where Is Pita?** Zeidy, got, up, Pita, is, not, in, the, pen, where, said, Shmuli, at, brick, shed, no, truck, it, Hop, Eli, sad, then, had, a, plan, fig, trot, was, back, so, yum. Heart words: where, said, the, a, is, no, was, so.
- **The Snack Stand:** Shmuli, and, Eli, set, up, a, snack, stand, had, big, plum, hot, bun, Gad, ran, past, Tal, Zev, not, kid, got, is, sad, then, Hop, sat, on, the, back, can, I, pet, said, yes, it, hit. Heart words: the, a, is, I, said.
- **Ding, Ding!** Zeidy, hung, a, big, bell, it, can, ring, ding, lunch, Shmuli, and, Eli, ran, to, the, no, did, said, this, is, trick, then, spun, Pita, had, tug. Heart words: the, a, is, to, said, no.

## Word lists (batch 3)
- **The Cake Mistake:** Shmuli, and, Abba, bake, a, cake, can, mix, Hop, sniff, it, is, big, Zeidy, will, like, then, made, jump, at, the, bam, fell, flat, no, said, mess, came, in, with, smile, I, pancake. Heart words: a, the, is, said, no, I.
- **Rain on the Sukkah:** it, is, Sukkos, Shmuli, and, Eli, made, a, chain, the, green, red, they, hang, up, then, rain, came, drip, we, must, wait, said, Abba, did, not, like, at, last, no, rainbow, sat, in, sukkah (a story word, tap for its meaning), had, big, meal, fell, on, I, he. Heart words: the, a, is, they, we, said, no, I, he.
- **The Party in the Barn:** Zeidy, had, a, party, at, the, farm, Shmuli, Eli, and, Abba, ran, to, corn, jam, for, all, go, in, barn, said, with, wink, was, dark, held, then, corner, goat, baby, can, pet, it, is, so, soft, this, best. Heart words: the, a, to, go, said, was, is, so, all.

## Word lists (batch 4)
- **Snow Day:** snow, fell, and, it, was, a, day, Shmuli, Eli, jumped, in, the, they, made, snowman, with, hat, needs, nose, said, set, plum, on, get, coat, Abba, ran, came, back, no, sniff, Hop, ate, gone. Endings practised: jumped, needs. Heart words: the, a, was, they, said, no, gone.
- **Where Is the Tooth?** Shmuli, had, a, tooth, that, went, wig, wag, at, lunch, bit, the, toast, pop, my, said, it, came, out, where, did, go, not, on, plate, they, looked, down, all, around, in, jam, Hop, Eli, held, up, look, was, gap. Vowel teams practised: tooth, toast, out, down, around, look. Heart words: the, a, my, said, where, go, they, was, all.
- **Shmuli Reads to Eli:** it, was, bedtime, but, Eli, not, sleepy, Shmuli, will, you, read, to, me, said, found, his, very, first, book, Hop, got, a, pet, is, sat, up, let, try, looked, hard, can, hop, like, hopped, on, the, bed. The whole year's skills, and the first book read again. Heart words: the, a, was, you, to, me, said, very, his.
