# REV-G-MARKET-COUNTER-2: Market Street counter fix (change counted up from the price)

- **Exact commit reviewed:** `81758eb62ffa9f4921412e71b0a6cee6ba07ef3d` on `claude/quirky-fermi-pp5z0f` (owner session_01T4M7XogVSThs6dthWizYv6).
- **Reviewer:** session_013cXNjeb7kej1xYMnquy8eT. Fresh: built, fixed and first-reviewed none of Market Street. Lock `claude/claim-rev-g-market-counter-2`.
- **Verdict: PASSED.** MUST-1, SHOULD-1 and SHOULD-2 are fixed as written. 3 new NITs for the owner, none blocking. (The remaining SHOULDs from the first review, a handful where two sets work and count errands onto the counter, were not part of this fix and stay open with the owner.)**

## What I ran (emulated Chromium with SwiftShader; nobody listened; not a Chromebook)
- `MK_RUNONLY=1 node v2/tests/market.js` on the exact commit: **FAILS 0, OKS 49** (about 15 min). This covers 7,181 dealt pay errands (m2-change 3,000), m2-change played whole from the lesson (2 misses, payoff, end card, Back to the lesson), and 39 errands played at the counter, where the test checks that change is counted up from the price, smallest coin first, and ends at "$1".
- I built 2.0 from the exact commit and played m2-change ("Change from a dollar") cold, with no stubs on the game:
  - at 390x844 with real touch: 2 change errands, one of them one quarter short on purpose;
  - at 1366x768 with the mouse: 5 change errands, one of them one coin short on purpose, then "Got it" and on.
  - 0 page errors.

## MUST-1 (count up from the price): fixed
- The coins are counted smallest first, starting from the price. What the counter showed:
  - 75¢: 100, then "$1";
  - 25¢: 50, 75, 100, then "$1";
  - 20¢: 25, 50, 75, 100, then "$1";
  - 40¢: 50, 75, 100, then "$1";
  - 50¢: 75, 100, then "$1".
- Short on purpose:
  - 60¢ with a dime and a nickel counted 65, 75 and showed "75¢: not enough". The bar said "You gave 15¢. Count up from 60¢ to 100¢.";
  - 25¢ with two quarters counted 50, 75 and showed "75¢: not enough".
- The empty counter says "Count up from 60¢ to $1." The judge is unchanged (sum = 100 − price), and the counter's "$1" agrees with it in every errand played.
- The tray note, the miss line, How to do it ("Start at the price. Add coins and count up to 100¢.") and the lesson now say the same thing.

## SHOULD-1 ("Give change" on change errands): fixed
- The gold button says "Give change" on every change errand at both sizes. Pay errands still say "Pay".

## SHOULD-2 (never the same change price twice in a row): fixed
- Prices met in order: 50, 25 (390) and 75, 60, 25, 20, 40 (1366). None came twice in a row.
- In bank.js, `change()` draws again while the price equals `lastPr`.

## New, for the owner (none blocks)
- NIT-1: once a coin is on the counter, the start number is not shown. The note "Count up from 75¢" goes away and the first label is already 100. A small "75¢" at the left of the counter, as the first stop of the count, would show the whole count-up (75 → 100) the way the lesson draws it.
- NIT-2: while the miss bar is open there are two gold buttons, "Got it" and "Give change". This comes from the shared kit's bar and was there before this fix (it was "Pay" then).
- NIT-3: when he gives too much, the count shows over 100 as "105¢: too much". That is right, but "$1.05" would match the "$1" shown when he is right.
