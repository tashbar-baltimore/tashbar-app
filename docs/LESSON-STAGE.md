# Lesson rules for every builder: full lessons on a "game feel" stage

> **THE 2.0 RULES ARE ONE PAGE: `docs/v2-all/RULES.md` (HoS 2026-12-16).** It says what must be true (NEVER BEND and AIM FOR); where this document differs for 2.0, RULES.md wins.

**HoS 2026-12-14. Binding on every lesson going to 2.0.**

The HoS's words:
- "Bring it up to the standard."
- "Our lessons look very plain, very simple still. They're not grabbing my attention."
- "This is what I was talking about the whole entire time ... We need to integrate this for all lessons, for all things ... that are going to 2.0."
- "Build the hammer and nail as the test, but ... switch over to the actual curriculum, the reading, the writing."

## 0. Every 2.0 piece follows these rules, every time
HoS 2026-12-14: "Anything that's slated for 2.0 has to have these rules with it ... stop breaking rules."
- This covers everything anyone builds for 2.0: lessons, games, the stage, pictures. It also covers work already built: go back and bring it up to these rules.
- **Before you show anything** (a preview page, an artifact, a look link), do all five:
  1. Run the lesson checker and fix every FAIL. For reading lessons: `review-room/build-kit/check-lesson.js` (branch `claude/focused-cerf-9arl4f`). For other lessons: go down STANDARD.md item by item.
  2. Go down section 2 (the stage) and "The look" below, line by line.
  3. Draw no picture in code. Code draws only plain helpers: progress bars, arrows, highlights, word tiles.
  4. Checks give no hints and no right/wrong while he answers. Money comes only from a first-try right answer in learning and practice.
  5. With the link, say in one line which rules it meets and which it still fails.
- Never call a thing done, or send a link as "the lessons", while it fails a rule. Label it plainly: "stage test; these lessons do not yet meet every rule".
- **Reading and writing screens look like Khan Academy Kids, not a typewriter.** A big storybook scene, and he acts on it. Words come as big, friendly pieces he moves, not a plain typed page or a row of boxes.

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

## 1. What every lesson teaches with (the ingredients)
The full rules, with the numbers the HoS approved: `docs/v2-gallery/STANDARD.md`.

In order, a lesson has:
1. A skill line ("I can ...").
2. A hook.
3. A review of the lesson before.
4. Teach (I do).
5. Together (we do), with a "Who's right?".
6. A practice ladder: 3 levels, easy to hard, 12 or more items (K: 8; Grades 6-8: 15).
   - A miss explains why, then gives a fresh item at the same level.
7. One big hands-on moment.
8. One "What went wrong?" item.
9. Mixed review of earlier lessons.
10. A check with no hints.
    - It passes at all but one right.
    - On a fail, he sees what slipped and gets a new set.
11. A Done screen with his score and something he made.

The lesson takes 15-20 minutes. These steps are not invented here. They come from Rosenshine's Principles of Instruction, explicit teaching (I do, we do, you do), retrieval and spaced practice, worked examples, and mastery learning. STANDARD.md matches each step to its source.

## 2. What every lesson looks and feels like (the stage)
The ingredients alone still look like a worksheet. Every lesson runs on **one shared stage**, built once and used everywhere, like the button system. Never style a lesson by hand. The stage gives every screen these things:
- **A big picture or action, few words.** One short line, then something he does: tap, drag or build.
- **Something that grows.** Each first-try right answer adds to a thing he can see. In Woodshop, a nail goes into Yosef's board. In reading, it could be a story map filling in or a book growing.
- **Money.** The money jar fills on screen. Every amount is set only by the server (`src/V2Money.js`, the 2.0 pay table; plan `docs/v2-all/MONEY.md`). HoS 2026-12-20: games pay a little, hard work pays most. A lesson: 50 cents a first-try right answer, $1 per 10 in a row, $10 for passing the check, $5 more with no miss on the first set. A game: 2 cents a right answer, 20 cents per 10 in a row, 50 cents for a new best, all games together at most $3 a day.
- **A streak:** "5 in a row", which glows at 3 and up. A miss resets it.
- **A guide who speaks.** Every screen's lines are read aloud, with a button to hear them again and a sound-off button.
- **Lively answers.** A right answer sparkles, glows, plays a chime and sends a coin into the jar. A wrong answer shakes and makes a soft low sound, then gives the kind reason.
- **Changing scenes.** Each part has its own colour (warm-up, learn, practice, check), so it never looks like one screen repeated.
- **A payoff at the end:** 1-3 stars (3 means he passed the first set), the total earned, and "New best!"

### The look (HoS 2026-12-14, after seeing the first test)
The HoS's verdict on the first test, which framed the same text screens: "It still gets pretty plain once you click it 1 or 2 steps ... There's a lot of text and a lot of just plainness." He chose: "You can go for Khan Academy ... definitely a lot less words and much clearer instructions ... we do want the kids to learn how to read as well. We don't want to handicap them."
- **Model:** Khan Academy Kids. Each screen is a drawn scene. He answers by acting on the scene (tap the nail, swing the hammer, drag the board), not by picking a sentence.
- **Words:** far fewer, but real. One clear instruction per screen, in big type, read aloud as he follows along. Explanations are one short line, not a paragraph. Reading stays: the voice supports reading and never replaces it.
- **The frame alone is not enough.** Board, jar, streak and sounds around a worksheet still look like a worksheet. Change the middle of the screen.

- **Pictures are drawn by the image account, never in code** (HoS 2026-12-14, seeing code-drawn scenes: "your graphics are horrific ... it's not going to work"). Order each lesson's art as a set in ONE storybook style: scene backgrounds plus separate cut-out objects on transparent backgrounds (hammer, nail, clothespin...). The code only moves, animates and lays them out. Code may draw only plain helpers (a progress bar, an arrow, a highlight). Example order: EX-WOOD-9 to 18 in `docs/art-orders/EXTRAS-WOOD.md`.
- **Show the HoS a sample with the real art before spreading a look to more lessons.**

- **Art is built once and reused (HoS 2026-12-14: "is this sustainable? ... you can't order every single thing").** Never order art lesson by lesson. Each subject world gets one **world kit**, ordered once in the shared style:
  - the cast: a few recurring boys, a rebbe or teacher, a father, each in 6-8 poses (pointing, thinking, cheering, worried, explaining);
  - 4-6 backgrounds (classroom, home kitchen, shul, park, store, woodshop);
  - 30-60 cut-out objects that the world's lessons use again and again.

  Lessons build their scenes from the kit. Before any order, search `art/CATALOG.md` and the kit. Order a new piece only when no kit piece can be made to work, and then add it to the kit for everyone.
- **Where art is not needed:** reading and writing screens are mostly interactive words, drawn in code as part of the interface: word tiles, highlights, drag-to-build sentences, story maps. Code-drawn interface can look great; code-drawn illustrations cannot. One story picture per lesson, from the kit or the library, is enough.
- **Free libraries first** for interface pieces (coins, stars, sparkles, buttons, icons): Kenney (kenney.nl, CC0) and OpenGameArt, catalogued in `art/` like everything else.
- **Rough size:** about 8 world kits of 60-100 pieces each cover all of 2.0. That is a few hundred pictures in total, ordered in batches, instead of thousands.

Guardrails:
- Money and growth come only from a **first-try right answer** in learning and practice.
- Checks give no hints and no live feedback; the reward comes on the Done screen.
- The game feel serves the thinking. Every tap must still make him think (`CLAUDE.md`, Teaching standard).
- The picture rules still hold (`docs/HANDOFF-PICS.md`).

## 3. Where it is and what is next (start here when you take over)
- **The stage code (test):**
  - `docs/extras/review-room/index.html`: the `FX` object and the `body.fx` CSS.
  - Play link inside the Extras Review Room: "Test the new look: Hammer a Nail" (`#hammer-nail-new`).
  - It hooks in once, in `shell()`. Every right/wrong message (`.fb.ok` / `.fb.no`) drives it, so a lesson needs no changes to get it.
- **Work branch:** `claude/charming-shannon-e36b4o`. Daily notes: `docs/v2-gallery/HANDOFF.md`. Who is working on what: `docs/v2-gallery/WORKING.json` (shown on the 2.0 gallery under "Now being worked on").
- **Done so far:** Woodshop 1-7 meet the full-lesson standard (plain look). Each was played to the Done screen at 1366×768 and phone size, with no errors.
- **Order of work (HoS):**
  1. The stage, tested on Hammer a Nail. Show the HoS plain and new side by side.
  2. Move the stage to the **2.0 reading and writing lessons**. First the comprehension Review Rooms ("Prove it, Grades 2–4", branch `claude/focused-cerf-9arl4f`), then writing.
     - Each lesson also meets STANDARD.md.
     - As a 2.0 change, it needs a 2.0 approver (Mrs. Khaver or Esti) to look at it and approve it.
  3. The rest of the Extras: Canteen Crew 1-6.
- **Helper prompt** for another person's Claude on the Extras: `docs/extras/PROMPT.md`.
- **Nothing goes live** until the HoS has seen the full thing and authorized it. Extras and 2.0 work stay on branches and in review artifacts. Never use the label `hold`. Keep working; nothing waits.

## 4. What we learned on 2026-12-14
- An independent review scored every Extras lesson 3 of 5: too little practice, a thin check, no mixed review. Reviews: `docs/v2-gallery/reviews/`.
- Reviews now also judge **fit** (does this skill need teaching, or can a game reinforce it?) and **appeal** (is the screen interesting, or a lot of words?). Appeal under 3 means "Needs work".
- Following the teaching steps fixes the learning but not the attention. The look, sound and sense of progress must be built in. That is section 2.
- The HoS relaxed the picture rule for the K Kriyah pictures of Mommy and Bubby: "The woman is fine." Chumash is on the side for now.
