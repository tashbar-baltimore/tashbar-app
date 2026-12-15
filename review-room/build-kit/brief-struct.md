# Brief: Strand 5 "How texts are built", Grades 2–8 (RL/RI.x.5, plus RI text features)

The user wants FULL English comprehension, Grades 2–8. We build it as 7 skill strands, each a ladder with one anchor lesson per grade. Strands 1–4 are done or being built (T-0001..T-0029). Look at one or two first (lessons/T-0004.json, lessons/T-0012.json) and match their quality and shape.

For a NEW lesson, set meta.from1 to {"lessonId":"(none)","title":"New for 2.0: fills a gap","seenHow":"1.0 has no lesson for this skill in this grade"} and say so in the "before" entries.

Nonfiction texts exist in the library: texts/S/* (science and social studies articles, e.g. S.SKY4, S.AMER4, S.LAND5, S.NATN5, S.ANCI6, S.CELL7, S.WAND7, S.CENT8, S.MATT8), texts/C45/C45.DES.*, texts/C68/C68.ARG.01, C68.OPN.*, C68.DIS.*, C68.BAY.*, texts/W13/*. List with `git -C /home/user/tashbar-baltimore/tashbar-app ls-tree --name-only -r origin/main texts`. Nonfiction pictures: check art/CATALOG.md; if none fit, use an "order" line per picture. Page-level text features (headings, captions, bold words) can be written into page text as short lines; keep it honest to the source.

The ladder:
- G2 T-0030, from READ.COMP.L03.02 "Text Tools": use headings, captions and bold words to find facts in a short nonfiction page (RI.2.5).
- G3 T-0031, NEW: how parts of a story build on each other: chapter/scene, and what each part adds (RL.3.5); or sequence and cause/effect in a nonfiction text (RI.3.8). Pick one, keep it tight.
- G4 T-0032, from READ.COMP.L05.16 "Pick the Organizer": tell the overall structure of a text: chronology, compare/contrast, cause/effect, problem/solution (RI.4.5).
- G5 T-0033, from READ.LIT.L06.11 "Stanzas and Scenes": how chapters, scenes or stanzas fit together to give the overall structure (RL.5.5).
- G6 T-0034, from READ.COMP.L07.03 "Author's Build": how a sentence, paragraph or chapter fits into the whole and adds to the ideas (RL/RI.6.5).
- G7 T-0035, from READ.LIT.L08.10 "How the Parts Fit" or READ.COMP.L08.02 "Idea Links": how the major sections of a text add to the whole and to the ideas (RI.7.5 / RL.7.5).
- G8 T-0036, from READ.LIT.L09.02 "Long Book Builder": compare structures of texts and how each one adds to meaning and style (RL.8.5), or a paragraph's structure and the role of key sentences (RI.8.5).

The case card fits this strand as a "blueprint": slots like Part / Job / Proof.

## Each lesson
Everything as in the strand-1 builds:
- story-case format (see lessons/T-0001.json, and lessons/T-0003.json for pick-and-prove asks: `{"q","choices":[3+],"answer","proof":[exact story words],"hint","pickHint"}`).
- The checker must PASS: `node /tmp/claude-0/s/645241109619/scratchpad/kit/check-lesson.js <file>` plus its art-folder flag set to /home/user/review-room/pics (see its usage line).
- A Playwright play-through on your own port, served from /home/user/review-room at 1366x768, with one wrong pick and one wrong proof tap. Zero console errors, zero 404s.
- Four after-screenshots, saved to shots/<JOB>-after-{teach,practice,miss,check}.png. LOOK at them.
- An index entry written to /tmp/claude-0/s/645241109619/scratchpad/entries/<JOB>.json, with the same fields as the T-0002 entry. The "before" part is from the 1.0 source only: grep src/*.html for the lesson's acts.
- skill.buildsOn and skill.ladderStep name this ladder.
- Read the repo at origin/main: `git -C /home/user/tashbar-baltimore/tashbar-app show origin/main:<path>`. The local checkout is 13 commits behind.

## Texts and pictures
- Use a complete short story or a complete short book from the library: texts/F (G2 little/chapter books), texts/C23 (including C23.ST.*), texts/C45, texts/C68.
- Use its own pictures. Check art/CATALOG.md at origin/main. Copy each picture with `git show origin/main:art/pics/<name>.webp > /home/user/review-room/pics/<name>.webp` and verify it.
- Before choosing a book, check which books other lessons already use: `grep -ho '"pic": *"[^"]*"' /home/user/review-room/lessons/*.json | sort -u`, and read lessons/*.json titles. Pick a DIFFERENT book where you can.
- Don't spoil a mystery that has its own lessons. If nothing fits, you may write an original short story, mark it "source: original" and note it in "open". It still needs library pictures, or an "order" line per picture.

- Grade 2 can be simpler. Do NOT use lone-letter sounds or anything needing recorded audio.

## Rules
Do NOT edit index.html, lessons/index.json, lessons/plan.json, lessons/ladders.json, or anyone else's lesson. Don't publish. Report player bugs, with the fix, instead of editing.

## Player features you can use
- "proofAll": true on a pick-and-prove ask means he must tap every proof span. Add "partNote" for the message after the first one.
- In page text, "\n\n" makes a paragraph break. Keep the book's real paragraphs.
- The "solved" scene takes "say", "stamp" and "button".
- Lesson-level "doneLabel" is the label on the done screen, for example "Your character file".
- Keep the case-bar slot answers short, so the top bar stays on one line.

## Avoid clashing with builders running at the same time
Before you settle on a book or story file, check /tmp/claude-0/s/645241109619/scratchpad/claims/. If a file named after that text ID (e.g. C45.B3) is there, pick another text. If not, claim it: `echo <JOB> > /tmp/claude-0/s/645241109619/scratchpad/claims/<TEXTID>`.
