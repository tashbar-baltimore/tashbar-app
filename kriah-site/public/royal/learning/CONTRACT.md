# Lane B data contract for A's continuous reading adventure (blueprint 2026-12-24, items 1-3)

What A's reading run (the "fluency arcade" style mission) sends, so that B's records, skill map, precision view and chazara read
it exactly, with nothing scored twice. Everything below already works with `records.js` `rj-records-3`; new are `attemptId` (one per
grown-up press, A defines it) and the optional `run`. B checks it with `tests/precision.test.js`.

## One event per scored read, per skill
`RoyalRecords.add(R, ev)` with the fields records.js requires:
`syntheticReaderKey, skillId, itemId, mode, aidUsed, verifiedBy, result, version, at` (+ `attemptId` for every scored read, and optional `itemSkills`, `confusedWith`, `run`).

| Field | In a reading run |
|---|---|
| `mode` | `read` only for a sign or word he says aloud; `recognize` for any tap, drag or flight; never `read` from a key he presses himself |
| `verifiedBy` | `adult` only from the grown-up strip (Right / Not yet, keys R and N; an adult-proctor Space shortcut only with the proctor role visibly on); otherwise `none` |
| `aidUsed` | `true` when the grown-up or the page said it first, showed the picture peg, or it is the reteach after a miss |
| `result` | `right` or `notyet`; no timer, no speed in the result; idle time never makes an event |
| `itemId` | `arcade:<what he read>#<k>` for the k-th sign of a run item (records keys it to the sign itself); `again:<same>` for the fresh retry right after a Not yet; `repair:<same>` for the reteach (with `aidUsed: true`) |
| `itemSkills` | every skill of a word, when the item has 2 or more (records pins a Not yet on the newest sign; the others count as context) |
| `confusedWith` | only when the grown-up marks what he said instead (a skill id, e.g. `L:כּ` for Beis read as Kaf); never inferred by the page |
| `attemptId` | **one id per grown-up press (R or N), the same on every skill event of that press, kept across a reload** (A defines it; Dot a1b37efe, COORD 034e5918). records.js counts an `attemptId` + skill once (a resend after a reload is ignored); the reading rate and any world movement count presses by this id, never per skill |
| `run` | the same id for every read of one continuous run (A: `run-<lesson id>-<time>`); B shows a reading rate only for a run with 5+ timed unaided reads, and never grades speed |
| `activeMs` | **A's explicit active reading time of one unaided press** (A d566b57f3, Dot bbca72b8): from the sign showing to the press, the clock stopped while the page is hidden or a grown-up panel is open; the same number on every skill event of the press. Left out on help (`repair:`, `aidUsed`) and when the time is over 60 s (a pause). B never uses wall time between presses |
| `at` | the moment the grown-up scored it (ISO) |

## What B derives (A shows it, never recomputes it)
- `RoyalRecords.summary` / `RoyalSkillMap.html`: status per skill (unknown, learning, guided, independent, retained), due checks.
- `RoyalPrecision.view(R, {lesson, today})` / `.html`: unaided attempted and right, first-try accuracy (the first unaided read of a
  sign that day; `again:` and `repair:` are never first tries), help kept apart, recurring trouble by type (letter, final form, dagesh,
  look-alike letters, nekudah, blending, shva, rule, phrase, pasuk; dagesh and look-alike only from a marked `confusedWith`), the lesson
  that teaches each trouble skill and a next item from the course, week-by-week growth, reading rate per run, "no evidence yet".
- **One physical read = one oral verdict = one press (`attemptId`).** Headline totals and weeks count reads; the per-skill rows count
  skill observations (one word with L + N + B skills = 1 read, 3 observations), returned apart as `observations`.
- **Reading rate: the one rate** (A shows none of its own): valid reads = unaided presses in a run with a numeric `activeMs` over 0
  and at most 60 s; Not yet reads count (right is shown beside); help, a skipped sign (no event; records refuses any other result) and
  an untimed press do not. Rate = valid reads / their summed `activeMs`. Fewer than 5 valid reads: not applicable.
- `RoyalReview.plan(R, today, lesson)`: chazara at the start of a chapter: the exact missed sign from the next day on (never the same
  day), spaced checks after 1, 3, 7, 14 days, never what today's lesson teaches.

## Resume and interruption
A keeps the run id and the step on every scored read (it already saves on every attempt). On reopen the run continues with the same
`run` id; a Right pressed just before closing is not asked again. B's tests replay the log, so a resumed run counts exactly once.

## The listener (research only, item 3)
`RoyalListener` (listener.js) is a verdict adapter for later research. Today no machine verdict reaches the records: a `shadow`
verdict with sound-level evidence is routed to research only; an uncertain one, or one with no evidence or no valid 0-1 confidence, goes to the grown-up, and only the grown-up's own verdict becomes an event. A
consonant-only match can never pass a nekudah, dagesh, final form, blend or rule. The havara profile is chosen by an authorized grown-up.
No microphone, audio, upload, provider or storage is involved; the benchmark runs on made-up text fixtures.
