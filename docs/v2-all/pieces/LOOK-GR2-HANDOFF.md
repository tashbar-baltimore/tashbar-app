# LOOK-GR2 handoff (seat LOOK-GR2, session_01T4M7XoqTvtjADYeCcEcA2m)

| Field | Value |
|---|---|
| Seat / session | LOOK-GR2 / session_01T4M7XoqTvtjADYeCcEcA2m (built none of the Grade 2 grammar lessons) |
| Lock branch | `claude/claim-look-gr2`; work branch `claude/beautiful-goldberg-aoxk6d`, merged into `claude/v2-all` after each step |
| Base commit | 928914ead |
| Ask (Meir) | every core lesson taught for real (model, coached step, fresh check alone), plain words, no filler; a person look at 1366 and 390 recorded |
| Files I own | `v2/app/grammar/g2-1.js` .. `g2-33.js` (data only), `docs/v2-gallery/reviews/look-gr2-1.json` |
| Not mine | `gr-unit.js` (GR-A), `stage/*` (CHIZUK / PAD-KEYS), `half.js` |

## Done
1. REV-GR2's open should-fix lines applied (rev-gr2-1.json): untaught words out ("action", "mark", "an exclamation mark" before lesson 3), g2-1 mixed item now checks this lesson's capital and period instead of an untaught question mark, g2-2 teaches turning a question back, g2-5 highlights the whole predicate, g2-7 big step no longer gives the answer, g2-8 z example and no rare 'ax', g2-9 'teacher' not 'rebbe' and why Abba/Zeidy get capitals, g2-12 every "tap every owner" has two owners, g2-13 no "some books skip the comma", g2-17 no defensible second answer (talks/opens/holds for tomorrow), g2-21 more contractions named, g2-23 sentence card, g2-26 adjective after is only, four not some, g2-28 hook title, g2-31 no untaught 'its', fragments named, g2-33 no "Is is" / "And and" stutter.
2. Checks: MISTAKES (mistakes.js) 33 lessons 0 found; choices.js 0; hint-answer 0; tworight was 9 fails in g2-13 (a list of names in another order marked wrong) -> 0 (alt2 lists every order).

## Status: DONE 2026-12-23 (33/33 on the ledger). Next step was:
Robot play of all 33 at 1366 and 390 (G2ONLY run, G2SHOTS contact sheets), look at the sheets, fix, then `look.js add` one record per lesson and `passes.py && ledger.js`.

## Waiting on
Nothing. A person's (Meir/Dot) look still follows; my look is a Claude look.
