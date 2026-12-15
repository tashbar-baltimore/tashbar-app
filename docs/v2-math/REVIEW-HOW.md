# How a 2.0 Math lesson becomes "PREVIEW READY"

From docs/review-room/STOP-THE-FAILS.md (Head of School, 15 Dec 2026: "how do we stop these fails from happening"), applied to the 2.0 math lessons.

**Only the checks can say ready.** Nobody types "ready". `node v2/tests/math-status.js` works it out for every lesson and writes `STATUS.json` and `STATUS.md`. The look page shows each lesson's label from `STATUS.json`.

A lesson is ready only when all three are true, on its **current version** (the hash of its .js and .html in `STATUS.json`):

1. **The test kit passes:** 0 FAILs at 1366x768 (all right) and 390x844 (answers missed on purpose). That also counts as "played start to finish at both sizes".
2. **A fresh reviewer scored it:** a session that did not write the lesson, on the same version. There is a line in `REVIEWS.json`, every score is 3 or more, there are no wrong answers, and `proofCheck` says yes for every question.
3. **The right answer is not a giveaway:** in at most a third of the multiple-choice questions is the right answer the longest choice.

If the engine (`pv.js`, `pv.css`, the stage) changes, every lesson goes back to draft until `math-status.js` runs again.

## The reviewer's line in `REVIEWS.json`

```json
"g3-math/frac3e": {
  "version": "<the version from STATUS.json>",
  "by": "<session or person>", "wroteIt": false, "date": "2026-12-15",
  "scores": { "1 skill stated": 4, "2 builds on": 4, "3 proven order": 4, "4 every tap thinks": 4, "5 words a weak reader gets": 4,
              "6 How to do it": 4, "7 right answers": 5, "8 pictures": 3, "9 frum, warm, kosher": 5 },
  "wrongAnswers": 0,
  "proofCheck": [ { "q": "teach1 … check 6, one line per question kind", "yes": true } ],
  "mustFix": []
}
```

- **proofCheck:** for every question kind in the lesson, ask "Does the 'How to do it' (why) line alone show that the answer is right?" One "no" keeps the lesson a draft, and the fix is a mustFix.
- The reviewer plays the lesson and reads its .js file. The reviewer does not change it; the builder fixes the lesson and asks again (a new version needs a new review).

## When to run math-status.js
- After any change to the engine, the test or these rules, and before every look-page republish.
- To check one lesson: `MATH_ONLY=g3-math/frac3e node v2/tests/math-status.js`.
