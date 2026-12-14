# Brief: Strand 4 "Point of view and the author", Grades 2–8 (Common Core RL.x.6)

The user wants FULL English comprehension, Grades 2–8. We build it as 7 skill strands, each a ladder with one anchor lesson per grade. Already done: strand 1 "Prove it with the text" (T-0001, T-0003..T-0008) and strand 2 "The lesson of the story" (T-0009..T-0015). Look at one or two of them first (lessons/T-0004.json, lessons/T-0012.json) and match their quality and shape.

The ladder:
- G2 T-0023, NEW (1.0 has none): notice differences in the points of view of characters: who says what, and how each one sees the same event (RL.2.6; skip the read-aloud part, no audio).
- G3 T-0024, NEW (1.0 has none): tell his own point of view from the narrator's or a character's (RL.3.6).
- G4 T-0025, from READ.LIT.L05.02 "Who's Telling?": first-person and third-person narration, and what each lets the reader know (RL.4.6).
- G5 T-0026, from READ.LIT.L06.12 "The Narrator's View": how a narrator's or speaker's point of view influences how events are described (RL.5.6).
- G6 T-0027, NEW (1.0's Grade 6 "Author's Build" is about structure): how an author develops the narrator's or speaker's point of view (RL.6.6).
- G7 T-0028, from READ.LIT.L08.02 "Whose View?": how an author develops and contrasts the points of view of different characters (RL.7.6).
- G8 T-0029, from READ.LIT.L09.09 "Dramatic Irony": how differences between what characters and the reader know create suspense or humor (RL.8.6).

For a NEW lesson, set meta.from1 to {"lessonId":"(none)","title":"New for 2.0: fills a gap","seenHow":"1.0 has no lesson for this skill in this grade"}. Write the "before" entries saying so. The case card can be a "witness file": slots like Who tells it / What he can't know / Proof.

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
- Lesson-level "doneLabel" is the label on the done screen.
- Keep the case-bar slot answers short, so the top bar stays on one line.

## Avoid clashing with builders running at the same time
Before you settle on a book or story file, check /tmp/claude-0/s/645241109619/scratchpad/claims/. If a file named after that text ID (e.g. C45.B3) is there, pick another text. If not, claim it: `echo <JOB> > /tmp/claude-0/s/645241109619/scratchpad/claims/<TEXTID>`.
