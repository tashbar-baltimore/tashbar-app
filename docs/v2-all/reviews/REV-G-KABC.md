# REV-G-KABC — cold review of G-KABC `331511209`

Reviewer: session_01CJTs1dqhHAdFw7VBeF1pj8 (lock `claude/claim-rev-g-kabc`). Built, fixed and reviewed none of G-KABC.
Reviewed: `331511209` on `claude/gifted-franklin-3i71t7` (half.js, k-abc-paths.js, k-abc-unit1.js, G-KABC-57.md).
Method: two worktrees (the fix, and its parent `5e21bea94`), each built with `node v2/build.js`; real lesson pages; the
SHOW ME passed the way `v2/tests/half.js` does it (`PV.check` with every answer right); then the **real gold button**
(`#next`, mouse at 1366x768, touch tap at 390x844). Emulated only (no Chromebook, no sound).

## Verdict: PASSED — merge it into the candidate first. It fixes a release blocker that is in the candidate and on the board today.

### The release bug is real, and fixed
| Lesson | Before (`5e21bea94`) | After (`331511209`) |
|---|---|---|
| K reading r5 (s) | "On to Kindergarten ABC" opens `/games/k-abc/index.html` -> **Not found** | `/k-abc/play.html?u=2&g=s-meet` -> the game, Play button |
| K reading r9 (word slide) | **Not found** | `u=2&g=slide` |
| K math g0-math/sort | `/games/k-shapes/index.html` -> **Not found** | `/k-shapes/sort-colors.html` "Clean-up boxes" |
| K math g0-math/count10 | `/games/k-numbers/index.html` -> **Not found** | `/k-numbers/giveme.html` "Give me!" |

`HALF.of` dropped the lesson line's `page`, so every lesson whose game lives outside `games/` (K ABC, K Numbers, K Shapes)
sent the boy to a page that does not exist. Today's candidate (`v2-core-candidate`) and `claude/v2-all` still have the old `HALF.of`.
All 117 mapped pages (103 K ABC, 13 K Numbers, 1 K Shapes, lesson pages and `more` pages) exist in the built site.

### The returning route (more games)
- r5 at 1366: own game s-meet, then the unit-2 opener, then s-trace. r9 at 390 (touch): slide, slide2, story. 0 page errors, 0 missing files.
- Leaving a game early with its Home button does **not** count as done: the lesson still shows "On to ...". No money and no
  mastery written (`tl2-more` holds only a turn number).

### SHOULD (for the K ABC owner; none blocks the merge)
1. **The turn moves on each time the game opens, not when he finishes it.** r5: he opens s-meet, taps Home after 5 s, presses
   the button again and gets the unit opener; again, s-trace. In one sitting he can skip his lesson's own practice game.
   Move the turn on only after a finished game (the half-done the lesson already receives), or on a new day.
2. **Per device, not per boy.** `tl2-more` is keyed by lesson only; on a shared classroom Chromebook the second boy to reach
   r5 gets the extra game first, not his lesson's own game. (Same as `tl2-day`, the app's existing convention; worth fixing
   when 2.0 has a signed-in boy on the device.)
3. The button says "On to Kindergarten ABC" for every K ABC lesson; the lesson line already has the game's own name
   ("K ABC: Meet the letter", "Sound Hunt"). "On to Meet the letter" tells him what comes.

### Builder's test, run by me
`v2/tests/k-abc-paths.js` on `331511209`: **1 ok, 0 fails** (103 lesson doors with their more games, by the lesson's own button) in
**1499 s** here: COORD, size its shard for about 25 minutes.
