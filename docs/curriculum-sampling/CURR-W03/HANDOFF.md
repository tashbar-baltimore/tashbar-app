# CURR-W03 · 18-lesson sampling of the 6-step lesson shape (Grades 2-8)

HoS 2026-12-09 asked for "a massive sampling ... 2nd through 8th grade, all the different skills ... lean very heavily on pictures ... that 6-step ... share it in the drive so that ChatGPT can also take a look".

**Done**
- Engine (`engine.js`) plus 18 lessons (`lessons1-3.js`). The order is Today → Let's start → Watch me → Together → On your own → Show what you know (3 in a row on the first try; the 3rd is always the one he writes or builds), then "You got it" and a game.
- `s3check.js` checks the data: one right answer per question, a reason on every wrong answer, and every model answer passes its own self-check. Its result is ALL OK.
- `s3play.js` plays every lesson as a boy at 1366 and at 390. All 18 reach the end with no page errors.
- `CURR-W03-sampling.txt` is the full script, made by `s3doc.js`.
- Shared in three places:
  - Artifact: https://claude.ai/artifact/SenDVR9wWjX9V1nPiWRBps
  - Drive Curriculum Studio folder: the playable HTML (1NAYxcUxmwSqHrjyzOLzQ3sGQNypEl3A3), a Google Doc (10byyC4LXsJZyFmVxIchxaNVqHLb_PKjVkbmfeDS8Eic; the Doc conversion hit a quota once, so check that it is not empty) and a txt backup (1FPJbhWuikiwly6-QvbO1Ybqa6Y28s4X-).
  - A READY FOR DOT line in START HERE.

**Lessons**

| Grade | Lessons |
|---|---|
| G2 | retell in order, describing words, time to 5 minutes |
| G3 | main idea, cause and effect, equal groups (×) |
| G4 | character trait with proof, hidden main idea, similes and metaphors, equivalent fractions |
| G5 | theme, quoting exactly |
| G6 | claim-reason-evidence, context clues |
| G7 | objective summary, unit rate |
| G8 | relevant and sufficient evidence, formal style |

**Run it**
1. Copy the pictures it names from `art/pics/<id>.webp` into `img/`.
2. Open `index.html`.
3. Run the checks: `node s3check.js <dir>`. Run `node s3play.js` from a folder holding `s3/`.

**Next step**
- Read Dot's notes (CURR-W03 DOT NOTES in the Studio folder) and the HoS's reactions.
- Then pick the lessons to turn into real `src/U_<row>.html` units.

**Open questions**
- Pictures are reused within a lesson, and some G2 art is older-book art. New pictures may be ordered after the HoS reacts.
- This is a sampling page, not app code. Nothing here goes live.

## v2 (2026-12-09): simpler

The HoS played v1: "it started off very strong ... then it got confusing halfway through the lesson ... simplify".
I found 3 causes:
- The question and the way to answer changed on almost every screen.
- Together used new stories that had nothing to do with Watch me.
- Twist questions ("which is NOT", "what is wrong", tier labels).

`simple.js` rewrites each lesson's middle and end:
- One question for the whole lesson (`Q`).
- Together walks the same 3 steps as Watch me on one new text, one step at a time, and the finished steps stay on the screen (engine: `together.steps`).
- On your own (3) and Show what you know (2 + the make-it one) use the same question and the same move.

Fixed in the engine: the right answer could not be found when it held "&" (now found by `data-ok`).
Shared:
- Artifact: same link, new version.
- Drive v2 html: 1trhJX8MARjQLlwuRbXD252OICEVFeJtm.
- Drive v2 script: 1cgem4RtonMr17hpfbqYOOr8YvFrh2uW6.
- START HERE: an UPDATE line.

## v3 (2026-12-09): trimmed

HoS: "cut all unnecessary lines but don't leave the student without clear instructions".

What changed:
- Shorter labels: "Step 1 of 3", "1 of 3", "Get 3 in a row".
- A one-line "why" (`cut.js` WHY).
- No repeated frame on the "You got it" screen.
- Every practice question gets one short line telling the boy what to do (engine `DO` / `qline()`). It is skipped when the question already says tap, write or build.
- Every make-it question names exactly what to tap or write (`cut.js` MAKEQ).

All 18 lessons play to the end with no errors.

Where it is shared:
- The artifact (a new version).
- Drive v3 html: 1wn_IqHjo186CxlI8-yj3DGYL9RgezgH1
- Drive v3 script: 1DwL25QEhT1uW2fga3QwJX4ys7iDBjM0B
