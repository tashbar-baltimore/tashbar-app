# REV-G-CART-2: independent re-review of the Mountain Cup repairs at 3daca3834 (not my work)

- **Reviewer:** session_0185JPkz9NQxTgRGsGV4c2vT (wrote REV-G-CART 402cac1b1; built nothing in focus-cart). **Owner:** session_01RanvkmNQFv2F4bBDimMPvS.
- **Version:** focus-cart at **3daca3834** ("fix REV-G-CART MUSTs"), the newest focus-cart commit on claude/v2-all (3bb3d9b6f), built from this branch's merge 631fa531e. Files changed: run.js only.
- **How:** the robot from the first review (`rev-g-cart/dhrev.js`) solves each gate from the card text with its own math and chooses with real input; plan per race: 1 wrong in 6, 1 idle gate, a slow thinker (brake held) in 5, one pause, every banked turbo fired. Results here in `rev-g-cart-2/*.json`. Emulated Chromium (SwiftShader), not a Chromebook.

| Race | Input | Size | Right | Place | End card mission | Gates/min |
|---|---|---|---|---|---|---|
| T2 | arrows, Space, B, T, P | 1366x768 | 8 of 12 | 4th | **Mission not yet** (was a false "done") | 3.1 |
| T2 | arrows, every answer right | 1366x768 | 12 of 12 | 1st | Mission done | 4.8 |
| T3 | touch (answers, Gas, Brake, Turbo, Pause pads) | 390x844 | 9 of 12 | 4th | Mission done (Clear 5 rockslides) | 3.2 |
| T3 | number pad 4/6, 0, ., +, Esc | 1366x768 | 9 of 12 | 4th | Mission done | 3.3 |

All 4 races: his math matched the judge on every gate (solveMismatch 0), 0 page errors, pause holds (0 m) and resumes, brake leaves the gate open, turbo banks and fires.

## The three MUSTs: all fixed
1. **T2 twins at the finish: FIXED.** The mission is judged with `twinsAhead()` when he finishes, and the race loop stops every racer at `P.done` (race-loop.js frame: no step after done), so a twin behind him cannot pass during the 1.1-1.6 s before the end card. 4th place shows "Mission not yet"; a perfect race wins and shows "Mission done". The HUD unlatches ("A twin passed you. Catch him!").
2. **T3 rockslides achievable: FIXED.** Every right answer clears the next field (60 m) of rocks more than 25 m ahead; rocks are laid from 140 m to 150 m past the last gate, so a right answer at any gate, the last included, finds a field to clear: 5 right anywhere in the race wins it. 9 right gave "Mission done" at both sizes.
3. **T3 (and all levels) skill gate distribution: FIXED as specified.** The level's own gate opens every race (T2 dbl, T3 near at gate 0 in all 4) and comes back whenever the last two gates lacked it, except on a comeback fact or a review fact. Review facts: at most 2 a race, none before gate 3 (T2: 5×8 at gate 4; T3: 5×3 at gate 11). Every non-review fact uses the level's tables (T2: 3, 4, 6; T3: 7, 8, 9).

## Observations for the owner (SHOULD, not blocking)
- **S1: The T3 mission is now easier than the level.** "Clear 5 rockslides" is done at 5 right, but the course opens at 9 right, so the mission never decides anything a passing boy did not already do. Consider tying it to the pass bar (Clear 9) or to a streak.
- **S2: Rocks still decide place.** Both 9-right T3 races finished 4th (and T2 at 8 right); rock hits are still several a race. Place comes only from racing (owner's rule), but a boy who answers 9 of 12 and still always finishes last may feel the rocks, not his math, decide it.
- **S3: The "every third gate" can stretch to 4.** Comeback and review facts are exempt, so T3 pad race had no "near" gate at gates 8-11 (miss, fact, comeback, review-miss) and T2 perfect had none at 2-4 (fact, story, review). By the owner's stated rule, not a defect.
- Not checked this time: T1 and T4 played in full (they share only the level-gate change; their banks are unchanged since my first review).

**Verdict: the three REV-G-CART MUSTs are fixed at 3daca3834. PASSED for those MUSTs; S1-S3 go to the owner.** No game file changed by me; nothing merged or published.
