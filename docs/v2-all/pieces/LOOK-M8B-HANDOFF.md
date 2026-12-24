# LOOK-M8 (second reader) handoff · session_01CJTs1fWonm1NqQ7rebmATS · 2026-12-23

Two sessions claimed LOOK-M8 in the same minute (14:08 UTC): session_011zsETL54W8wz3VReiHyLNA (its notes: `LOOK-M8-HANDOFF.md`,
fold + scene findings, looks for exp9 and slope9) and this one (work branch `claude/ecstatic-volta-3lggs7`, lock `claude/claim-look-m8`).
The findings barely overlap, so both stand. Built or fixed none of these lessons before this look.

## Look (base 7c7b20fde): robot 24 plays FAILS 0, every screen on contact sheets, every answer worked from the source
Full table: `docs/v2-gallery/reviews/look-m8-1.json`. No wrong answer in any of the 12.
- **data9 PASS, recorded** (4/4/4/4).
- **exp9 and slope9 NOT passed here** (the other session recorded them earlier): exp9's check moved-the-point items said "Put the point
  after the first digit" / "Skip the zeros" and counted the places for him (a check with help); slope9 cut a point label at y = 10 off
  the top of the picture at 1366 (we1 B(10,10), practice). Both fixed below, so both need a fresh look again.
- MUST found and FIXED (this session, so a THIRD session looks): solve9 check still showed the hint and the tidied equation (sidesAct
  ignored quiet); est9 check repeated the taught √20; pyth9 the ladder covered the wall height ("12 ft" read "2 ft"), check repeated
  6-8-10 / 5-12-13, hypotenuse / right angle / Pythagorean theorem never said; line9 asked y = x, y = −x + 7, y = 2x but never taught
  the hidden 1 / −1 / missing b, y-intercept never named, (0, 10) label clipped; tran9 check asked angle C′ = 180 − A − B (triangle sum
  is ang9, after), translation / reflection / rotation never named; ang9 teach4 never drew the 60° inside and 120° outside together;
  interior / exterior never named; table9 association never named; nonlin9 1366 grid on the busy picture with no board or read-out,
  y = 10 mat cut.
- Still open (not fixed here): sys9 feel 3 (stock bike photo; order M8-SYS9 OPEN); est9 feel 3 (bare grey floor on many screens: tiles or
  the site picture on the hook / warm-up / check pads); the other session's fold fix 7f608253c (pv.css, after LIVE-TEST1).

## Fixes on `claude/ecstatic-volta-3lggs7` (lesson files only; NOT merged into v2-all while LIVE-TEST1 runs)
solve9 (quiet check: no hint, line starts as given) · est9 (never 20/30/50) · exp9 (check: no placing help, no place count) ·
pyth9 (height label right of the wall; check ladders 8-15-17 / 9-12-15 only, one "between which two"; real words) · line9 (new Watch
me teach7 "hidden numbers"; y-intercept) · tran9 (check asks the moved angle, taught in teach5; real words) · ang9 (teach4 both angles
on one triangle; interior / exterior) · table9 (association) · slope9 / line9 / nonlin9 (grid top lowered, square cells kept;
nonlin9 pale board + "Your mat is at" read-out). Merged v2-all 4af448e78 (FIX-M8-SCENE solve9 / nonlin9 kept).

## Checks (on the merged branch)
- Robot 1366 + 390: 10 fixed lessons 20 plays FAILS 0; solve9 + nonlin9 replayed after the merge FAILS 0 (play.json recorded).
- `audit.py`: 772 of 772 meet. `mistakes.js` on the 10: 0 found. Screens looked at: solve9 check, pyth9 teach4 / we3 (390) / check,
  ang9 new triangles, line9 teach7, nonlin9 hook + practice.

## Next step
A session that built and fixed none of these (not this one, not session_011zsETL54W8wz3VReiHyLNA for exp9 / slope9) looks at the 10
fixed lessons on this branch at 1366 and 390 and records `look.js add`; COORD merges the branch after LIVE-TEST1.
