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
| 7 | The Cake Mistake | | | READ.LV.L02.05 Spell It: Silent E | magic e | planned |
| 8 | Rain on the Sukkah | | | READ.LV.L02.23 Which Team? | ai, ay, ee, ea, oa, ow | planned |
| 9 | The Farm Party | | | the last bossy-r game | ar, or, er | planned |
| 10 | Snow Day | | | READ.PHON.L02.18 (-ed, -s) | -ed and -s endings | planned |
| 11 | The Moon and the Tooth | | | the last ou/oi/oo game | ou, ow, oi, oy, oo | planned |
| 12 | Shmuli Reads to Eli | | | READ.MIX.L02.01 (last) | all of Grade 1 | planned |

Book 12 closes the year: Shmuli, who started with "Hop can hop", now reads a whole book to his little brother.

## Word lists (batch 1)
Pages: at most 8 words in books 1-2 and at most 10 in book 3 (the HoS: "1, 2, 3, 4 words on each page" for the youngest; the pages grow with the path).
- **Hop!** Shmuli, got, a, pet, it, is, Hop, can, hop, hid, not, on, the, mat, in, bag, no, box, pan, did, hat, up. Heart words: the, a, is, no.
- **Pita in the Mud:** Pita, sat, in, the, mud, had, fun, get, up, did, not, tug, Eli, got, a, fig, ran, to, bam, is, Shmuli. Heart words: the, a, is, to.
- **The Ship in the Tub:** it, is, hot, Abba, got, a, big, tub, Shmuli, red, ship, Hop, hid, can, go, in, the, said, Eli, yes, zip, set, fish, on, duck, then, no, wet, had, bath, nap. Heart words: the, a, is, said, go, no, yes.
Names (Shmuli, Eli, Abba, Pita, Zeidy, Hop) are taught by the cover and the first picture.

## Word lists (batch 2)
- **Where Is Pita?** Zeidy, got, up, Pita, is, not, in, the, pen, where, said, Shmuli, at, brick, shed, no, truck, it, Hop, Eli, sad, then, had, a, plan, fig, trot, was, back, so, yum. Heart words: where, said, the, a, is, no, was, so.
- **The Snack Stand:** Shmuli, and, Dov, set, up, a, snack, stand, had, big, plum, hot, bun, Gad, ran, past, Tal, Zev, not, kid, got, is, sad, then, Hop, sat, on, the, back, can, I, pet, said, yes, it, hit. Heart words: the, a, is, I, said.
- **Ding, Ding!** Zeidy, hung, a, big, bell, it, can, ring, ding, lunch, Shmuli, and, Eli, ran, to, the, no, did, said, this, is, trick, then, spun, Pita, had, tug. Heart words: the, a, is, to, said, no.
