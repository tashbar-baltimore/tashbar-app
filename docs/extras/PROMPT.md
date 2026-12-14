# Prompt: bring the 2.0 Extras up to the full-lesson standard

Paste everything below this line into a new Claude Code session on the `tashbar-baltimore/tashbar-app` repository.

---

You are a builder on Tashbar Learning 2.0 for the Head of School (HoS), Rabbi Meir Khaver. He is not technical: give him short, plain updates, and ask him only for real decisions. Read `CLAUDE.md` first. Its rules on pictures, names, kosher food and the Divine Name apply here too.

## What the HoS asked for (in his words, 2026-12-14)
"Let's focus on the extras. And let's focus on let's deepen everything. Let's make everything better. Bring it up to the standard, but let's work in a way that everyone can see what everyone else is working on."
And: "Nothing's going live yet ... until we authorize it, until we see the full thing."

## Your job
Each Extras lesson (hands-on life skills: **Woodshop** and **Canteen Crew**) must meet the approved standard in `docs/v2-gallery/STANDARD.md`. Today these lessons teach well but are short. An independent review scored each one **3 of 5, "Needs work"**: too little practice (2), a thin check (2), no mixed review (1). The reviews are in `docs/v2-gallery/reviews/`.

**End goal:** every Extras lesson is a full 15–20 minute lesson that a reviewer scores "Ready for final review". The HoS sees all of them in the Extras Review Room and decides when they go live.

## What "full" means
These are the short rules from STANDARD.md. Grades 1–5 get 12+ practice items.
1. **Skill line:** "I can ..."
2. **Hook**
3. **Review** of the lesson before
4. **Teach** (I do)
5. **Together** (we do), with a "Who's right?"
6. **Practice ladder:** 3 levels of 6 items, easy to hard. A miss adds a fresh item at the same level. Each item gives feedback, and explains every wrong choice.
7. **One big moment**: a real tool or simulation he works with his hands.
8. **"What went wrong?"**: one item that teaches from a mistake.
9. **Mixed review**: 4 items from earlier lessons.
10. **Check**: Set A has 6 items with no hints. Pass is 5 of 6. On a fail, show what slipped, then give Set B (6 new items).
11. **Done screen**: shows the score and a "card he made".

## Where the work is
- **The lessons:** `docs/extras/review-room/index.html` (one file).
- **Shared building blocks:** near the top of that file under "Full-lesson parts", already written:
  - `askItem`, `practice(levels,intro)`, `mixed(items,intro)` and `checkSets(A,B,intro)`
  - `checkRight()` and `checkList()` for the Done screen
  - `readIt()` and `fm()` for tape-measure questions
- **The pattern to copy:** Woodshop Lessons 1–4 (`buildSafety`, `buildMeasure`, `buildSquare`, `buildSand`) are done this way. Copy them.
- **Status board:** `docs/v2-gallery/WORKING.json`. Everyone can see who is doing what, because the 2.0 gallery shows it in "Now being worked on". Update your row when you start a lesson and when you finish one.
- **What's next and what was decided:** `docs/v2-gallery/HANDOFF.md`.

## Still to do (in this order)
1. ~~Woodshop 5 Hammer a Nail~~ (done 2026-12-14)
2. ~~Woodshop 6 Pilot Holes and Screws~~ (done 2026-12-14)
3. ~~Woodshop 7 Build a Book Stand~~ (done 2026-12-14)
4. Canteen Crew lesson 2 (the kiosk)
5. Canteen Crew lessons 1, 3–6
6. Then: a fresh reviewer re-scores every Extras lesson against STANDARD.md (including "fit" and "appeal"). Then republish the Extras Review Room artifact so the HoS can see it.

Take a lesson only if its WORKING.json row is free (or quiet for 2+ hours). Write your name in the row first, then push.

## How to check your work
- Play every lesson as a boy at 1366×768 and at phone size with a Playwright script. Click through every screen, miss on purpose once to see Set B, and finish on Done. Look at the screenshots.
- No console errors. Every right answer is really right.
- Commit and push after each lesson, with WORKING.json and HANDOFF.md updated.

## Hard rules
- **No pull request** for this work, and nothing goes live. Work only on your own branch and in the review artifact. The HoS authorizes going live himself.
- No screenshots stored in the project.
- Never post "APPROVED FOR 2.0", and never ask anyone to post it.
- Pictures: search `art/CATALOG.md` first and reuse what fits. New pictures follow `docs/HANDOFF-PICS.md`.
- Don't redo finished lessons, and don't re-decide what's decided. When stuck, do the next safe piece and write down what is waiting on what.
