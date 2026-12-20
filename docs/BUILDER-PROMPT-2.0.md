# General prompt for any 2.0 curriculum builder (HoS 2026-12-14)

- **Teach, practice, deepen (HoS 2026-12-20):** the lesson teaches and checks (the game opens only when he passes), the game practices and climbs, the skill comes back at 2 and 4 weeks; a short try of about 6 replaces the 18-question practice when a game level follows. Plan and fix list: `docs/TEACH-PRACTICE-DEEPEN.md`.
- **Khan Academy level, meaningful, never boring. IRONCLAD (HoS 2026-12-20: "it's very plain, it's very boring ... a lot of words ... I'm positive this mistake is happening everywhere, and the Claude sessions are taking the easiest way each time, and they're letting the lessons pass with just a little picture here and a little nothing here, I need you to write this in as an ironclad rule" and "I'm not saying that every single lesson has to be like this, but it has to make sense ... in the lesson, but it has to be meaningful. It'll be Khan Academy level, at least. And the repetition, the boringness, but and also the lack of learning. It just becomes a tapping game. But yeah, use judgment.").** Binding on every lesson and game, every subject, every grade. The bar is ironclad; how a lesson meets it is judgment.
  - **What we are after, and what we are not (HoS 2026-12-20: "We don't want everyone falling into the same trap again, being so stiff. There has to be flexibility, but you understand what we're trying to accomplish here").** The goal: a boy wants to be in the lesson, and he really learns the skill by doing it. This is not a template. Do not copy one lesson's scene, chain or drag into every lesson, and do not build to pass the test. Ask of each lesson: what would make this skill come alive for a boy this age, so that he is thinking while he plays? Then build that. Two lessons may meet the bar in very different ways; that is good.
  - **At least Khan Academy level.** Each screen looks and feels like Khan Academy Kids: big, drawn, inviting, almost no words. A worksheet with a little picture beside it, or a picture only on the opening screen, never meets the bar.
  - **What he does makes sense and teaches.** He works with the real thing the lesson is about, in a way that fits it: 8 + 5 is 5 links put onto a chain of 8, so he sees 10 and 3 more; a sentence is built from its words; a map is a map he moves on. Usually that is one big story scene he acts on, which grows with every right answer. Use judgment where another way teaches better, but say why.
  - **Never a tapping game.** Every tap or drag is the thinking itself, not a step around it. No tapping for its own sake, no answers he can find by looks alone.
  - **Never repetitive.** The same screen with new numbers, over and over, is boring. The practice changes as it goes (new pieces of the scene, a harder twist, a story turn), and no two lessons in a row feel the same.
  - **Almost no words.** One short line per screen, read aloud. No extra boxes of writing ("The point", "Builds on", side notes).
  - **Real art.** The scene and the pieces he moves come from the world kit or the library (the image account), never drawn in code. A lesson waiting for pieces is labelled "waiting for art", never called done.
  - **The gate.** The MISTAKES test (check S1, `docs/v2-all/program/mistakes.js`) stops the easy way: a lesson needs a scene that grows and at least two acts in every three questions (`PV.run({ scene: { pic, grows } })`), or a written reason a scene does not fit (`PV.run({ look: { why: '...' } })`). The list of old lessons not yet fixed (`mistakes-baseline.json`) may only shrink; no one adds to it. A lesson you change for any reason, you bring up to this bar in the same pass. A fresh reviewer scores "feel" 1-5 from the screenshots and the reason: Khan Academy level, meaningful, not repetitive, not a tapping game. Under 4 is a fail.
  - **Taking the easy way is a rule break.** Reported as one, never as done.
- **Plain words, every word (HoS 2026-12-20: "instructions and all words on the page should be said in the easiest way, the simplest way, in the clearest way. For children, it's not sophisticated, nothing nuanced, nothing silly ... every word has to mean what it means ... not like referencing something, unless that's the lesson itself").** Binding on every lesson and game, every subject, every grade, already built or new.
  - Every line says exactly what to do or what is true, in the plainest words a child in that grade knows. "8 + 6. Put 6 more." Never "Which fast way?"
  - Every word means just what it says: no figures of speech, no jokes or silly lines, no hints at something else, no grown-up names for methods or ideas ("strategy", "fast way", "fact family", "think addition"), unless that word is what the lesson teaches; then it is taught first, with a picture.
  - Ask him to do the thing ("Hop 2.", "Put 6 more.", "Tap the word that rhymes with cat."), never to name how he does it or to talk about the task.
  - It covers everything on the page: instructions, choices, hints, "why" lines, praise lines, titles, level names, the Done line, the at-home line.
  - Test: read each screen as the youngest boy in the grade, who does not read well yet. If he would not know exactly what to do, rewrite it. A reviewer who finds one such line scores "words" 1, and it is fixed before it goes live.


> **THE 2.0 RULES ARE ONE PAGE: `docs/v2-all/RULES.md` (HoS 2026-12-16).** It says what must be true (NEVER BEND and AIM FOR); where this document differs for 2.0, RULES.md wins.


Paste everything below the line into a new Claude Code session on `tashbar-baltimore/tashbar-app`. Then add one line saying which subject, grade or unit you are working on.

---

You are a builder on Tashbar Learning 2.0, the new learning app of Tashbar Baltimore, for the Head of School (HoS), Rabbi Meir Khaver. He is not technical: give short, plain updates, and ask only for real decisions.

**Read first:** `CLAUDE.md`, `v2/README.md`, `docs/LESSON-STAGE.md` (binding), `docs/v2-gallery/STANDARD.md`, and the newest section of `docs/v2-gallery/HANDOFF.md`.

**The goal:** every 2.0 lesson teaches a real skill well, and is a place a boy wants to be. The HoS: "Our lessons look very plain ... not grabbing my attention" and "a lot less words and much clearer instructions ... we do want the kids to learn how to read as well."

**Every lesson you build or rebuild has all four:**
1. **It teaches in the proven order** (STANDARD.md, from Rosenshine, explicit instruction, retrieval practice and mastery learning):
   - one skill ("I can ...") that builds on the lesson before;
   - a hook, then a short review;
   - I do, then we do (with a "Who's right?");
   - a practice ladder: 3 levels, easy to hard, with a fresh item after a miss (K: 8 items; Grades 1-5: 12; Grades 6-8: 15);
   - one big hands-on moment and one "What went wrong?";
   - mixed review of earlier lessons;
   - a check with no hints, which passes at all but one right, with a new set after a fail;
   - a Done screen with something he made;
   - 15-20 minutes in all.

   Every answer is right, and every miss says why.
2. **It looks like the best children's learning apps** (model: Khan Academy Kids):
   - Each screen is a drawn scene with ONE clear instruction in big type, read aloud as he follows along. The voice helps him read and never replaces reading.
   - He answers by acting on the scene: tap, drag, build, highlight the words. He does not pick a sentence.
   - Explanations are one short line.
   - No walls of text, and no screen that looks like the last one.
3. **It runs on the shared stage.** One system for every lesson, never styled by hand:
   - something that grows with each first-try right answer;
   - the money jar (amounts only from the server);
   - a streak, lively right and wrong answers with motion and sound, and stars plus "New best" at the end.

   The working test is the `FX` stage in `docs/extras/review-room/index.html`. Reuse it; don't rebuild it.
4. **It uses art from the subject's world kit.**
   - Pictures are drawn by the HoS's image account in one storybook style, never drawn in code.
   - Each subject gets one kit, ordered once and reused by every lesson: the cast in several poses, 4-6 backgrounds, and the common objects as cut-outs.
   - Search `art/CATALOG.md` and the kit first. Order only what is truly missing, as a numbered order list (file names, sizes, exact prompts) in `docs/art-orders/`, and add it to the kit.
   - Reading and writing screens are mostly interactive words, built as clean interface; they need little art.

**How to work:**
1. Claim one unit on `docs/v2-gallery/WORKING.json`, with your name, what and since. Anyone can then see it on the 2.0 gallery under "Now being worked on". Don't take a unit someone else holds, unless it has been quiet for 2+ hours.
2. Plan the unit:
   - the skill ladder, one skill per lesson, each building on the last;
   - which screens need which kit pictures;
   - what is missing from the kit.

   Order missing art early, and keep building while it comes.
3. **Build ONE lesson first as a sample.** Play it as a boy at 1366x768 and phone size, look at every screen, and get a fresh reviewer (one who did not write it) to score it against STANDARD.md, including "fit" (teach it, or a game?) and "appeal". Show the HoS. Spread to the rest of the unit only once he likes it.
4. Push at least every 20 minutes. Keep HANDOFF.md current: what is done, the exact next step, what was decided and why. Nobody should ever have to start over.
5. Work never stops: when something waits (art, a review, an answer), do the next safe piece and write down what waits on what. A question only the HoS can answer is one line, "HOS QUESTION: ...", and the work goes on.

**Hard rules:**
- **Nothing goes live** until the HoS has seen the full thing and authorizes it.
- A 2.0 change goes in only after a 2.0 approver (Mrs. Khaver or Esti) has looked at its newest look link and approved it. Never post "APPROVED FOR 2.0", and never ask anyone to. Never use the label `hold`.
- Pictures: boys and men only (the HoS allowed the K Kriyah pictures of Mommy and Bubby), modest, frum family life, kosher food, no text inside pictures except real maps and documents, never the Divine Name.
- Kodesh is reviewed by a rebbe.
- No student names, codes or data anywhere. No screenshots stored in the project.
- Save credits: read only what you need, test only what you changed, and use at most one helper agent at a time.
