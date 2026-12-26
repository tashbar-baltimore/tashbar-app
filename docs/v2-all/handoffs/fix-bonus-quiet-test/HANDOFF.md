# FIX-BONUS-QUIET-TEST (session_01T5wrco47A5hZZ6LhGnpp1T)

Kit line: 'bonus offer 390px: finishing a lesson must show exactly one offer card (got 0; ... body:["tl-quiet"] ...)'
(FIX-KIT-FLAKES part 1). Its first fix was a line in the 1.0 page (src/BonusOffer.html: OB.quietSync() before the check); COORD did not
take it (1.0 stays unchanged) and asked for a test-side fix. Branch `claude/fix-bonus-quiet-test` on candidate `25c62f989`.

## Cause (read in the code)
OneBite keeps quiet mode for 15 s after a quiet lesson (`QZ.until`; `tlQuiet()` is true on the hub until then) and syncs
`body.tl-quiet` every 250 ms. core.js runs quietmode.js right before this check. On a slow runner the 390 pass "finished" its lesson
while the class was still on, so BonusOffer (correctly: no pop-up in quiet mode) offered nothing.

## Fix (test only: tests/lib/bonustests.js, +6 -1)
Before each "he finishes a lesson and a card must come" step, the test waits on the hub until quiet mode is over (at most 20 s) and
lets OneBite sync the class. No check removed or loosened: the card, its buttons, its amount and every other step are checked as before.
A real boy's next lesson comes minutes after a quiet one.

## Probe `bq-probe.js`
The 1.0 boy page as run.js opens it (B.kid() + run.js's own FAKE server), then quietmode.js and bonustests.page back to back, N rounds
on one page, CPU slowed 4x. BQ_LIB=<path> runs another copy of bonustests.js (the original, for "before").
FORCE=1 puts a quiet lesson's Done on screen and goes back to the hub just before the check (OneBite's own 15 s linger starts).
| run | original test | with the fix |
| --- | --- | --- |
| 12 rounds, CPU 4x slower, two probes side by side | 0 of 12 failed | 0 of 12 failed |
| 12 rounds, FORCE=1 (quiet lingering) | 0 of 12 failed | 0 of 12 failed |
**Not reproduced here**, so this is a guard from reading the code, not a proven fix (same standing as COORD's DESK-PATH guard).
Why so rare here: BonusOffer looks every 500 ms and, after the test's reset(), also waits for its offer data (reloaded every 4 s),
so the 250 ms class sync usually wins; on CI the class was still on (the failure's own 'why' lists body tl-quiet).
What is proven: with quiet lingering the fixed test waits (up to 15 s) and then passes; with no quiet it adds no wait; no new failure.

## Next
REV-FIX-BONUS-QUIET-TEST FREE (a fresh reviewer: read the 6 lines, run bq-probe.js). Then COORD takes `tests/lib/bonustests.js`
from `claude/fix-bonus-quiet-test` (test only; src/ and 1.0 unchanged).
