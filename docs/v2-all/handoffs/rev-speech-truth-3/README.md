# REV-SPEECH-TRUTH-3 probes (exact 016a8837a vs old 6f8ee1feb), mock only

Made-up tokens and made-up listener sheets only: no audio, no model, no real provider, no child data.

- `python3 sprobe.py <speech-bench dir abs> <empty dir abs>`: stale --out, --out on an input, real format without split, frozen split, actual truth, held-out cannot tune, 16 bad SPLIT shapes, extra columns. Results: `probe-old-6f8ee1feb.txt`, `probe-new-016a8837a.txt`.
- `bash xcell.sh <speech-bench dir abs> <empty dir abs>`: extra cell on an ADJUDICATE row and a KEY-ADJ row (seed 9, 2 made-up disagreements).
- `python3 ctl.py <speech-bench dir abs> <sprobe work dir abs>`: positive control (calibration-pair truth moves tau 0.3 -> NONE; held-out-pair truth does not). Result: `ctl-new.txt`.

Record: `docs/v2-gallery/reviews/rev-speech-truth-3.json`.
