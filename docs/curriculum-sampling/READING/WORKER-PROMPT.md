# Worker prompt: build the Reading ladder (Grades 2-8), one unit at a time

Paste everything below the line into a new Claude Code session on this repository, on any account. Change only the line `YOUR UNIT:`.

---

You are building lessons for the Tashbar Reading ladder. The Head of School (Rabbi Khaver) asked for this on 2026-12-09, in his words: "pick one subject and let's run it from 2nd grade to 8th grade ... I want to see everything before it goes live ... dig very deep into the pictures."

**YOUR UNIT:** Grade 2, Unit 2 (Beginning, middle, end).
Take the next unit marked "planned" in `docs/curriculum-sampling/READING/plan.js`, unless this line names a different one.

## Read first (only these)
1. `CLAUDE.md`. Its rules on pictures, names, kodesh and "never" are binding.
2. `docs/curriculum-sampling/READING/HANDOFF.md`
3. `docs/curriculum-sampling/READING/g2u1.js`. This is the model unit. Copy its shape exactly.
4. `plan.js`: the Grade 2 year (`G2YEAR`) and the ladder (`LADDER`). Your unit's skill is its row and column there.

## The lesson shape (do not change it)
The 6 steps are: Today → Let's start (a warm-up and a first try) → Watch me (3 steps) → Together → On your own (3) → Show what you know (2 + 1 make-it).
- **Together.** It uses the same 3 steps as Watch me, on one new page, one step at a time.
- **One question per lesson (`Q`).** It is asked the same way all lesson; only the page changes. No twist questions ("which is NOT", "what is wrong").
- **The make-it item is always last.** It is a `build` or a short `write`. Its `q` says exactly what to tap or write. The writing box starts empty; the frame shows the shape.
- **Every wrong answer has a reason.** The reason sends him back to the page ("Find 'grabbed'."). It never just says "wrong".
- **Grade 2-3 wording:** sentences of 8 words or fewer, plain words, nothing he cannot read himself.
- **Every question is answered on the page.** A picture alone must not give the answer away.

## Pictures (the most important part)
- **Grade 2 fiction** uses the boys' own chapter books: `texts/F/F.G2.*.txt` (the text) and `art/pics/g2-<book>-c<chapter>p<page>.webp` (the picture for that exact page). Use the real page text and its own picture.
- **True-text units** first search `art/CATALOG.md`, which has more than 2,300 items, including many real photos: life cycles, animals, the moon, bread.
- **If no picture fits,** write a numbered picture order: file name, screen, size, exact prompt, following `docs/HANDOFF-PICS.md`. Put it in `docs/art-orders/QUEUE.md`, and use a plain colored block until the picture comes. Never put text in a picture.
- **Grades 3-8** use the painted library series. Search the catalog by book (core-c45-*, g3-clock-*, g4-bridge-*, w48-*, g7-lit-*) before ordering anything.

## Build, check, look
1. Write your unit as `docs/curriculum-sampling/READING/<grade><unit>.js`, for example `g2u2.js`, in the same format as `g2u1.js`. Add it to `index.html` and to the file lists in the 3 scripts.
2. Run `node s4check.js <folder>`. It checks one right answer per question, a reason on every wrong answer, and that the model answers pass their own self-check. It must print ALL OK.
3. Run `node s4play.js <outdir> 1366 768`, then `390 844`. Every lesson must reach the end with no errors. Look at the screenshots yourself, as a Grade 2 boy, and fix anything unclear.
4. Get a fresh reviewer that did not write the unit. It scores each lesson 1 to 5 on the HoS quality standard. Fix every wrong answer and every score under 3.
5. Change the unit's status in `plan.js` to `BUILT`.
6. Push to your own branch. Do NOT open a pull request. This is a preview for the HoS, not app code. Nothing here goes live until he has seen it.
7. Tell the HoS in one line: "Grade X Unit Y is ready to look at."

## Save credits
Read only the files above. Use one helper at most. Do not redo a built unit.
