# Reading, Grades 2-8: HANDOFF

HoS 2026-12-09: "pick one subject and let's run it from 2nd grade to 8th grade ... You don't have to finish it, but let's start it. Give me a sample of like grade 2. I want to see the whole thing. I want to see everything before it goes live. And again, dig very deep into the pictures."

## Done
- **The plan** (`plan.js`) covers two things:
  - the Reading ladder: 11 skills × Grades 2-8, each grade one step up the same skill;
  - the Grade 2 year: 10 units, about 48 lessons, with the source of the pages and pictures for each.
- **Grade 2 Unit 1, "Good readers ask questions,"** is built in `g2u1.js`, 5 lessons: who, where and when, what happened, why, how he felt.
  - Every page is a real page of the boys' Grade 2 chapter books, with its own painted picture. That is 42 library pictures, none new.
  - `s4check.js` prints ALL OK.
  - All 5 lessons play to the end at 1366×768 and 390×844 with no errors.
- **Engine fixes asked for by the HoS:**
  - The writing box starts empty ("Write here."); the shape stays in the frame above it.
  - The right answer goes to the least-used spot and never the same spot twice in a row (`place()`).
- **Shared in three places:**
  - The artifact (link in the chat).
  - Drive Curriculum Studio: `READING-G2-U1 (PLAYABLE)` html and the script.
  - `WORKER-PROMPT.md`, for other accounts to build the next units.

## Next step
1. Grade 2 Unit 2, "Beginning, middle, end," on the Campout, Turtle and Bear books.
2. Then Units 3-6, which are on the books.
3. Units 7-10 are true texts. They need library photos, and possibly new picture orders.

## Open questions
- The Lemon Wagon, Rainbow Sailboat and Badge books have text but no pictures yet; their pictures were ordered earlier. Units 2-6 avoid those books for now.
- Grade 2 "poems" in Unit 5 need about 4 new pictures. No order has been sent yet.

## v2 of the "Why?" lesson (2026-12-09, HoS: "it still gets a little confusing in the middle")
- Why it was confusing: the 3 steps vanished in On your own; 8 pages from 5 books in one lesson; two questions needed more than the page.
- Fix (model for every lesson): the whole lesson stays in ONE book (Why? = The Bear on the Stairs, in story order). On your own fades the steps: #1 is guided step by step (`steps` + `ask` on the own item), #2 shows the 3 steps on screen (`remind:true`), #3 alone. Every answer is on the page he reads.
- Engine: `guided()` runs Together and guided practice; `pos` sets a picture's crop. Checker covers guided steps.
- NEXT: once the HoS approves the Why? lesson, rebuild lessons 1, 2, 3, 5 the same way (one book each), then Unit 2.
- Watch me simplified (HoS: "very complicated and wordy ... harder than the lesson"): one short teacher line per screen (`say`), the page marks itself with tags (`tag`: "what happened", "why"), no stacked step cards, then the answer in one sentence. Other lessons fall back to q + a in the same layout until rebuilt.
- Quiet screens (HoS 2026-12-09: "still busy ... all the thought directed at the skill, not figuring out what to do on the page"): skill banner, 6 stage pills and "How to do it" button replaced by a slim progress bar and a small "?"; no labels ("Step 2 of 3", "Warm-up", "WATCH ME"); the question is the big heading on every screen; one short instruction line under the page only when needed; earlier steps show only as marks on the page; the 3 steps as one short line (`steps1`).
- Kid words (HoS: "even the how to do it isn't child friendly"): help sheet is "STUCK? TRY THIS" / "Show me on this page" (replaces the general list with this page's 3 steps) / "OK, I'll try"; how, walks, checks and Today lines of the Why lesson rewritten as a child talks ("I used “because”.").
- Concrete, no assumptions (HoS: "not direct and clear ... high level questions being assumed ... most of the confusion is the show me how"): step 1 is no longer the abstract "find what happened" but "find the question's words on the page"; step 2 "read the line just before or after, that line tells you why"; step 3 "answer with because". Watch me opens "Watch me answer this question:" and ends "Now you try, with my help". Every instruction names the exact words to find.
- Bubbles (HoS: "instruction ... much more explicit and emphasized ... all questions in a bubble ... pointing in the direction ... watch me: why'd you fill in the answer for me?"): QUESTION card (blue) on every screen; instruction in a big gold bubble with 👇 and a tail pointing at what to tap, action word bold and underlined; Watch me opens "👀 This one is MY turn. You just watch how I do it. Then it is your turn.", each step in a green "STEP n · WHAT I DO" bubble pointing up at the line marked 👉, ends "MY ANSWER" and "Your turn! I will help".
- Conversation (HoS: "the page should be talking to him ... like a conversation ... friendly ... finding the word to grab is too academic ... everything should be teaching"): every screen opens with a friendly talk bubble (`talk`, `hello` on Today) that says what is going on and what to focus on; the "find the question's words" step is gone: the page lights up what happened (`lit`) and the boy's work is finding WHY and saying "because" (Together and guided practice are 2 steps; checker allows 2+). Right answers get a warm reason (`why`).
- 2026-12-10: Why lesson v9 put in Drive (Curriculum Studio) for outside opinions: playable light copy + script with 6 reviewer questions (READING-G2-Why-lesson-v9-for-review.txt). Next: read notes files "WHY lesson notes - <name>.txt" there, fold them in, then rebuild lessons 1-3 and 5.
- 2026-12-15: HoS asked for ALL 2.0 work in one spot. Built branch claude/v2-all (46 open 2.0 PRs + 9 branches merged, stack tops only; /all/ review page; Royal Road home), rules docs/v2-all/README.md, INVENTORY.md, BUILDER-PROMPT.md on that branch. Next: HoS answer on opening a pull request for claude/v2-all (gives the look link), which shared core, and Reading (Review Rooms vs six-step model).
