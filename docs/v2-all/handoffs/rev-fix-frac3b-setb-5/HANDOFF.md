# REV-FIX-FRAC3B-SETB-5 — fresh re-check of FIX-FRAC3B-SETB r5 (session_01T5wrco47A5hZZ6LhGnpp1T)

Reviewed `v2/app/g3-math/frac3b.js` at exact `a53f0371c` (claude/quirky-fermi-pp5z0f, builder session_01T4M7XogVSThs6dthWizYv6)
against REV-FIX-FRAC3B-SETB-4's MUST. Taken under the two-hour rule as the builder's 03:16 row offered; I built and reviewed none of frac3b.

## Important for COORD
The candidate (`de78e9bcf`) still has frac3b.js from before r2; `FRAC3B-SETB-R5.patch` does NOT apply to it. Take the WHOLE file
`git show a53f0371c:v2/app/g3-math/frac3b.js` (r2-r5). It uses only stage features the candidate's newer pv.js has (PV._shown,
window.__ai, PV.check with a set function). This review tested exactly that: branch `claude/rev-fix-frac3b-setb-5` = candidate + that file.

## How
Read the r5 diff (we2 names its pair; costs 100 / 30 / 50 / +5 / +15 / +300). Played the whole lesson 12 times on the candidate + file
with REV-4's real-input driver (copied as `frplay5.cjs`, + a JSON dump): 6 at 1366 (mouse + keyboard), 6 at 390 (touch), every set-A and
set-B question missed, Learn it again, set C right, then on to The Bakery. My own analyzer `fran5.py` (not the builder's).

## Results (12 loads, `loads-12.txt`)
- REV-4 MUST: C asks what the reteach worked out (incl. we2 1/2 = 3/6): **0**. C identical to a reteach question: **0**.
- Same answer twice in a set: A 0, B 0, C 0. More than 2 halves in a set: 0. C repeats B: 0. B repeats A: 0. Page errors: 0.
- Known cost (builder's own note): C asks a set-A question again in 8 of 72 (builder 6 of 72). Set A came before the practice and set B.

## Verdict: PASSED (0 MUST, 0 SHOULD, 2 NIT)
- NIT-1: the C-repeats-A cost above (accepted trade-off of a 13-fact pool).
- NIT-2 (not this fix): the reteach itself asks 2/3 = 4/6 twice (teach2, then we4) in 12 of 12 loads.
- REV-4's SHOULD (set A Q6 = 1/2 in 6, which we2 worked out) is kept on purpose with a probe reason; I agree it is the smaller cost.
