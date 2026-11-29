# New Lessons board, Round 2 (HoS 2026-11-29)

> **PAUSED (HoS 2026-11-29).** Claim nothing yet. Every row below says PAUSED until the HoS approves the two sample units; then one pull request removes this line, sets the rows to OPEN and removes the notice at the top of CLAUDE.md.

**What the HoS asked for:** rich, colorful, informative visuals; real teaching methods ("deeply educational, deeply special education"); "no repetition, no routine, not so much judging; boys learning and producing: building, explaining, solving; constant variety; every screen should look different." The rules are in `DESIGN.md`, "Round 2"; the prompt every session runs is in `PROMPTS.md`, "Master prompt". Round 1's board is kept in `BOARD-ROUND1.md`.

**One row = one unit:** one subject area at one grade (for example `MATH.PV.L03` = Grade 2 place value). The quality gate checks variety across exactly these lessons, so one builder owns the whole unit. "Round 1" = how many of its lessons were built in Round 1; they are redone by the Round 2 rules (UPGRADE).

**Order:** Grade 2 first, then Grades 3 to 8, then the young levels (K, Grade 1: bridges for older boys; K–1 boys play the K–1 games), and Kodesh last.

## How to claim a row (instant, safe when 20 sessions start at once)
1. `git fetch origin`. Take the first row, top to bottom, whose status is OPEN.
2. **Lock it:** `git commit --allow-empty -m "claim <row> <your session link>"` on top of `origin/main`, then `git push origin HEAD:refs/heads/claude/claim-<row>`. If the push is **rejected**, another session holds the row: take the next OPEN row and try again. A push that works means the row is yours.
3. Then open a pull request titled `New Lessons claim: <row>` that changes only your row here (TAKEN, your session link, UTC time, "planning"). Batch titles: `New Lessons <row> batch <n>: ...` (the row guard check fails a batch from anyone who does not hold the row).
4. **Stale (3 hours with no commit on the row's branches, no pull request, no row update):** the row may be taken over. Fetch `claude/claim-<row>`, add an empty commit "takeover <row> <your session link>", push it (a plain push; if it is rejected, someone else took it first). Carry on from the row's branches and its `HANDOFF.md`.

## Rows
| Row | Grade | Unit (lessons) | Lessons | Round 1 | Status | Owner (session link) | Last update (UTC) | Where I am / pull requests |
|---|---|---|---|---|---|---|---|---|
| G2-MATH.GEO | 2 | MATH.GEO.L03 | 1 | 0 | PAUSED | | | |
| G2-MATH.MEAS | 2 | MATH.MEAS.L03 | 4 | 0 | PAUSED | | | |
| G2-MATH.NUM | 2 | MATH.NUM.L03 | 2 | 0 | PAUSED | | | |
| G2-MATH.OPS | 2 | MATH.OPS.L03 | 6 | 6 of 6 (UPGRADE) | PAUSED | | | |
| G2-MATH.PV | 2 | MATH.PV.L03 | 4 | 4 of 4 (UPGRADE) | SAMPLE (built by the HoS session; copy its quality) | | | |
| G2-MATH.STAT | 2 | MATH.STAT.L03 | 1 | 0 | PAUSED | | | |
| G2-READ.COMP | 2 | READ.COMP.L03 | 6 | 0 | SAMPLE (built by the HoS session; copy its quality) | | | |
| G2-READ.FLU | 2 | READ.FLU.L03 | 20 | 0 | PAUSED | | | |
| G2-READ.LIT | 2 | READ.LIT.L03 | 1 | 0 | PAUSED | | | |
| G2-READ.LV | 2 | READ.LV.L03 | 6 | 0 | PAUSED | | | |
| G2-READ.PHON | 2 | READ.PHON.L03 | 18 | 0 | PAUSED | | | |
| G2-READ.VOC | 2 | READ.VOC.L03 | 6 | 0 | PAUSED | | | |
| G2-LANG.GRAM | 2 | LANG.GRAM.L03 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G2-LANG.MECH | 2 | LANG.MECH.L03 | 2 | 0 | PAUSED | | | |
| G2-LANG.SENT | 2 | LANG.SENT.L03 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G2-LANG.USE | 2 | LANG.USE.L03 | 1 | 0 | PAUSED | | | |
| G2-WRIT.ESSAY | 2 | WRIT.ESSAY.L03 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G2-WRIT.HAND | 2 | WRIT.HAND.L03 | 1 | 0 | PAUSED | | | |
| G2-WRIT.PARA | 2 | WRIT.PARA.L03 | 5 | 5 of 5 (UPGRADE) | PAUSED | | | |
| G2-WRIT.RES | 2 | WRIT.RES.L03 | 2 | 2 of 2 (UPGRADE) | PAUSED | | | |
| G2-WRIT.SENT | 2 | WRIT.SENT.L03 | 1 | 0 | PAUSED | | | |
| G3-MATH.ALG | 3 | MATH.ALG.L04 | 1 | 0 | PAUSED | | | |
| G3-MATH.FRAC | 3 | MATH.FRAC.L04 | 5 | 0 | PAUSED | | | |
| G3-MATH.GEO | 3 | MATH.GEO.L04 | 1 | 0 | PAUSED | | | |
| G3-MATH.MEAS | 3 | MATH.MEAS.L04 | 5 | 0 | PAUSED | | | |
| G3-MATH.OPS | 3 | MATH.OPS.L04 | 9 | 0 | PAUSED | | | |
| G3-MATH.PV | 3 | MATH.PV.L04 | 1 | 0 | PAUSED | | | |
| G3-MATH.STAT | 3 | MATH.STAT.L04 | 1 | 0 | PAUSED | | | |
| G3-READ.COMP | 3 | READ.COMP.L04 | 1 | 0 | PAUSED | | | |
| G3-READ.FLU | 3 | READ.FLU.L04 | 2 | 0 | PAUSED | | | |
| G3-READ.LIT | 3 | READ.LIT.L04 | 1 | 0 | PAUSED | | | |
| G3-READ.VOC | 3 | READ.VOC.L04 | 4 | 0 | PAUSED | | | |
| G3-LANG.GRAM | 3 | LANG.GRAM.L04 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G3-LANG.MECH | 3 | LANG.MECH.L04 | 3 | 0 | PAUSED | | | |
| G3-LANG.SENT | 3 | LANG.SENT.L04 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G3-LANG.USE | 3 | LANG.USE.L04 | 1 | 0 | PAUSED | | | |
| G3-WRIT.ESSAY | 3 | WRIT.ESSAY.L04 | 6 | 6 of 6 (UPGRADE) | PAUSED | | | |
| G3-WRIT.PARA | 3 | WRIT.PARA.L04 | 16 | 16 of 16 (UPGRADE) | PAUSED | | | |
| G3-WRIT.RES | 3 | WRIT.RES.L04 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G4-MATH.ALG | 4 | MATH.ALG.L05 | 1 | 1 of 1 (UPGRADE) | PAUSED | | | |
| G4-MATH.FRAC | 4 | MATH.FRAC.L05 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G4-MATH.GEO | 4 | MATH.GEO.L05 | 1 | 1 of 1 (UPGRADE) | PAUSED | | | |
| G4-MATH.MEAS | 4 | MATH.MEAS.L05 | 2 | 2 of 2 (UPGRADE) | PAUSED | | | |
| G4-MATH.NUM | 4 | MATH.NUM.L05 | 1 | 1 of 1 (UPGRADE) | PAUSED | | | |
| G4-MATH.OPS | 4 | MATH.OPS.L05 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G4-MATH.PV | 4 | MATH.PV.L05 | 2 | 2 of 2 (UPGRADE) | PAUSED | | | |
| G4-MATH.STAT | 4 | MATH.STAT.L05 | 1 | 1 of 1 (UPGRADE) | PAUSED | | | |
| G4-READ.COMP | 4 | READ.COMP.L05 | 21 | 12 of 21 (UPGRADE) | PAUSED | | | |
| G4-READ.FLU | 4 | READ.FLU.L05 | 23 | 3 of 23 (UPGRADE) | PAUSED | | | |
| G4-READ.LIT | 4 | READ.LIT.L05 | 16 | 4 of 16 (UPGRADE) | PAUSED | | | |
| G4-READ.VOC | 4 | READ.VOC.L05 | 7 | 0 | PAUSED | | | |
| G4-LANG.GRAM | 4 | LANG.GRAM.L05 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G4-LANG.MECH | 4 | LANG.MECH.L05 | 2 | 0 | PAUSED | | | |
| G4-LANG.SENT | 4 | LANG.SENT.L05 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G4-LANG.USE | 4 | LANG.USE.L05 | 3 | 2 of 3 (UPGRADE) | PAUSED | | | |
| G4-WRIT.ESSAY | 4 | WRIT.ESSAY.L05 | 7 | 1 of 7 (UPGRADE) | PAUSED | | | |
| G4-WRIT.PARA | 4 | WRIT.PARA.L05 | 16 | 9 of 16 (UPGRADE) | PAUSED | | | |
| G4-WRIT.RES | 4 | WRIT.RES.L05 | 3 | 0 | PAUSED | | | |
| G4-SS.GEO | 4 | SS.GEO.L05 | 2 | 2 of 2 (UPGRADE) | PAUSED | | | |
| G4-SS.HIST | 4 | SS.HIST.L05 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G4-SS.JHIST | 4 | SS.JHIST.L05 | 1 | 1 of 1 (UPGRADE) | PAUSED | | | |
| G4-SCI.SKY | 4 | SCI.SKY.L05 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G5-READ.COMP | 5 | READ.COMP.L06 | 13 | 4 of 13 (UPGRADE) | PAUSED | | | |
| G5-READ.FLU | 5 | READ.FLU.L06 | 24 | 2 of 24 (UPGRADE) | PAUSED | | | |
| G5-READ.LIT | 5 | READ.LIT.L06 | 25 | 16 of 25 (UPGRADE) | PAUSED | | | |
| G5-READ.VOC | 5 | READ.VOC.L06 | 5 | 5 of 5 (UPGRADE) | PAUSED | | | |
| G5-LANG.GRAM | 5 | LANG.GRAM.L06 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G5-LANG.MECH | 5 | LANG.MECH.L06 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G5-LANG.SENT | 5 | LANG.SENT.L06 | 3 | 3 of 3 (UPGRADE) | PAUSED | | | |
| G5-WRIT.ESSAY | 5 | WRIT.ESSAY.L06 | 9 | 3 of 9 (UPGRADE) | PAUSED | | | |
| G5-WRIT.PARA | 5 | WRIT.PARA.L06 | 12 | 1 of 12 (UPGRADE) | PAUSED | | | |
| G5-WRIT.RES | 5 | WRIT.RES.L06 | 3 | 0 | PAUSED | | | |
| G5-SS.CIV | 5 | SS.CIV.L06 | 2 | 0 | PAUSED | | | |
| G5-SS.HIST | 5 | SS.HIST.L06 | 3 | 0 | PAUSED | | | |
| G5-SS.JHIST | 5 | SS.JHIST.L06 | 2 | 0 | PAUSED | | | |
| G5-SCI.LAND | 5 | SCI.LAND.L06 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G6-READ.COMP | 6 | READ.COMP.L07 | 5 | 0 | PAUSED | | | |
| G6-READ.FLU | 6 | READ.FLU.L07 | 1 | 0 | PAUSED | | | |
| G6-READ.LIT | 6 | READ.LIT.L07 | 4 | 0 | PAUSED | | | |
| G6-READ.VOC | 6 | READ.VOC.L07 | 8 | 7 of 8 (UPGRADE) | PAUSED | | | |
| G6-LANG.GRAM | 6 | LANG.GRAM.L07 | 3 | 0 | PAUSED | | | |
| G6-LANG.MECH | 6 | LANG.MECH.L07 | 2 | 0 | PAUSED | | | |
| G6-LANG.SENT | 6 | LANG.SENT.L07 | 2 | 0 | PAUSED | | | |
| G6-LANG.USE | 6 | LANG.USE.L07 | 2 | 0 | PAUSED | | | |
| G6-WRIT.ESSAY | 6 | WRIT.ESSAY.L07 | 7 | 5 of 7 (UPGRADE) | PAUSED | | | |
| G6-WRIT.PARA | 6 | WRIT.PARA.L07 | 10 | 8 of 10 (UPGRADE) | PAUSED | | | |
| G6-WRIT.RES | 6 | WRIT.RES.L07 | 4 | 0 | PAUSED | | | |
| G6-SS.GEO | 6 | SS.GEO.L07 | 1 | 1 of 1 (UPGRADE) | PAUSED | | | |
| G6-SS.HIST | 6 | SS.HIST.L07 | 4 | 4 of 4 (UPGRADE) | PAUSED | | | |
| G6-SS.JHIST | 6 | SS.JHIST.L07 | 1 | 1 of 1 (UPGRADE) | PAUSED | | | |
| G6-SCI.LAND | 6 | SCI.LAND.L07 | 4 | 0 | PAUSED | | | |
| G7-READ.COMP | 7 | READ.COMP.L08 | 11 | 10 of 11 (UPGRADE) | PAUSED | | | |
| G7-READ.LIT | 7 | READ.LIT.L08 | 5 | 4 of 5 (UPGRADE) | PAUSED | | | |
| G7-READ.VOC | 7 | READ.VOC.L08 | 8 | 6 of 8 (UPGRADE) | PAUSED | | | |
| G7-LANG.GRAM | 7 | LANG.GRAM.L08 | 3 | 0 | PAUSED | | | |
| G7-LANG.MECH | 7 | LANG.MECH.L08 | 2 | 0 | PAUSED | | | |
| G7-LANG.SENT | 7 | LANG.SENT.L08 | 2 | 0 | PAUSED | | | |
| G7-LANG.USE | 7 | LANG.USE.L08 | 1 | 0 | PAUSED | | | |
| G7-WRIT.ESSAY | 7 | WRIT.ESSAY.L08 | 5 | 2 of 5 (UPGRADE) | PAUSED | | | |
| G7-WRIT.PARA | 7 | WRIT.PARA.L08 | 11 | 10 of 11 (UPGRADE) | PAUSED | | | |
| G7-WRIT.RES | 7 | WRIT.RES.L08 | 4 | 0 | PAUSED | | | |
| G7-SS.HIST | 7 | SS.HIST.L08 | 3 | 0 | PAUSED | | | |
| G7-SS.JHIST | 7 | SS.JHIST.L08 | 3 | 0 | PAUSED | | | |
| G7-SCI.PLANT | 7 | SCI.PLANT.L08 | 4 | 0 | PAUSED | | | |
| G8-MATH.ALG | 8 | MATH.ALG.L09 | 1 | 0 | PAUSED | | | |
| G8-MATH.FUNC | 8 | MATH.FUNC.L09 | 1 | 0 | PAUSED | | | |
| G8-MATH.GEO | 8 | MATH.GEO.L09 | 4 | 0 | PAUSED | | | |
| G8-MATH.NUM | 8 | MATH.NUM.L09 | 4 | 0 | PAUSED | | | |
| G8-MATH.STAT | 8 | MATH.STAT.L09 | 2 | 0 | PAUSED | | | |
| G8-READ.COMP | 8 | READ.COMP.L09 | 9 | 0 | PAUSED | | | |
| G8-READ.FLU | 8 | READ.FLU.L09 | 3 | 1 of 3 (UPGRADE) | PAUSED | | | |
| G8-READ.LIT | 8 | READ.LIT.L09 | 7 | 3 of 7 (UPGRADE) | PAUSED | | | |
| G8-READ.VOC | 8 | READ.VOC.L09 | 6 | 5 of 6 (UPGRADE) | PAUSED | | | |
| G8-LANG.GRAM | 8 | LANG.GRAM.L09 | 6 | 0 | PAUSED | | | |
| G8-LANG.MECH | 8 | LANG.MECH.L09 | 3 | 0 | PAUSED | | | |
| G8-LANG.SENT | 8 | LANG.SENT.L09 | 2 | 0 | PAUSED | | | |
| G8-LANG.USE | 8 | LANG.USE.L09 | 1 | 0 | PAUSED | | | |
| G8-WRIT.ESSAY | 8 | WRIT.ESSAY.L09 | 6 | 4 of 6 (UPGRADE) | PAUSED | | | |
| G8-WRIT.PARA | 8 | WRIT.PARA.L09 | 9 | 8 of 9 (UPGRADE) | PAUSED | | | |
| G8-WRIT.RES | 8 | WRIT.RES.L09 | 3 | 0 | PAUSED | | | |
| G8-SS.CIV | 8 | SS.CIV.L09 | 2 | 0 | PAUSED | | | |
| G8-SS.ECON | 8 | SS.ECON.L09 | 1 | 0 | PAUSED | | | |
| G8-SS.HIST | 8 | SS.HIST.L09 | 2 | 0 | PAUSED | | | |
| G8-SS.JHIST | 8 | SS.JHIST.L09 | 1 | 0 | PAUSED | | | |
| G8-SCI.MATT | 8 | SCI.MATT.L09 | 4 | 0 | PAUSED | | | |
| GK-MATH.GEO | K | MATH.GEO.L01 | 3 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-MATH.MEAS | K | MATH.MEAS.L01 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-MATH.NUM | K | MATH.NUM.L01 | 6 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-MATH.OPS | K | MATH.OPS.L01 | 4 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-MATH.PV | K | MATH.PV.L01 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-MATH.STAT | K | MATH.STAT.L01 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-READ.COMP | K | READ.COMP.L01 | 2 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-READ.FLU | K | READ.FLU.L01 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-READ.PA | K | READ.PA.L01 | 6 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-READ.PHON | K | READ.PHON.L01 | 9 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-MATH.GEO | 1 | MATH.GEO.L02 | 2 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-MATH.MEAS | 1 | MATH.MEAS.L02 | 3 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-MATH.NUM | 1 | MATH.NUM.L02 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-MATH.OPS | 1 | MATH.OPS.L02 | 11 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-MATH.PV | 1 | MATH.PV.L02 | 3 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-MATH.STAT | 1 | MATH.STAT.L02 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-READ.COMP | 1 | READ.COMP.L02 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-READ.FLU | 1 | READ.FLU.L02 | 2 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-READ.LIT | 1 | READ.LIT.L02 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-READ.LV | 1 | READ.LV.L02 | 2 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-READ.PA | 1 | READ.PA.L02 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-READ.PHON | 1 | READ.PHON.L02 | 4 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| G1-READ.VOC | 1 | READ.VOC.L02 | 1 | 0 | OPEN (last: young levels, after Grades 2-8) | | | |
| GK-LK.HAL | K | LK.HAL.L01 | 4 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| GK-LK.KRI | K | LK.KRI.L01 | 18 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| GK-LK.MID | K | LK.MID.L01 | 2 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| GK-LK.NAV | K | LK.NAV.L01 | 2 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| GK-LK.TEF | K | LK.TEF.L01 | 4 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| G1-LK.CHU | 1 | LK.CHU.L02 | 6 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| G1-LK.KRI | 1 | LK.KRI.L02 | 8 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| G2-LK.CHU | 2 | LK.CHU.L03 | 8 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| G2-LK.KRI | 2 | LK.KRI.L03 | 9 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
| G3-LK.CHU | 3 | LK.CHU.L04 | 4 | 0 | WAIT (Kodesh last: take only when every general-studies row is TAKEN or DONE) | | | |
