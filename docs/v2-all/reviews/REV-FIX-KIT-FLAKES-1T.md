# REV-FIX-KIT-FLAKES-1T: PASSED (0 MUST, 0 SHOULD, 2 NIT)

Reviewer session_016N866reQwYaBYvAnTjJq5X (fresh: built, fixed and reviewed none of FIX-KIT-FLAKES), 2026-12-26 05:51 UTC.
Reviewed: `docs/v2-all/handoffs/fix-kit-flakes/1T-bonus-test-only.patch` at exact `4af851740` (`claude/confident-cray-hcs8o2`, builder session_01T4M7XnZTz6DF62uWZKaGGp), applied to candidate `25c62f989` (`claude/v2-core-candidate`): applies clean; changes only `tests/lib/bonustests.js` (+5). 1.0 app untouched.

## Read
- `src/OneBite.html:385` `tlQuiet()`: after a quiet lesson, quiet holds 15 s (`QZ.until`) on any screen but play, and is off on the Done screen of a non-quiet lesson; `quietSync` moves the `tl-quiet` body class on its own 250 ms timer (:401-403). `src/BonusOffer.html:35` `calmNow` reads that class; its tick is 500 ms (:152). So a Done screen opened while the class is still on can be read as quiet: the patch's account holds.
- The wait runs before EACH viewport pass (1366 and 390), until the class is off (20 s, else a named fail). Once `QZ.until` has passed and no quiet lesson is open, `tlQuiet()` stays false, so the class cannot be stale-on when the Done screen opens. Every card check after it is unchanged (no check weakened, no skip).

## Ran (my own probe `docs/v2-all/handoffs/rev-fix-kit-flakes-1t/rprobe.js`: the kid page as tests/run.js opens it, then quietmode.js + bonustests.page back to back, as core.js orders them, CPU 6x slower)
- **Before** (candidate as is), 8 passes: `tl-quiet` was ON at the start of the bonus pass **8 of 8** (the stale state the patch targets); the race itself did not fire in these 8 (bonus fails 0; the builder saw 2 in 16). Log `before.log`.
- **After** (patch), 9 passes (the 10th was cut by my 30-min background limit): bonus fails **0**. Log `after.log`.
- **Mutation** (`mutation.js`: quiet class forced on all the time): the pass does not hang and does not pass: 7 named fails incl. "bonus offer 390px: quiet time from the lesson before did not end in 20 s" plus the unchanged card checks. Log `mutation.log`.

## NIT
1. **Cost is ~30 s per bonus page() call, not "up to ~15 s":** both viewport passes wait (the 1366 pass also ends in quiet time): 32 s before, 62 s after, per call at 6x CPU. One call in kit part 2.
2. **Duplicate seat:** FIX-BONUS-QUIET-TEST (session_01T5wrco47A5hZZ6LhGnpp1T, lock at `25c62f989`, DEC26 04:06) is the same test-only fix for the same flake. COORD adopts one; this one passes.

## Limits
- The race is timing-bound; I did not see it fire before the patch in 8 passes, so the before/after evidence is the stale class (8/8 before) plus the code reading, not a before-fail count.
- quietmode.js itself failed a few times when looped right after a bonus pass (before: 3 fails in pass 3; after: 4 in pass 2, a solemn lesson check). That is a repeat-loop artifact of my probe (core.js runs quietmode once, before bonus), unchanged by this patch; not judged here.
- No real Chromebook; GitHub kit not run by me (test-only change).
No deploy.
