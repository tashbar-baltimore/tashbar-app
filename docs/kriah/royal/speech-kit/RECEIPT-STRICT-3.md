# RECEIPT STRICT-3: the plan is never truth on real-format data (REV-SPEECH-TRUTH-3 SHOULD)

Mock only: made-up tokens and made-up listener sheets. No audio, no model, no real people, no accuracy claim.

- **The SHOULD (independent REV-SPEECH-TRUTH-3 PASS on `016a8837a`):** a real-format run with `--planned-labels --tau` and no split still printed planned tallies. 
- **Change (adapter.js, one line):** `--planned-labels` on a real-format (`mock:false`) phones file is refused before anything is scored or written: "REFUSED: --planned-labels is a dry run of the pipe on MOCK tokens only: a real-format run is scored only against adjudicated truth (--truth) on the frozen speaker split". A MOCK dry run with `--planned-labels` still runs as before.
- **Self-tests:** adapter 107 ok (104 kept + 3 new: planned with `--tau`, with `--calibrate`, alone), kit 47 ok.
- **Receipts kept:** `strict2/repro2.sh` 30 of 30 lines identical to RECEIPT-STRICT-2; `strict/repro.sh` 19 of 19 identical to RECEIPT-STRICT.
- **Reviewer probes** (`docs/v2-all/handoffs/rev-speech-truth-3/` on `claude/v2-all`): `sprobe.py` 55 lines, 54 identical to `probe-new-016a8837a.txt` (paths aside); the one change is the SHOULD itself: "--planned-labels, no split, --tau 0.4" was exit 0 with planned tallies, now exit 2, refused, no output file. `ctl.py` 4 of 4 identical (tau 0.3 to NONE when calibration truth moves; held-out truth never moves it).
