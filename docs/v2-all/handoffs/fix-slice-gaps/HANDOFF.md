# FIX-SLICE-GAPS (session_016N866vSEKwa5PjJEundMbN)

**Done:** exact `32154519e` on `claude/claim-fix-slice-gaps` (one commit on candidate `5219fab3d`); `FIX-SLICE-GAPS.patch` here (3 files) applies alone.

## Cause
`tools/v2-ladder.js` gave each lesson row the FIRST ladder rung whose page matched (`rungs.find`). The program puts two pages on two rungs (their key ends `#2`): Math `/g5-math/div6b.html` (G4 rung 121 and G5 rung 137 `#2`) and Reading `/reading/t0044.html` (G2 rungs 9 and 17). So `#2` had no row. In the G5-7 slice (rows cut by rung grade) the div6b row is G4, so a G5 boy skipped long division by 2 digits.

## Change
- `tools/v2-ladder.js`: one row per matching rung, the **same id** (approved and candidate). `src/V2Ladder.js` regenerated: V2_CANDIDATE 712 → 714 (+div6b `#2`, +t0044 `#2`); **V2_APPROVED byte-identical (51)**; `--check` current.
- `src/V2Give.js`: Give Work's lesson list drops a repeated id, so the page is listed once.

## Why the same id (not a new id)
Pay and the pass are kept per page (`V2Money` `'L:'+page`, `!st.passed`): a new id on the second rung would never get its pass, so the boy would be stuck there. With the same id: `done[id]` passes over the second rung if he did it on the first; if not, he gets it, and his pass moves him up from the rung he is on (`v2bMoveUp_` compares ids).

## Checks (local, on 32154519e)
`v2slice57` FAILS 0 (Math G5 gap gone; left: WORDS ws4, ws9, ws15); `v2signup` 0/14 ok; `v2money` 0/18; `v2giveserver` 0/9; `v2give` 0/12. `path.js` (real server code, made-up boy), slice "5,6,7" and all grades:
- G5 boy at div6a, not done div6b → div6b on `#2`;
- did it in G4 → ord6;
- pass at `#2` → his next is the same id → moves to ord6.

## Open
- Reading t0044 `#2` (both G2) gets a row too; same behaviour.
- A boy who did div6b in G4 is not paid or passed again for it in G5 (one per page, as now).
- Not deployed; COORD takes it in after a fresh review (REV-FIX-SLICE-GAPS).
