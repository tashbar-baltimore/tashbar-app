# RR-FIT + RR-TWINS: exact integration for COORD (only these; no flight or other files)

- Source: `claude/gifted-franklin-3i71t7`, RR-FIT commits b0269a0bb, 852251c69, e1b2dbd7e, ef7531ab3, f0788349d, 97938975c, abe2130b8 (t0014 phone).
- `RR-FIT.patch` here = `git diff 3bb3d9b6f abe2130b8 -- v2/app/reading review-room/lessons docs/art-orders/RR-TWINS.md`: 32 files (rd-room.js, rd-unit.js, 23 generated t00NN.js, 11 lesson JSONs with twin pictures, RR-TWINS.md). Checked: `git apply` is clean on v2-all c6c5d3c44 and gives exactly the branch's files.
- To integrate on v2-all: `git apply docs/v2-all/handoffs/rr-fit-integrate/RR-FIT.patch` (after fetching this branch's file, e.g. `git show origin/claude/gifted-franklin-3i71t7:docs/v2-all/handoffs/rr-fit-integrate/RR-FIT.patch > /tmp/RR-FIT.patch`), commit, run the kit.
- Keeps Meir's question hierarchy (00cd901a4): `.rdq pv-ask` heading untouched.
- Replay: integration 631fa531e 32 plays 0 fails (1366 0/606 past fold; 390 2/700, both t0014), then abe2130b8: t0014/t0010/t0032 both sizes 0 fails, 0 choices past the fold.
- RR-TWINS: 50 exact orders `rr-twin-t00NN-<slug>.webp` for the twin stories still without a matching library picture; status waiting, NOT sent, no duplicate order; no picture is placed until it arrives.
