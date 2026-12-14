# Brief: Strand 2 "The lesson of the story" (main idea, summary, theme), Grades 2–8

The user wants FULL English comprehension, Grades 2–8. We build it as 7 skill strands. Each strand is a ladder with one anchor lesson per grade. Strand 1, "Prove it with the text", is being built by other forks (T-0001, T-0003..T-0008). This is strand 2. Its ladder (Common Core RL.x.2):
- G2 T-0009 READ.LIT.L03.01 "Retell It": retell beginning, middle, end and the lesson (RL.2.2)
- G3 T-0010 READ.LIT.L04.01 "Moral of the Story": find the central message and show how details convey it (RL.3.2)
- G4 T-0011 READ.LIT.L05.06 "What Did He Learn?": theme from details, plus a short summary (RL.4.2)
- G5 T-0012 READ.LIT.L06.05 "Summary with a Theme": theme from how characters respond to challenges, then summarize (RL.5.2)
- G6 T-0013 READ.LIT.L07.01 "Plot and Theme": theme conveyed through particular details; summary without opinions (RL.6.2)
- G7 T-0014 READ.LIT.L08.01 "Theme Tracker": track how a theme develops over the course of the text; objective summary (RL.7.2)
- G8 T-0015 READ.LIT.L09.13 "What It Means to Me": theme's development and its relation to characters, setting and plot; objective summary (RL.8.2)

## Each lesson
Everything as in the strand-1 builds:
- story-case format (see lessons/T-0001.json, and lessons/T-0003.json for pick-and-prove asks: `{"q","choices":[3+],"answer","proof":[exact story words],"hint","pickHint"}`).
- The checker must PASS: `node /tmp/claude-0/s/645241109619/scratchpad/kit/check-lesson.js <file>` plus its art-folder flag set to /home/user/review-room/pics (see its usage line).
- A Playwright play-through on your own port, served from /home/user/review-room at 1366x768, with one wrong pick and one wrong proof tap. Zero console errors, zero 404s.
- Four after-screenshots, saved to shots/<JOB>-after-{teach,practice,miss,check}.png. LOOK at them.
- An index entry written to /tmp/claude-0/s/645241109619/scratchpad/entries/<JOB>.json, with the same fields as the T-0002 entry. The "before" part is from the 1.0 source only: grep src/*.html for the lesson's acts.
- skill.buildsOn and skill.ladderStep name this ladder.
- Read the repo at origin/main: `git -C /home/user/tashbar-baltimore/tashbar-app show origin/main:<path>`. The local checkout is 13 commits behind.

## What this strand needs
Theme and summary need a WHOLE story, so:
- Use a complete short story or a complete short book from the library: texts/F (G2 little/chapter books), texts/C23 (including C23.ST.*), texts/C45, texts/C68.
- Use its own pictures. Check art/CATALOG.md at origin/main. Copy each picture with `git show origin/main:art/pics/<name>.webp > /home/user/review-room/pics/<name>.webp` and verify it.
- Before choosing a book, check which books other lessons already use: `grep -ho '"pic": *"[^"]*"' /home/user/review-room/lessons/*.json | sort -u`, and read lessons/*.json titles. Pick a DIFFERENT book where you can.
- Don't spoil a mystery that has its own lessons. If nothing fits, you may write an original short story, mark it "source: original" and note it in "open". It still needs library pictures, or an "order" line per picture.

The case card can be the "lesson card": slots like Beginning / Middle / End / The lesson, or Detail 1 / Detail 2 / Theme. The "solved" scene takes "say" and "stamp" (e.g. "Lesson found!").
- Summary questions: pick the best summary from 3–4 choices; the wrong ones are too long, too short, or add an opinion. Proof = the story words the summary rests on.
- Theme questions: choices are lesson-statements. Proof = the details that show it.
- The check (≥2 questions on an UNSEEN text you write, "unseen": true, picAfter, no hints) must also work as the next-day check: a different unseen text.
- Grade 2 can be simpler. Do NOT use lone-letter sounds or anything needing recorded audio.

## Rules
Do NOT edit index.html, lessons/index.json, lessons/plan.json, lessons/ladders.json, or anyone else's lesson. Don't publish. Report player bugs, with the fix, instead of editing.
